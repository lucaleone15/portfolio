import { CSSProperties, PointerEvent, useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react';
import { Link } from '../router';
import { usePauseOffscreen } from '../hooks/usePauseOffscreen';
import { ORB_CONTACT, Orb, useOrbEngine } from './Orb';

/**
 * The home's « Me contacter »: a living ball in the site's reds, with no text on it (the
 * name is for screen readers: aria-label).
 * Why it reads as a button: two rings leave it every few seconds, and the pointer turns to a hand.
 * Hover / keyboard focus: the rings stop, a white ring closes around the ball, the ball swells and
 * lights up from inside, its colours swirl faster, its light follows the pointer and it leans
 * towards it.
 * Phones: holding it down keeps it pressed and lit (no link menu); a smaller ball with its caption beside it, in a row; the rings keep calling, scrolling stirs the colours, a tap squeezes it and lights it up.
 */
export function ContactOrb({ href, label }: { href: string; label: string }) {
  const engine = useOrbEngine();
  const reduce = useReducedMotion();
  const box = useRef<HTMLAnchorElement>(null);
  const wrap = useRef<HTMLDivElement>(null);
  usePauseOffscreen(wrap);
  const x = useSpring(useMotionValue(0), { stiffness: 180, damping: 15, mass: 0.6 });
  const y = useSpring(useMotionValue(0), { stiffness: 180, damping: 15, mass: 0.6 });

  const rel = (e: PointerEvent) => {
    const r = box.current!.getBoundingClientRect();
    return { x: (e.clientX - r.left) / r.width, y: (e.clientY - r.top) / r.height };
  };
  const onMove = (e: PointerEvent<HTMLAnchorElement>) => {
    if (e.pointerType !== 'mouse') return;
    const p = rel(e);
    engine.aim(p);
    engine.push(1);
    if (!reduce) {
      x.set((p.x - 0.5) * 36);
      y.set((p.y - 0.5) * 36);
    }
  };
  const onLeave = () => {
    engine.aim(null);
    x.set(0);
    y.set(0);
  };
  // Held down (a long press on a phone): the press look stays and the colours keep swirling
  // until the finger lifts. The phone's own link menu / preview is suppressed.
  const [pressed, setPressed] = useState(false);
  useEffect(() => {
    if (!pressed) return;
    const id = window.setInterval(() => engine.push(1), 180);
    return () => window.clearInterval(id);
  }, [pressed, engine]);
  const onDown = (e: PointerEvent<HTMLAnchorElement>) => {
    engine.aim(rel(e));
    engine.push(1);
    setPressed(true);
  };
  const release = () => setPressed(false);

  return (
    <motion.div
      ref={wrap}
      initial={reduce ? false : { scale: 0.6, opacity: 0 }}
      whileInView={{ scale: 1, opacity: 1 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ type: 'spring', stiffness: 200, damping: 18, delay: 0.3 }}
    >
      <motion.div style={{ x, y }} className="pr-40 sm:pr-0 sm:pb-16">
        <Link
          ref={box}
          href={href}
          aria-label={label}
          title={label}
          onPointerMove={onMove}
          onPointerEnter={() => engine.push(1)}
          onPointerLeave={() => {
            onLeave();
            release();
          }}
          onPointerDown={onDown}
          onPointerUp={release}
          onPointerCancel={release}
          onContextMenu={(e) => e.preventDefault()}
          onDragStart={(e) => e.preventDefault()}
          data-pressed={pressed || undefined}
          className="group relative block w-24 h-24 sm:w-56 sm:h-56 rounded-full cursor-pointer select-none outline-none [-webkit-tap-highlight-color:transparent] [-webkit-touch-callout:none] [touch-action:manipulation] active:scale-[0.92] data-[pressed]:scale-[0.92] transition-[scale] duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)]"
        >
          {/* Rings calling for a press; they give way to the hover ring */}
          <span aria-hidden="true" className="absolute inset-0 transition-opacity duration-300 group-hover:opacity-0 group-focus-visible:opacity-0 group-active:opacity-0 group-data-[pressed]:opacity-0">
            <span className="orb-ping absolute inset-0 rounded-full border-2 border-white/70" />
            <span className="orb-ping orb-ping-2 absolute inset-0 rounded-full border-2 border-white/70" />
          </span>
          {/* Hover / focus: a white ring closes around the ball */}
          <span
            aria-hidden="true"
            className="absolute -inset-2 sm:-inset-4 rounded-full border-2 border-white opacity-0 scale-125 transition-[opacity,scale] duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:opacity-100 group-hover:scale-100 group-focus-visible:opacity-100 group-focus-visible:scale-100 group-active:opacity-100 group-active:scale-100 group-data-[pressed]:opacity-100 group-data-[pressed]:scale-100"
          />
          <Orb
            engine={engine}
            palette={ORB_CONTACT}
            style={{ '--orb-blur': '16px' } as CSSProperties}
            className="absolute inset-0 shadow-[0_40px_70px_-28px_rgba(20,0,6,0.85)] transition-transform duration-700 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:scale-[1.06] group-focus-visible:scale-[1.06] group-data-[pressed]:scale-[1.06]"
          >
            {/* Lights up from inside */}
            <span
              aria-hidden="true"
              className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_50%_50%,rgba(255,235,240,0.75),rgba(255,46,85,0.25)_35%,transparent_62%)] opacity-0 scale-50 transition-[opacity,scale] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:opacity-100 group-hover:scale-100 group-focus-visible:opacity-100 group-focus-visible:scale-100 group-active:opacity-100 group-active:scale-100 group-data-[pressed]:opacity-100 group-data-[pressed]:scale-100"
            />
          </Orb>
          {/* Says what the ball does: beside it on phones (a row, like a button), under it from sm
              up; its line grows on hover */}
          <span
            aria-hidden="true"
            className="absolute left-full ml-6 top-1/2 -translate-y-1/2 sm:ml-0 sm:left-1/2 sm:-translate-x-1/2 sm:top-full sm:translate-y-0 sm:mt-8 whitespace-nowrap font-sans text-lg font-bold text-white"
          >
            {label}
            <span className="absolute left-0 right-0 -bottom-1 h-[2px] bg-white origin-left scale-x-[0.35] transition-transform duration-500 ease-[cubic-bezier(0.65,0,0.35,1)] group-hover:scale-x-100 group-focus-visible:scale-x-100 group-data-[pressed]:scale-x-100" />
          </span>
        </Link>
      </motion.div>
    </motion.div>
  );
}
