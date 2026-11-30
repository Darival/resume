// Weekly readings. publishedAt is the original publication date; sharedAt is internal sharing history.
window.SITE_ARTICLES = [
  {
    "url": "https://www.anthropic.com/research/migrating-api-to-rust",
    "title": "Migrating our Messages API to Rust",
    "source": "Anthropic",
    "publishedAt": "2026-11-25",
    "sharedAt": "2026-11-30",
    "summaries": {
      "es": "Anthropic explica cómo verificó una migración escrita con Claude: comparación con tráfico real, pruebas aisladas y revisión humana. La lección transferible es diseñar señales de verificación independientes del código generado, sin duplicar cobros ni exponer solicitudes privadas. Pasar los tests iniciales no garantizaba comportarse igual que producción.",
      "en": "Anthropic explains how it verified a migration written with Claude: comparison against live traffic, isolated tests and human review. The transferable lesson is to design verification signals independent of generated code, without double billing or exposing private requests. Passing the initial tests did not guarantee parity with production."
    },
    "image": {
      "src": "assets/articles/2026-11-30/migration-parity-640.webp",
      "srcset": "assets/articles/2026-11-30/migration-parity-160.webp 160w, assets/articles/2026-11-30/migration-parity-320.webp 320w, assets/articles/2026-11-30/migration-parity-640.webp 640w",
      "width": 640,
      "height": 960,
      "alt": {
        "es": "Dos columnas de módulos conectadas por un comparador con lente central.",
        "en": "Two columns of modules connected by a comparator with a central lens."
      }
    }
  },
  {
    "url": "https://huggingface.co/blog/sensenova/roborsi",
    "title": "SenseNova-RoboRSI: Integrating VLA and Code as Policy Through Model–Harness Co-Evolution",
    "source": "SenseNova · Hugging Face",
    "publishedAt": "2026-11-25",
    "sharedAt": "2026-11-30",
    "summaries": {
      "es": "RoboRSI combina propuestas de movimiento de un modelo visión-lenguaje-acción con control programado que puede revisarlas y corregirlas. Explica cómo mejorar juntos el modelo y sus herramientas, con pesos y código abiertos. Sus pruebas físicas abarcan diez intentos por tarea: ilustran recuperación y coordinación, pero todavía muestran errores de precisión.",
      "en": "RoboRSI combines motion proposals from a vision-language-action model with programmed control that can inspect and correct them. It explains how to improve the model and its tools together, with open weights and code. Physical tests cover ten attempts per task: they illustrate recovery and coordination while still showing precision errors."
    },
    "image": {
      "src": "assets/articles/2026-11-30/robot-policy-640.webp",
      "srcset": "assets/articles/2026-11-30/robot-policy-160.webp 160w, assets/articles/2026-11-30/robot-policy-320.webp 320w, assets/articles/2026-11-30/robot-policy-640.webp 640w",
      "width": 640,
      "height": 960,
      "alt": {
        "es": "Dos pinzas robóticas alinean un cuenco sobre otro bajo una cámara.",
        "en": "Two robotic grippers align one bowl above another beneath a camera."
      }
    }
  },
  {
    "url": "https://huggingface.co/blog/nvidia/microduck-obstacle-avoidance",
    "title": "Microduck Obstacle Avoidance: A Sim2Real Workflow with Isaac Lab and Newton",
    "source": "NVIDIA · Hugging Face",
    "publishedAt": "2026-11-24",
    "sharedAt": "2026-11-30",
    "summaries": {
      "es": "Un tutorial completo para añadir evasión de obstáculos a Microduck: sensor ToF, entrenamiento en simulación, exportación ONNX y pruebas en el robot. Separa navegación y equilibrio; el navegador corre en una laptop. Incluye modo sin movimiento, límite de velocidad y parada con datos vencidos, detalles útiles al integrar IA con electrónica.",
      "en": "A complete tutorial for adding obstacle avoidance to Microduck: ToF sensing, simulation training, ONNX export and robot testing. Navigation is separate from balance, and the navigator runs on a laptop. A motion-free dry run, speed limit and stale-input stop offer useful details for integrating AI with electronics."
    },
    "image": {
      "src": "assets/articles/2026-11-30/microduck-navigation-640.webp",
      "srcset": "assets/articles/2026-11-30/microduck-navigation-160.webp 160w, assets/articles/2026-11-30/microduck-navigation-320.webp 320w, assets/articles/2026-11-30/microduck-navigation-640.webp 640w",
      "width": 640,
      "height": 960,
      "alt": {
        "es": "Un pequeño robot bípedo con sensor frontal sortea dos conos.",
        "en": "A small biped robot with a front sensor steps around two cones."
      }
    }
  },
  {
    "url": "https://aws.amazon.com/blogs/security/delegate-user-access-to-ai-agents-with-amazon-cognito-token-exchange/",
    "title": "Delegate user access to AI agents with Amazon Cognito token exchange",
    "source": "AWS",
    "publishedAt": "2026-11-24",
    "sharedAt": "2026-11-30",
    "summaries": {
      "es": "Una guía para que los agentes actúen por un usuario con tokens limitados al recurso y los permisos necesarios. Distingue delegación de suplantación y conserva quién autorizó y quién ejecutó la acción. Usa Cognito y AgentCore, pero reducir permisos en cada salto y verificar ambas identidades son principios trasladables a tu backend.",
      "en": "A guide to letting agents act for a user with tokens limited to the required resource and permissions. It distinguishes delegation from impersonation and preserves who authorized and who performed the action. It uses Cognito and AgentCore, but narrowing permissions at each hop and checking both identities transfer to your own backend."
    },
    "image": {
      "src": "assets/articles/2026-11-30/delegated-access-640.webp",
      "srcset": "assets/articles/2026-11-30/delegated-access-160.webp 160w, assets/articles/2026-11-30/delegated-access-320.webp 320w, assets/articles/2026-11-30/delegated-access-640.webp 640w",
      "width": 640,
      "height": 960,
      "alt": {
        "es": "Una mano entrega una llave pequeña a una pinza frente a una cerradura.",
        "en": "A hand passes a small key to a gripper in front of a lock."
      }
    }
  },
  {
    "url": "https://developers.googleblog.com/from-files-to-cited-answers-in-one-api-call-managed-ingestion-and-searchdocuments-in-agent-retrieval/",
    "title": "From Files to Cited Answers in One API Call: Managed Ingestion and SearchDocuments in Agent Retrieval",
    "source": "Google Developers",
    "publishedAt": "2026-11-24",
    "sharedAt": "2026-11-30",
    "summaries": {
      "es": "Google enseña a importar documentos y videos y recuperar fragmentos con página o marca de tiempo mediante SearchDocuments. Los notebooks explican filtros, segmentación, reranking y búsqueda con audio. Puedes adaptar esos criterios a cualquier RAG; el servicio está en vista previa y el reranking descrito solo funciona con documentos.",
      "en": "Google shows how to import documents and videos and retrieve segments with page numbers or timestamps through SearchDocuments. The notebooks cover filters, segmentation, reranking and audio-aware search. Those choices transfer to any RAG system; the service is in preview, and the described reranking works only for documents."
    },
    "image": {
      "src": "assets/articles/2026-11-30/document-retrieval-640.webp",
      "srcset": "assets/articles/2026-11-30/document-retrieval-160.webp 160w, assets/articles/2026-11-30/document-retrieval-320.webp 320w, assets/articles/2026-11-30/document-retrieval-640.webp 640w",
      "width": 640,
      "height": 960,
      "alt": {
        "es": "Una lupa une un libro abierto con una tira vertical de película.",
        "en": "A magnifying glass connects an open book with a vertical filmstrip."
      }
    }
  }
];
