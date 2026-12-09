/* SIP · Biblioteca educativa NTS MINSA · contenido independiente del motor RAG. */
(() => {
  'use strict';
  const norms = [
    {
      id:'nts-239-2025', code:'NTS N.° 239-MINSA/DGAIN-2025', rm:'RM N.° 894-2025-MINSA',
      title:'Vías de Cuidado Integral en Salud',
      summary:'Establece cómo diseñar e implementar vías de cuidado integral para coordinar la atención de las personas, familias y comunidades entre los distintos prestadores y niveles de atención.',
      purpose:'Finalidad (texto oficial NTS 239-2025): Contribuir al fortalecimiento de la coordinación del cuidado integral de salud de la persona, la familia y la comunidad, entre los prestadores de salud, los usuarios de los servicios de salud, los financiadores y otros actores relacionados, para brindar el cuidado de forma oportuna, continua e integral.',
      scope:'Ámbito de aplicación (texto oficial NTS 239-2025): aplicación obligatoria para el Ministerio de Salud, las Direcciones Regionales de Salud, las Gerencias Regionales de Salud, las Direcciones de Redes Integradas de Salud de Lima Metropolitana, los establecimientos de salud y servicios médicos de apoyo de distintos subsectores, y las instituciones administradoras de fondos de aseguramiento. La lista completa está en el texto oficial.',
      components:[["Definiciones operativas (texto oficial NTS 239-2025)","Definiciones operativas - **Actor social:** Individuo o colectivo con intereses, condiciones y características particulares, capaz de construir y llevar a cabo un proyecto de transformación social para la salud, bienestar y desarrollo de la persona, familia y comunidad del territorio de la RIS. - **Atención de salud:** Provisión de prestaciones de salud individual para la promoción, prevención, recuperación y rehabilitación en salud, que incluye cuidados paliativos, así como prestaciones de salud pública."]],
      practical:"Lectura del texto oficial (NTS 239-2025): Definiciones operativas - **Actor social:** Individuo o colectivo con intereses, condiciones y características particulares, capaz de construir y llevar a cabo un proyecto de transformación social para la salud, bienestar y desarrollo de la persona, familia y comunidad del territorio de la RIS. - **Atención de salud:** Provisión de prestaciones de salud individual para la promoción, prevención, recuperación y rehabilitación en salud, que incluye cuidados paliativos, así como prestaciones de salud pública.",
      limits:'La explicación es introductoria. Para aplicar una vía concreta deben revisarse sus documentos técnicos específicos, los tramos y herramientas establecidos en el texto completo y las disposiciones de la red o autoridad sanitaria correspondiente.',
      source:'https://www.gob.pe/institucion/minsa/normas-legales/7486045-894-2025-minsa', sourceLabel:'Resolución Ministerial N.° 894-2025-MINSA · fuente oficial MINSA',
      corpus:'SIP-AI-RAG: NTS_239-2025_MINSA_DGAIN_Parte_1.md y Parte_2.md; JSON de páginas 001–060 y 061–128. Extracción documental disponible.'
    },
    {
      id:'nts-240-2026', code:'NTS N.° 240-MINSA/DGIESP-2026', rm:'RM N.° 035-2026-MINSA',
      title:'Prevención y control de las Infecciones de Transmisión Sexual',
      summary:'Establece disposiciones sanitarias para orientar la prevención y el control de las infecciones de transmisión sexual en los servicios de salud.',
      purpose:'Finalidad (texto oficial NTS 240-2026): Contribuir a la disminución de las Infecciones de Transmisión Sexual (ITS) en el Perú.',
      scope:'Ámbito de aplicación (texto oficial NTS 240-2026): El presente documento normativo es de aplicación obligatoria a nivel nacional en los establecimientos de salud del Ministerio de Salud, a cargo de las Direcciones de Redes Integradas de Salud (DIRIS); de los Gobiernos Regionales, a cargo de las Direcciones Regionales de Salud (DIRESA), Gerencias Regionales de Salud (GERESA) o las que hagan sus veces a nivel regional; del Seguro Social de Salud (EsSalud); de la Sanidad de las Fuerzas Armadas y de la Policía Nacional del Perú; del Instituto Nacional Penitenciario (INPE); y, privados.',
      components:[["Definiciones operativas (texto oficial NTS 240-2026)","DEFINICIONES OPERATIVAS • Abordaje etiológico de las ITS: Cuando el tratamiento se basa en el hallazgo del agente causal o la confirmación de su presencia a través de pruebas serológicas, microbiológicas y otras de apoyo diagnóstico. • Abordaje sindrómico de las ITS: Cuando el tratamiento se basa en la identificación de síntomas y/o signos fácilmente reconocibles (un síndrome) y la administración de tratamiento para las etiologías más frecuentes del mismo; permite tratar en la primera consulta y se puede realizar aún en establecimientos de salud sin capacidad laboratorial."]],
      practical:"Lectura del texto oficial (NTS 240-2026): DEFINICIONES OPERATIVAS • Abordaje etiológico de las ITS: Cuando el tratamiento se basa en el hallazgo del agente causal o la confirmación de su presencia a través de pruebas serológicas, microbiológicas y otras de apoyo diagnóstico. • Abordaje sindrómico de las ITS: Cuando el tratamiento se basa en la identificación de síntomas y/o signos fácilmente reconocibles (un síndrome) y la administración de tratamiento para las etiologías más frecuentes del mismo; permite tratar en la primera consulta y se puede realizar aún en establecimientos de salud sin capacidad laboratorial.",
      limits:'El JSON consultado contiene 56 páginas con texto extraído, Antes de utilizar esta unidad como guía operativa deben contrastarse el PDF, la resolución aprobatoria, anexos.',
      source:'https://www.gob.pe/institucion/minsa/normas-legales', sourceLabel:'Portal de Normas Legales del MINSA · localizar RM N.° 035-2026-MINSA',
      corpus:'SIP-AI-RAG: knowledge/normas/serums/NTS 240 MINSA DGIESP 2026 RM 035 2026 MINSA.json y PDF asociado. 56/56 páginas con texto;'
    },
    {
      id:'nts-242-2026', code:'NTS N.° 242-MINSA/DGIESP-2026', rm:'RM N.° 074-2026-MINSA',
      title:'Manejo de la Cadena de Frío en las Inmunizaciones',
      summary:'Regula los procedimientos técnicos para conservar, manejar, transportar y distribuir vacunas de uso humano, protegiendo su calidad durante las actividades de inmunización.',
      purpose:'Finalidad (texto oficial NTS 242-2026): Contribuir con el control, eliminación y erradicación de las enfermedades prevenibles por vacunas.',
      scope:'Ámbito de aplicación (texto oficial NTS 242-2026): cumplimiento obligatorio en el MINSA, las DIRESA, las GERESA, las DIRIS, ESSALUD, las sanidades de las Fuerzas Armadas y de la Policía Nacional, los gobiernos locales y sus establecimientos de salud, así como las instituciones privadas que realizan acciones de conservación, manejo, transporte y distribución de vacunas y actividades de vacunación.',
      components:[["Definiciones operativas (texto oficial NTS 242-2026)","DEFINICIONES OPERATIVAS Para efectos de la presente Norma Técnica de Salud, se aplican las siguientes definiciones operativas: 5.1.1. ALMACÉN DE VACUNAS NIVEL NACIONAL Almacén a cargo del Centro Nacional de Abastecimiento de Recursos Estratégicos en Salud (CENARES), operador logístico del Ministerio de Salud, dotado de infraestructura y recursos, que gestiona la conservación de vacunas a temperaturas de refrigeración, congelación, ultracongelación y temperatura controlada, en el marco de la norma sanitaria vigente, según tipo de vacuna. 5.1.2."],["Responsabilidades (texto oficial NTS 242-2026)","RESPONSABILIDADES 7.1. Nivel Nacional El Ministerio de Salud, a través de la Dirección de Inmunizaciones de la DGIESP, es responsable de la difusión, capacitación e implementación de la presente Norma Técnica de Salud, así como del monitoreo, supervisión y evaluación al nivel regional. Nivel Regional Las DIRESA, GERESA y DIRIS son responsables de la difusión de la presente Norma Técnica de Salud en sus jurisdicciones, así como de la supervisión, monitoreo y evaluación de la implementación en los establecimientos de salud públicos y privados."]],
      practical:"Lectura del texto oficial (NTS 242-2026): RESPONSABILIDADES 7.1. Nivel Nacional El Ministerio de Salud, a través de la Dirección de Inmunizaciones de la DGIESP, es responsable de la difusión, capacitación e implementación de la presente Norma Técnica de Salud, así como del monitoreo, supervisión y evaluación al nivel regional. Nivel Regional Las DIRESA, GERESA y DIRIS son responsables de la difusión de la presente Norma Técnica de Salud en sus jurisdicciones, así como de la supervisión, monitoreo y evaluación de la implementación en los establecimientos de salud públicos y privados.",
      limits:'Los rangos de temperatura, tiempos, equipos, acciones ante excursiones térmicas y criterios de uso o descarte deben consultarse en las tablas y apartados exactos del documento oficial. Esta introducción no reemplaza esos parámetros.',
      source:'https://www.gob.pe/institucion/minsa/normas-legales', sourceLabel:'Portal de Normas Legales del MINSA · localizar RM N.° 074-2026-MINSA',
      corpus:'SIP-AI-RAG: knowledge/normas/serums/nts-242-minsa-dgiesp-2026-cadena-frio.md y PDF nts-242-minsa-rm-074-2026-minsa.pdf. El Markdown contiene OCR con errores visibles; tablas y parámetros requieren contraste con el PDF antes de convertirlos en material operativo.'
    },
    {
      id:'nts-244-2026', code:'NTS N.° 244-MINSA/DGAIN-2026', rm:'RM N.° 115-2026-MINSA',
      title:'Unidad Productora de Servicios de Salud Cuidados Intensivos',
      summary:'Establece el marco técnico para organizar y gestionar la UPSS Cuidados Intensivos, incluyendo la atención del paciente crítico y los requerimientos de seguridad, recursos y funcionamiento.',
      purpose:'Finalidad (texto oficial NTS 244-2026): Contribuir a mejorar la calidad, seguridad y oportunidad de la atención de salud de los pacientes en estado crítico en los establecimientos de salud a nivel nacional que cuentan con Unidad Productora de Servicios de Salud Cuidados Intensivos.',
      scope:'Ámbito de aplicación (texto oficial NTS 244-2026): La presente Norma Técnica de Salud es de aplicación obligatoria para las Direcciones y Gerencias Regionales de Salud y las Direcciones de Redes Integradas de Salud de Lima Metropolitana, así como, en los establecimientos de salud que cuentan con la UPSS Cuidados Intensivos, del Ministerio de Salud, de los Gobiernos Regionales, del Seguro Social de Salud - Essalud, de las Sanidades de las Fuerzas Armadas del Perú, de la Sanidad de la Policía Nacional del Perú, así como en todos los establecimientos de salud públicos, privados y mixtos.',
      components:[["Definiciones operativas (texto oficial NTS 244-2026)","DEFINICIONES OPERATIVAS 5.1.1 Advanced Cardiovascular Life Support (ACLS) o Soporte Vital Cardiovascular Avanzado. El Soporte Vital Cardiovascular Avanzado (ACLS, por sus siglas en inglés) es un conjunto de protocolos clínicos avanzados dirigidos al manejo de emergencias cardiovasculares potencialmente mortales, como el paro cardiorrespiratorio, las arritmias graves, el síndrome coronario agudo y el accidente cerebrovascular."],["Responsabilidades (texto oficial NTS 244-2026)","RESPONSABILIDADES DE LOS RECURSOS HUMANOS DE LA UPSS CUIDADOS INTENSIVOS. 6.6.2.1 Del médico cirujano especialista en medicina intensiva que conduce la gestión clínica de la UPSS Cuidados Intensivos: Desarrolla e implementa los documentos de organización y funcionamiento de la UPSS Cuidados Intensivos dispuestos en la presente norma."]],
      practical:"Lectura del texto oficial (NTS 244-2026): RESPONSABILIDADES DE LOS RECURSOS HUMANOS DE LA UPSS CUIDADOS INTENSIVOS. 6.6.2.1 Del médico cirujano especialista en medicina intensiva que conduce la gestión clínica de la UPSS Cuidados Intensivos: Desarrolla e implementa los documentos de organización y funcionamiento de la UPSS Cuidados Intensivos dispuestos en la presente norma.",
      limits:'La primera parte del JSON del corpus contiene 46 páginas con texto y la fuente oficial figura validada. El documento está dividido en partes; antes de publicar una explicación exhaustiva se debe integrar y revisar la totalidad del texto, anexos y tablas.',
      source:'https://www.gob.pe/institucion/minsa/normas-legales/7785003-115-2026-minsa', sourceLabel:'RM N.° 115-2026-MINSA · fuente oficial MINSA',
      corpus:'SIP-AI-RAG: knowledge/normas/serums/7785003-nts-n-244-minsa-dgain-2026-parte-1.json y parte 2. Parte 1: 46/46 páginas con texto y fuente oficial validada.'
    }
  ];

  const catalog=document.getElementById('catalog');
  const reader=document.getElementById('reader');
  const lesson=document.getElementById('lesson');
  const search=document.getElementById('search');
  const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

  function renderCatalog(query=''){
    const q=query.trim().toLocaleLowerCase('es');
    const rows=norms.filter(n=>(n.code+' '+n.title+' '+n.summary).toLocaleLowerCase('es').includes(q));
    const cnt=document.getElementById('count'); if(cnt) cnt.textContent=rows.length+' de '+norms.length+' normas';
    catalog.innerHTML=rows.length?rows.map(n=>`<article class="norm-card"><span class="code">${esc(n.code)}</span><h3>${esc(n.title)}</h3><p>${esc(n.summary)}</p><div class="card-bottom"><span class="status">Material de lectura</span><button class="open-btn" data-open="${esc(n.id)}">Estudiar norma →</button></div></article>`).join(''):'<p>No se encontraron normas con ese término.</p>';
    catalog.querySelectorAll('[data-open]').forEach(b=>b.addEventListener('click',()=>openNorm(b.dataset.open)));
  }

  function openNorm(id){
    const n=norms.find(x=>x.id===id); if(!n)return;
    lesson.innerHTML=`<div class="lesson-head"><span class="code">${esc(n.code)}</span><h2>${esc(n.title)}</h2><p>${esc(n.rm)} · SERUMS 2026-II</p></div><div class="lesson-grid"><article class="lesson-content"><h3>¿De qué trata esta norma?</h3><p>${esc(n.summary)}</p><h3>¿Para qué fue aprobada?</h3><p>${esc(n.purpose)}</p><h3>¿A quiénes comprende?</h3><p>${esc(n.scope)}</p>${n.components.map(([h,p])=>`<h3>${esc(h)}</h3><p>${esc(p)}</p>`).join('')}<h3>¿Cómo se entiende en el trabajo sanitario?</h3><p>${esc(n.practical)}</p><h3>Qué debe consultarse directamente en el texto</h3><p>${esc(n.limits)}</p></article><aside class="sidebox"><h3>Identificación normativa</h3><p><strong>Norma:</strong><br>${esc(n.code)}</p><p><strong>Resolución:</strong><br>${esc(n.rm)}</p><h3>Documento de origen</h3><p>${esc(n.corpus)}</p><a class="source-link" href="${esc(n.source)}" target="_blank" rel="noopener noreferrer">${esc(n.sourceLabel)} ↗</a></aside></div>`;
    catalog.hidden=true; document.querySelector('.intro').hidden=true; reader.hidden=false; const t=lesson.querySelector&&lesson.querySelector('h2'); if(t){t.setAttribute('tabindex','-1'); t.focus();}
    window.scrollTo({top:0,behavior:'smooth'});
  }
  document.getElementById('backCatalog').addEventListener('click',()=>{reader.hidden=true;catalog.hidden=false;document.querySelector('.intro').hidden=false;window.scrollTo({top:document.querySelector('.layout').offsetTop,behavior:'smooth'});});
  search.addEventListener('input',e=>renderCatalog(e.target.value));
  renderCatalog();
})();                                                                                                                
