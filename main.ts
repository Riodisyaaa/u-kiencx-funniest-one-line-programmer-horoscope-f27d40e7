// Funniest One-Line Programmer Horoscope
// Writes a single-line horoscope to /output/entry.txt (no trailing newline).
// The line sounds like a genuine star-sign forecast until its final twist:
// the reviewer who catches your bug is the engineer who wrote it years ago.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const HOROSCOPE =
  "Your ruling planet enters code review this week, and the reviewer who spots your one-line bug is the engineer who wrote it in 2019.";

const outputDir = process.env.OUTPUT_DIR ?? "/output";

// The gate requires 1 to 159 characters of non-whitespace UTF-8 text.
// Fail loudly instead of writing an entry that can never win.
if (HOROSCOPE.length < 1 || HOROSCOPE.length > 159 || HOROSCOPE.trim().length === 0) {
  throw new Error(`Horoscope is ${HOROSCOPE.length} characters; must be 1-159.`);
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), HOROSCOPE, "utf8");
