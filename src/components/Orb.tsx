import { CSSProperties, ReactNode, useEffect, useRef } from 'react';

/**
 * A grainy, living sphere: four soft colour fields turning around its centre at different
 * speeds and directions under a blur, a shading layer that makes it read as a ball, and the
 * site's still grain on top. One rAF loop writes the angle (--a) and the light's position
 * (--hx/--hy); everything else is CSS.
 *
 * - `energy` (0…1) is read every frame: hover / press push it up, the swirl speeds up smoothly
 *   and settles back. Scrolling also gives it a push, so it answers on phones without hover.
 * - Pauses off-screen and in a hidden tab; static under reduced motion.
 */
export type OrbPalette = [string, string, string, string, string];

/** For the red contact sheet: a darker ball, so it stands out of the red with its light */
export const ORB_CONTACT: OrbPalette = ['#FFC9D4', '#FF2E55', '#6E051C', '#FF5C7A', '#1E0008'];


export function useOrbEngine() {
  const el = useRef<HTMLDivElement>(null);
  const energy = useRef(0); // target push, decays
  const light = useRef({ x: 0.32, y: 0.28, tx: 0.32, ty: 0.28 });

  useEffect(() => {
    const node = el.current;
    if (!node) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      node.style.setProperty('--a', '30deg');
      return;
    }
    let visible = true;
    let raf = 0;
    let last = performance.now();
    let angle = Math.random() * 360;
    let speed = 1;
    let lastScroll = window.scrollY;

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && !raf) {
        last = performance.now();
        raf = requestAnimationFrame(tick);
      }
    });
    io.observe(node);

    const onScroll = () => {
      const dy = Math.abs(window.scrollY - lastScroll);
      lastScroll = window.scrollY;
      energy.current = Math.min(1, energy.current + dy * 0.004);
    };
    window.addEventListener('scroll', onScroll, { passive: true });

    function tick(now: number) {
      raf = 0;
      if (!visible || document.hidden) return;
      const dt = Math.min(64, now - last) / 1000;
      last = now;
      // speed eases towards 1 (idle) + 7× the current push
      const target = 1 + energy.current * 7;
      speed += (target - speed) * Math.min(1, dt * 3);
      energy.current *= Math.pow(0.5, dt / 0.9); // half-life ≈ 0.9 s
      angle = (angle + speed * 14 * dt) % 360;
      const l = light.current;
      l.x += (l.tx - l.x) * Math.min(1, dt * 6);
      l.y += (l.ty - l.y) * Math.min(1, dt * 6);
      node!.style.setProperty('--a', `${angle.toFixed(2)}deg`);
      node!.style.setProperty('--hx', `${(l.x * 100).toFixed(1)}%`);
      node!.style.setProperty('--hy', `${(l.y * 100).toFixed(1)}%`);
      raf = requestAnimationFrame(tick);
    }
    const onVis = () => {
      if (!document.hidden && visible && !raf) {
        last = performance.now();
        raf = requestAnimationFrame(tick);
      }
    };
    document.addEventListener('visibilitychange', onVis);
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('visibilitychange', onVis);
    };
  }, []);

  return {
    ref: el,
    /** Sustained push while hovered / pressed (call every pointer move or on enter) */
    push: (amount = 1) => {
      energy.current = Math.max(energy.current, amount);
    },
    /** Light follows a point given in 0…1 of the orb's box; null puts it back top-left */
    aim: (p: { x: number; y: number } | null) => {
      light.current.tx = p ? p.x : 0.32;
      light.current.ty = p ? p.y : 0.28;
    },
  };
}

export function Orb({
  palette = ORB_CONTACT,
  engine,
  className = '',
  style,
  children,
}: {
  palette?: OrbPalette;
  engine: ReturnType<typeof useOrbEngine>;
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
}) {
  const vars = {
    '--o1': palette[0],
    '--o2': palette[1],
    '--o3': palette[2],
    '--o4': palette[3],
    '--o5': palette[4],
    ...style,
  } as CSSProperties;
  return (
    <div ref={engine.ref} className={`orb ${className}`} style={vars}>
      <div className="orb-fluid" aria-hidden="true">
        <span className="orb-f orb-f1" />
        <span className="orb-f orb-f2" />
        <span className="orb-f orb-f3" />
        <span className="orb-f orb-f4" />
      </div>
      <div className="orb-shade" aria-hidden="true" />
      <div className="orb-grain paper-grain" aria-hidden="true" />
      {children}
    </div>
  );
}
