import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "My GPS drove me past my own house to save eleven seconds, then cheerfully announced I'd arrived — at a gas station.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
