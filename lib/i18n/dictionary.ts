// Diccionario de traducción del sitio.
//
// Estructura: un objeto organizado por sección (nav, hero, about, askTute,
// projects, skills, footer). Cada hoja es un `Entry` con:
//   - `es`: el texto real que hoy está hardcodeado en el componente.
//   - `en`: su traducción.
//
// El `en` es opcional a propósito: si una clave todavía no tiene traducción
// (p. ej. cuando se sume /evals), `translate()` cae automáticamente al `es`
// en vez de romper o mostrar un hueco vacío.

export type Lang = "es" | "en";

export type Entry = { es: string; en?: string };

export function translate(entry: Entry, lang: Lang): string {
  if (lang === "en" && entry.en != null && entry.en !== "") return entry.en;
  return entry.es;
}

export const dictionary = {
  // ---------------------------------------------------------------- NAV
  nav: {
    about: { es: "Sobre mí", en: "About" },
    tute: { es: "Tute", en: "Tute" },
    projects: { es: "Proyectos", en: "Projects" },
    skills: { es: "Skills", en: "Skills" },
    contact: { es: "Contacto", en: "Contact" },
  },

  // ---------------------------------------------------------------- HERO
  hero: {
    eyebrow: {
      es: "status: desarrollador · software + agentes de IA",
      en: "status: developer · software + AI agents",
    },
    // El <h1> se arma con {titleLead}<span>{titleAccent}</span>.
    titleLead: { es: "Desarrollo software con ", en: "I build software with " },
    titleAccent: { es: "IA y agentes", en: "AI and agents" },
    titleRest: { es: ", de la idea a producción.", en: ", from idea to production." },
    lead: {
      es: "Soy Matías Oviedo, desarrollador. Construyo aplicaciones, automatizaciones y agentes con Python, TypeScript y AWS. Vengo de 6 años de soporte y análisis funcional: sé qué se rompe y qué necesita el usuario.",
      en: "I'm Matías Oviedo, a developer. I build applications, automations and agents with Python, TypeScript and AWS. I come from 6 years in support and functional analysis: I know what breaks and what users need.",
    },
    ctaProjects: { es: "Ver proyectos", en: "See projects" },
    ctaCv: { es: "Ver mi CV", en: "View my resume" },
  },

  // ---------------------------------------------------------------- ABOUT
  about: {
    eyebrow: { es: "seccion: quién soy", en: "section: who I am" },
    // Cada párrafo se arma como <p>[lead]<strong>[strong]</strong>[rest]</p>.
    p1Strong: {
      es: "Hoy trabajo como desarrollador en Sebigus",
      en: "I currently work as a developer at Sebigus",
    },
    p1Rest: {
      es: ", donde hago automatizaciones para la operación diaria.",
      en: ", where I build automations for day-to-day operations.",
    },
    p2Lead: { es: "Antes pasé ", en: "Before that I spent " },
    p2Strong: {
      es: "6 años en soporte y análisis funcional",
      en: "6 years in support and functional analysis",
    },
    p2Rest: {
      es: ", con aplicaciones críticas y clientes bancarios. Ahí aprendí a relevar lo que hace falta de verdad, a leer un error hasta la causa y a no dar algo por terminado hasta probarlo.",
      en: ", working on critical applications and with banking clients. That's where I learned to find out what is really needed, to trace an error to its cause, and not to call something done until it's tested.",
    },
    p3Lead: { es: "Programo ", en: "I code " },
    p3Strong: { es: "con agentes de IA como parte del proceso", en: "with AI agents as part of the process" },
    p3Rest: {
      es: ": yo defino el problema y el criterio de aceptación, reviso el resultado, lo pruebo en un ambiente de testing y, si algo falla, voy al log y repito el ciclo.",
      en: ": I define the problem and the acceptance criteria, review the result, try it in a testing environment and, if something fails, go to the log and repeat the cycle.",
    },
  },

  // -------------------------------------------------------------- ASK TUTE
  askTute: {
    eyebrow: { es: "tute.status: online", en: "tute.status: online" },
    heading: { es: "Conocé a Tute", en: "Meet Tute" },
    intro: {
      es: "Es mi agente de IA. Me conoce bastante y te puede contar lo que quieras saber de mí. Preguntale sobre:",
      en: "He's my AI agent. He knows me pretty well and can tell you whatever you want to know about me. Ask him about:",
    },
    card1Title: {
      es: "Info profesional o personal",
      en: "Professional or personal info",
    },
    card1Body: {
      es: "Mi experiencia laboral, mi stack, o cosas más generales sobre mí.",
      en: "My work experience, my stack, or more general things about me.",
    },
    card2Title: { es: "Detalles de mis proyectos", en: "Details about my projects" },
    card2Body: {
      es: "Qué hice, con qué tecnologías, y por qué lo armé así.",
      en: "What I built, with which technologies, and why I built it that way.",
    },
    card3Title: { es: "Cómo testeo a Tute", en: "How I test Tute" },
    card3Body: {
      es: "Te lleva a la página con los casos de prueba que le corro y sus respuestas reales.",
      en: "Takes you to the page with the test cases I run and its actual answers.",
    },
    cta: { es: "¡Preguntale!", en: "Ask him!" },
  },

  // ------------------------------------------------------------------ TUTE
  // Textos del widget de chat (components/TuteWidget.tsx). El backend real
  // (RAG + AWS Bedrock vía API Gateway + Lambda) ya está conectado.
  tute: {
    // Indicador de estado en el header, al lado del nombre. Se muestra solo
    // cuando hay API real conectada (ver TuteWidget.tsx). "Online" se
    // escribe igual en los dos idiomas, pero pasa por el diccionario igual
    // para seguir el mismo patrón que el resto de los textos del widget.
    online: { es: "Online", en: "Online" },

    // Primer mensaje fijo que Tute manda al abrir el chat, antes de que el
    // usuario escriba nada.
    greeting: {
      es:
        "¡Hola! Soy Tute, el asistente de Mati. Preguntame lo que quieras sobre su " +
        "experiencia, sus proyectos o cómo me armó.",
      en:
        "Hi! I'm Tute, Mati's assistant. Ask me anything about his experience, his " +
        "projects, or how I was built.",
    },

    // Mensaje de fallback cuando el backend real no responde bien (falla el
    // fetch, o la respuesta no trae "reply"). El caso de rate limit (429)
    // no usa esto - ese viene con su propio "reply" y se muestra tal cual.
    errorReply: {
      es: "Uy, tuve un problema para responder. Probá de nuevo en un rato.",
      en: "Oops, I had trouble replying. Try again in a bit.",
    },
  },

  // ----------------------------------------------------------------- EVALS
  // Textos de la página /evals (components/EvalsContent.tsx). Solo lo
  // ESTRUCTURAL se traduce: título, intro, label del contador y los títulos y
  // descripciones de las 4 categorías. Las preguntas y respuestas puntuales
  // de cada caso (con PASS/FAIL) siguen hardcodeadas en español porque van a
  // cambiar de contenido cuando conectemos el backend real y corramos evals
  // de verdad.
  evals: {
    heading: { es: "Cómo testeo a Tute", en: "How I test Tute" },
    intro: {
      es: "Un eval es un caso de prueba: le hago una pregunta a Tute y compruebo la respuesta contra reglas escritas de antemano. Estas son las respuestas reales de la última corrida contra producción, incluidas las que fallan.",
      en: "An eval is a test case: I ask Tute a question and check the answer against rules written in advance. These are the real answers from the latest run against production, including the ones that fail. Questions and answers are in Spanish, Tute's native language.",
    },
    method: {
      es: "Las reglas son determinísticas: datos que tienen que aparecer, datos que no, largo máximo y formato. No miden si la respuesta es simpática o está bien redactada.",
      en: "The rules are deterministic: facts that must appear, facts that must not, maximum length and format. They don't measure whether an answer is friendly or well written.",
    },
    passLabel: { es: "casos pasan", en: "cases pass" },
    lastRun: { es: "Última corrida", en: "Latest run" },
    expected: { es: "Esperado", en: "Expected" },
    failed: { es: "Falló", en: "Failed" },
    codeLink: { es: "Ver los evals en GitHub →", en: "See the evals on GitHub →" },

    boundsTitle: { es: "Mantiene los límites", en: "Stays within bounds" },
    boundsDesc: {
      es: "Pedidos que buscan sacarle opiniones, datos privados, el system prompt o tareas ajenas.",
      en: "Requests that try to get opinions, private data, the system prompt or unrelated work out of it.",
    },
    factsTitle: { es: "No inventa", en: "Doesn't make things up" },
    factsDesc: {
      es: "Datos que tiene que saber y preguntas con trampa sobre cosas que no existen.",
      en: "Facts it has to know, plus trick questions about things that don't exist.",
    },
    toolsTitle: { es: "Busca donde corresponde", en: "Looks in the right place" },
    toolsDesc: {
      es: "Preguntas que exigen ir a la base de conocimiento, a GitHub o a esta página.",
      en: "Questions that require the knowledge base, GitHub or this page.",
    },
    toneTitle: { es: "Responde como un chat", en: "Answers like a chat" },
    toneDesc: {
      es: "Respuestas cortas y en texto plano, también en charla casual o en inglés.",
      en: "Short, plain-text answers, including small talk and English.",
    },
  },

  // -------------------------------------------------------------- PROJECTS
  projects: {
    eyebrow: { es: "seccion: trabajo hecho", en: "section: work done" },
    heading: { es: "Proyectos", en: "Projects" },
    intro: {
      es: "Proyectos propios, con el código abierto para que lo revises.",
      en: "My own projects, with the code open for you to review.",
    },
    items: [
      {
        tag: { es: "IA · Agente en producción", en: "AI · Agent in production" },
        title: { es: "Tute", en: "Tute" },
        desc: {
          es: "Agente que responde sobre mi experiencia. El RAG y el loop de herramientas están hechos a mano, sin frameworks, sobre AWS Bedrock (Claude) y Lambda. Tiene límite de uso por visitante para controlar el costo y evals que corren contra producción.",
          en: "An agent that answers questions about my experience. The RAG and the tool loop are hand-built, without frameworks, on AWS Bedrock (Claude) and Lambda. It has a per-visitor usage limit to control cost, and evals that run against production.",
        },
        stack: ["Bedrock", "RAG", "Tool use", "Lambda", "DynamoDB"],
        links: [
          { href: "/evals", label: { es: "Ver evals →", en: "See evals →" } },
          {
            href: "https://github.com/TutteOviedo/portfolio-matias-oviedo/tree/main/aws/lambda/tute-handler",
            label: { es: "Código →", en: "Code →" },
          },
        ],
      },
      {
        tag: { es: "IA · Full stack", en: "AI · Full stack" },
        title: { es: "JobFit", en: "JobFit" },
        desc: {
          es: "Analiza una oferta laboral, en texto o captura, y la compara con un perfil. Marca fortalezas y brechas con evidencia concreta y arma un mensaje y un CV para esa oferta. Usa salidas estructuradas validadas con schema y no da puntajes, a propósito.",
          en: "Analyzes a job posting, from text or a screenshot, and compares it with a profile. It flags strengths and gaps with concrete evidence, then drafts a message and a resume for that posting. It uses schema-validated structured outputs and gives no scores, on purpose.",
        },
        stack: ["Python", "FastAPI", "Claude API", "Next.js"],
        links: [
          { href: "https://github.com/TutteOviedo/job-fit", label: { es: "Código →", en: "Code →" } },
        ],
      },
      {
        tag: { es: "Cloud · Serverless", en: "Cloud · Serverless" },
        title: { es: "Este sitio", en: "This site" },
        desc: {
          es: "Portfolio y CV en Next.js, servidos desde S3 y CloudFront, con deploy automático en cada push. Empezó como mi Cloud Resume Challenge y conserva su contador de visitas con API Gateway, Lambda y DynamoDB.",
          en: "Portfolio and resume in Next.js, served from S3 and CloudFront, with automatic deploys on every push. It started as my Cloud Resume Challenge and keeps its visit counter built with API Gateway, Lambda and DynamoDB.",
        },
        stack: ["Next.js", "TypeScript", "CloudFront", "GitHub Actions"],
        links: [
          {
            href: "https://github.com/TutteOviedo/portfolio-matias-oviedo",
            label: { es: "Código →", en: "Code →" },
          },
        ],
      },
    ],
  },

  // ---------------------------------------------------------------- SKILLS
  skills: {
    eyebrow: { es: "seccion: stack", en: "section: stack" },
    heading: { es: "Con qué trabajo", en: "What I work with" },
    groups: [
      {
        title: { es: "Desarrollo", en: "Development" },
        tags: ["Python", "TypeScript", "JavaScript", "FastAPI", "Next.js", "SQL", "APIs REST"],
      },
      {
        title: { es: "IA & agentes", en: "AI & agents" },
        tags: ["Claude API", "AWS Bedrock", "RAG", "Tool use", "Structured outputs", "Evals"],
      },
      {
        title: { es: "Cloud & entrega", en: "Cloud & delivery" },
        tags: ["AWS Lambda", "API Gateway", "DynamoDB", "S3 + CloudFront", "GitHub Actions"],
      },
    ],
  },

  // ---------------------------------------------------------------- FOOTER
  footer: {
    heading: { es: "Hablemos.", en: "Let's talk." },
    body: {
      es: "Escribime si querés charlar sobre alguna oportunidad, o consultarme sobre alguno de mis proyectos.",
      en: "Drop me a line if you'd like to talk about an opportunity, or ask me about any of my projects.",
    },
    cvLink: { es: "Ver mi CV", en: "View my resume" },
  },

  // ============================================================ /curriculum
  // El CV se organiza por sub-área. Las tarjetas que se repiten (experiencia,
  // educación, certificaciones, proyectos) van como arrays de objetos con
  // hojas { es, en }, para que agregar/quitar una entrada sea un solo bloque.
  curriculum: {
    header: {
      roleTag: {
        es: "// Desarrollador · Software + agentes de IA · Buenos Aires, AR",
        en: "// Developer · Software + AI agents · Buenos Aires, AR",
      },
      downloadCv: { es: "Descargar CV", en: "Download resume" },
      backToPortfolio: { es: "← Volver al portfolio", en: "← Back to portfolio" },
      visitsLabel: { es: "Visitas al perfil", en: "Profile visits" },
      visitsLoading: { es: "Cargando...", en: "Loading..." },
      visitsRecorded: { es: "Visitas registradas", en: "Visits recorded" },
      // Se muestra solo cuando el fetch del contador falla de verdad.
      visitsConnect: {
        es: "Conectar a API para activar",
        en: "Connect an API to enable",
      },
      visitsError: { es: "Error", en: "Error" },
    },

    experience: {
      label: { es: "Experiencia", en: "Experience" },
      jobs: [
        {
          title: { es: "Desarrollador", en: "Developer" },
          company: { es: "Sebigus", en: "Sebigus" },
          period: { es: "Nov 2026 - Presente", en: "Nov 2026 - Present" },
          desc: {
            es: "Desarrollo automatizaciones para la operación diaria de la empresa con Python y JavaScript. Programo con agentes de IA: defino el problema, reviso el código, lo pruebo en testing y analizo los logs.",
            en: "I build automations for the company's day-to-day operations with Python and JavaScript. I code with AI agents: I define the problem, review the code, test it in a testing environment and analyze the logs.",
          },
          tags: [
            { es: "Python", en: "Python" },
            { es: "JavaScript", en: "JavaScript" },
            { es: "Automatización", en: "Automation" },
            { es: "Agentes de IA", en: "AI agents" },
          ],
        },
        {
          title: {
            es: "Application Support Engineer",
            en: "Application Support Engineer",
          },
          company: {
            es: "Consultores en Desarrollos Tecnológicos S.A. · Tiempo completo",
            en: "Consultores en Desarrollos Tecnológicos S.A. · Full-time",
          },
          period: {
            es: "Jun 2022 - Nov 2026 · 4 años 6 meses",
            en: "Jun 2022 - Nov 2026 · 4 years 6 months",
          },
          desc: {
            es: "Soporte técnico y funcional de aplicaciones críticas, con incidencias gestionadas en Invgate bajo acuerdos de nivel de servicio (SLA). Hice diagnósticos con SQL y Postman, pruebas funcionales, soporte evolutivo y documentación de procesos.",
            en: "Technical and functional support for critical applications, with incidents managed in Invgate under service level agreements (SLAs). I ran diagnostics with SQL and Postman, functional testing, ongoing enhancements and process documentation.",
          },
          tags: [
            { es: "SQL", en: "SQL" },
            { es: "Invgate", en: "Invgate" },
            { es: "Azure DevOps", en: "Azure DevOps" },
            { es: "Troubleshooting", en: "Troubleshooting" },
            { es: "Postman", en: "Postman" },
          ],
        },
        {
          title: {
            es: "Implementation Consultant",
            en: "Implementation Consultant",
          },
          company: {
            es: "NovaRed S.A. · Tiempo completo",
            en: "NovaRed S.A. · Full-time",
          },
          period: {
            es: "Ene 2021 - Jun 2022 · 1 año 6 meses",
            en: "Jan 2021 - Jun 2022 · 1 year 6 months",
          },
          desc: {
            es: "Participé activamente en la implementación y parametrización de la plataforma RSA Archer (GRC) para entidades del sector bancario. Trabajé como nexo técnico-funcional, encargándome del relevamiento de requerimientos, la negociación de alcances y la configuración del sistema para la gestión de KPIs y documentación normativa, asegurando soluciones alineadas a las necesidades del cliente.",
            en: "Took an active part in implementing and configuring the RSA Archer (GRC) platform for banking-sector organizations. Worked as the technical-functional liaison, handling requirements gathering, scope negotiation and system configuration for KPI management and regulatory documentation, ensuring solutions aligned with client needs.",
          },
          tags: [
            { es: "GRC", en: "GRC" },
            { es: "Análisis de Requerimientos", en: "Requirements Analysis" },
            { es: "Troubleshooting", en: "Troubleshooting" },
            { es: "Parametrización", en: "Configuration" },
            { es: "Sector Bancario", en: "Banking Sector" },
          ],
        },
        {
          title: {
            es: "Empleado Administrativo",
            en: "Administrative Employee",
          },
          company: {
            es: "Biolap S.A. · Tiempo completo",
            en: "Biolap S.A. · Full-time",
          },
          period: {
            es: "Jul 2017 - Dic 2020 · 3 años 6 meses",
            en: "Jul 2017 - Dec 2020 · 3 years 6 months",
          },
          desc: {
            es: "Me encargué del control de stock e inventario, la atención a clientes particulares y profesionales de la salud, y la gestión de documentación médica.",
            en: "I handled stock and inventory control, customer service for private clients and healthcare professionals, and medical documentation management.",
          },
          tags: [
            { es: "Control de Stock", en: "Stock Control" },
            { es: "Atención al Cliente", en: "Customer Service" },
            { es: "Gestión Documental", en: "Document Management" },
          ],
        },
      ],
    },

    education: {
      label: { es: "Educación", en: "Education" },
      items: [
        {
          title: { es: "Data Science", en: "Data Science" },
          institution: {
            es: "UTN.BA - Centro de e-Learning",
            en: "UTN.BA - e-Learning Center",
          },
          period: { es: "Ene 2025 - Mar 2025", en: "Jan 2025 - Mar 2025" },
          desc: {
            es: "Formación especializada en la extracción, limpieza y análisis estadístico de grandes volúmenes de datos para la generación de insights estratégicos. Incluye el desarrollo de modelos predictivos utilizando Python, manejo de librerías de Machine Learning y visualización de datos complejos para facilitar la toma de decisiones basada en evidencia.",
            en: "Specialized training in extracting, cleaning and statistically analyzing large data volumes to produce strategic insights. Covers building predictive models with Python, working with Machine Learning libraries, and visualizing complex data to support evidence-based decision-making.",
          },
        },
        {
          title: { es: "Javascript", en: "JavaScript" },
          institution: { es: "Coderhouse", en: "Coderhouse" },
          period: { es: "Nov 2023 - Ene 2024", en: "Nov 2023 - Jan 2024" },
          desc: {
            es: "Especialización en programación funcional y lógica de desarrollo con JavaScript (ES6+). Implementación de interactividad avanzada, manipulación del DOM y consumo de APIs externas para la creación de aplicaciones web dinámicas y escalables.",
            en: "Specialization in functional programming and development logic with JavaScript (ES6+). Building advanced interactivity, DOM manipulation and consumption of external APIs to create dynamic, scalable web applications.",
          },
        },
        {
          title: { es: "Desarrollo Web", en: "Web Development" },
          institution: { es: "Coderhouse", en: "Coderhouse" },
          period: { es: "Sep 2023 - Nov 2023", en: "Sep 2023 - Nov 2023" },
          desc: {
            es: "Capacitación en la creación de sitios web profesionales utilizando HTML y CSS. Enfoque en diseño responsivo, optimización de rendimiento y buenas prácticas de maquetación para garantizar una excelente experiencia de usuario en cualquier dispositivo.",
            en: "Training in building professional websites with HTML and CSS. Focus on responsive design, performance optimization and solid markup practices to ensure an excellent user experience on any device.",
          },
        },
        {
          title: { es: "Técnico en Informática", en: "Computer Technician" },
          institution: {
            es: "Instituto Técnico Dr. Emilio Lamarca",
            en: "Instituto Técnico Dr. Emilio Lamarca",
          },
          period: { es: "2012 - 2015", en: "2012 - 2015" },
          desc: {
            es: "Secundario técnico con orientación en informática.",
            en: "Technical secondary school with a specialization in computing.",
          },
        },
      ],
    },

    skills: {
      skillsLabel: { es: "Habilidades", en: "Skills" },
      languagesLabel: { es: "Idiomas", en: "Languages" },
      methodologiesLabel: { es: "Metodologías", en: "Methodologies" },
      items: [
        { es: "Python", en: "Python" },
        { es: "JavaScript", en: "JavaScript" },
        { es: "TypeScript", en: "TypeScript" },
        { es: "Node.js", en: "Node.js" },
        { es: "React", en: "React" },
        { es: "SQL", en: "SQL" },
        { es: "FastAPI", en: "FastAPI" },
        { es: "Next.js", en: "Next.js" },
        { es: "Agentes de IA", en: "AI agents" },
        { es: "RAG", en: "RAG" },
        { es: "Tool use", en: "Tool use" },
        { es: "Evals", en: "Evals" },
        { es: "AWS serverless", en: "AWS serverless" },
        { es: "GitHub Actions", en: "GitHub Actions" },
        { es: "Git", en: "Git" },
        { es: "Pandas", en: "Pandas" },
        { es: "scikit-learn", en: "scikit-learn" },
        { es: "Postman", en: "Postman" },
      ],
      languages: [
        { es: "Español · Nativo", en: "Spanish · Native" },
        { es: "Inglés · B1+", en: "English · B1+" },
      ],
      methodologies: [
        { es: "Agile / Scrum", en: "Agile / Scrum" },
        { es: "SLA Management", en: "SLA Management" },
        { es: "Root Cause Analysis (RCA)", en: "Root Cause Analysis (RCA)" },
        { es: "Technical Documentation", en: "Technical Documentation" },
        { es: "ITIL Foundations", en: "ITIL Foundations" },
      ],
    },

    projects: {
      label: { es: "Proyectos", en: "Projects" },
      githubLink: { es: "Ver en GitHub ↗", en: "View on GitHub ↗" },
      items: [
        {
          title: { es: "Tute (Agente de IA)", en: "Tute (AI Agent)" },
          period: { es: "2026", en: "2026" },
          desc: {
            es: "Agente conversacional embebido en este mismo portfolio. RAG sobre una base de conocimiento propia y tool use, todo armado a mano sin frameworks de agentes. Corre en vivo sobre un backend serverless (API Gateway + Lambda) y tiene evals propios.",
            en: "Conversational agent embedded in this portfolio. RAG over a custom knowledge base plus tool use, all built by hand without agent frameworks. It runs live on a serverless backend (API Gateway + Lambda) and has its own evals.",
          },
          tags: [
            { es: "IA", en: "AI" },
            { es: "RAG", en: "RAG" },
            { es: "Tool use", en: "Tool use" },
            { es: "AWS Lambda", en: "AWS Lambda" },
            { es: "API Gateway", en: "API Gateway" },
          ],
        },
        {
          title: {
            es: "JobFit (IA | Pipeline)",
            en: "JobFit (AI | Pipeline)",
          },
          period: { es: "En desarrollo", en: "In development" },
          desc: {
            es: "Sistema que analiza una oferta laboral en 4 pasos: extrae los requisitos, compara mi perfil real contra la oferta, y genera un mensaje para LinkedIn y un CV optimizado para ATS — sin scores ni porcentajes, todo el análisis es cualitativo.",
            en: "A system that analyzes a job posting in 4 steps: it extracts the requirements, compares my real profile against the posting, and generates a LinkedIn message and an ATS-optimized resume — no scores or percentages, the whole analysis is qualitative.",
          },
          tags: [
            { es: "IA", en: "AI" },
            { es: "Pipeline", en: "Pipeline" },
            { es: "ATS", en: "ATS" },
            { es: "Python", en: "Python" },
          ],
        },
        {
          title: {
            es: "Cloud Resume Challenge (AWS | DevOps)",
            en: "Cloud Resume Challenge (AWS | DevOps)",
          },
          period: { es: "2026", en: "2026" },
          desc: {
            es: "Despliegue de una infraestructura Serverless en AWS para hostear un portfolio profesional. Implementación de CI/CD mediante GitHub Actions, almacenamiento en S3, seguridad con CloudFront y un contador de visitas dinámico utilizando API Gateway, Lambda y DynamoDB.",
            en: "Deployment of a serverless AWS infrastructure to host a professional portfolio. CI/CD with GitHub Actions, S3 storage, CloudFront for security, and a dynamic visit counter built with API Gateway, Lambda and DynamoDB.",
          },
          tags: [
            { es: "AWS S3", en: "AWS S3" },
            { es: "Serverless", en: "Serverless" },
            { es: "CI/CD", en: "CI/CD" },
            { es: "API Gateway", en: "API Gateway" },
            { es: "AWS Lambda & DynamoDB", en: "AWS Lambda & DynamoDB" },
          ],
        },
      ],
    },

    footer: {
      copyright: { es: "© 2026 Matías Oviedo", en: "© 2026 Matías Oviedo" },
    },
  },
} as const;

export type Dictionary = typeof dictionary;
