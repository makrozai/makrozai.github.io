import { GlassButton } from '../liquid-glass/glass-button';

/**
 * The single source of truth for the site's button material.
 *
 * The hero CTAs were the ones approved, so their two recipes are defined once
 * here and every other button on the site — contact CTA, article actions,
 * brand asset download — renders through this component instead of restating
 * its own background classes. Sizes follow the kit's row rule: one height per
 * row, `lg` = 48px.
 */
export type GlassVariant = 'solid' | 'ghost';

export const GLASS_VARIANTS: Record<GlassVariant, string> = {
  /** Primary: cream fill with ink text. */
  solid: 'bg-mg-cream text-mg-ink hover:bg-white',
  /** Secondary: translucent white so the glass shows through. */
  ghost: 'bg-white/25 text-mg-cream hover:bg-white/35',
};

interface GlassLinkProps {
  label: string;
  href?: string;
  variant?: GlassVariant;
  /** When given, renders as GlassButton's own <button> instead of a link. */
  onClick?: () => void;
  external?: boolean;
  download?: boolean;
  /** Raw SVG markup for a leading icon (Phosphor). Decorative by design. */
  iconSvg?: string;
}

export function GlassLink({
  label,
  href = '#',
  variant = 'solid',
  onClick,
  external = false,
  download = false,
  iconSvg,
}: GlassLinkProps) {
  const classes = GLASS_VARIANTS[variant];
  const icon = iconSvg ? (
    <span
      aria-hidden="true"
      className="inline-block w-4 h-4 shrink-0 [&>svg]:w-full [&>svg]:h-full"
      dangerouslySetInnerHTML={{ __html: iconSvg }}
    />
  ) : null;

  // GlassButton only merges props into a child when asChild is set, so the two
  // cases are genuinely different: a link borrows the child, a button does not.
  if (onClick) {
    return (
      <GlassButton size="lg" material="tinted" className={classes} onClick={onClick}>
        {icon}
        {label}
      </GlassButton>
    );
  }

  return (
    <GlassButton size="lg" material="tinted" className={classes} asChild>
      <a
        href={href}
        target={external ? '_blank' : undefined}
        rel={external ? 'noreferrer' : undefined}
        download={download || undefined}
      >
        {icon}
        {label}
      </a>
    </GlassButton>
  );
}
