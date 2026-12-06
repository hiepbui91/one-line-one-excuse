// One Line, One Excuse — make.fun bounty u-gendhis-one-line-one-excuse-cf344000
// Writes exactly one line — a single funny, believable sentence excusing
// another delay of the studio's biggest game — to
// $MAKEFUN_OUTPUT_DIR/entry.txt (falls back to /output/entry.txt),
// UTF-8, single line, no trailing newline.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The excuse: not "more polish" or "more bugs", but the game's own villain
// lawyering up — an absurd step further that still reads like a real
// corporate delay, because every studio blames legal eventually. One
// sentence, one breath: no abbreviations, no extra full stops inside it.
const LINE =
  "We delayed the game because the final boss filed an HR complaint against the hero, and legal says we can't ship until mediation ends.";

// Enforce the competition gate ourselves: 1-200 chars, one line, not blank.
if (
  LINE.length < 1 ||
  LINE.length > 200 ||
  LINE.includes("\n") ||
  LINE.trim().length === 0
) {
  throw new Error(`line must be 1-200 chars on a single line; got ${LINE.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`wrote ${LINE.length} chars to ${join(outDir, "entry.txt")}`);
