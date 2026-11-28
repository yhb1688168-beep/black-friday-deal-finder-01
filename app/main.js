// Friday Verdict: a deal finder that runs from its own files, no network.
// Routes: #/ is the board (search + filters + sort), #/deal/<id> is one deal.
// window.__shotReady is false while a page renders and true once it is on
// screen, so a screenshot script knows when to capture.

import { deals } from "./data.js";
import { dealPage, listPage, missingPage, filterDeals, sortDeals } from "./views.js";
import { percentOff } from "./verdicts.js";

const app = document.getElementById("app");

const state = { q: "", category: "", store: "", minOff: 0, sort: "verdict" };

function rerenderGrid() {
  const grid = document.getElementById("grid");
  const count = document.getElementById("count");
  if (!grid || !count) return;
  const shown = sortDeals(filterDeals(state), state.sort);
  // Reuse the list page's card markup by rendering the whole list page's
  // grid section through a temporary container.
  const tmp = document.createElement("div");
  tmp.innerHTML = listPage(state);
  grid.innerHTML = tmp.querySelector("#grid").innerHTML;
  count.textContent = `${shown.length} of ${deals.length} deals shown`;
}

function wireControls() {
  const q = document.getElementById("q");
  const category = document.getElementById("category");
  const store = document.getElementById("store");
  const minOff = document.getElementById("minOff");
  const sort = document.getElementById("sort");
  if (q) q.addEventListener("input", () => { state.q = q.value; rerenderGrid(); });
  if (category) category.addEventListener("change", () => { state.category = category.value; rerenderGrid(); });
  if (store) store.addEventListener("change", () => { state.store = store.value; rerenderGrid(); });
  if (minOff) minOff.addEventListener("change", () => { state.minOff = Number(minOff.value); rerenderGrid(); });
  if (sort) sort.addEventListener("change", () => { state.sort = sort.value; rerenderGrid(); });
}

function render() {
  window.__shotReady = false;
  const match = location.hash.match(/^#\/deal\/([^/?]+)/);
  if (match) {
    const found = deals.find((d) => d.id === decodeURIComponent(match[1]));
    document.title = `${found ? found.title : "Not found"} | Friday Verdict`;
    app.innerHTML = found ? dealPage(found) : missingPage();
  } else {
    document.title = "Friday Verdict — Black Friday deal finder";
    app.innerHTML = listPage(state);
    wireControls();
  }
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

window.addEventListener("hashchange", render);
render();

// Keep percentOff referenced for the outline: the discount math lives here.
void percentOff;
