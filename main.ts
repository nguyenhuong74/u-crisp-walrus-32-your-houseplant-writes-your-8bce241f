// Candidate angles considered:
// 1. A rating-scale verdict ("needs improvement") built from missed
//    waterings and leaves the owner rebranded as seasonal colour — clear
//    appraisal voice, but the yellowing-leaf gag is the obvious one.
// 2. A formal improvement plan: the plant puts the owner on probation
//    with measurable goals (water on schedule, rotate toward the light).
//    Corporate and petty, though a list of goals can read flat.
// 3. A care audit with receipts: drought-then-flood watering, dusty
//    leaves facing a wall, and holiday cover delegated to a sticky note,
//    closing on a denied reward. Specific grievances, each one a small
//    scene, and the verdict lands as the punchline.
//
// Self-review: angle 3 wins because every clause is evidence only the
// plant could file — it scores watering, light and absence without
// naming them like a checklist — while the flat appraisal framing
// ("Overall:", "I recommend") keeps it sounding like a real review.
// The final clause withholds something the owner actually wants, which
// turns complaint into judgement. Angle 1 leans on the first leaf joke
// anyone reaches for; angle 2 explains its own joke instead of
// delivering a verdict.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Revision: swapped the closing recommendation for a denied promotion —
// "probation" states a process, but withholding the bigger pot is a
// concrete loss the owner feels, and it keeps the verdict in appraisal
// language right up to the last word.
const LINE =
  "Overall: below expectations — watering arrived in floods after droughts, my dusty leaves faced a wall, and holiday cover was a sticky note; promotion to a bigger pot is denied.";

if (LINE.trim().length === 0) {
  throw new Error("entry line must not be blank");
}
if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`entry line must be 1-200 characters, got ${LINE.length}`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), LINE + "\n", "utf8");

console.log(LINE);
console.log(`${LINE.length} characters`);
