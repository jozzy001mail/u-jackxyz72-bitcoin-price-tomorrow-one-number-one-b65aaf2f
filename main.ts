// Bitcoin Price Tomorrow: One Number, One Reason
// make.fun entry (u-jackxyz72-bitcoin-price-tomorrow-one-number-one-b65aaf2f)
// Writes one exact Bitcoin price call for tomorrow plus one sentence of
// reasoning, to /output/entry.txt (or $OUTPUT_PATH locally).
//
// Price basis (checked live at build time, 2026-12-06 ~00:15 UTC):
// Coinbase spot $43,149.18, CoinGecko $43,190 — Bitcoin is holding just
// above the $43,000 round number.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "$43,500 — Bitcoin held the $43,000 round number twice this week, and buyers defending that floor carry it toward $43,500 by tomorrow's close.";

// Gate: the entry must be a single line of 1-280 characters.
if (LINE.length < 1 || LINE.length > 280 || LINE.includes("\n")) {
  throw new Error(`Entry line must be 1-280 chars with no newline, got ${LINE.length}`);
}

// Revision: the brief scores exactly ONE price and ONE reason — a range,
// a band or several prices is not a call. Guard that the line carries
// exactly two distinct dollar figures: the call price (first) and the one
// level it rests on, with no second number that could read as another guess.
const dollarFigures = LINE.match(/\$\d[\d,]*/g) ?? [];
const distinctFigures = [...new Set(dollarFigures)];
if (distinctFigures.length !== 2 || dollarFigures[0] !== distinctFigures[0]) {
  throw new Error(`Entry must name one call price plus the one level it rests on, got ${distinctFigures.join(", ")}`);
}
if (!/held|defend|floor|support/i.test(LINE)) {
  throw new Error("Entry reasoning must name a concrete level or flow, not vague momentum");
}
if (LINE.trim() !== LINE) {
  throw new Error("Entry line must have no leading or trailing whitespace");
}

const outputPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";

mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, LINE, "utf8");
