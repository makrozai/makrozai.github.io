import { motion } from 'framer-motion';
import { GlassCard } from '../liquid-glass/glass-card';
import arrowUpRight from '../../assets/icons/arrow-up-right.svg?raw';

/**
 * Plain, JSON-serialisable card data.
 *
 * Astro ships island props to the client as JSON, so functions are dropped
 * silently: passing `roleLabel`/`descriptionLabel` worked during SSR and then
 * threw `roleLabel is not a function` on hydration, which emptied the island
 * and made the whole featured-work section disappear. Resolve every string on
 * the server and hand the island only data.
 */
export interface ProjectCard {
  title: string;
  role: string;
  description: string;
  tech: string[];
  link: string;
}

interface ProjectCardsProps {
  cards: ProjectCard[];
  lang: 'es' | 'en';
}

export function ProjectCards({ cards, lang }: ProjectCardsProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {cards.map((project) => (
        <motion.a
          key={project.title}
          href={project.link}
          target="_blank"
          rel="noreferrer"
          className="group block h-full"
          /*
           * Only whileHover/whileTap — never `initial`. A framer-motion
           * `initial` would be rendered as an inline style during SSR, so the
           * cards would sit at opacity 0 until the island hydrated, which is
           * exactly the class of bug that hid this section before.
           */
          whileHover={{ y: -6 }}
          whileTap={{ scale: 0.995 }}
          transition={{ type: 'spring', stiffness: 320, damping: 28 }}
        >
          <GlassCard
            /*
             * tinted with an explicit semi-transparent brand fill. The kit's
             * clear fallback hardcodes dark:bg-[#282828], which is the grey
             * frame visible before WebGL draws; tinted has an empty fallback,
             * so first paint is already the brand colour.
             */
            material="tinted"
            optics={{
              bendCurve: 3.5,
              bendDepth: 0.95,
              dark: { tintColor: '#241238' },
            }}
            style={{
              /*
               * Same construction as the navbar: a cream-to-violet sheen over
               * a translucent brand ink. backgroundImage is used rather than
               * the `background` shorthand because the shorthand would reset
               * backgroundColor, which is the value GlassLayer reads to tint
               * the material.
               */
              backgroundImage:
                'linear-gradient(155deg, rgba(255,250,202,0.07) 0%, rgba(255,250,202,0.02) 45%, rgba(179,66,232,0.16) 100%)',
              backgroundColor: 'rgba(36, 18, 56, 0.72)',
            }}
            className="h-full p-8 md:p-10 text-mg-cream border border-mg-cream/15 hover:border-mg-violet/50 transition-colors duration-500 flex flex-col justify-between"
          >
            <div className="relative mb-10 pr-10">
              {/* Signals the card leaves the site. Static asset, no user input. */}
              <span
                aria-hidden="true"
                className="absolute top-0 right-0 w-5 h-5 text-mg-cream/40 transition-colors duration-300 group-hover:text-mg-orchid [&>svg]:w-full [&>svg]:h-full"
                dangerouslySetInnerHTML={{ __html: arrowUpRight }}
              />
              <p className="text-mg-violet text-xs font-bold tracking-widest uppercase mb-4">
                {project.role}
              </p>
              <h3 className="text-3xl md:text-4xl font-bold tracking-tighter mb-4 font-[family-name:var(--font-display)] group-hover:translate-x-1 transition-transform duration-500">
                {project.title}
              </h3>
              <p className="text-mg-cream/60 font-light max-w-sm leading-relaxed">
                {project.description}
              </p>
            </div>

            <div className="flex flex-wrap gap-2 mt-auto pt-6 border-t border-mg-cream/10">
              {project.tech.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 bg-mg-cream/5 border border-mg-cream/10 rounded-full text-[10px] uppercase tracking-widest text-mg-cream/70 font-medium"
                >
                  {tech}
                </span>
              ))}
              <span className="sr-only">
                {lang === 'en' ? 'opens in a new tab' : 'se abre en una pestaña nueva'}
              </span>
            </div>
          </GlassCard>
        </motion.a>
      ))}
    </div>
  );
}
