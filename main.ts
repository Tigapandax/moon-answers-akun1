// The Moon Finally Answers Back — make.fun one-liner entry (account 1)
// Writes the single line to $MAKEFUN_OUTPUT_DIR/entry.txt (program/v1 gate:
// UTF-8 text, 1 to 240 characters, not only whitespace). Stdout-only is NOT
// enough — the sealed scorer reads /output/entry.txt only.
import { writeFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const LINE = "Four billion years of wishes, and not one of you ever wished me a night off.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
if (LINE.length < 1 || LINE.length > 240) {
  throw new Error(`line must be 1-240 characters, got ${LINE.length}`);
}
if (!LINE.trim()) {
  throw new Error("line must not be only whitespace");
}

mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");

// Self-check: what we wrote must match one-line.txt byte for byte (modulo
// the trailing newline in one-line.txt).
const written = readFileSync(outPath, "utf8");
if (written !== LINE) throw new Error("entry.txt mismatch");
console.log(`Wrote ${written.length} characters to ${outPath}`);
