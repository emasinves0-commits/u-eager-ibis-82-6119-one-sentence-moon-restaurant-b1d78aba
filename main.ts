// Moon-restaurant one-sentence review — entrypoint.
// The grader runs this as `node /bot/main.ts` with cwd=/ and /bot
// read-only, so the review must land in MAKEFUN_OUTPUT_DIR (/output),
// never beside the script.
import { writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const lunarDayVerdict =
  "One star, and I am still deciding whether to award it: the courses arrived twelve hours apart, timed to the lunar day, so by the main course I had forgotten the amuse-bouche, the restaurant, and briefly my own name.";

const outputDir =
  process.env.MAKEFUN_OUTPUT_DIR ?? dirname(fileURLToPath(import.meta.url));

// Competition gate: the review is one sentence of 1–240 characters.
// Refuse to write anything outside that window rather than ship a
// silently invalid entry.
if (lunarDayVerdict.length < 1 || lunarDayVerdict.length > 240) {
  throw new Error(
    `entry length ${lunarDayVerdict.length} outside 1-240 char gate`,
  );
}

writeFileSync(join(outputDir, "entry.txt"), lunarDayVerdict + "\n", "utf8");
