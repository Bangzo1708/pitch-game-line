// Pitch a Game in One Line — u-shino-pitch-a-game-in-one-line-a0014c57
//
// Entry: ECHO FARM
// One line, 128 characters, pitching an original game idea to a publisher.
// The line names the game, shows its hook, and conjures a moment of play:
// farming crops grown from yesterday's sounds — plant a laugh, harvest a
// storm, sell the weather to a town that forgot rain.
//
// The program is deterministic: it always writes the same single line to
// /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt when set, for local
// verification). No network, no randomness, no input files.

import { writeFileSync } from "node:fs";
import { join } from "node:path";

const PITCH =
  "ECHO FARM: Grow crops from yesterday's sounds \u2014 plant a laugh, " +
  "harvest a storm, and sell the weather to a town that forgot rain.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Gate guard: the sealed scorer only accepts UTF-8 text of 1 to 140
// characters. Fail loudly here instead of shipping an invalid entry.
if (PITCH.length < 1 || PITCH.length > 140) {
  throw new Error(`pitch must be 1-140 characters, got ${PITCH.length}`);
}

writeFileSync(join(outputDir, "entry.txt"), PITCH, "utf8");
