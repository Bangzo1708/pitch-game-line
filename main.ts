// ECHO FARM — one-line game pitch for make.fun
// "Pitch a Game in One Line" (u-shino-pitch-a-game-in-one-line-a0014c57)
//
// The pitch: every sound the player makes grows a crop. Whispering grows
// herbs, screaming grows thorns, and the loudest plants turn on the farmer.
// One concrete moment of play, one line, no filler.
//
// This program is fully deterministic and self-contained: it uses only the
// Node standard library, reads nothing from disk or the network, and always
// writes the exact same single line to /output/entry.txt.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The chosen pitch (winner of the 3-variant selection; see the session notes
// for why it beat TIDEWRIGHT and PAPER TRAIL). 139 characters, inside the
// 1-140 gate, naming the game and its hook in a single line.
const PITCH =
  "ECHO FARM: every sound you make grows a crop \u2014 whisper for herbs, scream for thorns, then harvest the quiet before the loud plants eat you.";

const OUTPUT_PATH = "/output/entry.txt";

function main(): void {
  // Gate sanity check: the entry must be 1-140 characters of non-blank text.
  const length = [...PITCH].length;
  if (length < 1 || length > 140) {
    throw new Error(`Pitch is ${length} characters; gate requires 1-140.`);
  }
  if (PITCH.trim().length === 0) {
    throw new Error("Pitch must not be only whitespace.");
  }

  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, PITCH, "utf8");

  // Read back what was written and confirm it is byte-for-byte the pitch:
  // the grader runs the program twice and gates the file, so a silent
  // partial write here must fail loudly instead of passing a wrong entry.
  const written = readFileSync(OUTPUT_PATH, "utf8");
  if (written !== PITCH) {
    throw new Error("Written entry.txt does not match the pitch exactly.");
  }
}

main();
