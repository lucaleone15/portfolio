import { motion } from 'motion/react';
import { ArrowRight02Icon } from '@hugeicons/core-free-icons';
import { Icon } from './Icon';
import { useSite } from '../content/ContentContext';
import { useLanguage } from '../context/LanguageContext';
import { Link, sectionPath } from '../router';
import { RevealHeadline, RevealWords, Signature } from './ContactExtras';
import { SiteFooter } from './SiteFooter';

const EASE = [0.16, 1, 0.3, 1] as const;

/** A section header like the others on the home page: index number + title */
function TeaserHeader({ index, title, onAccent = false }: { index: string; title: string; onAccent?: boolean }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6, ease: EASE }}
      className={`flex items-baseline gap-3.5 border-b pb-6 mb-12 ${onAccent ? 'border-white/20' : 'border-black/[0.08] dark:border-white/[0.08]'}`}
    >
      <span className={`index-number text-2xl sm:text-3xl ${onAccent ? 'text-white/70' : 'text-neutral-500 dark:text-white/40'}`}>{index}</span>
      <h2 className={`text-3xl sm:text-4xl lg:text-5xl tracking-tight font-extrabold ${onAccent ? 'text-white' : 'text-neutral-900 dark:text-white'}`}>{title}</h2>
    </motion.div>
  );
}

/** "**…**" marks in the bio, in bold */
function marked(text: string) {
  return text.split(/\*\*(.+?)\*\*/g).map((piece, i) => (i % 2 ? <strong key={i} className="font-bold text-neutral-900 dark:text-white">{piece}</strong> : piece));
}

/** Home: the portrait, the quote and the bio's first paragraph, leading to the About page */
export function AboutTeaser() {
  const { lang, t } = useLanguage();
  const { bio, quote } = useSite().about;
  const first = bio.split('\n\n')[0] ?? '';

  return (
    <section id="a-propos" className="relative py-20 sm:py-28 bg-[#F9F9FB] dark:bg-[#0A0A0C] transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6 sm:px-10">
        <TeaserHeader index={t('about.index')} title={t('about.title')} />
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-14 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.5, ease: EASE }}
            className="md:col-span-5 lg:col-span-4"
          >
            {/* Same framing as the About page's portrait */}
            <div className="relative rounded-2xl overflow-hidden bg-neutral-200 dark:bg-[#141416] aspect-[4/5] max-w-xs sm:max-w-sm md:max-w-none w-full shadow-2xl">
              <img
                src="/photo.webp"
                alt={lang === 'fr' ? 'Portrait de Luca Leone' : 'Portrait of Luca Leone'}
                width="448"
                height="560"
                loading="lazy"
                decoding="async"
                className="absolute left-1/2 -translate-x-1/2 top-[-16.7%] h-[166.7%] w-auto max-w-none"
              />
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.5, delay: 0.1, ease: EASE }}
            className="md:col-span-7 lg:col-span-8 space-y-6"
          >
            {quote && (
              <blockquote className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight leading-[1.18] text-[var(--accent)]">
                <span aria-hidden="true">{lang === 'fr' ? '« ' : '“'}</span>
                {quote}
                <span aria-hidden="true">{lang === 'fr' ? ' »' : '”'}</span>
              </blockquote>
            )}
            <p className="max-w-2xl text-base sm:text-lg leading-relaxed text-neutral-700 dark:text-[#D4D4D8]">{marked(first)}</p>
            <Link
              href={sectionPath(lang, 'a-propos')}
              className="glass font-syne group inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold text-neutral-900 dark:text-white cursor-pointer active:scale-[0.97]"
            >
              {lang === 'fr' ? 'En savoir plus' : 'Learn more'}
              <Icon icon={ArrowRight02Icon} className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/**
 * Home: the red contact sheet, short. The headline and one button to the Contact page (the form
 * lives there), then the site's footer and signature.
 */
export function ContactTeaser() {
  const { lang, t } = useLanguage();
  return (
    <section id="contact" className="relative pt-6 sm:pt-10 bg-[#F9F9FB] dark:bg-[#0A0A0C] transition-colors duration-300">
      <div
        data-on-accent
        className="relative overflow-hidden rounded-t-[2rem] sm:rounded-t-[3rem] bg-[var(--accent-light)] text-white pt-16 sm:pt-24 pb-20 sm:pb-28 selection:bg-white! selection:text-[var(--accent-light)]! [&_*:focus-visible]:outline-white"
      >
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <div className="absolute -top-1/3 -right-1/4 w-[70vw] h-[70vw] rounded-full bg-[radial-gradient(closest-side,rgba(255,255,255,0.14),transparent)]" />
          <div className="absolute -bottom-1/3 -left-1/4 w-[70vw] h-[70vw] rounded-full bg-[radial-gradient(closest-side,rgba(0,0,0,0.22),transparent)]" />
          <div className="paper-grain absolute inset-0 opacity-[0.08] mix-blend-overlay" />
        </div>
        <div className="relative max-w-7xl mx-auto px-6 sm:px-10">
          <TeaserHeader index={t('contact.index')} title={t('contact.title')} onAccent />
          <RevealHeadline className="mb-6 sm:mb-8 text-4xl sm:text-6xl md:text-7xl lg:text-8xl tracking-tight leading-[1.05] font-normal text-white/75">
            <span className="block">
              <RevealWords text={t('contact.talkPrefix')} />
            </span>
            <span className="block">
              <RevealWords text={t('contact.talkHighlight')} delay={0.2} className="font-extrabold text-white" />
            </span>
          </RevealHeadline>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.6, delay: 0.3, ease: EASE }}
            className="mb-10 sm:mb-12 text-lg sm:text-2xl leading-relaxed text-white/85"
          >
            {lang === 'fr' ? 'Un projet, une collaboration ou un stage ? Écrivez-moi.' : 'A project, a collaboration or an internship? Get in touch.'}
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.6, delay: 0.45, ease: EASE }}
          >
            <MonogramLink href={sectionPath(lang, 'contact')} label={lang === 'fr' ? 'Me contacter' : 'Contact me'} />
          </motion.div>

          <div className="mt-20 sm:mt-28">
            <SiteFooter onAccent />
          </div>
          <div className="mt-12 sm:mt-16 -mb-20 sm:-mb-28">
            <Signature />
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * The home page's « Me contacter », built on the site's LL monogram: at rest the two Ls sit
 * together beside the label, as in the logo. On hover (or keyboard focus) they slide apart to
 * opposite corners and frame the label, like brackets, while it moves to the middle.
 */
function MonogramLink({ href, label }: { href: string; label: string }) {
  const move =
    'absolute border-white transition-[left,top,bottom,width,height,border-width] duration-500 ease-[cubic-bezier(0.77,0,0.175,1)] motion-reduce:transition-none';
  return (
    <Link
      href={href}
      className="group relative inline-flex items-center h-20 sm:h-24 pl-[4.25rem] sm:pl-[4.75rem] pr-8 sm:pr-10 cursor-pointer outline-offset-8"
    >
      {/* Bottom-left L, then the top-right L (the logo's right L, turned 180°) */}
      <span
        aria-hidden="true"
        className={`${move} left-0 bottom-[calc(50%-1.375rem)] sm:bottom-[calc(50%-1.5rem)] w-[23px] sm:w-[25px] h-11 sm:h-12 border-l-[9px] border-b-[9px] sm:border-l-[10px] sm:border-b-[10px] group-hover:bottom-0 group-hover:w-10 group-hover:h-full group-hover:border-l-4 group-hover:border-b-4 group-focus-visible:bottom-0 group-focus-visible:w-10 group-focus-visible:h-full group-focus-visible:border-l-4 group-focus-visible:border-b-4`}
      />
      <span
        aria-hidden="true"
        className={`${move} left-[21px] sm:left-[23px] top-[calc(50%-1.375rem)] sm:top-[calc(50%-1.5rem)] w-[23px] sm:w-[25px] h-11 sm:h-12 border-t-[9px] border-r-[9px] sm:border-t-[10px] sm:border-r-[10px] group-hover:top-0 group-hover:left-[calc(100%-2.5rem)] group-hover:w-10 group-hover:h-full group-hover:border-t-4 group-hover:border-r-4 group-focus-visible:top-0 group-focus-visible:left-[calc(100%-2.5rem)] group-focus-visible:w-10 group-focus-visible:h-full group-focus-visible:border-t-4 group-focus-visible:border-r-4`}
      />
      <span className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white transition-transform duration-500 ease-[cubic-bezier(0.77,0,0.175,1)] group-hover:-translate-x-4 group-focus-visible:-translate-x-4 motion-reduce:transition-none">
        {label}
      </span>
    </Link>
  );
}
