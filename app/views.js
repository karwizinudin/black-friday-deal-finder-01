// Rendering for the deal board: the list of deal cards and the single-deal page.
// Nothing here fetches anything; every deal comes from data.js.

import { discountPct, savedDollars } from "./filters.js";

export function money(n) {
  return "$" + n.toLocaleString("en-US", { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 });
}

function esc(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

function verdictClass(verdict) {
  return { "NEW LOW": "new-low", "STRONG PRICE": "strong", "ROUTINE SALE": "routine" }[verdict] ?? "routine";
}

export function dealCard(d) {
  const pct = discountPct(d);
  return `<article class="card" data-id="${esc(d.id)}">
    <div class="card-top"><span class="store">${esc(d.store)}</span><span class="cat">${esc(d.category)}</span></div>
    <h3><a href="#/deal/${esc(d.id)}">${esc(d.title)}</a></h3>
    <div class="prices"><span class="price">${money(d.price)}</span><span class="was">${money(d.was)}</span><span class="pct">−${pct}%</span></div>
    <div class="verdict ${verdictClass(d.verdict)}">${esc(d.verdict)}</div>
    <p class="note">${esc(d.note)}</p>
    <div class="card-foot"><a class="store-link" href="${esc(d.url)}" target="_blank" rel="noopener">View at ${esc(d.store)} ↗</a><span class="checked">Checked 28 Nov 2026</span></div>
  </article>`;
}

export function renderList(el, deals, total) {
  if (!deals.length) {
    el.innerHTML = `<p class="empty">No deals match those filters. Loosen the search or clear a filter.</p>`;
    return;
  }
  el.innerHTML = `<p class="count">Showing <strong>${deals.length}</strong> of ${total} deals</p>` + deals.map(dealCard).join("");
}

export function renderDetail(el, d, siblings) {
  const pct = discountPct(d);
  const same = siblings.filter((x) => x.id !== d.id && x.category === d.category).slice(0, 3);
  el.innerHTML = `<article class="detail">
    <p class="crumb"><a href="#/">← All deals</a></p>
    <div class="card-top"><span class="store">${esc(d.store)}</span><span class="cat">${esc(d.category)}</span></div>
    <h2>${esc(d.title)}</h2>
    <div class="prices big"><span class="price">${money(d.price)}</span><span class="was">${money(d.was)}</span><span class="pct">−${pct}% · save ${money(savedDollars(d))}</span></div>
    <div class="verdict ${verdictClass(d.verdict)}">${esc(d.verdict)}</div>
    <h3>Is it really a deal?</h3>
    <p class="note big">${esc(d.note)}</p>
    <dl class="facts">
      <dt>Store</dt><dd>${esc(d.store)}</dd>
      <dt>Sale price</dt><dd>${money(d.price)}</dd>
      <dt>Usual price</dt><dd>${money(d.was)}</dd>
      <dt>Discount</dt><dd>${pct}% off — save ${money(savedDollars(d))}</dd>
      <dt>Price checked</dt><dd>28 Nov 2026, 09:00 UTC</dd>
      <dt>Where it was read</dt><dd>${esc(d.source)}</dd>
    </dl>
    <p><a class="store-link big" href="${esc(d.url)}" target="_blank" rel="noopener">View at ${esc(d.store)} ↗</a></p>
    ${same.length ? `<h3>More in ${esc(d.category)}</h3><div class="grid mini">` + same.map(dealCard).join("") + `</div>` : ""}
  </article>`;
}
