// One packet, one upgrade: serve the sentence, then leave the kitchen.
import { copyFileSync, existsSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const pantry = dirname(fileURLToPath(import.meta.url));
const recipe = existsSync(join(pantry, "entry.txt"))
  ? join(pantry, "entry.txt")
  : join(process.cwd(), "entry.txt");
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

// One sentence, under the 180-character cap, then the program exits.
mkdirSync(outDir, { recursive: true });
copyFileSync(recipe, join(outDir, "entry.txt"));
