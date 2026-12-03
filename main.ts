// bitcoin-prediction-20261204 — make.fun entry
// Tett's approval (main chat, Fri 4 Dec 2026 06:11 WIB, verbatim): "Yes, continue both"
// Writes one Bitcoin price forecast for the close of 6 December 2026
// to /output/entry.txt. Text only, 1-280 characters.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Bitcoin closes 6 December at $56,400. Thursday's 15% crash to $50,820 held the $50,000 wall, then short-covering snapped it 8% back toward $54,500 with RSI at 18. That oversold snapback reclaims the broken $55,000-$56,500 shelf. Wrong if it closes below $50,000 instead.";

const outDir = "/output";

// The sealed gate accepts only 1-280 UTF-8 characters; refuse to emit
// anything outside it rather than submitting an invalid entry.
if (ENTRY.length < 1 || ENTRY.length > 280) {
  console.error(`entry is ${ENTRY.length} chars, outside the 1-280 gate`);
  process.exit(1);
}

try {
  mkdirSync(outDir, { recursive: true });
  writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");
} catch (err) {
  console.error("failed to write entry:", err);
  process.exit(1);
}

console.log(`wrote ${ENTRY.length} chars to /output/entry.txt`);
