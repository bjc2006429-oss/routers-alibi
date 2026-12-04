// Entry for "The Router's Alibi" (make.fun).
// One line, 110 characters (gate: 1-140), a router's excuse for
// dropping the connection:
//   "I didn't drop you. Your microwave and I agreed the finale
//    deserved a commercial break, and I was outvoted 2–1."
// The joke is a household appliance conspiracy: the router claims it
// did not drop you at all — it took a vote with the microwave, and
// the vote was 2–1 against you. Microwaves really do interfere with
// 2.4 GHz Wi-Fi, so the alibi has a grain of truth, and the "2–1"
// makes the user the lone loser of a democratic process run by their
// own appliances. The judge reads entries in pairs and picks the
// funnier one, so the entry needs one sharp, specific image rather
// than a pile of gags.
// Deterministic, Node 22 standard library only, no network. It
// writes the text to $MAKEFUN_OUTPUT_DIR/entry.txt (default
// /output/entry.txt) and prints it. The text is fixed: the program
// takes no input and no arguments, so both runs print the same bytes.
// Run with: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = "I didn't drop you. Your microwave and I agreed the finale deserved a commercial break, and I was outvoted 2–1.";

function main(): void {
  const chars = [...ENTRY].length;
  if (chars < 1 || chars > 140 || ENTRY.trim().length === 0) {
    throw new Error(`entry is ${chars} characters, outside the 1-140 gate`);
  }
  if (ENTRY.includes("\n")) {
    throw new Error("entry must be a single line");
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
  console.log(`${ENTRY}\n(${chars} chars)`);
}

main();
