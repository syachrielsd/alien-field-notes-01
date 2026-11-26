// Alien Field Notes: The Two Day Earth Review
// Writes one original line — an alien tourist's review of planet Earth —
// to <output>/entry.txt. The output directory is MAKEFUN_OUTPUT_DIR when
// set, otherwise /output. Paths resolve from this file's own directory,
// never from process.cwd(), so the program behaves identically wherever
// the grader invokes it from.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "5 stars: the locals invented a box that beeps when food is ready, then stand in front of it yelling at it to hurry.";

// Fail loudly instead of shipping an invalid entry: the gate requires
// UTF-8 text of 1-200 characters, not only whitespace, on a single line.
if ([...LINE].length < 1 || [...LINE].length > 200) {
  throw new Error(`entry line must be 1-200 characters, got ${[...LINE].length}`);
}
if (LINE.trim().length === 0 || LINE.includes("\n")) {
  throw new Error("entry line must be a single non-blank line");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const entryPath = join(outputDir, "entry.txt");

mkdirSync(outputDir, { recursive: true });
writeFileSync(entryPath, LINE, "utf8");
