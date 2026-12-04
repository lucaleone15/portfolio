import { useContact } from '../content/ContentContext';
import { useLanguage } from '../context/LanguageContext';
import { formatDate, siteDates } from '../content/pageDates';
import { Link, privacyPath, sectionPath } from '../router';
import { Signature } from './ContactExtras';

/**
 * The site's footer, on every page. `onAccent`: inside the red contact sheet (home and Contact),
 * white on the accent; otherwise on the page's own background, grey with accent hovers.
 * Phones: brand, then links (each kept on one line, wrapping as whole items), then "back to top"
 * on its own line. Wider screens: one row.
 */
export function SiteFooter({ onAccent = false, rule = true }: { onAccent?: boolean; rule?: boolean }) {
  const contact = useContact();
  const { lang, t } = useLanguage();
  const tone = onAccent
    ? {
        wrap: 'border-white/20 text-white/80',
        strong: 'text-white hover:text-white/80',
        dot: 'text-[#0A0A0C]',
        link: 'hover:text-white',
        sep: 'text-white/50',
        top: 'text-white hover:text-white/70',
      }
    : {
        wrap: 'border-black/10 dark:border-white/10 text-neutral-500 dark:text-[#A1A1AA]',
        strong: 'text-neutral-900 dark:text-white hover:text-[var(--accent)]',
        dot: 'text-[var(--accent)]',
        link: 'hover:text-[var(--accent)]',
        sep: 'text-neutral-300 dark:text-neutral-600',
        top: 'text-neutral-900 dark:text-white hover:text-[var(--accent)]',
      };
  const link = `whitespace-nowrap font-medium transition-colors ${tone.link}`;

  return (
    <footer className={`${rule ? 'pt-8 border-t' : ''} flex flex-col items-center gap-5 text-xs sm:flex-row sm:flex-wrap sm:justify-between ${tone.wrap}`}>
      <div className="flex items-center gap-2 whitespace-nowrap">
        {/* The author's page */}
        <Link href={sectionPath(lang, 'a-propos')} rel="author" className={`font-bold inline-flex items-baseline transition-colors ${tone.strong}`}>
          Luca Leone<span className={`font-bold ${tone.dot}`}>.</span>
        </Link>
        {/* Year may differ between build time and visit: not a real mismatch */}
        <span className="font-medium" suppressHydrationWarning>© {new Date().getFullYear()}</span>
        <span className={tone.sep}>·</span>
        <a href="https://heig-vd.ch/" target="_blank" rel="noopener noreferrer" className={link}>
          HEIG-VD
        </a>
      </div>
      <nav aria-label={lang === 'fr' ? 'Pied de page' : 'Footer'} className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
        <Link href={sectionPath(lang, 'projets')} className={link}>
          {t('nav.projects')}
        </Link>
        <Link href={sectionPath(lang, 'a-propos')} className={link}>
          {t('nav.about')}
        </Link>
        {!onAccent && (
          <Link href={sectionPath(lang, 'contact')} className={link}>
            {t('nav.contact')}
          </Link>
        )}
        <a href={contact.linkedin} target="_blank" rel="noopener noreferrer" className={link}>
          LinkedIn
        </a>
        {contact.github && (
          <a href={contact.github} target="_blank" rel="noopener noreferrer" className={link}>
            GitHub
          </a>
        )}
        <Link href={privacyPath(lang)} className={link}>
          {lang === 'fr' ? 'Confidentialité' : 'Privacy'}
        </Link>
      </nav>
      {/* Last real update of the page (git, at build time) */}
      <p className="whitespace-nowrap font-medium">
        {lang === 'fr' ? 'Mis à jour le ' : 'Updated '}
        <time dateTime={siteDates().modified}>{formatDate(siteDates().modified, lang)}</time>
      </p>
      <button
        type="button"
        onClick={() =>
          window.scrollTo({
            top: 0,
            behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
          })
        }
        className={`font-syne whitespace-nowrap inline-flex items-center gap-1.5 font-bold transition-colors cursor-pointer ${tone.top}`}
      >
        {lang === 'fr' ? 'Retour en haut' : 'Back to top'} ↑
      </button>
    </footer>
  );
}

/** The footer below a page that has none of its own (projects, About, a project, privacy).
    No rule of its own: the page above already ends on one, or on enough space. */
export function PageFooter() {
  return (
    <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-10 pt-12 overflow-hidden">
      <SiteFooter rule={false} />
      <div className="mt-12 sm:mt-16">
        <Signature onAccent={false} />
      </div>
    </div>
  );
}
