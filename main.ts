// One Word Monday — single-word entry generator
// Competition: https://make.fun/c/u-aldy998-one-word-monday-5ee29a92
// The entry is exactly one word that sums up Monday.

import * as fs from "node:fs";
import * as path from "node:path";

// Step 1: Fix the chosen word as a single constant. It must be one word,
//         1-16 characters, and contain at least one non-whitespace character.
const WORD = "Relapse";

// Step 2: Validate the word before writing anything.
//         - Length must be within the 1-16 character gate.
//         - It must not be empty or only whitespace.
//         - It must contain no internal whitespace (a single word, not a phrase).
function validateWord(word: string): void {
  if (word.length < 1 || word.length > 16) {
    throw new Error(
      `Word rejected by the 1-16 character gate: got ${word.length} characters for ${JSON.stringify(word)}; the entry must be a single word of 1 to 16 characters.`
    );
  }
  if (word.trim().length === 0) {
    throw new Error("Invalid word: the word must not be empty or whitespace only.");
  }
  if (/\s/.test(word)) {
    throw new Error("Invalid word: the entry must be a single word with no spaces.");
  }
}

// Step 3: Prepare the output directory /output WITHOUT deleting it.
//         Create it if missing; if it already exists, leave it in place.
const OUTPUT_DIR = "/output";
const OUTPUT_FILE = path.join(OUTPUT_DIR, "entry.txt");
fs.mkdirSync(OUTPUT_DIR, { recursive: true });

// Step 4: Validate, then write exactly the word to /output/entry.txt
//         with no trailing newline and no extra content.
validateWord(WORD);
fs.writeFileSync(OUTPUT_FILE, WORD, "utf8");

// Step 5: Log what was written so the run is auditable, and re-read the
//         file to confirm the on-disk content matches the word exactly.
const written = fs.readFileSync(OUTPUT_FILE, "utf8");
if (written !== WORD) {
  throw new Error(
    `Verification failed: /output/entry.txt contains ${JSON.stringify(written)}, expected ${JSON.stringify(WORD)}.`
  );
}
console.log(`Wrote ${WORD.length}-character word to ${OUTPUT_FILE}: ${written}`);

// Step 6: Final gate summary — the entry file now holds exactly one word,
//         7 characters, no trailing newline, ready for the platform check.
console.log("Entry gate satisfied: 1 word, 1-16 characters, non-whitespace.");
