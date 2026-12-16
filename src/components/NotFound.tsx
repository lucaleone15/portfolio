import { motion } from 'motion/react';
import { ArrowRight01Icon } from '@hugeicons/core-free-icons';
import { Icon } from './Icon';
import { useLanguage } from '../context/LanguageContext';
import { homePath, Link, sectionPath } from '../router';

/** The hero's red, mirrored: bright at the top left, nearly black at the bottom */
const PANEL =
  'radial-gradient(130% 110% at 22% 0%, #E0243F 0%, #C50E36 28%, #A80A2E 50%, #5E0518 78%, #2E0211 100%)';

const EASE = [0.16, 1, 0.3, 1] as const;

/**
 * 404 (served with a real 404 status by server/index.ts): one red panel like the rest of the
 * site, a giant « 404 » behind the message, and two ways back.
 */
export function NotFound() {
  const { lang } = useLanguage();
  const fr = lang === 'fr';
  return (
    <main id="main-content" className="relative z-10 min-h-[100dvh] flex px-3 sm:px-6 pt-24 sm:pt-28 pb-3 sm:pb-6">
      <div
        data-on-accent
        style={{ background: PANEL }}
        className="relative flex-1 flex items-end overflow-hidden rounded-[1.75rem] sm:rounded-[2.5rem] text-white selection:bg-white! selection:text-[#C50E36]! [&_*:focus-visible]:outline-white"
      >
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <div className="paper-grain absolute inset-0 opacity-[0.5] sm:opacity-[0.8] max-sm:[background-size:150px_150px] mix-blend-overlay" />
          <div className="paper-grain paper-grain-fine absolute inset-0 opacity-[0.45] sm:opacity-[0.6] max-sm:[background-size:80px_80px] mix-blend-soft-light" />
        </div>

        {/* The number, very large and faint, bleeding off the top right */}
        <span
          aria-hidden="true"
          className="pointer-events-none select-none absolute -top-[0.12em] -right-[0.04em] font-extrabold leading-none tracking-[-0.06em] text-white/[0.09] text-[clamp(12rem,42vw,34rem)]"
        >
          404
        </span>

        <div className="relative w-full max-w-7xl mx-auto px-6 sm:px-10 py-12 sm:py-16 lg:py-20">
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: EASE }} className="max-w-2xl">
            <p className="mb-4 text-sm sm:text-base font-semibold text-white/70">{fr ? 'Erreur 404' : 'Error 404'}</p>
            <h1 className="text-5xl sm:text-7xl lg:text-8xl font-extrabold tracking-[-0.035em] leading-[1.02]">
              {fr ? 'Sortie de piste' : 'Off track'}
              <span className="text-[#FF2E55]">.</span>
            </h1>
            <p className="mt-6 max-w-lg text-lg sm:text-xl leading-relaxed text-white/85">
              {fr ? 'Cette page n’existe pas, ou plus. Le reste du site est juste à côté.' : 'This page doesn’t exist, or no longer does. The rest of the site is right here.'}
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <Link
                href={homePath(lang)}
                className="group inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm sm:text-base font-bold text-[#8E0A26] transition-[scale,background-color] hover:bg-white/90 active:scale-[0.97]"
              >
                {fr ? 'Retour à l’accueil' : 'Back to the home page'}
                <Icon icon={ArrowRight01Icon} className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
              <Link
                href={sectionPath(lang, 'projets')}
                className="inline-flex items-center rounded-full border border-white/50 px-7 py-3.5 text-sm sm:text-base font-bold text-white transition-colors hover:bg-white/10 hover:border-white"
              >
                {fr ? 'Voir les projets' : 'See the projects'}
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </main>
  );
}
