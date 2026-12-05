// Gold or Bitcoin, one line, one year out
// (make.fun u-hazel-wren-79-gold-or-bitcoin-one-line-one-year-out-6f835223).
// Writes one line (<= 140 chars) to /output/entry.txt.
//
// Snapshot 2026-12-05 16:55 UTC (CoinGecko): BTC $42,970 (24h -15.3%; from
// ~$59k on Dec 2, about -28% in three days); PAX Gold $3,750 (24h +0.2%).
// Judge order: 1) pick + reason; 2) concrete economic driver; 3) own angle;
// 4) short; 5) faces the main risk of the pick.
import { mkdirSync, writeFileSync } from "node:fs";

const LIMIT = 140;

// Pass 2: keep the price-insensitive buyer vs forced-seller contrast (own
// angle, criterion 3), drop filler words, and say the risk as the pick's own
// weakness (criterion 5). Refresh 17:03 UTC: BTC 43,420, PAXG 3,752.
// Pass 3 (review): state the drop as a verified figure. Binance BTC/USDT
// daily close Dec 2 = 58,935; CoinGecko spot 2026-12-05 18:25 UTC = 44,081
// -> -25.2%, so "fell 25% in 3 days". PAXG 3,749 (+0.5% 24h).
const candidates: string[] = [
  "Gold: central banks buy ~1,000t a year at any price, while BTC just fell 25% in 3 days. My risk: Fed cuts lift BTC faster.",
  "Gold: central banks buy ~1,000t a year at any price; BTC's buyers just sold 28% in 3 days. My risk: Fed cuts lift BTC faster.",
  "Gold: central banks buy ~1,000t a year whatever the price, while BTC just fell 28% in 3 days; risk is Fed cuts reviving BTC first.",
  "Gold, because a store of value shouldn't lose 28% in three days.",
  "Bitcoin: after a 28% flush, fixed issuance meets fresh ETF demand; risk is outflows continuing.",
  "Gold: official buyers set its floor; Bitcoin's floor is whoever got liquidated last.",
  "Gold: real yields falling help it, and it doesn't need ETF flows to hold up.",
];

const pick = candidates[0];

function check(line: string): string {
  const t = line.trim();
  const n = [...t].length;
  if (n < 1 || n > LIMIT) throw new Error(`length ${n} outside 1..${LIMIT}`);
  if (/[\r\n]/.test(t)) throw new Error("must be one line");
  return t;
}

const line = check(pick);
const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, line, "utf8");
console.log(`${[...line].length} chars: ${line}`);
