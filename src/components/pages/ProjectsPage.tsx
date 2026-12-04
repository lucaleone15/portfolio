import { ProjectsSection } from '../ProjectsSection';

/** /projets, /en/projects: every project (search and filters come with the featured home) */
export function ProjectsPage() {
  return (
    <main id="main-content" className="relative z-10 pt-16 sm:pt-20">
      <ProjectsSection asPage />
    </main>
  );
}
