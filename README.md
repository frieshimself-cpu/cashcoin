# 💸 CASHLESS ($CASHLESS) — Website

Landing page for a pump.fun memecoin whose whole gimmick is simple:
**100% of the creator rewards get airdropped back to holders in SOL.**
No staking, no claiming — just hold and get paid.

Pure static HTML/CSS/JS. No build step, no dependencies. Works on GitHub
Pages, Netlify, Vercel, or any static host.

## 🚀 Quick start

Open `index.html` in a browser, or serve locally:

```bash
python3 -m http.server 8080
# → http://localhost:8080
```

## ⚙️ Customize (one file)

Everything you need to edit lives in the `CONFIG` block at the top of
[`js/main.js`](js/main.js):

| Setting | What it does |
| --- | --- |
| `CONTRACT_ADDRESS` | Your token mint. Empty = site shows "TBA — drops at launch". When set, the Buy/Chart buttons auto-link to pump.fun and Dexscreener. |
| `DISTRIBUTION_WALLET` | The public wallet that claims creator rewards and sends airdrops. When set, the site links it on Solscan and shows its live SOL balance via public RPC. |
| `LINKS` | Twitter/X, Telegram, plus optional overrides for the pump.fun and chart URLs. |
| `PAYOUT_INTERVAL_HOURS` | Cadence for the "next drop" countdown (ticks to the next UTC boundary). `0` hides the timer. |
| `DEMO_MODE` | `true` shows sample numbers labeled as samples. Set to `false` once real stats/payouts are in. |
| `STATS` | Scoreboard numbers: SOL distributed, airdrops completed, wallets paid. |
| `PAYOUTS` | Rows for the on-chain payout history table (`when`, `sol`, `holders`, `tx` Solscan link). |

At launch: paste your CA + rewards wallet, flip `DEMO_MODE` to `false`,
and update `PAYOUTS` after each drop with the real Solscan tx link.

## 🌐 Deploy to GitHub Pages

1. Push this repo to GitHub.
2. Repo **Settings → Pages → Source**: deploy from branch, root folder.
3. Site goes live at `https://<user>.github.io/cashcoin/`.

## 📁 Structure

```
index.html      # single-page site (hero, how-it-works, stats, proof, FAQ)
css/style.css   # dark money-green theme
js/main.js      # CONFIG + countdown, ticker, counters, live RPC balance
```

## ⚠️ Disclaimer

This is a memecoin website template. Nothing here is financial advice.
Creator-reward distributions depend on pump.fun's fee program and trading
volume and are not guaranteed.
