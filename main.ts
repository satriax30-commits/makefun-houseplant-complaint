// The Houseplant's Complaint, One Line — make.fun bounty entry.
//
// Writes one text message, as if a houseplant sent it to its owner
// after a week without water, to /output/entry.txt. Fully
// deterministic: no wall-clock time, no randomness, no network —
// the same bytes on every run.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry line. Creative choices (transparent, per the brief):
// - Angle: the plant escalates instead of begging — it reports the
//   owner to the landlord, and the landlord cuts off the OWNER's
//   water too, so the owner now shares the plant's thirst.
//   Deadpan accusation + symmetric revenge, not a cute plea.
// - Winner patterns (WINNING-REFERENCE §1): near-full character
//   budget; concrete nouns only (leaf, soil, landlord, noon);
//   one specific number (day seven / third leaf) + one named
//   thing (the landlord) + one concrete time (noon); three beats,
//   twist in the LAST clause; the plant is the wronged party with
//   specific damage; strongest word ("water") at the end.
// - Avoids the banned recycles: no photosynthesis, no drama queen,
//   no bare "water me".
const ENTRY =
  "Day seven. My third leaf fell at noon, the soil cracked, and the landlord just cut off YOUR water.";

// Gate guard: the sealed scorer only accepts 1–140 characters of
// non-whitespace UTF-8 text, one line, at most 20 words. Count code
// points (not UTF-16 units), and refuse to write anything that
// would fail the gate.
const length = [...ENTRY].length;
const words = ENTRY.trim().split(/\s+/).length;
if (length < 1 || length > 140 || ENTRY.trim().length === 0) {
  throw new Error(`Entry is ${length} characters; gate requires 1-140.`);
}
if (words > 20 || ENTRY.includes("\n")) {
  throw new Error(`Entry is ${words} words; gate requires at most 20, one line.`);
}
if (ENTRY !== ENTRY.trim()) {
  throw new Error("Entry must not start or end with whitespace.");
}

// Output directory: the grader expects /output/entry.txt. Allow an
// override for local testing via OUTPUT_DIR.
const outDir = process.env.OUTPUT_DIR ?? "/output";

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
