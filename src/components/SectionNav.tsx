"use client";
import { useEffect, useRef, useState } from "react";

// Pinned section nav; the current section is the last one whose top has passed 40% of the viewport.
export function SectionNav({ items }: { items: { id: string; label: string }[] }) {
  const [on, setOn] = useState(items[0].id);
  const row = useRef<HTMLDivElement>(null);
  // Keep the current pill in view on narrow screens, where the row scrolls sideways.
  useEffect(() => {
    const el = row.current;
    const a = el?.querySelector<HTMLElement>("a[aria-current]");
    if (el && a && el.scrollWidth > el.clientWidth) el.scrollTo({ left: a.offsetLeft - 16 });
  }, [on]);
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const line = window.innerHeight * 0.4;
      let cur = items[0].id;
      for (const i of items) {
        const el = document.getElementById(i.id);
        if (el && el.getBoundingClientRect().top <= line) cur = i.id;
      }
      setOn(cur);
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => { window.removeEventListener("scroll", onScroll); cancelAnimationFrame(raf); };
  }, [items]);
  return (
    <nav className="secnav" aria-label="Sections">
      <div className="secnav-in" ref={row}>
        {items.map((i, n) => (
          <a key={i.id} href={`#${i.id}`} aria-current={on === i.id ? "true" : undefined}>
            <span className="secnav-n">{n + 1}</span>{i.label}
          </a>
        ))}
      </div>
    </nav>
  );
}
