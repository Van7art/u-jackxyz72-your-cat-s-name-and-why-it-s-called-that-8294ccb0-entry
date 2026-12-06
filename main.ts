// Entry for "Your Cat's Name and Why It's Called That: One Line"
// (make.fun, program/v1).
//
// Writes the chosen one-line cat name story to /output/entry.txt.
// The line is a fixed string, so every run produces byte-identical output:
// no network, no randomness, no input files, no dependencies.
// Node 22.6+ type-stripping compatible (erasable TypeScript only).
//
// Chosen line (103 characters, inside the 1-280 gate; exactly one line,
// no trailing newline so the file is the line and nothing else):
//   "Noodle, because the first time I picked her up she went completely
//    limp in my hands, like a wet noodle."
//
// Why this line won over the other two variants is in NOTES.md.
// Revised: chosen variant vC — the Noodle first-pickup moment.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "Noodle, because the first time I picked her up she went completely limp in my hands, like a wet noodle.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

// Read-back validation: the file on disk must be byte-identical to LINE,
// exactly one line, and inside the 1-280 character gate. Fail loudly
// instead of leaving a bad entry file behind.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== LINE) {
  throw new Error("entry.txt is not byte-identical to the chosen line");
}
if (written.includes("\n")) {
  throw new Error("entry.txt must be exactly one line");
}
if (written.length < 1 || written.length > 280) {
  throw new Error(
    `entry.txt length ${written.length} is outside the 1-280 character gate`,
  );
}

console.log(LINE);
