# Robinhood Coin ($RHC) — Archaeology Dossier

Deep-research dossier on the 2017 **RobinhoodCoin** project (github.com/robinhoodcoin) and
everything connected to it, compiled 2026-07-11. Facts below were gathered from primary
sources (GitHub, archive.org, on-chain explorers) and the core claims were adversarially
verified (3-verifier votes; votes noted where relevant).

---

## TL;DR

- The 2017 contract is real, complete, and **was never deployed to any mainnet** — the
  team's own website config says `mainnet = { address: "0x0" }`. It only ever ran on the
  Rinkeby **testnet**. The relaunch lane "the lost 2017 Robin Hood contract, deployed at
  last" is factually defensible.
- The project had a **secret custom domain — robinhoodcoin.net** — fully preserved on the
  Wayback Machine: the original satirical landing page (Aug 2017), a team page naming five
  developers (Nov 2017), a "List of Elites" scoreboard (2018), and the site's JS config
  proving testnet-only (2019).
- The builders were **real Storj engineers**: Alexander Leitner (@aleitner, Founder) plus
  braydonf, mobyvb, bookchin (Gordon Hall), frdwrd. They shipped it as a joke side project,
  went back to Storj v3 in 2018, and let it die. Last sign of life: March 29, 2019.
- **Timing (verified this week):** Robinhood Chain (the brokerage's Arbitrum L2) went live
  on mainnet July 1, 2026; pump.fun added Robinhood Chain tokens July 8; CASHCAT (a
  Robinhood-mascot lore coin) hit ~$105M; Vlad Tenev now says the chain "works great for
  memes too." **No one has run the 2017 RHC revival narrative yet.**

---

## 1. The contract (verified 3-0)

Source: [`contracts/RobinhoodCoin.sol`](https://github.com/robinhoodcoin/RobinhoodCoin/blob/master/contracts/RobinhoodCoin.sol)
([raw](https://raw.githubusercontent.com/robinhoodcoin/RobinhoodCoin/master/contracts/RobinhoodCoin.sol))

| Field | Value |
| --- | --- |
| Name | `Robinhood Coin` |
| Symbol | `RHC` |
| Decimals | `0` |
| Total supply | `1,000,000,000,000` (1 trillion) |
| Pragma | `solidity ^0.4.13` |
| License | **None** (no license file in repo) |

Signature mechanics (the fingerprint):

- `GetPaid(uint _nonce)` — proof-of-work mining paid out of a **government** address.
- `TakeFromTheRich(uint _nonce) payable` — robbery mining from any address holding ≥1% of
  supply ("rich dudes"); sending ether steals proportionally more.
- Transfer tax on every transfer; `setTaxPercent(uint _newTaxPercent)` guarded by an
  `ownerOrKing` modifier.
- **King**: any holder of >50% of supply. The king is tax-exempt and collects the taxes:
  `address taxCollector = (king == 0x0) ? government : king;`
- **Elite**: ≥80% of supply, tracked separately.
- Also present: `buyRobinhoodCoin()` (payable), `withdrawEther()`, difficulty knobs
  (`robberyDifficulty`, `paydayDifficulty`), and events named `Robbery`, `Payday`, `Tax`,
  `Elite`.

## 2. Timeline (verified 3-0)

| Date | Event |
| --- | --- |
| 2017-08-18 | Org created (19:16:08Z) **and** first commit: *"Steal from the rich"* — robbery + tax existed from day one |
| 2017-08-23 | *"Add government"* |
| 2017-08-25 | Pay-ether-to-steal-more added |
| 2017-08-30 | *"Add king"* — the 51% mechanic |
| 2017-08-21 | Earliest Wayback capture of robinhoodcoin.net (site live within days of first commit) |
| 2017-11-21 | PR #1 merged: *"king can collect taxes trololololol"* by Gordon Hall (bookchin) |
| 2018-01-31 | Last contract commit: *"Elite and king requirements were flipped"* — 32 commits total, single branch |
| 2019-03-29 | Org's final sign of life: *"Update developers.html"* on the website repo |
| 2024-07-21 | Last archive.org capture of robinhoodcoin.net still returning HTTP 200 |
| 2026-07-11 | robinhoodcoin.net no longer resolves; repos unchanged (4 stars, 1 fork) |

Note: an earlier draft claim that the project "died January 2018" was **refuted 0-3** —
contract development ended Jan 31, 2018, but the true last activity is the Mar 29, 2019
website commit. Use the later date in any lore.

## 3. The secret website: robinhoodcoin.net (Wayback receipts)

The GitHub Pages repo (`robinhoodcoin.github.io`) 301-redirected to a **custom paid
domain, robinhoodcoin.net**, which archive.org captured repeatedly:

- **The original landing page** ([Aug 21, 2017 capture](https://web.archive.org/web/20170821112807/http://robinhoodcoin.net/)) —
  page title "Robin Hood", a spinning money-bag image (`bag.png`, CSS `spin` keyframe), a
  `<marquee>introducing</marquee>`, and mirrored pitches:
  *"are you POOR??? do you hate RICH PEOPLE and want to take all their money??????"* /
  *"are you RICH??? do you hate POOR PEOPLE and want to take all their money??????"*
  The headline links straight to github.com/robinhoodcoin/RobinhoodCoin.
- **The team page** ([Nov 27, 2017 capture](https://web.archive.org/web/20171127134648/http://robinhoodcoin.net/developers.html)) —
  full roster with joke titles: **aleitner "Founder // Elite Software Master IV"**,
  braydonf "Chief Mining Officer", mobyvb "Web UI/UX Specialist", bookchin "1337 hacker",
  frdwrd "Chief Strategy Officer". Also shows an ETH donation address:
  `0xf38148093326FDC16A421a760476AA567478F869`.
- **The scoreboard** ([Jul 18, 2018 capture](https://web.archive.org/web/20180718163925/http://robinhoodcoin.net/scoreboard.html)) —
  titled **"List of Elites"**, with Elites/Wealthy tabs and Rinkeby/Mainnet dropdowns
  (mainnet queried via Infura but never populated; page defaults to Rinkeby `richDudes`).
- **The smoking gun** ([Jan 9, 2019 capture of application.js](https://web.archive.org/web/20190109190127/http://robinhoodcoin.net/assets/javascript/application.js)) —
  the site's own config:
  `const mainnet = { address: "0x0", name: "Robinhood Coin", json: "[]" };`
  Rinkeby testnet deployments: `0x6366a6ea81a0be8e3bb07de9f8010ce98955acf2`
  (first, seen in the [Dec 30, 2017 capture](https://web.archive.org/web/20171230103412/http://robinhoodcoin.net/assets/javascript/application.js))
  and `0x8d04c0be85f960bd36262e99f144f921d351d3bc` (v2). The embedded ABI matches the
  GitHub source exactly (GetPaid / TakeFromTheRich / setTaxPercent / king / Robbery /
  Payday / Tax / Elite).
- Last live capture: [Jul 21, 2024](http://web.archive.org/web/20240721100318/https://www.robinhoodcoin.net/).
  The domain is dead today.

(These website claims were extracted from primary archive.org captures; they were not in
the adversarially-verified top-25 batch — see Caveats.)

## 4. The people (verified; identity of bookchin = medium confidence)

- **Alexander Leitner (@aleitner)** — Founder. Atlanta, GA; "C and golang application
  developer." Sole public member of the org; his profile lists exactly two orgs:
  @robinhoodcoin and @tardigradio (a Storj brand). ~30 commits to storj/storj June
  2018–Aug 2019, i.e. he moved onto Storj v3 within months of RHC's last contract commit.
  LinkedIn suggests he later joined Keeper Security. (3-0 verified)
- **Gordon Hall (bookchin)** — one immortal commit, SHA `78ecc89`, Nov 21, 2017:
  *"king can collect taxes trololololol"* via
  [PR #1](https://github.com/robinhoodcoin/RobinhoodCoin/pull/1) — the commit that made
  the king collect the taxes. External sources (FSF LibrePlanet 2017 speaker bio,
  0xacab.org/bookchin, Crunchbase) identify bookchin as Gordon Hall, former Storj Labs
  lead engineer. **Caution:** the account was renamed (now @161chihuahuas) and the current
  github.com/bookchin handle is recycled by someone else — do not cite or contact it.
- **braydonf, mobyvb, frdwrd** — named on the archived team page; braydonf and mobyvb are
  well-known Storj engineer handles.

## 5. On-chain: the verified negative + the impostor (verified 3-0)

- **Never deployed:** 4byte.directory (1,177,436 signatures) contains **zero** entries for
  `TakeFromTheRich(uint256)` (selector `0xe46bae8d`) or capital-G `GetPaid(uint256)`
  (`0x8575fbc0`); Blockscout's mainnet token index has no token matching the
  0-decimals / 1e12-supply / RHC fingerprint. An unverified, never-indexed deployment
  can't be 100% excluded, but every indexed trace is absent.
- **The impostor:** the only mainnet token named "Robin Hood Coin" (RHC) is
  [`0x6bfd333D47BF333e5D4676847480A0cBb743eB2c`](https://etherscan.io/token/0x6bfd333d47bf333e5d4676847480a0cbb743eb2c)
  — a stock HumanStandardToken template deployed 2018-06-21 by
  `0x3f552630E1D0fA6B68f3C18Ad253853C7a217461`. 8 decimals, total supply 1.0 token,
  **0 holders, 0 transfers**, none of the RHC mechanics. Provably unrelated; never cite it
  as the project's deployment (good lore though: even the impostor is dead and empty).

## 6. The 2026 window (news sources, July 8–10, 2026)

- **Robinhood Chain is live**: mainnet July 1, 2026 (Arbitrum-based L2, launched at the
  London "The World Is Flat" keynote; Uniswap + Chainlink day one; testnet since Feb 10).
- **pump.fun added Robinhood Chain token support July 8, 2026** — no bridging, SOL
  settlement. (~11,825 new tokens launched in one 24h window.)
- **CASHCAT** — a lore coin built on Robinhood's abandoned cat mascot ("fan fiction with a
  ticker," not made by Robinhood) — hit ~$105M mcap; one wallet turned $838 into ~$917k.
  Chain TVL $107.8M (+160%/day), ~$563M/24h DEX volume.
- **Vlad Tenev flipped** from "memecoins are largely a dead end" (July 2) to "it works
  great for memes too" (~July 8).
- **Nobody has run the 2017 RHC revival narrative** — zero coverage found of any
  "original Robinhood Coin" token. Lore-archaeology (CASHCAT) is the winning template on
  this chain right now, and this lane is open.

## 7. Caveats & risks

1. **No license on the repo.** The 2017 code/name/assets have no license grant; reusing
   them verbatim is legally gray, and "Robinhood" is a live trademark of Robinhood
   Markets. Market it as a *revival by fans*, never as the original team returning.
2. The no-mainnet-deployment finding is strong negative evidence, not absolute proof — an
   unverified, unindexed deployment can't be categorically ruled out without a
   bytecode-level chain scan for selectors `0x8575fbc0` / `0xe46bae8d`.
3. The website-archive (§3) and 2026-market (§6) sections come from primary/secondary
   sources but were outside the adversarially-verified claim batch; the core claims
   (§1, §2, §4, §5) each carried 3-0 or 2-1 verifier votes.
4. No bitcointalk/Reddit/Twitter announcement of the 2017 project was found — consistent
   with the team never publicly promoting it (they built it, showed friends, moved on).
5. GitHub profile data is self-reported and current as of 2026-07-11; commit dates are
   author-supplied metadata.

## 8. Open questions

- Does a bytecode-level scan of mainnet + dead testnets find any unverified RHC deploy?
- Any public statement from Leitner or Hall on why they abandoned it? (Best guess: Storj
  v3 crunch, 2018.)
- Does the donation address `0xf38148...F869` connect to other wallets/activity worth
  including in the lore?

## Primary sources

- https://github.com/robinhoodcoin · https://github.com/robinhoodcoin/RobinhoodCoin ·
  https://github.com/robinhoodcoin/RobinhoodCoin/pull/1 ·
  https://github.com/robinhoodcoin/robinhoodcoin.github.io ·
  https://github.com/robinhoodcoin/Miner-cli · https://github.com/aleitner
- Wayback: captures of robinhoodcoin.net dated 2017-08-21, 2017-11-27, 2017-12-30,
  2018-07-18, 2019-01-09, 2024-07-21 (URLs inline above)
- On-chain: ethplorer.io / eth.blockscout.com / etherscan.io for
  `0x6bfd333D47BF333e5D4676847480A0cBb743eB2c`; 4byte.directory signature API
- 2026 news: The Defiant (2026-07-08), CoinDesk (2026-07-09), crypto.news,
  Yahoo Finance (2026-07-09/10)
