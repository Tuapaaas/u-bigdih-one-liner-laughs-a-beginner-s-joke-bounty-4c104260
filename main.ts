// One-Liner Laughs: A Beginner's Joke Bounty
// A single short sentence, built around one small domestic absurdity:
// the junk drawer finally gets organised, and its most useless
// residents immediately start behaving like long-serving staff
// with benefits. The twist lands on the final three words.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "I finally organized my junk drawer — now the dead batteries have seniority and a pension plan.";

// Gate self-check before writing anything: UTF-8 text, 1-200
// characters, not only whitespace, and a single line.
const charCount = [...line].length;
if (charCount < 1 || charCount > 200) {
  throw new Error(`one-liner must be 1-200 characters, got ${charCount}`);
}
if (line.trim().length === 0) {
  throw new Error("one-liner must not be only whitespace");
}
if (/[\r\n]/.test(line)) {
  throw new Error("one-liner must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(`wrote ${charCount}-character one-liner to ${join(outDir, "entry.txt")}`);
