import { GlassCard } from '../liquid-glass/glass-card';
import { Tag } from '../atoms/Tag';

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
            material="tinted"
            className="p-8 bg-mg-surface text-mg-cream border border-mg-cream/15 hover:border-mg-violet/50 transition-colors duration-500"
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
                <Tag key={tag} label={tag} />
              ))}
            </div>
          </GlassCard>
        </a>
      ))}
    </div>
  );
}
