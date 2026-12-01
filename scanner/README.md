# Forbidden Rites market scanner

The hourly GitHub Actions job runs independently of the desktop overlay. It prices currency downgrades (one higher-tier orb disenchants into three lower-tier orbs) and selected material baskets for helmets, bows and tablets. Exchange averages are indicative. A positive conversion margin can disappear after spreads and fees. Rare gear needs comparable sales before a profit estimate is meaningful.

The private `profit-snapshots` branch stores latest.json and the last 168 successful hourly observations in history.json. The Profit tab refreshes when opened and hourly while open. It reads the snapshot directly when accessible and uses GitHub CLI for authenticated access to this private repository. Install GitHub CLI and sign in with `gh auth login` on each desktop. No token is bundled in the app.

## Recording sales

Add completed batches to [sales.json](sales.json). The hourly scanner ranks crafts with recent evidence by estimated profit per attempt. Each entry covers one recipe in one league. Use the exact recipe name from the snapshot. Enter all attempts, including failed and unsold items. Use net realised proceeds, zero for unsold items, and record each batch once. Use the actual quantity of the listed input basket consumed; include bases, extras and other costs separately in Divine Orbs. If the inputs cannot be expressed as whole baskets plus extras, use the common basket quantity and put the remaining materials in other costs.

Example format (illustrative numbers only):

```json
[{"league":"Forbidden Rites","recipe":"Putrefaction helmet","closedAt":"2026-11-30T18:00:00Z","attempts":10,"basketsUsed":10,"revenueDivine":12,"otherCostsDivine":4}]
```

The estimate is (total realised revenue − other costs − basket count × current basket cost) / total attempts. It uses batches closed within seven days. Missing market prices, a different pricing unit or missing recent sales suppress the estimate. Material cost changes compare against the preceding stored hour. Old snapshots remain readable in older builds. Use history.json for the full series.

Run locally with Node 22: `node scanner/scan.mjs ./snapshots`. Actions can also run the scanner manually. Scheduled workflows run on the default branch.

[Market API](https://poe.ninja/docs/api) · [Vendor currency conversion](https://www.poe2wiki.net/wiki/Vendor)
