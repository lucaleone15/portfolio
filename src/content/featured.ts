import type { Project } from '../types';

/**
 * The projects the home page shows: those marked « Mis en avant sur l'accueil », in the
 * projects' order, at most `max`. None marked: the first `max`, so the home is never empty.
 */
export function featuredProjects(projects: Project[], max = 4): Project[] {
  const marked = projects.filter((p) => p.featured);
  return (marked.length ? marked : projects).slice(0, max);
}
