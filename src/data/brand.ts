/**
 * Brand manual data. Single source of truth for /brand and for any future
 * asset that needs the palette, type or voice rules.
 */

export const BRAND = {
  name: 'makrozai',
  owner: 'Marco Condori',
  role: 'Full Stack & AI Engineer',
  tagline: { es: 'Code that thinks ahead.', en: 'Code that thinks ahead.' },
  location: 'Lima, Perú (GMT-5)',
  founded: '2026',
} as const;

export interface Swatch {
  name: { es: string; en: string };
  hex: string;
  role: { es: string; en: string };
  /** WCAG contrast against the ink background, for text usage guidance */
  useForText: boolean;
}

export const PALETTE: Swatch[] = [
  {
    name: { es: 'Crema', en: 'Cream' },
    hex: '#fffaca',
    role: {
      es: 'Texto principal y fondo claro. Es el color que "brilla" en la oscuridad.',
      en: 'Primary text and light background. The colour that "glows in the dark".',
    },
    useForText: true,
  },
  {
    name: { es: 'Orquídea', en: 'Orchid' },
    hex: '#eb99ff',
    role: {
      es: 'Acento suave: enlaces, estados hover, detalles secundarios.',
      en: 'Soft accent: links, hover states, secondary details.',
    },
    useForText: true,
  },
  {
    name: { es: 'Violeta', en: 'Violet' },
    hex: '#b342e8',
    role: {
      es: 'Color primario de marca. Isotipo, CTAs, resaltados y gradientes.',
      en: 'Brand primary. Isotype, CTAs, highlights and gradients.',
    },
    useForText: true,
  },
  {
    name: { es: 'Violeta medio', en: 'Medium violet' },
    hex: '#5e1d89',
    role: {
      es: 'Transición y profundidad. Bordes, sombras y capas intermedias.',
      en: 'Transition and depth. Borders, shadows and intermediate layers.',
    },
    useForText: false,
  },
  {
    name: { es: 'Tinta', en: 'Ink' },
    hex: '#250d3a',
    role: {
      es: 'Fondo principal de la marca. Donde vive Nix.',
      en: 'Main brand background. Where Nix lives.',
    },
    useForText: false,
  },
];

export const TYPOGRAPHY = [
  {
    name: 'Display',
    family: 'Space Grotesk',
    usage: {
      es: 'Titulares: H1, H2, H3, cifras y el wordmark. Máximo carácter, tracking cerrado.',
      en: 'Headlines: H1, H2, H3, figures and the wordmark. Maximum character, tight tracking.',
    },
  },
  {
    name: 'Sans',
    family: 'Inter',
    usage: {
      es: 'Cuerpo de texto, UI, navegación y etiquetas. Legibilidad por encima de todo.',
      en: 'Body text, UI, navigation and labels. Legibility above everything.',
    },
  },
  {
    name: 'Mono',
    family: 'JetBrains Mono',
    usage: { es: 'Código, tokens y datos técnicos.', en: 'Code, tokens and technical data.' },
  },
];

export const LOGO_VARIANTS = [
  {
    id: 'isotype',
    name: { es: 'Isotipo', en: 'Isotype' },
    asset: '/makrozai/nix.svg',
    description: {
      es: 'Nix aislado, sin texto. Para favicon, avatar de redes, watermark e iconos de app.',
      en: 'Nix alone, no text. For favicon, social avatars, watermarks and app icons.',
    },
    minSize: '32 px',
  },
  {
    id: 'wordmark',
    name: { es: 'Wordmark', en: 'Wordmark' },
    asset: '/makrozai/nix.svg',
    description: {
      es: 'Solo el nombre "makrozai" en minúsculas con el punto violeta. Para navbar y firmas.',
      en: 'Only the lowercase "makrozai" name with the violet dot. For navbars and signatures.',
    },
    minSize: '96 px',
  },
  {
    id: 'lockup',
    name: { es: 'Logo completo', en: 'Lockup' },
    asset: '/makrozai/nix.svg',
    description: {
      es: 'Isotipo + wordmark en horizontal. Uso principal en navbar, presentaciones y documentos.',
      en: 'Isotype + wordmark horizontally. Primary use in navbars, presentations and documents.',
    },
    minSize: '120 px',
  },
];

export const USAGE_RULES = {
  correct: {
    es: [
      'Usar el isotipo sobre fondo Tinta (#250d3a) o Crema (#fffaca).',
      'Respetar un área de respeto igual a la altura de las orejas de Nix alrededor del logo.',
      'Usar la versión negativa (Crema sobre Tinta) cuando el fondo tenga foto o textura.',
      'Mantener la proporción original: nunca estirar, rotar ni recortar el isotipo.',
      'Usar el punto violeta del wordmark como único detalle de color en la firma.',
    ],
    en: [
      'Use the isotype on Ink (#250d3a) or Cream (#fffaca) backgrounds.',
      'Keep a clear space equal to the height of Nix’s ears around the logo.',
      'Use the negative version (Cream on Ink) over photos or textured backgrounds.',
      'Keep the original ratio: never stretch, rotate or crop the isotype.',
      'Use the wordmark’s violet dot as the only colour detail in the signature.',
    ],
  },
  incorrect: {
    es: [
      'No cambiar el color del isotipo fuera de la paleta oficial.',
      'No colocarlo sobre fondos de bajo contraste (violeta medio sobre tinta).',
      'No añadir sombras, contornos ni efectos 3D al logo.',
      'No usar el isotipo suelto como si fuera el wordmark completo.',
      'No recargar la marca con más de dos colores de la paleta en una misma pieza.',
    ],
    en: [
      'Do not recolour the isotype outside the official palette.',
      'Do not place it on low-contrast backgrounds (medium violet on ink).',
      'Do not add shadows, outlines or 3D effects to the logo.',
      'Do not use the bare isotype as if it were the full wordmark.',
      'Do not load a piece with more than two palette colours.',
    ],
  },
};

export const VOICE = {
  principles: {
    es: [
      {
        title: 'Didáctico',
        text: 'Explicas el porqué antes del cómo. El lector aprende algo aunque no contrate.',
      },
      {
        title: 'Preciso',
        text: 'Sin relleno. Cada frase aporta información verificable o una decisión técnica.',
      },
      {
        title: 'Audaz',
        text: 'Afirmas posicionamientos concretos en vez de sonar modesto por defecto.',
      },
      {
        title: 'Cercano',
        text: 'Primera persona, sin corporativismo. Se habla de "proyectos", no de "soluciones".',
      },
    ],
    en: [
      {
        title: 'Didactic',
        text: 'You explain the why before the how. The reader learns something even without hiring.',
      },
      {
        title: 'Precise',
        text: 'No filler. Every sentence carries verifiable information or a technical decision.',
      },
      {
        title: 'Bold',
        text: 'You state concrete positions instead of defaulting to modesty.',
      },
      {
        title: 'Close',
        text: 'First person, no corporate speak. You talk about "projects", not "solutions".',
      },
    ],
  },
  rules: {
    es: [
      'Frases cortas. Un párrafo nunca supera cuatro líneas.',
      'Números concretos en vez de adjetivos: "menos de 5 ms", no "extremadamente rápido".',
      'Inglés para el term técnico consagrado (design system, tree-shaking); español para la prosa.',
      'Nunca prometer lo que el proyecto no demuestra.',
    ],
    en: [
      'Short sentences. A paragraph never exceeds four lines.',
      'Concrete numbers instead of adjectives: "under 5 ms", not "extremely fast".',
      'English for the established technical term; English prose throughout.',
      'Never promise what the project does not demonstrate.',
    ],
  },
};

export const PERSONA = {
  positioning: {
    es: 'Full Stack & AI Engineer. Arquitecturas web escalables y modelos de IA en producción.',
    en: 'Full Stack & AI Engineer. Scalable web architectures and AI models in production.',
  },
  personality: {
    es: ['Didáctico y cercano', 'Audaz y vanguardista', 'Preciso y minimalista'],
    en: ['Didactic and close', 'Bold and avant-garde', 'Precise and minimal'],
  },
  audience: {
    es: 'Clientes directos y proyectos freelance (próximos 12 meses).',
    en: 'Direct clients and freelance projects (next 12 months).',
  },
  mascot: {
    es: 'Nix: un gato espacial con un diamante en la frente. El diamante representa precisión e inteligencia (IA); el felino, agilidad técnica; la estética mística, la faceta audaz y vanguardista de la marca. Nix vive en el oscuro (#250d3a) y brilla en crema (#fffaca).',
    en: 'Nix: a space cat with a diamond on its forehead. The diamond stands for precision and intelligence (AI); the feline for technical agility; the mystical aesthetic for the brand’s bold, avant-garde side. Nix lives in the dark (#250d3a) and glows in cream (#fffaca).',
  },
};
