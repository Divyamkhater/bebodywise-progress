"use client";
import Link from "next/link";
import { useState } from "react";
import { family, phaseFor, product } from "@/lib/products";
import {
  balance, checkout, daysToCheckIn, earnings, loggedAll, MAX_INVITES, packLeft, rates, rupees, streak, today, usedOn, weekOf,
  type State, type Track,
} from "@/lib/state";
import { clearPhotos, usePhoto } from "@/lib/store";
import { BeforeAfter, Calendar, Ring } from "./Bits";
import { CountUp } from "./Motion";
import { Timeline } from "./Timeline";
import { Water } from "./Water";

const fmt = (n: number) => n.toLocaleString("en-IN");
// Clearly labelled sample friends: the circle has no server in this concept.
const SAMPLE_CIRCLE = [
  { name: "Riya", streak: 12, product: "Underarm roll-on" },
  { name: "Ananya", streak: 5, product: "Body wash" },
];

export function Tracker({ s, save }: { s: State; save: (s: State | null) => void }) {
  const t0 = today(s);
  const st = streak(s);
  const glow = balance(s);
  const toNext = 7 - (st % 7);
  const recent = earnings(s).slice(0, 4);

  const [burst, setBurst] = useState<{ id: string; n: number }>();
  function toggleUsed(id: string) {
    const used = s.log[t0] ?? [];
    if (!used.includes(id)) {
      setBurst((b) => ({ id, n: (b?.n ?? 0) + 1 }));
      navigator.vibrate?.(12); // a light tap on phones that support it, in the same frame as the tick
    }
    save({ ...s, log: { ...s.log, [t0]: used.includes(id) ? used.filter((x) => x !== id) : [...used, id] } });
  }

  // 5 weeks ending this week, Monday first.
  const weekday = (new Date(t0 * 86_400_000).getUTCDay() + 6) % 7;
  const start = t0 - weekday - 28;
  const cal = Array.from({ length: 35 }, (_, i) => {
    const d = start + i;
    const active = s.tracks.filter((t) => t.startDay <= d);
    const used = active.filter((t) => usedOn(s, d, t.productId)).length;
    return { day: d, future: d > t0, frac: active.length ? used / active.length : 0, label: `${used} of ${active.length} products used` };
  });

  return (
    <div className="dash">
      <div className="dash-side">
      <section className="lit" aria-labelledby="hello">
        <Water />
        <div className="clear stack">
          <div className="row between">
            <h1 id="hello" style={{ fontSize: "var(--text-xl)" }}>{s.name ? `Hi ${s.name}` : "Today"}</h1>
            <span className="glow-pill" aria-label={`${fmt(glow)} Glow, worth ₹${rupees(glow)}`}><CountUp to={glow} ms={600} /> Glow</span>
          </div>
          <p className="label">Did you use it today?</p>
          <div className="stack" style={{ gap: "var(--space-xs)" }}>
            {s.tracks.map((t) => {
              const p = product(t.productId)!;
              const on = usedOn(s, t0, p.id);
              return (
                <button key={p.id} className="tick" aria-pressed={on} onClick={() => toggleUsed(p.id)}>
                  <span className="tick-box" aria-hidden="true">
                    <svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
                  </span>
                  <span className="tick-text">{p.name}</span>
                  <span className="tick-pts">{on ? "Done" : `+${rates(p).daily}`}</span>
                  {on && burst?.id === p.id && <span key={burst.n} className="burst" aria-hidden="true">+{rates(p).daily} Glow<i /><i /><i /><i /><i /></span>}
                </button>
              );
            })}
          </div>
          {loggedAll(s, t0) && <p className="small" role="status">All done for today. See you tomorrow.</p>}
        </div>
      </section>

      <section className="flat streak" aria-labelledby="streak">
        <Ring value={st % 7 || (st ? 7 : 0)} max={7}>
          <span className="big-num" style={{ fontSize: "2.2rem" }}>{st}</span>
          <span className="small muted">{st === 1 ? "day" : "days"}</span>
        </Ring>
        <div className="stack" style={{ gap: "var(--space-2xs)" }}>
          <h2 id="streak" style={{ fontSize: "var(--text-xl)" }}>{st ? `${st}-day streak` : "Start your streak"}</h2>
          <p className="muted small">
            {toNext === 7 && st ? "Bonus earned. Next one in 7 days." : `${toNext} more ${toNext === 1 ? "day" : "days"} in a row for a streak bonus.`}
          </p>
          <Calendar days={cal} />
        </div>
      </section>
      </div>
      <div className="dash-main">

      <section className="stack" aria-labelledby="tracks">
        <h2 id="tracks" style={{ fontSize: "var(--text-xl)" }}>Your timelines</h2>
        <div className="tracks-grid">{s.tracks.map((t) => <TrackCard key={t.productId} s={s} t={t} />)}</div>
      </section>

      <div className="duo">
      <section className="flat stack" aria-labelledby="earn">
        <div className="row between">
          <h2 id="earn" style={{ fontSize: "var(--text-xl)" }}>Ways to earn Glow</h2>
          <span className="label">10 Glow = ₹1</span>
        </div>
        <ul className="quests">
          {(() => {
            const p = product(s.tracks[0].productId)!;
            const r = rates(p);
            const due = s.tracks.find((t) => daysToCheckIn(s, t) === 0 && t.day1Photo);
            const needsDay1 = s.tracks.find((t) => !t.day1Photo);
            return (
              <>
                <Quest done={loggedAll(s, t0)} title="Use your products today" pts={`+${r.daily} each`} />
                <Quest done={st > 0 && st % 7 === 0} title="Keep a 7-day streak" pts={`+${r.streak7}`} note={`${toNext} days to go`} />
                {needsDay1 ? (
                  <Quest title="Take your day-1 photo" pts="Start" href={`/app/photo?track=${needsDay1.productId}&kind=day1`} />
                ) : (
                  <Quest title="Photo check-in every 2 weeks" pts={`+${r.checkIn}`} note={due ? "Due now" : `Next in ${Math.min(...s.tracks.map((t) => daysToCheckIn(s, t)))} days`} href={due ? `/app/photo?track=${due.productId}&kind=checkin` : undefined} />
                )}
                <Quest done={s.invites >= MAX_INVITES} title="Invite a friend to stay consistent with you" pts={`+${r.invite}`} note={`${Math.min(s.invites, MAX_INVITES)} of ${MAX_INVITES}`} href="#circle" />
              </>
            );
          })()}
        </ul>
        {recent.length > 0 && (
          <details className="sources small">
            <summary>Recent Glow</summary>
            <ul>{recent.map((e, i) => <li key={i}>{e.label}: +{e.glow}</li>)}</ul>
          </details>
        )}
      </section>

      <Circle s={s} save={save} />
      </div>

      <section className="flat stack" aria-labelledby="wallet">
        <div className="row between" style={{ alignItems: "baseline" }}>
          <h2 id="wallet" style={{ fontSize: "var(--text-xl)" }}>Your wallet</h2>
          <span className="big-num" style={{ fontSize: "2rem" }}>{fmt(glow)} <span className="small muted">Glow</span></span>
        </div>
        <p className="muted small">In the full version, Glow comes off at checkout and stacks with any offer Be Bodywise is running: up to 20% of MRP on the product you&apos;re tracking, up to 15% on anything else.</p>
        {s.tracks.map((t) => {
          const p = product(t.productId)!;
          const left = packLeft(s, t);
          const c = checkout(p, glow);
          return (
            <div key={p.id} className={left <= 7 ? "note stack" : "stack"} style={{ gap: "var(--space-2xs)" }}>
              <div className="row between">
                <strong>{p.name}</strong>
                <span className="small muted">{left <= 7 ? `Runs out in about ${left} ${left === 1 ? "day" : "days"}` : `About ${left} days left`}</span>
              </div>
              <dl className="bill small">
                <dt>MRP</dt><dd>₹{c.mrp}</dd>
                {c.offer > 0 && <><dt>Be Bodywise offer</dt><dd>−₹{c.offer}</dd></>}
                <dt>Your Glow ({fmt(c.glowUsed)})</dt><dd>−₹{c.glowOff}</dd>
                <dt className="bill-total">You pay</dt><dd className="bill-total">₹{c.total}</dd>
              </dl>
              {left <= 7 && (
                <p className="small">You are at week {weekOf(s, t)} of about {family(p.family).typicalWeeks}. Stopping now resets the clock on your results.</p>
              )}
              <a className="btn btn--clear nowrap" href={p.url} target="_blank" rel="noreferrer">Reorder on bebodywise.com</a>
            </div>
          );
        })}
      </section>

      <section className="flat row between" aria-label="Questions">
        <p>Not sure if something is normal?</p>
        <Link className="btn btn--clear" href="/app/ask">Ask</Link>
      </section>

      <section className="flat row between" aria-label="Your data">
        <p className="small">Your photos and progress are stored only on this device.</p>
        <button className="link small" onClick={async () => {
          if (!window.confirm("Delete all your photos, streaks and Glow from this device? This can't be undone.")) return;
          await clearPhotos();
          save(null);
        }}>Delete my data</button>
      </section>

      <Demo s={s} save={save} />
      </div>
    </div>
  );
}

function TrackCard({ s, t }: { s: State; t: Track }) {
  const p = product(t.productId)!;
  const f = family(p.family);
  const week = weekOf(s, t);
  const ph = phaseFor(f, week);
  const last = [...t.checkIns].reverse().find((c) => c.photo);
  const day1 = usePhoto(t.day1Photo);
  const latest = usePhoto(last?.photo);
  const due = daysToCheckIn(s, t);
  const [open, setOpen] = useState(false);
  return (
    <article className="flat stack" aria-label={p.name} data-spot>
      <div className="row between">
        <strong>{p.name}</strong>
        <span className="label">Week {week} of about {f.typicalWeeks}</span>
      </div>
      <div className="meter" aria-hidden="true"><span style={{ transform: `scaleX(${Math.min(1, week / f.typicalWeeks)})` }} /></div>
      <h3 style={{ fontSize: "var(--text-lg)" }}>{ph.title}</h3>
      <p>{ph.expect}</p>
      {t.day1Photo && <BeforeAfter before={day1} after={latest} afterLabel={last ? `Day ${last.day - t.startDay + 1}` : "Latest"} />}
      {last?.result && <p className="small">{last.result.summary}</p>}
      <div className="row">
        {!t.day1Photo ? (
          <Link className="btn" href={`/app/photo?track=${p.id}&kind=day1`}>Take day-1 photo</Link>
        ) : due === 0 ? (
          <Link className="btn" href={`/app/photo?track=${p.id}&kind=checkin`}>Check-in due</Link>
        ) : (
          <span className="small muted">Next photo check-in in {due} {due === 1 ? "day" : "days"}</span>
        )}
        <button className="link small" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? "Hide timeline" : "Full timeline"}</button>
      </div>
      {open && (
        <>
          <Timeline family={f} week={week} />
          <p className="warn small">See a doctor if: {f.worry.replace(/ (Stop and see a doctor|See a dermatologist)\.$/, "")}</p>
        </>
      )}
    </article>
  );
}

function Circle({ s, save }: { s: State; save: (s: State) => void }) {
  const [copied, setCopied] = useState(false);
  const link = typeof window === "undefined" ? "" : `${location.origin}/app/welcome?from=${encodeURIComponent(s.name || "A friend")}`;
  const text = `I'm tracking my Be Bodywise routine and earning Glow for staying consistent. Join my circle: ${link}`;
  const invited = () => save({ ...s, invites: s.invites + 1 });
  return (
    <section id="circle" className="flat stack" aria-labelledby="circle-h">
      <h2 id="circle-h" style={{ fontSize: "var(--text-xl)" }}>Your circle</h2>
      <p className="muted small">Friends keep each other going. Invite someone on the same routine and compare streaks.</p>
      <ul className="circle">
        <li><span className="avatar" aria-hidden="true">{(s.name || "Y")[0]}</span><span>{s.name || "You"}</span><span className="small">{streak(s)}-day streak</span></li>
        {SAMPLE_CIRCLE.map((f) => (
          <li key={f.name}><span className="avatar" aria-hidden="true">{f.name[0]}</span><span>{f.name} <span className="muted small">({f.product})</span></span><span className="small">{f.streak}-day streak</span></li>
        ))}
      </ul>
      <p className="muted small">Sample friends for this demo. Real invites below work.</p>
      <div className="row">
        <a className="btn" href={`https://wa.me/?text=${encodeURIComponent(text)}`} target="_blank" rel="noreferrer" onClick={invited}>Invite on WhatsApp</a>
        <button className="btn btn--clear" onClick={async () => {
          // Clipboard can be refused (no focus, older browsers): fall back to showing the link to copy by hand.
          try { await navigator.clipboard.writeText(link); setCopied(true); } catch { window.prompt("Copy your invite link", link); }
          invited();
        }}>{copied ? "Link copied" : "Copy link"}</button>
      </div>
    </section>
  );
}

function Demo({ s, save }: { s: State; save: (s: State | null) => void }) {
  const t0 = today(s);
  const fill = () => {
    // Three weeks of realistic use: a couple of missed days, then a clean run up to yesterday.
    // A product started today would get none of these days, so its start moves back to three weeks ago.
    const tracks = s.tracks.map((t) => ({ ...t, startDay: Math.min(t.startDay, t0 - 21) }));
    const log = { ...s.log };
    for (let d = t0 - 21; d < t0; d++) if (d !== t0 - 15 && d !== t0 - 11) log[d] = tracks.map((t) => t.productId);
    save({ ...s, tracks, log });
  };
  return (
    <section className="demo stack" aria-labelledby="demo">
      <h2 id="demo" className="label">Demo controls (for evaluators)</h2>
      <div className="row">
        <button className="chip" onClick={fill}>Fill 3 weeks of use</button>
        <button className="chip" onClick={() => save({ ...s, offsetDays: s.offsetDays + 1 })}>Next day</button>
        <button className="chip" onClick={() => save({ ...s, offsetDays: s.offsetDays + 7 })}>Skip a week</button>
        <button className="chip" onClick={async () => { await clearPhotos(); save(null); }}>Start over</button>
      </div>
    </section>
  );
}

function Quest({ title, pts, note, done, href }: { title: string; pts: string; note?: string; done?: boolean; href?: string }) {
  const body = (
    <>
      <span className="tick-box" data-done={done || undefined} aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg></span>
      <span className="stack" style={{ gap: 0 }}><span>{title}</span>{note && <span className="small muted">{note}</span>}</span>
      <span className="tick-pts">{done ? "Done" : pts}</span>
    </>
  );
  return <li className="quest">{href ? <Link href={href} className="quest-in">{body}</Link> : <div className="quest-in">{body}</div>}</li>;
}
