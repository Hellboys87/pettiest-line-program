import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "My GPS took me past my own house to save eleven seconds, then cheerfully announced I had arrived — at a gas station.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
