/* Simulacro ENAM: módulo diferido.
 * Formato ENAM: 180 preguntas, 120 minutos, hoja de respuestas con burbujas.
 * Justificaciones se muestran al entregar. Avance en localStorage (sip-storage.js).
 */
const ENAM_PROGRESS_KEY = "enam_progreso";
const ENAM_N = 180;
const ENAM_MINUTOS = 120;
let enamBanco = null;
let enamCola = [];
let enamRespuestas = [];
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
  pageSubtitle.textContent = "180 preguntas · 120 minutos · hoja de respuestas.";
  root.innerHTML = `<section class="card"><p>Cargando banco ENAM…</p></section>`;
  enamCargarBanco().then(() => enamPantallaInicio()).catch(e => {
    root.innerHTML = `<section class="card"><p>No se pudo cargar el banco ENAM (${e.message}).</p></section>`;
  });
}

function enamPantallaInicio() {
  const prog = loadProgress(ENAM_PROGRESS_KEY, { contestadas: [], aciertos: 0, intentos: 0 });
  const pct = Math.round(100 * prog.contestadas.length / enamPreguntasTotales());
  root.innerHTML = `
    <section class="grid metrics">
      <div class="card"><span class="label">Avance ENAM</span><div class="value">${pct}%</div></div>
      <div class="card"><span class="label">Preguntas contestadas</span><div class="value">${prog.contestadas.length} / ${enamPreguntasTotales()}</div></div>
      <div class="card"><span class="label">Aciertos totales</span><div class="value">${prog.aciertos}</div></div>
    </section>
    <section class="card" style="margin-top:14px">
      <p>Simulacro de ${ENAM_N} preguntas con tiempo de ${ENAM_MINUTOS} minutos. Las justificaciones se muestran al entregar.</p>
      <button id="enam-iniciar" class="action-btn" type="button">Iniciar simulacro</button>
    </section>`;
  document.getElementById("enam-iniciar").addEventListener("click", enamIniciar);
}

function enamIniciar() {
  const n = Math.min(ENAM_N, enamPreguntasTotales());
  enamCola = enamMezclar(enamBanco.map((p, i) => ({ ...p, _pos: i }))).slice(0, n).map(p => {
    const orden = enamMezclar([0, 1, 2, 3]);
    return { ...p, alternativas: orden.map(i => p.alternativas[i]), correcta: orden.indexOf(p.correcta) };
  });
  enamRespuestas = new Array(enamCola.length).fill(null);
  enamTiempo = ENAM_MINUTOS * 60;
  enamDibujarHoja();
  clearInterval(enamTimer);
  enamTimer = setInterval(() => {
    enamTiempo--;
    const t = document.getElementById("enam-tiempo");
    if (t) t.textContent = enamFmt(Math.max(enamTiempo, 0));
    if (enamTiempo <= 0) { clearInterval(enamTimer); enamEntregar(); }
  }, 1000);
}

function enamDibujarHoja() {
  const filas = enamCola.map((p, i) => {
    const burbujas = p.alternativas.map((_, k) => {
      const sel = enamRespuestas[i] === k ? " selected" : "";
      return `<button type="button" class="answer-bubble${sel}" data-q="${i}" data-opt="${k}" aria-label="Pregunta ${i + 1}, opción ${"ABCD"[k]}">${"ABCD"[k]}</button>`;
    }).join("");
    return `<div class="enam-fila" style="display:flex;align-items:center;gap:8px;padding:6px 0;border-bottom:1px solid #0001">
      <span style="width:44px;text-align:right">${i + 1}.</span>
      <div class="answer-bubbles">${burbujas}</div></div>`;
  }).join("");
  root.innerHTML = `
    <section class="card" style="position:sticky;top:0;z-index:2">
      <strong>Tiempo restante: <span id="enam-tiempo">${enamFmt(enamTiempo)}</span></strong>
      <span class="label">· Contestadas: <span id="enam-cont">0</span> / ${enamCola.length}</span>
      <div style="margin-top:8px"><button id="enam-entregar" class="action-btn" type="button">Entregar hoja</button></div>
    </section>
    <section class="card">${filas}</section>`;
  root.querySelectorAll(".answer-bubble").forEach(b => b.addEventListener("click", () => enamMarcar(+b.dataset.q, +b.dataset.opt)));
  document.getElementById("enam-entregar").addEventListener("click", enamEntregar);
  enamActualizarContador();
}

function enamMarcar(i, k) {
  enamRespuestas[i] = k;
  root.querySelectorAll(`.answer-bubble[data-q="${i}"]`).forEach(b => b.classList.toggle("selected", +b.dataset.opt === k));
  enamActualizarContador();
}

function enamActualizarContador() {
  const c = document.getElementById("enam-cont");
  if (c) c.textContent = enamRespuestas.filter(r => r !== null).length;
}

function enamEntregar() {
  clearInterval(enamTimer);
  const prog = loadProgress(ENAM_PROGRESS_KEY, { contestadas: [], aciertos: 0, intentos: 0 });
  let aciertos = 0;
  enamCola.forEach((p, i) => {
    const r = enamRespuestas[i];
    if (r === null) return;
    if (!prog.contestadas.includes(p._pos)) prog.contestadas.push(p._pos);
    prog.intentos += 1;
    if (r === p.correcta) { aciertos++; prog.aciertos += 1; }
  });
  saveProgress(ENAM_PROGRESS_KEY, prog);

  const sinContestar = enamRespuestas.filter(r => r === null).length;
  const revision = enamCola.map((p, i) => {
    const r = enamRespuestas[i];
    const estado = r === null ? "Sin responder" : (r === p.correcta ? "Correcta" : "Incorrecta");
    const aviso = /pendiente/i.test(p.estado) ? ` · <em>clave pendiente de revisión</em>` : "";
    return `<div style="padding:8px 0;border-bottom:1px solid #0001">
      <div><strong>${i + 1}.</strong> ${p.pregunta}</div>
      <div class="label">Tu respuesta: ${r === null ? "—" : "ABCD"[r]} · Correcta: ${"ABCD"[p.correcta]} · ${estado}${aviso}</div>
      <div style="margin-top:4px;font-size:14px">${p.justificacion_tecnica}</div></div>`;
  }).join("");

  root.innerHTML = `
    <section class="card">
      <h2>Resultado</h2>
      <p>Aciertos: ${aciertos} de ${enamCola.length} (${Math.round(100 * aciertos / enamCola.length)} %)</p>
      <p class="label">Sin responder: ${sinContestar}</p>
      <button id="enam-volver" class="action-btn" type="button">Volver al inicio ENAM</button>
    </section>
    <section class="card">${revision}</section>`;
  document.getElementById("enam-volver").addEventListener("click", enamPantallaInicio);
                         }
                                                                                                                                      
