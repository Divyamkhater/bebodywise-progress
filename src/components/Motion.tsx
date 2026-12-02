"use client";
// Motion pieces adapted from popular 21st.dev patterns (Count Up, Spotlight Card, Testimonials Marquee),
// rebuilt in this design system: tokens only, transform/opacity only, and still under prefers-reduced-motion.
import { useEffect, useRef, useState } from "react";

const reduced = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Counts up to `to` the first time it scrolls into view, then simply shows the live value.
// Server render (and reduced motion) show the final number.
export function CountUp({ to, prefix = "", suffix = "", ms = 1400 }: { to: number; prefix?: string; suffix?: string; ms?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [anim, setAnim] = useState<number | null>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || reduced()) return;
    let raf = 0;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) { setAnim(0); return; } // offscreen: park at 0 until seen
      io.disconnect();
      const t0 = performance.now();
      const step = (t: number) => {
        const k = Math.min(1, (t - t0) / ms);
        setAnim(k < 1 ? Math.round(to * (1 - Math.pow(1 - k, 3))) : null);
        if (k < 1) raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    }, { threshold: 0.6 });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
    // only on mount: later changes to `to` show directly
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return <span ref={ref} className="num">{prefix}{(anim ?? to).toLocaleString("en-IN")}{suffix}</span>;
}

// One listener lights up any [data-spot] card under the cursor: a soft light that follows the pointer.
export function Spotlight() {
  useEffect(() => {
    const move = (e: PointerEvent) => {
      const el = (e.target as Element | null)?.closest?.("[data-spot]") as HTMLElement | null;
      if (!el) return;
      const r = el.getBoundingClientRect();
      el.style.setProperty("--mx", `${e.clientX - r.left}px`);
      el.style.setProperty("--my", `${e.clientY - r.top}px`);
    };
    document.addEventListener("pointermove", move, { passive: true });
    return () => document.removeEventListener("pointermove", move);
  }, []);
  return null;
}

// Two rows of real quotes drifting in opposite directions; hover pauses, reduced motion shows them still.
export function Marquee({ rows }: { rows: { q: string; who: string; href?: string }[][] }) {
  return (
    <div className="marquee" aria-label="Customer quotes">
      {rows.map((row, i) => (
        <div key={i} className="marquee-row" data-dir={i % 2 ? "right" : "left"}>
          {[0, 1].map((copy) => (
            <ul key={copy} className="marquee-track" aria-hidden={copy === 1 || undefined}>
              {row.map((x) => (
                <li key={x.q} className="marquee-card">
                  <blockquote>&ldquo;{x.q}&rdquo;</blockquote>
                  {x.href ? <a className="small" href={x.href} tabIndex={copy ? -1 : undefined}>{x.who}</a> : <span className="small muted">{x.who}</span>}
                </li>
              ))}
            </ul>
          ))}
        </div>
      ))}
    </div>
  );
}
