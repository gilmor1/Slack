# Used Apple Value Finder

An end-to-end research and shopping tool for used Apple products. It answers one
question: **how many years of Apple software updates do you get per dollar of used
price?** — and links straight to real listings so you can buy the winner.

## Pages

- **`index.html` — Stack rank.** Every tracked device ranked by cost per year of
  remaining updates (toggle to rank by update runway or raw price), a price-vs-runway
  scatter chart, and a full table where every price is a live buy link. Filter by
  iPhone / iPad / Mac / Watch.
- **`compare.html` — Comparison tool.** Pick up to four devices for a head-to-head:
  best used price, years of updates left, cost per update-year (best value flagged),
  vendor-by-vendor buy links, and a support-runway timeline (major-OS phase vs
  security-only tail, with a "today" marker). Deep-linkable via `?d=iphone-13,ipad-air-5`.

## How the numbers work

- **Updates left** = years until the device is expected to stop receiving *security*
  updates from Apple. Entries are `confirmed` where Apple has already announced the
  drop (e.g. watchOS 27 ended major updates for Series 7/8, SE 2, and Ultra 1 at
  WWDC 2026) and `estimated` where projected from Apple's historical support pattern
  (iPhones ~6–8 major iOS versions + ~2 years of security patches; Apple Silicon Macs
  ~7–8 years; watches ~4–5 years).
- **Prices** were researched from live listings on Swappa, Back Market, Apple
  Certified Refurbished, Walmart Restored, Amazon Renewed, and Best Buy for unlocked,
  good/refurbished-condition devices at base storage. Each price carries its purchase
  URL. Prices marked `~` are verified market levels where the exact live listing
  fluctuates; the link goes to the vendor's page for that model.
- **Cost per update-year** = best price ÷ updates left. Lower is better.

The research date is pinned in `data/devices.js` (`DATA_ASOF` / `DATA_NOW`) so the
math matches the cited prices. To refresh, re-research prices and support news and
update that one file — everything else is derived.

## Running it

Static site, no build step:

```sh
cd apple-value-finder
python3 -m http.server 8080
# open http://localhost:8080
```

(Opening `index.html` directly from disk also works.)

## Files

```
index.html        stack-rank page
compare.html      comparison page
data/devices.js   the dataset: devices, support outlook, prices with buy URLs
assets/app.js     scoring + chart/table rendering (vanilla JS, inline SVG)
assets/style.css  styles, light + dark
```

Not affiliated with Apple. Update projections beyond announced OS versions are
estimates and can change at any WWDC.
