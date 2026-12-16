import { motion } from 'motion/react';
import { ArrowRight02Icon } from '@hugeicons/core-free-icons';
import { Icon } from './Icon';
import { useSite } from '../content/ContentContext';
import { useLanguage } from '../context/LanguageContext';
import { Link, sectionPath } from '../router';

const EASE = [0.16, 1, 0.3, 1] as const;

/** A section header like the others on the home page */
function TeaserHeader({ title, onAccent = false }: { title: string; onAccent?: boolean }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6, ease: EASE }}
      className={`flex items-baseline gap-3.5 border-b pb-6 mb-12 ${onAccent ? 'border-white/20' : 'border-black/[0.08] dark:border-white/[0.08]'}`}
    >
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
        <TeaserHeader title={t('about.title')} />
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
              className="glass font-sans group inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold text-neutral-900 dark:text-white cursor-pointer active:scale-[0.97]"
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
