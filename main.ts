import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = "Sorry I'm late: I spent 47 minutes rehearsing my excuse for the mirror, Mrs. Alvarez applauded through the wall at 8:14, slipped me $5, and booked tomorrow's excuse too.";

if (entry.length < 1 || entry.length > 200 || entry.includes("\n") || entry.includes("\r")) {
  throw new Error("entry must be a single line of 1-200 characters");
}

const bytes = Buffer.from(entry, "utf8");
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), bytes);
process.stdout.write(bytes);
