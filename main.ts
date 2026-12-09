import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The lazy one-liner, assembled from two halves so the joke lands in one line.
const partA = "I'm not lazy — I'm on energy-saving mode, ";
const partB = "and the battery is permanently at one percent.";
const entry = partA + partB;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
