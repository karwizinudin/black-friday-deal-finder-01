# Discount Detective — Black Friday 2026

[![make.fun](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/karwizinudin/black-friday-deal-finder-01/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/karwizinudin/black-friday-deal-finder-01/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01)

A static deal-finder site of **real Black Friday and Cyber Monday 2026 deals** — 34 deals from Amazon, Walmart, Best Buy and Target, each with its store link, sale price, usual price, discount and check time, plus an honest verdict on whether it is really a deal.

Every price was read from a published deals roundup on 28 November 2026 (The Shortcut, TradingView/Benzinga, FINCHANNEL, the Hunt4Freebies live list, the Yahoo Shopping roundup, or a live price-check video), each naming the store and the price. The board says where each price was read and when.

## What it does

- Search by product, store or category; filter by category, store and minimum discount; sort by best deal, biggest % off, biggest $ saved or price
- "New lows only" toggle — 13 of the 34 deals are at or below the season's best price
- A page for every deal (`#/deal/<id>`) with the full facts and the reasoning behind its verdict
- Works offline from static files, on desktop and on a phone

## Layout

- `app/` — the site: `index.html`, `style.css`, `main.js` (bootstrap + routing), `views.js` (rendering), `filters.js` (filter/sort logic), `data.js` (the 34 checked deals)
- `main.ts` — the hand-in program: copies `app/` and `screenshots/` to `/output` and writes `dossier.json`
- `vendor/makefun-frontend.ts` — the kit's dossier library, unchanged
- `screenshots/` — renders of the site running

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Serve `app/` with any static server to open it in a browser.
