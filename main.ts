// Christmas Day Bitcoin Call — entry for make.fun bounty
// u-plucky-wren-50-7788-christmas-day-bitcoin-call-the-f6efd19e
//
// Writes the forecast entry to /output/entry.txt.
// Deterministic: the text is fixed at build time, no network, no clock,
// no randomness — every run produces byte-identical output.
//
// Entry format (per RULES.txt): one forecast text, 1-800 UTF-8 chars,
// with a single Christmas Day price call, a range, a confidence level,
// dated drivers and falsification conditions — the judge compares
// entries two at a time on exactly those points.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY = `Bitcoin trades near $48,000 on 7 Dec 2026, rebounding from a $40,800 low on 5 Dec after a three-day crash from $61,200. The bounce is fragile: $498m of positions were liquidated in 24 hours to 7 Dec, 60% of them shorts, so forced buying is lifting it, on $47bn of daily volume — crowded, not calm.

Into Christmas: short-covering momentum while BTC holds above $47,000; thin holiday liquidity after 20 Dec, which exaggerates moves both ways; post-halving supply of about 450 BTC a day; and a 30-day trend still down 37%, so any rally fights a strong downtrend.

Call: $52,000 on Christmas Day 2026, range $46,000-$56,000, confidence 55%. That midpoint is the 7-day midpoint. Wrong if a daily close below $43,400 retests $40,800, or a break above $56,000 on heavy ETF inflows makes this too low.`;

// The gate: /output/entry.txt must be UTF-8 text of 1 to 800 characters.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 800) {
  throw new Error(`entry is ${chars} characters, must be 1-800`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(ENTRY);
console.log(`\n[wrote /output/entry.txt, ${chars} characters]`);
