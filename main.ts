import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "The code review was two thumbs-up emojis and zero words, which in this economy counts as a full QA cycle.";

if (!ENTRY.trim()) {
  throw new Error("ENTRY must not be empty");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
