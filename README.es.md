# ARA 1245 · Gestor de Proveedores

[English](README.md) · [Português](README.pt-BR.md) · **Español**

![Demo del ARA 1245 Gestor de Proveedores](assets/demo.gif)

<img src="assets/logo.svg" alt="Logo del ARA 1245" width="96" align="left">

**Una cartera plata-azul para tus proveedores — puntaje, puntualidad,
calidad, costo y cada proceso con su etapa, estado y plazo,
organizados localmente desde tus propios registros.**

El ARA 1245 · Gestor de Proveedores organiza procesos e indicadores
de proveedores (familia ARA 12xx): dale proveedores con gasto anual,
% de entregas a tiempo, % de calidad, puntaje costo-valor y capacidad
de respuesta, más sus procesos (nombre, etapa, estado, plazo,
avance), y devuelve una cartera ordenada — puntaje y banda por
proveedor, participación en el gasto, alertas de procesos
vencidos/bloqueados, alertas de calidad/puntualidad/concentración y
un resumen de la cartera con próximos pasos recomendados. Todo corre
en tu máquina: sin cuenta, sin telemetría, sin red externa, cero
dependencias (solo la biblioteca estándar de Node 22+).

<br clear="left">

![Página de la cartera con tarjetas-pestaña ordenadas por puntaje](assets/print.png)

## Qué hace

- **Puntaje del proveedor (0–100)** — puntualidad (35 pts), calidad
  (35), costo-valor (20) y capacidad de respuesta (10), en bandas
  preferente (≥85) / aprobado (≥70) / atención (≥55) / en riesgo
  (<55), ordenado del mejor al peor.
- **Procesos organizados** — cada proceso tiene etapa, estado
  (`not_started` / `in_progress` / `blocked` / `done`), plazo y
  avance; el agente deriva vencidos contra una fecha de referencia,
  % de avance, próximo plazo y totales de procesos de la cartera.
- **Alertas con severidad** — proceso vencido, proceso bloqueado,
  calidad baja (<85%), entregas tardías (<85% a tiempo),
  concentración de gasto (>35% en un proveedor) y puntaje débil, cada
  una con urgencia 0–100, de la más severa a la menos.
- **Resumen de la cartera** — gasto total, puntaje ponderado por
  gasto, puntualidad/calidad promedio, conteos de bandas y alertas,
  mejor y peor proveedor y códigos de recomendación.
- **Página trilingüe de la cartera** — interfaz completa en inglés
  (predeterminado), portugués y español, con selector EN/PT/ES
  visible y preferencia guardada en `localStorage`. Tarjetas con
  pestaña de carpeta, filtros por banda, ficha del proveedor con la
  línea de tiempo completa de procesos y formulario para evaluar tu
  proveedor.

![Puntaje por proveedor, generado por el propio agente](assets/grafico.svg)

## Ejemplo real (demo determinística)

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

Tus propios proveedores, desde un archivo JSON (ver
[`exemplo/fornecedores.json`](exemplo/fornecedores.json)):

```console
$ ./bin/ara1245 analyze exemplo/fornecedores.json
$ ./bin/ara1245 analyze mis-proveedores.json --json
```

JSON de entrada: un arreglo de proveedores, o `{"suppliers":[...]}`
con `referenceDate` opcional arriba (`YYYY-MM-DD`). Cada proveedor:
`id`, `name`, `category`, `annualSpend`, `onTimePct` (0–100),
`qualityPct` (0–100), `costScore` (0–100, mayor = mejor costo-valor),
opcionalmente `responsivenessPct` (predeterminado 70) y `processes`:
`[{name, stage, status, dueDate, progressPct}]`.

## Cómo ejecutar

Requiere Node 22+ (type stripping nativo de TypeScript; nada que
instalar, cero dependencias).

```console
./bin/ara1245 demo        # demo sin conexión, proveedores ficticios
./bin/ara1245 analyze exemplo/fornecedores.json
./bin/ara1245 grafico     # imprime assets/grafico.svg (determinístico)
./bin/ara1245 serve       # página de la cartera en http://127.0.0.1:12450/
./bin/ara1245 --version
make test                 # node --test tests/*.test.ts
make check                # pruebas + diff del gráfico + demo + ejemplo
```

## API local (solo 127.0.0.1:12450)

| Ruta | Descripción |
|---|---|
| `GET /` | Página trilingüe de la cartera (EN predeterminado, PT, ES) |
| `GET /api/health` | `{"ok":true,"agente":"ara1245","porta":12450}` |
| `GET /api/demo` | Análisis completo de los proveedores ficticios de la demo |
| `POST /api/analyze` | Analiza proveedores desde un cuerpo JSON (mismo formato que la CLI; `/api/avaliar` también funciona) |

## Pruebas

`make test` ejecuta la suite de Node: pesos del puntaje y umbrales de
banda, demo determinística ordenada, derivación de vencidos,
concentración de gasto, validación de entrada, contrato exacto del
health, comportamiento de la API y las garantías trilingües —
diccionarios EN/PT/ES con conjuntos de claves idénticos, selector +
`localStorage` + EN predeterminado en el HTML servido y los tres
README enlazándose entre sí. `make check` además compara el gráfico
generado byte a byte y ejecuta la demo y el análisis del ejemplo.

## Privacidad

Local y privado por diseño: el servidor escucha solo en
`127.0.0.1:12450`, sin cuenta, sin telemetría, sin CDN y sin ninguna
llamada de red externa. Nombres, gastos e indicadores de tus
proveedores nunca salen de tu máquina; los proveedores de la demo son
ficticios y fijos.

## Límites honestos

Esta cartera solo organiza indicadores y procesos que **tú**
proporcionas — no contacta a ningún proveedor, no consulta registros
ni burós de crédito y no lee ningún contrato. **No reemplaza la
evaluación profesional o jurídica de contratos, auditorías o debida
diligencia de proveedores.** Los puntajes son un promedio ponderado
transparente de tus entradas, no una certificación de proveedor; las
metas (85% de calidad/puntualidad, 35% de concentración) son
heurísticas para adaptar a tu contexto. Los datos de la demo son
ficticios.

## Licencia

MIT — Copyright (c) 2026 allyxzs. Ver [LICENSE](LICENSE).
