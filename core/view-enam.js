/* Simulacro ENAM por bloques (core/view-enam.js).
 * Elige 20, 40, 60 o 100 preguntas. Formato: una pregunta a la vez,
 * burbujas A–D, "Sin marcar", "Confirmar y siguiente →".
 * Tiempo proporcional: 120 min para 180 preguntas (40 s por pregunta).
 * Resultado y justificaciones al finalizar.
 */
const ENAM_PROGRESS_KEY = "enam_progreso";
const ENAM_OPCIONES = [20, 40, 60, 100, 180];
const ENAM_SEG_POR_PREGUNTA = 40; // 120 min / 180 preguntas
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

function enamPantallaInicio() {
  clearInterval(enamTimer);
  const prog = loadProgress(ENAM_PROGRESS_KEY, { contestadas: [], aciertos: 0, intentos: 0 });
  const pct = Math.round(100 * prog.contestadas.length / enamPreguntasTotales());
  const botones = ENAM_OPCIONES.map(n => {
    const min = Math.round(n * ENAM_SEG_POR_PREGUNTA / 60);
    return `<button type="button" class="action-btn enam-bloque" data-n="${n}" style="margin:6px 6px 6px 0">${n} preguntas · ${min} min</button>`;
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
    </section>`;
  root.querySelectorAll(".enam-bloque").forEach(b => b.addEventListener("click", () => enamIniciar(+b.dataset.n)));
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
