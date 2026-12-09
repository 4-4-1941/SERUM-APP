/* Simulacro ENAM por bloques (core/view-enam.js).
 * Elige 20, 40, 60 o 100 preguntas. Formato: una pregunta a la vez,
 * burbujas A–D, "Sin marcar", "Confirmar y siguiente →".
 * Tiempo proporcional: 180 min (3 horas continuas) para 180 preguntas (60 s por pregunta).
 * Resultado y justificaciones al finalizar.
 */
const ENAM_PROGRESS_KEY = "enam_progreso";
const ENAM_OPCIONES = [
  { n: 20, etiqueta: "20 preguntas" },
  { n: 40, etiqueta: "40 preguntas" },
  { n: 60, etiqueta: "60 preguntas" },
  { n: 180, etiqueta: "Examen completo · 180 preguntas · oficial (3 horas continuas)" }
];
const ENAM_SEG_POR_PREGUNTA = 60; // 180 min (3 horas continuas) / 180 preguntas
let enamBanco = null;
let enamCola = [];
let enamMarcadas = [];
let enamConfirmadas = [];
let enamIdx = 0;
let enamTiempo = 0;
let enamTimer = null;

function enamPreguntasTotales() { return enamBanco ? enamBanco.length : 0; }

function enamCargarBanco() {
  if (enamBanco) return Promise.resolve(enamBanco);
  const url = new URL("../banco-preguntas/enam/enam.json", CORE_MODULE_BASE).href;
  return fetch(url, { cache: "force-cache" })
    .then(r => { if (!r.ok) throw new Error("HTTP " + r.status); return r.json(); })
    .then(d => { enamBanco = d.preguntas; return enamBanco; });
}

function enamMezclar(a) {
  a = a.slice();
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}

function enamFmt(seg) {
  const m = Math.floor(seg / 60), s = seg % 60;
  return String(m).padStart(2, "0") + ":" + String(s).padStart(2, "0");
}

function renderEnam() {
  pageTitle.textContent = "Simulacro ENAM";
  pageSubtitle.textContent = "Bloques de preguntas con tiempo proporcional.";
  root.innerHTML = `<section class="card"><p>Cargando banco ENAM…</p></section>`;
  enamCargarBanco().then(() => enamPantallaInicio()).catch(e => {
    root.innerHTML = `<section class="card"><p>No se pudo cargar el banco ENAM (${e.message}).</p></section>`;
  });
}

const ENAM_COLORES = ["#2a5db0","#1e7d4f","#b3261e","#c98a1b","#7a4fb3","#0f8a8a","#8a5a3c","#5b6474"];

function enamEstadisticas(prog) {
  const det = prog.detalle || {};
  const por = {};
  Object.keys(det).forEach(pos => {
    const eje = enamBanco[pos].eje || "Sin eje";
    por[eje] = por[eje] || { total: 0, ok: 0 };
    por[eje].total++; if (det[pos]) por[eje].ok++;
  });
  return por;
}

function enamTorta(datos) {
  const total = datos.reduce((a, d) => a + d.valor, 0);
  if (!total) return `<p class="mut">Aún no hay fallos registrados.</p>`;
  let ang = -Math.PI / 2, paths = "", leyenda = "";
  datos.forEach((d, i) => {
    if (d.valor === 0) return;
    const frac = d.valor / total, a2 = ang + frac * 2 * Math.PI;
    const x1 = 60 + 55 * Math.cos(ang), y1 = 60 + 55 * Math.sin(ang);
    const x2 = 60 + 55 * Math.cos(a2), y2 = 60 + 55 * Math.sin(a2);
    const grande = frac > 0.5 ? 1 : 0;
    const col = ENAM_COLORES[i % ENAM_COLORES.length];
    paths += frac >= 0.999
      ? `<circle cx="60" cy="60" r="55" fill="${col}"/>`
      : `<path d="M60 60 L${x1.toFixed(2)} ${y1.toFixed(2)} A55 55 0 ${grande} 1 ${x2.toFixed(2)} ${y2.toFixed(2)} Z" fill="${col}"/>`;
    leyenda += `<div style="display:flex;align-items:center;gap:6px;font-size:13px"><span style="width:12px;height:12px;border-radius:3px;background:${col};display:inline-block"></span>${d.eje}: ${(100 * frac).toFixed(0)} % de los fallos</div>`;
    ang = a2;
  });
  return `<div style="display:flex;gap:16px;align-items:center;flex-wrap:wrap">
    <svg width="120" height="120" viewBox="0 0 120 120" aria-label="Fallos por eje temático">${paths}</svg>
    <div style="display:grid;gap:4px">${leyenda}</div></div>`;
}

function enamTablaEjes(por) {
  const filas = Object.keys(por).sort().map(e => {
    const x = por[e], pct = Math.round(100 * x.ok / x.total);
    return `<tr><td>${e}</td><td style="text-align:right">${x.ok} / ${x.total}</td><td style="text-align:right"><strong>${pct} %</strong></td></tr>`;
  }).join("");
  return `<table style="width:100%;font-size:14px;border-collapse:collapse">
    <tr><th style="text-align:left">Eje temático</th><th style="text-align:right">Correctas</th><th style="text-align:right">% acierto</th></tr>${filas}</table>`;
}

function enamPantallaInicio() {
  clearInterval(enamTimer);
  const prog = loadProgress(ENAM_PROGRESS_KEY, { contestadas: [], aciertos: 0, intentos: 0 });
  const pct = Math.round(100 * prog.contestadas.length / enamPreguntasTotales());
  const por = enamEstadisticas(prog);
  const datosTorta = Object.keys(por).map(e => ({ eje: e, valor: por[e].total - por[e].ok }));
  const pesos = {};
  enamBanco.forEach(x => { const e = x.eje || "Sin eje"; pesos[e] = (pesos[e] || 0) + 1; });
  const filasBlueprint = Object.keys(pesos).sort().map(e =>
    `<tr><td>${e}</td><td style="text-align:right">${pesos[e]}</td><td style="text-align:right"><strong>${(100 * pesos[e] / enamBanco.length).toFixed(1)} %</strong></td></tr>`).join("");
  const bloqueBlueprint = `<section class="panel" style="margin-top:14px"><h3 class="section-title">Blueprint ENAM · peso por eje</h3>
    <table style="width:100%;font-size:14px;border-collapse:collapse">
    <tr><th style="text-align:left">Competencia</th><th style="text-align:right">Preguntas</th><th style="text-align:right">Peso</th></tr>${filasBlueprint}</table>
    <p class="label" style="font-size:12px;margin-top:8px">Clasificación por IA pendiente de revisión humana.</p></section>`;
  const hayDatos = Object.keys(por).length > 0;
  const bloqueEstad = `<section class="panel" style="margin-top:14px"><h3 class="section-title">Dónde fallas por eje temático</h3>
         ${hayDatos ? enamTorta(datosTorta) : `<p class="label">Aún no hay respuestas registradas. Completa un bloque para ver la distribución de fallos por eje.</p>`}
         ${hayDatos ? `<div style="margin-top:12px">${enamTablaEjes(por)}</div>` : ""}</section>`;
  const botones = ENAM_OPCIONES.map((o, i) => {
    const min = Math.round(o.n * ENAM_SEG_POR_PREGUNTA / 60);
    return `<button type="button" class="action-btn enam-bloque" data-i="${i}" style="display:block;width:100%;margin:6px 0;text-align:left">${o.etiqueta} · ${min} min</button>`;
  }).join("");
  root.innerHTML = `
    <section class="grid metrics">
      <div class="card"><span class="label">Avance ENAM</span><div class="value">${pct}%</div></div>
      <div class="card"><span class="label">Contestadas</span><div class="value">${prog.contestadas.length} / ${enamPreguntasTotales()}</div></div>
      <div class="card"><span class="label">Aciertos totales</span><div class="value">${prog.aciertos}</div></div>
    </section>
    <section class="card" style="margin-top:14px">
      <p>Elige el tamaño del bloque. Puedes cambiar la alternativa hasta confirmarla. El resultado se muestra al finalizar.</p>
      <div>${botones}</div>
    </section>
    ${bloqueBlueprint}
    ${bloqueEstad}`;
  root.querySelectorAll(".enam-bloque").forEach(b => b.addEventListener("click", () => enamIniciar(ENAM_OPCIONES[+b.dataset.i].n)));
}

function enamIniciar(n) {
  n = Math.min(n, enamPreguntasTotales());
  enamCola = enamMezclar(enamBanco.map((p, i) => ({ ...p, _pos: i }))).slice(0, n).map(p => {
    const orden = enamMezclar([0, 1, 2, 3]);
    return { ...p, alternativas: orden.map(i => p.alternativas[i]), correcta: orden.indexOf(p.correcta) };
  });
  enamMarcadas = new Array(enamCola.length).fill(null);
  enamConfirmadas = new Array(enamCola.length).fill(false);
  enamIdx = 0;
  enamTiempo = n * ENAM_SEG_POR_PREGUNTA;
  clearInterval(enamTimer);
  enamTimer = setInterval(() => {
    enamTiempo--;
    const t = document.getElementById("enam-tiempo");
    if (t) t.textContent = enamFmt(Math.max(enamTiempo, 0));
    if (enamTiempo <= 0) { clearInterval(enamTimer); enamFinalizar(); }
  }, 1000);
  enamMostrar();
}

function enamMostrar() {
  const p = enamCola[enamIdx];
  const marcada = enamMarcadas[enamIdx];
  const ultima = enamIdx === enamCola.length - 1;
  const pct = Math.round(100 * enamIdx / enamCola.length);
  const opciones = p.alternativas.map((t, k) =>
    `<button class="option-btn${marcada === k ? " selected" : ""}" data-opt="${k}">${"ABCD"[k]}. ${t}</button>`).join("");
  const burbujas = p.alternativas.map((_, k) =>
    `<button type="button" class="answer-bubble${marcada === k ? " selected" : ""}" data-opt="${k}" aria-pressed="${marcada === k}" aria-label="Marcar alternativa ${"ABCD"[k]}"><span>${"ABCD"[k]}</span></button>`).join("");
  root.innerHTML = `
    <section class="panel">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px">
        <span class="badge">ENAM · bloque</span>
        <div style="display:flex;gap:8px;align-items:center">
          <span class="badge" id="enam-tiempo" style="background:#F1E9D8;color:#8A6D3B">${enamFmt(enamTiempo)}</span>
          <button class="action-btn secondary" id="enam-finalizar" style="margin:0;padding:6px 10px;font-size:12px">Finalizar ahora</button>
        </div>
      </div>
      <div class="bar" style="margin-bottom:14px"><span style="width:${pct}%"></span></div>
      <p><strong>${p.pregunta}</strong></p>
      <div class="option-list">${opciones}</div>
      <div class="current-answer-sheet" aria-label="Fila óptica de la pregunta actual">
        <div class="optical-row-number"><span>Pregunta</span><strong>${enamIdx + 1}</strong></div>
        <div class="answer-bubbles">${burbujas}</div>
        <span class="enam-estado">${marcada === null ? "Sin marcar" : "Respuesta reflejada: " + "ABCD"[marcada]}</span>
      </div>
      <div style="margin-top:12px"><button id="enam-sig" class="action-btn" type="button">${ultima ? "Confirmar y finalizar" : "Confirmar y siguiente →"}</button></div>
      <p class="label" style="margin-top:10px;font-size:13px">Puedes cambiar la alternativa hasta que toques este botón. El resultado se muestra al finalizar.</p>
    </section>`;
  root.querySelectorAll(".option-btn, .answer-bubble").forEach(b => b.addEventListener("click", () => enamMarcar(+b.dataset.opt)));
  document.getElementById("enam-sig").addEventListener("click", enamConfirmar);
  document.getElementById("enam-finalizar").addEventListener("click", () => {
    if (confirm("¿Finalizar el simulacro ahora con el avance actual?")) enamFinalizar();
  });
}

function enamMarcar(k) {
  if (enamConfirmadas[enamIdx]) return;
  enamMarcadas[enamIdx] = k;
  root.querySelectorAll(".option-btn, .answer-bubble").forEach(b => {
    const on = +b.dataset.opt === k;
    b.classList.toggle("selected", on);
    b.setAttribute("aria-pressed", String(on));
  });
  const estado = root.querySelector(".enam-estado");
  if (estado) estado.textContent = "Respuesta reflejada: " + "ABCD"[k];
}

function enamConfirmar() {
  enamConfirmadas[enamIdx] = true;
  if (enamIdx < enamCola.length - 1) { enamIdx++; enamMostrar(); }
  else enamFinalizar();
}

function enamFinalizar() {
  clearInterval(enamTimer);
  const prog = loadProgress(ENAM_PROGRESS_KEY, { contestadas: [], aciertos: 0, intentos: 0 });
  let aciertos = 0, sin = 0;
  enamCola.forEach((p, i) => {
    const r = enamMarcadas[i];
    if (r === null) { sin++; return; }
    if (!prog.contestadas.includes(p._pos)) prog.contestadas.push(p._pos);
    prog.intentos += 1;
    if (r === p.correcta) { aciertos++; prog.aciertos += 1; }
    prog.detalle = prog.detalle || {};
    prog.detalle[p._pos] = (r === p.correcta);
  });
  saveProgress(ENAM_PROGRESS_KEY, prog);

  const revision = enamCola.map((p, i) => {
    const r = enamMarcadas[i];
    const estado = r === null ? "Sin marcar" : (r === p.correcta ? "Correcta" : "Incorrecta");
    const aviso = /pendiente/i.test(p.estado) ? " · clave pendiente de revisión" : "";
    return `<div style="padding:8px 0;border-bottom:1px solid #0001">
      <div><strong>${i + 1}.</strong> ${p.pregunta}</div>
      <div class="label">Tu respuesta: ${r === null ? "—" : "ABCD"[r]} · Correcta: ${"ABCD"[p.correcta]} · ${estado}${aviso}</div>
      <div style="margin-top:4px;font-size:14px">${p.justificacion_tecnica}</div></div>`;
  }).join("");

  root.innerHTML = `
    <section class="card">
      <h2>Resultado</h2>
      <p>Aciertos: ${aciertos} de ${enamCola.length} (${Math.round(100 * aciertos / enamCola.length)} %)</p>
      <p class="label">Sin marcar: ${sin}</p>
      <button id="enam-volver" class="action-btn" type="button">Volver al inicio ENAM</button>
    </section>
    <section class="card">${revision}</section>`;
  document.getElementById("enam-volver").addEventListener("click", enamPantallaInicio);
}
