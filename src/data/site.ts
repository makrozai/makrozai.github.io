/**
 * Single source of truth for site-wide data (projects, nav, tech stack).
 * Shared by ES/EN pages; consumed by tests to guarantee data integrity.
 */

export interface Project {
  title: string;
  role: { es: string; en: string };
  description: { es: string; en: string };
  tech: string[];
  link: string;
}

export const PROJECTS: Project[] = [
  {
    title: 'Eligiusmc Hidden Armor',
    role: { es: 'Arquitectura Java', en: 'Java Architecture' },
    description: {
      es: 'Sincronización Redis Pub/Sub con cero latencia para sistemas de alto volumen.',
      en: 'Redis Pub/Sub synchronization with zero latency for high-volume systems.',
    },
    tech: ['Java 21', 'Redis', 'Hexagonal'],
    link: 'https://github.com/Eligiusmc/EligiusHiddenArmor',
  },
  {
    title: 'nayra-ui',
    role: { es: 'Design System', en: 'Design System' },
    description: {
      es: 'UI Kit modular y escalable. Componentes atómicos inyectados matemáticamente.',
      en: 'Modular, scalable UI kit. Atomic components composed with mathematical precision.',
    },
    tech: ['React', 'Tailwind', 'Framer'],
    link: 'https://github.com/makrozai/nayra-ui',
  },
  {
    title: 'Asana GitLab Bridge',
    role: { es: 'Microservicio Node', en: 'Node Microservice' },
    description: {
      es: 'Motor de sincronización bidireccional en tiempo real entre plataformas enterprise.',
      en: 'Real-time bidirectional sync engine between enterprise platforms.',
    },
    tech: ['Node.js', 'Docker', 'Webhooks'],
    link: 'https://github.com/makrozai/asana-gitlab-bridge',
  },
  {
    title: 'gobaserest',
    role: { es: 'Infraestructura API', en: 'API Infrastructure' },
    description: {
      es: 'Boilerplate ultra-ligero y de concurrencia masiva para APIs REST en Golang.',
      en: 'Ultra-lightweight, high-concurrency REST API boilerplate in Golang.',
    },
    tech: ['Go', 'PostgreSQL', 'JWT'],
    link: 'https://github.com/makrozai/gobaserest',
  },
];

export const TECH_CATEGORIES: {
  title: { es: string; en: string };
  techs: string[];
  /** Phosphor icon in src/assets/icons — instant recognition per category. */
  icon: string;
}[] = [
  {
    title: { es: 'Inteligencia Artificial', en: 'Artificial Intelligence' },
    icon: 'brain',
    techs: ['DeepSeek Models', 'Claude / OpenAI API', 'TensorFlow', 'PyTorch'],
  },
  {
    title: { es: 'Ingeniería Backend', en: 'Backend Engineering' },
    icon: 'hard-drives',
    techs: ['Node.js (V8)', 'Go (High Concurrency)', 'Java 21 / Spring', 'PostgreSQL / Redis'],
  },
  {
    title: { es: 'Arquitectura Frontend', en: 'Frontend Architecture' },
    icon: 'monitor',
    techs: ['React 18/19', 'Next.js App Router', 'WebGL / Three.js', 'Framer Motion'],
  },
  {
    title: { es: 'Cloud & DevOps', en: 'Cloud & DevOps' },
    icon: 'cloud-arrow-up',
    techs: ['Docker Containers', 'AWS Ecosystem', 'Kubernetes', 'CI/CD Pipelines'],
  },
];

export const SOCIAL_LINKS = [
  { label: 'GitHub', href: 'https://github.com/makrozai' },
  { label: 'LinkedIn', href: 'https://linkedin.com/in/makrozai' },
  { label: 'Twitch', href: 'https://twitch.tv/makrozai' },
  { label: 'Kick', href: 'https://kick.com/makrozai' },
];

export const CONTACT_EMAIL = 'marco.condoric@gmail.com';

export const SITE = {
  name: 'makrozai',
  owner: 'Marco Condori',
  origin: 'https://makrozai.github.io',
  base: '',
  tagline: 'Code that thinks ahead.',
} as const;
