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

export type Project = {
  tag: Entry;
  title: Entry;
  desc: Entry;
  stack: string[];
  links: { href: string; label: Entry }[];
};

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
      es: "status: frontend · backend · cloud",
      en: "status: frontend · backend · cloud",
    },
    // El <h1> se arma con {titleLead}<span>{titleAccent}</span>.
    titleLead: { es: "Soy Matías Oviedo, ", en: "I'm Matías Oviedo, a " },
    titleAccent: { es: "desarrollador de software", en: "software developer" },
    lead: {
      es: "Hago aplicaciones web, APIs y automatizaciones con Python, TypeScript y AWS.",
      en: "I make web applications, APIs and automations with Python, TypeScript and AWS.",
    },
    ctaTute: { es: "Conocé a Tute", en: "Meet Tute" },
    ctaCv: { es: "Ver mi CV", en: "View my resume" },
  },

  // ---------------------------------------------------------------- ABOUT
  about: {
    eyebrow: { es: "seccion: sobre mí", en: "section: about" },
    heading: { es: "Quién soy", en: "Who I am" },
    summary: {
      es: "Trabajo como desarrollador de software.",
      en: "I work as a software developer.",
    },
    work: {
      es: "Programo módulos para Odoo, un ERP, y automatizo procesos internos de la empresa.",
      en: "I write modules for Odoo, an ERP, and automate the company's internal processes.",
    },
    facts: [
      {
        label: { es: "Tecnologías", en: "Technologies" },
        value: { es: "Python, JavaScript, SQL y Odoo", en: "Python, JavaScript, SQL and Odoo" },
      },
      {
        label: { es: "Proyecto propio", en: "Own project" },
        value: { es: "Tute, el asistente de este sitio", en: "Tute, this site's assistant" },
      },
      {
        label: { es: "Ubicación", en: "Location" },
        value: { es: "Buenos Aires, Argentina", en: "Buenos Aires, Argentina" },
      },
      {
        label: { es: "Idiomas", en: "Languages" },
        value: { es: "Español nativo, inglés B1+", en: "Native Spanish, English B1+" },
      },
    ],
  },

  // -------------------------------------------------------------- ASK TUTE
  askTute: {
    eyebrow: { es: "tute.status: online", en: "tute.status: online" },
    heading: { es: "Conocé a Tute", en: "Meet Tute" },
    intro: {
      es: "Es mi agente de IA y sabe bastante de mí. Escribile, o mirá acá abajo qué pasa con tu pregunta.",
      en: "He's my AI agent and he knows me pretty well. Write to him, or see below what happens to your question.",
    },
    cta: { es: "¡Preguntale!", en: "Ask him!" },
    evalsLink: { es: "Cómo lo testeo", en: "How I test him" },
    codeLink: { es: "Ver el código →", en: "See the code →" },
  },

  // ------------------------------------------------------------- TUTE FLOW
  // Recorrido de una pregunta por dentro de Tute (components/TuteFlow.tsx).
  // El orden de los pasos tiene que coincidir con STEP_NODES.
  tuteFlow: {
    sceneLabel: {
      es: "Esquema de Tute: el chat entra por API Gateway a una Lambda, que se conecta con DynamoDB, Claude, Titan, S3 y GitHub.",
      en: "Diagram of Tute: the chat goes through API Gateway to a Lambda, which connects to DynamoDB, Claude, Titan, S3 and GitHub.",
    },
    steps: [
      {
        title: { es: "Tu pregunta", en: "Your question" },
        body: {
          es: "Sale del chat y entra por API Gateway.",
          en: "It leaves the chat and enters through API Gateway.",
        },
      },
      {
        title: { es: "Control de uso", en: "Usage check" },
        body: {
          es: "La Lambda cuenta tus mensajes en DynamoDB: hasta 20 por hora.",
          en: "The Lambda counts your messages in DynamoDB: up to 20 per hour.",
        },
      },
      {
        title: { es: "Claude decide", en: "Claude decides" },
        body: {
          es: "Contesta directo o le pide a la Lambda que use una herramienta.",
          en: "It answers directly or asks the Lambda to use a tool.",
        },
      },
      {
        title: { es: "Busca por significado", en: "Search by meaning" },
        body: {
          es: "La Lambda convierte la búsqueda en un vector con Titan.",
          en: "The Lambda turns the search into a vector with Titan.",
        },
      },
      {
        title: { es: "Encuentra los textos", en: "Find the texts" },
        body: {
          es: "Compara ese vector con mi información, guardada en S3.",
          en: "It compares that vector with my information, stored in S3.",
        },
      },
      {
        title: { es: "O consulta GitHub", en: "Or check GitHub" },
        body: {
          es: "Si preguntás por mis repos, la Lambda trae los datos de ahí.",
          en: "If you ask about my repos, the Lambda gets the data from there.",
        },
      },
      {
        title: { es: "Claude redacta", en: "Claude writes" },
        body: {
          es: "Recibe lo que encontró la Lambda y escribe la respuesta.",
          en: "It receives what the Lambda found and writes the answer.",
        },
      },
      {
        title: { es: "La respuesta", en: "The answer" },
        body: {
          es: "Vuelve al chat por el mismo camino.",
          en: "It returns to the chat the same way.",
        },
      },
    ],
  },

  // ---------------------------------------------------------------- MOTION
  motion: {
    pause: { es: "Pausar", en: "Pause" },
    play: { es: "Reproducir", en: "Play" },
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
  // Tute tiene su propia sección más arriba. Para sumar un proyecto, agregalo
  // en `items`: ocupa el primer lugar reservado de la grilla.
  projects: {
    eyebrow: { es: "seccion: lo que sigue", en: "section: what's next" },
    heading: { es: "Otros proyectos", en: "Other projects" },
    intro: {
      es: "Tute es el primero. Los próximos van a ir apareciendo acá.",
      en: "Tute is the first one. The next ones will show up here.",
    },
    soon: { es: "Próximamente", en: "Coming soon" },
    slot: { es: "Proyecto", en: "Project" },
    items: [] as Project[],
  },

  // ---------------------------------------------------------------- SKILLS
  // Cada tecla lleva para qué uso esa tecnología (components/Skills.tsx).
  skills: {
    eyebrow: { es: "seccion: stack", en: "section: stack" },
    heading: { es: "Con qué trabajo", en: "What I work with" },
    intro: {
      es: "Tocá una tecla y te cuento para qué la uso.",
      en: "Press a key and I'll tell you what I use it for.",
    },
    groups: [
      {
        title: { es: "Desarrollo", en: "Development" },
        keys: [
          {
            name: { es: "Python", en: "Python" },
            use: {
              es: "Automatizaciones para la operación diaria.",
              en: "Automations for day-to-day operations.",
            },
          },
          {
            name: { es: "TypeScript", en: "TypeScript" },
            use: {
              es: "Este sitio está escrito en TypeScript.",
              en: "This site is written in TypeScript.",
            },
          },
          {
            name: { es: "JavaScript", en: "JavaScript" },
            use: {
              es: "El backend de Tute, sobre Node.js.",
              en: "Tute's backend, on Node.js.",
            },
          },
          {
            name: { es: "Odoo", en: "Odoo" },
            use: {
              es: "Programo módulos para este ERP.",
              en: "I write modules for this ERP.",
            },
          },
          {
            name: { es: "FastAPI", en: "FastAPI" },
            use: {
              es: "APIs en Python, con sus tests.",
              en: "APIs in Python, with their tests.",
            },
          },
          {
            name: { es: "Next.js", en: "Next.js" },
            use: {
              es: "Este sitio, exportado como páginas estáticas.",
              en: "This site, exported as static pages.",
            },
          },
          {
            name: { es: "SQL", en: "SQL" },
            use: {
              es: "Diagnóstico de fallas en aplicaciones críticas.",
              en: "Diagnosing failures in critical applications.",
            },
          },
          {
            name: { es: "APIs REST", en: "REST APIs" },
            use: {
              es: "Las construyo y las pruebo con Postman.",
              en: "I build them and test them with Postman.",
            },
          },
        ],
      },
      {
        title: { es: "IA & agentes", en: "AI & agents" },
        keys: [
          {
            name: { es: "Claude API", en: "Claude API" },
            use: {
              es: "Para que un programa lea un texto y devuelva datos.",
              en: "So a program can read text and return data.",
            },
          },
          {
            name: { es: "AWS Bedrock", en: "AWS Bedrock" },
            use: {
              es: "Ahí corre Claude, el modelo que usa Tute.",
              en: "Where Claude runs, the model Tute uses.",
            },
          },
          {
            name: { es: "RAG", en: "RAG" },
            use: {
              es: "Tute busca en mi información antes de responder.",
              en: "Tute searches my information before answering.",
            },
          },
          {
            name: { es: "Tool use", en: "Tool use" },
            use: {
              es: "Tute decide cuándo consultar mi información o GitHub.",
              en: "Tute decides when to check my information or GitHub.",
            },
          },
          {
            name: { es: "Structured outputs", en: "Structured outputs" },
            use: {
              es: "Respuestas de la IA validadas contra un schema.",
              en: "AI responses validated against a schema.",
            },
          },
          {
            name: { es: "Evals", en: "Evals" },
            use: {
              es: "Preguntas fijas para comprobar qué responde Tute.",
              en: "Fixed questions to check what Tute answers.",
            },
          },
        ],
      },
      {
        title: { es: "Cloud & entrega", en: "Cloud & delivery" },
        keys: [
          {
            name: { es: "AWS Lambda", en: "AWS Lambda" },
            use: {
              es: "Corre el código de Tute con cada mensaje.",
              en: "Runs Tute's code on every message.",
            },
          },
          {
            name: { es: "API Gateway", en: "API Gateway" },
            use: {
              es: "La entrada a Tute y al contador de visitas del CV.",
              en: "The way in to Tute and the resume's visit counter.",
            },
          },
          {
            name: { es: "DynamoDB", en: "DynamoDB" },
            use: {
              es: "Lleva la cuenta de mensajes de Tute y de visitas al CV.",
              en: "Keeps count of Tute's messages and resume visits.",
            },
          },
          {
            name: { es: "S3 + CloudFront", en: "S3 + CloudFront" },
            use: {
              es: "Desde ahí se sirve este sitio.",
              en: "This site is served from there.",
            },
          },
          {
            name: { es: "GitHub Actions", en: "GitHub Actions" },
            use: {
              es: "Publica este sitio con cada cambio en main.",
              en: "Publishes this site on every change to main.",
            },
          },
        ],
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
