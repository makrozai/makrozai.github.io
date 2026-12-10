import { GlassButton } from '../liquid-glass/glass-button';

interface HeroActionsProps {
  projectsLabel: string;
  blogLabel: string;
  blogHref: string;
}

/**
 * Hero CTAs as LiquidGlass islands. Anchors keep native navigation;
 * the projects one scrolls to #projects on the same page.
 */
export function HeroActions({ projectsLabel, blogLabel, blogHref }: HeroActionsProps) {
  return (
    <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
      <GlassButton
        size="lg"
        material="tinted"
        className="bg-mg-cream text-mg-ink hover:bg-white"
        onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
      >
        {projectsLabel}
      </GlassButton>
      <GlassButton
        size="lg"
        material="tinted"
        className="bg-white/25 text-mg-cream hover:bg-white/35"
        asChild
      >
        <a href={blogHref}>{blogLabel}</a>
      </GlassButton>
    </div>
  );
}
