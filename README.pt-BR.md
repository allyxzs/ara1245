# ARA 1245 · Gestor de Fornecedores

[English](README.md) · **Português** · [Español](README.es.md)

![Demo do ARA 1245 Gestor de Fornecedores](assets/demo.gif)

<img src="assets/logo.svg" alt="Logo do ARA 1245" width="96" align="left">

**Uma carteira prata-azul para seus fornecedores — score,
pontualidade, qualidade, custo e cada processo com etapa, status e
prazo, organizados localmente a partir dos seus próprios registros.**

O ARA 1245 · Gestor de Fornecedores organiza processos e indicadores
de fornecedores (família ARA 12xx): informe fornecedores com gasto
anual, % de entregas no prazo, % de qualidade, score de
custo-benefício e responsividade, mais os processos deles (nome,
etapa, status, prazo, progresso), e ele devolve uma carteira
ordenada — score e faixa por fornecedor, participação no gasto,
alertas de processos vencidos/bloqueados, alertas de
qualidade/pontualidade/concentração e um resumo da carteira com
próximos passos recomendados. Tudo roda na sua máquina: sem conta,
sem telemetria, sem rede externa, zero dependências (só a biblioteca
padrão do Node 22+).

<br clear="left">

![Página da carteira com cartões-aba ordenados por score](assets/print.png)

## O que faz

- **Score do fornecedor (0–100)** — pontualidade (35 pts), qualidade
  (35), custo-benefício (20) e responsividade (10), em faixas
  preferencial (≥85) / aprovado (≥70) / atenção (≥55) / em risco
  (<55), ordenado do melhor para o pior.
- **Processos organizados** — cada processo tem etapa, status
  (`not_started` / `in_progress` / `blocked` / `done`), prazo e
  progresso; o agente deriva vencidos contra uma data de referência,
  % de conclusão, próximo prazo e totais de processos da carteira.
- **Alertas com severidade** — processo vencido, processo bloqueado,
  qualidade baixa (<85%), entregas atrasadas (<85% no prazo),
  concentração de gasto (>35% em um fornecedor) e score fraco, cada um
  com urgência 0–100, do mais severo para o menos.
- **Resumo da carteira** — gasto total, score ponderado pelo gasto,
  pontualidade/qualidade médias, contagens de faixas e alertas,
  melhor e pior fornecedor e códigos de recomendação.
- **Página trilíngue da carteira** — interface completa em inglês
  (padrão), português e espanhol, com seletor EN/PT/ES visível e
  preferência salva em `localStorage`. Cartões com aba de pasta,
  filtros por faixa, ficha do fornecedor com a linha do tempo
  completa dos processos e formulário para avaliar seu fornecedor.

![Score por fornecedor, gerado pelo próprio agente](assets/grafico.svg)

## Exemplo real (demo determinística)

```console
$ ./bin/ara1245 demo
ARA 1245 Supplier Manager — demo (fictional suppliers) (2026-12-17)
Suppliers: 8 · Categories: 6 · Total spend: 2,645,000 · Spend-weighted score: 85/100
Bands: preferred 5 · approved 2 · watch 1 · at risk 0
Processes: 14 total · 2 done · 2 blocked · 3 overdue

Ranking (score / on-time / quality / spend share):
  F7  PrintHouse Studio      score    94  on-time  97%  quality  96%  share  3.6%  preferred
  F1  Northline Logistics    score  93.3  on-time  96%  quality  98%  share 15.9%  preferred
  F8  OldMill Components     score  66.7  on-time  63%  quality  71%  share  8.7%  watch

Alerts: 10 (critical 2, high 4, medium 4, low 0)
  [critical] F8 overdue_process score=100 Corrective action plan (quality) due 2026-11-15, 32d overdue, 35% done
  [critical] F8 late_deliveries score=100 on-time deliveries 63% (target >= 85%)
  ...
Top supplier: F7 · Weakest: F8
Recommendations: rec_overdue, rec_blocked, rec_performance
```

Seus próprios fornecedores, de um arquivo JSON (veja
[`exemplo/fornecedores.json`](exemplo/fornecedores.json)):

```console
$ ./bin/ara1245 analyze exemplo/fornecedores.json
$ ./bin/ara1245 analyze meus-fornecedores.json --json
```

JSON de entrada: um array de fornecedores, ou `{"suppliers":[...]}`
com `referenceDate` opcional no topo (`YYYY-MM-DD`). Cada fornecedor:
`id`, `name`, `category`, `annualSpend`, `onTimePct` (0–100),
`qualityPct` (0–100), `costScore` (0–100, maior = melhor
custo-benefício), opcionalmente `responsivenessPct` (padrão 70) e
`processes`: `[{name, stage, status, dueDate, progressPct}]`.

## Como rodar

Requer Node 22+ (type stripping nativo de TypeScript; nada para
instalar, zero dependências).

```console
./bin/ara1245 demo        # demo offline, fornecedores fictícios
./bin/ara1245 analyze exemplo/fornecedores.json
./bin/ara1245 grafico     # imprime assets/grafico.svg (determinístico)
./bin/ara1245 serve       # página da carteira em http://127.0.0.1:12450/
./bin/ara1245 --version
make test                 # node --test tests/*.test.ts
make check                # testes + diff do gráfico + demo + exemplo
```

## API local (só 127.0.0.1:12450)

| Rota | Descrição |
|---|---|
| `GET /` | Página trilíngue da carteira (EN padrão, PT, ES) |
| `GET /api/health` | `{"ok":true,"agente":"ara1245","porta":12450}` |
| `GET /api/demo` | Análise completa dos fornecedores fictícios da demo |
| `POST /api/analyze` | Analisa fornecedores de um corpo JSON (mesmo formato da CLI; `/api/avaliar` também funciona) |

## Testes

`make test` roda a suíte do Node: pesos do score e limiares das
faixas, demo determinística ordenada, derivação de vencidos,
concentração de gasto, validação de entrada, contrato exato do
health, comportamento da API e as garantias trilíngues — dicionários
EN/PT/ES com conjuntos de chaves idênticos, seletor + `localStorage`
+ EN padrão no HTML servido e os três READMEs linkando entre si.
`make check` ainda compara o gráfico gerado byte a byte e roda a demo
e a análise do exemplo.

## Privacidade

Local e privado por desenho: o servidor escuta só em
`127.0.0.1:12450`, sem conta, sem telemetria, sem CDN e sem nenhuma
chamada de rede externa. Nomes, gastos e indicadores dos seus
fornecedores nunca saem da sua máquina; os fornecedores da demo são
fictícios e fixos.

## Limites honestos

Esta carteira só organiza indicadores e processos que **você**
fornece — não contata fornecedor nenhum, não consulta cadastro nem
birô de crédito e não lê contrato algum. **Não substitui avaliação
profissional ou jurídica de contratos, auditorias ou due diligence
de fornecedores.** Os scores são uma média ponderada transparente das
suas entradas, não uma certificação de fornecedor; as metas (85% de
qualidade/pontualidade, 35% de concentração) são heurísticas para
adaptar ao seu contexto. Os dados da demo são fictícios.

## Licença

MIT — Copyright (c) 2026 allyxzs. Veja [LICENSE](LICENSE).
