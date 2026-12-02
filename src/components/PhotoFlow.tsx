"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { family, product as findProduct } from "@/lib/products";
import { today, weekOf, type Comparison, type State, type Track } from "@/lib/state";
import { putPhoto, resize, toImage, usePhoto, useStore } from "@/lib/store";
import { BeforeAfter } from "./Bits";
import { Water } from "./Water";

const FEEL = ["Worse", "A bit worse", "Same", "A bit better", "Better"];

export function PhotoFlow({ kind, trackId }: { kind: "day1" | "checkin"; trackId: string }) {
  const router = useRouter();
  const { state: s, save } = useStore();
  const t = s?.tracks.find((x) => x.productId === trackId);
  const [shot, setShot] = useState<string>();
  const [rating, setRating] = useState<number>();
  const [state, setState] = useState<"idle" | "checking" | "error">("idle");
  const [result, setResult] = useState<Comparison>();
  const day1 = usePhoto(t?.day1Photo);

  if (s === undefined) return <div className="skeleton" aria-label="Loading" />;
  if (!s) return <p>Set up your tracker first. <Link className="link" href="/app/welcome">Start</Link></p>;
  if (!t) return <p>That product isn&apos;t in your tracker. <Link className="link" href="/app">Back to my tracker</Link></p>;
  const p = findProduct(t.productId)!;
  const f = family(p.family);
  const week = weekOf(s, t);
  const update = (patch: Partial<Track>) => save({ ...s, tracks: s.tracks.map((x) => (x === t ? { ...x, ...patch } : x)) } as State);

  async function pick(file?: File) {
    if (file) setShot(await resize(file));
  }

  async function saveDay1() {
    const id = `day1-${Date.now()}`;
    await putPhoto(id, shot!);
    update({ day1Photo: id });
    router.push("/app");
  }

  async function checkIn() {
    setState("checking");
    const id = `c-${Date.now()}`;
    await putPhoto(id, shot!);
    let res: Comparison | undefined;
    try {
      const r = await fetch("/api/ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ task: "compare", day1: toImage(day1!), latest: toImage(shot!), context: { product: p.name, concern: f.concern, week, typicalWeeks: f.typicalWeeks } }),
      });
      if (!r.ok) throw new Error();
      res = await r.json();
    } catch {
      setState("error");
    }
    update({ checkIns: [...t!.checkIns, { id, day: today(s!), rating: rating!, photo: id, result: res }] });
    if (res) { setResult(res); setState("idle"); }
  }

  if (result) {
    return (
      <>
        <section className="lit" aria-labelledby="result">
          <Water />
          <div className="clear stack">
            <h1 id="result" style={{ fontSize: "var(--text-2xl)" }}>{result.summary}</h1>
            <BeforeAfter before={day1} after={shot} afterLabel="Today" />
            <p>{result.encouragement}</p>
            <p className="muted small">Week {week} of about {f.typicalWeeks}.</p>
          </div>
        </section>
        <Link className="btn btn--wide" href="/app">Back to my timeline</Link>
      </>
    );
  }

  return (
    <>
      <div className="stack">
        <h1 className="title">{kind === "day1" ? "Your day-1 photo" : `Week ${week} check-in`}</h1>
        <p className="muted">Same spot, same light, same distance every time. Daylight from a window works best. It stays on this device.</p>
      </div>

      <div className={kind === "checkin" ? "pair" : "stack"}>
        {kind === "checkin" && <Shot src={day1} label="Day 1" />}
        <Shot src={shot} label={kind === "checkin" ? "Today" : "Day 1"} empty="No photo yet" />
      </div>

      <label className="file">
        <span className="btn btn--clear btn--wide">{shot ? "Retake photo" : "Take or choose a photo"}</span>
        <input type="file" accept="image/jpeg,image/png,image/webp" capture="environment" onChange={(e) => pick(e.target.files?.[0])} aria-label="Take or choose a photo" />
      </label>

      {kind === "day1" ? (
        <button className="btn btn--wide" disabled={!shot} onClick={saveDay1}>Save day-1 photo</button>
      ) : (
        <>
          <fieldset className="stack" style={{ border: 0, padding: 0, margin: 0 }}>
            <legend className="label" style={{ marginBottom: "var(--space-sm)" }}>Compared with day 1, how does it feel?</legend>
            <div className="rating">
              {FEEL.map((f, i) => (
                <button key={f} type="button" className="choice small" aria-pressed={rating === i + 1} onClick={() => setRating(i + 1)}>{f}</button>
              ))}
            </div>
          </fieldset>
          <p className="muted small">Comparing sends both photos to Google Gemini. On the free tier Google may use them to improve its products.</p>
          {state === "error" && <p className="warn small" role="alert">The comparison didn&apos;t work. Your photo and rating are saved. <Link className="link" href="/app">Back to my timeline</Link></p>}
          <button className="btn btn--wide" disabled={!shot || !rating || !day1 || state === "checking"} onClick={checkIn}>
            {state === "checking" ? "Comparing your photos" : "Compare with day 1"}
          </button>
        </>
      )}
    </>
  );
}

function Shot({ src, label, empty = "Loading" }: { src?: string; label: string; empty?: string }) {
  return (
    <figure className="shot" style={{ margin: 0 }}>
      <div className="shot-img">{src ? <img src={src} alt={`${label} photo`} /> : empty}</div>
      <figcaption className="small muted">{label}</figcaption>
    </figure>
  );
}
