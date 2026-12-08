// The Office One-Liner Open — one office joke, written to /output/entry.txt.
// Deterministic: no network, no clock, no randomness; the same bytes
// every run. OUTPUT_PATH is an optional override used only to prove
// determinism in a scratch directory; the grader runs it unset.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const JOKE =
  "I blocked Friday as Focus Time. My manager booked a meeting over it in four minutes, and titled it Focus Time Follow-Up.";

// The sealed gate accepts 1–280 characters; refuse to write anything
// outside it rather than ship an entry the gate would score 0.
const MAX_CHARS = 280;
if (JOKE.length < 1 || JOKE.length > MAX_CHARS) {
  throw new Error(`entry is ${JOKE.length} chars, outside the 1–280 gate`);
}

const OUTPUT_PATH = process.env.OUTPUT_PATH ?? "/output/entry.txt";

mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, Buffer.from(JOKE, "utf8"));
