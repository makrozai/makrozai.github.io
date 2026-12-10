import type { HTMLAttributes, ReactNode } from 'react';

interface GlassPanelProps extends HTMLAttributes<HTMLDivElement> {
  children?: ReactNode;
}

/**
 * The site's own glass surface — the exact material the navbar uses, in CSS.
 *
 *   gradient sheen  cream -> violet across the face
 *   backdrop blur   frosts whatever is behind
 *   hairline rim    1px cream at 10%
 *   inner highlight 1px light along the top edge
 *   drop shadow     lifts the panel off the page
 *   radius          rounded-2xl, shared by every panel on the site
 *
 * The radius lives here rather than on `.glass` because the navbar also uses
 * `.glass` and needs `rounded-full` at md and up: `.glass` is unlayered CSS
 * and would out-specify Tailwind's layered utility, flattening the pill.
 *
 * Deliberately not the kit's GlassCard. Two measured reasons:
 *
 *  1. The kit's canvas paints what its DOM walker can reach, and on this page
 *     it produced a flat fill: the composited interior read a uniform
 *     18,14,29 across the whole width while the backdrop behind it varied.
 *  2. The kit's own docs say GlassCard is "not for a card on a flat
 *     background: there is nothing to bend".
 *
 * This renders identically everywhere, needs no hydration at all, and cannot
 * flash a frame of a foreign colour before the engine starts. The kit's
 * GlassButton is still used for actions — that component works as documented.
 */
export function GlassPanel({ children, className = '', ...rest }: GlassPanelProps) {
  return (
    <div className={`glass rounded-2xl ${className}`} {...rest}>
      {children}
    </div>
  );
}
