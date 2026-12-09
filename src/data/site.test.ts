import { describe, it, expect } from 'vitest';
import { PROJECTS, TECH_CATEGORIES, SOCIAL_LINKS, SITE, CONTACT_EMAIL } from './site';

describe('site data integrity', () => {
  it('every project link is a valid GitHub HTTPS URL', () => {
    for (const p of PROJECTS) {
      expect(p.link).toMatch(/^https:\/\/github\.com\/[\w.-]+\/[\w.-]+$/);
    }
  });

  it('project titles are unique', () => {
    const titles = PROJECTS.map((p) => p.title);
    expect(new Set(titles).size).toBe(titles.length);
  });

  it('every project has ES and EN copy', () => {
    for (const p of PROJECTS) {
      expect(p.role.es.length).toBeGreaterThan(0);
      expect(p.role.en.length).toBeGreaterThan(0);
      expect(p.description.es.length).toBeGreaterThan(0);
      expect(p.description.en.length).toBeGreaterThan(0);
    }
  });

  it('every project has at least one tech tag', () => {
    for (const p of PROJECTS) {
      expect(p.tech.length).toBeGreaterThan(0);
    }
  });

  it('tech categories have ES and EN titles plus techs', () => {
    for (const c of TECH_CATEGORIES) {
      expect(c.title.es.length).toBeGreaterThan(0);
      expect(c.title.en.length).toBeGreaterThan(0);
      expect(c.techs.length).toBeGreaterThan(0);
    }
  });

  it('social links are HTTPS', () => {
    for (const s of SOCIAL_LINKS) {
      expect(s.href).toMatch(/^https:\/\//);
    }
  });

  it('site config points to the GitHub Pages origin and base', () => {
    expect(SITE.origin).toBe('https://makrozai.github.io');
    expect(SITE.base).toBe('/makrozai');
    expect(SITE.tagline).toBe('Code that thinks ahead.');
  });

  it('contact email is present', () => {
    expect(CONTACT_EMAIL).toMatch(/^[^@\s]+@[^@\s]+\.[^@\s]+$/);
  });
});
