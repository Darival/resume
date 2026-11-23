# Edición del 23 de noviembre de 2026

## Ventana y método

- Zona editorial: America/Mazatlan (UTC−07:00).
- Publicación original elegible: desde 2026-11-16 00:00 inclusive hasta 2026-11-23 00:00 exclusive.
- Fecha de ejecución y de compartir (`sharedAt`): 2026-11-23.
- `publishedAt` conserva la fecha original visible en cada fuente; arXiv usa la fecha de envío de v1.
- Se compararon diez lecturas con fecha elegible. Se revisaron también OpenAI, Google/DeepMind, Anthropic, DeepSeek y laboratorios independientes.
- Duplicados: revisión de todo `git log --all -p -- articles.js`, no solamente de la edición actual. No se reutilizan anuncios publicados ni ilustraciones de otro artículo.
- Base limpia antes de editar: `3963e5778b98ef9cb44c90e67c6b51118f851d05`; develop, master y ambos remotos coincidían tras fetch.
- Criterios: ajuste al interés explícito, evidencia, aprendizaje aplicable y diversidad. La recencia dentro de la ventana no da puntos adicionales.

## Selección y evidencia de fecha

| Fecha original | Lectura | Razón editorial |
| --- | --- | --- |
| 2026-11-20 | [Check what your AI agents do before they do it, with Semantic governance policies](https://developers.googleblog.com/check-what-your-ai-agents-do-before-they-do-it-with-semantic-governance-policies/) | Seguridad antes de ejecutar herramientas; distinta del detector posterior publicado la semana anterior. |
| 2026-11-19 | [Enabling Real-Time AI for Scientific Instruments with GPU-Native Data Acquisition](https://developer.nvidia.com/blog/enabling-real-time-ai-for-scientific-instruments-with-gpu-native-data-acquisition/) | Integración sustantiva de sensores, electrónica y procesamiento. |
| 2026-11-18 | [AWS Lambda now supports GPU instances for Event Functions on Lambda Managed Instances](https://aws.amazon.com/blogs/aws/aws-lambda-now-supports-gpu-instances-for-event-functions-on-lambda-managed-instances/) | Implementación reproducible de inferencia y decisiones de operación. |
| 2026-11-17 | [Gemini 4 Hydrogen: a faster model for general purpose robotics](https://developers.googleblog.com/gemini-hydrogen-for-robotics/) | Nuevo plugin de robótica; hardware, calibración y simulación. |
| 2026-11-16 | [EmbedGym: Letting Coding Agents Develop and Debug Embedded Firmware Without Physical Hardware](https://arxiv.org/abs/2611.21845) | Nueva interfaz de pruebas de firmware para agentes; preprint con comprobación física limitada. |

Las cuatro entradas de blog muestran estas fechas en la cabecera. [arXiv v1](https://arxiv.org/abs/2611.21845v1) registra el envío del 16 de noviembre; se leyó el [HTML completo del paper](https://arxiv.org/html/2611.21845v1), incluida la comparación física y el caso de desacuerdo.

Se asignan tres lugares a hardware/embebidos porque aportan implementaciones distintas y sustantivas. Seguridad y producción siguen representadas. Google aparece dos veces; NVIDIA, AWS y el equipo de EmbedGym, una. No se fuerza una cuota de anuncios de marcas.

## Otras cinco lecturas comparadas

| Fecha | Fuente y lectura | Decisión |
| --- | --- | --- |
| 2026-11-16 | [Google: Agents are sessions, not requests: size GKE node pools for AI agent sessions](https://developers.googleblog.com/agents-are-sessions-not-requests-size-gke-node-pools-for-ai-agent-sessions/) | Alternativa sólida de operación; se priorizó una implementación de otro proveedor y la integración física. Sus ahorros dependen de supuestos de carga. |
| 2026-11-18 | [OpenAI: Managing frontier AI risk: From training to deployment](https://openai.com/index/managing-frontier-ai-risk/) | Buen panorama de controles; se prefirió la guía práctica de inspección previa de acciones para esta edición. |
| 2026-11-20 | [Google: How to handle user, connector, and agent auth in Gemini Enterprise with a custom UI](https://developers.googleblog.com/how-to-handle-user-connector-and-agent-auth-in-gemini-enterprise-with-a-custom-ui/) | Guía sólida de identidad, con integración específica; se conservó diversidad de proveedores y hardware. |
| 2026-11-19 | [AWS: Amazon SageMaker Inference: 2026 launches in review, part 2](https://aws.amazon.com/blogs/machine-learning/amazon-sagemaker-inference-2026-launches-in-review-part-2/) | Recapitulación útil, pero el tutorial de Lambda ofrece una ruta más acotada de implementación. No se trató cada lanzamiento antiguo como novedad de esta semana. |
| 2026-11-16 | [OpenAI: Our first phase of embedded assessments](https://openai.com/index/our-first-phase-of-embedded-assessments/) | Valioso protocolo de evaluación independiente; anuncia evaluaciones, no sus resultados. Menor aprendizaje directo de implementación que los elegidos. |

Se excluyeron por antigüedad Anvil de Anthropic (12 de noviembre), la API de aplicaciones de DeepSeek (13 de noviembre, ya publicada) y Fast, reliable A2UI (27 de octubre), aunque aparecieran destacados. Se descartaron noticias financieras de Anthropic. No se usaron fechas de rastreo para rejuvenecer contenido.

## Ilustraciones

- Skill: imagegen, modo integrado `image_gen`; una llamada por ilustración, sin API externa ni CLI de generación.
- Referencia consultada: `docs/article-image-prompts-2026-09-23.md` y la ilustración histórica `assets/articles/2026-11-17/robot-motion-160.webp`.
- Cinco originales PNG de 1024×1536, inspeccionados; cinco motivos diferentes. No son fotografías ni mediciones.
- Originales conservados en `assets/articles/2026-11-23/originals/`.
- Optimización: `npm run images:optimize -- 2026-11-23`; variantes WebP 160×240, 320×480 y 640×960.
- Cada registro contiene su propio activo, srcset, dimensiones y texto alternativo ES/EN. No hubo imágenes fallidas ni regeneraciones.

## Validación previa a publicación

- Pasaron `node --check articles.js`, `npm run check:articles`, `npm run build` y `git diff --check`.
- Cinco URLs nuevas en el historial, cinco fechas originales dentro de la ventana y cinco resúmenes en cada idioma.
- Chrome local: ES/EN, persistencia tras recargar, orden descendente y atributos `time datetime` correctos; enlaces externos con `noopener noreferrer` y `_blank`.
- Revisión a 390×844, 768×1024 y 1440×900 sin desbordamiento horizontal. Las cinco imágenes cargaron y sus motivos corresponden a los artículos.
- Consola sin advertencias ni errores. WebP de 160 px entre 11,864 y 14,712 bytes; de 640 px entre 52,524 y 64,284 bytes.
- `style.css` estaba limpio inicialmente; se restauró únicamente su regeneración incidental. No se cambió el diseño.

## Prompt común

```text
Use case: stylized-concept. Asset type: original CERCO.DEV editorial thumbnail. Generate ONE portrait image exactly 2:3, 1024x1536. Authentic coarse 2D pixel art drawn as if on a 64x96 pixel canvas and enlarged with nearest-neighbor: BIG square clusters, hard staircase edges, flat six-color shading, coarse checkerboard dithering. Legible at 72-160 pixels wide. Subject fills 85-90 percent of height with little empty space. Solid near-black green background #071412, dark teal #123c35, teal #0f766e, green #4caa91, mint #89dfc6, pale mint #e7f2ef. No letters, numbers, text, logos, watermarks, punctuation, charts, UI screenshots, decorative frames, smooth gradients, antialiasing, bloom, glossy 3D or fine stippling. Conceptual illustration, not a photograph or a chart of results. Subject:
```

Cada llamada concatena el prompt común con su sujeto siguiente, literalmente:

### action-gate

URL: https://developers.googleblog.com/check-what-your-ai-agents-do-before-they-do-it-with-semantic-governance-policies/

Original: `assets/articles/2026-11-23/originals/action-gate.png`

WebP: `assets/articles/2026-11-23/action-gate-{160,320,640}.webp`

```text
A large mechanical inspection gate stands between a small robotic gripper above and a chunky lever below. A thick horizontal safety latch crosses the gate; a simple mint lens embedded in it inspects a square tool token. Connected vertical silhouette, unmistakable pre-action checkpoint, no shield icon or checkmark.
```

### sensor-gpu

URL: https://developer.nvidia.com/blog/enabling-real-time-ai-for-scientific-instruments-with-gpu-native-data-acquisition/

Original: `assets/articles/2026-11-23/originals/sensor-gpu.png`

WebP: `assets/articles/2026-11-23/sensor-gpu-{160,320,640}.webp`

```text
An oversized square scientific camera detector with a bold circular aperture at the top connects through one thick stepped Ethernet cable to a large GPU circuit module at the bottom. A short second cable returns upward, evoking instrument feedback. Flat electronics silhouette, big pixel blocks, no arrows or diagram labels.
```

### gpu-serving

URL: https://aws.amazon.com/blogs/aws/aws-lambda-now-supports-gpu-instances-for-event-functions-on-lambda-managed-instances/

Original: `assets/articles/2026-11-23/originals/gpu-serving.png`

WebP: `assets/articles/2026-11-23/gpu-serving-{160,320,640}.webp`

```text
One tall open server chassis with a single oversized GPU card and a broad fan. Four chunky mint square request blocks enter together through a thick upper feed and converge onto that one card. A large removable model cartridge sits at the bottom. Bold front-facing retro-machine sprite, no cloud icon.
```

### robot-workcell

URL: https://developers.googleblog.com/gemini-hydrogen-for-robotics/

Original: `assets/articles/2026-11-23/originals/robot-workcell.png`

WebP: `assets/articles/2026-11-23/robot-workcell-{160,320,640}.webp`

```text
A large articulated industrial robot arm with a pincer reaches down to place a single cube onto a short conveyor at the bottom. A chunky depth camera perched beside the upper joint watches the work area. Tall compact workcell, big flat joints and a clear gripper, not a humanoid robot.
```

### firmware-lab

URL: https://arxiv.org/abs/2611.21845

Original: `assets/articles/2026-11-23/originals/firmware-lab.png`

WebP: `assets/articles/2026-11-23/firmware-lab-{160,320,640}.webp`

```text
A large vertical breadboard with an oversized microcontroller in its upper half, a chunky rotary sensor knob below, and a bright rectangular LED at the bottom. A bent test probe touches one broad pin and thick stepped jumper wires join the parts. Macro electronic test bench, no readable markings or numbers.
```
