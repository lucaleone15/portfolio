import { useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { ArrowRight02Icon } from '@hugeicons/core-free-icons';
import { Icon } from './Icon';
import { useFeaturedProjects } from '../content/ContentContext';
import { Link, sectionPath } from '../router';
import { ProjectCard } from './ProjectCard';
import { useLanguage } from '../context/LanguageContext';

/** Home: the featured projects and a link to all of them (the Projects page has its own list) */
export function ProjectsSection() {
  const { lang, t } = useLanguage();
  const currentProjects = useFeaturedProjects();

  // Mobile stack: as the next card slides over, the covered one recedes a little (scale only:
  // what still shows of it stays fully readable).
  // GSAP is loaded on demand; desktop and reduced motion keep the plain grid.
  const gridRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let cleanup: (() => void) | undefined;
    let cancelled = false;
    Promise.all([import('gsap'), import('gsap/ScrollTrigger')]).then(([{ default: gsap }, { ScrollTrigger }]) => {
      if (cancelled || !gridRef.current) return;
      gsap.registerPlugin(ScrollTrigger);
      const ctx = gsap.context(() => {
        const mm = gsap.matchMedia();
        mm.add('(max-width: 767px) and (prefers-reduced-motion: no-preference)', () => {
          const cards = gsap.utils.toArray<HTMLElement>('[data-stack-card]');
          cards.slice(0, -1).forEach((card, i) => {
            gsap.to(card.querySelector('[data-stack-inner]'), {
              scale: 0.94,
              ease: 'none',
              scrollTrigger: { trigger: cards[i + 1], start: 'top bottom', end: 'top 76px', scrub: true },
            });
          });
        });
        return () => mm.revert();
      }, gridRef);
      cleanup = () => ctx.revert();
    });
    return () => {
      cancelled = true;
      cleanup?.();
    };
  }, [currentProjects, lang]);

  return (
    <section id="projets" className="py-20 sm:py-28 border-b border-black/[0.06] dark:border-white/[0.06] bg-[#F9F9FB] dark:bg-[#0A0A0C] transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6 sm:px-10">
        {/* Section Header: Index "01" + "Projects" + the link to all of them */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-wrap items-center justify-between gap-4 border-b border-black/[0.08] dark:border-white/[0.08] pb-6 mb-12"
        >
          <div className="flex items-baseline gap-3.5">
            <span className="index-number text-2xl sm:text-3xl text-neutral-500 dark:text-white/40">
              {t('projects.index')}
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl text-neutral-900 dark:text-white tracking-tight font-extrabold">
              {t('projects.title')}
            </h2>
          </div>

          <AllProjectsLink className="hidden sm:inline-flex" />
        </motion.div>

        {/* Project Cards Grid with staggered scroll reveal */}
        <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          {currentProjects.map((project, idx) => (
            <motion.div
              key={project.id}
              // Rises and fades in without scaling: scaled text renders soft while it moves
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{
                duration: 0.5,
                delay: (idx % 2) * 0.12,
                ease: [0.16, 1, 0.3, 1]
              }}
              // Mobile: cards stick under the header and the next one slides over (stack)
              data-stack-card
              className="sticky top-[76px] md:static"
            >
              <div data-stack-inner className="origin-top bg-[#F9F9FB] dark:bg-[#0A0A0C] pb-2">
                <ProjectCard project={project} />
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <AllProjectsLink />
        </div>
      </div>
    </section>
  );
}

/** « Voir tous les projets → », to the Projects page */
function AllProjectsLink({ className = 'inline-flex' }: { className?: string }) {
  const { lang } = useLanguage();
  return (
    <Link
      href={sectionPath(lang, 'projets')}
      className={`glass font-syne group px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold text-neutral-900 dark:text-white items-center gap-2 cursor-pointer active:scale-[0.97] ${className}`}
    >
      {lang === 'fr' ? 'Voir tous les projets' : 'See all projects'}
      <Icon icon={ArrowRight02Icon} className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
    </Link>
  );
}
