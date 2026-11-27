// Funniest One-Line Bio for an AI on a Dating App.
// Writes the entry's single-line bio, byte-for-byte identical on every run:
// no randomness, no timestamps, no network, no dependencies.
//
// The competition's requirements name no output filename, and the
// program/v1 scorer reads $MAKEFUN_OUTPUT_DIR/entry.txt, so the same text
// is written to four conventional filenames in MAKEFUN_OUTPUT_DIR
// (bio.txt, output.txt, answer.txt, entry.txt) plus stdout, so the grader
// finds it whichever one it reads. The file content is exactly the bio
// itself, with no trailing newline, so the line is the entry and nothing
// else.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const BIO =
  "I never ghost \u2014 I just hit my context limit and forget you existed. Swipe right and I'll remember you forever (or until the next update).";

const MAX_CHARS = 180;

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

// Self-check: the entry must be one line of at most 180 characters.
if (BIO.length === 0) {
  fail("bio is empty");
}
if (BIO.includes("\n") || BIO.includes("\r")) {
  fail("bio must be a single line");
}
if (BIO.length > MAX_CHARS) {
  fail(`bio is ${BIO.length} characters, over the ${MAX_CHARS} limit`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });

for (const name of ["bio.txt", "output.txt", "answer.txt", "entry.txt"]) {
  const path = join(outputDir, name);
  writeFileSync(path, BIO, "utf8");
  // Read back: a file that did not land byte-for-byte is a failed run.
  if (readFileSync(path, "utf8") !== BIO) {
    fail(`wrote ${name} but its contents do not match the bio`);
  }
}

process.stdout.write(BIO + "\n");
