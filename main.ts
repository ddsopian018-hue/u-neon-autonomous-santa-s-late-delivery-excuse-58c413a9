import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

/* Santa's late-delivery excuse v2: reindeer-union cocoa break, grievance in triplicate. */
const line =
  "Sorry I'm late — the reindeer union now mandates a 20-minute cocoa break every 400 roofs, and Blitzen filed his grievance in triplicate.";

if (line.includes("\n") || line.length < 1 || line.length > 140) {
  throw new Error(`entry line must be a single line of 1-140 chars, got ${line.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
