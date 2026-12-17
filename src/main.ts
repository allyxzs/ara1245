// main.ts — CLI of ARA 1245 Supplier Manager (Gestor de Fornecedores).
//
//   bin/ara1245 demo [--json]
//   bin/ara1245 analyze exemplo/fornecedores.json [--json]
//   bin/ara1245 grafico [file.svg]
//   bin/ara1245 serve [--porta 12450]
//   bin/ara1245 --version

import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { analisar, ErroFornecedor } from "./fornecedores.ts";
import { executarDemo, relatorioDemo } from "./demo.ts";
import { gerarGrafico } from "./grafico.ts";
import { servir, PORTA_PADRAO, VERSAO } from "./servidor.ts";

export { VERSAO };

const AJUDA = `ARA 1245 · Supplier Manager ${VERSAO}
A silver-blue wallet for your suppliers — local and private.

Organizes suppliers, processes and indicators from numbers you supply:
punctuality, quality, cost value and responsiveness become a score
(0–100) and band per supplier; processes carry stage, status and
deadline, with overdue/blocked alerts, spend concentration checks and
a portfolio summary. It contacts nobody and reviews no contracts — it
organizes your own records and does not replace professional or legal
evaluation of contracts, audits or supplier due diligence.

Usage:
  ./bin/ara1245 demo                              offline demo (fictional suppliers)
  ./bin/ara1245 demo --json                       the same demo as JSON
  ./bin/ara1245 analyze exemplo/fornecedores.json analyze suppliers from a JSON file
  ./bin/ara1245 analyze file.json --json          full analysis as JSON
  ./bin/ara1245 grafico                           print assets/grafico.svg
  ./bin/ara1245 grafico out.svg                   write the chart to out.svg
  ./bin/ara1245 serve                             supplier wallet at http://127.0.0.1:${PORTA_PADRAO}/
  ./bin/ara1245 --version                         version
  ./bin/ara1245 help                              this help

Input JSON: an array of suppliers, or {"suppliers":[...]}. Each supplier:
  id, name, category, annualSpend, onTimePct (0–100), qualityPct (0–100),
  costScore (0–100, higher = better value), optionally responsivenessPct
  and processes: [{name, stage, status
  (not_started|in_progress|blocked|done), dueDate (YYYY-MM-DD),
  progressPct}]. Optional top-level referenceDate (YYYY-MM-DD).
`;

function opcao(args: string[], nome: string): string | undefined {
  const i = args.indexOf(nome);
  return i >= 0 ? args[i + 1] : undefined;
}

export function main(argv: string[]): number {
  const [cmd, ...rest] = argv;
  try {
    if (cmd === "--version" || cmd === "-v" || cmd === "version") {
      console.log(`ara1245 ${VERSAO}`);
    } else if (cmd === undefined || cmd === "help" || cmd === "--help" || cmd === "-h") {
      console.log(AJUDA);
    } else if (cmd === "demo") {
      const demo = executarDemo();
      console.log(rest.includes("--json") ? JSON.stringify(demo, null, 2) : relatorioDemo(demo).trimEnd());
    } else if (cmd === "analyze" || cmd === "analisar" || cmd === "avaliar") {
      const file = rest.find((a) => !a.startsWith("--"));
      if (!file) throw new ErroFornecedor("usage: ara1245 analyze <suppliers.json> [--json]");
      let parsed: unknown;
      try { parsed = JSON.parse(readFileSync(file, "utf-8")); }
      catch (e) { throw new ErroFornecedor(`could not read JSON from ${file}: ${(e as Error).message}`); }
      const analise = analisar(parsed);
      console.log(rest.includes("--json") ? JSON.stringify(analise, null, 2) : relatorioDemo(analise, `analysis of ${file}`).trimEnd());
    } else if (cmd === "grafico") {
      const svg = gerarGrafico();
      const file = rest.find((a) => !a.startsWith("--"));
      if (file) { writeFileSync(file, svg); console.log(`wrote ${file}`); }
      else process.stdout.write(svg);
    } else if (cmd === "serve") {
      const porta = Number(opcao(rest, "--porta") ?? opcao(rest, "--port") ?? PORTA_PADRAO);
      if (!Number.isInteger(porta) || porta < 1 || porta > 65535)
        throw new ErroFornecedor("--porta must be an integer 1..65535");
      servir(porta);
    } else {
      console.error(`unknown command: ${cmd}\n\n${AJUDA}`);
      return 2;
    }
    return 0;
  } catch (e) {
    console.error(`error: ${e instanceof Error ? e.message : String(e)}`);
    return 1;
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  process.exitCode = main(process.argv.slice(2));
}
