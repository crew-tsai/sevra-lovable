import { defineMessages } from "@/i18n";

export const productMessages = defineMessages({
  en: {
    eyebrow: "Our Product",
    title: "One platform. Every phase of the crisis.",
    intro:
      "Sevra brings together monitoring, decisioning, drafting, two-step approvals and distribution across email, social and WhatsApp — so your team moves as one when it matters most.",
    dashboardAlt: "Sevra crisis dashboard",
    dashboardCaption: "Live Dashboard — desktop & mobile, same source of truth.",
    modulesHeading: "Platform modules",
    modules: [
      { title: "Signal Monitor", body: "Watches social networks, news and RSS feeds around the clock, and takes in mentions from the listening tools you already use.", bullets: ["X, Facebook, news & RSS", "Watched sources & topics", "Surge alerts"] },
      { title: "Crisis Levels (L0–L4)", body: "Every mention is sorted into Noise or Crisis level, and every crisis-level mention is tied to an incident with a level from L0 to L4 and a one-line reason why.", bullets: ["Noise vs. crisis level", "Mentions linked to incidents", "Step-down when it goes quiet"] },
      { title: "Sevra AI & Agent Stripes", body: "Drafts statements, FAQs and posts in the language of the crisis, and suggests five strategic recommendations for every incident. Agent Stripes answers your team's questions using only the data in your workspace.", bullets: ["Multilingual drafts", "Strategic recommendations per incident", "Agent Stripes, grounded in your data"] },
      { title: "Approvals & Workflow", body: "Your team edits and approves each draft, then an admin gives the final approval or leaves comments. Admins build custom workflows: classification, criteria, actions and incident status.", bullets: ["Two-step approval with admin comments", "Custom workflow builder", "Versioned, time-stamped assets"] },
      { title: "Distribution", body: "Once approved, choose the channel: email, connected social accounts or WhatsApp. Email lists and a responsibility matrix recommend who should receive each message.", bullets: ["Email, social & WhatsApp", "Recommended email lists", "Responsibility matrix (RACI)"] },
      { title: "Live Dashboard", body: "A real-time command center: an overview of social mentions and an incidents log you can filter by risk and status, with a status bar on every incident from active to resolved.", bullets: ["Incidents log by risk & status", "Social mentions overview", "Status bar on every incident"] },
      { title: "Institutional Memory", body: "After-action reviews write themselves, and every new incident shows similar past ones with the lessons they left.", bullets: ["Automatic after-action reviews", "Similar past incidents", "Lessons on hand"] },
      { title: "Reports & Audit", body: "Sentiment, pressure and risk trends, scheduled email briefings, and an audit log nobody can quietly rewrite.", bullets: ["Trend analytics", "CSV & PDF export", "Tamper-evident audit log"] },
    ],
    aiEyebrow: "Sevra AI",
    aiTitle: "Social signals, instantly classified.",
    aiBody: "SEVRA monitors social channels 24/7, separates noise from crisis-level signals and links every crisis-level mention to an incident — so nothing slips through.",
    aiAlt: "Sevra AI social intel",
    ctaTitle: "See Sevra in action.",
    ctaBody: "Get a guided tour of the product, mapped to your team's playbooks and industry.",
    requestDemo: "Request a demo",
  },
  es: {
    eyebrow: "Nuestro producto",
    title: "Una plataforma. Cada fase de la crisis.",
    intro:
      "Sevra reúne monitorización, toma de decisiones, redacción, aprobaciones en dos pasos y distribución por correo, redes y WhatsApp — para que tu equipo actúe como uno solo cuando más importa.",
    dashboardAlt: "Panel de crisis de Sevra",
    dashboardCaption: "Panel en vivo — escritorio y móvil, la misma fuente de verdad.",
    modulesHeading: "Módulos de la plataforma",
    modules: [
      { title: "Monitor de señales", body: "Vigila redes sociales, noticias y fuentes RSS a todas horas, y recoge las menciones de las herramientas de escucha que ya usas.", bullets: ["X, Facebook, noticias y RSS", "Fuentes y temas vigilados", "Alertas de picos"] },
      { title: "Niveles de crisis (L0–L4)", body: "Cada mención se clasifica como Ruido o Nivel de crisis, y cada mención de crisis queda vinculada a un incidente con un nivel de L0 a L4 y una línea que explica por qué.", bullets: ["Ruido frente a nivel de crisis", "Menciones vinculadas a incidentes", "Bajada de nivel cuando se calma"] },
      { title: "Sevra IA y Agent Stripes", body: "Redacta comunicados, preguntas frecuentes y publicaciones en el idioma de la crisis, y propone cinco recomendaciones estratégicas para cada incidente. Agent Stripes responde a tu equipo usando solo los datos de tu espacio de trabajo.", bullets: ["Borradores multilingües", "Recomendaciones estratégicas por incidente", "Agent Stripes, basado en tus datos"] },
      { title: "Aprobaciones y flujos", body: "Tu equipo edita y aprueba cada borrador; después un administrador da la aprobación final o deja comentarios. Los administradores crean flujos a medida: clasificación, criterios, acciones y estado del incidente.", bullets: ["Aprobación en dos pasos con comentarios", "Creador de flujos a medida", "Versiones con fecha y hora"] },
      { title: "Distribución", body: "Tras la aprobación, elige el canal: correo, cuentas sociales conectadas o WhatsApp. Las listas de correo y una matriz de responsabilidades recomiendan quién debe recibir cada mensaje.", bullets: ["Correo, redes y WhatsApp", "Listas de correo recomendadas", "Matriz de responsabilidades (RACI)"] },
      { title: "Panel en vivo", body: "Un centro de mando en tiempo real: un resumen de menciones sociales y un registro de incidentes filtrable por riesgo y estado, con una barra de estado en cada incidente, de activo a resuelto.", bullets: ["Registro de incidentes por riesgo y estado", "Resumen de menciones sociales", "Barra de estado en cada incidente"] },
      { title: "Memoria institucional", body: "Las revisiones posteriores se redactan solas, y cada incidente nuevo muestra los anteriores parecidos con las lecciones que dejaron.", bullets: ["Revisiones posteriores automáticas", "Incidentes pasados similares", "Lecciones a mano"] },
      { title: "Informes y auditoría", body: "Tendencias de sentimiento, presión y riesgo, resúmenes programados por correo y un registro de auditoría que nadie puede reescribir en silencio.", bullets: ["Análisis de tendencias", "Exportación CSV y PDF", "Registro de auditoría inalterable"] },
    ],
    aiEyebrow: "Sevra IA",
    aiTitle: "Señales sociales, clasificadas al instante.",
    aiBody: "SEVRA monitoriza las redes sociales 24/7, separa el ruido de las señales de crisis y vincula cada mención de crisis a un incidente — para que nada se escape.",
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
