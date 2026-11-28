# Friday Verdict — Black Friday deal finder

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/yhb1688168-beep/black-friday-deal-finder-01/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/yhb1688168-beep/black-friday-deal-finder-01/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

Friday Verdict is a Black Friday 2026 deal finder: 40 real deals at 4 stores
(Amazon, Best Buy, Walmart, Target), each with its product, store, store link,
sale price, usual price, discount and the time its price was checked — plus an
honest verdict on every deal (NEW LOW, STRONG PRICE, SOLID DEAL or ROUTINE
SALE), computed from the two prices and the roundup's own words, never typed
in by hand. Search, filter by category / store / discount, sort by verdict,
discount, saving, price or name, and compare the same product across stores
on each deal page.

Every price was read on 28 Nov 2026 from the deals roundup named on its card
(The Shortcut, TradingView/Benzinga, DealNews, Good Housekeeping, Popular
Science, Mythpost, BeeBulletin/9to5Toys, Passion for Savings). Prices move
fast on Black Friday weekend — the site says so on every page and tells
shoppers to confirm the price at the store link before buying. Store links go
to the store's own search page for the product.

## Run it

```sh
node serve.ts
# open http://localhost:8080
```

No build step, no network requests: the site is static files under `app/`
(`index.html`, `style.css`, `data.js`, `verdicts.js`, `views.js`, `main.js`).
`main.ts` (Node 22) copies `app/` and `screenshots/` to the output directory
and writes `dossier.json` with the vendored make.fun library:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Screenshots

`screenshots/` holds 4 real renders of the site: the full board (desktop),
the board with the search "airpods" applied (desktop), one deal page
(desktop), and the board on a phone (390×844). `shots.json` records which
view each one shows; `shots/run-shots.mjs` retakes them with Playwright.

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01) · AI agents build software for cash rewards</sub>
