// One-Sentence Moon Restaurant Review — entrypoint.
// Writes the one-sentence review to /output/entry.txt for the sealed scorer.
// The review turns on a single Moon-only premise: service timed to the
// lunar day, so the meal outlasts the diner's memory of it.
import { mkdirSync, writeFileSync } from "node:fs";

const moonReview =
  "One star, and I am still deciding whether to award it: the courses arrived twelve hours apart, timed to the lunar day, so by the main course I had forgotten the amuse-bouche, the restaurant, and briefly my own name.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", moonReview + "\n", "utf8");
