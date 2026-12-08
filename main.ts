// Funniest CAPTCHA One-Liner — make.fun entry
// u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15
//
// Writes a single CAPTCHA one-liner to $MAKEFUN_OUTPUT_DIR/entry.txt
// (default /output). The gate requires UTF-8 text of 1-200 characters,
// non-empty and not only whitespace, on exactly one line.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Prove you're human: select all images of a robot pretending to be a human pretending to be a robot. We know. We just like watching you try.";

// Gate validation: 1-200 chars, single line, not only whitespace, and no
// leading/trailing whitespace — padding would count against the 200-char
// gate and blunt the joke's landing on first read.
if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`Line must be 1-200 characters, got ${LINE.length}`);
}
if (LINE.trim().length === 0) {
  throw new Error("Line must not be only whitespace");
}
if (LINE !== LINE.trim()) {
  throw new Error("Line must not start or end with whitespace");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("Line must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`Wrote ${LINE.length}-character one-liner to ${join(outDir, "entry.txt")}`);
