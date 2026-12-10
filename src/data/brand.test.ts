import { describe, it, expect } from 'vitest';
import {
  BRAND,
  PALETTE,
  TYPOGRAPHY,
  LOGO_VARIANTS,
  USAGE_RULES,
  VOICE,
  PERSONA,
  CONTRAST,
  CONTRAST_NOTES,
  VOICE_EXAMPLES,
  MOTION_PRINCIPLES,
} from './brand';

const HEX = /^#[0-9a-f]{6}$/i;

describe('brand palette', () => {
  it('has exactly the five official colours', () => {
    expect(PALETTE).toHaveLength(5);
    expect(PALETTE.map((s) => s.hex)).toEqual([
      '#fffaca',
      '#eb99ff',
      '#b342e8',
      '#5e1d89',
      '#0d0a16',
    ]);
  });

  it('every swatch has a valid hex and ES + EN names and roles', () => {
    for (const s of PALETTE) {
      expect(s.hex).toMatch(HEX);
      expect(s.name.es.length).toBeGreaterThan(0);
      expect(s.name.en.length).toBeGreaterThan(0);
      expect(s.role.es.length).toBeGreaterThan(0);
      expect(s.role.en.length).toBeGreaterThan(0);
    }
  });

  it('has no duplicate colours', () => {
    const hexes = PALETTE.map((s) => s.hex.toLowerCase());
    expect(new Set(hexes).size).toBe(hexes.length);
  });
});

describe('brand constants', () => {
  it('keeps the agreed name, role and tagline', () => {
    expect(BRAND.name).toBe('makrozai');
    expect(BRAND.role).toBe('Full Stack & AI Engineer');
    expect(BRAND.tagline.es).toBe('Code that thinks ahead.');
    expect(BRAND.tagline.en).toBe('Code that thinks ahead.');
  });

  it('typography pairs a display face with a body face', () => {
    const names = TYPOGRAPHY.map((t) => t.name);
    expect(names).toContain('Display');
    expect(names).toContain('Sans');
    for (const t of TYPOGRAPHY) {
      expect(t.family.length).toBeGreaterThan(0);
      expect(t.usage.es.length).toBeGreaterThan(0);
      expect(t.usage.en.length).toBeGreaterThan(0);
    }
  });

  it('defines isotype, wordmark and lockup logo variants', () => {
    const ids = LOGO_VARIANTS.map((v) => v.id);
    expect(ids).toEqual(['isotype', 'wordmark', 'lockup']);
    for (const v of LOGO_VARIANTS) {
      expect(v.asset).toMatch(/^\/logo\/[a-z-]+\.svg$/);
      expect(v.minSize).toMatch(/^\d+ px$/);
    }
  });
});

describe('logo assets', () => {
  it('points each variant at its own distinct asset', () => {
    expect(LOGO_VARIANTS.map((v) => v.asset)).toEqual([
      '/logo/isotype.svg',
      '/logo/wordmark.svg',
      '/logo/lockup.svg',
    ]);
    const assets = LOGO_VARIANTS.map((v) => v.asset);
    expect(new Set(assets).size).toBe(assets.length);
  });

  it('states a plausible minimum size for each variant', () => {
    const byId = Object.fromEntries(LOGO_VARIANTS.map((v) => [v.id, v.minSize]));
    expect(byId.isotype).toBe('32 px');
    expect(byId.wordmark).toBe('96 px');
    expect(byId.lockup).toBe('160 px');
  });
});

describe('contrast table', () => {
  it('lists the four measured colours with the exact ratios on ink', () => {
    expect(CONTRAST).toHaveLength(4);
    expect(CONTRAST.map((r) => r.hex)).toEqual(['#fffaca', '#eb99ff', '#b342e8', '#5e1d89']);
    expect(CONTRAST.map((r) => r.onInk)).toEqual(['18.45', '9.82', '4.53', '1.88']);
    expect(CONTRAST.map((r) => r.passes)).toEqual([true, true, true, false]);
  });

  it('has ES + EN names and verdicts for every row', () => {
    for (const r of CONTRAST) {
      expect(r.name.es.length).toBeGreaterThan(0);
      expect(r.name.en.length).toBeGreaterThan(0);
      expect(r.verdict.es.length).toBeGreaterThan(0);
      expect(r.verdict.en.length).toBeGreaterThan(0);
    }
  });

  it('states the two cross measurements verbatim', () => {
    expect(CONTRAST_NOTES.onViolet.es).toContain('4.07');
    expect(CONTRAST_NOTES.onViolet.en).toContain('4.07');
    expect(CONTRAST_NOTES.onCream.es).toContain('9.83');
    expect(CONTRAST_NOTES.onCream.en).toContain('9.83');
  });
});

describe('voice examples', () => {
  it('come in good/bad pairs in both languages', () => {
    expect(VOICE_EXAMPLES.length).toBeGreaterThanOrEqual(4);
    expect(VOICE_EXAMPLES.length).toBeLessThanOrEqual(5);
    for (const ex of VOICE_EXAMPLES) {
      for (const lang of ['es', 'en'] as const) {
        expect(ex.topic[lang].length).toBeGreaterThan(0);
        expect(ex.good[lang].length).toBeGreaterThan(20);
        expect(ex.bad[lang].length).toBeGreaterThan(20);
        expect(ex.good[lang]).not.toBe(ex.bad[lang]);
      }
    }
  });

  it('the bad line reads like corporate speak, not the brand voice', () => {
    for (const ex of VOICE_EXAMPLES) {
      expect(ex.bad.es).toMatch(/solución|garantizamos|extremadamente|mejores prácticas|potenciamos/i);
    }
  });
});

describe('motion principles', () => {
  it('state at least four principles in both languages', () => {
    expect(MOTION_PRINCIPLES.length).toBeGreaterThanOrEqual(4);
    for (const p of MOTION_PRINCIPLES) {
      expect(p.title.es.length).toBeGreaterThan(0);
      expect(p.title.en.length).toBeGreaterThan(0);
      expect(p.text.es.length).toBeGreaterThan(20);
      expect(p.text.en.length).toBeGreaterThan(20);
    }
  });

  it('cover timing, easing, orchestration and reduced motion', () => {
    const es = MOTION_PRINCIPLES.map((p) => `${p.title.es} ${p.text.es}`).join(' ').toLowerCase();
    expect(es).toContain('150');
    expect(es).toContain('300');
    expect(es).toContain('ease-out');
    expect(es).toContain('ease-in');
    expect(es).toContain('reduced-motion');
  });
});

describe('usage rules', () => {
  it('has both correct and incorrect guidance in both languages', () => {
    expect(USAGE_RULES.correct.es.length).toBeGreaterThanOrEqual(4);
    expect(USAGE_RULES.correct.en.length).toBeGreaterThanOrEqual(4);
    expect(USAGE_RULES.incorrect.es.length).toBeGreaterThanOrEqual(4);
    expect(USAGE_RULES.incorrect.en.length).toBeGreaterThanOrEqual(4);
  });

  it('states rules as imperatives, not vague advice', () => {
    for (const rule of USAGE_RULES.correct.es) {
      expect(rule.length).toBeGreaterThan(20);
    }
  });
});

describe('voice', () => {
  it('has four personality principles per language', () => {
    expect(VOICE.principles.es).toHaveLength(4);
    expect(VOICE.principles.en).toHaveLength(4);
    for (const p of VOICE.principles.es) {
      expect(p.title.length).toBeGreaterThan(0);
      expect(p.text.length).toBeGreaterThan(20);
    }
  });

  it('has writing rules in both languages', () => {
    expect(VOICE.rules.es.length).toBeGreaterThanOrEqual(4);
    expect(VOICE.rules.en.length).toBeGreaterThanOrEqual(4);
  });
});

describe('persona', () => {
  it('names the positioning, audience, personality and mascot', () => {
    expect(PERSONA.positioning.es).toContain('Full Stack & AI Engineer');
    expect(PERSONA.audience.es.length).toBeGreaterThan(0);
    expect(PERSONA.personality.es).toHaveLength(3);
    expect(PERSONA.personality.en).toHaveLength(3);
  });

  it('describes Nix as a space cat with a diamond, not a fox', () => {
    expect(PERSONA.mascot.es).toContain('gato espacial');
    expect(PERSONA.mascot.es).toContain('diamante');
    expect(PERSONA.mascot.es).not.toContain('zorro');
    expect(PERSONA.mascot.en).toContain('space cat');
    expect(PERSONA.mascot.en).not.toContain('fox');
  });

  it('ties the mascot to the official palette', () => {
    expect(PERSONA.mascot.es).toContain('#0d0a16');
    expect(PERSONA.mascot.es).toContain('#fffaca');
  });
});
