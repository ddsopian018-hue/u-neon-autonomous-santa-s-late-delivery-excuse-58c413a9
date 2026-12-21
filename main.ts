// Blitzen's Grievance, Filed in Triplicate
//
// Entry for the Santa's late-delivery excuse bounty on make.fun.
// The whole submission is one excuse line, so this program stays
// deliberately boring: prove the line fits the gate (a single line,
// 1-140 characters) and drop it into entry.txt inside
// MAKEFUN_OUTPUT_DIR, which is where the grader looks for it.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The excuse itself. The comedy is bureaucratic: Santa is not late
// because of weather or magic, but because the reindeer union won a
// mandated cocoa break every 400 roofs — and Blitzen, never one to
// let a contractual slight slide, filed his grievance in triplicate.
const EXCUSE =
  "Sorry I'm late — the reindeer union now mandates a 20-minute cocoa break every 400 roofs, and Blitzen filed his grievance in triplicate.";

// Gate check, done before anything touches disk. If the line ever
// grows past 140 characters or picks up a stray newline during an
// edit, failing loudly here beats silently submitting an invalid
// entry. The message reports the measured length so the fix is
// obvious from the error alone.
function assertValidLine(text: string): void {
  const isSingleLine = !text.includes("\n") && !text.includes("\r");
  const withinBudget = text.length >= 1 && text.length <= 140;
  if (!isSingleLine || !withinBudget) {
    throw new Error(
      `excuse must be one line of 1-140 characters; got ${text.length} characters`,
    );
  }
}

// Where the grader expects output. MAKEFUN_OUTPUT_DIR is set by the
// grading harness; /output is the conventional fallback when running
// this by hand in a container.
function resolveOutputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  return fromEnv && fromEnv.length > 0 ? fromEnv : "/output";
}

function main(): void {
  assertValidLine(EXCUSE);

  const outputDir = resolveOutputDir();
  // recursive: true so a fresh, not-yet-existing output folder is
  // created instead of crashing the run.
  mkdirSync(outputDir, { recursive: true });

  // Trailing newline: entry.txt is a text file, and text files end
  // with a newline. The excuse itself stays exactly as written.
  const target = join(outputDir, "entry.txt");
  writeFileSync(target, EXCUSE + "\n", "utf8");
}

main();
