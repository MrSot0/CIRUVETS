// Datos centrales del negocio. Edita aquí teléfono, dirección y horarios:
// se usan en el sitio, en el SEO local (JSON-LD), en llms.txt y en el chatbot.

export const SITE = {
  name: "CIRUVETS",
  legalName: "CIRUVETS — Cirugía Veterinaria Especializada",
  tagline: "Cirugía veterinaria especializada en Maracaibo",
  description:
    "Centro de cirugía veterinaria especializada en Maracaibo y San Francisco, Zulia: traumatología, cirugía reconstructiva, esterilización, litiasis urinaria, medicina interna, vacunación y exportación de mascotas.",
  url: (import.meta.env.PUBLIC_SITE_URL as string | undefined) || "https://ciruvets.com",
  // TODO: reemplazar con los datos reales
  phone: "+58 414-000-0000",
  whatsapp: "584140000000",
  email: "contacto@ciruvets.com",
  address: {
    street: "Dirección por confirmar",
    city: "Maracaibo",
    region: "Zulia",
    postalCode: "4001",
    country: "VE",
  },
  geo: { lat: 10.6427, lng: -71.6125 },
  hours: [
    { days: "Lunes a viernes", time: "8:00 a. m. – 6:00 p. m.", schema: "Mo-Fr 08:00-18:00" },
    { days: "Sábados", time: "8:00 a. m. – 1:00 p. m.", schema: "Sa 08:00-13:00" },
  ],
  emergencies: "Urgencias quirúrgicas con cita previa por WhatsApp",
  areaServed: ["Maracaibo", "San Francisco", "Zulia"],
  social: {
    instagram: "https://instagram.com/ciruvets",
  },
};

export type Service = {
  slug: string;
  name: string;
  short: string;
  icon: string; // nombre del icono en Icon.astro
  intro: string;
  includes: string[];
  forWho: string[];
  faqs: { q: string; a: string }[];
  keywords: string[];
};

export const SERVICES: Service[] = [
  {
    slug: "cirugia-especializada",
    name: "Cirugía especializada",
    short: "Cirugía ortopédica, de tejidos blandos y reconstructiva con anestesia monitorizada.",
    icon: "scalpel",
    intro:
      "Procedimientos quirúrgicos de alta complejidad: traumatología, reconstrucción de tejidos, cirugía oncológica y abdominal. Cada paciente pasa por evaluación prequirúrgica, anestesia inhalatoria monitorizada y control posoperatorio.",
    includes: [
      "Evaluación prequirúrgica y exámenes de laboratorio",
      "Anestesia inhalatoria con monitoreo continuo",
      "Cirugía reconstructiva y plástica de heridas y defectos",
      "Cirugía de tejidos blandos (abdominal, oncológica)",
      "Control posoperatorio y retiro de puntos",
    ],
    forWho: ["Fracturas y lesiones complejas", "Tumores y masas", "Heridas extensas o defectos de piel", "Casos referidos por otros veterinarios"],
    faqs: [
      { q: "¿Mi mascota necesita exámenes antes de la cirugía?", a: "Sí. Pedimos hematología y química sanguínea y, según el caso, radiografías o ecografía. Esto reduce el riesgo anestésico." },
      { q: "¿Reciben casos referidos?", a: "Sí, trabajamos con veterinarios de Maracaibo y el Zulia que nos refieren pacientes quirúrgicos." },
    ],
    keywords: ["cirugía veterinaria Maracaibo", "cirujano veterinario Zulia", "cirugía reconstructiva perros"],
  },
  {
    slug: "traumatologia",
    name: "Traumatología",
    short: "Fracturas, luxaciones, ligamento cruzado y cirugía ortopédica en perros y gatos.",
    icon: "bone",
    intro:
      "Diagnóstico y tratamiento quirúrgico de lesiones del sistema músculo-esquelético: fracturas, luxaciones de cadera y rótula, ruptura de ligamento cruzado y displasias.",
    includes: [
      "Evaluación ortopédica y lectura de radiografías",
      "Osteosíntesis con placas, clavos y tornillos",
      "Reparación de ligamento cruzado",
      "Luxación de rótula y de cadera",
      "Plan de rehabilitación posoperatoria",
    ],
    forWho: ["Mascotas atropelladas o con caídas", "Cojera persistente", "Perros de razas con predisposición a displasia o luxación de rótula"],
    faqs: [
      { q: "¿Cuánto tarda en recuperarse una fractura?", a: "Depende del hueso y la edad del paciente; en general entre 6 y 12 semanas con reposo y controles radiográficos." },
      { q: "¿Mi perro cojea, es grave?", a: "Una cojera que dura más de 2 o 3 días o aparece tras un golpe debe evaluarse. Agenda una consulta para revisarla." },
    ],
    keywords: ["traumatólogo veterinario Maracaibo", "fractura perro Maracaibo", "ligamento cruzado perro Zulia"],
  },
  {
    slug: "esterilizacion",
    name: "Esterilización y castración",
    short: "Ovariohisterectomía y orquiectomía para perros y gatos, con anestesia segura.",
    icon: "shield",
    intro:
      "Esterilización de hembras (ovariohisterectomía) y castración de machos con técnica de mínima invasión, anestesia monitorizada y analgesia para una recuperación rápida.",
    includes: [
      "Valoración preanestésica",
      "Anestesia inhalatoria y analgesia",
      "Técnica de incisión reducida",
      "Collar isabelino e indicaciones de cuidado",
      "Control posoperatorio",
    ],
    forWho: ["Perros y gatos desde los 5–6 meses", "Prevención de tumores mamarios, piometra y problemas de próstata", "Control de la población animal"],
    faqs: [
      { q: "¿Desde qué edad se puede esterilizar?", a: "Por lo general desde los 5 o 6 meses. En razas grandes el veterinario puede recomendar esperar; lo evaluamos en consulta." },
      { q: "¿Debe ir en ayuno?", a: "Sí: 8 a 12 horas sin comida y 2 a 4 horas sin agua antes de la cirugía, salvo otra indicación del veterinario." },
    ],
    keywords: ["esterilización perros Maracaibo", "castración gatos Maracaibo", "esterilizar perra San Francisco Zulia"],
  },
  {
    slug: "litiasis-urinaria",
    name: "Litiasis urinaria y cirugía plástica",
    short: "Extracción de cálculos urinarios (cistotomía, uretrostomía) con reconstrucción.",
    icon: "drop",
    intro:
      "Tratamiento quirúrgico de cálculos en vejiga y uretra (urolitiasis): cistotomía, uretrostomía y técnicas de cirugía plástica para reconstruir la vía urinaria y prevenir obstrucciones.",
    includes: [
      "Diagnóstico por ecografía y radiografía",
      "Cistotomía para extraer cálculos de vejiga",
      "Uretrostomía en obstrucciones recurrentes",
      "Reconstrucción con técnicas de cirugía plástica",
      "Análisis del cálculo y plan de dieta preventiva",
    ],
    forWho: ["Mascotas que orinan con sangre o con esfuerzo", "Gatos machos con obstrucción urinaria", "Cálculos recurrentes"],
    faqs: [
      { q: "Mi gato hace esfuerzo y no orina, ¿es urgente?", a: "Sí. Una obstrucción urinaria puede ser mortal en horas. Escríbenos por WhatsApp de inmediato o acude a una emergencia." },
      { q: "¿Los cálculos pueden volver?", a: "Pueden reaparecer. Por eso analizamos el cálculo y te indicamos dieta y controles para prevenirlos." },
    ],
    keywords: ["cálculos urinarios perro Maracaibo", "obstrucción urinaria gato Maracaibo", "cistotomía veterinaria Zulia"],
  },
  {
    slug: "consultas",
    name: "Consultas y medicina interna",
    short: "Consulta general y con médicos internistas para diagnóstico y seguimiento.",
    icon: "stethoscope",
    intro:
      "Consulta general y de medicina interna para diagnosticar enfermedades crónicas, digestivas, renales, endocrinas y dermatológicas, con plan de tratamiento y seguimiento.",
    includes: [
      "Examen clínico completo",
      "Solicitud e interpretación de laboratorio e imágenes",
      "Medicina interna: riñón, hígado, endocrino, digestivo",
      "Valoración prequirúrgica",
      "Seguimiento de casos desde tu panel",
    ],
    forWho: ["Chequeos anuales", "Mascotas con síntomas persistentes", "Pacientes geriátricos o con enfermedades crónicas"],
    faqs: [
      { q: "¿Qué debo llevar a la consulta?", a: "El carnet de vacunas, exámenes previos y la lista de medicamentos que esté tomando tu mascota." },
    ],
    keywords: ["veterinario Maracaibo", "consulta veterinaria San Francisco Zulia", "internista veterinario Maracaibo"],
  },
  {
    slug: "plan-de-vacunacion",
    name: "Plan de vacunación",
    short: "Esquemas de vacunas y desparasitación para cachorros, adultos y gatos.",
    icon: "syringe",
    intro:
      "Plan de vacunación y desparasitación según la edad y el estilo de vida de tu mascota, con registro digital y recordatorios en tu panel.",
    includes: [
      "Vacunas polivalentes (moquillo, parvovirus, hepatitis, leptospirosis)",
      "Vacuna antirrábica",
      "Vacunas felinas (triple felina, leucemia)",
      "Desparasitación interna y externa",
      "Registro de vacunas en tu panel",
    ],
    forWho: ["Cachorros y gatitos desde las 6–8 semanas", "Refuerzos anuales", "Mascotas que van a viajar"],
    faqs: [
      { q: "¿Cuándo empieza el plan de un cachorro?", a: "Desde las 6 a 8 semanas, con refuerzos cada 3 o 4 semanas hasta los 4 meses, y luego refuerzos anuales." },
    ],
    keywords: ["vacunación perros Maracaibo", "vacuna antirrábica Maracaibo", "vacunas gatos Zulia"],
  },
  {
    slug: "exportacion-de-mascotas",
    name: "Exportación de mascotas",
    short: "Certificados de salud, microchip y trámites para viajar con tu mascota.",
    icon: "plane",
    intro:
      "Te acompañamos en los requisitos sanitarios para viajar o mudarte al exterior con tu mascota: certificado de salud, microchip, vacunas y pruebas según el país de destino.",
    includes: [
      "Revisión de requisitos del país de destino",
      "Implantación de microchip",
      "Vacuna antirrábica y pruebas de anticuerpos cuando aplican",
      "Certificado veterinario de salud",
      "Orientación para el trámite ante el ente oficial",
    ],
    forWho: ["Familias que emigran con su mascota", "Viajes temporales", "Traslados por aerolínea"],
    faqs: [
      { q: "¿Con cuánto tiempo debo empezar el trámite?", a: "Lo ideal es 3 a 4 meses antes, porque algunos países exigen prueba de anticuerpos de rabia con semanas de espera." },
    ],
    keywords: ["exportación de mascotas Maracaibo", "certificado de salud viajar con perro Venezuela", "microchip mascota Maracaibo"],
  },
];

export const serviceBySlug = (slug: string) => SERVICES.find((s) => s.slug === slug);

export const FAQS: { q: string; a: string }[] = [
  { q: "¿Dónde están ubicados?", a: "Atendemos en Maracaibo y recibimos pacientes de San Francisco y todo el Zulia. Escríbenos por WhatsApp para indicarte la ubicación exacta." },
  { q: "¿Cómo agendo una cita?", a: "Crea tu cuenta, registra a tu mascota y elige servicio, fecha y hora desde tu panel. También puedes escribirnos por WhatsApp." },
  { q: "¿Atienden urgencias?", a: "Atendemos urgencias quirúrgicas previa coordinación por WhatsApp. Si tu mascota no respira bien, sangra mucho o no puede orinar, contáctanos de inmediato." },
  { q: "¿Qué cuidados necesita mi mascota después de una cirugía?", a: "Reposo, collar isabelino, la medicación indicada y los controles programados. Puedes enviar dudas a tu veterinario desde el caso abierto en tu panel." },
  { q: "¿Qué formas de pago aceptan?", a: "Divisas en efectivo, transferencias y pago móvil. Consulta los detalles al confirmar tu cita." },
  { q: "¿Puedo hacer seguimiento de mi mascota en línea?", a: "Sí. En tu panel ves tus citas, el historial de vacunas y puedes abrir casos para hablar con el veterinario." },
];

export const ZONES = [
  {
    slug: "maracaibo",
    name: "Maracaibo",
    title: "Veterinaria y cirujano veterinario en Maracaibo",
    text: "Atendemos a perros y gatos de toda Maracaibo: cirugía especializada, traumatología, esterilización, consultas y vacunación, con citas en línea y seguimiento desde tu panel.",
    near: ["Norte de Maracaibo", "5 de Julio", "Bella Vista", "La Lago", "Tierra Negra", "Circunvalación 2"],
  },
  {
    slug: "san-francisco",
    name: "San Francisco",
    title: "Veterinaria para San Francisco, Zulia",
    text: "Si vives en San Francisco (Zulia), agenda en línea y recibe atención quirúrgica y médica especializada a pocos minutos, con coordinación por WhatsApp.",
    near: ["Sierra Maestra", "El Bajo", "Los Cortijos", "San Felipe", "La Coromoto"],
  },
  {
    slug: "zulia",
    name: "Zulia",
    title: "Cirugía veterinaria especializada en el Zulia",
    text: "Recibimos pacientes referidos de todo el estado Zulia —Cabimas, Ciudad Ojeda, La Cañada, Machiques y más— para cirugía, traumatología y exportación de mascotas.",
    near: ["Cabimas", "Ciudad Ojeda", "La Cañada de Urdaneta", "Machiques", "Santa Rita", "Los Puertos de Altagracia"],
  },
];

export const zoneBySlug = (slug: string) => ZONES.find((z) => z.slug === slug);

export const whatsappLink = (text = "Hola CIRUVETS, quisiera información") =>
  `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`;

// Medios del hero. Coloca tus archivos en /public/media/ con estos nombres.
// Si el vídeo no existe o no carga, se muestra un carrusel con las imágenes.
export const HERO_MEDIA = {
  video: { mp4: "/media/hero.mp4", webm: "/media/hero.webm", poster: "/media/hero-poster.jpg" },
  images: [
    { src: "/media/cirugia-1.jpg", alt: "Equipo de CIRUVETS durante una cirugía" },
    { src: "/media/cirugia-2.jpg", alt: "Cirujano veterinario preparando el instrumental" },
    { src: "/media/cirugia-3.jpg", alt: "Paciente canino en recuperación posoperatoria" },
  ],
};

/** Enlace de WhatsApp a un número venezolano (0414-1234567 → 584141234567). */
export const whatsappTo = (phone: string, text: string) => {
  let n = phone.replace(/\D/g, "");
  if (n.startsWith("0")) n = "58" + n.slice(1);
  return `https://wa.me/${n}?text=${encodeURIComponent(text)}`;
};
