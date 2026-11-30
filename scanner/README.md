# Forbidden Rites market scanner

The hourly GitHub Actions job runs independently of the desktop overlay. It prices currency downgrades (one higher-tier orb disenchants into three lower-tier orbs) and selected material baskets for helmets, bows and tablets. Exchange averages are indicative. A positive conversion margin can disappear after spreads and fees. Rare gear needs comparable sales before a profit estimate is meaningful.

The private `profit-snapshots` branch stores latest.json and the last 168 successful hourly observations in history.json. The desktop Profit tab reads the latest snapshot through GitHub CLI using the player's existing repository access. Install GitHub CLI and sign in with `gh auth login` on each desktop. No token is bundled in the app.

Run locally with Node 22: `node scanner/scan.mjs ./snapshots`. Actions can also run the scanner manually. Scheduled workflows run on the default branch.

[Market API](https://poe.ninja/docs/api) · [Vendor currency conversion](https://www.poe2wiki.net/wiki/Vendor)
