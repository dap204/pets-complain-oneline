// pets-complain-oneline
// One line in a dog's voice, complaining about its human, for the
// make.fun bounty "Pets Complain: One Line, One Laugh".
// The program writes exactly this line — no trailing newline, no extra
// text — to /output/entry.txt, so the gate sees one line only.
import { mkdirSync, writeFileSync } from "node:fs";

const MAX_CHARS = 140;

const LINE =
  'He leaves for "five minutes", comes back smelling like another dog, and expects a welcome party.';

// The gate requires 1 to 140 characters of UTF-8 text, not only whitespace.
// The line is plain ASCII, so its character count equals its byte count.
if (
  LINE.length < 1 ||
  LINE.length > MAX_CHARS ||
  LINE.trim().length === 0 ||
  LINE.includes("\n")
) {
  throw new Error(`Line must be one line of 1-140 characters, got ${LINE.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(LINE);
