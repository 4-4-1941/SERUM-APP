/* Simulacro ENAM: módulo diferido.
 * Carga banco-preguntas/enam/enam.json solo al abrir la sección.
 * Guarda avance con loadProgress / saveProgress (core/sip-storage.js).
 */
const ENAM_PROGRESS_KEY = "enam_progreso";
let enamBanco = null;
let enamCola = [];
let enamIdx = 0;
let enamAciertos = 0;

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

function renderEnam() {
  pageTitle.textContent = "Simulacro ENAM";
  pageSubtitle.textContent = "Banco de exámenes ENAM. Tu avance se guarda en este dispositivo.";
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
      <label>Número de preguntas:
        <select id="enam-n"><option>20</option><option selected>40</option><option>60</option><option>100</option></select>
      </label>
      <div style="margin-top:12px"><button id="enam-iniciar" class="action-btn" type="button">Iniciar simulacro</button></div>
    </section>`;
  document.getElementById("enam-iniciar").addEventListener("click", enamIniciar);
}

function enamIniciar() {
  const n = Math.min(parseInt(document.getElementById("enam-n").value, 10), enamPreguntasTotales());
  enamCola = enamMezclar(enamBanco.map((p, i) => ({ ...p, _pos: i }))).slice(0, n).map(p => {
    const orden = enamMezclar([0, 1, 2, 3]);
    return { ...p, alternativas: orden.map(i => p.alternativas[i]), correcta: orden.indexOf(p.correcta) };
  });
  enamIdx = 0; enamAciertos = 0;
  enamMostrar();
}

function enamMostrar() {
  const p = enamCola[enamIdx];
  root.innerHTML = `
    <section class="card">
      <div class="label">Pregunta ${enamIdx + 1} de ${enamCola.length}</div>
      <div class="label" style="font-size:12px">${p.fuente}</div>
      <p style="font-size:16px;line-height:1.5">${p.pregunta}</p>
      <div id="enam-alts"></div>
      <div id="enam-retro" hidden></div>
    </section>`;
  const cont = document.getElementById("enam-alts");
  p.alternativas.forEach((t, i) => {
    const b = document.createElement("button");
    b.type = "button"; b.className = "action-btn"; b.style.display = "block"; b.style.width = "100%"; b.style.textAlign = "left"; b.style.margin = "6px 0";
    b.textContent = "ABCD"[i] + ". " + t;
    b.addEventListener("click", () => enamResponder(i));
    cont.appendChild(b);
  });
}

function enamResponder(i) {
  const p = enamCola[enamIdx];
  const botones = document.querySelectorAll("#enam-alts button");
  botones.forEach(b => b.disabled = true);
  botones[p.correcta].style.outline = "3px solid #1e7d4f";
  if (i !== p.correcta) botones[i].style.outline = "3px solid #b3261e"; else enamAciertos++;

  // Guardar avance: pregunta contada una sola vez por posición en el banco
  const prog = loadProgress(ENAM_PROGRESS_KEY, { contestadas: [], aciertos: 0, intentos: 0 });
  if (!prog.contestadas.includes(p._pos)) prog.contestadas.push(p._pos);
  prog.intentos += 1;
  if (i === p.correcta) prog.aciertos += 1;
  saveProgress(ENAM_PROGRESS_KEY, prog);

  const retro = document.getElementById("enam-retro");
  const aviso = /pendiente/i.test(p.estado) ? `<p class="label">Clave pendiente de revisión humana.</p>` : "";
  retro.hidden = false;
  retro.innerHTML = `<div style="margin-top:12px;padding:10px;border-left:4px solid #2a5db0">${p.justificacion_tecnica}</div>${aviso}
    <button id="enam-sig" class="action-btn" type="button" style="margin-top:10px">${enamIdx + 1 < enamCola.length ? "Siguiente →" : "Ver resultado"}</button>`;
  document.getElementById("enam-sig").addEventListener("click", enamSiguiente);
}

function enamSiguiente() {
  enamIdx++;
  if (enamIdx < enamCola.length) return enamMostrar();
  root.innerHTML = `
    <section class="card">
      <h2>Resultado</h2>
      <p>Aciertos: ${enamAciertos} de ${enamCola.length} (${Math.round(100 * enamAciertos / enamCola.length)} %)</p>
      <button id="enam-volver" class="action-btn" type="button">Volver al inicio ENAM</button>
    </section>`;
  document.getElementById("enam-volver").addEventListener("click", enamPantallaInicio);
}
