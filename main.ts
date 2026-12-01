// Release Notes From Real Life — one brutally honest changelog line.
// Writes a single ≤160-char release note to $MAKEFUN_OUTPUT_DIR/entry.txt
// with no trailing newline. Deterministic: same bytes on every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "v2.4.1 — Fixed: alarm snoozed 7 times before 07:00. Known issue: user still swears tomorrow will be different. (BUG-0317)";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  console.error("MAKEFUN_OUTPUT_DIR is not set");
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} chars to entry.txt`);
