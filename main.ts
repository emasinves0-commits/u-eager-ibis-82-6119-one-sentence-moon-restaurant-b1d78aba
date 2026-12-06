// Moon-restaurant one-sentence review — entrypoint cure rewrite.
// Emits the final review line to entry.txt next to this file.
// Runs under both Node (type-stripped) and Bun: node:fs only.

import { writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const lunarDayVerdict =
  "One star, and I am still deciding whether to award it: the courses arrived twelve hours apart, timed to the lunar day, so by the main course I had forgotten the amuse-bouche, the restaurant, and briefly my own name.";

const here = dirname(fileURLToPath(import.meta.url));
const outPath = join(here, "entry.txt");

// Competition gate: the review must fit 1–240 characters.
const verdictLength = lunarDayVerdict.length;
if (verdictLength < 1 || verdictLength > 240) {
  throw new Error(
    `entry length ${verdictLength} outside allowed 1-240 characters`,
  );
}

writeFileSync(outPath, lunarDayVerdict + "\n", "utf8");
