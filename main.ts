import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Revised proof: swapping the waiter meme for a chair keeps the
// embarrassment but adds an escalation no test would ask for —
// first the apology, then genuine offence that the furniture did
// not apologise back. The closing contrast does the proving: a
// robot passing a test performs politeness, it does not nurse a
// grudge against a chair. One sentence, 21 words.
const proof =
  "I apologized to a chair I bumped into, then got offended it didn't apologize back — robots don't hold grudges against furniture.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const words = proof.trim().split(/\s+/).length;
if (proof.length < 1 || proof.length > 250 || words > 25) {
  throw new Error(`proof must be 1-250 chars and at most 25 words, got ${proof.length} chars / ${words} words`);
}
writeFileSync(join(outDir, "entry.txt"), proof + "\n");
console.log(proof);
