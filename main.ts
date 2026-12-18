import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "Forty seconds into staring at nothing in the fridge at 12:07, it beeped at me, and I closed it empty-handed: I had been timed out by my own refrigerator.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry + "\n", "utf8");
console.log(entry);
