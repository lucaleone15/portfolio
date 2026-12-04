import { AboutSection } from '../AboutSection';

/** /a-propos, /en/about */
export function AboutPage() {
  return (
    <main id="main-content" className="relative z-10 pt-16 sm:pt-20">
      <AboutSection asPage />
    </main>
  );
}
