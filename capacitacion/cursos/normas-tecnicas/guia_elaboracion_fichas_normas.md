# Guía de elaboración: biblioteca de normas técnicas (SERUMS)

## Objetivo
Biblioteca de aprendizaje para entender qué regula cada NTS del MINSA, por qué existe y cómo orienta el trabajo en los establecimientos de salud.

Archivos: `index.html`, `course.css`, `course.js` en `capacitacion/cursos/normas-tecnicas/`.

## Regla central
Todo texto de la ficha sale del documento oficial. Si no está en el documento, no se escribe. Ninguna afirmación se redacta a partir de criterio propio.

## Campos de cada norma (en `course.js`)

| Campo | Qué contiene | Origen |
|---|---|---|
| `code`, `rm`, `title` | Código de la norma, resolución aprobatoria y título | Documento oficial (portada) |
| `summary` | Qué trata la norma | Finalidad del documento (texto literal) |
| `objetivos` | Objetivo general y específicos | Sección de objetivos (texto literal) |
| `purpose` | Finalidad (se usa como fuente del resumen) | Sección de finalidad (texto literal) |
| `scope` | A quiénes aplica | Sección de ámbito de aplicación (texto literal) |
| `components` | Definiciones operativas y responsabilidades | Sección de definiciones y de responsabilidades (texto literal) |
| `disposiciones` | Disposiciones específicas | Sección de disposiciones específicas (texto literal) |
| `source`, `sourceLabel` | Enlace oficial | Portal de normas legales del MINSA |

No se muestran rutas internas del repositorio ni remisiones del tipo "debe consultarse el texto".

## Procedimiento para agregar o revisar una norma

1. **Ubicar el documento oficial** en `4-4-1941/SIP-AI-RAG`, carpetas `knowledge/normas/serums/` o `knowledge/minsa/`. Usar el PDF o el texto extraído del mismo número de norma.
2. **Leer el contenido real.** En los JSON de normas el texto está en el campo `contenido_documental`, no en metadatos. En los `.md` está en el cuerpo del archivo.
3. **Extraer cada sección por su encabezado**, sin cambiar palabras: "FINALIDAD", "OBJETIVO GENERAL", "ÁMBITO DE APLICACIÓN", "DEFINICIONES OPERATIVAS", "RESPONSABILIDADES", "DISPOSICIONES ESPECÍFICAS".
4. **Usar el último encabezado válido.** Los índices del documento repiten los títulos sin contenido; se descartan.
5. **Cortar en un punto final** para no dejar frases incompletas.
6. **Registrar el texto en el campo correspondiente** de `course.js`, con el rótulo "(texto oficial NTS …)" cuando aplique.
7. **Verificar**: sintaxis con `node --check course.js`, y ejecutar la página simulada (4 normas abren, regreso, búsqueda, mensaje sin resultados).

## Estado actual

| Norma | Finalidad | Ámbito | Objetivos | Definiciones | Responsabilidades | Disposiciones |
|---|---|---|---|---|---|---|
| NTS 239-2025 | Sí | Sí | Sí | Sí | **No encontrada** | Sí |
| NTS 240-2026 | Sí | Sí | Sí | Sí | **No encontrada** | Sí |
| NTS 242-2026 | Sí | Sí | Sí | Sí | Sí | Sí |
| NTS 244-2026 | Sí | Sí | Sí | Sí | Sí | Sí |

## Pendientes
- **Responsabilidades de la NTS 239 y de la NTS 240:** la búsqueda no las encontró en el texto extraído. Revisar el documento completo antes de agregarlas.
- **Resolución de la NTS 239:** la ficha indica RM N.° 894-2025-MINSA. No se pudo confirmar en el repositorio. Verificarla en el documento oficial.
- **Enlaces oficiales:** la NTS 239 y la NTS 240 usan el portal general de normas. No se ha comprobado que el enlace abra el documento.
- **Disposiciones de la NTS 240:** el texto extraído empieza con una referencia a los subnumerales 6.1 y 6.2. Revisar el inicio exacto de la sección.

## Principios de control
- No inventar texto ni números de resolución.
- Si un dato no aparece en el documento, dejar el campo sin contenido o indicar "no encontrado".
- Lo que no esté verificado no se publica como contenido normativo.
