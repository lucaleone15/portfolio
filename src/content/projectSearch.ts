import type { Project } from '../types';

/** The Projects page's type filter: three groups instead of the four kinds */
export type KindGroup = 'pro' | 'perso' | 'academique';

export function kindGroup(kind: Project['kind']): KindGroup {
  return kind === 'pro' ? 'pro' : kind === 'personal' ? 'perso' : 'academique';
}

/** Lower case, without accents: « Gottéron » and « gotteron » match */
const fold = (text: string) => text.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase();

/**
 * The projects matching the Projects page's search (`q`, over name, subtitle, category, hook,
 * summary and tools; every word searched must start one of their words), category and type;
 * every given filter must hold. Order is kept.
 */
export function filterProjects(projects: Project[], f: { q?: string; cat?: string; kind?: KindGroup }): Project[] {
  const terms = words(f.q ?? '');
  return projects.filter((p) => {
    if (f.cat && p.category !== f.cat) return false;
    if (f.kind && kindGroup(p.kind) !== f.kind) return false;
    if (!terms.length) return true;
    // Each word searched must start a word of the project's texts (« ux » finds « UX/UI », not « deux »)
    return wordsStart([p.name, p.subtitle, p.category, p.hook ?? '', p.summary, ...p.stack].join(' '), terms);
  });
}

/** Whether every searched word starts one of the text's words (capitals and accents ignored) */
export function wordsStart(text: string, query: string | string[]): boolean {
  const terms = typeof query === 'string' ? words(query) : query;
  const own = words(text);
  return terms.length > 0 && terms.every((term) => own.some((w) => w.startsWith(term)));
}

/** Folded words, split on anything that is not a letter or a digit */
const words = (text: string) => fold(text).split(/[^\p{L}\p{N}]+/u).filter(Boolean);
