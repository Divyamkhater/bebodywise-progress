// Run: node --test test/   (Node strips the TypeScript types)
import { test } from "node:test";
import assert from "node:assert/strict";
import { balance, budget, checkout, daysToCheckIn, earnings, maxRedeem, rates, streak, today, weekOf } from "../src/lib/state.ts";
import { FAMILIES, PRODUCTS, phaseFor, product } from "../src/lib/products.ts";

const base = (over = {}) => ({ v: 2, consentAt: 0, name: "", concerns: [], tracks: [], log: {}, invites: 0, redeemed: 0, offsetDays: 0, ...over });
const T = today({ offsetDays: 0 });
const track = (productId, startDay = T) => ({ productId, startDay, checkIns: [] });
const logDays = (ids, days) => Object.fromEntries(days.map((d) => [d, ids]));

test("weeks and check-ins count from the start day", () => {
  const s = base({ tracks: [track("roll-on-4", T - 7)] });
  assert.equal(weekOf(s, s.tracks[0]), 2);
  assert.equal(daysToCheckIn(s, s.tracks[0]), 7);
  assert.equal(daysToCheckIn(base({ tracks: [track("roll-on-4", T - 20)] }), track("roll-on-4", T - 20)), 0);
});

test("streak needs every product each day; today counts only once logged", () => {
  const ids = ["roll-on-4", "body-wash"];
  const tracks = ids.map((id) => track(id, T - 30));
  assert.equal(streak(base({ tracks, log: logDays(ids, [T - 3, T - 2, T - 1]) })), 3);
  assert.equal(streak(base({ tracks, log: logDays(ids, [T - 3, T - 2, T - 1, T]) })), 4);
  const gap = { ...logDays(ids, [T - 3, T - 1]), [T - 2]: ["roll-on-4"] }; // body wash missed on T-2
  assert.equal(streak(base({ tracks, log: gap })), 1);
});

test("Glow budget is 20% of MRP per pack, split 60/20/10/10", () => {
  const p = product("roll-on-4"); // MRP 349 -> 698 Glow at 10 Glow = ₹1
  assert.equal(budget(p), 698);
  const r = rates(p);
  assert.equal(r.daily, Math.round(698 * 0.6 / 45));
  assert.equal(r.invite, 70);
  // A full pack of daily use plus every 7-day streak stays within 80% of the budget
  assert.ok(r.daily * 45 + r.streak7 * Math.floor(45 / 7) <= budget(p) * 0.8 + 45);
});

test("7 days in a row earns one streak bonus; balance subtracts redeemed", () => {
  const days = [1, 2, 3, 4, 5, 6, 7].map((i) => T - 8 + i);
  const s = base({ tracks: [track("roll-on-4", T - 10)], log: logDays(["roll-on-4"], days) });
  const e = earnings(s);
  assert.equal(e.filter((x) => x.label.startsWith("7 days")).length, 1);
  const r = rates(product("roll-on-4"));
  assert.equal(balance(s), r.daily * 7 + r.streak7);
  assert.equal(balance({ ...s, redeemed: 100 }), r.daily * 7 + r.streak7 - 100);
});

test("redeem cap: 20% on the same product, 15% elsewhere", () => {
  assert.equal(maxRedeem(product("roll-on-4"), true), 698);
  assert.equal(maxRedeem(product("roll-on-4"), false), 524);
});

test("every product maps to a family, and every week to a phase", () => {
  for (const p of PRODUCTS) assert.ok(FAMILIES.find((f) => f.id === p.family), p.id);
  for (const f of FAMILIES) for (let w = 1; w <= 60; w++) assert.ok(phaseFor(f, w), `${f.id} week ${w}`);
});

test("checkout stacks Glow on top of the site offer, capped at 20% of MRP", () => {
  const p = product("roll-on-4"); // MRP 349, site price 329
  assert.deepEqual(checkout(p, 300), { mrp: 349, offer: 20, glowUsed: 300, glowOff: 30, total: 299 });
  assert.deepEqual(checkout(p, 5000), { mrp: 349, offer: 20, glowUsed: 690, glowOff: 69, total: 260 });
  assert.equal(checkout(p, 0).total, 329);
});

import { impact } from "../src/lib/impact.ts";
test("impact model: extra reorders, Glow cost and break-even lift", () => {
  const out = impact({ customers: 1000, price: 329, glowOff: 67, baseline: 30, lift: 10, redeem: 70 });
  assert.equal(out.extra, 100);
  assert.equal(out.reorders, 400);
  assert.equal(out.extraRevenue, 32900);
  assert.equal(out.glowCost, Math.round(400 * 0.7 * 67));
  assert.equal(out.net, 32900 - Math.round(400 * 0.7 * 67));
  // break-even: L * 329 = (30 + L) * 0.7 * 67  ->  L = 30*46.9 / (329-46.9)
  assert.equal(out.breakEven, Math.round((30 * 46.9 / (329 - 46.9)) * 10) / 10);
  assert.equal(impact({ customers: 1000, price: 329, glowOff: 67, baseline: 30, lift: 0, redeem: 0 }).net, 0);
});
