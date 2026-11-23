// Weekly readings. publishedAt is the original publication date; sharedAt is internal sharing history.
window.SITE_ARTICLES = [
  {
    "url": "https://developers.googleblog.com/check-what-your-ai-agents-do-before-they-do-it-with-semantic-governance-policies/",
    "title": "Check what your AI agents do before they do it, with Semantic governance policies",
    "source": "Google Developers",
    "publishedAt": "2026-11-20",
    "summaries": {
      "es": "Google muestra cómo revisar llamadas a herramientas fuera del agente, contrastando reglas e intención del usuario antes de permitir una acción. Enseña a probar políticas y auditar decisiones. Está en vista previa: el juez es probabilístico, requiere Agent Gateway y no evalúa respuestas en streaming.",
      "en": "Google shows how to inspect tool calls outside the agent, checking rules and user intent before allowing an action. Learn to test policies and audit decisions. The preview uses a probabilistic judge, requires Agent Gateway and does not evaluate streamed responses."
    },
    "sharedAt": "2026-11-23",
    "image": {
      "src": "assets/articles/2026-11-23/action-gate-640.webp",
      "srcset": "assets/articles/2026-11-23/action-gate-160.webp 160w, assets/articles/2026-11-23/action-gate-320.webp 320w, assets/articles/2026-11-23/action-gate-640.webp 640w",
      "width": 640,
      "height": 960,
      "alt": {
        "es": "Una compuerta con lente de inspección separa una pinza robótica de una palanca.",
        "en": "An inspection gate with a lens separates a robotic gripper from a lever."
      }
    }
  },
  {
    "url": "https://developer.nvidia.com/blog/enabling-real-time-ai-for-scientific-instruments-with-gpu-native-data-acquisition/",
    "title": "Enabling Real-Time AI for Scientific Instruments with GPU-Native Data Acquisition",
    "source": "NVIDIA",
    "publishedAt": "2026-11-19",
    "summaries": {
      "es": "Una cámara científica conecta su electrónica de lectura con la GPU mediante DAQIRI. Incluye configuración y pruebas para ordenar paquetes y separar adquisición masiva de señales de control. La lección es medir toda la ruta del sensor: los 2–4 microsegundos publicados corresponden a comunicación en loopback, no al ciclo completo de IA.",
      "en": "A scientific camera connects its readout electronics to a GPU through DAQIRI. Configuration and benchmarks show packet ordering and separate paths for bulk acquisition and control. Measure the entire sensor pipeline: the reported 2–4 microseconds cover loopback communication, not a complete AI control cycle."
    },
    "sharedAt": "2026-11-23",
    "image": {
      "src": "assets/articles/2026-11-23/sensor-gpu-640.webp",
      "srcset": "assets/articles/2026-11-23/sensor-gpu-160.webp 160w, assets/articles/2026-11-23/sensor-gpu-320.webp 320w, assets/articles/2026-11-23/sensor-gpu-640.webp 640w",
      "width": 640,
      "height": 960,
      "alt": {
        "es": "Un detector de cámara conectado por cables gruesos a un módulo de procesamiento.",
        "en": "A camera detector connected by thick cables to a processing module."
      }
    }
  },
  {
    "url": "https://aws.amazon.com/blogs/aws/aws-lambda-now-supports-gpu-instances-for-event-functions-on-lambda-managed-instances/",
    "title": "AWS Lambda now supports GPU instances for Event Functions on Lambda Managed Instances",
    "source": "AWS",
    "publishedAt": "2026-11-18",
    "summaries": {
      "es": "Un tutorial para desplegar un modelo con vLLM, contenedores y funciones con GPU. Puedes trasladar a tu stack las ideas de compartir el modelo entre solicitudes, calentar versiones antes de activarlas y controlar la procedencia de los pesos. La implementación usa Lambda Managed Instances; la capacidad EC2 y su administración tienen costo.",
      "en": "A walkthrough for deploying a model with vLLM, containers and GPU-backed functions. Reuse the ideas of sharing one model across requests, warming versions before activation and controlling model-weight sources in your own stack. The implementation uses Lambda Managed Instances; EC2 capacity and its management incur charges."
    },
    "sharedAt": "2026-11-23",
    "image": {
      "src": "assets/articles/2026-11-23/gpu-serving-640.webp",
      "srcset": "assets/articles/2026-11-23/gpu-serving-160.webp 160w, assets/articles/2026-11-23/gpu-serving-320.webp 320w, assets/articles/2026-11-23/gpu-serving-640.webp 640w",
      "width": 640,
      "height": 960,
      "alt": {
        "es": "Un servidor con una tarjeta GPU recibe varios bloques por un conducto superior.",
        "en": "A server with one GPU card receives several blocks through an upper chute."
      }
    }
  },
  {
    "url": "https://developers.googleblog.com/gemini-hydrogen-for-robotics/",
    "title": "Gemini 4 Hydrogen: a faster model for general purpose robotics",
    "source": "Google Developers",
    "publishedAt": "2026-11-17",
    "summaries": {
      "es": "El plugin de robótica para Antigravity reúne preparación del hardware, calibración de cámaras, simulación y aplicaciones con Gemini. Sus demostraciones de brazos que clasifican objetos ayudan a conectar software con dispositivos físicos. La idea reutilizable es validar percepción y movimientos por etapas; las demos no acreditan seguridad para una operación real.",
      "en": "The Antigravity robotics plugin brings together hardware setup, camera calibration, simulation and Gemini applications. Object-sorting arm demonstrations connect software with physical devices. The reusable idea is to validate perception and motion in stages; these demos do not establish safety for real-world operation."
    },
    "sharedAt": "2026-11-23",
    "image": {
      "src": "assets/articles/2026-11-23/robot-workcell-640.webp",
      "srcset": "assets/articles/2026-11-23/robot-workcell-160.webp 160w, assets/articles/2026-11-23/robot-workcell-320.webp 320w, assets/articles/2026-11-23/robot-workcell-640.webp 640w",
      "width": 640,
      "height": 960,
      "alt": {
        "es": "Un brazo robótico con cámara coloca un cubo sobre una cinta transportadora.",
        "en": "A robot arm with a camera places a cube on a conveyor belt."
      }
    }
  },
  {
    "url": "https://arxiv.org/abs/2611.21845",
    "title": "EmbedGym: Letting Coding Agents Develop and Debug Embedded Firmware Without Physical Hardware",
    "source": "EmbedGym · arXiv",
    "publishedAt": "2026-11-16",
    "summaries": {
      "es": "EmbedGym permite que un agente ejecute firmware, cambie entradas de sensores e inspeccione periféricos simulados. El preprint muestra por qué compilar y leer logs no basta: hay que provocar estados y comprobar respuestas. Su comparación física abarca 60 binarios; la simulación aporta pruebas reproducibles, pero conviene verificar también la placa real.",
      "en": "EmbedGym lets an agent execute firmware, change sensor inputs and inspect simulated peripherals. The preprint explains why compilation and logs are insufficient: actively vary conditions and check responses. Its physical comparison covers 60 binaries; simulation provides repeatable tests, while the real board still needs verification."
    },
    "sharedAt": "2026-11-23",
    "image": {
      "src": "assets/articles/2026-11-23/firmware-lab-640.webp",
      "srcset": "assets/articles/2026-11-23/firmware-lab-160.webp 160w, assets/articles/2026-11-23/firmware-lab-320.webp 320w, assets/articles/2026-11-23/firmware-lab-640.webp 640w",
      "width": 640,
      "height": 960,
      "alt": {
        "es": "Una placa de pruebas con microcontrolador, perilla y LED conectados a una sonda.",
        "en": "A test board with a microcontroller, knob and LED connected to a probe."
      }
    }
  }
];
