"use client";
import { useState } from "react";
import { impact } from "@/lib/impact";

const fmt = (n: number) => n.toLocaleString("en-IN");

// Sliders for the assumptions, live outputs beside them. Defaults are placeholders for Mosaic's own numbers.
export function ImpactModel({ price, glowOff }: { price: number; glowOff: number }) {
  const [baseline, setBaseline] = useState(30);
  const [lift, setLift] = useState(10);
  const [redeem, setRedeem] = useState(70);
  const out = impact({ customers: 1000, price, glowOff, baseline, lift, redeem });
  const sliders = [
    { label: "Customers who reorder today", v: baseline, set: setBaseline, min: 5, max: 80, unit: "%" },
    { label: "Extra customers who reorder with the companion", v: lift, set: setLift, min: 0, max: 30, unit: " pts" },
    { label: "Reorders that use Glow", v: redeem, set: setRedeem, min: 0, max: 100, unit: "%" },
  ];
  return (
    <div className="impact">
      <div className="stack">
        <p className="label">Your assumptions, per 1,000 customers starting the 4% roll-on</p>
        {sliders.map((s) => (
          <label key={s.label} className="slider">
            <span className="row between"><span>{s.label}</span><strong className="num">{s.v}{s.unit}</strong></span>
            <input type="range" min={s.min} max={s.max} value={s.v} onChange={(e) => s.set(+e.target.value)} />
          </label>
        ))}
        <p className="small muted">Fixed from the build: reorder at ₹{price} (today&apos;s site price), ₹{glowOff} of Glow after a full pack of use.</p>
      </div>
      <div className="impact-out" aria-live="polite">
        <div><span className="fig">+{fmt(out.extra)}</span><p className="small">extra reorders</p></div>
        <div><span className="fig">₹{fmt(out.extraRevenue)}</span><p className="small">extra revenue, before product costs</p></div>
        <div><span className="fig">₹{fmt(out.glowCost)}</span><p className="small">Glow given on all {fmt(out.reorders)} reorders</p></div>
        <div><span className={`fig${out.net < 0 ? " neg" : ""}`}>{out.net < 0 ? "−" : ""}₹{fmt(Math.abs(out.net))}</span><p className="small">net, per pack cycle</p></div>
        <p className="callout small">Glow pays for itself once the companion adds <strong>{out.breakEven} extra reorders per 100 customers</strong> at these assumptions. Every later pack repeats the gain, since a retained customer keeps reordering.</p>
      </div>
    </div>
  );
}
