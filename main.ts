// The Night Ward line — entry program.
//
// The line is one sentence pitching a game: NIGHT WARD names the game,
// and the hook is the job the player does — wheeling patients between
// hospital wards that exist on no floor plan — with the twist landing in
// the last words, when one of the patients knows the porter's name. The
// hospital lane was empty in the live field (754 submissions at build
// time): no hospital, ward, porter or floor-plan line anywhere, while
// lighthouses, dead letters, dragon inns and ghost diners were flooded.
//
// The program is deterministic: it writes the same fixed line on every
// run, with no input, no randomness, no clock and no network. The output
// is exactly the line below, with no trailing newline, so the gate counts
// 106 characters: one sentence, 20 words, inside the 140-character cap.
// Verified: first replay is byte-identical on re-run, sha256
// 42913264e74ac539bb59819b31163a1ca441c0ae52942862242941144d6ecdab.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "NIGHT WARD: you wheel patients between wards that exist on no floor plan, and one of them knows your name.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
