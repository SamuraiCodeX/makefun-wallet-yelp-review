// One star, from a wallet that has finally had enough.
// The narrator here is the wallet itself. It paid for a $129
// "smart" water bottle at 2 a.m., it watched a Netflix bill roll
// past unnoticed for a third month, and it still gets blamed
// whenever it turns up empty. The review is a single line, and
// this file is the whole delivery: it checks the line against
// the bounty gate (1-199 characters) and writes it out as
// entry.txt.
//
// The program only uses the Node standard library. No network,
// no clock, no random numbers — the same run always writes the
// same bytes. If the line ever broke the gate, the program would
// throw instead of handing in a line the judge has to reject.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MIN_CHARS = 1;
const MAX_CHARS = 199;

const LINE =
  "One star. My owner bought a $129 'smart' water bottle at 2 a.m., forgot Netflix for the third month, and still blames me for being empty. I held the receipts. Literally.";

function reject(reason) {
  throw new Error(`entry rejected: ${reason}`);
}

function checkLine(line) {
  if (line.trim().length === 0) {
    reject("the line is empty");
  }
  if (/[\n\r]/.test(line)) {
    reject("the line must stay on one line");
  }
  if (line.length < MIN_CHARS || line.length > MAX_CHARS) {
    reject(`length ${line.length} is outside ${MIN_CHARS}-${MAX_CHARS}`);
  }
}

function outDir() {
  return process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
}

function main() {
  checkLine(LINE);
  const dir = outDir();
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), LINE, "utf8");
}

main();
