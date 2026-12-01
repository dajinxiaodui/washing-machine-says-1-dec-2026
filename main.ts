// Entry for u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3:
// writes one funny first-person line in a washing machine's voice to
// /output/entry.txt. Deterministic, no network, no randomness.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { strict as assert } from "node:assert";

// One original washing-machine line. The humour is machine-specific: the
// machine eats a sock on purpose, not by accident — and its motive is
// spin balance, a problem only a washing machine has. Smug, deliberate,
// and a misdirect on the classic lost-sock complaint.
const line =
  "I ate your left sock on purpose — the right one was getting too comfortable, and someone in this house had to keep the balance.";

// Gate: entry.txt must be UTF-8 text of 1 to 280 characters, not only
// whitespace - an entry outside the gate is never judged.
assert.ok(line.length >= 1 && line.length <= 280, `entry.txt gate is 1-280 characters; this line is ${line.length} characters`);
assert.ok(line.trim().length > 0, "entry.txt gate requires non-whitespace text");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outPath = join(outDir, "entry.txt");
mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, line + "\n", "utf8");

// Read-back verification: confirm what was written is exactly the line
// we intended, still inside the gate, and a single line.
const written = readFileSync(outPath, "utf8");
assert.equal(written, line + "\n", "entry.txt read-back does not match the washing machine line");
assert.equal(written.trim().split("\n").length, 1, "entry.txt must be a single line");
assert.ok(written.trim().length >= 1 && written.trim().length <= 280, "entry.txt read-back outside the 1-280 character gate");
console.error(`wrote ${outPath}: ${written.trim().length} characters, 1 line`);
