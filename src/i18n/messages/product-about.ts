import { defineMessages } from "@/i18n";

export const productMessages = defineMessages({
  en: {
    eyebrow: "Our Product",
    title: "One platform. Every phase of the crisis.",
    intro:
      "Sevra brings together monitoring, decisioning, drafting, approvals and distribution — so your team moves as one when it matters most.",
    dashboardAlt: "Sevra crisis dashboard",
    dashboardCaption: "Live Dashboard — desktop & mobile, same source of truth.",
    modulesHeading: "Platform modules",
    modules: [
      { title: "Signal Monitor", body: "Watches social networks, news and RSS feeds around the clock, and takes in mentions from the listening tools you already use.", bullets: ["X, Facebook, news & RSS", "Watched sources & topics", "Surge alerts"] },
      { title: "Crisis Levels (L0–L4)", body: "Every mention and incident gets a level computed from the evidence, and a one-line reason why it sits there.", bullets: ["Computed, never typed in", "One-line why", "Step-down when it goes quiet"] },
      { title: "Sevra AI Assistant", body: "Drafts statements, FAQs and posts in the language of the crisis, with a translation for your team, and reviews each one before it goes for approval.", bullets: ["Multilingual drafts", "AI review before approval", "Follow-ups from what changed"] },
      { title: "Approvals & Workflow", body: "An approval chain each workspace defines, with every step emailed — and the decision one tap away on a phone.", bullets: ["Your own approval chain", "Mobile approvals", "Automatic rules on every incident"] },
      { title: "Distribution", body: "Send approved messages by email and publish to connected social accounts, then see what each statement achieved.", bullets: ["Email & social publishing", "Distribution lists", "Statement results"] },
      { title: "Live Dashboard", body: "A real-time command center: active incidents, crisis levels, owners, and the incidents someone still has to take.", bullets: ["Priority queue", "Ownership & acknowledgement", "Phone alerts"] },
      { title: "Institutional Memory", body: "After-action reviews write themselves, and every new incident shows similar past ones with the lessons they left.", bullets: ["Automatic after-action reviews", "Similar past incidents", "Lessons on hand"] },
      { title: "Reports & Audit", body: "Sentiment, pressure and risk trends, scheduled email briefings, and an audit log nobody can quietly rewrite.", bullets: ["Trend analytics", "CSV & PDF export", "Tamper-evident audit log"] },
    ],
    aiEyebrow: "Sevra AI",
    aiTitle: "Social signals, instantly classified.",
    aiBody: "SEVRA monitors social channels 24/7, analyzes severity and auto-creates incidents — so nothing slips through.",
    aiAlt: "Sevra AI social intel",
    ctaTitle: "See Sevra in action.",
    ctaBody: "Get a guided tour of the product, mapped to your team's playbooks and industry.",
    requestDemo: "Request a demo",
  },
  es: {
    eyebrow: "Nuestro producto",
    title: "Una plataforma. Cada fase de la crisis.",
    intro:
      "Sevra reúne monitorización, toma de decisiones, redacción, aprobaciones y distribución — para que tu equipo actúe como uno solo cuando más importa.",
    dashboardAlt: "Panel de crisis de Sevra",
    dashboardCaption: "Panel en vivo — escritorio y móvil, la misma fuente de verdad.",
    modulesHeading: "Módulos de la plataforma",
    modules: [
      { title: "Monitor de señales", body: "Vigila redes sociales, noticias y fuentes RSS a todas horas, y recoge las menciones de las herramientas de escucha que ya usas.", bullets: ["X, Facebook, noticias y RSS", "Fuentes y temas vigilados", "Alertas de picos"] },
      { title: "Niveles de crisis (L0–L4)", body: "Cada mención e incidente recibe un nivel calculado a partir de la evidencia, y una línea que explica por qué está ahí.", bullets: ["Calculado, nunca a mano", "El porqué en una línea", "Bajada de nivel cuando se calma"] },
      { title: "Asistente Sevra IA", body: "Redacta comunicados, preguntas frecuentes y publicaciones en el idioma de la crisis, con traducción para tu equipo, y revisa cada uno antes de pasar a aprobación.", bullets: ["Borradores multilingües", "Revisión por IA antes de aprobar", "Seguimientos a partir de lo que cambió"] },
      { title: "Aprobaciones y flujos", body: "Una cadena de aprobación que define cada espacio de trabajo, con cada paso por correo — y la decisión a un toque en el móvil.", bullets: ["Tu propia cadena de aprobación", "Aprobaciones desde el móvil", "Reglas automáticas en cada incidente"] },
      { title: "Distribución", body: "Envía los mensajes aprobados por correo y publícalos en las cuentas sociales conectadas; luego mira qué logró cada comunicado.", bullets: ["Correo y publicación en redes", "Listas de distribución", "Resultados de cada comunicado"] },
      { title: "Panel en vivo", body: "Un centro de mando en tiempo real: incidentes activos, niveles de crisis, responsables y los incidentes que alguien aún tiene que asumir.", bullets: ["Cola de prioridades", "Responsable y acuse de recibo", "Alertas al móvil"] },
      { title: "Memoria institucional", body: "Las revisiones posteriores se redactan solas, y cada incidente nuevo muestra los anteriores parecidos con las lecciones que dejaron.", bullets: ["Revisiones posteriores automáticas", "Incidentes pasados similares", "Lecciones a mano"] },
      { title: "Informes y auditoría", body: "Tendencias de sentimiento, presión y riesgo, resúmenes programados por correo y un registro de auditoría que nadie puede reescribir en silencio.", bullets: ["Análisis de tendencias", "Exportación CSV y PDF", "Registro de auditoría inalterable"] },
    ],
    aiEyebrow: "Sevra IA",
    aiTitle: "Señales sociales, clasificadas al instante.",
    aiBody: "SEVRA monitoriza las redes sociales 24/7, analiza la gravedad y crea incidentes automáticamente — para que nada se escape.",
    aiAlt: "Inteligencia social de Sevra IA",
    ctaTitle: "Mira Sevra en acción.",
    ctaBody: "Haz un recorrido guiado por el producto, adaptado a los protocolos y al sector de tu equipo.",
    requestDemo: "Solicita una demo",
  },
});

export const aboutMessages = defineMessages({
  en: {
    eyebrow: "About Us",
    title: "Built by people who've lived the crisis.",
    introBefore: "Sevra was built by",
    introAfter:
      "to give crisis teams the clarity, speed and confidence they need when the world is watching. We bring decades of experience across communications, technology, law and growth.",
    teamHeading: "Leadership team",
    team: [
      { role: "Chief Executive Officer", bio: "Drives Sevra's vision and strategy, partnering with crisis leaders across industries." },
      { role: "Chief Marketing Officer", bio: "Leads brand, growth and go-to-market — connecting Sevra with the teams who need it most." },
      { role: "Chief Technology Officer", bio: "Heads engineering, architecture and AI — building the platform that powers every response." },
    ],
    valuesHeading: "Our values",
    values: [
      { title: "Clarity", body: "We turn noise into structured, actionable intelligence." },
      { title: "Speed", body: "Every minute matters — our tools collapse hours into moments." },
      { title: "Trust", body: "Auditability, privacy and security are non-negotiable." },
    ],
    ctaTitle: "Let's talk.",
    ctaBody: "Whether you're evaluating crisis tools or rethinking your playbooks — we'd love to hear from you.",
    getInTouch: "Get in touch",
  },
  es: {
    eyebrow: "Quiénes somos",
    title: "Creado por personas que han vivido la crisis.",
    introBefore: "Sevra fue creado por",
    introAfter:
      "para dar a los equipos de crisis la claridad, la rapidez y la confianza que necesitan cuando el mundo está mirando. Aportamos décadas de experiencia en comunicación, tecnología, derecho y crecimiento.",
    teamHeading: "Equipo directivo",
    team: [
      { role: "Director general (CEO)", bio: "Impulsa la visión y la estrategia de Sevra, junto a responsables de crisis de todos los sectores." },
      { role: "Director de marketing (CMO)", bio: "Dirige la marca, el crecimiento y la salida al mercado — conectando Sevra con los equipos que más lo necesitan." },
      { role: "Director de tecnología (CTO)", bio: "Dirige la ingeniería, la arquitectura y la IA — construyendo la plataforma que impulsa cada respuesta." },
    ],
    valuesHeading: "Nuestros valores",
    values: [
      { title: "Claridad", body: "Convertimos el ruido en información estructurada y útil." },
      { title: "Rapidez", body: "Cada minuto cuenta — nuestras herramientas convierten horas en momentos." },
      { title: "Confianza", body: "La trazabilidad, la privacidad y la seguridad no son negociables." },
    ],
    ctaTitle: "Hablemos.",
    ctaBody: "Tanto si estás evaluando herramientas de crisis como si quieres replantear tus protocolos — nos encantará escucharte.",
    getInTouch: "Contáctanos",
  },
});
