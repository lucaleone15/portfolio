import { motion } from 'motion/react';
import { ArrowRight01Icon } from '@hugeicons/core-free-icons';
import { Icon } from './Icon';
import { useLanguage } from '../context/LanguageContext';
import { Link, sectionPath } from '../router';
import { RevealHeadline, RevealWords, Signature } from './ContactExtras';
import { SiteFooter } from './SiteFooter';

/** The hero panel's red gradient, mirrored: bright at the top, nearly black at the bottom, so the
    white signature stands out and the page ends as it begins */
const CLOSING_PANEL =
  'radial-gradient(130% 110% at 22% 0%, #E0243F 0%, #C50E36 28%, #A80A2E 50%, #5E0518 78%, #2E0211 100%)';


/**
 * The end of every page: one red panel holding, from top to bottom, the contact invitation with a
 * button to the Contact page (left out on the Contact page itself), the footer, and the name
 * written very large.
 */
export function SiteClosing({ withContact = true, id }: { withContact?: boolean; id?: string }) {
  const { lang, t } = useLanguage();
  return (
    <section id={id} aria-label={lang === 'fr' ? 'Contact et pied de page' : 'Contact and footer'} className="relative z-10 px-3 sm:px-6 pt-10 sm:pt-16 pb-3 sm:pb-6 bg-[#F9F9FB] dark:bg-[#0A0A0C] transition-colors duration-300">
      <div
        data-on-accent
        style={{ background: CLOSING_PANEL }}
        className="relative overflow-hidden rounded-[1.75rem] sm:rounded-[2.5rem] text-white selection:bg-white! selection:text-[#C50E36]! [&_*:focus-visible]:outline-white"
      >
        {/* Same grain as the hero panel (finer and lighter on phones) */}
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <div className="paper-grain absolute inset-0 opacity-[0.5] sm:opacity-[0.8] max-sm:[background-size:150px_150px] mix-blend-overlay" />
          <div className="paper-grain paper-grain-fine absolute inset-0 opacity-[0.45] sm:opacity-[0.6] max-sm:[background-size:80px_80px] mix-blend-soft-light" />
        </div>
        <div className="relative max-w-7xl mx-auto px-6 sm:px-10 pt-14 sm:pt-20">
          {withContact && (
            <div className="pb-14 sm:pb-20 mb-8 border-b border-white/20">
              <h2 className="sr-only">{t('contact.title')}</h2>
              {/* One line from large screens up; the sentence and the button share the row below */}
              <RevealHeadline className="text-4xl sm:text-5xl lg:text-[clamp(3.5rem,5.6vw,5.25rem)] lg:whitespace-nowrap tracking-tight leading-[1.05] font-normal text-white/70">
                <RevealWords text={t('contact.talkPrefix')} />{' '}
                <RevealWords text={t('contact.talkHighlight')} delay={0.2} className="font-extrabold text-white" />
              </RevealHeadline>
              <div className="mt-6 sm:mt-8 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
                <motion.p
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.6, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  className="max-w-md text-base sm:text-xl leading-relaxed text-white/85"
                >
                  {lang === 'fr' ? 'Un projet, une collaboration ou un stage ? Écrivez-moi.' : 'A project, a collaboration or an internship? Get in touch.'}
                </motion.p>
                <Link
                  href={sectionPath(lang, 'contact')}
                  className="font-sans group self-start sm:self-auto shrink-0 inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm sm:text-base font-bold text-[#8E0A26] transition-[scale,background-color] hover:bg-white/90 active:scale-[0.97]"
                >
                  {lang === 'fr' ? 'Me contacter' : 'Contact me'}
                  <Icon icon={ArrowRight01Icon} className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </div>
            </div>
          )}
          <SiteFooter onAccent rule={false} />
          <div className="mt-10 sm:mt-14 -mb-[0.02em]">
            <Signature />
          </div>
        </div>
      </div>
    </section>
  );
}
