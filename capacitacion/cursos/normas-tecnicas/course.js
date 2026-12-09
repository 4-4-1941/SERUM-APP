/* SIP · Biblioteca educativa NTS MINSA · contenido independiente del motor RAG. */
(() => {
  'use strict';
  const norms = [
    {
      id:'nts-239-2025', code:'NTS N.° 239-MINSA/DGAIN-2025', rm:'RM N.° 894-2025-MINSA',
      title:'Vías de Cuidado Integral en Salud',
      summary:'Establece cómo diseñar e implementar vías de cuidado integral para coordinar la atención de las personas, familias y comunidades entre los distintos prestadores y niveles de atención.',
      purpose:'Fortalecer la coordinación del cuidado integral para que la atención sea oportuna, continua e integral. La norma busca que los servicios no funcionen como atenciones aisladas, sino como partes conectadas de un recorrido de cuidado.',
      scope:'Comprende al MINSA, DIRESA, GERESA, DIRIS, establecimientos y servicios médicos de apoyo de los distintos subsectores, así como a las IAFAS públicas, privadas y mixtas, conforme al ámbito descrito en la norma.',
      components:[
        ['Qué es una vía de cuidado integral','Es una herramienta que organiza las intervenciones y la coordinación necesarias para responder a las necesidades de salud de una persona, familia o comunidad a lo largo del continuo de atención.'],
        ['Cómo se organiza','La norma desarrolla características, tramos, enfoques y una metodología para planificar, formular, implementar y evaluar las vías de cuidado integral.'],
        ['Qué busca cambiar','Reducir la fragmentación: que las personas puedan transitar entre servicios y niveles de atención con coordinación, continuidad y responsabilidades identificables.'],
        ['Qué debe comprender el profesional SERUMS','Su trabajo forma parte de una ruta de cuidado más amplia. Debe reconocer el momento de atención, coordinar con otros actores y contribuir a que la persona no pierda continuidad cuando requiere otra prestación o nivel.']
      ],
      practical:'En un establecimiento del primer nivel, la atención no termina necesariamente al resolver el motivo de consulta del día. Si la necesidad de salud requiere seguimiento, intervención de otro profesional o atención en otro nivel, la vía de cuidado permite entender cómo se articula ese recorrido y por qué la coordinación es parte de la atención.',
      limits:'La explicación es introductoria. Para aplicar una vía concreta deben revisarse sus documentos técnicos específicos, los tramos y herramientas establecidos en el texto completo y las disposiciones de la red o autoridad sanitaria correspondiente.',
      source:'https://www.gob.pe/institucion/minsa/normas-legales/7486045-894-2025-minsa', sourceLabel:'Resolución Ministerial N.° 894-2025-MINSA · fuente oficial MINSA',
      corpus:'SIP-AI-RAG: NTS_239-2025_MINSA_DGAIN_Parte_1.md y Parte_2.md; JSON de páginas 001–060 y 061–128. Extracción documental disponible; vigencia normativa no verificada externamente en el metadato consultado.'
    },
    {
      id:'nts-240-2026', code:'NTS N.° 240-MINSA/DGIESP-2026', rm:'RM N.° 035-2026-MINSA',
      title:'Prevención y control de las Infecciones de Transmisión Sexual',
      summary:'Establece disposiciones sanitarias para orientar la prevención y el control de las infecciones de transmisión sexual en los servicios de salud.',
      purpose:'Proporcionar un marco técnico común para las acciones de prevención y control de las ITS. Su sentido es ordenar la respuesta sanitaria, favorecer la detección y atención oportunas y orientar las intervenciones de los servicios de salud.',
      scope:'La norma está dirigida a organizar las intervenciones y responsabilidades sanitarias relacionadas con la prevención y control de las ITS en el ámbito que establece su texto oficial. El alcance operativo debe leerse directamente en el apartado correspondiente de la NTS.',
      components:[
        ['En qué consiste','Es una norma técnico-sanitaria que reúne disposiciones para orientar la respuesta de los establecimientos y servicios de salud frente a las infecciones de transmisión sexual.'],
        ['Qué temas articula','La prevención, la identificación de necesidades de atención, el abordaje sanitario, la orientación a las personas y la organización de las acciones de control, de acuerdo con las disposiciones específicas del documento.'],
        ['Por qué es importante','Las ITS requieren una respuesta que combine atención clínica, prevención, información comprensible, confidencialidad y continuidad. La norma ofrece el marco común para ordenar esa respuesta.'],
        ['Qué debe comprender el profesional SERUMS','Debe conocer que la atención de las ITS no se reduce a tratar un episodio. También exige prevención, comunicación respetuosa, orientación, registro y articulación con los servicios pertinentes, dentro de las competencias profesionales.']
      ],
      practical:'Ante una persona que consulta por una posible ITS, el profesional debe brindar una atención respetuosa y sin estigmatización, identificar la necesidad sanitaria y actuar conforme a los procedimientos y criterios concretos establecidos por la NTS y las guías clínicas aplicables. Esta descripción no sustituye esos criterios técnicos.',
      limits:'El JSON consultado contiene 56 páginas con texto extraído, pero registra pendiente la verificación de la fuente oficial y de la vigencia normativa. Antes de utilizar esta unidad como guía operativa deben contrastarse el PDF, la resolución aprobatoria, anexos y disposiciones vigentes.',
      source:'https://www.gob.pe/institucion/minsa/normas-legales', sourceLabel:'Portal de Normas Legales del MINSA · localizar RM N.° 035-2026-MINSA',
      corpus:'SIP-AI-RAG: knowledge/normas/serums/NTS 240 MINSA DGIESP 2026 RM 035 2026 MINSA.json y PDF asociado. 56/56 páginas con texto; fuente oficial y vigencia pendientes de verificación externa.'
    },
    {
      id:'nts-242-2026', code:'NTS N.° 242-MINSA/DGIESP-2026', rm:'RM N.° 074-2026-MINSA',
      title:'Manejo de la Cadena de Frío en las Inmunizaciones',
      summary:'Regula los procedimientos técnicos para conservar, manejar, transportar y distribuir vacunas de uso humano, protegiendo su calidad durante las actividades de inmunización.',
      purpose:'Contribuir al control, eliminación y erradicación de enfermedades prevenibles por vacunas mediante procedimientos que mantengan las condiciones adecuadas de conservación de los productos inmunológicos.',
      scope:'Su aplicación comprende las entidades y establecimientos públicos y privados que realizan actividades relacionadas con la conservación, manejo, transporte y distribución de vacunas, así como actividades de vacunación, según el ámbito indicado por la norma.',
      components:[
        ['Qué significa cadena de frío','Es el conjunto organizado de recursos, equipos, procedimientos y responsabilidades que permite conservar las vacunas dentro de las condiciones requeridas desde su almacenamiento y distribución hasta su utilización.'],
        ['Qué regula la NTS','Define criterios técnico-operativos para conservación, manejo, transporte y distribución de vacunas, además de disposiciones para gestionar la cadena de frío.'],
        ['Por qué es esencial','Una vacuna puede perder calidad si se expone a condiciones de conservación inadecuadas. Por eso, la inmunización no depende únicamente de administrar la dosis: también depende de proteger el producto durante toda la cadena.'],
        ['Qué debe comprender el profesional SERUMS','Debe reconocer que la cadena de frío es una responsabilidad del servicio y del equipo de salud. Incluye el manejo adecuado de equipos, el control y registro de condiciones, la organización del almacenamiento y la respuesta según los procedimientos normativos ante incidencias.']
      ],
      practical:'En una jornada de vacunación, el equipo debe asegurar que las vacunas se mantengan bajo las condiciones establecidas, que su traslado y manipulación sigan los procedimientos y que los controles correspondientes queden registrados. Si se detecta una incidencia, no debe improvisarse una decisión: se aplica el procedimiento previsto en la NTS y se comunica a los responsables.',
      limits:'Los rangos de temperatura, tiempos, equipos, acciones ante excursiones térmicas y criterios de uso o descarte deben consultarse en las tablas y apartados exactos del documento oficial. Esta introducción no reemplaza esos parámetros.',
      source:'https://www.gob.pe/institucion/minsa/normas-legales', sourceLabel:'Portal de Normas Legales del MINSA · localizar RM N.° 074-2026-MINSA',
      corpus:'SIP-AI-RAG: knowledge/normas/serums/nts-242-minsa-dgiesp-2026-cadena-frio.md y PDF nts-242-minsa-rm-074-2026-minsa.pdf. El Markdown contiene OCR con errores visibles; tablas y parámetros requieren contraste con el PDF antes de convertirlos en material operativo.'
    },
    {
      id:'nts-244-2026', code:'NTS N.° 244-MINSA/DGAIN-2026', rm:'RM N.° 115-2026-MINSA',
      title:'Unidad Productora de Servicios de Salud Cuidados Intensivos',
      summary:'Establece el marco técnico para organizar y gestionar la UPSS Cuidados Intensivos, incluyendo la atención del paciente crítico y los requerimientos de seguridad, recursos y funcionamiento.',
      purpose:'Contribuir a mejorar la calidad, seguridad y oportunidad de la atención de pacientes en estado crítico en los establecimientos que cuentan con una Unidad Productora de Servicios de Salud de Cuidados Intensivos.',
      scope:'Se aplica a las autoridades sanitarias y establecimientos de salud que cuentan con UPSS Cuidados Intensivos, en los subsectores comprendidos por la norma, de acuerdo con su ámbito de aplicación.',
      components:[
        ['Qué es una UPSS Cuidados Intensivos','Es la unidad organizada del establecimiento que brinda atención especializada a pacientes en estado crítico y requiere condiciones específicas de organización, personal, infraestructura, equipamiento y gestión clínica.'],
        ['Qué ordena la norma','Establece disposiciones para la organización, funcionamiento, gestión clínica y atención del paciente, además de requerimientos mínimos de seguridad, recursos humanos, infraestructura y equipamiento.'],
        ['Enfoque de calidad y seguridad','La atención del paciente crítico exige oportunidad, continuidad, equipos preparados, condiciones físicas apropiadas y procesos que reduzcan riesgos. La norma reúne requisitos para organizar esos elementos.'],
        ['Qué debe comprender el profesional SERUMS','Aunque no todos los establecimientos cuentan con cuidados intensivos, el profesional del primer nivel debe reconocer la función de esta unidad dentro de la red, identificar cuándo una condición supera la capacidad resolutiva local y coordinar la referencia según los procedimientos aplicables.']
      ],
      practical:'En un establecimiento que no dispone de cuidados intensivos, comprender esta NTS ayuda a reconocer que la atención del paciente crítico requiere una unidad con capacidad y recursos específicos. La respuesta del primer nivel se centra en la atención inicial dentro de sus competencias y en la coordinación oportuna con el establecimiento que corresponda.',
      limits:'La primera parte del JSON del corpus contiene 46 páginas con texto y la fuente oficial figura validada. El documento está dividido en partes; antes de publicar una explicación exhaustiva se debe integrar y revisar la totalidad del texto, anexos y tablas. La vigencia figura como no verificada externamente.',
      source:'https://www.gob.pe/institucion/minsa/normas-legales/7785003-115-2026-minsa', sourceLabel:'RM N.° 115-2026-MINSA · fuente oficial MINSA',
      corpus:'SIP-AI-RAG: knowledge/normas/serums/7785003-nts-n-244-minsa-dgain-2026-parte-1.json y parte 2. Parte 1: 46/46 páginas con texto y fuente oficial validada; vigencia pendiente de verificación externa.'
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
    catalog.innerHTML=rows.length?rows.map(n=>`<article class="norm-card"><span class="code">${esc(n.code)}</span><h3>${esc(n.title)}</h3><p>${esc(n.summary)}</p><div class="card-bottom"><span class="status">Material de lectura</span><button class="open-btn" data-open="${esc(n.id)}">Estudiar norma →</button></div></article>`).join(''):'<p>No se encontraron normas con ese término.</p>';
    catalog.querySelectorAll('[data-open]').forEach(b=>b.addEventListener('click',()=>openNorm(b.dataset.open)));
  }

  function openNorm(id){
    const n=norms.find(x=>x.id===id); if(!n)return;
    lesson.innerHTML=`<div class="lesson-head"><span class="code">${esc(n.code)}</span><h2>${esc(n.title)}</h2><p>${esc(n.rm)} · SERUMS 2026-II</p></div><div class="lesson-grid"><article class="lesson-content"><h3>¿De qué trata esta norma?</h3><p>${esc(n.summary)}</p><h3>¿Para qué fue aprobada?</h3><p>${esc(n.purpose)}</p><h3>¿A quiénes comprende?</h3><p>${esc(n.scope)}</p>${n.components.map(([h,p])=>`<h3>${esc(h)}</h3><p>${esc(p)}</p>`).join('')}<h3>¿Cómo se entiende en el trabajo sanitario?</h3><p>${esc(n.practical)}</p><h3>Qué debe consultarse directamente en el texto</h3><p>${esc(n.limits)}</p></article><aside class="sidebox"><h3>Identificación normativa</h3><p><strong>Norma:</strong><br>${esc(n.code)}</p><p><strong>Resolución:</strong><br>${esc(n.rm)}</p><h3>Documento de origen</h3><p>${esc(n.corpus)}</p><a class="source-link" href="${esc(n.source)}" target="_blank" rel="noopener noreferrer">${esc(n.sourceLabel)} ↗</a></aside></div>`;
    catalog.hidden=true; document.querySelector('.intro').hidden=true; reader.hidden=false; window.scrollTo({top:0,behavior:'smooth'});
  }
  document.getElementById('backCatalog').addEventListener('click',()=>{reader.hidden=true;catalog.hidden=false;document.querySelector('.intro').hidden=false;window.scrollTo({top:document.querySelector('.layout').offsetTop,behavior:'smooth'});});
  search.addEventListener('input',e=>renderCatalog(e.target.value));
  renderCatalog();
})();
