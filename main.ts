import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

/* Santa's late-delivery excuse: one line, punch word last. */
const line =
  "Ho ho ho, sorry I'm late, love — your chimney's got a Ring doorbell now; took me 47 tries to wave like Santa, not a burglar.";

if (line.includes("\n") || line.length < 1 || line.length > 140) {
  throw new Error(`entry line must be a single line of 1-140 chars, got ${line.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
