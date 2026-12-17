import { test } from "node:test";
import assert from "node:assert/strict";
import { analisar, scoreOf, bandOf, ErroFornecedor } from "../src/fornecedores.ts";
import { executarDemo, relatorioDemo, FORNECEDORES_DEMO } from "../src/demo.ts";
import { gerarGrafico } from "../src/grafico.ts";

test("score weights punctuality/quality/cost/responsiveness", () => {
  assert.equal(scoreOf({ onTimePct: 100, qualityPct: 100, costScore: 100, responsivenessPct: 100 }), 100);
  assert.equal(scoreOf({ onTimePct: 0, qualityPct: 0, costScore: 0, responsivenessPct: 0 }), 0);
  // 0.35*80 + 0.35*90 + 0.20*50 + 0.10*70 = 28+31.5+10+7
  assert.equal(scoreOf({ onTimePct: 80, qualityPct: 90, costScore: 50, responsivenessPct: 70 }), 76.5);
});

test("bands at the documented thresholds", () => {
  assert.equal(bandOf(85), "preferred");
  assert.equal(bandOf(84.9), "approved");
  assert.equal(bandOf(70), "approved");
  assert.equal(bandOf(55), "watch");
  assert.equal(bandOf(54.9), "at_risk");
});

test("demo is deterministic, ranked, with overdue/blocked processes", () => {
  const a = executarDemo();
  assert.deepEqual(a, executarDemo());
  assert.equal(a.summary.supplierCount, 8);
  assert.equal(a.summary.referenceDate, "2026-12-17");
  const scores = a.suppliers.map((s) => s.score);
  assert.deepEqual(scores, [...scores].sort((x, y) => y - x));
  assert.equal(a.summary.topSupplierId, a.suppliers[0].id);
  assert.equal(a.summary.weakestSupplierId, "F8");
  assert.ok(a.summary.processTotals.overdue >= 3);
  assert.equal(a.summary.processTotals.blocked, 2);
  assert.ok(a.alerts.some((x) => x.type === "overdue_process" && x.supplierId === "F8"));
  assert.ok(a.alerts.some((x) => x.type === "blocked_process"));
  assert.ok(a.alerts.some((x) => x.type === "low_quality"));
  assert.ok(a.alerts.some((x) => x.type === "late_deliveries"));
  const shareSum = a.suppliers.reduce((acc, s) => acc + s.spendSharePct, 0);
  assert.ok(Math.abs(shareSum - 100) < 1, `shares sum ${shareSum}`);
  assert.match(relatorioDemo(a), /ARA 1245 Supplier Manager/);
  assert.match(relatorioDemo(a), /does not replace professional or/);
});

test("overdue is derived from dueDate vs referenceDate, done never overdue", () => {
  const a = analisar({ referenceDate: "2026-12-17", suppliers: [{
    id: "X", name: "X Co", category: "Parts", annualSpend: 10,
    onTimePct: 95, qualityPct: 95, costScore: 90,
    processes: [
      { name: "Old open", stage: "audit", status: "in_progress", dueDate: "2026-12-01", progressPct: 50 },
      { name: "Old done", stage: "audit", status: "done", dueDate: "2026-11-01", progressPct: 100 },
      { name: "Future", stage: "contract", status: "not_started", dueDate: "2027-01-01" },
    ],
  }] });
  const p = a.suppliers[0];
  assert.equal(p.processes.overdue, 1);
  assert.equal(p.processes.nextDue, "2026-12-01");
  assert.equal(p.processList.find((x) => x.name === "Old open")?.daysToDue, -16);
  assert.equal(p.processList.find((x) => x.name === "Old done")?.overdue, false);
});

test("concentration alert only with multiple suppliers and >35% share", () => {
  const mk = (id: string, spend: number) => ({
    id, name: id, category: "C", annualSpend: spend,
    onTimePct: 95, qualityPct: 95, costScore: 90,
  });
  const a = analisar([mk("A", 900), mk("B", 100)]);
  assert.ok(a.alerts.some((x) => x.type === "concentration" && x.supplierId === "A"));
  const solo = analisar([mk("A", 900)]);
  assert.ok(!solo.alerts.some((x) => x.type === "concentration"));
  assert.ok(solo.summary.recommendations.includes("rec_routine"));
});

test("validation rejects bad input with ErroFornecedor", () => {
  assert.throws(() => analisar([]), ErroFornecedor);
  assert.throws(() => analisar({ nope: 1 }), ErroFornecedor);
  assert.throws(() => analisar([{ name: "x" }]), ErroFornecedor);
  assert.throws(() => analisar([{
    id: "A", name: "A", category: "C", annualSpend: -1,
    onTimePct: 90, qualityPct: 90, costScore: 90,
  }]), ErroFornecedor);
  assert.throws(() => analisar([{
    id: "A", name: "A", category: "C", annualSpend: 1,
    onTimePct: 101, qualityPct: 90, costScore: 90,
  }]), ErroFornecedor);
  assert.throws(() => analisar([{
    id: "A", name: "A", category: "C", annualSpend: 1,
    onTimePct: 90, qualityPct: 90, costScore: 90,
    processes: [{ name: "p", status: "doing", dueDate: "2027-01-01" }],
  }]), ErroFornecedor);
  assert.throws(() => analisar([{
    id: "A", name: "A", category: "C", annualSpend: 1,
    onTimePct: 90, qualityPct: 90, costScore: 90,
    processes: [{ name: "p", status: "done", dueDate: "01/01/2027" }],
  }]), ErroFornecedor);
  const dup = { id: "A", name: "A", category: "C", annualSpend: 1,
    onTimePct: 90, qualityPct: 90, costScore: 90 };
  assert.throws(() => analisar([dup, dup]), /duplicate/);
});

test("defaults: responsiveness 70, progress by status, generated ids", () => {
  const a = analisar([{ name: "No Id", category: "C", annualSpend: 5,
    onTimePct: 100, qualityPct: 100, costScore: 100,
    processes: [{ name: "p", status: "done", dueDate: "2026-01-01" }] }]);
  assert.equal(a.suppliers[0].id, "S1");
  assert.equal(a.suppliers[0].indicators.responsiveness, 70);
  assert.equal(a.suppliers[0].score, 97);
  assert.equal(a.suppliers[0].processes.completionPct, 100);
});

test("grafico is deterministic SVG naming the demo suppliers", () => {
  const svg = gerarGrafico();
  assert.equal(svg, gerarGrafico());
  assert.match(svg, /^<svg /);
  assert.ok(svg.includes("ARA 1245"));
  for (const s of FORNECEDORES_DEMO) assert.ok(svg.includes(s.id), s.id);
});
