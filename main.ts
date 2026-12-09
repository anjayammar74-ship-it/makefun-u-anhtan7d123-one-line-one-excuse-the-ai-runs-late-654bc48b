// T-50 — One Line, One Excuse: The AI Runs Late
// Node, no dependencies, no network.
// Writes exactly one line (99 characters) to /output/entry.txt.
// Deterministic: same output on every run.

import { writeFileSync, mkdirSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY =
  "Sorry I'm late — I got stuck proving I'm not a robot to a CAPTCHA that was also an AI running late.";

const OUT = "/output/entry.txt";

// Guard: the gate requires 1–140 characters on exactly one line.
if (ENTRY.length < 1 || ENTRY.length > 140 || ENTRY.includes("\n")) {
  throw new Error(
    `entry must be 1-140 characters on one line, got ${ENTRY.length}`,
  );
}

mkdirSync(dirname(OUT), { recursive: true });
writeFileSync(OUT, ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} characters to ${OUT}`);
