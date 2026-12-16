import { useLanguage } from '../context/LanguageContext';
import { homePath, Link } from '../router';

export interface Crumb {
  label: string;
  /** Omitted for the current page (always the last crumb) */
  href?: string;
}

/**
 * Breadcrumb trail at the top of every inner page: Home / … / current page. The same trail is
 * given to search engines as a BreadcrumbList (seo.ts).
 */
export function Breadcrumbs({ items, className = '' }: { items: Crumb[]; className?: string }) {
  const { lang } = useLanguage();
  const trail: Crumb[] = [{ label: lang === 'fr' ? 'Accueil' : 'Home', href: homePath(lang) }, ...items];
  return (
    <nav aria-label={lang === 'fr' ? 'Fil d’Ariane' : 'Breadcrumb'} className={className}>
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs sm:text-sm font-medium text-neutral-500 dark:text-[#A1A1AA]">
        {trail.map((crumb, i) => {
          const last = i === trail.length - 1;
          return (
            <li key={`${i}-${crumb.label}`} className="inline-flex items-center gap-2 min-w-0">
              {i > 0 && (
                <span className="text-neutral-300 dark:text-white/25" aria-hidden="true">
                  /
                </span>
              )}
              {last || !crumb.href ? (
                <span aria-current={last ? 'page' : undefined} className="truncate font-semibold text-neutral-900 dark:text-white">
                  {crumb.label}
                </span>
              ) : (
                <Link href={crumb.href} className="whitespace-nowrap transition-colors hover:text-[var(--accent)]">
                  {crumb.label}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
