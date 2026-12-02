// Small, single-series charts in the brand blue: values labelled directly, a hover title on every mark,
// and the numbers as a table underneath (dataviz: identity never by colour alone, a table view exists).

export function Bars({ rows, unit = "", max, caption }: { rows: { label: string; value: number; note?: string }[]; unit?: string; max?: number; caption: string }) {
  const top = max ?? Math.max(...rows.map((r) => r.value));
  return (
    <figure className="chart" style={{ margin: 0 }}>
      <div className="bars" role="img" aria-label={`${caption}: ${rows.map((r) => `${r.label} ${r.value}${unit}`).join(", ")}`}>
        {rows.map((r) => (
          <div key={r.label} className="bar-row" title={`${r.label}: ${r.value}${unit}${r.note ? ` (${r.note})` : ""}`}>
            <span className="bar-label">{r.label}</span>
            <span className="bar-track"><span className="bar-fill" style={{ width: `${Math.max(1.5, (r.value / top) * 100)}%` }} /></span>
            <span className="bar-value">{r.value}{unit}</span>
          </div>
        ))}
      </div>
      <figcaption className="small muted">{caption}</figcaption>
      <details className="sources small">
        <summary>See the numbers</summary>
        <table className="data">
          <tbody>{rows.map((r) => <tr key={r.label}><th scope="row">{r.label}</th><td>{r.value}{unit}</td>{r.note && <td>{r.note}</td>}</tr>)}</tbody>
        </table>
      </details>
    </figure>
  );
}

// Reported time-to-results as bars on a log scale (1 week to 18 months), each labelled with what the person said.
const span = (weeks: number) => Math.max(3, (Math.log(weeks) / Math.log(78)) * 100);

export function TimeBars({ rows, caption }: { rows: { who: string; weeks: number; said: string; href?: string }[]; caption: string }) {
  return (
    <figure className="chart" style={{ margin: 0 }}>
      <div className="bars" role="img" aria-label={`${caption}: ${rows.map((r) => `${r.who}, ${r.said}`).join("; ")}`}>
        {rows.map((r, i) => (
          <div key={i} className="bar-row time-row" title={`${r.who}: ${r.said}`}>
            <span className="bar-label">{r.href ? <a href={r.href}>{r.who}</a> : r.who}</span>
            <span className="bar-track"><span className="bar-fill" style={{ width: `${span(r.weeks)}%` }} /></span>
            <span className="bar-value">{r.said}</span>
          </div>
        ))}
        <div className="bar-row time-row time-axis" aria-hidden="true">
          <span />
          <span className="axis-ticks small muted"><span>1 week</span><span>1 month</span><span>3 months</span><span>1 year</span></span>
          <span />
        </div>
      </div>
      <figcaption className="small muted">{caption}</figcaption>
    </figure>
  );
}

// Patterns (rows) by customer (columns): a filled mark when the pattern showed up in that interview.
// hits: true = said it, false = didn't, null = doesn't apply to her product.
export function Matrix({ people, rows }: { people: string[]; rows: { label: string; hits: (boolean | null)[] }[] }) {
  return (
    <div className="matrix-wrap">
    <table className="matrix">
      <thead>
        <tr><th scope="col"><span className="visually-hidden">Pattern</span></th>{people.map((p) => <th key={p} scope="col">{p}</th>)}<th scope="col">Count</th></tr>
      </thead>
      <tbody>
        {rows.map((r) => (
          <tr key={r.label}>
            <th scope="row">{r.label}</th>
            {r.hits.map((h, i) => <td key={i}>{h === null ? <span className="na small" title="Doesn't apply">n/a</span> : <span className={h ? "hit" : "miss"} aria-label={h ? "yes" : "no"} />}</td>)}
            <td className="num">{r.hits.filter(Boolean).length} of {r.hits.filter((h) => h !== null).length}</td>
          </tr>
        ))}
      </tbody>
    </table>
    </div>
  );
}
