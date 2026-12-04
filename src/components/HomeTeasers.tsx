import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight02Icon } from '@hugeicons/core-free-icons';
import { Icon } from './Icon';
import { useContact, useSite } from '../content/ContentContext';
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
  const contact = useContact();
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
          {/* Headline and sentence on the left; the round « Me contacter » sits on the right, its
              bottom on the headline's last line (below it on phones) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
            <div className="lg:col-span-7">
              <RevealHeadline className="mb-6 sm:mb-8 text-4xl sm:text-6xl md:text-7xl lg:text-[4.25rem] xl:text-7xl tracking-tight leading-[1.05] font-normal text-white/75">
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
            <div className="lg:col-span-5">
              <DraftCard href={sectionPath(lang, 'contact')} email={contact.email} />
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

/** Subjects the draft's « Objet » line types out, one after the other */
const SUBJECTS = {
  fr: ['Un site pour mon club', 'Un stage chez vous', 'Une collaboration', 'Une idée à vous présenter'],
  en: ['A site for my club', 'An internship', 'A collaboration', 'An idea to pitch'],
};

/** Types `items` one after the other, then erases them (reduced motion: the first one, still) */
function useTyped(items: string[]) {
  const reduce = useReducedMotion();
  const [state, setState] = useState({ i: 0, n: 0, erasing: false });
  useEffect(() => {
    if (reduce) return;
    const word = items[state.i % items.length];
    const done = !state.erasing && state.n === word.length;
    const empty = state.erasing && state.n === 0;
    const id = window.setTimeout(
      () =>
        setState((s) =>
          done ? { ...s, erasing: true } : empty ? { i: s.i + 1, n: 0, erasing: false } : { ...s, n: s.n + (s.erasing ? -1 : 1) },
        ),
      done ? 1600 : empty ? 300 : state.erasing ? 28 : 55,
    );
    return () => window.clearTimeout(id);
  }, [state, items, reduce]);
  return reduce ? items[0] : items[state.i % items.length].slice(0, state.n);
}

/**
 * The home page's call to write: a new message, already addressed, whose subject types itself
 * (a site, an internship, a collaboration…). The whole card leads to the Contact page; on hover
 * it rises, and its send button stretches out with its arrow.
 */
function DraftCard({ href, email }: { href: string; email: string }) {
  const { lang } = useLanguage();
  const subject = useTyped(SUBJECTS[lang]);
  const fr = lang === 'fr';
  const row = 'flex items-baseline gap-4 py-3.5 border-b border-black/[0.07]';
  const key = 'w-14 shrink-0 text-xs font-semibold text-neutral-400';
  return (
    <motion.div
      initial={{ opacity: 0, y: 40, rotate: 2 }}
      whileInView={{ opacity: 1, y: 0, rotate: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.9, delay: 0.3, ease: [0.23, 1, 0.32, 1] }}
    >
      <Link
        href={href}
        className="group block rounded-3xl bg-white text-neutral-900 p-6 sm:p-7 shadow-[0_30px_70px_-30px_rgba(0,0,0,0.55)] transition-[translate,box-shadow] duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] hover:-translate-y-1.5 hover:shadow-[0_40px_90px_-30px_rgba(0,0,0,0.65)]"
      >
        <div className="flex items-center justify-between pb-3">
          <span className="eyebrow text-neutral-400">{fr ? 'Nouveau message' : 'New message'}</span>
          <span aria-hidden="true" className="flex gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-neutral-200" />
            <span className="w-2.5 h-2.5 rounded-full bg-neutral-200" />
            <span className="w-2.5 h-2.5 rounded-full bg-[var(--accent-light)]" />
          </span>
        </div>
        <div className={row}>
          <span className={key}>{fr ? 'À' : 'To'}</span>
          <span className="min-w-0 truncate text-sm sm:text-base font-semibold">
            Luca Leone <span className="font-normal text-neutral-500">&lt;{email}&gt;</span>
          </span>
        </div>
        <div className={row}>
          <span className={key}>{fr ? 'Objet' : 'Subject'}</span>
          {/* Screen readers get the sentence once, not each keystroke */}
          <span aria-hidden="true" className="min-w-0 truncate text-sm sm:text-base font-semibold">
            {subject}
            <span className="inline-block w-[2px] h-[1.1em] -mb-[0.2em] ml-0.5 bg-[var(--accent-light)] motion-safe:animate-[caret_1s_steps(1)_infinite]" />
          </span>
          <span className="sr-only">{fr ? 'Votre projet, un stage ou une collaboration' : 'Your project, an internship or a collaboration'}</span>
        </div>
        {/* The body, still to write */}
        <div aria-hidden="true" className="pt-5 pb-7 space-y-2.5">
          <span className="block h-2 w-11/12 rounded-full bg-neutral-100" />
          <span className="block h-2 w-4/5 rounded-full bg-neutral-100" />
          <span className="block h-2 w-3/5 rounded-full bg-neutral-100" />
        </div>
        <span className="font-syne inline-flex items-center gap-2 h-12 pl-6 pr-5 rounded-full bg-[#0A0A0C] text-white text-sm font-bold transition-[background-color,padding] duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:bg-[var(--accent-light)] group-hover:pr-7">
          {fr ? 'Écrire le message' : 'Write the message'}
          <Icon icon={ArrowRight02Icon} className="w-4 h-4 transition-transform duration-500 group-hover:translate-x-1.5" />
        </span>
      </Link>
    </motion.div>
  );
}
