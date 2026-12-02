"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { FAMILIES, PRODUCTS, family, phaseFor, product } from "@/lib/products";
import { rates, today, type State } from "@/lib/state";
import { useStore } from "@/lib/store";

const STARTED = [
  { label: "Today", days: 0 },
  { label: "2 weeks ago", days: 14 },
  { label: "1 month ago", days: 30 },
  { label: "2 months ago", days: 60 },
];
const STEPS = ["Privacy", "Concerns", "Products", "Your plan"];

export function Onboarding({ invitedBy }: { invitedBy?: string }) {
  const router = useRouter();
  const { save } = useStore();
  const [step, setStep] = useState(0);
  const [name, setName] = useState("");
  const [concerns, setConcerns] = useState<string[]>([]);
  const [picked, setPicked] = useState<Record<string, number>>({}); // product id -> days ago started
  const toggle = <T,>(list: T[], x: T) => (list.includes(x) ? list.filter((y) => y !== x) : [...list, x]);
  const ids = Object.keys(picked).filter((id) => concerns.includes(product(id)!.family));
  function finish() {
    const now = today({ offsetDays: 0 });
    const state: State = {
      v: 2, consentAt: now, name: name.trim(), concerns, invitedBy, invites: 0, redeemed: 0, offsetDays: 0, log: {},
      tracks: ids.map((id) => ({ productId: id, startDay: now - picked[id], checkIns: [] })),
    };
    save(state);
    router.push("/app");
  }

  return (
    <div className="stack" style={{ gap: "var(--space-lg)" }}>
      <div className="steps" role="list" aria-label={`Step ${step + 1} of ${STEPS.length}`}>
        {STEPS.map((s, i) => <span key={s} role="listitem" className="step" data-state={i < step ? "done" : i === step ? "now" : "next"}>{s}</span>)}
      </div>

      {step === 0 && (
        <section className="stack" aria-labelledby="s0">
          {invitedBy && <p className="note small">{invitedBy} invited you to stay consistent together.</p>}
          <h1 id="s0" className="title">Your skin, your data.</h1>
          <ul className="promise">
            <li><strong>Stays on your phone.</strong> Your photos, products and streaks are saved on this device, not on a server.</li>
            <li><strong>AI only when you ask.</strong> A photo comparison sends two photos to Google Gemini, only when you tap compare. On the free tier Google may use them to improve its products.</li>
            <li><strong>Delete anytime.</strong> One tap clears everything.</li>
          </ul>
          <label className="stack" style={{ gap: "var(--space-xs)" }}>
            <span className="label">What should we call you? (optional)</span>
            <input className="well" value={name} maxLength={30} onChange={(e) => setName(e.target.value)} placeholder="First name" autoComplete="given-name" />
          </label>
          <button className="btn btn--wide" onClick={() => setStep(1)}>I understand, continue</button>
        </section>
      )}

      {step === 1 && (
        <section className="stack" aria-labelledby="s1">
          <h1 id="s1" className="title">What are you working on?</h1>
          <p className="muted">Pick all that apply. Each one gets its own timeline.</p>
          {FAMILIES.map((f) => (
            <button key={f.id} className="choice" aria-pressed={concerns.includes(f.id)} onClick={() => setConcerns((c) => toggle(c, f.id))}>
              <strong>{f.concernLabel}</strong>
              <span className="muted small">Typical time to judge results: about {f.typicalWeeks} weeks</span>
            </button>
          ))}
          <div className="row between">
            <button className="link" onClick={() => setStep(0)}>Back</button>
            <button className="btn" disabled={!concerns.length} onClick={() => setStep(2)}>Continue</button>
          </div>
        </section>
      )}

      {step === 2 && (
        <section className="stack" aria-labelledby="s2">
          <h1 id="s2" className="title">Which Be Bodywise products do you use?</h1>
          <p className="muted">Already using one? Tell us when you started, so your timeline picks up where you are.</p>
          {concerns.map((c) => (
            <div key={c} className="stack">
              <h2 className="label">{family(c).concernLabel}</h2>
              {PRODUCTS.filter((p) => p.family === c).map((p) => {
                const on = p.id in picked;
                return (
                  <div key={p.id} className="choice" aria-pressed={on} style={{ cursor: "default" }}>
                    <button className="choice-hit" aria-pressed={on} onClick={() => setPicked((x) => { const n = { ...x }; if (on) delete n[p.id]; else n[p.id] = 0; return n; })}>
                      <strong>{p.name}</strong>
                      <span className="muted small">MRP ₹{p.mrp}</span>
                    </button>
                    {on && (
                      <div className="seg" role="radiogroup" aria-label={`When did you start ${p.name}?`}>
                        {STARTED.map((s) => (
                          <button key={s.days} role="radio" aria-checked={picked[p.id] === s.days} onClick={() => setPicked((x) => ({ ...x, [p.id]: s.days }))}>{s.label}</button>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          ))}
          <div className="row between">
            <button className="link" onClick={() => setStep(1)}>Back</button>
            <button className="btn" disabled={!ids.length} onClick={() => setStep(3)}>See my plan</button>
          </div>
        </section>
      )}

      {step === 3 && (
        <section className="stack" aria-labelledby="s3">
          <h1 id="s3" className="title">{name ? `${name}, here's your plan.` : "Here's your plan."}</h1>
          {ids.map((id) => {
            const p = product(id)!;
            const f = family(p.family);
            const week = Math.ceil((picked[id] + 1) / 7);
            return (
              <div key={id} className="flat stack">
                <div className="row between">
                  <strong>{p.name}</strong>
                  <span className="label">Week {week} of about {f.typicalWeeks}</span>
                </div>
                <p>{phaseFor(f, week).title}: {phaseFor(f, week).expect}</p>
                <p className="muted small">Earn {rates(p).daily} Glow each day you use it. 10 Glow = ₹1 off at checkout, on top of any running offer.</p>
              </div>
            );
          })}
          <button className="btn btn--wide" onClick={finish}>Start my tracker</button>
          <button className="link" onClick={() => setStep(2)}>Back</button>
        </section>
      )}
    </div>
  );
}
