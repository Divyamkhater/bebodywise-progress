// Impact model for the "What we built" page. Every input is an assumption the reader sets; nothing here is a measured result.
export type ImpactInput = {
  customers: number; // customers starting a pack
  price: number; // what a reorder earns (site price)
  glowOff: number; // rupees off per reorder when Glow is used
  baseline: number; // % who reorder today
  lift: number; // extra percentage points who reorder with the companion
  redeem: number; // % of reorders that use Glow
};

export function impact(i: ImpactInput) {
  const extra = Math.round((i.customers * i.lift) / 100);
  const reorders = Math.round((i.customers * (i.baseline + i.lift)) / 100);
  const extraRevenue = extra * i.price;
  const glowCost = Math.round(reorders * (i.redeem / 100) * i.glowOff);
  const r = i.redeem / 100;
  // Lift at which extra revenue covers the Glow given to every reorder (old and new).
  const breakEven = i.price > r * i.glowOff ? (i.baseline * r * i.glowOff) / (i.price - r * i.glowOff) : Infinity;
  return { extra, reorders, extraRevenue, glowCost, net: extraRevenue - glowCost, breakEven: Math.round(breakEven * 10) / 10 };
}
