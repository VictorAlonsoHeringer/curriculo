import { describe, expect, it } from 'vitest';

import { en, pt } from './portfolio';

describe('portfolio content', () => {
  it('keeps the same projects, order and stack in both languages', () => {
    const shape = (items: typeof pt.projects.items) =>
      items.map(({ slug, tier, status, url, technologies }) => ({
        slug,
        tier,
        status,
        url,
        technologies,
      }));
    expect(shape(en.projects.items)).toEqual(shape(pt.projects.items));
  });

  it('does not publish duplicate project slugs', () => {
    const slugs = pt.projects.items.map(({ slug }) => slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it('orders the work as requested: own products, client work, academic', () => {
    expect(pt.projects.items.map(({ slug }) => slug)).toEqual([
      'hestia',
      'chronos',
      'las-monolith',
      'gquim',
      'agah-arquitetura',
      'web-horizon',
      'nexus',
    ]);
  });

  it('gives every featured case a face and a back', () => {
    for (const content of [pt, en]) {
      for (const project of content.projects.items.filter(({ tier }) => tier === 'featured')) {
        expect(project.problem, project.slug).toBeTruthy();
        expect(project.outcome, project.slug).toBeTruthy();
        expect(project.details?.length, project.slug).toBeGreaterThan(0);
      }
    }
  });

  it('only marks work as live when it links somewhere a visitor can open', () => {
    for (const project of pt.projects.items.filter(({ status }) => status === 'live')) {
      expect(project.url, project.slug).toMatch(/^https:\/\//);
    }
  });

  it('points integrations at a real project', () => {
    const slugs = new Set(pt.projects.items.map(({ slug }) => slug));
    for (const { integratesWith } of pt.projects.items) {
      if (integratesWith) expect(slugs.has(integratesWith)).toBe(true);
    }
  });
});
