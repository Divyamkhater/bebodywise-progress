// App state and the Glow points maths. Pure functions, no React, so they can be tested directly.
import type { Comparison } from "./ai";
import { product, type Product } from "./products.ts";

export type { Comparison };
export type CheckIn = { id: string; day: number; rating: number; photo?: string; result?: Comparison };
export type Track = { productId: string; startDay: number; day1Photo?: string; checkIns: CheckIn[] };
export type State = {
  v: 2;
  consentAt: number; // day number the privacy promise was accepted
  name: string;
  concerns: string[];
  tracks: Track[];
  log: Record<string, string[]>; // day number -> product ids used that day
  invites: number;
  invitedBy?: string;
  redeemed: number;
  offsetDays: number; // demo time travel
};

export const DAY = 86_400_000;
export const GLOW_PER_RUPEE = 10;
export const today = (s: Pick<State, "offsetDays">) => Math.floor((Date.now() + s.offsetDays * DAY) / DAY);

export const dayOf = (s: State, t: Track) => Math.max(1, today(s) - t.startDay + 1);
export const weekOf = (s: State, t: Track) => Math.ceil(dayOf(s, t) / 7);
export const daysToCheckIn = (s: State, t: Track) => Math.max(0, 14 - (today(s) - (t.checkIns.at(-1)?.day ?? t.startDay)));
export const packLeft = (s: State, t: Track) => {
  const p = product(t.productId)!;
  return p.packDays - ((dayOf(s, t) - 1) % p.packDays);
};
export const usedOn = (s: State, day: number, productId: string) => s.log[day]?.includes(productId) ?? false;
export const loggedAll = (s: State, day: number) => {
  const active = s.tracks.filter((t) => t.startDay <= day);
  return active.length > 0 && active.every((t) => usedOn(s, day, t.productId));
};

// Days in a row where every product was used. Today only counts once logged, so a streak isn't "broken" before bedtime.
export function streak(s: State) {
  let d = today(s);
  if (!loggedAll(s, d)) d--;
  let n = 0;
  while (loggedAll(s, d)) { n++; d--; }
  return n;
}

// ---- Glow points ----
// Budget per pack = 20% of MRP, spread over the pack's days and split by task.
export const budget = (p: Product) => p.mrp * 0.2 * GLOW_PER_RUPEE;
export const rates = (p: Product) => ({
  daily: Math.round((budget(p) * 0.6) / p.packDays),
  streak7: Math.round((budget(p) * 0.2) / (p.packDays / 7)),
  checkIn: Math.round((budget(p) * 0.1) / Math.max(1, p.packDays / 14)),
  invite: Math.round(budget(p) * 0.1),
});
export const MAX_INVITES = 3; // shortcut: counted on share in this demo; the real app counts a friend when they join

export type Earning = { day: number; label: string; glow: number };

export function earnings(s: State): Earning[] {
  const out: Earning[] = [];
  for (const t of s.tracks) {
    const p = product(t.productId);
    if (!p) continue;
    const r = rates(p);
    const days = Object.keys(s.log).map(Number).filter((d) => usedOn(s, d, p.id)).sort((a, b) => a - b);
    let run = 0;
    days.forEach((d, i) => {
      out.push({ day: d, label: `Used ${p.name}`, glow: r.daily });
      run = i > 0 && days[i - 1] === d - 1 ? run + 1 : 1;
      if (run % 7 === 0) out.push({ day: d, label: `7 days in a row: ${p.name}`, glow: r.streak7 });
    });
    for (const c of t.checkIns) out.push({ day: c.day, label: `Photo check-in: ${p.name}`, glow: r.checkIn });
  }
  const first = product(s.tracks[0]?.productId);
  for (let i = 0; i < Math.min(s.invites, MAX_INVITES); i++) out.push({ day: today(s), label: "Invited a friend", glow: first ? rates(first).invite : 0 });
  return out.sort((a, b) => b.day - a.day);
}

export const balance = (s: State) => earnings(s).reduce((n, e) => n + e.glow, 0) - s.redeemed;

// Redeeming at checkout: up to 20% of MRP on the same product you're tracking, up to 15% on anything else.
// Glow stacks on top of whatever offer Be Bodywise is already running.
export const maxRedeem = (p: Product, same: boolean) => Math.round(p.mrp * (same ? 0.2 : 0.15) * GLOW_PER_RUPEE);
export function checkout(p: Product, glow: number, same = true) {
  const offer = p.mrp - p.price;
  const used = Math.min(glow, maxRedeem(p, same));
  const glowOff = rupees(used);
  return { mrp: p.mrp, offer, glowUsed: glowOff * GLOW_PER_RUPEE, glowOff, total: p.price - glowOff };
}
export const rupees = (glow: number) => Math.floor(glow / GLOW_PER_RUPEE);
