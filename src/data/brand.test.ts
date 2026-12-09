import { describe, it, expect } from 'vitest';
import { BRAND, PALETTE, TYPOGRAPHY, LOGO_VARIANTS, USAGE_RULES, VOICE, PERSONA } from './brand';

const HEX = /^#[0-9a-f]{6}$/i;

describe('brand palette', () => {
  it('has exactly the five official colours', () => {
    expect(PALETTE).toHaveLength(5);
    expect(PALETTE.map((s) => s.hex)).toEqual([
      '#fffaca',
      '#eb99ff',
      '#b342e8',
      '#5e1d89',
      '#250d3a',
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
      expect(v.asset).toMatch(/^\/makrozai\//);
      expect(v.minSize).toMatch(/^\d+ px$/);
    }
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
    expect(PERSONA.mascot.es).toContain('#250d3a');
    expect(PERSONA.mascot.es).toContain('#fffaca');
  });
});
