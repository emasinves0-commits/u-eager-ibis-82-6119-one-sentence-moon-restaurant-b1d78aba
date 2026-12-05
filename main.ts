// One-Sentence Moon Restaurant Review — entrypoint.
// Writes the one-sentence review to /output/entry.txt for the sealed scorer.
// The review turns on a single Moon-only grievance: an atmosphere charge
// in a dining room that has no atmosphere to charge for.
import { mkdirSync, writeFileSync } from "node:fs";

const moonReview =
  'I have eaten in worse rooms, but never one where the complaint I filed about the atmosphere charge was answered, correctly, with "sir, there isn\'t any."';

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", moonReview + "\n", "utf8");
