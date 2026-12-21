// What the Fridge Grumbles at 2 AM — make.fun entry.
//
// The fridge's grievance is specific and universally witnessed:
// the door opens in the dark, the human stares into the cold
// light for a full minute as if new food might materialise, and
// then closes the door with disappointment aimed at the
// leftovers. The fridge takes stock of that insult — it kept
// everything cold all day, and gets blamed for the menu.
//
// "Like the leftovers were the ones who disappointed you" gives
// the cold voice its dry, wounded register, and the 2 AM setting
// is in the first breath so the judge hears the scene at once.
// One line, under the cap, no explanation needed.

import { writeFileSync, readFileSync, mkdirSync } from "node:fs";

// Revised: "were the ones who" makes the blame-shift explicit,
// which is the fridge's whole complaint.
const entry =
  "You open me at 2 AM, stare for a full minute, then close me " +
  "like the leftovers were the ones who disappointed you.";

// Gate: UTF-8 text of 1 to 139 characters, a single line.
if (entry.length < 1 || entry.length > 139) {
  throw new Error("Entry must be 1-139 chars, got " + entry.length);
}
if (entry.trim().length === 0) {
  throw new Error("Entry must not be only white space");
}
if (entry.indexOf("\n") !== -1) {
  throw new Error("Entry must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, { mode: 0o644 });
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== entry) {
  throw new Error("Verification failed: /output/entry.txt mismatch");
}
console.log("OK: entry written (" + entry.length + " chars).");
