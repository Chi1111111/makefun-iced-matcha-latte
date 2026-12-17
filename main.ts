import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const entry = "Sift and whisk 4g ceremonial matcha with 40g water at 75°C until foamy. Stir 10g honey into 160g cold milk over 100g ice. Pour the matcha slowly over the milk for clean layers. Tip: keep water at 75°C, never boiling, so it stays bold, not bitter.";
const maxLength = 500;
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

if (entry.length < 1 || entry.length > maxLength) {
  throw new Error(`Entry must be 1-${maxLength} characters, got ${entry.length}`);
}

await mkdir(outputDir, { recursive: true });
const outputPath = path.join(outputDir, "entry.txt");
await writeFile(outputPath, entry + "\n", "utf8");

const readBack = await readFile(outputPath, "utf8");
if (readBack !== entry + "\n") {
  throw new Error("Read-back verification failed");
}

console.log(entry);
console.log(`Characters: ${entry.length}/${maxLength}`);
