// pagina.ts — trilingual supplier-wallet page (EN default, PT, ES).
// Every UI string comes from DICIONARIOS; all three languages share the
// exact same key set (enforced by tests/i18n.test.ts). Preference is
// saved in localStorage; English is the default with no saved choice.

export const DICIONARIOS = {
  en: {
    title: "Supplier Manager",
    subtitle: "A wallet for your suppliers: scores, punctuality, quality, cost and every process with its stage, status and deadline.",
    wallet: "Supplier wallet · local only",
    weightedScore: "Spend-weighted score",
    totalSpend: "Total annual spend",
    supplierCount: "Suppliers in the wallet",
    activeAlerts: "Active alerts",
    suppliers: "Suppliers (ranked by score)",
    filterAll: "All",
    score: "Score",
    onTime: "On-time",
    quality: "Quality",
    cost: "Cost value",
    responsiveness: "Responsiveness",
    spendShare: "Spend share",
    category: "Category",
    processes: "Processes",
    completion: "Completion",
    nextDue: "Next deadline",
    noNextDue: "no open deadline",
    overdue: "overdue",
    blocked: "blocked",
    done: "done",
    detail: "Supplier file",
    selectHint: "Select a supplier card to open its file: indicators and the full process timeline.",
    alerts: "Alerts",
    noAlerts: "No alerts for these suppliers.",
    recommendations: "Recommended next steps",
    loadDemo: "Reload demo suppliers",
    analyzeTitle: "Evaluate your own supplier",
    analyzeHint: "Type indicators from your own records; nothing leaves this machine.",
    fName: "Name", fCategory: "Category", fSpend: "Annual spend",
    fOnTime: "On-time deliveries (%)", fQuality: "Quality accepted (%)",
    fCost: "Cost value score (0–100)", fResp: "Responsiveness (%)",
    analyze: "Evaluate supplier",
    result: "Result",
    error: "Could not evaluate. Check the values and try again.",
    loading: "Loading demo suppliers…",
    due: "due", progress: "progress", stage: "stage",
    band_preferred: "Preferred", band_approved: "Approved",
    band_watch: "Watch", band_at_risk: "At risk",
    status_not_started: "Not started", status_in_progress: "In progress",
    status_blocked: "Blocked", status_done: "Done",
    alert_overdue_process: "Overdue process", alert_blocked_process: "Blocked process",
    alert_low_quality: "Low quality", alert_late_deliveries: "Late deliveries",
    alert_concentration: "Spend concentration", alert_weak_score: "Weak score",
    sev_critical: "Critical", sev_high: "High", sev_medium: "Medium", sev_low: "Low",
    rec_overdue: "Chase overdue processes first, starting with the oldest deadline.",
    rec_blocked: "Unblock stalled processes or escalate them to the supplier.",
    rec_performance: "Put quality / punctuality laggards on a corrective plan with dates.",
    rec_concentration: "Reduce single-supplier concentration: qualify a second source.",
    rec_weak: "Review at-risk suppliers: improve, replace or exit deliberately.",
    rec_routine: "Keep routine supplier reviews on schedule.",
    limits: "Honest limits: this wallet only organizes indicators and processes you provide. It does not replace professional or legal evaluation of contracts, audits or supplier due diligence, and the demo suppliers are fictional.",
    footer: "ARA 1245 · runs only on 127.0.0.1 · no account, no telemetry, no external network.",
  },
  pt: {
    title: "Gestor de Fornecedores",
    subtitle: "Uma carteira para seus fornecedores: scores, pontualidade, qualidade, custo e cada processo com etapa, status e prazo.",
    wallet: "Carteira de fornecedores · só local",
    weightedScore: "Score ponderado pelo gasto",
    totalSpend: "Gasto anual total",
    supplierCount: "Fornecedores na carteira",
    activeAlerts: "Alertas ativos",
    suppliers: "Fornecedores (ordenados por score)",
    filterAll: "Todos",
    score: "Score",
    onTime: "Pontualidade",
    quality: "Qualidade",
    cost: "Custo-benefício",
    responsiveness: "Responsividade",
    spendShare: "Participação no gasto",
    category: "Categoria",
    processes: "Processos",
    completion: "Conclusão",
    nextDue: "Próximo prazo",
    noNextDue: "sem prazo aberto",
    overdue: "vencidos",
    blocked: "bloqueados",
    done: "concluídos",
    detail: "Ficha do fornecedor",
    selectHint: "Selecione um cartão para abrir a ficha: indicadores e a linha do tempo completa dos processos.",
    alerts: "Alertas",
    noAlerts: "Nenhum alerta para estes fornecedores.",
    recommendations: "Próximos passos recomendados",
    loadDemo: "Recarregar fornecedores da demo",
    analyzeTitle: "Avalie seu próprio fornecedor",
    analyzeHint: "Digite indicadores dos seus próprios registros; nada sai desta máquina.",
    fName: "Nome", fCategory: "Categoria", fSpend: "Gasto anual",
    fOnTime: "Entregas no prazo (%)", fQuality: "Qualidade aceita (%)",
    fCost: "Score de custo-benefício (0–100)", fResp: "Responsividade (%)",
    analyze: "Avaliar fornecedor",
    result: "Resultado",
    error: "Não foi possível avaliar. Confira os valores e tente de novo.",
    loading: "Carregando fornecedores da demo…",
    due: "prazo", progress: "progresso", stage: "etapa",
    band_preferred: "Preferencial", band_approved: "Aprovado",
    band_watch: "Atenção", band_at_risk: "Em risco",
    status_not_started: "Não iniciado", status_in_progress: "Em andamento",
    status_blocked: "Bloqueado", status_done: "Concluído",
    alert_overdue_process: "Processo vencido", alert_blocked_process: "Processo bloqueado",
    alert_low_quality: "Qualidade baixa", alert_late_deliveries: "Entregas atrasadas",
    alert_concentration: "Concentração de gasto", alert_weak_score: "Score fraco",
    sev_critical: "Crítico", sev_high: "Alto", sev_medium: "Médio", sev_low: "Baixo",
    rec_overdue: "Cobre primeiro os processos vencidos, começando pelo prazo mais antigo.",
    rec_blocked: "Desbloqueie os processos parados ou escale para o fornecedor.",
    rec_performance: "Coloque quem falha em qualidade/pontualidade em plano corretivo com datas.",
    rec_concentration: "Reduza a concentração em um fornecedor: qualifique uma segunda fonte.",
    rec_weak: "Revise os fornecedores em risco: melhorar, substituir ou sair de forma deliberada.",
    rec_routine: "Mantenha as revisões de rotina dos fornecedores em dia.",
    limits: "Limites honestos: esta carteira só organiza indicadores e processos que você fornece. Não substitui avaliação profissional ou jurídica de contratos, auditorias ou due diligence de fornecedores, e os fornecedores da demo são fictícios.",
    footer: "ARA 1245 · roda só em 127.0.0.1 · sem conta, sem telemetria, sem rede externa.",
  },
  es: {
    title: "Gestor de Proveedores",
    subtitle: "Una cartera para tus proveedores: puntajes, puntualidad, calidad, costo y cada proceso con su etapa, estado y plazo.",
    wallet: "Cartera de proveedores · solo local",
    weightedScore: "Puntaje ponderado por gasto",
    totalSpend: "Gasto anual total",
    supplierCount: "Proveedores en la cartera",
    activeAlerts: "Alertas activas",
    suppliers: "Proveedores (ordenados por puntaje)",
    filterAll: "Todos",
    score: "Puntaje",
    onTime: "Puntualidad",
    quality: "Calidad",
    cost: "Relación costo-valor",
    responsiveness: "Capacidad de respuesta",
    spendShare: "Participación en el gasto",
    category: "Categoría",
    processes: "Procesos",
    completion: "Avance",
    nextDue: "Próximo plazo",
    noNextDue: "sin plazo abierto",
    overdue: "vencidos",
    blocked: "bloqueados",
    done: "completados",
    detail: "Ficha del proveedor",
    selectHint: "Selecciona una tarjeta para abrir su ficha: indicadores y la línea de tiempo completa de procesos.",
    alerts: "Alertas",
    noAlerts: "Sin alertas para estos proveedores.",
    recommendations: "Próximos pasos recomendados",
    loadDemo: "Recargar proveedores de la demo",
    analyzeTitle: "Evalúa tu propio proveedor",
    analyzeHint: "Escribe indicadores de tus propios registros; nada sale de esta máquina.",
    fName: "Nombre", fCategory: "Categoría", fSpend: "Gasto anual",
    fOnTime: "Entregas a tiempo (%)", fQuality: "Calidad aceptada (%)",
    fCost: "Puntaje costo-valor (0–100)", fResp: "Capacidad de respuesta (%)",
    analyze: "Evaluar proveedor",
    result: "Resultado",
    error: "No se pudo evaluar. Revisa los valores e inténtalo de nuevo.",
    loading: "Cargando proveedores de la demo…",
    due: "plazo", progress: "avance", stage: "etapa",
    band_preferred: "Preferente", band_approved: "Aprobado",
    band_watch: "Atención", band_at_risk: "En riesgo",
    status_not_started: "Sin iniciar", status_in_progress: "En curso",
    status_blocked: "Bloqueado", status_done: "Completado",
    alert_overdue_process: "Proceso vencido", alert_blocked_process: "Proceso bloqueado",
    alert_low_quality: "Calidad baja", alert_late_deliveries: "Entregas tardías",
    alert_concentration: "Concentración de gasto", alert_weak_score: "Puntaje débil",
    sev_critical: "Crítico", sev_high: "Alto", sev_medium: "Medio", sev_low: "Bajo",
    rec_overdue: "Reclama primero los procesos vencidos, empezando por el plazo más antiguo.",
    rec_blocked: "Desbloquea los procesos detenidos o escálalos al proveedor.",
    rec_performance: "Pon a quienes fallan en calidad/puntualidad en un plan correctivo con fechas.",
    rec_concentration: "Reduce la concentración en un proveedor: califica una segunda fuente.",
    rec_weak: "Revisa los proveedores en riesgo: mejorar, reemplazar o salir deliberadamente.",
    rec_routine: "Mantén al día las revisiones rutinarias de proveedores.",
    limits: "Límites honestos: esta cartera solo organiza indicadores y procesos que tú proporcionas. No reemplaza la evaluación profesional o jurídica de contratos, auditorías o debida diligencia de proveedores, y los proveedores de la demo son ficticios.",
    footer: "ARA 1245 · funciona solo en 127.0.0.1 · sin cuenta, sin telemetría, sin red externa.",
  },
} as const;

export type Idioma = keyof typeof DICIONARIOS;

export function paginaHtml(): string {
  const i18nJson = JSON.stringify(DICIONARIOS).replace(/</g, "\\u003c");
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>ARA 1245 · Supplier Manager</title>
<style>
:root{--bg:#060b14;--panel:rgba(18,30,48,.72);--panel2:rgba(24,40,62,.6);--line:#27405f;--silver:#c7d2e0;--blue:#38bdf8;--blue2:#2563eb;--text:#eaf2fb;--muted:#93a9c4;--red:#f87171;--yellow:#facc15;--orange:#fb923c}
*{box-sizing:border-box}body{margin:0;background:radial-gradient(900px 500px at 85% -10%,#12325a 0,transparent 60%),radial-gradient(700px 420px at -10% 30%,#0d2038 0,transparent 55%),var(--bg);color:var(--text);font-family:system-ui,-apple-system,"Segoe UI",sans-serif}
.wrap{max-width:1180px;margin:0 auto;padding:22px 18px 40px}
header{display:flex;flex-wrap:wrap;gap:18px;align-items:flex-end;justify-content:space-between}
.brand{display:flex;gap:16px;align-items:center;min-width:min(100%,340px);flex:1}
.wallet{flex:0 0 76px;height:60px;position:relative;border:2px solid var(--silver);border-radius:12px;background:linear-gradient(160deg,rgba(199,210,224,.28),rgba(56,189,248,.10));box-shadow:0 0 26px rgba(56,189,248,.35)}
.wallet:before{content:"";position:absolute;left:8px;top:-11px;width:34px;height:11px;border:2px solid var(--silver);border-bottom:0;border-radius:7px 7px 0 0;background:rgba(56,189,248,.25)}
.wallet:after{content:"";position:absolute;right:7px;top:20px;width:24px;height:18px;border:2px solid var(--blue);border-radius:6px;background:radial-gradient(circle at 30% 50%,var(--blue) 0 4px,transparent 5px)}
h1{margin:0;font-size:clamp(28px,5vw,44px);letter-spacing:-.02em}h1 .n{background:linear-gradient(90deg,var(--silver),var(--blue));-webkit-background-clip:text;background-clip:text;color:transparent}
.sub{color:var(--muted);max-width:640px;margin:6px 0 0;line-height:1.45}
.pill{display:inline-block;margin-top:10px;padding:4px 12px;border:1px solid var(--line);border-radius:999px;color:var(--blue);font-size:12.5px;background:var(--panel)}
.langs{display:flex;gap:6px;background:var(--panel);border:1px solid var(--line);border-radius:999px;padding:5px}
.langs button{border:0;background:transparent;color:var(--muted);padding:7px 16px;border-radius:999px;font-weight:700;cursor:pointer;font-size:14px}
.langs button.on{background:linear-gradient(90deg,var(--silver),var(--blue));color:#081426}
.stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,200px),1fr));gap:14px;margin:24px 0}
.stat{background:var(--panel);border:1px solid var(--line);border-radius:20px;padding:16px 18px;backdrop-filter:blur(8px)}
.stat .v{font-size:36px;font-weight:800;color:var(--blue);line-height:1;overflow-wrap:anywhere}
.stat .k{color:var(--muted);font-size:13px;margin-top:6px}
h2{font-size:20px;margin:26px 0 12px}
.filters{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 16px}
.filters button{border:1px solid var(--line);background:var(--panel);color:var(--muted);padding:7px 16px;border-radius:999px;font-weight:700;cursor:pointer;font-size:13.5px}
.filters button.on{background:linear-gradient(90deg,var(--silver),var(--blue));color:#081426;border-color:transparent}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,262px),1fr));gap:20px 14px;padding-top:12px}
.card{background:linear-gradient(160deg,var(--panel2),var(--panel));border:1px solid var(--line);border-radius:6px 20px 20px 20px;padding:16px;position:relative;cursor:pointer;text-align:left;color:var(--text);font:inherit;width:100%}
.card .tab{position:absolute;top:-13px;left:-1px;max-width:78%;padding:3px 14px 4px;border:1px solid var(--line);border-bottom:0;border-radius:10px 14px 0 0;background:linear-gradient(90deg,rgba(199,210,224,.30),rgba(56,189,248,.22));color:var(--silver);font-size:11.5px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.card.sel{border-color:var(--blue);box-shadow:0 0 0 1px var(--blue),0 10px 34px rgba(56,189,248,.22)}
.card .id{color:var(--blue);font-weight:800;font-size:12px;letter-spacing:.12em}
.card .name{font-size:18px;font-weight:750;margin:2px 0 10px;overflow-wrap:anywhere}
.big{font-size:44px;font-weight:850;line-height:1}.big small{font-size:14px;color:var(--muted)}
.badge{display:inline-block;padding:3px 10px;border-radius:999px;font-size:12px;font-weight:700;border:1px solid var(--line);margin-left:8px;vertical-align:middle}
.b-preferred{color:#7dd3fc}.b-approved{color:var(--blue)}.b-watch{color:var(--yellow)}.b-at_risk{color:var(--red)}
.meter{height:8px;border-radius:99px;background:#0b1a2e;margin:10px 0 4px;overflow:hidden}
.meter i{display:block;height:100%;border-radius:99px;background:linear-gradient(90deg,var(--silver),var(--blue))}
.rows{color:var(--muted);font-size:13.5px;line-height:1.65;margin-top:8px}
.rows b{color:var(--text);float:right}
.chips{display:flex;flex-wrap:wrap;gap:6px;margin-top:10px}
.chip{font-size:11.5px;font-weight:700;padding:3px 10px;border-radius:999px;border:1px solid var(--line);color:var(--muted)}
.chip.bad{color:var(--red);border-color:#5f2733}.chip.warn{color:var(--orange);border-color:#5f4027}.chip.ok{color:#7dd3fc}
.panel{background:var(--panel);border:1px solid var(--line);border-radius:20px;padding:18px}
.timeline{display:flex;flex-direction:column;gap:0;margin-top:8px}
.step{display:flex;gap:14px;padding:10px 0;border-left:2px solid var(--line);margin-left:7px;padding-left:20px;position:relative;flex-wrap:wrap}
.step:before{content:"";position:absolute;left:-8px;top:16px;width:14px;height:14px;border-radius:50%;background:var(--bg);border:3px solid var(--silver)}
.step.done:before{border-color:#7dd3fc;background:#7dd3fc}
.step.blocked:before{border-color:var(--orange)}
.step.overdue:before{border-color:var(--red);box-shadow:0 0 12px rgba(248,113,113,.7)}
.step .nm{font-weight:750}.step .meta{color:var(--muted);font-size:13px}
.alerts{display:flex;flex-direction:column;gap:9px}
.alert{display:flex;flex-wrap:wrap;gap:8px 14px;align-items:center;background:var(--panel);border:1px solid var(--line);border-left:5px solid var(--yellow);border-radius:14px;padding:11px 15px}
.alert.critical{border-left-color:var(--red)}.alert.high{border-left-color:var(--orange)}
.alert .sev{font-weight:800}.alert .det{color:var(--muted);font-size:12.5px;overflow-wrap:anywhere}
form{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,170px),1fr));gap:12px}
label{font-size:13px;color:var(--muted);display:flex;flex-direction:column;gap:5px}
input{background:#0a1626;border:1px solid var(--line);border-radius:12px;color:var(--text);padding:10px 12px;font-size:15px;width:100%}
.btn{border:0;border-radius:999px;padding:11px 22px;font-weight:800;cursor:pointer;background:linear-gradient(90deg,var(--silver),var(--blue));color:#081426;font-size:15px}
.btn.ghost{background:transparent;border:1px solid var(--line);color:var(--blue)}
.muted{color:var(--muted)}footer{margin-top:34px;color:var(--muted);font-size:13px;line-height:1.6}
</style>
</head>
<body>
<div class="wrap">
<header>
  <div class="brand">
    <div class="wallet" aria-hidden="true"></div>
    <div>
      <h1><span class="n">ARA 1245</span> · <span data-i18n="title"></span></h1>
      <p class="sub" data-i18n="subtitle"></p>
      <span class="pill" data-i18n="wallet"></span>
    </div>
  </div>
  <nav class="langs" aria-label="Language">
    <button type="button" data-lang="en">EN</button>
    <button type="button" data-lang="pt">PT</button>
    <button type="button" data-lang="es">ES</button>
  </nav>
</header>

<section class="stats" id="stats"></section>

<h2 data-i18n="suppliers"></h2>
<div class="filters" id="filters"></div>
<section class="grid" id="grid"><p class="muted" data-i18n="loading"></p></section>

<h2 data-i18n="detail"></h2>
<section class="panel" id="detail"></section>

<h2 data-i18n="alerts"></h2>
<section class="alerts" id="alerts"></section>

<h2 data-i18n="recommendations"></h2>
<section class="panel"><ul id="recs" style="margin:0;padding-left:20px;line-height:1.7"></ul>
<p style="margin:14px 0 0"><button class="btn ghost" id="reload" type="button" data-i18n="loadDemo"></button></p></section>

<h2 data-i18n="analyzeTitle"></h2>
<section class="panel">
  <p class="muted" data-i18n="analyzeHint"></p>
  <form id="form">
    <label><span data-i18n="fName"></span><input id="f-name" required value="Acme Parts"></label>
    <label><span data-i18n="fCategory"></span><input id="f-cat" required value="Components"></label>
    <label><span data-i18n="fSpend"></span><input id="f-spend" type="number" min="0" step="any" required value="150000"></label>
    <label><span data-i18n="fOnTime"></span><input id="f-ontime" type="number" min="0" max="100" step="any" required value="88"></label>
    <label><span data-i18n="fQuality"></span><input id="f-quality" type="number" min="0" max="100" step="any" required value="93"></label>
    <label><span data-i18n="fCost"></span><input id="f-cost" type="number" min="0" max="100" step="any" required value="80"></label>
    <label><span data-i18n="fResp"></span><input id="f-resp" type="number" min="0" max="100" step="any" required value="75"></label>
    <label><span>&nbsp;</span><button class="btn" type="submit" data-i18n="analyze"></button></label>
  </form>
  <div id="result" style="margin-top:16px"></div>
</section>

<footer>
  <p data-i18n="limits"></p>
  <p data-i18n="footer"></p>
</footer>
</div>

<script id="i18n-data" type="application/json">${i18nJson}</script>
<script>
var I18N = JSON.parse(document.getElementById("i18n-data").textContent);
var lang = localStorage.getItem("ara1245-lang") || "en";
if (!I18N[lang]) lang = "en";
var data = null, filter = "all", selected = null;
function t(k){ return I18N[lang][k] || k; }
function esc(s){ return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/"/g,"&quot;"); }
function money(v){ return Number(v).toLocaleString(lang === "en" ? "en-US" : lang === "pt" ? "pt-BR" : "es-ES"); }

function applyStatic(){
  document.documentElement.lang = lang === "pt" ? "pt-BR" : lang;
  document.title = "ARA 1245 · " + t("title");
  document.querySelectorAll("[data-i18n]").forEach(function(el){ el.textContent = t(el.getAttribute("data-i18n")); });
  document.querySelectorAll("[data-lang]").forEach(function(b){
    b.classList.toggle("on", b.getAttribute("data-lang") === lang);
  });
}
function stat(v,k){ return '<div class="stat"><div class="v">'+esc(v)+'</div><div class="k">'+esc(k)+'</div></div>'; }
function chips(p){
  var h = "";
  if (p.processes.overdue) h += '<span class="chip bad">'+p.processes.overdue+" "+esc(t("overdue"))+"</span>";
  if (p.processes.blocked) h += '<span class="chip warn">'+p.processes.blocked+" "+esc(t("blocked"))+"</span>";
  h += '<span class="chip ok">'+p.processes.done+"/"+p.processes.total+" "+esc(t("done"))+"</span>";
  return h;
}
function render(){
  applyStatic();
  if (!data) return;
  var s = data.summary;
  document.getElementById("stats").innerHTML =
    stat(s.spendWeightedScore + "/100", t("weightedScore")) +
    stat(money(s.totalSpend), t("totalSpend")) +
    stat(s.supplierCount, t("supplierCount")) +
    stat(data.alerts.length, t("activeAlerts"));
  var bands = ["all","preferred","approved","watch","at_risk"];
  document.getElementById("filters").innerHTML = bands.map(function(b){
    var label = b === "all" ? t("filterAll") : t("band_" + b);
    return '<button type="button" data-filter="'+b+'" class="'+(filter===b?"on":"")+'">'+esc(label)+"</button>";
  }).join("");
  document.querySelectorAll("[data-filter]").forEach(function(b){
    b.addEventListener("click", function(){ filter = b.getAttribute("data-filter"); render(); });
  });
  var list = data.suppliers.filter(function(p){ return filter === "all" || p.band === filter; });
  document.getElementById("grid").innerHTML = list.map(function(p){
    return '<button type="button" class="card'+(selected===p.id?" sel":"")+'" data-id="'+esc(p.id)+'">' +
      '<span class="tab">'+esc(p.category)+"</span>" +
      '<div class="id">'+esc(p.id)+"</div>" +
      '<div class="name">'+esc(p.name)+"</div>" +
      '<div class="big">'+p.score+'<small>/100 '+esc(t("score"))+'</small>' +
      '<span class="badge b-'+p.band+'">'+esc(t("band_"+p.band))+"</span></div>" +
      '<div class="meter"><i style="width:'+p.score+'%"></i></div>' +
      '<div class="rows">' +
      esc(t("onTime"))+" <b>"+p.indicators.onTime+"%</b><br>" +
      esc(t("quality"))+" <b>"+p.indicators.quality+"%</b><br>" +
      esc(t("cost"))+" <b>"+p.indicators.cost+"/100</b><br>" +
      esc(t("spendShare"))+" <b>"+p.spendSharePct+"%</b><br>" +
      esc(t("nextDue"))+" <b>"+esc(p.processes.nextDue || t("noNextDue"))+"</b></div>" +
      '<div class="chips">'+chips(p)+"</div></button>";
  }).join("");
  document.querySelectorAll(".card[data-id]").forEach(function(c){
    c.addEventListener("click", function(){ selected = c.getAttribute("data-id"); render(); });
  });
  renderDetail();
  document.getElementById("alerts").innerHTML = data.alerts.length
    ? data.alerts.map(function(a){
        return '<div class="alert '+a.severity+'"><span class="sev">'+esc(t("sev_"+a.severity))+"</span>" +
          "<span><b>"+esc(a.supplierId)+"</b> · "+esc(t("alert_"+a.type))+"</span>" +
          '<span class="det">'+esc(a.detail)+"</span></div>";
      }).join("")
    : '<p class="muted">'+esc(t("noAlerts"))+"</p>";
  document.getElementById("recs").innerHTML = s.recommendations.map(function(r){
    return "<li>"+esc(t(r))+"</li>";
  }).join("");
}
function renderDetail(){
  var el = document.getElementById("detail");
  var p = data && data.suppliers.filter(function(x){ return x.id === selected; })[0];
  if (!p){ el.innerHTML = '<p class="muted" style="margin:0">'+esc(t("selectHint"))+"</p>"; return; }
  var steps = p.processList.map(function(pr){
    var cls = pr.status === "done" ? "done" : pr.overdue ? "overdue" : pr.status === "blocked" ? "blocked" : "";
    return '<div class="step '+cls+'"><span class="nm">'+esc(pr.name)+"</span>" +
      '<span class="badge b-'+(pr.overdue ? "at_risk" : pr.status === "done" ? "preferred" : "approved")+'">' +
      esc(t("status_"+pr.status)) + (pr.overdue ? " · " + esc(t("overdue")) : "") + "</span>" +
      '<span class="meta">'+esc(t("stage"))+": "+esc(pr.stage)+" · "+esc(t("due"))+" "+esc(pr.dueDate) +
      " · "+esc(t("progress"))+" "+pr.progressPct+"%</span></div>";
  }).join("");
  el.innerHTML =
    '<div class="id" style="color:var(--blue);font-weight:800;letter-spacing:.12em">'+esc(p.id)+" · "+esc(p.category)+"</div>" +
    '<div style="font-size:22px;font-weight:800;margin:4px 0 8px">'+esc(p.name)+
    ' <span class="badge b-'+p.band+'">'+esc(t("band_"+p.band))+" · "+p.score+"/100</span></div>" +
    '<div class="rows" style="max-width:520px">' +
    esc(t("onTime"))+" <b>"+p.indicators.onTime+"%</b><br>" +
    esc(t("quality"))+" <b>"+p.indicators.quality+"%</b><br>" +
    esc(t("cost"))+" <b>"+p.indicators.cost+"/100</b><br>" +
    esc(t("responsiveness"))+" <b>"+p.indicators.responsiveness+"%</b><br>" +
    esc(t("processes"))+" · "+esc(t("completion"))+" <b>"+p.processes.completionPct+"%</b></div>" +
    '<div class="timeline">'+steps+"</div>";
}
function load(){
  fetch("/api/demo").then(function(r){ return r.json(); }).then(function(d){
    data = d; if (!selected && d.suppliers.length) selected = d.suppliers[0].id; render();
  }).catch(function(){ document.getElementById("grid").innerHTML = '<p class="muted">'+esc(t("error"))+"</p>"; });
}
document.querySelectorAll("[data-lang]").forEach(function(b){
  b.addEventListener("click", function(){
    lang = b.getAttribute("data-lang");
    localStorage.setItem("ara1245-lang", lang);
    render();
  });
});
document.getElementById("reload").addEventListener("click", load);
document.getElementById("form").addEventListener("submit", function(ev){
  ev.preventDefault();
  var body = { suppliers: [{
    id: "U1", name: document.getElementById("f-name").value,
    category: document.getElementById("f-cat").value,
    annualSpend: Number(document.getElementById("f-spend").value),
    onTimePct: Number(document.getElementById("f-ontime").value),
    qualityPct: Number(document.getElementById("f-quality").value),
    costScore: Number(document.getElementById("f-cost").value),
    responsivenessPct: Number(document.getElementById("f-resp").value)
  }]};
  fetch("/api/analyze", { method: "POST", headers: {"content-type":"application/json"},
    body: JSON.stringify(body) })
    .then(function(r){ if (!r.ok) throw new Error("bad"); return r.json(); })
    .then(function(d){
      var p = d.suppliers[0];
      document.getElementById("result").innerHTML =
        "<b>"+esc(t("result"))+":</b> "+esc(p.name)+" — "+p.score+"/100 · "+
        esc(t("band_"+p.band))+" · "+esc(t("onTime"))+" "+p.indicators.onTime+"% · "+
        esc(t("quality"))+" "+p.indicators.quality+"%";
    })
    .catch(function(){
      document.getElementById("result").innerHTML = '<span class="muted">'+esc(t("error"))+"</span>";
    });
});
applyStatic();
load();
</script>
</body>
</html>
`;
}
