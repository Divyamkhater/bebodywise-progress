"use client";
import Link from "next/link";
import { useState } from "react";
import { family, product as findProduct } from "@/lib/products";
import { weekOf } from "@/lib/state";
import { useStore } from "@/lib/store";

// Real questions customers left unanswered in Be Bodywise reviews.
const ASKED = [
  "It's been two weeks and I see no change. Am I doing something wrong?",
  "My skin looks darker than before. Does it get darker before it gets lighter?",
  "It stings for a few seconds when I apply it. Is that normal?",
  "Should I continue or stop?",
];

export default function Ask() {
  const { state: s } = useStore();
  const [trackId, setTrackId] = useState<string>();
  const [q, setQ] = useState("");
  const [state, setState] = useState<"idle" | "asking" | "error">("idle");
  const [a, setA] = useState<{ answer: string; seeDoctor: boolean }>();
  const t = s?.tracks.find((x) => x.productId === trackId) ?? s?.tracks[0];
  const p = findProduct(t?.productId);

  async function ask(question: string) {
    if (!p || !s || !t || !question.trim()) return;
    const f = family(p.family);
    setQ(question);
    setState("asking");
    setA(undefined);
    try {
      const r = await fetch("/api/ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ task: "ask", question, context: { product: p.name, concern: f.concern, week: weekOf(s, t), typicalWeeks: f.typicalWeeks } }),
      });
      if (!r.ok) throw new Error();
      setA(await r.json());
      setState("idle");
    } catch {
      setState("error");
    }
  }

  return (
    <main className="narrow">
      <div className="stack">
        <h1 className="title">Ask about your routine</h1>
        <p className="muted">Answers are general guidance, not a diagnosis.</p>
      </div>

      {s === undefined ? (
        <div className="skeleton" aria-label="Loading" />
      ) : !p ? (
        <p>Pick your product first so answers fit your timeline. <Link className="link" href="/app">Open tracker</Link></p>
      ) : (
        <>
          <form className="stack" onSubmit={(e) => { e.preventDefault(); ask(q); }}>
            {s!.tracks.length > 1 && (
              <div className="seg" role="radiogroup" aria-label="Which product is this about?">
                {s!.tracks.map((x) => (
                  <button key={x.productId} type="button" role="radio" aria-checked={x === t} onClick={() => setTrackId(x.productId)}>{findProduct(x.productId)!.name}</button>
                ))}
              </div>
            )}
            <label className="label" htmlFor="q">Your question about the {p.name}</label>
            <textarea id="q" className="well" rows={3} maxLength={500} value={q} onChange={(e) => setQ(e.target.value)} placeholder="Is it normal that..." />
            <button className="btn" disabled={!q.trim() || state === "asking"}>{state === "asking" ? "Thinking" : "Ask"}</button>
          </form>

          {state === "error" && <p className="warn small" role="alert">Couldn&apos;t get an answer right now. Try again in a minute.</p>}
          {a && (
            <section className={a.seeDoctor ? "warn stack" : "clear stack"} aria-live="polite">
              <p className="label">{a.seeDoctor ? "Please see a doctor" : "Answer"}</p>
              <p>{a.answer}</p>
            </section>
          )}

          <section className="stack" aria-labelledby="asked">
            <h2 id="asked" className="label">Questions other customers asked</h2>
            <div className="chips">
              {ASKED.map((x) => (
                <button key={x} className="chip" onClick={() => ask(x)}>{x}</button>
              ))}
            </div>
          </section>
        </>
      )}
    </main>
  );
}
