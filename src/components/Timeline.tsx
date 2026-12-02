import type { Family } from "@/lib/products";

// The product family's cited timeline as lanes, the current week lit.
export function Timeline({ family, week }: { family: Family; week?: number }) {
  return (
    <>
      <ol className="lanes">
        {family.phases.map((ph) => {
          const current = week !== undefined && week >= ph.from && week <= ph.to;
          const past = week !== undefined && week > ph.to;
          return (
            <li key={ph.from} className={`lane${past ? " past" : ""}`} aria-current={current ? "step" : undefined}>
              <span className="lane-when">
                Weeks {ph.from} to {ph.to}
                {current && <><br />You are here</>}
              </span>
              <div className="stack" style={{ gap: "var(--space-2xs)" }}>
                <h3>{ph.title}</h3>
                <p>{ph.expect}</p>
                {ph.normal && <p className="normal">Normal: {ph.normal}</p>}
              </div>
            </li>
          );
        })}
      </ol>
      <details className="sources small">
        <summary>Where this timeline comes from</summary>
        <p className="muted">Be Bodywise says: &ldquo;{family.brandSays}&rdquo; The weeks above also draw on:</p>
        <ul>
          {family.sources.filter((s) => !s.label.startsWith("Be Bodywise")).map((s) => (
            <li key={s.url}><a href={s.url} target="_blank" rel="noreferrer">{s.label}</a></li>
          ))}
        </ul>
        <p className="muted">General guidance from public studies, not medical advice. Results vary.</p>
      </details>
    </>
  );
}
