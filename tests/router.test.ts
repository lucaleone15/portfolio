import { alternatePath, parsePath } from '../src/router';
import { getAllRoutes, getHeadData, renderSitemap } from '../src/seo';
import { CONTENT } from '../src/content/load';

test('the section addresses are pages of their own', () => {
  expect(parsePath('/contact')).toEqual({ name: 'page', lang: 'fr', page: 'contact' });
  expect(parsePath('/en/about')).toEqual({ name: 'page', lang: 'en', page: 'a-propos' });
  expect(parsePath('/projets/')).toEqual({ name: 'page', lang: 'fr', page: 'projets' });
  expect(parsePath('/projets/hug')).toEqual({ name: 'project', lang: 'fr', slug: 'hug' });
  expect(parsePath('/')).toEqual({ name: 'home', lang: 'fr' });
});

test('switching language keeps the same page', () => {
  expect(alternatePath({ name: 'page', lang: 'fr', page: 'a-propos' }, 'en')).toBe('/en/about');
  expect(alternatePath({ name: 'page', lang: 'en', page: 'projets' }, 'fr')).toBe('/projets');
});

test('every page is prerendered and in the sitemap, with its own canonical', () => {
  const pages = getAllRoutes().filter((r) => r.name === 'page');
  expect(pages).toHaveLength(6);
  const head = getHeadData({ name: 'page', lang: 'fr', page: 'contact' });
  expect(head.canonical).toBe('https://luca-leone.ch/contact');
  expect(head.title).toBe(CONTENT.site.seo.contact.title.fr);
  expect(head.alternates.map((a) => a.href)).toContain('https://luca-leone.ch/en/contact');
  const sitemap = renderSitemap({ cv: '2026-01-01' });
  expect(sitemap).toContain('<loc>https://luca-leone.ch/contact</loc>');
  expect(sitemap).toContain('<loc>https://luca-leone.ch/en/about</loc>');
});
