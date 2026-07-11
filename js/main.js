/* ============================================================
   CASHLESS ($CASHLESS) — main.js
   ⚙️  EVERYTHING YOU NEED TO EDIT IS IN THIS CONFIG BLOCK.
   ============================================================ */

const CONFIG = {
  // Token contract address (mint). Leave "" until launch → site shows "TBA".
  CONTRACT_ADDRESS: "FoyQxMcyrJjFeTwDXSp9NtcGU1FjDPcB1JfyTLu8pump",

  // Public wallet that receives creator rewards and sends the airdrops.
  // Leave "" until launch. When set, the site links it on Solscan and
  // pulls its live SOL balance from public RPC.
  DISTRIBUTION_WALLET: "",

  // Social / market links. "" hides nothing — buttons fall back to sane defaults.
  LINKS: {
    twitter: "https://x.com/",
    telegram: "https://t.me/",
    // pumpfun/chart are auto-built from CONTRACT_ADDRESS when set;
    // override here only if you want custom URLs.
    pumpfun: "",
    chart: "",
  },

  // Payout cadence in hours. Countdown ticks to the next UTC boundary
  // (e.g. 6 → drops at 00:00, 06:00, 12:00, 18:00 UTC). Set 0 to hide.
  PAYOUT_INTERVAL_HOURS: 6,

  // Scoreboard numbers shown until you wire up real data.
  // When DEMO_MODE is true the site labels them as sample numbers.
  DEMO_MODE: true,
  STATS: {
    solDistributed: 12.7,
    payoutsCompleted: 18,
    walletsPaid: 421,
  },

  // Payout history rows: { when, sol, holders, tx }.
  // tx is a full Solscan tx URL. Replace with real drops after launch.
  PAYOUTS: [
    { when: "Example — 2h ago", sol: 1.82, holders: 402, tx: "" },
    { when: "Example — 8h ago", sol: 2.4, holders: 397, tx: "" },
    { when: "Example — 14h ago", sol: 0.97, holders: 380, tx: "" },
    { when: "Example — 20h ago", sol: 3.11, holders: 371, tx: "" },
  ],
};

/* ============================================================
   No edits needed below this line.
   ============================================================ */

const $ = (sel) => document.querySelector(sel);

/* ---------- derived links ---------- */
function resolveLinks() {
  const ca = CONFIG.CONTRACT_ADDRESS.trim();
  const wallet = CONFIG.DISTRIBUTION_WALLET.trim();
  return {
    twitter: CONFIG.LINKS.twitter || "https://x.com/",
    telegram: CONFIG.LINKS.telegram || "https://t.me/",
    pumpfun:
      CONFIG.LINKS.pumpfun ||
      (ca ? `https://pump.fun/coin/${ca}` : "https://pump.fun/"),
    chart:
      CONFIG.LINKS.chart ||
      (ca ? `https://dexscreener.com/solana/${ca}` : "https://dexscreener.com/"),
    wallet: wallet
      ? `https://solscan.io/account/${wallet}`
      : "https://solscan.io/",
  };
}

function wireLinks() {
  const links = resolveLinks();
  document.querySelectorAll("[data-link]").forEach((el) => {
    const key = el.getAttribute("data-link");
    if (links[key]) el.href = links[key];
  });
}

/* ---------- contract address box ---------- */
function initCaBox() {
  const ca = CONFIG.CONTRACT_ADDRESS.trim();
  const addrEl = $("#caAddress");
  const copyBtn = $("#caCopy");

  if (!ca) {
    addrEl.textContent = "TBA — drops at launch 👀";
    copyBtn.style.display = "none";
    return;
  }

  addrEl.textContent = ca;
  copyBtn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(ca);
    } catch {
      // http / older browsers fallback
      const range = document.createRange();
      range.selectNodeContents(addrEl);
      const sel = window.getSelection();
      sel.removeAllRanges();
      sel.addRange(range);
      document.execCommand("copy");
      sel.removeAllRanges();
    }
    copyBtn.textContent = "Copied ✓";
    setTimeout(() => (copyBtn.textContent = "Copy"), 1500);
  });
}

/* ---------- money rain ---------- */
function initMoneyRain() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const rain = $("#moneyRain");
  const EMOJI = ["💸", "💵", "🪂", "💰"];
  const COUNT = 14;
  for (let i = 0; i < COUNT; i++) {
    const s = document.createElement("span");
    s.textContent = EMOJI[i % EMOJI.length];
    s.style.left = `${(i / COUNT) * 100 + Math.random() * 5}%`;
    s.style.animationDuration = `${9 + Math.random() * 14}s`;
    s.style.animationDelay = `${-Math.random() * 20}s`;
    s.style.fontSize = `${16 + Math.random() * 14}px`;
    rain.appendChild(s);
  }
}

/* ---------- payout ticker ---------- */
function initTicker() {
  const ticker = $("#ticker");
  const items = CONFIG.PAYOUTS.filter((p) => p.sol > 0);

  const fakeAddr = () => {
    const chars = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz123456789";
    const pick = (n) =>
      Array.from({ length: n }, () => chars[Math.floor(Math.random() * chars.length)]).join("");
    return `${pick(4)}…${pick(4)}`;
  };

  const messages = [];
  if (CONFIG.DEMO_MODE) {
    for (let i = 0; i < 8; i++) {
      const amt = (0.05 + Math.random() * 0.6).toFixed(2);
      messages.push(
        `🪂 <span class="addr">${fakeAddr()}</span> received <span class="amt">${amt} SOL</span> <em>(sample)</em>`
      );
    }
  } else if (items.length) {
    items.forEach((p) =>
      messages.push(
        `🪂 Drop of <span class="amt">${p.sol} SOL</span> paid to <span class="addr">${p.holders} holders</span> — ${p.when}`
      )
    );
  }
  messages.push(`💸 100% of creator rewards go to <span class="amt">holders</span>`);
  messages.push(`💰 No staking. No claiming. <span class="amt">Just hold.</span>`);

  // Duplicate content so the -50% translate loops seamlessly.
  const half = messages
    .map((m) => `<span class="ticker-item">${m}</span>`)
    .join("");
  ticker.innerHTML = half + half;
}

/* ---------- animated counters ---------- */
function animateCount(el, target, decimals = 0, duration = 1400) {
  const start = performance.now();
  const step = (now) => {
    const t = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - t, 3);
    el.textContent = (target * eased).toLocaleString("en-US", {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    });
    if (t < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

function initStats() {
  const { solDistributed, payoutsCompleted, walletsPaid } = CONFIG.STATS;
  const cells = [
    [$("#statSol"), solDistributed, solDistributed % 1 ? 1 : 0],
    [$("#statPayouts"), payoutsCompleted, 0],
    [$("#statHolders"), walletsPaid, 0],
  ];

  if (CONFIG.DEMO_MODE) {
    $("#demoNote").hidden = false;
    $("#payoutDemoNote").hidden = false;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        cells.forEach(([el, target, dec]) => animateCount(el, target, dec));
        observer.disconnect();
      });
    },
    { threshold: 0.35 }
  );
  observer.observe($("#stats"));
}

/* ---------- countdown to next drop ---------- */
function initCountdown() {
  const el = $("#countdown");
  const hours = CONFIG.PAYOUT_INTERVAL_HOURS;
  if (!hours) {
    el.textContent = "Soon™";
    return;
  }
  const intervalMs = hours * 3600 * 1000;
  const tick = () => {
    const now = Date.now();
    const next = Math.ceil(now / intervalMs) * intervalMs;
    let diff = Math.max(0, next - now);
    const h = String(Math.floor(diff / 3600000)).padStart(2, "0");
    const m = String(Math.floor((diff % 3600000) / 60000)).padStart(2, "0");
    const s = String(Math.floor((diff % 60000) / 1000)).padStart(2, "0");
    el.textContent = `${h}:${m}:${s}`;
  };
  tick();
  setInterval(tick, 1000);
}

/* ---------- payout history table ---------- */
function initPayoutTable() {
  const tbody = $("#payoutRows");
  if (!CONFIG.PAYOUTS.length) {
    tbody.innerHTML = `<tr><td colspan="4" class="empty">First drop loading… 🪂 History appears here after launch.</td></tr>`;
    return;
  }
  tbody.innerHTML = CONFIG.PAYOUTS.map((p) => {
    const tx = p.tx
      ? `<a href="${p.tx}" target="_blank" rel="noopener">View ↗</a>`
      : `<span style="opacity:.5">—</span>`;
    return `<tr>
      <td>${p.when}</td>
      <td class="amt">${p.sol} SOL</td>
      <td>${p.holders}</td>
      <td>${tx}</td>
    </tr>`;
  }).join("");
}

/* ---------- live rewards-wallet balance (optional) ---------- */
async function fetchWalletBalance() {
  const wallet = CONFIG.DISTRIBUTION_WALLET.trim();
  if (!wallet) return;
  try {
    const res = await fetch("https://api.mainnet-beta.solana.com", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        jsonrpc: "2.0",
        id: 1,
        method: "getBalance",
        params: [wallet],
      }),
    });
    const data = await res.json();
    const lamports = data?.result?.value;
    if (typeof lamports !== "number") return;
    const sol = (lamports / 1e9).toFixed(2);
    $("#statsSub").innerHTML =
      `Every number below is verifiable on-chain. ` +
      `Rewards wallet currently holds <strong style="color:var(--neon-bright)">${sol} SOL</strong> pending the next drop.`;
  } catch {
    /* public RPC can rate-limit — fail silently, static copy remains */
  }
}

/* ---------- boot ---------- */
document.addEventListener("DOMContentLoaded", () => {
  wireLinks();
  initCaBox();
  initMoneyRain();
  initTicker();
  initStats();
  initCountdown();
  initPayoutTable();
  fetchWalletBalance();
  $("#year").textContent = new Date().getFullYear();
});
