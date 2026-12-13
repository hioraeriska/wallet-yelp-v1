// schedule: blind round interval ends 2026-12-13T08:03:20Z
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
void here;

const review =
  "★★★★☆ Twice a day I fund your $6.50 oat latte; monthly, a meditation app you never open. You are calmest holding coffee. I am the ritual. Coffee.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), review, "utf8");
