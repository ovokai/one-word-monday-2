// One Word Monday — entry program.
// Writes exactly one word to /output/entry.txt: the word that sums up Monday.
//
// Step 1: Import only Node's standard library (no dependencies at all).
import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Step 2: Hold the entry word as one fixed string.
// "Relapse" — Monday is the relapse: two free days of being yourself, then
// the old habit grabs you again before the coffee even kicks in.
const WORD = "Relapse";

// Step 3: Validate the word against the competition gate before writing
// anything: it must be UTF-8 text of 1 to 16 characters, not only whitespace.
const chars = [...WORD];
if (chars.length < 1 || chars.length > 16) {
  throw new Error(`word must be 1-16 characters, got ${chars.length}`);
}
if (WORD.trim().length === 0) {
  throw new Error("word must not be only whitespace");
}
if (/\s/.test(WORD)) {
  throw new Error("word must be a single word with no whitespace");
}

// Step 4: Prepare the output directory without deleting it.
// Only clear files inside /output; never remove /output itself.
const OUT_DIR = "/output";
mkdirSync(OUT_DIR, { recursive: true });
for (const name of readdirSync(OUT_DIR)) {
  rmSync(join(OUT_DIR, name), { recursive: true, force: true });
}

// Step 5: Write exactly the word to /output/entry.txt with no trailing
// newline, then log what was written so the run is easy to verify.
const outPath = join(OUT_DIR, "entry.txt");
writeFileSync(outPath, WORD, "utf8");
console.log(`Wrote ${JSON.stringify(WORD)} (${chars.length} chars) to ${outPath}`);
