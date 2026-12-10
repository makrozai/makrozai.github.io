import type { CSSProperties } from 'react';
import { GlassCard } from '../liquid-glass/glass-card';

/*
 * One component per /brand section, so each section hydrates as a single
 * island instead of one island per card.
 *
 * Astro ships island props to the client as JSON: every string is resolved
 * server-side in brand.astro and these components receive data only — never a
 * function (a dropped prop throws on hydration and silently empties the
 * island, the bug that hid the featured-work section before).
 *
 * The hand-rolled `.glass` panels are now the kit's GlassCard. The only
 * material change is `glass` → `bg-mg-surface`: tinted glass paints in the
 * host's own background colour, and every layout class (padding, grid,
 * borders, hover) stays exactly as it was.
 */

export interface VoicePrinciple {
  title: string;
  text: string;
}

export function VoicePrinciples({ principles }: { principles: VoicePrinciple[] }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
      {principles.map((p) => (
        <GlassCard
          key={p.title}
          material="tinted"
        style={{
                backgroundImage:
                  'linear-gradient(155deg, rgba(255,250,202,0.07) 0%, rgba(255,250,202,0.02) 45%, rgba(179,66,232,0.16) 100%)',
                backgroundColor: 'rgba(36, 18, 56, 0.72)',
              }}
          className="rounded-2xl p-6 border border-mg-cream/5"
        >
          <h3 className="font-bold text-lg mb-2 font-[family-name:var(--font-display)]">{p.title}</h3>
          <p className="text-sm text-mg-cream/55 leading-relaxed">{p.text}</p>
        </GlassCard>
      ))}
    </div>
  );
}

export interface VoiceExample {
  topic: string;
  good: string;
  bad: string;
}

export function VoiceExamples({
  examples,
  goodLabel,
  badLabel,
}: {
  examples: VoiceExample[];
  goodLabel: string;
  badLabel: string;
}) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {examples.map((ex) => (
        <GlassCard
          key={ex.topic}
          material="tinted"
        style={{
                backgroundImage:
                  'linear-gradient(155deg, rgba(255,250,202,0.07) 0%, rgba(255,250,202,0.02) 45%, rgba(179,66,232,0.16) 100%)',
                backgroundColor: 'rgba(36, 18, 56, 0.72)',
              }}
          className="rounded-2xl p-6 border border-mg-cream/5 flex flex-col gap-3"
        >
          <h3 className="text-[11px] uppercase tracking-widest text-mg-orchid font-semibold">
            {ex.topic}
          </h3>
          <p className="text-sm leading-relaxed flex gap-3">
            <span className="text-mg-orchid shrink-0" aria-hidden="true">
              ✓
            </span>
            <span className="text-mg-cream/85">
              <span className="sr-only">{goodLabel}: </span>
              {ex.good}
            </span>
          </p>
          <p className="text-sm leading-relaxed flex gap-3">
            <span className="text-mg-violet shrink-0" aria-hidden="true">
              ✕
            </span>
            <span className="text-mg-cream/60">
              <span className="sr-only">{badLabel}: </span>
              {ex.bad}
            </span>
          </p>
        </GlassCard>
      ))}
    </div>
  );
}

export interface SwatchCard {
  name: string;
  hex: string;
  role: string;
}

export function ColorSwatches({ swatches }: { swatches: SwatchCard[] }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {swatches.map((s) => (
        <GlassCard
          key={s.hex}
          material="tinted"
        style={{
                backgroundImage:
                  'linear-gradient(155deg, rgba(255,250,202,0.07) 0%, rgba(255,250,202,0.02) 45%, rgba(179,66,232,0.16) 100%)',
                backgroundColor: 'rgba(36, 18, 56, 0.72)',
              }}
          className="rounded-2xl overflow-hidden border border-mg-cream/5"
        >
          <div className="h-24 w-full" style={{ background: s.hex }} aria-hidden="true" />
          <div className="p-5">
            <div className="flex items-baseline justify-between gap-3 mb-2">
              <h3 className="font-bold">{s.name}</h3>
              <code className="text-xs text-mg-orchid font-mono">{s.hex}</code>
            </div>
            <p className="text-xs text-mg-cream/50 leading-relaxed">{s.role}</p>
          </div>
        </GlassCard>
      ))}
    </div>
  );
}

export interface FontSpec {
  name: string;
  family: string;
  usage: string;
}

export function TypographyUsage({ fonts }: { fonts: FontSpec[] }) {
  return (
    <div className="flex flex-col gap-4">
      {fonts.map((f) => (
        <GlassCard
          key={f.name}
          material="tinted"
        style={{
                backgroundImage:
                  'linear-gradient(155deg, rgba(255,250,202,0.07) 0%, rgba(255,250,202,0.02) 45%, rgba(179,66,232,0.16) 100%)',
                backgroundColor: 'rgba(36, 18, 56, 0.72)',
              }}
          className="rounded-2xl p-6 border border-mg-cream/5 flex flex-col md:flex-row md:items-center gap-4"
        >
          <div className="md:w-56 shrink-0">
            <p className="text-[11px] uppercase tracking-widest text-mg-cream/60 font-semibold mb-1">
              {f.name}
            </p>
            <p className="text-xl font-semibold">{f.family}</p>
          </div>
          <p className="text-sm text-mg-cream/55 leading-relaxed">{f.usage}</p>
        </GlassCard>
      ))}
    </div>
  );
}

export interface ContrastRowData {
  name: string;
  hex: string;
  onInk: string;
  verdict: string;
  passes: boolean;
}

export function ContrastTable({
  title,
  columns,
  rows,
}: {
  title: string;
  columns: { color: string; hex: string; onInk: string; verdict: string };
  rows: ContrastRowData[];
}) {
  return (
    <>
      <h3 className="text-[11px] uppercase tracking-widest text-mg-cream/60 font-semibold mb-4">
        {title}
      </h3>
      <GlassCard
        material="tinted"
      style={{
                backgroundImage:
                  'linear-gradient(155deg, rgba(255,250,202,0.07) 0%, rgba(255,250,202,0.02) 45%, rgba(179,66,232,0.16) 100%)',
                backgroundColor: 'rgba(36, 18, 56, 0.72)',
              }}
        className="rounded-2xl border border-mg-cream/5 overflow-hidden mb-4"
      >
        <div className="overflow-x-auto">
          <table className="w-full text-sm min-w-[560px]">
            <thead>
              <tr className="border-b border-mg-cream/10">
                <th
                  scope="col"
                  className="text-left text-[11px] uppercase tracking-widest text-mg-cream/60 font-semibold p-4"
                >
                  {columns.color}
                </th>
                <th
                  scope="col"
                  className="text-left text-[11px] uppercase tracking-widest text-mg-cream/60 font-semibold p-4"
                >
                  {columns.hex}
                </th>
                <th
                  scope="col"
                  className="text-left text-[11px] uppercase tracking-widest text-mg-cream/60 font-semibold p-4"
                >
                  {columns.onInk}
                </th>
                <th
                  scope="col"
                  className="text-left text-[11px] uppercase tracking-widest text-mg-cream/60 font-semibold p-4"
                >
                  {columns.verdict}
                </th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.hex} className="border-b border-mg-cream/5 last:border-b-0">
                  <td className="p-4 whitespace-nowrap">
                    <span
                      className="inline-block w-3 h-3 rounded-full mr-2 align-middle"
                      style={{ background: r.hex }}
                      aria-hidden="true"
                    />
                    <span className="font-semibold">{r.name}</span>
                  </td>
                  <td className="p-4 font-mono text-xs text-mg-orchid">{r.hex}</td>
                  <td className="p-4 font-mono">{r.onInk}</td>
                  <td
                    className={`p-4 ${r.passes ? 'text-mg-cream/85' : 'font-semibold text-mg-cream'}`}
                  >
                    <span
                      className={`mr-2 ${r.passes ? 'text-mg-orchid' : 'text-mg-violet'}`}
                      aria-hidden="true"
                    >
                      {r.passes ? '✓' : '✕'}
                    </span>
                    {r.verdict}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </GlassCard>
    </>
  );
}

export interface TypeGroup {
  label: string;
  face: string;
  samples: { px: number; text: string }[];
}

export function TypeSpecimens({
  specimensTitle,
  groups,
  spacingTitle,
  spacingNote,
  spacing,
}: {
  specimensTitle: string;
  groups: TypeGroup[];
  spacingTitle: string;
  spacingNote: string;
  spacing: number[];
}) {
  return (
    <>
      <h3 className="text-[11px] uppercase tracking-widest text-mg-cream/60 font-semibold mt-10 mb-4">
        {specimensTitle}
      </h3>
      <GlassCard
        material="tinted"
      style={{
                backgroundImage:
                  'linear-gradient(155deg, rgba(255,250,202,0.07) 0%, rgba(255,250,202,0.02) 45%, rgba(179,66,232,0.16) 100%)',
                backgroundColor: 'rgba(36, 18, 56, 0.72)',
              }}
        className="rounded-2xl border border-mg-cream/5 p-6 flex flex-col gap-8"
      >
        {groups.map((group) => (
          <div key={group.label}>
            <p className="text-[11px] uppercase tracking-widest text-mg-orchid font-semibold mb-4">
              {group.label}
            </p>
            <div className="flex flex-col gap-4">
              {group.samples.map((s) => (
                <div
                  key={s.px}
                  className="flex items-baseline gap-4 border-b border-mg-cream/5 pb-3 last:border-b-0"
                >
                  <span className="w-16 shrink-0 font-mono text-xs text-mg-cream/60">{s.px} px</span>
                  <p
                    className={`${group.face} text-mg-cream leading-tight break-words`}
                    style={{ fontSize: `${s.px}px` }}
                  >
                    {s.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </GlassCard>

      <h3 className="text-[11px] uppercase tracking-widest text-mg-cream/60 font-semibold mt-10 mb-4">
        {spacingTitle}
      </h3>
      <GlassCard
        material="tinted"
        style={{
          backgroundImage:
            'linear-gradient(155deg, rgba(255,250,202,0.07) 0%, rgba(255,250,202,0.02) 45%, rgba(179,66,232,0.16) 100%)',
          backgroundColor: 'rgba(36, 18, 56, 0.72)',
        }}
        className="rounded-2xl border border-mg-cream/5 p-6"
      >
        <p className="text-sm text-mg-cream/65 leading-relaxed mb-5">{spacingNote}</p>
        <div className="flex flex-col gap-3">
          {spacing.map((n) => (
            <div key={n} className="flex items-center gap-4">
              <span className="w-14 text-right font-mono text-xs text-mg-cream/60 shrink-0">
                {n} px
              </span>
              <div
                className="h-4 rounded-[2px] bg-mg-violet"
                style={{ width: `${n}px` }}
                aria-hidden="true"
              />
            </div>
          ))}
        </div>
      </GlassCard>
    </>
  );
}

export interface LogoVariantData {
  name: string;
  asset: string;
  description: string;
  minSize: string;
}

export function LogoVariants({
  variants,
  minSizeLabel,
}: {
  variants: LogoVariantData[];
  minSizeLabel: string;
}) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {variants.map((v) => (
        <GlassCard
          key={v.asset}
          material="tinted"
        style={{
                backgroundImage:
                  'linear-gradient(155deg, rgba(255,250,202,0.07) 0%, rgba(255,250,202,0.02) 45%, rgba(179,66,232,0.16) 100%)',
                backgroundColor: 'rgba(36, 18, 56, 0.72)',
              }}
          className="rounded-2xl border border-mg-cream/5 overflow-hidden flex flex-col"
        >
          <div className="h-40 flex items-center justify-center bg-mg-ink border-b border-mg-cream/5">
            <img
              src={v.asset}
              alt={`${v.name} — makrozai`}
              className="max-h-20 w-auto max-w-full"
              loading="lazy"
            />
          </div>
          <div className="p-5 flex flex-col gap-2 flex-grow">
            <h3 className="font-bold">{v.name}</h3>
            <p className="text-xs text-mg-cream/50 leading-relaxed flex-grow">{v.description}</p>
            <p className="text-[11px] uppercase tracking-widest text-mg-cream/60 font-semibold mt-2">
              {minSizeLabel}: {v.minSize}
            </p>
          </div>
        </GlassCard>
      ))}
    </div>
  );
}

export interface LogoTile {
  label: string;
  ok: boolean;
  bg: string;
  imgStyle: CSSProperties;
}

export function ConstructionUsage({
  clearSpaceTitle,
  clearSpaceRule,
  clearSpaceAlt,
  minSizeTitle,
  minSizeNote,
  examplesTitle,
  tiles,
}: {
  clearSpaceTitle: string;
  clearSpaceRule: string;
  clearSpaceAlt: string;
  minSizeTitle: string;
  minSizeNote: string;
  examplesTitle: string;
  tiles: LogoTile[];
}) {
  return (
    <>
      {/* Clear space */}
      <GlassCard
        material="tinted"
      style={{
                backgroundImage:
                  'linear-gradient(155deg, rgba(255,250,202,0.07) 0%, rgba(255,250,202,0.02) 45%, rgba(179,66,232,0.16) 100%)',
                backgroundColor: 'rgba(36, 18, 56, 0.72)',
              }}
        className="rounded-2xl border border-mg-cream/5 p-6 mb-6 grid grid-cols-1 md:grid-cols-2 gap-8 items-center"
      >
        <img
          src="/logo/construction.svg"
          alt={clearSpaceAlt}
          className="w-full max-w-sm mx-auto"
          loading="lazy"
        />
        <div>
          <h3 className="text-[11px] uppercase tracking-widest text-mg-cream/60 font-semibold mb-3">
            {clearSpaceTitle}
          </h3>
          <p className="text-sm text-mg-cream/65 leading-relaxed">{clearSpaceRule}</p>
        </div>
      </GlassCard>

      {/* Minimum size */}
      <GlassCard
        material="tinted"
      style={{
                backgroundImage:
                  'linear-gradient(155deg, rgba(255,250,202,0.07) 0%, rgba(255,250,202,0.02) 45%, rgba(179,66,232,0.16) 100%)',
                backgroundColor: 'rgba(36, 18, 56, 0.72)',
              }}
        className="rounded-2xl border border-mg-cream/5 p-6 mb-6 flex flex-col sm:flex-row items-start sm:items-center gap-6"
      >
        <div className="shrink-0 bg-mg-ink rounded-xl border border-mg-cream/10 px-5 py-4 flex items-center justify-center">
          <img src="/logo/isotype.svg" alt="" width="34" height="32" className="h-8 w-auto" />
        </div>
        <div>
          <p className="text-mg-orchid font-mono text-lg mb-1">32 px</p>
          <h3 className="text-[11px] uppercase tracking-widest text-mg-cream/60 font-semibold mb-2">
            {minSizeTitle}
          </h3>
          <p className="text-sm text-mg-cream/65 leading-relaxed">{minSizeNote}</p>
        </div>
      </GlassCard>

      {/* Visual do / don't */}
      <h3 className="text-[11px] uppercase tracking-widest text-mg-cream/60 font-semibold mb-4">
        {examplesTitle}
      </h3>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {tiles.map((tile) => (
          <GlassCard
            key={tile.label}
            material="tinted"
          style={{
                backgroundImage:
                  'linear-gradient(155deg, rgba(255,250,202,0.07) 0%, rgba(255,250,202,0.02) 45%, rgba(179,66,232,0.16) 100%)',
                backgroundColor: 'rgba(36, 18, 56, 0.72)',
              }}
            className="rounded-2xl border border-mg-cream/5 overflow-hidden flex flex-col"
          >
            <div className={`h-32 flex items-center justify-center ${tile.bg}`}>
              <img
                src="/logo/isotype.svg"
                alt=""
                className="h-16 w-auto"
                style={tile.imgStyle}
                loading="lazy"
              />
            </div>
            <p className="p-4 text-sm font-semibold text-mg-cream/85 flex items-center gap-2">
              <span
                className={tile.ok ? 'text-mg-orchid' : 'text-mg-violet'}
                aria-hidden="true"
              >
                {tile.ok ? '✓' : '✕'}
              </span>
              {tile.label}
            </p>
          </GlassCard>
        ))}
      </div>
    </>
  );
}

export function UsageRules({
  doTitle,
  dontTitle,
  correct,
  incorrect,
}: {
  doTitle: string;
  dontTitle: string;
  correct: string[];
  incorrect: string[];
}) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      <GlassCard
        material="tinted"
      style={{
                backgroundImage:
                  'linear-gradient(155deg, rgba(255,250,202,0.07) 0%, rgba(255,250,202,0.02) 45%, rgba(179,66,232,0.16) 100%)',
                backgroundColor: 'rgba(36, 18, 56, 0.72)',
              }}
        className="rounded-2xl p-6 border border-mg-cream/5"
      >
        <h3 className="font-bold mb-4 text-mg-orchid flex items-center gap-2">
          <span aria-hidden="true">✓</span> {doTitle}
        </h3>
        <ul className="flex flex-col gap-3">
          {correct.map((rule) => (
            <li key={rule} className="text-sm text-mg-cream/65 leading-relaxed flex gap-3">
              <span className="text-mg-orchid shrink-0" aria-hidden="true">
                ✓
              </span>
              {rule}
            </li>
          ))}
        </ul>
      </GlassCard>

      <GlassCard
        material="tinted"
      style={{
                backgroundImage:
                  'linear-gradient(155deg, rgba(255,250,202,0.07) 0%, rgba(255,250,202,0.02) 45%, rgba(179,66,232,0.16) 100%)',
                backgroundColor: 'rgba(36, 18, 56, 0.72)',
              }}
        className="rounded-2xl p-6 border border-mg-cream/5"
      >
        <h3 className="font-bold mb-4 text-mg-violet flex items-center gap-2">
          <span aria-hidden="true">✕</span> {dontTitle}
        </h3>
        <ul className="flex flex-col gap-3">
          {incorrect.map((rule) => (
            <li key={rule} className="text-sm text-mg-cream/65 leading-relaxed flex gap-3">
              <span className="text-mg-violet shrink-0" aria-hidden="true">
                ✕
              </span>
              {rule}
            </li>
          ))}
        </ul>
      </GlassCard>
    </div>
  );
}

export interface MotionPrinciple {
  title: string;
  text: string;
}

export function MotionPrinciples({ principles }: { principles: MotionPrinciple[] }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      {principles.map((p) => (
        <GlassCard
          key={p.title}
          material="tinted"
        style={{
                backgroundImage:
                  'linear-gradient(155deg, rgba(255,250,202,0.07) 0%, rgba(255,250,202,0.02) 45%, rgba(179,66,232,0.16) 100%)',
                backgroundColor: 'rgba(36, 18, 56, 0.72)',
              }}
          className="rounded-2xl p-6 border border-mg-cream/5"
        >
          <h3 className="font-bold text-lg mb-2 font-[family-name:var(--font-display)]">
            {p.title}
          </h3>
          <p className="text-sm text-mg-cream/60 leading-relaxed">{p.text}</p>
        </GlassCard>
      ))}
    </div>
  );
}

export function MascotCard({ title, text, alt }: { title: string; text: string; alt: string }) {
  return (
    <GlassCard
      material="tinted"
    style={{
                backgroundImage:
                  'linear-gradient(155deg, rgba(255,250,202,0.07) 0%, rgba(255,250,202,0.02) 45%, rgba(179,66,232,0.16) 100%)',
                backgroundColor: 'rgba(36, 18, 56, 0.72)',
              }}
      className="rounded-3xl p-8 md:p-10 border border-mg-cream/5 flex flex-col md:flex-row gap-8 items-start"
    >
      <div className="w-32 h-32 shrink-0 rounded-3xl bg-mg-ink border border-mg-cream/10 flex items-center justify-center">
        <img src="/nix.svg" alt={alt} className="h-20 w-auto" />
      </div>
      <div>
        <h3 className="text-2xl font-bold mb-3 font-[family-name:var(--font-display)]">{title}</h3>
        <p className="text-mg-cream/65 leading-relaxed">{text}</p>
      </div>
    </GlassCard>
  );
}
