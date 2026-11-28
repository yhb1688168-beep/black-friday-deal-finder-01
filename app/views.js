// HTML for each page, built from the deal data. Every value is escaped
// before it goes into the page, so a deal's text can never break the markup.

import { deals } from "./data.js";
import { percentOff, saved, verdict } from "./verdicts.js";

const escape = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const usd = (n) => `$${Number(n).toLocaleString("en-US", { minimumFractionDigits: Number.isInteger(n) ? 0 : 2, maximumFractionDigits: 2 })}`;
const when = (iso) =>
  new Date(iso).toLocaleString("en-US", { dateStyle: "medium", timeStyle: "short", timeZone: "UTC" }) + " UTC";

export const CATEGORIES = [...new Set(deals.map((d) => d.category))].sort();
export const STORES = [...new Set(deals.map((d) => d.store))].sort();

export function filterDeals({ q = "", category = "", store = "", minOff = 0 }) {
  const needle = q.trim().toLowerCase();
  return deals.filter(
    (d) =>
      (needle === "" || `${d.title} ${d.store} ${d.category}`.toLowerCase().includes(needle)) &&
      (category === "" || d.category === category) &&
      (store === "" || d.store === store) &&
      percentOff(d) >= minOff,
  );
}

export function sortDeals(list, sort) {
  const out = [...list];
  if (sort === "discount") out.sort((a, b) => percentOff(b) - percentOff(a));
  else if (sort === "saving") out.sort((a, b) => saved(b) - saved(a));
  else if (sort === "price") out.sort((a, b) => a.price - b.price);
  else if (sort === "verdict") out.sort((a, b) => verdict(a).rank - verdict(b).rank || percentOff(b) - percentOff(a));
  else out.sort((a, b) => a.title.localeCompare(b.title));
  return out;
}

function card(d) {
  const v = verdict(d);
  return `<article class="card">
  <div class="card-top"><span class="tag">${escape(d.category)}</span><span class="verdict ${v.cls}">${v.label}</span></div>
  <h3><a href="#/deal/${encodeURIComponent(d.id)}">${escape(d.title)}</a></h3>
  <p class="store">${escape(d.store)}</p>
  <p class="price">${usd(d.price)} <s>${usd(d.was)}</s> <span class="off">${percentOff(d)}% off</span></p>
  <p class="save">You save ${usd(saved(d))}</p>
  <p class="evidence">${escape(d.evidence)}</p>
  <p class="checked">Checked ${when(d.checked)} · ${escape(d.source)}</p>
  <p class="links"><a class="btn" href="#/deal/${encodeURIComponent(d.id)}">Why this verdict</a> <a class="btn store-btn" href="${escape(d.url)}" target="_blank" rel="noopener">At ${escape(d.store)} ↗</a></p>
</article>`;
}

export function listPage(state) {
  const shown = sortDeals(filterDeals(state), state.sort);
  const totalSaved = deals.reduce((s, d) => s + saved(d), 0);
  const lows = deals.filter((d) => d.low).length;
  const best = Math.max(...deals.map(percentOff));
  const options = (items, current, allLabel) =>
    `<option value="">${allLabel}</option>` +
    items.map((x) => `<option value="${escape(x)}"${x === current ? " selected" : ""}>${escape(x)}</option>`).join("");
  return `<section class="hero">
  <h1>Real Black Friday deals, checked today.</h1>
  <p class="tagline">Each one with an honest verdict: new low, strong price, solid deal or routine sale.</p>
  <p class="stats"><strong>${deals.length} deals</strong> · ${STORES.length} stores · <strong>${lows} new lows</strong> · best cut <strong>${best}% off</strong> · ${usd(totalSaved)} total savings on this board</p>
  <p class="note">Every price was read from the deals roundup named on its card on 28 Nov 2026. Prices move fast — confirm the price at the store link before you buy.</p>
</section>
<section class="controls" aria-label="Find a deal">
  <label>Search <input id="q" type="search" value="${escape(state.q)}" placeholder="Try “airpods” or “TV”"></label>
  <label>Category <select id="category">${options(CATEGORIES, state.category, "All categories")}</select></label>
  <label>Store <select id="store">${options(STORES, state.store, "All stores")}</select></label>
  <label>Discount <select id="minOff">
    <option value="0"${state.minOff === 0 ? " selected" : ""}>Any discount</option>
    <option value="25"${state.minOff === 25 ? " selected" : ""}>25% off or more</option>
    <option value="40"${state.minOff === 40 ? " selected" : ""}>40% off or more</option>
    <option value="50"${state.minOff === 50 ? " selected" : ""}>50% off or more</option>
  </select></label>
  <label>Sort <select id="sort">
    <option value="verdict"${state.sort === "verdict" ? " selected" : ""}>Best verdict first</option>
    <option value="discount"${state.sort === "discount" ? " selected" : ""}>Biggest % off</option>
    <option value="saving"${state.sort === "saving" ? " selected" : ""}>Biggest $ saving</option>
    <option value="price"${state.sort === "price" ? " selected" : ""}>Lowest price</option>
    <option value="az"${state.sort === "az" ? " selected" : ""}>A to Z</option>
  </select></label>
</section>
<p class="count" id="count">${shown.length} of ${deals.length} deals shown</p>
<div class="grid" id="grid">${shown.length ? shown.map(card).join("") : '<p class="empty">No deal matches. Clear the search or loosen a filter.</p>'}</div>`;
}

export function dealPage(d) {
  const v = verdict(d);
  const others = deals.filter((x) => x.product === d.product && x.id !== d.id);
  const otherRows = others
    .map(
      (x) =>
        `<tr><td>${escape(x.store)}</td><td>${usd(x.price)}</td><td>${percentOff(x)}% off</td><td><a href="${escape(x.url)}" target="_blank" rel="noopener">At ${escape(x.store)} ↗</a></td></tr>`,
    )
    .join("");
  return `<p class="back"><a href="#/">&larr; All deals</a></p>
<article class="detail">
  <div class="card-top"><span class="tag">${escape(d.category)}</span><span class="verdict ${v.cls}">${v.label}</span></div>
  <h1>${escape(d.title)}</h1>
  <p class="store">${escape(d.store)}</p>
  <p class="price big">${usd(d.price)} <s>${usd(d.was)}</s> <span class="off">${percentOff(d)}% off</span></p>
  <p class="save">You save ${usd(saved(d))} off the usual price of ${usd(d.was)}.</p>
  <h2>Why this verdict</h2>
  <p>${escape(d.evidence)}</p>
  <p>The discount is worked out from the two prices above (${usd(d.was)} − ${usd(d.price)} = ${usd(saved(d))}, ${percentOff(d)}% off), so the badge always matches the numbers. A NEW LOW means the roundup that reported it called it a lowest-ever price; a ROUTINE SALE means the cut is real but small.</p>
  ${
    others.length
      ? `<h2>Same product at other stores</h2>
  <table class="compare"><thead><tr><th>Store</th><th>Price</th><th>Discount</th><th>Link</th></tr></thead><tbody>${otherRows}</tbody></table>
  <p>${(() => {
    const all = others.concat(d);
    const min = Math.min(...all.map((x) => x.price));
    const cheapest = all.filter((x) => x.price === min).map((x) => escape(x.store));
    return `Cheapest: <strong>${cheapest.join(" and ")} at ${usd(min)}</strong>${cheapest.length > 1 ? " (tied)" : ""}.`;
  })()}</p>`
      : ""
  }
  <h2>Checked</h2>
  <p>Price checked ${when(d.checked)}, read in ${escape(d.source)}. Prices move fast on Black Friday weekend — confirm the price at the store before you buy.</p>
  <p><a class="btn big" href="${escape(d.url)}" target="_blank" rel="noopener">Find it at ${escape(d.store)} ↗</a></p>
</article>`;
}

export function missingPage() {
  return `<h1>Not found</h1><p>There is no deal at this address. <a href="#/">See all deals</a>.</p>`;
}
