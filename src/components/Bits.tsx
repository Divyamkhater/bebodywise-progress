"use client";
import { useState } from "react";

// Day 1 vs latest. Drag the photo itself (Apple's "touch and content move together"): the divider jumps to the
// press point and then tracks the pointer 1:1. The range input below carries keyboard and screen-reader use.
export function BeforeAfter({ before, after, beforeLabel = "Day 1", afterLabel = "Latest" }: { before?: string; after?: string; beforeLabel?: string; afterLabel?: string }) {
  const [pos, setPos] = useState(50);
  const [dragging, setDragging] = useState(false);
  if (!before || !after) return <div className="shot-img compare-empty">Your photos appear here after your first check-in</div>;
  const track = (e: React.PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    setPos(Math.round(Math.min(100, Math.max(0, ((e.clientX - r.left) / r.width) * 100))));
  };
  return (
    <figure className="compare" style={{ margin: 0 }}>
      <div
        className="compare-stage"
        data-dragging={dragging || undefined}
        onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); setDragging(true); track(e); }}
        onPointerMove={(e) => { if (dragging) track(e); }}
        onPointerUp={() => setDragging(false)}
        onPointerCancel={() => setDragging(false)}
      >
        <img src={after} alt={`${afterLabel} photo`} draggable={false} />
        <img src={before} alt={`${beforeLabel} photo`} draggable={false} className="compare-before" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }} />
        <span className="compare-line" style={{ transform: `translateX(${pos}cqw)` }} aria-hidden="true"><span className="compare-knob" /></span>
        <span className="compare-tag left">{beforeLabel}</span>
        <span className="compare-tag right">{afterLabel}</span>
      </div>
      <input type="range" min={0} max={100} value={pos} onChange={(e) => setPos(+e.target.value)} aria-label={`Slide to compare ${beforeLabel} and ${afterLabel}`} className="compare-range" />
    </figure>
  );
}

// Progress to the next reward as a ring.
export function Ring({ value, max, children }: { value: number; max: number; children: React.ReactNode }) {
  const r = 52, c = 2 * Math.PI * r;
  const frac = Math.min(1, value / max);
  return (
    <div className="ring">
      <svg viewBox="0 0 120 120" aria-hidden="true">
        <circle cx="60" cy="60" r={r} className="ring-track" />
        <circle cx="60" cy="60" r={r} className="ring-fill" strokeDasharray={c} strokeDashoffset={c * (1 - frac)} />
      </svg>
      <div className="ring-in">{children}</div>
    </div>
  );
}

// The last 5 weeks, one cell per day, shaded by how many products were used.
export function Calendar({ days }: { days: { day: number; frac: number; future: boolean; label: string }[] }) {
  return (
    <div className="cal" role="img" aria-label={`Consistency over the last ${days.length} days: ${days.filter((d) => d.frac === 1).length} complete days`}>
      {["M", "T", "W", "T", "F", "S", "S"].map((d, i) => <span key={i} className="cal-head" aria-hidden="true">{d}</span>)}
      {days.map((d) => (
        <span key={d.day} title={d.label} className={`cal-cell${d.future ? " future" : ""}`} data-level={d.future ? undefined : d.frac === 0 ? 0 : d.frac < 1 ? 1 : 2} />
      ))}
    </div>
  );
}
