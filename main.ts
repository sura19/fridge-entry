// One Line: The Fridge at Midnight
// Writes the single-sentence entry to /output/entry.txt.
// Node.js standard library only; no network, no other runtime.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "At midnight I opened the fridge, found my sister Lena's container labeled 'soup?', ate half standing up, and relabeled it 'soup!' — punctuation is how our family settles arguments.";

// Gate guard: the sealed scorer accepts 1 to 280 characters of UTF-8
// text that is not only white space. Fail loudly here rather than
// writing an entry the gate would refuse.
if (line.trim().length === 0 || [...line].length > 280) {
  throw new Error(`entry must be 1-280 characters, got ${[...line].length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const dest = join(outDir, "entry.txt");
writeFileSync(dest, line + "\n", "utf8");

// Read back and verify the bytes on disk are exactly the line above,
// so a partial or altered write can never pass unnoticed.
if (readFileSync(dest, "utf8") !== line + "\n") {
  throw new Error("entry.txt on disk does not match the intended line");
}
