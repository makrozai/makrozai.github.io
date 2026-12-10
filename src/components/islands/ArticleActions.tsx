import { GlassButton } from '../liquid-glass/glass-button';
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
 * The three actions at the foot of a blog post. They were plain rounded
 * <a> elements with a border, i.e. buttons that were not LiquidGlass.
 */
export function ArticleActions({ primary, secondary, back }: ArticleActionsProps) {
  return (
    <div className="flex flex-wrap gap-3">
      <GlassButton size="md" material="tinted" className="bg-mg-cream text-mg-ink hover:bg-white" asChild>
        <a href={primary.href} target={primary.external ? '_blank' : undefined} rel={primary.external ? 'noreferrer' : undefined}>
          {primary.label}
        </a>
      </GlassButton>

      {secondary && (
        <GlassButton size="md" material="tinted" className="bg-white/15 text-mg-cream hover:bg-white/25" asChild>
          <a
            href={secondary.href}
            target={secondary.external ? '_blank' : undefined}
            rel={secondary.external ? 'noreferrer' : undefined}
          >
            {secondary.label}
          </a>
        </GlassButton>
      )}

      <GlassButton size="md" material="tinted" className="bg-transparent text-mg-orchid hover:bg-white/10" asChild>
        <a href={back.href} className="inline-flex items-center gap-2">
          <span
            aria-hidden="true"
            className="inline-block w-4 h-4 [&>svg]:w-full [&>svg]:h-full"
            dangerouslySetInnerHTML={{ __html: arrowLeft }}
          />
          {back.label}
        </a>
      </GlassButton>
    </div>
  );
}
