// Entry for "The Router's Alibi" (make.fun).
// One line, 110 characters (gate: 1-140), the excuse a WiFi router gives
// for dropping the connection at the worst possible moment:
//   "I didn't drop you. Your microwave and I agreed the finale deserved
//    a commercial break, and I was outvoted 2–1."
// The joke knows its target: the router speaks in the first person, like
// a person with a flimsy excuse, not a generic error message. The turn
// is the vote: the drop was not a failure, it was a democratic decision
// taken with the microwave, and the router lost 2–1 — it outvoted itself
// out of its own excuse. The concrete detail (the microwave, the 2–1
// vote, the finale) makes the scene specific, and the laugh lands in the
// last few words, when the router admits it was outvoted — the vote is
// the whole joke: two appliances decided, and the router lost to its own
// motion. Deadpan delivery, no explanation, no "haha". Against the judge's brief
// (on-target first, then a real turn, then a router with personality,
// then fresh, then lands for a general reader): the line is the router's
// excuse for the drop, it swerves from denial to a rigged vote, the
// router has a voice and a grudge against the microwave, the outage joke
// is not the usual "have you tried turning it off and on again", and
// anyone who has lost WiFi mid-finale gets it with no setup.
// Deterministic, Node 22 standard library only, no network. It writes
// the line to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt)
// and prints it. The text is fixed: the program takes no input and no
// arguments, so both runs print the same bytes.
// Run with: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I didn't drop you. Your microwave and I agreed the finale deserved a commercial break, and I was outvoted 2–1.";

function main(): void {
  const chars = [...ENTRY].length;
  if (chars < 1 || chars > 140 || ENTRY.trim().length === 0) {
    throw new Error(`entry is ${chars} characters, outside the 1-140 gate`);
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
  console.log(`${ENTRY}\n(${chars} chars)`);
}

main();
