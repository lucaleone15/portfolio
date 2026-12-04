import { filterProjects, kindGroup } from '../../src/content/projectSearch';
import type { Project } from '../../src/types';

const p = (id: string, name: string, kind: Project['kind'], category: string, more: Partial<Project> = {}) =>
  ({ id, name, kind, category, subtitle: '', summary: '', stack: [], ...more }) as Project;

const list = [
  p('etoile', 'Étoile Blanche', 'school-client', 'Communication digitale'),
  p('gotteron', 'Fribourg-Gottéron', 'school-client', 'UX/UI design', { hook: 'Le programme de match en ligne' }),
  p('karting', 'Karting de Vuiteboeuf', 'pro', 'Communication digitale', { stack: ['Premiere Pro'] }),
  p('mockuplab', 'MockupLab', 'personal', 'Produit web', { summary: 'Générateur de mock-ups 3D' }),
  p('f1', 'F1 PitWall', 'school', 'UX/UI design', { subtitle: 'Application de stratégie' }),
];
const ids = (r: Project[]) => r.map((x) => x.id);

test('the search ignores capitals and accents, over name, subtitle, category, hook, summary and tools', () => {
  expect(ids(filterProjects(list, { q: 'ETOILE' }))).toEqual(['etoile']);
  expect(ids(filterProjects(list, { q: 'gottéron' }))).toEqual(['gotteron']);
  expect(ids(filterProjects(list, { q: 'ux' }))).toEqual(['gotteron', 'f1']);
  expect(ids(filterProjects(list, { q: 'premiere' }))).toEqual(['karting']);
  expect(ids(filterProjects(list, { q: 'mock-ups 3d' }))).toEqual(['mockuplab']);
  expect(ids(filterProjects(list, { q: 'strategie' }))).toEqual(['f1']);
  expect(ids(filterProjects(list, { q: 'programme de match' }))).toEqual(['gotteron']);
});

test('the category and the type filter, and everything combines', () => {
  expect(ids(filterProjects(list, { cat: 'UX/UI design' }))).toEqual(['gotteron', 'f1']);
  expect(ids(filterProjects(list, { kind: 'academique' }))).toEqual(['etoile', 'gotteron', 'f1']);
  expect(ids(filterProjects(list, { kind: 'academique', cat: 'UX/UI design', q: 'f1' }))).toEqual(['f1']);
  expect(kindGroup('personal')).toBe('perso');
  expect(kindGroup('pro')).toBe('pro');
  expect(kindGroup('school')).toBe('academique');
});

test('no filter gives back every project, in order', () => {
  expect(filterProjects(list, {})).toEqual(list);
  expect(filterProjects(list, { q: '   ' })).toEqual(list);
});

test('a word matches from its start: « ux » does not find « deux » or « aux »', () => {
  const more = [...list, p('deux', 'Deux pages', 'school', 'Communication digitale', { summary: 'Des visuels aux couleurs du club' })];
  expect(ids(filterProjects(more, { q: 'ux' }))).toEqual(['gotteron', 'f1']);
});
