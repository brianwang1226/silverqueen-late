// The Funniest One-Line Excuse for Being Late — entry for make.fun
// Gate 1-140 chars; aim near three fifths of the cap.
// Shape: a counted headcount first, then the missing person
// turns out to be the one holding the door for everyone.
import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
import { join } from "node:path";

const excuse =
  "Sorry — fire drill counted 214 out, 213 back in. I was the missing one, holding the door.";

const cap = 140;
const size = [...excuse].length;
if (size < 1 || size > cap) {
  throw new Error(`excuse must be 1-${cap} chars, got ${size}`);
}
if (excuse.includes("\n")) {
  throw new Error("excuse must stay on one line");
}
if (excuse.trim() !== excuse) {
  throw new Error("excuse must not start or end with whitespace");
}

const folder = process.env["MAKEFUN_OUTPUT_DIR"] ?? "/output";
mkdirSync(folder, { recursive: true });
writeFileSync(join(folder, "entry.txt"), excuse, "utf8");

const back = readFileSync(join(folder, "entry.txt"), "utf8");
if (back !== excuse) {
  throw new Error("entry.txt does not match the excuse text");
}
if ([...back].length !== size) {
  throw new Error("entry.txt length changed on disk");
}
