import type { ImageMetadata } from 'astro';
import clinicaModeloImg from '../assets/media/clinica-modelo.webp';
import vivirPlenamenteImg from '../assets/media/vivirplenamente.webp';
import casamientoImg from '../assets/media/casamiento-pyd.webp';
import informatorioImg from '../assets/media/informatorio.webp';
import juampiPhoto from '../assets/media/juampi-presentacion.webp';
import manuPhoto from '../assets/media/manu-presentacion.webp';

export interface NavItem {
  label: string;
  href: string;
}

export interface ServicePillar {
  number: string;
  title: string;
  description: string;
  deliverables: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  summary: string;
  outcome: string;
  description: string;
  url: string;
  tags: string[];
  image?: ImageMetadata;
  imageAlt?: string;
  imagePosition?: string;
  featured?: boolean;
  badge?: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  photo: ImageMetadata;
  socials: {
    linkedin: string;
    github: string;
  };
}

export interface FaqItem {
  number: string;
  question: string;
  answer: string;
}

export const SITE = {
  name: 'Chacú.io',
  shortName: 'CHACU',
  title: 'Chacú.io — Sistemas Web, SaaS & Producto Digital | Resistencia, Chaco',
  description:
    'Estudio de producto y desarrollo de software en Resistencia, Chaco, Argentina. Diseñamos y programamos sistemas a medida, plataformas SaaS y webs que convierten, con trato directo con sus desarrolladores.',
  lang: 'es-AR',
  location: 'Resistencia, Chaco, Argentina',
  eyebrow: 'RESISTENCIA, CHACO · ESTUDIO DE PRODUCTO Y SOFTWARE',
  // Partes ensambladas en cliente para evitar exponer teléfono/email en el HTML estático
  contactParts: {
    waPrefix: ['https://', 'wa', '.me/'] as const,
    waPhone: ['549', '362', '401', '4034'] as const,
    waMessage: 'Hola Chacú, quiero consultarles por un proyecto.',
    emailLocal: ['chaco', 'chacu', '.io'] as const,
    emailDomain: ['gmail', 'com'] as const,
    mailScheme: ['mai', 'lto:'] as const,
  },
  socials: {
    linkedin: 'https://www.linkedin.com/in/chacu-io',
    instagram: 'https://www.instagram.com/chacu.io',
  },
  emailJs: {
    envVars: {
      serviceId: 'PUBLIC_EMAIL_SERVICE_ID',
      templateId: 'PUBLIC_EMAIL_TEMPLATE_ID',
      publicKey: 'PUBLIC_EMAIL_PUBLIC_KEY',
    },
    fields: {
      name: 'user_name',
      email: 'user_email',
      message: 'message',
      honeypot: 'bot_field',
    },
    cooldownMs: 60 * 60 * 1000,
    rateLimitStorageKey: 'lastEmailSent',
    draftStorageKey: 'chacu_contact_draft',
  },
  brandAssets: {
    mark: '/brand/chacu-mark.svg',
    wordmark: '/brand/chacu-wordmark.svg',
  },
} as const;

export const NAV_ITEMS: NavItem[] = [
  { label: 'Servicios', href: '#servicios' },
  { label: 'Proyectos', href: '#proyectos' },
  { label: 'Proceso', href: '#proceso' },
  { label: 'Nosotros', href: '#nosotros' },
  { label: 'Contacto', href: '#contacto' },
];

export const FOOTER_NAV_ITEMS: NavItem[] = [
  { label: 'Servicios', href: '#servicios' },
  { label: 'Proyectos', href: '#proyectos' },
  { label: 'Proceso', href: '#proceso' },
  { label: 'Nosotros', href: '#nosotros' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contacto', href: '#contacto' },
];

export const ABOUT_FACTS = [
  'RESISTENCIA, CHACO · AR',
  'TRATO DIRECTO CON QUIENES PROGRAMAN',
  'SISTEMAS A MEDIDA & SAAS',
] as const;

export const PROJECT_TYPES = [
  'Sistema a medida',
  'Web / E-commerce',
  'Automatización',
  'Diseño UI/UX',
  'Otro',
] as const;

export const FAQ_ITEMS: FaqItem[] = [
  {
    number: '01',
    question: '¿Cómo arrancamos un proyecto?',
    answer:
      'Coordinamos una reunión corta sin compromiso para entender cómo operás hoy y qué problema querés resolver; te presentamos una propuesta clara con alcance y etapas, y recién cuando estás de acuerdo avanzamos.',
  },
  {
    number: '02',
    question: '¿Trabajan solo con empresas de Chaco o también a distancia?',
    answer:
      'Estamos en Resistencia, Chaco, pero trabajamos con clientes de todo el país de forma 100% remota, con reuniones breves, avances visibles y seguimiento continuo.',
  },
  {
    number: '03',
    question: '¿Hacen sistemas a medida desde cero o usan plantillas?',
    answer:
      'Desarrollamos a medida según tu operación real: desde landings rápidas pensadas para convertir hasta sistemas web con usuarios, roles, gestión de socios, stock, turnos o integraciones.',
  },
  {
    number: '04',
    question: '¿Qué pasa después de entregar el sistema?',
    answer:
      'Lo dejamos desplegado en producción, te capacitamos junto a tu equipo para usarlo y seguimos disponibles para soporte, mantenimiento y nuevas funcionalidades.',
  },
  {
    number: '05',
    question: '¿Cómo presupuestan y cuánto suele llevar un proyecto?',
    answer:
      'Cada presupuesto se arma a medida según el alcance real que ordenamos en la primera charla sin costo. Te pasamos un valor cerrado por etapas y un cronograma realista antes de arrancar, sin sorpresas ni letra chica.',
  },
  {
    number: '06',
    question: '¿Ya tengo que tener todo definido antes de escribirles?',
    answer:
      'No hace falta; con contarnos el problema que querés resolver hoy alcanza para ordenar el alcance y definir prioridades juntos en la primera charla.',
  },
];

export const HERO_ROTATING_PHRASES = [
  'sistemas a medida.',
  'plataformas SaaS.',
  'webs que convierten.',
] as const;

export const SERVICES: ServicePillar[] = [
  {
    number: '01',
    title: 'Sistemas web & SaaS',
    description:
      'Diseñamos y programamos plataformas de gestión operativa —turnos, socios, stock y paneles multiusuario— pensadas para reemplazar planillas y escalar tu negocio.',
    deliverables: ['Paneles operativos', 'Roles y permisos', 'Base de datos a medida'],
  },
  {
    number: '02',
    title: 'Sitios web & E-commerce',
    description:
      'Landings de conversión rápida, portales a medida y tiendas online pensadas primero para vender y recibir consultas desde el celular.',
    deliverables: ['Landing de conversión', 'Tienda online', 'SEO técnico y velocidad'],
  },
  {
    number: '03',
    title: 'Automatización e integraciones',
    description:
      'Conectamos formularios, pagos, planillas, APIs y notificaciones para eliminar tareas repetitivas y ahorrar horas operativas cada semana.',
    deliverables: ['Integración de pagos y APIs', 'Sincronización de planillas', 'Flujos automáticos'],
  },
  {
    number: '04',
    title: 'Diseño UI/UX de producto',
    description:
      'Armamos la arquitectura de interfaces claras, prototipos navegables en Figma y rediseños de sistemas existentes para que tu equipo trabaje sin fricción.',
    deliverables: ['Prototipo en Figma', 'Sistema de diseño', 'Rediseño de sistemas'],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'chacugym',
    title: 'ChacuGym',
    category: 'Producto SaaS Propio',
    badge: 'PRODUCTO PROPIO / EN PRODUCCIÓN',
    summary: 'Gestión integral de gimnasios: socios, cuotas, vencimientos y cobros sin planillas.',
    outcome: 'Control diario de socios, vencimientos y caja sin depender de planillas.',
    description:
      'Plataforma SaaS propia en producción para que gimnasios y centros de entrenamiento organicen socios, planes, vencimientos y cobros diarios desde un solo panel, sin planillas ni desorden.',
    url: 'https://www.chacugym.com/',
    tags: ['NestJS', 'Next.js', 'PostgreSQL'],
    featured: true,
  },
  {
    id: 'clinica-modelo',
    title: 'Clínica Modelo Veterinaria',
    category: 'Sistema Web & Landing',
    summary: 'Gestión veterinaria de pacientes, historias clínicas y stock.',
    outcome: 'Historias clínicas, pacientes y control de stock centralizados en un solo sistema.',
    description:
      'Landing page y sistema de gestión veterinaria orientado a la administración de pacientes, historias clínicas y control de stock.',
    url: 'https://clinicamodeloveterinaria.netlify.app/',
    tags: ['React', 'Spring Boot', 'PostgreSQL', 'Nginx'],
    image: clinicaModeloImg,
    imageAlt: 'Interfaz web de Clínica Modelo Veterinaria desarrollada por Chacú.io',
    imagePosition: 'object-top',
  },
  {
    id: 'vivir-plenamente',
    title: 'Vivir Plenamente',
    category: 'Portal Web & Rediseño',
    summary: 'Rediseño de plataforma digital y portal periodístico con foco en accesibilidad y velocidad.',
    outcome: 'Navegación clara, lectura accesible y carga veloz para lectores y familias.',
    description:
      'Rediseño completo de la plataforma digital y portal periodístico orientado a personas mayores, familias y profesionales, con foco en accesibilidad, velocidad y navegación clara.',
    url: 'https://www.vivirplenamente.com.ar/',
    tags: ['Astro', 'React', 'Accesibilidad'],
    image: vivirPlenamenteImg,
    imageAlt: 'Interfaz web rediseñada de Vivir Plenamente desarrollada por Chacú.io',
    imagePosition: 'object-top',
  },
  {
    id: 'casamiento-pyd',
    title: 'Invitación & Gestión de Invitados — Pao & Dani',
    category: 'Landing Interactiva',
    summary: 'Invitación digital y confirmación conectada en tiempo real.',
    outcome: 'Confirmación de asistencia sincronizada en tiempo real sin planillas manuales.',
    description:
      'Invitación digital interactiva con confirmación de asistencia conectada en tiempo real para organizar invitados sin planillas manuales.',
    url: 'https://paoydani.netlify.app/',
    tags: ['React', 'Google Sheets API'],
    image: casamientoImg,
    imageAlt: 'Landing interactiva de invitación y gestión de invitados desarrollada por Chacú.io',
    imagePosition: 'object-center',
  },
  {
    id: 'pulso-digital',
    title: 'Pulso Digital — Portal de Robótica',
    category: 'Aplicación Web',
    summary: 'Portal editorial y gestor de contenidos orientado a robótica.',
    outcome: 'Publicación autónoma de artículos y administración editorial desde panel propio.',
    description:
      'Portal de noticias web orientado a la robótica con panel de administración de contenidos e interfaz interactiva.',
    url: 'https://pulsodigital.pythonanywhere.com/',
    tags: ['Django', 'Python'],
    image: informatorioImg,
    imageAlt: 'Portal de noticias sobre robótica Pulso Digital desarrollado por Chacú.io',
    imagePosition: 'object-left-top',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Reunión',
    description:
      'Charla corta sin compromiso donde nos contás cómo operás hoy y detectamos exactamente qué resolver.',
  },
  {
    number: '02',
    title: 'Propuesta',
    description:
      'Definimos alcance cerrado, tiempos reales y presupuesto sin letra chica.',
  },
  {
    number: '03',
    title: 'Desarrollo',
    description:
      'Construimos en entregas iterativas donde vas viendo el sistema funcionar semana a semana.',
  },
  {
    number: '04',
    title: 'Entrega',
    description:
      'Lo dejamos corriendo en producción, te capacitamos y acompañamos con soporte continuo.',
  },
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'juan-pablo-bolanio',
    name: 'Juan Pablo Bolanio',
    role: 'Co-fundador & Desarrollador Full Stack',
    bio: 'Especializado en backend y arquitectura web (Java, Spring Boot, Node.js y React), enfocado en sistemas sólidos, rápidos y fáciles de mantener.',
    photo: juampiPhoto,
    socials: {
      linkedin: 'https://www.linkedin.com/in/bolaniojuanpablo',
      github: 'https://www.github.com/juampibolanio',
    },
  },
  {
    id: 'manuel-visnuk',
    name: 'Manuel Visñuk',
    role: 'Co-fundador & Desarrollador Full Stack',
    bio: 'Abarca desde el diseño de producto en Figma hasta el desarrollo full-stack en React, Node.js y Spring Boot, priorizando claridad de uso y calidad técnica.',
    photo: manuPhoto,
    socials: {
      linkedin: 'https://www.linkedin.com/in/manuelvisnuk',
      github: 'https://www.github.com/Manuel0803',
    },
  },
];
