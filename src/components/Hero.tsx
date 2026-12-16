import { PointerEvent, ReactNode, RefObject, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useSpring } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import { HeroBandeau } from './HeroBandeau';
import { Link, sectionPath } from '../router';
import { introPending, onIntroLifted } from './IntroCurtain';
import { useSite } from '../content/ContentContext';
import { useEditAttrs, useEditing } from '../content/edit';

/*
 * The home hero: a red panel under the nav, aligned with it, carrying the headline very large.
 * Mouse: the letters around the pointer swap weights (the lens) and the gradient's bright centre
 * slides towards it. Phones: left-aligned, larger, no small word left alone on a line.
 * The words are content (content/site.json → hero); in the admin preview they edit in place.
 */

const ROTATE_EVERY_MS = 2600;
const EASE = [0.16, 1, 0.3, 1] as const;
const EASE_IN_OUT = [0.77, 0, 0.175, 1] as const;

/**
 * Rotating last words of the headline (from sm up). Only the current word is in the DOM (the
 * outgoing one just while it leaves), so the h1 reads as one sentence for search engines and
 * screen readers. The incoming word rises from below its mask; the outgoing one exits upward.
 */
function RotatingWords({
  words,
  running,
  suffix = '',
  renderWord,
}: {
  words: string[];
  running: boolean;
  key?: string;
  /** Text glued to the word (the full stop), so it moves with it */
  suffix?: string;
  renderWord: (word: string) => ReactNode;
}) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (!running || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = window.setInterval(() => setIndex((i) => (i + 1) % words.length), ROTATE_EVERY_MS);
    return () => window.clearInterval(id);
  }, [running, words.length]);

  return (
    <span className="relative inline-grid align-bottom overflow-hidden pb-[0.1em] -mb-[0.1em]">
      {/* popLayout: the outgoing word leaves the layout while it exits, so the line is always
          as wide as the current word */}
      <AnimatePresence initial={false} mode="popLayout">
        <motion.span
          key={words[index]}
          initial={{ y: '105%', opacity: 0 }}
          animate={{ y: '0%', opacity: 1 }}
          exit={{ y: '-105%', opacity: 0 }}
          transition={{ duration: 0.7, ease: EASE_IN_OUT }}
          className="col-start-1 row-start-1 whitespace-nowrap font-extrabold text-white"
        >
          {renderWord(`${words[index]}${suffix}`)}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

/** Phones: the outcome flows after « en » and is swapped by a fade (a sliding mask can't clip
    text that wraps). « en » and the first word stay together, so « en » is never left alone. */
function MobileOutcome({ joiner, words, running, soft }: { joiner: string; words: string[]; running: boolean; soft: string; key?: string }) {
  const [index, setIndex] = useState(0);
  useEffect(() => {
    if (!running || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = window.setInterval(() => setIndex((i) => (i + 1) % words.length), ROTATE_EVERY_MS);
    return () => window.clearInterval(id);
  }, [running, words.length]);
  const [first, ...rest] = words[index].split(' ');
  return (
    <span className="grid min-h-[2.1em]">
      {/* Both words share one cell: the new one sharpens in while the old one blurs out */}
      <AnimatePresence initial={false}>
        <motion.span
          key={words[index]}
          initial={{ opacity: 0, y: '0.3em', filter: 'blur(8px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          exit={{ opacity: 0, y: '-0.3em', filter: 'blur(8px)' }}
          transition={{ duration: 0.6, ease: EASE }}
          className="col-start-1 row-start-1"
        >
          <span className="whitespace-nowrap">
            <span className={soft}>{joiner} </span>
            <span className="font-extrabold">{first}</span>
          </span>
          {rest.length > 0 && <span className="font-extrabold"> {rest.join(' ')}</span>}
          <span className="font-extrabold">.</span>
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

/** Each letter in its own span, carrying its base weight and opacity for the lens */
function Letters({ text, weight, alpha }: { text: string; weight: number; alpha: number }) {
  return (
    <>
      {Array.from(text).map((c, i) =>
        c === ' ' ? (
          ' '
        ) : (
          <span key={i} data-l="" data-w={weight} data-a={alpha}>
            {c}
          </span>
        ),
      )}
    </>
  );
}

const SOFT = 'text-white/70';
const SOFT_ALPHA = 0.7;

/**
 * The page's single <h1>. Name, field and school stay in it for search engines and screen
 * readers (the name is visible in the logo).
 * Phones: left-aligned and large; the last word before the accent stays with it (« des idées »)
 * and « en » with the outcome's first word; the outcome has a two-line box, so nothing below
 * jumps when it changes.
 * From sm up: two lines sized so the longest outcome stays on one line; letters in spans for
 * the lens.
 */
function Headline({ running }: { running: boolean }) {
  const { lang } = useLanguage();
  const { hero } = useSite();
  const edit = useEditAttrs();
  const beforeWords = hero.headline.before.split(' ');
  const lastBefore = beforeWords.pop();
  return (
    <h1 className="font-normal">
      <span className="sr-only">
        {lang === 'fr' ? 'Luca Leone, designer et développeur web, étudiant en ingénierie des médias à la HEIG-VD (Vaud) — ' : 'Luca Leone, web designer and developer, Media Engineering student at HEIG-VD (Vaud) — '}
      </span>
      {/* Phones */}
      <span className="sm:hidden block font-serif text-white leading-[1.04] tracking-[-0.04em] text-[clamp(2.4rem,11vw,3.4rem)]">
        <span {...edit('hero.headline')} className="block">
          <span className={SOFT}>{beforeWords.join(' ')} </span>
          <span className="whitespace-nowrap">
            <span className={SOFT}>{lastBefore} </span>
            <span {...edit('hero.headline.accent')} className="font-extrabold">
              {hero.headline.accent}
            </span>
          </span>
        </span>
        <span {...edit('hero.outcomes')} className="block">
          <MobileOutcome key={lang} joiner={hero.headline.joiner} words={hero.outcomes} running={running} soft={SOFT} />
        </span>
      </span>
      {/* From sm up */}
      <span className="hidden sm:block font-serif text-white leading-[1.04] tracking-[-0.04em] whitespace-nowrap sm:text-[calc((100vw-7rem)/12.6)] lg:text-[min(10rem,calc((100vw-7rem)/12.6))]">
        <span {...edit('hero.headline')} className="block">
          <span className={SOFT}>
            <Letters text={`${hero.headline.before} `} weight={400} alpha={SOFT_ALPHA} />
          </span>
          <span {...edit('hero.headline.accent')} className="font-extrabold">
            <Letters text={hero.headline.accent} weight={800} alpha={1} />
          </span>
        </span>
        <span {...edit('hero.outcomes')} className="block">
          <span className={SOFT}>
            <Letters text={`${hero.headline.joiner} `} weight={400} alpha={SOFT_ALPHA} />
          </span>
          <RotatingWords
            key={lang}
            words={hero.outcomes}
            running={running}
            suffix="."
            renderWord={(w) => <Letters text={w} weight={800} alpha={1} />}
          />
        </span>
      </span>
    </h1>
  );
}

/**
 * The lens: around the pointer, the headline's letters swap weights — the light ones turn
 * extra-bold (and fully white), the bold ones turn thin — and settle back smoothly when it
 * moves on. Mouse only, not under reduced motion. One rAF loop, reads all positions before
 * writing any style.
 */
const LENS_RADIUS = 300;
function useLens(root: RefObject<HTMLElement | null>) {
  const pointer = useRef<{ x: number; y: number } | null>(null);
  const mix = useRef(new WeakMap<Element, number>());
  const raf = useRef(0);
  const enabled = useRef(false);
  useEffect(() => {
    enabled.current = window.matchMedia('(pointer: fine)').matches && !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    return () => cancelAnimationFrame(raf.current);
  }, []);

  const loop = () => {
    raf.current = 0;
    const el = root.current;
    if (!el) return;
    const p = pointer.current;
    const nodes = Array.from(el.querySelectorAll('[data-l]')) as HTMLElement[];
    const targets = nodes.map((n) => {
      if (!p) return 0;
      const r = n.getBoundingClientRect();
      if (!r.width) return 0;
      const d = Math.hypot(r.left + r.width / 2 - p.x, (r.top + r.height / 2 - p.y) * 1.25);
      const t = Math.max(0, 1 - d / LENS_RADIUS);
      return t * t * (3 - 2 * t);
    });
    let moving = false;
    nodes.forEach((n, i) => {
      const was = mix.current.get(n) ?? 0;
      let v = was + (targets[i] - was) * 0.16;
      if (Math.abs(v - targets[i]) < 0.003) v = targets[i];
      else moving = true;
      mix.current.set(n, v);
      if (v === 0) {
        n.style.removeProperty('font-weight');
        n.style.removeProperty('color');
        return;
      }
      const base = Number(n.dataset.w);
      const other = base >= 700 ? 200 : 800;
      n.style.fontWeight = String(Math.round(base + (other - base) * v));
      const a = Number(n.dataset.a);
      if (a < 1) n.style.color = `rgba(255,255,255,${(a + (1 - a) * v).toFixed(3)})`;
    });
    if (moving || p) raf.current = requestAnimationFrame(loop);
  };
  const kick = () => {
    if (!raf.current) raf.current = requestAnimationFrame(loop);
  };
  return {
    move: (e: PointerEvent) => {
      if (!enabled.current || e.pointerType !== 'mouse') return;
      pointer.current = { x: e.clientX, y: e.clientY };
      kick();
    },
    leave: () => {
      pointer.current = null;
      kick();
    },
  };
}

/**
 * The panel's red gradient. Its bright centre slides towards the mouse with a liquid lag
 * (springs on --gx/--gy) and goes back to the bottom-right when the mouse leaves.
 */
const RED_PANEL =
  'radial-gradient(120% 95% at var(--gx, 78%) var(--gy, 100%), #D81A3B 0%, #C50E36 26%, #A80A2E 50%, #5E0518 80%, #2E0211 100%)';
function useGradientFollow(panel: RefObject<HTMLDivElement | null>) {
  const spring = { stiffness: 45, damping: 16, mass: 1 };
  const gx = useSpring(78, spring);
  const gy = useSpring(100, spring);
  useEffect(() => {
    const ux = gx.on('change', (v) => panel.current?.style.setProperty('--gx', `${v.toFixed(2)}%`));
    const uy = gy.on('change', (v) => panel.current?.style.setProperty('--gy', `${v.toFixed(2)}%`));
    return () => {
      ux();
      uy();
    };
  }, [gx, gy, panel]);
  return {
    move: (e: PointerEvent<HTMLDivElement>) => {
      if (e.pointerType !== 'mouse' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      const r = e.currentTarget.getBoundingClientRect();
      gx.set(((e.clientX - r.left) / r.width) * 100);
      gy.set(((e.clientY - r.top) / r.height) * 100);
    },
    rest: () => {
      gx.set(78);
      gy.set(100);
    },
  };
}

/**
 * The hero's buttons, in the site's hover language: ink spreads from the exact point where the
 * pointer comes in and drains back out where it leaves, while the label's letters roll up and
 * come back in the other colour. Keyboard focus: the ink grows from the centre. Reduced motion:
 * the colours just swap.
 */
function InkPill({ href, label, tone }: { href: string; label: string; tone: 'solid' | 'outline' }) {
  const ref = useRef<HTMLAnchorElement>(null);
  const ink = useRef<HTMLSpanElement>(null);
  const place = (e: PointerEvent<HTMLAnchorElement>) => {
    if (!ref.current || !ink.current) return;
    const r = ref.current.getBoundingClientRect();
    ink.current.style.left = `${e.clientX - r.left}px`;
    ink.current.style.top = `${e.clientY - r.top}px`;
  };
  const solid = tone === 'solid';
  const roll = 'transition-transform duration-500 ease-[cubic-bezier(0.65,0,0.35,1)] group-hover:-translate-y-full group-focus-visible:-translate-y-full motion-reduce:transition-none';
  return (
    <Link
      ref={ref}
      href={href}
      onPointerEnter={place}
      onPointerLeave={place}
      aria-label={label}
      className={`group relative isolate overflow-hidden font-sans py-4 px-8 sm:px-9 rounded-full text-sm sm:text-base font-bold inline-flex items-center justify-center cursor-pointer active:scale-[0.97] transition-[scale,border-color] duration-200 ${
        solid ? 'bg-white text-[#8E0A26] shadow-[0_14px_34px_-14px_rgba(0,0,0,0.6)]' : 'border border-white/40 hover:border-white text-white'
      }`}
    >
      <span
        ref={ink}
        aria-hidden="true"
        className={`absolute left-1/2 top-1/2 -z-10 w-0 aspect-square -translate-x-1/2 -translate-y-1/2 rounded-full transition-[width] duration-700 ease-[cubic-bezier(0.65,0,0.35,1)] group-hover:w-[260%] group-focus-visible:w-[260%] motion-reduce:transition-none ${
          solid ? 'bg-[#0A0A0C]' : 'bg-white'
        }`}
      />
      <span aria-hidden="true" className="flex overflow-hidden leading-[1.3]">
        {Array.from(label).map((c, i) => {
          const ch = c === ' ' ? ' ' : c;
          return (
            <span key={i} className={`relative ${roll}`} style={{ transitionDelay: `${i * 18}ms` }}>
              {ch}
              <span className={`absolute left-0 top-full ${solid ? 'text-white' : 'text-[#8E0A26]'}`}>{ch}</span>
            </span>
          );
        })}
      </span>
    </Link>
  );
}

/** Hidden while the intro curtain covers the page, revealed the moment it lifts (or at once
    when the hero mounts later, e.g. coming back from a project page) */
function useHeroReady() {
  const [ready, setReady] = useState(() => !introPending());
  useEffect(() => onIntroLifted(() => setReady(true)), []);
  return ready;
}

export function Hero() {
  const { lang, t } = useLanguage();
  const { hero } = useSite();
  // Admin preview only: what can be edited in place
  const edit = useEditAttrs();
  const editing = useEditing();
  const ready = useHeroReady();
  const reveal = (delay = 0, y = 30) => ({
    initial: ready ? false : ({ opacity: 0, y } as const),
    animate: ready ? { opacity: 1, y: 0 } : { opacity: 0, y },
    transition: { duration: 0.8, delay, ease: EASE },
  });

  const panel = useRef<HTMLDivElement>(null);
  const title = useRef<HTMLDivElement>(null);
  const lens = useLens(title);
  const follow = useGradientFollow(panel);
  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    lens.move(e);
    follow.move(e);
  };
  const onLeave = () => {
    lens.leave();
    follow.rest();
  };

  return (
    // Same side margins as the nav's bar, and starts just under it. Phones: the panel is as tall
    // as its content, not the screen (mobile browsers settle the screen's height only after the
    // first scroll, which made the panel shrink under the finger and pushed the buttons off-screen)
    <section className="relative px-3 sm:px-6 pt-[4.75rem] sm:pt-[5.5rem] pb-6 sm:pb-10 print:pt-6 bg-[#F9F9FB] dark:bg-[#0A0A0C] transition-colors duration-300">
      <div
        ref={panel}
        data-on-accent
        onPointerMove={onMove}
        onPointerLeave={onLeave}
        className="relative w-full overflow-hidden rounded-[1.75rem] sm:rounded-[2.5rem] sm:min-h-[calc(100svh-6.25rem)] max-h-[1000px] print:min-h-0 text-white flex flex-col"
        style={{ background: RED_PANEL }}
      >
        {/* Grain in three layers (coarse, fine, high-contrast specks): a printed, noisy surface.
            Phones: smaller tiles, lighter, no specks layer, so the dense screens don't show pixels */}
        <div className="paper-grain pointer-events-none absolute inset-0 opacity-[0.5] sm:opacity-[0.8] max-sm:[background-size:150px_150px] mix-blend-overlay z-[1]" aria-hidden="true" />
        <div className="paper-grain paper-grain-fine pointer-events-none absolute inset-0 opacity-[0.45] sm:opacity-[0.6] max-sm:[background-size:80px_80px] mix-blend-soft-light z-[1]" aria-hidden="true" />
        <div className="hidden sm:block paper-grain pointer-events-none absolute inset-0 opacity-[0.35] mix-blend-overlay contrast-[2.2] z-[1]" aria-hidden="true" />

        {/* Text lines up with the nav's logo (same inset) */}
        <div className="relative z-10 flex-1 flex flex-col justify-between gap-16 sm:gap-10 px-5 sm:px-7 pt-10 sm:pt-16 pb-8 sm:pb-12">
          <motion.div ref={title} {...reveal()} className="space-y-4 sm:space-y-6">
            {/* Optional line above the title (left out when empty; the atelier shows where it goes) */}
            {(hero.eyebrow || editing) && (
              <p {...edit('hero.eyebrow')} className="eyebrow sm:text-base text-white/80" aria-hidden="true">
                {hero.eyebrow || '(ligne au-dessus du titre)'}
              </p>
            )}
            <Headline running={ready} />
          </motion.div>

          <motion.div {...reveal(0.15)} className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between sm:gap-10 border-t border-white/25 pt-6 sm:pt-8">
            <div className="max-w-2xl space-y-3 text-base sm:text-lg leading-relaxed">
              <p {...edit('hero.lead')} className="text-white/80">
                {hero.lead}
              </p>
              {/* Availability, as a plain sentence; the key words link to the Contact page.
                  Left out when its link text is empty. */}
              {(hero.availability.link || editing) && (
                <p {...edit('hero.availability')} className="text-white">
                  {hero.availability.before}
                  <Link
                    {...edit('hero.availability.link')}
                    href={sectionPath(lang, 'contact')}
                    className="whitespace-nowrap font-semibold underline decoration-white/60 decoration-2 underline-offset-[0.2em] hover:decoration-white transition-colors"
                  >
                    {hero.availability.link || '(lien)'}
                  </Link>
                  {hero.availability.after}
                </p>
              )}
            </div>
            <div className="shrink-0 grid grid-cols-1 gap-3 sm:flex sm:flex-wrap sm:items-center sm:gap-4">
              <InkPill href={sectionPath(lang, 'projets')} label={t('hero.ctaProjects')} tone="solid" />
              <InkPill href={sectionPath(lang, 'contact')} label={t('hero.ctaContact')} tone="outline" />
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scrolling tools logos marquee, under the panel */}
      <motion.div {...reveal(0.35, 16)} className="mt-4 sm:mt-6">
        <HeroBandeau />
      </motion.div>
    </section>
  );
}
