import { useRef, type PointerEvent } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react';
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
          {/* Headline and sentence on the left; the round « Me contacter » on the right, level
              with them (below on phones) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            <div className="lg:col-span-9">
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
                className="text-lg sm:text-2xl leading-relaxed text-white/85"
              >
                {lang === 'fr' ? 'Un projet, une collaboration ou un stage ? Écrivez-moi.' : 'A project, a collaboration or an internship? Get in touch.'}
              </motion.p>
            </div>
            <div className="lg:col-span-3 flex lg:justify-end">
              <InkButton href={sectionPath(lang, 'contact')} label={lang === 'fr' ? 'Me contacter' : 'Contact me'} />
            </div>
          </div>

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
 * The home page's « Me contacter »: a white disc. On hover, ink spreads from the exact point
 * where the pointer came in (and drains back out where it leaves), while the label's letters
 * roll up one after the other, in white. The disc leans a little towards the pointer.
 * Reduced motion: the ink simply appears, no roll, no lean.
 */
function InkButton({ href, label }: { href: string; label: string }) {
  const ref = useRef<HTMLAnchorElement>(null);
  const inkRef = useRef<HTMLSpanElement>(null);
  const reduce = useReducedMotion();
  const x = useSpring(useMotionValue(0), { stiffness: 200, damping: 16, mass: 0.6 });
  const y = useSpring(useMotionValue(0), { stiffness: 200, damping: 16, mass: 0.6 });
  // The ink's centre follows the pointer's way in and out
  const place = (e: PointerEvent) => {
    if (!ref.current || !inkRef.current) return;
    const r = ref.current.getBoundingClientRect();
    inkRef.current.style.left = `${e.clientX - r.left}px`;
    inkRef.current.style.top = `${e.clientY - r.top}px`;
  };
  const lean = (e: PointerEvent) => {
    if (reduce || e.pointerType !== 'mouse' || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * 0.22);
    y.set((e.clientY - (r.top + r.height / 2)) * 0.22);
  };
  const leave = (e: PointerEvent) => {
    place(e);
    x.set(0);
    y.set(0);
  };
  const roll = 'transition-transform duration-500 ease-[cubic-bezier(0.65,0,0.35,1)] group-hover:-translate-y-full group-focus-visible:-translate-y-full motion-reduce:transition-none';
  return (
    <motion.div
      initial={reduce ? false : { scale: 0.6, opacity: 0 }}
      whileInView={{ scale: 1, opacity: 1 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ type: 'spring', stiffness: 220, damping: 18, delay: 0.4 }}
    >
      <motion.div style={{ x, y }}>
        <Link
          ref={ref}
          href={href}
          aria-label={label}
          onPointerEnter={place}
          onPointerMove={lean}
          onPointerLeave={leave}
          className="font-syne group relative isolate grid place-items-center w-44 h-44 sm:w-52 sm:h-52 rounded-full overflow-hidden bg-white text-[var(--accent-light)] text-base sm:text-lg font-bold cursor-pointer shadow-[0_24px_50px_-22px_rgba(0,0,0,0.55)] active:scale-[0.97] transition-[scale] duration-200"
        >
          {/* The ink: centred at the way in (the middle for the keyboard), grows to cover the disc */}
          <span
            ref={inkRef}
            aria-hidden="true"
            className="absolute left-1/2 top-1/2 -z-10 w-0 h-0 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#0A0A0C] transition-[width,height] duration-700 ease-[cubic-bezier(0.65,0,0.35,1)] group-hover:w-[220%] group-hover:h-[220%] group-focus-visible:w-[220%] group-focus-visible:h-[220%] motion-reduce:transition-none"
          />
          {/* The label: each letter rolls up and comes back in white from below */}
          <span aria-hidden="true" className="flex overflow-hidden leading-[1.3]">
            {Array.from(label).map((c, i) => {
              const ch = c === ' ' ? '\u00a0' : c;
              return (
                <span key={i} className={`relative ${roll}`} style={{ transitionDelay: `${i * 22}ms` }}>
                  {ch}
                  <span className="absolute left-0 top-full text-white">{ch}</span>
                </span>
              );
            })}
          </span>
        </Link>
      </motion.div>
    </motion.div>
  );
}
