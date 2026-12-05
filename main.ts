// SPDX-License-Identifier: MIT
// Gold or Bitcoin: One Line, One Year Out — make.fun entry.
// Writes a single line of plain text (1-140 chars) to /output/entry.txt:
// a year from today, which is the better store of value, and why.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Bitcoin: a 21M hard cap beats gold's steady mine supply as fiat issuance runs endless \u2014 though a leverage unwind would hit it hardest first.";

mkdirSync("/output", { recursive: true });
// No trailing newline: the gate counts the file at 1-140 characters,
// so the file must hold exactly the line and nothing else.
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`Wrote ${LINE.length} characters to /output/entry.txt`);
