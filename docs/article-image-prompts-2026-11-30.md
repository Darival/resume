# Edición e ilustraciones — 2026-11-30

## Intervalo y control editorial

- Zona: America/Mazatlan (UTC−07:00).
- Ventana de publicación original: 2026-11-23 00:00 inclusive a 2026-11-30 00:00 exclusive; cubre del lunes 23 al domingo 29.
- Fecha local de ejecución y de compartir (`sharedAt`): 2026-11-30.
- `publishedAt` es la fecha original visible en cada fuente y determina fecha y orden en la página; `sharedAt` no la sustituye.
- Se consultaron OpenAI, Google/DeepMind, Anthropic, DeepSeek, NVIDIA, AWS y SenseNova, además de investigación independiente. Las novedades verificadas de DeepSeek encontradas estaban fuera de la ventana.
- Preselección comparada: once lecturas distintas. Las cinco seleccionadas se leyeron completas; sus fechas se comprobaron en las cabeceras de las fuentes.
- Se revisó el historial completo de Git de articles.js y los documentos de activos. No hay URLs seleccionadas publicadas antes. El artículo antiguo de Microduck trataba de enseñar a caminar en simulación; la lectura actual introduce una política de navegación con ToF, exportación y pruebas físicas. No es otro enlace del mismo anuncio.
- Se excluyó la continuación de Semantic governance del 23 de noviembre por solapamiento con la selección del 20 de noviembre compartida la semana pasada.
- Redistribución: dos lecturas de robótica por la integración sustantiva con hardware. Seguridad se representa con delegación verificable; producción con pruebas independientes del código generado; Google aporta implementación de recuperación multimodal. No se impuso una cuota de anuncios o modalidad.

## Comparación de candidatos

| Fecha original | Lectura | Decisión |
| --- | --- | --- |
| 2026-11-25 | [Migrating our Messages API to Rust](https://www.anthropic.com/research/migrating-api-to-rust) | Seleccionada. |
| 2026-11-25 | [SenseNova-RoboRSI: Integrating VLA and Code as Policy Through Model–Harness Co-Evolution](https://huggingface.co/blog/sensenova/roborsi) | Seleccionada. |
| 2026-11-24 | [Microduck Obstacle Avoidance: A Sim2Real Workflow with Isaac Lab and Newton](https://huggingface.co/blog/nvidia/microduck-obstacle-avoidance) | Seleccionada. |
| 2026-11-24 | [Delegate user access to AI agents with Amazon Cognito token exchange](https://aws.amazon.com/blogs/security/delegate-user-access-to-ai-agents-with-amazon-cognito-token-exchange/) | Seleccionada. |
| 2026-11-24 | [From Files to Cited Answers in One API Call: Managed Ingestion and SearchDocuments in Agent Retrieval](https://developers.googleblog.com/from-files-to-cited-answers-in-one-api-call-managed-ingestion-and-searchdocuments-in-agent-retrieval/) | Seleccionada. |
| 2026-11-25 | [Secure agentic access to AWS with Enterprise-Managed Authorization](https://aws.amazon.com/blogs/security/secure-agentic-access-to-aws-with-enterprise-managed-authorization/) | Buena guía de confianza entre IdP y MCP. Cognito aporta un ejemplo más directo de permisos por salto y actor en APIs propias. |
| 2026-11-23 | [Introducing API and AI security on AWS, from discovery to protection](https://aws.amazon.com/blogs/security/introducing-api-and-ai-security-on-aws-from-discovery-to-protection/) | Relevante para defensa de APIs; se eligió profundizar en delegación en lugar de sumar otro lanzamiento de seguridad del mismo proveedor. |
| 2026-11-24 | [How to Run NVIDIA Cosmos 3 on Local AI Devices Using Hugging Face Diffusers](https://developer.nvidia.com/blog/how-to-run-nvidia-cosmos-3-on-local-ai-devices-using-hugging-face-diffusers/) | Tutorial sólido de offloading, con compromisos de RAM y latencia. Microduck ofrece integración más directa con sensores y dispositivos. |
| 2026-11-25 | [How to Optimize NVFP4 Attention on NVIDIA RTX Blackwell Through Register Recycling](https://developer.nvidia.com/blog/how-to-optimize-nvfp4-attention-on-nvidia-rtx-blackwell-through-register-recycling/) | Profundidad técnica en kernels SM120; menor prioridad que implementación de aplicaciones y control físico esta semana. |
| 2026-11-23 | [GPT-6.2 in ChatGPT System Card](https://deploymentsafety.openai.com/gpt-6-2-chatgpt/gpt-6-2-chatgpt.pdf) | Fecha verificada en portada. Evaluaciones de seguridad valiosas; se favoreció la guía aplicable de autorización y la verificación en producción. |
| 2026-11-24 | [Poisoning Self-Evolving Security Policies in LLM Agents](https://arxiv.org/abs/2611.33385) | Fecha de envío v1, distinta de la fecha 26 citada por un espejo. Preprint con un fallo de sobre-rechazo interesante; Cognito proporciona una ruta de implementación más inmediata. |

Las búsquedas incluyeron el tramo 26–29; no se favoreció la fecha más reciente por sí sola. No se incluyeron publicaciones del día 30.

## Evidencia y límites de los seleccionados

- Anthropic: cabecera “Nov 25, 2026”. Comparación de versiones con inferencia ejecutada una vez, huellas de diferencias sin contenido privado, revisión humana antes de desplegar. El verificador también tiene límites: igualar salidas no demuestra que una solución sea adecuada.
- SenseNova: cabecera “Published November 25, 2026”. Lanzamiento completo con herramientas generales, pesos y harness. Ensayos físicos de diez intentos por tarea; no se infiere latencia de control ni aptitud para sistemas de seguridad.
- NVIDIA/Microduck: cabecera “Published November 24, 2026”. Navegación en laptop, política de equilibrio fija, sensor ToF, pruebas sin movimiento y paradas. La ilustración es conceptual, no un plano de hardware.
- AWS/Cognito: byline “24 NOV 2026”. Permisos reducidos por salto, audiencia, caducidad e identidad de usuario y actor; el receptor aún valida el token. Cognito y AgentCore son específicos del proveedor.
- Google: cabecera “NOV. 24, 2026”. SearchDocuments e ingestión administrada en vista previa; notebooks REST, fuentes por página o tiempo y reranking solo de documentos. Una referencia a la fuente no garantiza por sí sola una respuesta correcta.

## Ilustraciones y activos

Modo: herramienta integrada ImageGen, skill imagegen. Cinco generaciones separadas, sin API externa. Se consultó `docs/article-image-prompts-2026-09-23.md` y se inspeccionaron los activos existentes. No había ilustraciones previas para estas URLs.

Los cinco originales se inspeccionaron y conservan 1024×1536 (2:3). Son ilustraciones conceptuales en pixel art grueso, sin texto ni marcas, con motivos distintos y paleta verde/teal/menta. No hubo imágenes fallidas ni faltantes.

- Originales: `assets/articles/2026-11-30/originals/<slug>.png`.
- Variantes: `assets/articles/2026-11-30/<slug>-160.webp` (160×240), `<slug>-320.webp` (320×480), `<slug>-640.webp` (640×960).
- Reproducir optimización: `npm run images:optimize -- 2026-11-30`.
- Los prompts siguientes son los enviados, uno por llamada. No contienen rutas privadas del generador.

## Validación local

- Pasaron `node --check articles.js`, `npm run check:articles`, `npm run build` y `git diff --check`.
- Cinco artículos, cinco ilustraciones, cero URLs duplicadas contra los trece commits históricos de articles.js; fechas dentro de la ventana y resúmenes/alt bilingües completos.
- Quince WebP entre 7.6 y 51.8 kB; originales 2:3 conservados. Miniaturas de 160 px inspeccionadas individualmente.
- Página revisada en español e inglés; idioma persiste tras recargar. Cinco fechas y enlaces correctos, orden estable, `noopener noreferrer` y apertura en otra pestaña.
- Anchos 390, 768 y 1440 px sin desbordamiento horizontal; imágenes cargadas y consola sin errores ni advertencias.
- Se restauró únicamente style.css, que estaba limpio y fue regenerado por la compilación, para excluir un cambio accidental de diseño.

### migration-parity

Artículo: https://www.anthropic.com/research/migrating-api-to-rust

Original: `assets/articles/2026-11-30/originals/migration-parity.png`

Prompt:

Use case: stylized-concept. Asset type: original CERCO.DEV editorial thumbnail. Generate ONE portrait image exactly 2:3, 1024x1536. Authentic coarse 2D pixel art drawn as if on a 64x96 pixel canvas and enlarged with nearest-neighbor: BIG square clusters, hard staircase edges, flat six-color shading, coarse checkerboard dithering. Legible at 72-160 pixels wide. Subject fills 85-90 percent of height with little empty space. Solid near-black green background #071412, dark teal #123c35, teal #0f766e, green #4caa91, mint #89dfc6, pale mint #e7f2ef. No letters, numbers, text, logos, watermarks, punctuation, charts, UI screenshots, decorative frames, smooth gradients, antialiasing, bloom, glossy 3D or fine stippling. Conceptual illustration, not a photograph or a chart of results. Subject: Two tall adjacent columns of chunky computer modules, a darker legacy column and a mint-highlighted replacement column, connected at several levels by thick horizontal bridges. A large circular comparison lens sits centrally over both columns. Matching square packets enter both columns from the top and leave through a single outlet at the bottom. Visual metaphor for checking a software migration against the existing system; no checkmark, no labels, no charts.

### robot-policy

Artículo: https://huggingface.co/blog/sensenova/roborsi

Original: `assets/articles/2026-11-30/originals/robot-policy.png`

Prompt:

Use case: stylized-concept. Asset type: original CERCO.DEV editorial thumbnail. Generate ONE portrait image exactly 2:3, 1024x1536. Authentic coarse 2D pixel art drawn as if on a 64x96 pixel canvas and enlarged with nearest-neighbor: BIG square clusters, hard staircase edges, flat six-color shading, coarse checkerboard dithering. Legible at 72-160 pixels wide. Subject fills 85-90 percent of height with little empty space. Solid near-black green background #071412, dark teal #123c35, teal #0f766e, green #4caa91, mint #89dfc6, pale mint #e7f2ef. No letters, numbers, text, logos, watermarks, punctuation, charts, UI screenshots, decorative frames, smooth gradients, antialiasing, bloom, glossy 3D or fine stippling. Conceptual illustration, not a photograph or a chart of results. Subject: A large square robot camera at the top feeds two thick stepped control paths into two robotic grippers. The grippers carefully align a broad bowl directly above a second bowl at the bottom. A tiny offset of the upper bowl makes the correction action readable. Close-up of grippers and bowls, no whole robot body. A conceptual illustration of visually inspecting and correcting a manipulation action; no arrows or text.

### microduck-navigation

Artículo: https://huggingface.co/blog/nvidia/microduck-obstacle-avoidance

Original: `assets/articles/2026-11-30/originals/microduck-navigation.png`

Prompt:

Use case: stylized-concept. Asset type: original CERCO.DEV editorial thumbnail. Generate ONE portrait image exactly 2:3, 1024x1536. Authentic coarse 2D pixel art drawn as if on a 64x96 pixel canvas and enlarged with nearest-neighbor: BIG square clusters, hard staircase edges, flat six-color shading, coarse checkerboard dithering. Legible at 72-160 pixels wide. Subject fills 85-90 percent of height with little empty space. Solid near-black green background #071412, dark teal #123c35, teal #0f766e, green #4caa91, mint #89dfc6, pale mint #e7f2ef. No letters, numbers, text, logos, watermarks, punctuation, charts, UI screenshots, decorative frames, smooth gradients, antialiasing, bloom, glossy 3D or fine stippling. Conceptual illustration, not a photograph or a chart of results. Subject: One large charming but functional duck-like biped robot, with a broad rectangular head, one dark square front-facing distance sensor, short beak, compact torso, two mechanical legs and broad feet. It fills the tall frame while stepping around two chunky traffic cones at its feet. A few broad square mint sensing bands connect its head toward the nearest cone. No wheels, no wings, no branding. Clear strong silhouette, robot occupies almost full image height.

### delegated-access

Artículo: https://aws.amazon.com/blogs/security/delegate-user-access-to-ai-agents-with-amazon-cognito-token-exchange/

Original: `assets/articles/2026-11-30/originals/delegated-access.png`

Prompt:

Use case: stylized-concept. Asset type: original CERCO.DEV editorial thumbnail. Generate ONE portrait image exactly 2:3, 1024x1536. Authentic coarse 2D pixel art drawn as if on a 64x96 pixel canvas and enlarged with nearest-neighbor: BIG square clusters, hard staircase edges, flat six-color shading, coarse checkerboard dithering. Legible at 72-160 pixels wide. Subject fills 85-90 percent of height with little empty space. Solid near-black green background #071412, dark teal #123c35, teal #0f766e, green #4caa91, mint #89dfc6, pale mint #e7f2ef. No letters, numbers, text, logos, watermarks, punctuation, charts, UI screenshots, decorative frames, smooth gradients, antialiasing, bloom, glossy 3D or fine stippling. Conceptual illustration, not a photograph or a chart of results. Subject: A large human hand at the top passes one small chunky key downward into a mechanical gripper in the middle. At the bottom a single large padlock with one square keyhole awaits that key. Three connected forms stacked closely, symbolic delegation of limited permission from person to software agent. Broad shapes, the key is clear but not overloaded with teeth, no badges or writing.

### document-retrieval

Artículo: https://developers.googleblog.com/from-files-to-cited-answers-in-one-api-call-managed-ingestion-and-searchdocuments-in-agent-retrieval/

Original: `assets/articles/2026-11-30/originals/document-retrieval.png`

Prompt:

Use case: stylized-concept. Asset type: original CERCO.DEV editorial thumbnail. Generate ONE portrait image exactly 2:3, 1024x1536. Authentic coarse 2D pixel art drawn as if on a 64x96 pixel canvas and enlarged with nearest-neighbor: BIG square clusters, hard staircase edges, flat six-color shading, coarse checkerboard dithering. Legible at 72-160 pixels wide. Subject fills 85-90 percent of height with little empty space. Solid near-black green background #071412, dark teal #123c35, teal #0f766e, green #4caa91, mint #89dfc6, pale mint #e7f2ef. No letters, numbers, text, logos, watermarks, punctuation, charts, UI screenshots, decorative frames, smooth gradients, antialiasing, bloom, glossy 3D or fine stippling. Conceptual illustration, not a photograph or a chart of results. Subject: An oversized open book occupies the upper half with blank mint page surfaces and chunky page edges. A thick vertical filmstrip descends beneath it with three large empty rectangular frames. A large square-pixel magnifying glass overlaps the book and the top film frame, connecting document and video retrieval. Full tall composition, no printed lines, text, symbols or digits on the pages.
