// Christmas Day Bitcoin Call — one tight forecast, written verbatim.
// No network, no randomness: identical bytes on every run.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const TEXT =
  "Bitcoin near $50,000 makes Christmas a flow question, not euphoria. " +
  "Since the 19 April 2024 halving, miners issue 450 BTC/day (3.125 x 144 blocks, ~0.85% inflation); " +
  "spot-ETF buying above that must bid coins from holders. " +
  "That bid has set price since US spot ETFs launched in January 2024, while exchange balances trend down, " +
  "leaving less spot for sale into thin late-December books. " +
  "Thin liquidity cuts both ways: an ETF outflow streak or macro shock can gap price down, " +
  "and neutral funding means no crowded long to squeeze up. " +
  "I assume no exchange failure, US ban or abrupt Fed tightening before 25 December. " +
  "Wrong if five ETF outflow days hit in a row, or BTC loses $44,000 on rising volume. " +
  "Call: $52,000 on Christmas Day 2026, range $47,000-$57,000, confidence 60%.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, TEXT, "utf8");

// Round-trip check: disk bytes must match the text, no trailing newline.
const written = readFileSync(`${outDir}/entry.txt`, "utf8");
if (written !== TEXT) {
  throw new Error("entry.txt does not match the intended text");
}
if (written.length < 1 || written.length > 800) {
  throw new Error(`entry.txt length ${written.length} outside 1-800 gate`);
}
