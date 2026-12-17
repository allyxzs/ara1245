// demo.ts — deterministic offline demo: 8 fictional suppliers, fixed date.
import { analisar } from "./fornecedores.ts";
import type { Analysis, SupplierInput } from "./fornecedores.ts";

export const DATA_REFERENCIA = "2026-12-17";

export const FORNECEDORES_DEMO: SupplierInput[] = [
  { id: "F1", name: "Northline Logistics", category: "Logistics", annualSpend: 420000,
    onTimePct: 96, qualityPct: 98, costScore: 82, responsivenessPct: 90,
    processes: [
      { name: "Contract renewal", stage: "contract", status: "in_progress", dueDate: "2027-01-15", progressPct: 60 },
      { name: "Route audit", stage: "audit", status: "done", dueDate: "2026-11-20", progressPct: 100 },
    ] },
  { id: "F2", name: "Silverpack", category: "Packaging", annualSpend: 260000,
    onTimePct: 93, qualityPct: 95, costScore: 88, responsivenessPct: 84,
    processes: [
      { name: "New box spec approval", stage: "onboarding", status: "in_progress", dueDate: "2026-12-28", progressPct: 75 },
      { name: "Price review", stage: "contract", status: "not_started", dueDate: "2027-02-01", progressPct: 0 },
    ] },
  { id: "F3", name: "CircuitWorks", category: "Electronics", annualSpend: 610000,
    onTimePct: 88, qualityPct: 92, costScore: 74, responsivenessPct: 78,
    processes: [
      { name: "Component qualification", stage: "quality", status: "in_progress", dueDate: "2026-12-20", progressPct: 85 },
      { name: "Payment terms renegotiation", stage: "contract", status: "blocked", dueDate: "2027-01-10", progressPct: 30 },
    ] },
  { id: "F4", name: "Atlas Raw Materials", category: "Raw materials", annualSpend: 540000,
    onTimePct: 81, qualityPct: 89, costScore: 79, responsivenessPct: 66,
    processes: [
      { name: "Quality audit", stage: "audit", status: "in_progress", dueDate: "2026-12-05", progressPct: 45 },
      { name: "Delivery schedule 2027", stage: "delivery", status: "not_started", dueDate: "2027-01-05", progressPct: 0 },
    ] },
  { id: "F5", name: "BlueDesk IT Services", category: "IT services", annualSpend: 310000,
    onTimePct: 90, qualityPct: 94, costScore: 68, responsivenessPct: 92,
    processes: [
      { name: "SLA review", stage: "contract", status: "in_progress", dueDate: "2026-12-22", progressPct: 70 },
    ] },
  { id: "F6", name: "Harbor Freight Co", category: "Logistics", annualSpend: 180000,
    onTimePct: 72, qualityPct: 84, costScore: 91, responsivenessPct: 58,
    processes: [
      { name: "Damage claims review", stage: "quality", status: "blocked", dueDate: "2026-11-28", progressPct: 20 },
      { name: "Contract renewal", stage: "contract", status: "not_started", dueDate: "2027-03-01", progressPct: 0 },
    ] },
  { id: "F7", name: "PrintHouse Studio", category: "Printing", annualSpend: 95000,
    onTimePct: 97, qualityPct: 96, costScore: 85, responsivenessPct: 95,
    processes: [
      { name: "Catalogue proof sign-off", stage: "delivery", status: "done", dueDate: "2026-12-10", progressPct: 100 },
    ] },
  { id: "F8", name: "OldMill Components", category: "Electronics", annualSpend: 230000,
    onTimePct: 63, qualityPct: 71, costScore: 77, responsivenessPct: 44,
    processes: [
      { name: "Corrective action plan", stage: "quality", status: "in_progress", dueDate: "2026-11-15", progressPct: 35 },
      { name: "Exit / replacement study", stage: "contract", status: "not_started", dueDate: "2027-01-20", progressPct: 0 },
    ] },
];

export function executarDemo(): Analysis {
  return analisar(FORNECEDORES_DEMO, DATA_REFERENCIA);
}

const money = (v: number) => v.toLocaleString("en-US");

export function relatorioDemo(a: Analysis = executarDemo(),
                              titulo = "demo (fictional suppliers)"): string {
  const s = a.summary;
  const lines = [
    `ARA 1245 Supplier Manager — ${titulo} (${s.referenceDate})`,
    `Suppliers: ${s.supplierCount} · Categories: ${s.categoryCount} · Total spend: ${money(s.totalSpend)} · Spend-weighted score: ${s.spendWeightedScore}/100`,
    `Bands: preferred ${s.bands.preferred} · approved ${s.bands.approved} · watch ${s.bands.watch} · at risk ${s.bands.at_risk}`,
    `Processes: ${s.processTotals.total} total · ${s.processTotals.done} done · ${s.processTotals.blocked} blocked · ${s.processTotals.overdue} overdue`,
    "",
    "Ranking (score / on-time / quality / spend share):",
    ...a.suppliers.map((p) =>
      `  ${p.id.padEnd(3)} ${p.name.padEnd(22)} score ${String(p.score).padStart(5)}  ` +
      `on-time ${String(p.indicators.onTime).padStart(3)}%  quality ${String(p.indicators.quality).padStart(3)}%  ` +
      `share ${String(p.spendSharePct).padStart(4)}%  ${p.band}`),
    "",
    `Alerts: ${a.alerts.length} (critical ${s.alertCounts.critical}, high ${s.alertCounts.high}, medium ${s.alertCounts.medium}, low ${s.alertCounts.low})`,
    ...a.alerts.map((al) => `  [${al.severity}] ${al.supplierId} ${al.type} score=${al.score} ${al.detail}`),
    "",
    `Top supplier: ${s.topSupplierId} · Weakest: ${s.weakestSupplierId}`,
    `Recommendations: ${s.recommendations.join(", ")}`,
    "Note: indicators supplied by you (fictional in the demo) — this",
    "organizes your own records and does not replace professional or",
    "legal evaluation of contracts, audits or supplier due diligence.",
  ];
  return lines.join("\n") + "\n";
}
