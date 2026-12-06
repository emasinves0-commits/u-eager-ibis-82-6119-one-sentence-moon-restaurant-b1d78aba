// One-Sentence Moon Restaurant Review — entrypoint (R2 revision).
// Writes the one-sentence review to entry.txt in the output directory
// for the sealed scorer. The review turns on a single Moon-only
// premise: tidal locking fixes Earth in the window, so the sunset
// never comes — and the bill is the only thing that arrives on time.
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

const moonReview =
  "Two stars for the sunset table, and I am still waiting for the sunset: Earth hung fixed in the window through the first course, through the ninth, and through the bill, which arrived — alone among everything promised — exactly on time.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = outDir + "/entry.txt";
writeFileSync(outPath, moonReview + "\n", "utf8");
chmodSync(outPath, 0o644);
