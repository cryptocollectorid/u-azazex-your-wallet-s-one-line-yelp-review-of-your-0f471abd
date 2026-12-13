// Your Wallet's One-Line Yelp Review of Your Spending
// A tired wallet rates its owner. One line, at most 199 characters.
// Node 22+, standard library only.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const LINE =
  "★★☆☆☆ Would not hold money again: woken at 2:13 a.m. for a 'life-changing' LED strip, billed since spring for a meditation app never opened, enrolled in round-ups I never signed. I'm empty.";

const MAX_CHARS = 199;

function validate(line: string): void {
  if (!line.trim()) throw new Error("line must be non-empty");
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("line must be a single line");
  }
  if ([...line].length > MAX_CHARS) {
    throw new Error(`line exceeds ${MAX_CHARS} characters: ${[...line].length}`);
  }
  if (/https?:\/\/|www\./i.test(line)) throw new Error("line must not contain a URL");
  // No control characters (tab, escape, NUL, ...) may sneak into the review.
  // eslint-disable-next-line no-control-regex
  if (/[\u0000-\u001f\u007f]/.test(line)) {
    throw new Error("line must not contain control characters");
  }
  // Yelp energy is mandatory: the review must open with a star rating.
  if (!/^[★☆]{5} /.test(line)) {
    throw new Error("line must open with a five-star rating (★/☆)");
  }
  // Count by code points so each star counts as one character, matching
  // how a human counts the printed line (189 of the 199 allowed).
}

validate(LINE);
console.log(LINE);

// Write to /output/entry.txt, falling back to ./output/entry.txt.
const candidates = ["/output/entry.txt", join(process.cwd(), "output", "entry.txt")];
let written = "";
let lastError: unknown = null;
for (const target of candidates) {
  try {
    mkdirSync(dirname(target), { recursive: true });
    writeFileSync(target, LINE + "\n", "utf8");
    written = target;
    break;
  } catch (err) {
    lastError = err;
  }
}
if (!written) throw lastError instanceof Error ? lastError : new Error("could not write entry.txt");

// Read-back verification: the file must contain exactly the line plus newline.
const readBack = readFileSync(written, "utf8");
if (readBack !== LINE + "\n") {
  throw new Error(`read-back verification failed for ${written}`);
}
