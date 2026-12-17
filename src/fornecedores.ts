// fornecedores.ts — core of ARA 1245 Supplier Manager (Gestor de
// Fornecedores). Organizes suppliers, their processes (stages, status,
// deadlines) and indicators (score, punctuality, quality, cost) from
// numbers you supply. It contacts nobody and checks no registry: no
// supplier database, no credit bureau, no contract review — it reasons
// only over your input, locally.

export class ErroFornecedor extends Error {}

export type ProcessStatus = "not_started" | "in_progress" | "blocked" | "done";
export type Band = "preferred" | "approved" | "watch" | "at_risk";
export type Severity = "critical" | "high" | "medium" | "low";
export type AlertType =
  | "overdue_process" | "blocked_process" | "low_quality"
  | "late_deliveries" | "concentration" | "weak_score";

export interface ProcessInput {
  name: string;
  stage?: string;
  status: ProcessStatus;
  dueDate: string; // YYYY-MM-DD
  progressPct?: number; // 0..100
}

export interface SupplierInput {
  id: string;
  name: string;
  category: string;
  annualSpend: number; // in your currency units, >= 0
  onTimePct: number; // 0..100 deliveries on time
  qualityPct: number; // 0..100 items accepted / without defect
  costScore: number; // 0..100, higher = better value for money
  responsivenessPct?: number; // 0..100, defaults to 70
  processes?: ProcessInput[];
}

export interface ProcessResult extends Required<Omit<ProcessInput, "stage">> {
  stage: string;
  overdue: boolean;
  daysToDue: number; // negative when overdue
}

export interface SupplierResult {
  id: string;
  name: string;
  category: string;
  annualSpend: number;
  spendSharePct: number;
  score: number; // 0..100
  band: Band;
  indicators: { onTime: number; quality: number; cost: number; responsiveness: number };
  processes: {
    total: number; done: number; inProgress: number; blocked: number;
    notStarted: number; overdue: number; completionPct: number;
    nextDue: string | null;
  };
  processList: ProcessResult[];
}

export interface Alert {
  supplierId: string;
  type: AlertType;
  severity: Severity;
  score: number; // 0..100 urgency
  detail: string;
}

export interface Analysis {
  summary: {
    referenceDate: string;
    supplierCount: number;
    categoryCount: number;
    totalSpend: number;
    spendWeightedScore: number;
    averageOnTime: number;
    averageQuality: number;
    bands: Record<Band, number>;
    processTotals: { total: number; done: number; blocked: number; overdue: number };
    alertCounts: Record<Severity, number>;
    topSupplierId: string;
    weakestSupplierId: string;
    recommendations: string[];
  };
  suppliers: SupplierResult[]; // ranked by score, best first
  alerts: Alert[]; // most severe first
}

const STATUSES: ProcessStatus[] = ["not_started", "in_progress", "blocked", "done"];
const round1 = (v: number) => Math.round(v * 10) / 10;
const clamp100 = (v: number) => Math.max(0, Math.min(100, v));

function isRecord(v: unknown): v is Record<string, unknown> {
  return typeof v === "object" && v !== null && !Array.isArray(v);
}

function num(v: unknown, field: string, id: string, min: number, max: number): number {
  if (typeof v !== "number" || !Number.isFinite(v) || v < min || v > max)
    throw new ErroFornecedor(`supplier ${id}: ${field} must be a number ${min}..${max}`);
  return v;
}

function parseDate(s: unknown, ctx: string): string {
  if (typeof s !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(s) ||
      Number.isNaN(Date.parse(`${s}T00:00:00Z`)))
    throw new ErroFornecedor(`${ctx}: date must be YYYY-MM-DD`);
  return s;
}

const DAY = 86_400_000;
const daysBetween = (a: string, b: string) =>
  Math.round((Date.parse(`${b}T00:00:00Z`) - Date.parse(`${a}T00:00:00Z`)) / DAY);

export function scoreOf(s: {
  onTimePct: number; qualityPct: number; costScore: number; responsivenessPct: number;
}): number {
  // Punctuality 35 · quality 35 · cost value 20 · responsiveness 10.
  return round1(clamp100(
    0.35 * s.onTimePct + 0.35 * s.qualityPct +
    0.20 * s.costScore + 0.10 * s.responsivenessPct));
}

export function bandOf(score: number): Band {
  return score >= 85 ? "preferred" : score >= 70 ? "approved"
    : score >= 55 ? "watch" : "at_risk";
}

function parseSupplier(raw: unknown, i: number): SupplierInput {
  if (!isRecord(raw)) throw new ErroFornecedor(`suppliers[${i}] must be an object`);
  const id = typeof raw.id === "string" && raw.id.trim() ? raw.id.trim() : `S${i + 1}`;
  if (typeof raw.name !== "string" || !raw.name.trim())
    throw new ErroFornecedor(`supplier ${id}: name is required`);
  if (typeof raw.category !== "string" || !raw.category.trim())
    throw new ErroFornecedor(`supplier ${id}: category is required`);
  const processes: ProcessInput[] = [];
  if (raw.processes !== undefined) {
    if (!Array.isArray(raw.processes))
      throw new ErroFornecedor(`supplier ${id}: processes must be an array`);
    raw.processes.forEach((p, j) => {
      if (!isRecord(p)) throw new ErroFornecedor(`supplier ${id}: processes[${j}] must be an object`);
      if (typeof p.name !== "string" || !p.name.trim())
        throw new ErroFornecedor(`supplier ${id}: processes[${j}].name is required`);
      if (!STATUSES.includes(p.status as ProcessStatus))
        throw new ErroFornecedor(
          `supplier ${id}: processes[${j}].status must be one of ${STATUSES.join("|")}`);
      processes.push({
        name: p.name.trim(),
        stage: typeof p.stage === "string" && p.stage.trim() ? p.stage.trim() : "general",
        status: p.status as ProcessStatus,
        dueDate: parseDate(p.dueDate, `supplier ${id}: processes[${j}].dueDate`),
        progressPct: p.progressPct === undefined
          ? (p.status === "done" ? 100 : 0)
          : num(p.progressPct, `processes[${j}].progressPct`, id, 0, 100),
      });
    });
  }
  return {
    id,
    name: raw.name.trim(),
    category: raw.category.trim(),
    annualSpend: num(raw.annualSpend, "annualSpend", id, 0, Number.MAX_SAFE_INTEGER),
    onTimePct: num(raw.onTimePct, "onTimePct", id, 0, 100),
    qualityPct: num(raw.qualityPct, "qualityPct", id, 0, 100),
    costScore: num(raw.costScore, "costScore", id, 0, 100),
    responsivenessPct: raw.responsivenessPct === undefined
      ? 70 : num(raw.responsivenessPct, "responsivenessPct", id, 0, 100),
    processes,
  };
}

export function analisar(input: unknown, referenceDate = "2026-12-17"): Analysis {
  let list: unknown;
  let ref = referenceDate;
  if (Array.isArray(input)) list = input;
  else if (isRecord(input) && Array.isArray(input.suppliers)) {
    list = input.suppliers;
    if (input.referenceDate !== undefined)
      ref = parseDate(input.referenceDate, "referenceDate");
  } else throw new ErroFornecedor('input must be an array of suppliers or {"suppliers":[...]}');
  if ((list as unknown[]).length === 0)
    throw new ErroFornecedor("at least one supplier is required");

  const suppliersIn = (list as unknown[]).map(parseSupplier);
  const ids = new Set<string>();
  for (const s of suppliersIn) {
    if (ids.has(s.id)) throw new ErroFornecedor(`duplicate supplier id: ${s.id}`);
    ids.add(s.id);
  }
  const totalSpend = suppliersIn.reduce((a, s) => a + s.annualSpend, 0);

  const alerts: Alert[] = [];
  const suppliers: SupplierResult[] = suppliersIn.map((s) => {
    const responsiveness = s.responsivenessPct ?? 70;
    const score = scoreOf({ ...s, responsivenessPct: responsiveness });
    const band = bandOf(score);
    const share = totalSpend > 0 ? round1((s.annualSpend / totalSpend) * 100) : 0;

    const processList: ProcessResult[] = (s.processes ?? []).map((p) => {
      const daysToDue = daysBetween(ref, p.dueDate);
      return {
        name: p.name, stage: p.stage ?? "general", status: p.status,
        dueDate: p.dueDate, progressPct: p.progressPct ?? 0,
        overdue: p.status !== "done" && daysToDue < 0, daysToDue,
      };
    }).sort((a, b) => a.dueDate.localeCompare(b.dueDate));
    const count = (st: ProcessStatus) => processList.filter((p) => p.status === st).length;
    const overdueList = processList.filter((p) => p.overdue);
    const open = processList.filter((p) => p.status !== "done");
    const completionPct = processList.length
      ? round1(processList.reduce((a, p) => a + p.progressPct, 0) / processList.length) : 100;

    for (const p of overdueList) {
      const late = -p.daysToDue;
      alerts.push({
        supplierId: s.id, type: "overdue_process",
        severity: late >= 30 ? "critical" : late >= 14 ? "high" : late >= 7 ? "medium" : "low",
        score: clamp100(40 + late * 2),
        detail: `${p.name} (${p.stage}) due ${p.dueDate}, ${late}d overdue, ${p.progressPct}% done`,
      });
    }
    for (const p of processList.filter((x) => x.status === "blocked")) {
      alerts.push({
        supplierId: s.id, type: "blocked_process",
        severity: p.overdue ? "high" : "medium",
        score: p.overdue ? 75 : 55,
        detail: `${p.name} (${p.stage}) is blocked, due ${p.dueDate}`,
      });
    }
    if (s.qualityPct < 85) alerts.push({
      supplierId: s.id, type: "low_quality",
      severity: s.qualityPct < 70 ? "critical" : s.qualityPct < 78 ? "high" : "medium",
      score: clamp100((90 - s.qualityPct) * 4),
      detail: `quality ${s.qualityPct}% accepted (target >= 85%)`,
    });
    if (s.onTimePct < 85) alerts.push({
      supplierId: s.id, type: "late_deliveries",
      severity: s.onTimePct < 65 ? "critical" : s.onTimePct < 75 ? "high" : "medium",
      score: clamp100((90 - s.onTimePct) * 4),
      detail: `on-time deliveries ${s.onTimePct}% (target >= 85%)`,
    });
    if (share > 35 && suppliersIn.length > 1) alerts.push({
      supplierId: s.id, type: "concentration",
      severity: share > 55 ? "high" : "medium",
      score: clamp100(share),
      detail: `${share}% of total spend concentrated in one supplier`,
    });
    if (band === "at_risk") alerts.push({
      supplierId: s.id, type: "weak_score", severity: "high",
      score: clamp100(100 - score),
      detail: `overall score ${score}/100 (at risk band)`,
    });

    return {
      id: s.id, name: s.name, category: s.category,
      annualSpend: s.annualSpend, spendSharePct: share, score, band,
      indicators: {
        onTime: s.onTimePct, quality: s.qualityPct,
        cost: s.costScore, responsiveness,
      },
      processes: {
        total: processList.length, done: count("done"),
        inProgress: count("in_progress"), blocked: count("blocked"),
        notStarted: count("not_started"), overdue: overdueList.length,
        completionPct,
        nextDue: open.length ? open[0].dueDate : null,
      },
      processList,
    };
  }).sort((a, b) => b.score - a.score || a.id.localeCompare(b.id));

  const sevRank: Record<Severity, number> = { critical: 0, high: 1, medium: 2, low: 3 };
  alerts.sort((a, b) =>
    sevRank[a.severity] - sevRank[b.severity] || b.score - a.score ||
    a.supplierId.localeCompare(b.supplierId));

  const bands: Record<Band, number> = { preferred: 0, approved: 0, watch: 0, at_risk: 0 };
  const alertCounts: Record<Severity, number> = { critical: 0, high: 0, medium: 0, low: 0 };
  for (const s of suppliers) bands[s.band]++;
  for (const a of alerts) alertCounts[a.severity]++;

  const weighted = totalSpend > 0
    ? round1(suppliers.reduce((a, s) => a + s.score * s.annualSpend, 0) / totalSpend)
    : round1(suppliers.reduce((a, s) => a + s.score, 0) / suppliers.length);
  const avg = (f: (s: SupplierResult) => number) =>
    round1(suppliers.reduce((a, s) => a + f(s), 0) / suppliers.length);

  const recommendations: string[] = [];
  if (alerts.some((a) => a.type === "overdue_process")) recommendations.push("rec_overdue");
  if (alerts.some((a) => a.type === "blocked_process")) recommendations.push("rec_blocked");
  if (alerts.some((a) => a.type === "low_quality" || a.type === "late_deliveries"))
    recommendations.push("rec_performance");
  if (alerts.some((a) => a.type === "concentration")) recommendations.push("rec_concentration");
  if (bands.at_risk > 0) recommendations.push("rec_weak");
  if (recommendations.length === 0) recommendations.push("rec_routine");

  return {
    summary: {
      referenceDate: ref,
      supplierCount: suppliers.length,
      categoryCount: new Set(suppliers.map((s) => s.category)).size,
      totalSpend,
      spendWeightedScore: weighted,
      averageOnTime: avg((s) => s.indicators.onTime),
      averageQuality: avg((s) => s.indicators.quality),
      bands,
      processTotals: {
        total: suppliers.reduce((a, s) => a + s.processes.total, 0),
        done: suppliers.reduce((a, s) => a + s.processes.done, 0),
        blocked: suppliers.reduce((a, s) => a + s.processes.blocked, 0),
        overdue: suppliers.reduce((a, s) => a + s.processes.overdue, 0),
      },
      alertCounts,
      topSupplierId: suppliers[0].id,
      weakestSupplierId: suppliers[suppliers.length - 1].id,
      recommendations,
    },
    suppliers,
    alerts,
  };
}
