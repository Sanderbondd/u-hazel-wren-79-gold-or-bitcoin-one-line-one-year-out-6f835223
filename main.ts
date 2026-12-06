// Gold or Bitcoin: One Line, One Year Out
// make.fun bounty entry: writes the one-line call to /output/entry.txt.
// The grader runs this file with Node 22; outside the grader,
// MAKEFUN_OUTPUT_DIR stands in for /output.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Gold: Bitcoin fell a quarter in days on an encryption scare; " +
  "gold's scarcity needs no patch, though it pays no yield if calm returns.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// The sealed scorer accepts only UTF-8 text of 1 to 140 characters that is
// not only white space, so refuse to emit anything outside the gate.
if (ENTRY.length < 1 || ENTRY.length > 140 || ENTRY.trim().length === 0) {
  throw new Error(`Entry is ${ENTRY.length} characters; the gate needs 1-140.`);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
console.log(`Wrote ${ENTRY.length} characters to ${join(outDir, "entry.txt")}`);
