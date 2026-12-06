// Bitcoin Price Tomorrow: One Number, One Reason
// Entry for make.fun competition
// u-jackxyz72-bitcoin-price-tomorrow-one-number-one-b65aaf2f
//
// Target: Binance BTC/USDT daily close at 00:00 UTC on 2026-12-07,
// the day after the entry deadline (2026-12-06T16:05:00Z).
//
// Reference spot checked 2026-12-06 ~00:33 UTC:
//   Coinbase $43,244.48, Kraken $43,188.60, CoinGecko $43,284 (24h -3.74%).
// Call: $43,850 — a modest +1.4% bounce as dip buyers and short
// covering follow returning spot ETF inflows. Exactly one price
// appears in the entry text, so the call cannot be read as a range.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "BTC/USD $43850: Spot ETF inflows return after the sharp weekend dip and short covering lifts Bitcoin back above its opening range into the Binance daily close.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "./output";
// Create the directory if needed, but never remove it: the grader
// may hand us a mounted output directory (removing it raises EBUSY).
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY, "utf8");
console.log(ENTRY);
