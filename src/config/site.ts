import type { ImageMetadata } from 'astro';
import clinicaModeloImg from '../assets/media/clinica-modelo.webp';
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
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  summary: string;
  description: string;
  url: string;
  tags: string[];
  image?: ImageMetadata;
  imageAlt?: string;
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

export const SITE = {
  name: 'Chacú.io',
  shortName: 'CHACU',
  title: 'Chacú.io — Sistemas Web, SaaS & Producto Digital | Resistencia, Chaco',
  description:
    'Estudio de producto y desarrollo de software en Resistencia, Chaco, Argentina. Diseñamos y programamos sistemas a medida, plataformas SaaS y webs que convierten, con trato directo con sus founders.',
  lang: 'es-AR',
  location: 'Resistencia, Chaco, Argentina',
  eyebrow: 'RESISTENCIA, AR / PRODUCT & SOFTWARE STUDIO',
  email: 'chacochacu.io@gmail.com',
  whatsapp: {
    display: '+54 9 362 401-4034',
    number: '5493624014034',
    url: 'https://wa.me/5493624014034?text=Hola%20Chac%C3%BA%2C%20quiero%20consultarles%20por%20un%20proyecto.',
  },
  socials: {
    linkedin: 'https://www.linkedin.com/in/chacu-io',
    instagram: 'https://www.instagram.com/chacu.io',
  },
  /**
   * Configuración rescatada del formulario EmailJS (Ronda 3).
   * Mantiene compatibilidad con variables VITE_* previas y PUBLIC_* de Astro.
   */
  emailJs: {
    envVars: {
      serviceId: ['PUBLIC_EMAIL_SERVICE_ID', 'VITE_EMAIL_SERVICE_ID'] as const,
      templateId: ['PUBLIC_EMAIL_TEMPLATE_ID', 'VITE_EMAIL_TEMPLATE_ID'] as const,
      publicKey: ['PUBLIC_EMAIL_PUBLIC_KEY', 'VITE_EMAIL_PUBLIC_KEY'] as const,
    },
    fields: {
      name: 'user_name',
      email: 'user_email',
      message: 'message',
      honeypot: 'bot_field',
    },
    cooldownMs: 60 * 60 * 1000,
    rateLimitStorageKey: 'lastEmailSent',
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
      'Plataformas de gestión, paneles operativos y productos SaaS pensados para reemplazar planillas y procesos manuales.',
  },
  {
    number: '02',
    title: 'Sitios web & E-commerce',
    description:
      'Sitios rápidos, claros y optimizados para posicionar tu negocio y convertir visitas en consultas reales.',
  },
  {
    number: '03',
    title: 'Automatización e integraciones',
    description:
      'Conectamos cobros, mensajería, planillas, APIs y flujos internos para ahorrar horas operativas todas las semanas.',
  },
  {
    number: '04',
    title: 'Diseño UI/UX de producto',
    description:
      'Arquitectura de información, prototipos en Figma e interfaces listas para operar desde celular o escritorio.',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'chacugym',
    title: 'ChacuGym',
    category: 'Producto SaaS Propio',
    badge: 'PRODUCTO PROPIO / EN PRODUCCIÓN',
    summary: 'Gestión integral de gimnasios: socios, cuotas, vencimientos y cobros.',
    description:
      'Plataforma SaaS propia en producción diseñada para que gimnasios y centros de entrenamiento controlen socios, planes, vencimientos y cobros diarios sin planillas.',
    url: 'https://www.chacugym.com/',
    tags: ['SaaS', 'Gestión de socios', 'Cobros & cuotas'],
    featured: true,
  },
  {
    id: 'clinica-modelo',
    title: 'Clínica Modelo Veterinaria',
    category: 'Sistema Web & Landing',
    summary: 'Gestión veterinaria de pacientes, historias clínicas y stock.',
    description:
      'Landing page y sistema de gestión veterinaria orientado a la administración de pacientes, historias clínicas y control de stock.',
    url: 'https://clinicamodeloveterinaria.site/',
    tags: ['React', 'Spring Boot', 'PostgreSQL', 'Nginx'],
    image: clinicaModeloImg,
    imageAlt: 'Interfaz web de Clínica Modelo Veterinaria desarrollada por Chacú.io',
  },
  {
    id: 'casamiento-pyd',
    title: 'Invitación & Gestión de Invitados',
    category: 'Landing Interactiva',
    summary: 'Invitación digital y confirmación conectada en tiempo real.',
    description:
      'Landing page orientada a la gestión de invitados y confirmaciones de asistencia en tiempo real, sirviendo además como invitación digital del evento.',
    url: 'https://paoydani.netlify.app/',
    tags: ['React', 'Google Sheets API'],
    image: casamientoImg,
    imageAlt: 'Landing interactiva de invitación y gestión de invitados desarrollada por Chacú.io',
  },
  {
    id: 'pulso-digital',
    title: 'Pulso Digital — Portal de Robótica',
    category: 'Aplicación Web',
    summary: 'Portal editorial y gestor de contenidos orientado a robótica.',
    description:
      'Portal de noticias web orientado a la robótica con panel de administración de contenidos e interfaz interactiva.',
    url: 'https://pulsodigital.pythonanywhere.com/',
    tags: ['Django', 'Python'],
    image: informatorioImg,
    imageAlt: 'Portal de noticias sobre robótica Pulso Digital desarrollado por Chacú.io',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Reunión',
    description:
      'Arrancamos con una charla directa para entender a fondo tu operación, objetivos y el problema real que querés resolver.',
  },
  {
    number: '02',
    title: 'Propuesta',
    description:
      'Armamos una propuesta clara con alcance, cronograma, presupuesto y arquitectura técnica antes de escribir la primera línea.',
  },
  {
    number: '03',
    title: 'Desarrollo',
    description:
      'Diseñamos y programamos en ciclos cortos, mostrándote avances funcionales reales semana a semana sin intermediarios.',
  },
  {
    number: '04',
    title: 'Entrega',
    description:
      'Desplegamos en producción, te acompañamos en la puesta en marcha y seguimos cerca para soporte y evolución.',
  },
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'juan-pablo-bolanio',
    name: 'Juan Pablo Bolanio',
    role: 'Co-Founder & Developer',
    bio: 'Full Stack Developer especializado en Java, Spring Boot, Node.js y React. Enfocado en construir aplicaciones sólidas y mantenibles, transformando necesidades en productos funcionales y bien diseñados.',
    photo: juampiPhoto,
    socials: {
      linkedin: 'https://www.linkedin.com/in/bolaniojuanpablo',
      github: 'https://www.github.com/juampibolanio',
    },
  },
  {
    id: 'manuel-visnuk',
    name: 'Manuel Visñuk',
    role: 'Co-Founder & Developer',
    bio: 'Desarrollador Web Full Stack con foco en Java, Spring Boot, Node.js y React. Abarca desde el diseño conceptual en Figma hasta la implementación escalable, priorizando calidad de código y diseño centrado en el usuario.',
    photo: manuPhoto,
    socials: {
      linkedin: 'https://www.linkedin.com/in/manuelvisnuk',
      github: 'https://www.github.com/Manuel0803',
    },
  },
];
