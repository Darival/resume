// Weekly readings. publishedAt is the original publication date; sharedAt is internal sharing history.
window.SITE_ARTICLES = [
  {
    "url": "https://aws.amazon.com/blogs/security/introducing-aws-credential-daemon/",
    "title": "Introducing AWS Credential Daemon",
    "source": "AWS",
    "publishedAt": "2026-12-04",
    "summaries": {
      "es": "Una guía para sacar secretos del alcance de agentes locales: custodia en el dispositivo, credenciales temporales y firma de solicitudes fuera del sandbox. El patrón sirve también para otras APIs. La integración con AWS CLI está en vista previa; guardar las claves de forma segura no basta sin aislamiento y permisos limitados.",
      "en": "A guide to keeping secrets out of local agents’ reach: device-backed custody, temporary credentials and request signing outside the sandbox. The pattern also applies to other APIs. AWS CLI integration is in preview; secure key storage still needs isolation and narrowly scoped permissions."
    },
    "sharedAt": "2026-12-07",
    "image": {
      "src": "assets/articles/2026-12-07/credential-vault-640.webp",
      "srcset": "assets/articles/2026-12-07/credential-vault-160.webp 160w, assets/articles/2026-12-07/credential-vault-320.webp 320w, assets/articles/2026-12-07/credential-vault-640.webp 640w",
      "width": 640,
      "height": 960,
      "alt": {
        "es": "Una puerta de bóveda integrada en un circuito se conecta con un escudo.",
        "en": "A vault door built into a circuit board connects to a shield."
      }
    }
  },
  {
    "url": "https://www.intuit.com/blog/innovative-thinking/tech-innovation/nightfalcon-context-aware-security-review/",
    "title": "Open-sourcing NightFalcon: Intuit’s context-aware security harness",
    "source": "Intuit · OpenAI",
    "publishedAt": "2026-12-03",
    "summaries": {
      "es": "Intuit y OpenAI explican un sistema abierto que sigue reglas de negocio entre repositorios y somete sus hallazgos a revisión adversarial. Enseña a conservar evidencia, registrar dudas y probar si una falla es alcanzable. Puedes adaptar ese proceso a tu backend; los agentes todavía requieren validación humana y pruebas de regresión.",
      "en": "Intuit and OpenAI explain an open system that traces business rules across repositories and subjects findings to adversarial review. It teaches evidence preservation, explicit uncertainty and testing whether a flaw is reachable. The process transfers to your backend; agents still need human validation and regression tests."
    },
    "sharedAt": "2026-12-07",
    "image": {
      "src": "assets/articles/2026-12-07/workflow-review-640.webp",
      "srcset": "assets/articles/2026-12-07/workflow-review-160.webp 160w, assets/articles/2026-12-07/workflow-review-320.webp 320w, assets/articles/2026-12-07/workflow-review-640.webp 640w",
      "width": 640,
      "height": 960,
      "alt": {
        "es": "Una sonda inspecciona el contacto abierto de tres relés conectados.",
        "en": "A probe inspects an open contact in three connected relays."
      }
    }
  },
  {
    "url": "https://developer.nvidia.com/blog/enable-reasoning-based-robotic-navigation-with-nvidia-alpamayo/",
    "title": "Enable Reasoning-Based Robotic Navigation with NVIDIA Alpamayo",
    "source": "NVIDIA",
    "publishedAt": "2026-12-03",
    "summaries": {
      "es": "Una implementación que conecta cámaras e instrucciones con puntos de trayectoria y un controlador de movimiento separado. Incluye ajuste con demostraciones, comparación en simulación y preparación para Jetson Thor. La lección es evaluar el ciclo completo de percepción y acción; los resultados simulados no garantizan seguridad física.",
      "en": "An implementation connecting cameras and instructions to waypoints and a separate motion controller. It includes fine-tuning on demonstrations, simulation comparisons and preparation for Jetson Thor. The lesson is to evaluate the full perception–action loop; simulated results do not guarantee physical safety."
    },
    "sharedAt": "2026-12-07",
    "image": {
      "src": "assets/articles/2026-12-07/robot-waypoints-640.webp",
      "srcset": "assets/articles/2026-12-07/robot-waypoints-160.webp 160w, assets/articles/2026-12-07/robot-waypoints-320.webp 320w, assets/articles/2026-12-07/robot-waypoints-640.webp 640w",
      "width": 640,
      "height": 960,
      "alt": {
        "es": "Un robot humanoide sigue baldosas luminosas hacia una puerta.",
        "en": "A humanoid robot follows bright floor tiles toward a doorway."
      }
    }
  },
  {
    "url": "https://developer.nvidia.com/blog/reduce-decision-model-latency-for-agent-security-with-nvidia-groq-3-lpx/",
    "title": "Reduce Decision-Model Latency for Agent Security with NVIDIA Groq 3 LPX",
    "source": "NVIDIA",
    "publishedAt": "2026-12-01",
    "summaries": {
      "es": "Conecta el paradigma de Jev y otros modelos de decisión con un supervisor que revisa mensajes y llamadas a herramientas. Explica decisiones discretas, probabilidades y escalamiento cuando falta confianza, junto con el costo de revisar cada paso. Las mediciones son de NVIDIA y configuraciones concretas; rapidez no equivale a seguridad validada.",
      "en": "Connects Jev and other decision models to a watchdog that reviews messages and tool calls. It explains discrete decisions, probabilities and escalation when confidence is low, alongside the cost of checking every step. Measurements come from NVIDIA on specific configurations; speed is not validated security."
    },
    "sharedAt": "2026-12-07",
    "image": {
      "src": "assets/articles/2026-12-07/decision-switch-640.webp",
      "srcset": "assets/articles/2026-12-07/decision-switch-160.webp 160w, assets/articles/2026-12-07/decision-switch-320.webp 320w, assets/articles/2026-12-07/decision-switch-640.webp 640w",
      "width": 640,
      "height": 960,
      "alt": {
        "es": "Un microchip con palanca selecciona una de dos vías ferroviarias.",
        "en": "A microchip with a lever selects one of two railway tracks."
      }
    }
  },
  {
    "url": "https://deepmind.google/blog/scientific-data-curation-citation-verification-with-google-antigravity/",
    "title": "Accurate scientific data curation and citation verification with Google Antigravity",
    "source": "Google DeepMind",
    "publishedAt": "2026-12-01",
    "summaries": {
      "es": "Dataset Curator y Citation Checker muestran cómo extraer datos con su ubicación exacta y comprobar por separado si una referencia existe y si respalda una afirmación. Es un patrón útil para productos que procesan documentos: definir el esquema, conservar procedencia y facilitar revisión humana. Las evaluaciones publicadas todavía muestran errores y omisiones.",
      "en": "Dataset Curator and Citation Checker show how to extract data with exact source locations and separately check whether a reference exists and supports a claim. A useful pattern for document-processing products: define the schema, preserve provenance and enable human review. Published evaluations still show errors and omissions."
    },
    "sharedAt": "2026-12-07",
    "image": {
      "src": "assets/articles/2026-12-07/source-trace-640.webp",
      "srcset": "assets/articles/2026-12-07/source-trace-160.webp 160w, assets/articles/2026-12-07/source-trace-320.webp 320w, assets/articles/2026-12-07/source-trace-640.webp 640w",
      "width": 640,
      "height": 960,
      "alt": {
        "es": "Una cinta conecta un elemento de unas hojas con su ficha en un cajón.",
        "en": "A ribbon connects an item on stacked sheets to its card in a drawer."
      }
    }
  }
];
