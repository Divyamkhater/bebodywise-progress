// Diagrams shared by the case study and the "What we built" page.
export const CHAIN = [
  { t: "No timeline", d: "Nobody says how long results take." },
  { t: "Progress she can't see", d: "Change is slow and the mirror hides it.", root: true },
  { t: "The bottle runs out first", d: "The reorder comes before the proof." },
  { t: "“Not worth it”", d: "Price feels high when results feel absent." },
  { t: "She stops reordering", d: "Usually without complaining or leaving a review." },
];
const WHEEL = ["Use it daily", "See your progress", "Trust the timeline", "Reorder", "Earn Glow"];

export function Chain() {
  return (
    <ol className="chain">
      {CHAIN.map((c) => <li key={c.t} data-root={c.root || undefined} data-spot><strong>{c.t}</strong><span className="small">{c.d}</span></li>)}
    </ol>
  );
}

export function Flywheel() {
  const R = 118, n = WHEEL.length;
  return (
    <figure className="wheel" aria-label={`A loop: ${WHEEL.join(", then ")}, and back to the start.`}>
      <svg viewBox="0 0 320 320" aria-hidden="true">
        <circle cx="160" cy="160" r={R} className="wheel-track" />
        <g className="wheel-spin"><circle cx="160" cy={160 - R} r="7" className="wheel-dot" /></g>
        {WHEEL.map((_, i) => {
          const a = (i / n) * 2 * Math.PI - Math.PI / 2;
          return <circle key={i} cx={160 + R * Math.cos(a)} cy={160 + R * Math.sin(a)} r="5" className="wheel-node" />;
        })}
        <text x="160" y="156" className="wheel-core">Consistency</text>
        <text x="160" y="176" className="wheel-sub">drives every step</text>
      </svg>
      {WHEEL.map((w, i) => {
        const a = (i / n) * 2 * Math.PI - Math.PI / 2;
        return <span key={w} className="wheel-label" style={{ left: `${50 + 47 * Math.cos(a)}%`, top: `${50 + 47 * Math.sin(a)}%` }}>{w}</span>;
      })}
    </figure>
  );
}
