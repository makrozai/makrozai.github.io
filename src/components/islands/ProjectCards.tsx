import { GlassCard } from '../liquid-glass/glass-card';
import arrowUpRight from '../../assets/icons/arrow-up-right.svg?raw';
import type { Project } from '../../data/site';

interface ProjectCardsProps {
  projects: Project[];
  lang: 'es' | 'en';
  roleLabel: (p: Project) => string;
  descriptionLabel: (p: Project) => string;
}

/**
 * Featured projects as LiquidGlass cards. The glass refracts the page
 * behind each card; without WebGL2 the CSS fallback keeps it readable.
 */
export function ProjectCards({ projects, lang, roleLabel, descriptionLabel }: ProjectCardsProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {projects.map((project) => (
        <a
          key={project.title}
          href={project.link}
          target="_blank"
          rel="noreferrer"
          className="group block h-full"
        >
          <GlassCard
            material="tinted"
            className="h-full p-8 md:p-10 bg-mg-surface/70 text-mg-cream border border-mg-cream/10 hover:border-mg-violet/50 transition-colors duration-500 flex flex-col justify-between"
          >
            <div className="relative mb-10 pr-10">
              {/* Signals the card leaves the site. Static asset, no user input. */}
              <span
                aria-hidden="true"
                className="absolute top-0 right-0 w-5 h-5 text-mg-cream/40 transition-colors duration-300 group-hover:text-mg-orchid [&>svg]:w-full [&>svg]:h-full"
                dangerouslySetInnerHTML={{ __html: arrowUpRight }}
              />
              <p className="text-mg-violet text-xs font-bold tracking-widest uppercase mb-4">
                {roleLabel(project)}
              </p>
              <h3 className="text-3xl md:text-4xl font-bold tracking-tighter mb-4 font-[family-name:var(--font-display)] group-hover:translate-x-1 transition-transform duration-500">
                {project.title}
              </h3>
              <p className="text-mg-cream/60 font-light max-w-sm leading-relaxed">
                {descriptionLabel(project)}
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
              <span className="sr-only">{lang === 'en' ? 'opens in a new tab' : 'se abre en una pestaña nueva'}</span>
            </div>
          </GlassCard>
        </a>
      ))}
    </div>
  );
}
