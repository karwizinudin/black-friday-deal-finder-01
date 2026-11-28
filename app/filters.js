// Filtering and sorting for the deal board. Pure functions over the deal list,
// so the list view and the detail view share one definition of "what matches".

export function discountPct(deal) {
  return Math.round((1 - deal.price / deal.was) * 100);
}

export function savedDollars(deal) {
  return Math.round((deal.was - deal.price) * 100) / 100;
}

export function verdictRank(deal) {
  return { "NEW LOW": 0, "STRONG PRICE": 1, "ROUTINE SALE": 2 }[deal.verdict] ?? 3;
}

// state: { query, category, store, minDiscount, newLowsOnly, sort }
export function applyFilters(deals, state) {
  const q = state.query.trim().toLowerCase();
  return deals.filter((d) => {
    if (q && !(d.title + " " + d.store + " " + d.category).toLowerCase().includes(q)) return false;
    if (state.category !== "All" && d.category !== state.category) return false;
    if (state.store !== "All" && d.store !== state.store) return false;
    if (discountPct(d) < state.minDiscount) return false;
    if (state.newLowsOnly && d.verdict !== "NEW LOW") return false;
    return true;
  });
}

export const SORTS = {
  "best": { label: "Best deals first", fn: (a, b) => verdictRank(a) - verdictRank(b) || discountPct(b) - discountPct(a) },
  "pct": { label: "Biggest % off", fn: (a, b) => discountPct(b) - discountPct(a) },
  "saved": { label: "Biggest $ saved", fn: (a, b) => savedDollars(b) - savedDollars(a) },
  "low": { label: "Price: low to high", fn: (a, b) => a.price - b.price },
  "high": { label: "Price: high to low", fn: (a, b) => b.price - a.price },
};

export function applySort(deals, sortKey) {
  const sort = SORTS[sortKey] ?? SORTS.best;
  return [...deals].sort(sort.fn);
}

export function boardStats(deals) {
  const total = deals.length;
  const stores = new Set(deals.map((d) => d.store)).size;
  const avgPct = total ? Math.round(deals.reduce((s, d) => s + discountPct(d), 0) / total) : 0;
  const saved = deals.reduce((s, d) => s + savedDollars(d), 0);
  const newLows = deals.filter((d) => d.verdict === "NEW LOW").length;
  return { total, stores, avgPct, saved, newLows };
}
