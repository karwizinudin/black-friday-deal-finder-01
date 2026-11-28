// Discount Detective — bootstrap, hash routing and the filter controls.
// Routes: #/ is the board, #/deal/<id> is one deal's page. All state lives in
// this module; the deal list itself never leaves data.js.

import { deals, CHECKED_LABEL } from "./data.js";
import { applyFilters, applySort, boardStats, SORTS } from "./filters.js";
import { renderList, renderDetail } from "./views.js";

const state = { query: "", category: "All", store: "All", minDiscount: 0, newLowsOnly: false, sort: "best" };

const $ = (id) => document.getElementById(id);

function unique(key) {
  return [...new Set(deals.map((d) => d[key]))].sort();
}

function fillSelect(el, values, allLabel) {
  el.innerHTML = `<option value="All">${allLabel}</option>` + values.map((v) => `<option value="${v}">${v}</option>`).join("");
}

function fillDiscounts(el) {
  [0, 20, 30, 40, 50].forEach((n) => {
    const o = document.createElement("option");
    o.value = String(n);
    o.textContent = n === 0 ? "Any discount" : `${n}% off or more`;
    el.appendChild(o);
  });
}

function fillSorts(el) {
  Object.entries(SORTS).forEach(([key, s]) => {
    const o = document.createElement("option");
    o.value = key;
    o.textContent = s.label;
    el.appendChild(o);
  });
}

function renderStats() {
  const s = boardStats(deals);
  $("stats").innerHTML = `<div><strong>${s.total}</strong><span>verified deals</span></div>
    <div><strong>${s.stores}</strong><span>stores</span></div>
    <div><strong>${s.newLows}</strong><span>new lows</span></div>
    <div><strong>${s.avgPct}%</strong><span>average discount</span></div>
    <div><strong>$${Math.round(s.saved).toLocaleString("en-US")}</strong><span>total savings if you bought one of each</span></div>`;
}

function render() {
  const hash = location.hash || "#/";
  const app = $("app");
  const match = hash.match(/^#\/deal\/([\w-]+)$/);
  if (match) {
    const deal = deals.find((d) => d.id === match[1]);
    if (deal) {
      renderDetail(app, deal, deals);
      window.scrollTo(0, 0);
      return;
    }
  }
  const shown = applySort(applyFilters(deals, state), state.sort);
  renderList(app, shown, deals.length);
}

function wire() {
  fillSelect($("category"), unique("category"), "All categories");
  fillSelect($("store"), unique("store"), "All stores");
  fillDiscounts($("discount"));
  fillSorts($("sort"));
  $("search").addEventListener("input", (e) => { state.query = e.target.value; render(); });
  $("category").addEventListener("change", (e) => { state.category = e.target.value; render(); });
  $("store").addEventListener("change", (e) => { state.store = e.target.value; render(); });
  $("discount").addEventListener("change", (e) => { state.minDiscount = Number(e.target.value); render(); });
  $("sort").addEventListener("change", (e) => { state.sort = e.target.value; render(); });
  $("newlows").addEventListener("change", (e) => { state.newLowsOnly = e.target.checked; render(); });
  $("clear").addEventListener("click", () => {
    Object.assign(state, { query: "", category: "All", store: "All", minDiscount: 0, newLowsOnly: false, sort: "best" });
    $("search").value = "";
    $("category").value = "All";
    $("store").value = "All";
    $("discount").value = "0";
    $("sort").value = "best";
    $("newlows").checked = false;
    render();
  });
  window.addEventListener("hashchange", render);
}

function readHashParams() {
  // Shareable filtered views: #/?category=TVs&newlows=1&sort=pct&q=dyson
  // lets a link open the board already filtered, and lets the screenshots
  // show a filter visibly working without a click.
  if (!location.hash.startsWith("#/?")) return;
  const params = new URLSearchParams(location.hash.slice(3));
  const q = params.get("q");
  if (q) state.query = q;
  const cat = params.get("category");
  if (cat && (cat === "All" || deals.some((d) => d.category === cat))) state.category = cat;
  const store = params.get("store");
  if (store && (store === "All" || deals.some((d) => d.store === store))) state.store = store;
  const min = Number(params.get("min"));
  if (Number.isFinite(min) && min >= 0 && min <= 90) state.minDiscount = min;
  if (params.get("newlows") === "1") state.newLowsOnly = true;
  const sort = params.get("sort");
  if (sort && SORTS[sort]) state.sort = sort;
}

function syncControls() {
  $("search").value = state.query;
  $("category").value = state.category;
  $("store").value = state.store;
  $("discount").value = String(state.minDiscount);
  $("sort").value = state.sort;
  $("newlows").checked = state.newLowsOnly;
}

$("checked").textContent = "Prices checked " + CHECKED_LABEL;
renderStats();
wire();
readHashParams();
syncControls();
render();
