import { unsplash } from "./images";

export const site = {
  name: "Aura Dental",
  tagline: "Tu sonrisa merece la mejor atención.",
  description:
    "Tecnología de última generación, profesionales especializados y una atención pensada para que sonrías con confianza.",
  phoneDisplay: "+54 11 4823-5566",
  phoneHref: "tel:+541148235566",
  whatsappDisplay: "+54 9 11 2345-6789",
  whatsappHref: "https://wa.me/5491123456789",
  email: "hola@auradental.com.ar",
  address: "Av. Santa Fe 3450, Piso 4°, CABA, Argentina",
  mapEmbedSrc:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3284.396!2d-58.4173!3d-34.5895!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzTCsDM1JzIyLjIiUyA1OMKwMjUnMDIuMyJX!5e0!3m2!1ses!2sar!4v1700000000000",
  instagram: "https://instagram.com/auradental",
  facebook: "https://facebook.com/auradental",
} as const;

export const navLinks = [
  { label: "Inicio", href: "#inicio" },
  { label: "Nosotros", href: "#nosotros" },
  { label: "Tratamientos", href: "#tratamientos" },
  { label: "Equipo", href: "#equipo" },
  { label: "Resultados", href: "#resultados" },
  { label: "Testimonios", href: "#testimonios" },
  { label: "Contacto", href: "#contacto" },
];

export const treatments = [
  {
    icon: "Sparkles",
    name: "Limpieza dental",
    description:
      "Higiene profesional que elimina placa y sarro, previniendo caries y enfermedades de las encías.",
  },
  {
    icon: "Sun",
    name: "Blanqueamiento",
    description:
      "Recuperá el brillo natural de tu sonrisa con técnicas seguras y resultados visibles desde la primera sesión.",
  },
  {
    icon: "AlignCenter",
    name: "Ortodoncia",
    description:
      "Brackets estéticos y alineadores invisibles para corregir la posición dentaria a cualquier edad.",
  },
  {
    icon: "Anchor",
    name: "Implantes",
    description:
      "Reemplazo permanente de piezas perdidas con materiales de alta gama y planificación 3D.",
  },
  {
    icon: "Gem",
    name: "Carillas",
    description:
      "Láminas ultrafinas de porcelana que transforman forma, color y alineación en pocas visitas.",
  },
  {
    icon: "Activity",
    name: "Endodoncia",
    description:
      "Tratamiento de conducto indoloro con tecnología rotatoria de precisión para salvar tu pieza dental.",
  },
  {
    icon: "Baby",
    name: "Odontología infantil",
    description:
      "Atención especializada y amigable para que los más chicos cuiden su sonrisa desde temprano.",
  },
  {
    icon: "Siren",
    name: "Urgencias odontológicas",
    description:
      "Atención prioritaria ante dolor, traumatismos o roturas, con turnos el mismo día.",
  },
];

export const team = [
  {
    name: "Dra. Valentina Ríos",
    role: "Directora Clínica · Estética Dental",
    bio: "Especialista en diseño de sonrisa con más de 12 años de experiencia combinando precisión clínica y sensibilidad estética.",
    image: unsplash("1594824476967-48c8b964273f", 900),
  },
  {
    name: "Dr. Martín Sosa",
    role: "Implantología Oral",
    bio: "Referente en rehabilitación con implantes de carga inmediata y planificación digital de última generación.",
    image: unsplash("1667133295308-9ef24f71952e", 900),
  },
  {
    name: "Dra. Camila Ferreyra",
    role: "Ortodoncia",
    bio: "Formada en alineadores invisibles y ortodoncia estética, acompaña cada tratamiento con seguimiento personalizado.",
    image: unsplash("1673865641073-4479f93a7776", 900),
  },
  {
    name: "Dr. Federico Lanza",
    role: "Odontopediatría",
    bio: "Dedicado a que los pacientes más pequeños vivan la consulta odontológica como una experiencia positiva y sin miedo.",
    image: unsplash("1622253692010-333f2da6031d", 900),
  },
];

export const beforeAfter = [
  {
    title: "Diseño de sonrisa integral",
    before: unsplash("1677026010083-78ec7f1b84ed", 900),
    after: unsplash("1489278353717-f64c6ee8a4d2", 900),
  },
  {
    title: "Blanqueamiento profesional",
    before: unsplash("1663182234283-28941e7612da", 900),
    after: unsplash("1654373535457-383a0a4d00f9", 900),
  },
  {
    title: "Ortodoncia estética",
    before: unsplash("1548382131-e0ebb1f0cdea", 900),
    after: unsplash("1617812191081-2a24e3f30e45", 900),
  },
];

export const testimonials = [
  {
    name: "Lucía Fernández",
    treatment: "Blanqueamiento + Carillas",
    quote:
      "Nunca me sentí tan cómoda en un consultorio. El equipo me explicó cada paso y el resultado superó lo que imaginaba.",
    avatar: unsplash("1580489944761-15a19d654956", 300),
  },
  {
    name: "Diego Alvarado",
    treatment: "Implante dental",
    quote:
      "Tenía mucho miedo por experiencias anteriores. En Aura Dental todo fue distinto: profesionalismo y muchísima paciencia.",
    avatar: unsplash("1639747279286-c07eecb47a0b", 300),
  },
  {
    name: "Marina Gómez",
    treatment: "Ortodoncia invisible",
    quote:
      "Catorce meses de tratamiento que valieron cada peso. El seguimiento fue constante y los resultados, notables.",
    avatar: unsplash("1525186402429-b4ff38bedec6", 300),
  },
  {
    name: "Rodrigo Paz",
    treatment: "Urgencia odontológica",
    quote:
      "Tuve un dolor terrible un domingo y me atendieron el mismo día. Rapidez y calidad al mismo tiempo, algo difícil de encontrar.",
    avatar: unsplash("1500648767791-00dcc994a43e", 300),
  },
];

export const faqs = [
  {
    question: "¿Aceptan obras sociales?",
    answer:
      "Trabajamos con las principales obras sociales y prepagas del país. Escribinos con tu cobertura y te confirmamos la cobertura exacta antes de tu turno.",
  },
  {
    question: "¿Cómo reservo un turno?",
    answer:
      "Podés reservar por WhatsApp, completando el formulario de contacto o llamando directamente a la clínica. Te confirmamos disponibilidad en el día.",
  },
  {
    question: "¿Atienden urgencias?",
    answer:
      "Sí, contamos con atención prioritaria para urgencias odontológicas, incluyendo fines de semana con disponibilidad limitada.",
  },
  {
    question: "¿Cuánto dura un tratamiento?",
    answer:
      "Depende del tipo de tratamiento: una limpieza puede resolverse en una sesión, mientras que una ortodoncia puede extenderse entre 8 y 18 meses. Te damos un cronograma estimado en la primera consulta.",
  },
  {
    question: "¿Qué formas de pago aceptan?",
    answer:
      "Aceptamos efectivo, todas las tarjetas de débito y crédito, transferencia bancaria y planes de financiación propios en cuotas.",
  },
];

export const hours = [
  { day: "Lunes a Viernes", time: "09:00 – 20:00" },
  { day: "Sábados", time: "09:00 – 14:00" },
  { day: "Domingos", time: "Cerrado (urgencias con turno previo)" },
];
