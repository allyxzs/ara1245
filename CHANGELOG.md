# Changelog

## 1.0.0 — 2026-12-17

- First release: ARA 1245 Supplier Manager (Gestor de Fornecedores),
  family 12xx Trabalho, Negócios & Produção.
- Supplier score (punctuality 35, quality 35, cost value 20,
  responsiveness 10) with preferred/approved/watch/at-risk bands,
  spend share and concentration checks, and processes with stage,
  status, deadline, progress, overdue/blocked detection and a
  portfolio summary with recommendations.
- CLI: `demo`, `analyze <suppliers.json>`, `grafico`, `serve`,
  `--version`.
- Local API on 127.0.0.1:12450 (`/api/health`, `/api/demo`,
  `POST /api/analyze`) and a trilingual supplier-wallet page (EN
  default, PT, ES) with band filters, a supplier file detail view and
  a saved language preference.
- Deterministic demo (8 fictional suppliers, 2026-12-17) and chart.
