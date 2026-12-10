import { GlassCard } from '../liquid-glass/glass-card';

/** Plain, JSON-serialisable card data — Astro island props cannot be functions. */
export interface BlogCardData {
  title: string;
  description: string;
  dateLabel: string;
  minutes: number;
  tags: string[];
  href: string;
}

interface BlogCardsProps {
  cards: BlogCardData[];
  minutesLabel: string;
}

/**
 * Blog index cards as real GlassCard surfaces. They were styled with our own
 * `.glass` CSS while the home page used the engine, so the two views showed
 * different materials for the same kind of object.
 */
export function BlogCards({ cards, minutesLabel }: BlogCardsProps) {
  return (
    <div className="flex flex-col gap-6">
      {cards.map((card) => (
        <a key={card.href} href={card.href} className="group block">
          <GlassCard
            /*
             * tinted, not clear: the kit's clear fallback hardcodes
             * dark:bg-[#282828] — the neutral grey that flashed for a second
             * before WebGL drew. tinted has an empty fallback, so there is no
             * grey frame, and the glass takes its colour from the background
             * we give it instead. The fill is a semi-transparent brand ink so
             * the surface reads as translucent as the navbar.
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
            className="p-8 text-mg-cream border border-mg-cream/15 hover:border-mg-violet/50 transition-colors duration-500"
          >
            <p className="text-mg-cream/60 text-xs tracking-widest uppercase font-semibold mb-3">
              {card.dateLabel} · {card.minutes} {minutesLabel}
            </p>
            <h2 className="text-2xl md:text-3xl font-bold mb-3 group-hover:text-mg-orchid transition-colors duration-300 font-[family-name:var(--font-display)]">
              {card.title}
            </h2>
            <p className="text-mg-cream/60 font-light leading-relaxed mb-5">{card.description}</p>
            <div className="flex flex-wrap gap-2">
              {card.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 bg-mg-cream/5 border border-mg-cream/10 rounded-full text-[10px] uppercase tracking-widest text-mg-cream/70"
                >
                  {tag}
                </span>
              ))}
            </div>
          </GlassCard>
        </a>
      ))}
    </div>
  );
}
