import { GlassLink } from '../atoms/GlassLink';
import arrowLeft from '../../assets/icons/arrow-left.svg?raw';

interface Action {
  label: string;
  href: string;
  external?: boolean;
}

interface ArticleActionsProps {
  primary: Action;
  secondary?: Action;
  back: Action;
}

/**
 * The three actions at the foot of a blog post. They were plain rounded <a>
 * elements with a border; they now go through the shared button material so
 * they match the hero CTAs exactly (same variant recipes, same 48px row).
 */
export function ArticleActions({ primary, secondary, back }: ArticleActionsProps) {
  return (
    <div className="flex flex-wrap gap-3">
      <GlassLink label={primary.label} href={primary.href} variant="solid" external={primary.external} />

      {secondary && (
        <GlassLink label={secondary.label} href={secondary.href} variant="ghost" external={secondary.external} />
      )}

      <GlassLink label={back.label} href={back.href} variant="ghost" iconSvg={arrowLeft} />
    </div>
  );
}
