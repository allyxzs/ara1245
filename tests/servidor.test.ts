import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import type { Server } from "node:http";
import { criarServidor } from "../src/servidor.ts";

let server: Server;
let baseUrl = "";

before(async () => {
  server = criarServidor();
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  const addr = server.address();
  baseUrl = `http://127.0.0.1:${typeof addr === "object" && addr ? addr.port : 0}`;
});
after(() => server.close());

test("GET /api/health exact contract", async () => {
  const r = await fetch(`${baseUrl}/api/health`);
  assert.equal(r.status, 200);
  assert.deepEqual(await r.json(), { ok: true, agente: "ara1245", porta: 12450 });
});

test("GET /api/demo returns the fictional wallet", async () => {
  const r = await fetch(`${baseUrl}/api/demo`);
  const d = await r.json();
  assert.equal(d.summary.supplierCount, 8);
  assert.ok(d.alerts.length > 0);
  assert.ok(d.suppliers[0].processList.length > 0);
});

test("POST /api/analyze evaluates user suppliers", async () => {
  const r = await fetch(`${baseUrl}/api/analyze`, {
    method: "POST", headers: { "content-type": "application/json" },
    body: JSON.stringify({ suppliers: [{
      id: "Z1", name: "Late Co", category: "Parts", annualSpend: 50000,
      onTimePct: 60, qualityPct: 65, costScore: 80, responsivenessPct: 50,
      processes: [{ name: "Audit", stage: "audit", status: "blocked", dueDate: "2026-12-01", progressPct: 10 }],
    }] }),
  });
  assert.equal(r.status, 200);
  const d = await r.json();
  assert.equal(d.suppliers[0].id, "Z1");
  assert.equal(d.suppliers[0].band, "watch");
  assert.ok(d.alerts.some((a: { type: string }) => a.type === "blocked_process"));
  assert.ok(d.alerts.some((a: { type: string }) => a.type === "overdue_process"));
});

test("POST /api/analyze rejects invalid JSON and invalid suppliers", async () => {
  const bad = await fetch(`${baseUrl}/api/analyze`, { method: "POST", body: "{nope" });
  assert.equal(bad.status, 400);
  const bad2 = await fetch(`${baseUrl}/api/analyze`, {
    method: "POST", headers: { "content-type": "application/json" },
    body: JSON.stringify({ suppliers: [{ id: "Z", annualSpend: -1 }] }),
  });
  assert.equal(bad2.status, 400);
});

test("GET / serves the trilingual page; unknown route 404s", async () => {
  const r = await fetch(`${baseUrl}/`);
  assert.equal(r.status, 200);
  const html = await r.text();
  assert.ok(html.includes("ARA 1245"));
  assert.ok(html.includes('data-lang="en"') && html.includes('data-lang="pt"') && html.includes('data-lang="es"'));
  const nf = await fetch(`${baseUrl}/nope`);
  assert.equal(nf.status, 404);
});
