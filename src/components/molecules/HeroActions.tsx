import { GlassLink } from '../atoms/GlassLink';

interface HeroActionsProps {
  projectsLabel: string;
  blogLabel: string;
  blogHref: string;
}

/**
 * Hero CTAs. Both go through GlassLink, which owns the material recipes, so
 * the hero and every other button on the site are guaranteed to match — this
 * is the pair the visual direction was approved on.
 */
export function HeroActions({ projectsLabel, blogLabel, blogHref }: HeroActionsProps) {
  return (
    <div className="flex flex-row flex-wrap items-center justify-start gap-3">
      <GlassLink
        label={projectsLabel}
        variant="solid"
        onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
      />
      <GlassLink label={blogLabel} href={blogHref} variant="ghost" />
    </div>
  );
}
