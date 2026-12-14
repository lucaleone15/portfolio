import { motion } from 'motion/react';
import { ArrowRight02Icon } from '@hugeicons/core-free-icons';
import { Icon } from './Icon';
import { useSite } from '../content/ContentContext';
import { useLanguage } from '../context/LanguageContext';
import { Link, sectionPath } from '../router';
import { ContactOrb } from './ContactOrb';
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
            <div className="relative rounded-2xl overflow-hidden bg-neutral-200 dark:bg-[#141416] aspect-[4/5] sm:max-w-sm md:max-w-none w-full shadow-2xl">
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
/** The hero panel's red gradient, mirrored: the bright centre top-left, so the page ends as it begins */
const CONTACT_PANEL =
  'radial-gradient(120% 95% at 22% 0%, #D81A3B 0%, #C50E36 26%, #A80A2E 50%, #5E0518 80%, #2E0211 100%)';

export function ContactTeaser() {
  const { lang, t } = useLanguage();
  return (
    <section id="contact" className="relative pt-6 sm:pt-10 bg-[#F9F9FB] dark:bg-[#0A0A0C] transition-colors duration-300">
      <div
        data-on-accent
        style={{ background: CONTACT_PANEL }}
        className="relative overflow-hidden rounded-t-[2rem] sm:rounded-t-[3rem] bg-[var(--accent-light)] text-white pt-16 sm:pt-24 pb-20 sm:pb-28 selection:bg-white! selection:text-[var(--accent-light)]! [&_*:focus-visible]:outline-white"
      >
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          {/* Same grain as the hero panel (lighter tiles on phones) */}
          <div className="paper-grain absolute inset-0 opacity-[0.5] sm:opacity-[0.8] max-sm:[background-size:150px_150px] mix-blend-overlay" />
          <div className="paper-grain paper-grain-fine absolute inset-0 opacity-[0.45] sm:opacity-[0.6] max-sm:[background-size:80px_80px] mix-blend-soft-light" />
        </div>
        <div className="relative max-w-7xl mx-auto px-6 sm:px-10">
          <TeaserHeader index={t('contact.index')} title={t('contact.title')} onAccent />
          {/* Headline and sentence on the left; the « Me contacter » ball on the right, level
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
            <div className="lg:col-span-3 flex justify-start lg:justify-end">
              <ContactOrb href={sectionPath(lang, 'contact')} label={lang === 'fr' ? 'Me contacter' : 'Contact me'} />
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
