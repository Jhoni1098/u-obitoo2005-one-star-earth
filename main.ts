// One-Star Reviews of Planet Earth — make.fun entry.
// Writes the one-line review to /output/entry.txt.
// The line is a single authored string: no input, no network, deterministic.
// Guarded by the competition gate: 1-159 characters, one line, not only
// whitespace — fail loudly instead of writing an invalid entry.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "One star. The planet is tilted 23.5 degrees and nobody will fix it, so summers scorch, winters freeze, and the repairman has been on hold since the Ice Age.";

if (
  LINE.length < 1 ||
  LINE.length > 159 ||
  LINE.includes("\n") ||
  LINE.trim().length === 0
) {
  throw new Error(`LINE fails the gate (${LINE.length} chars): ${LINE}`);
}

// The review: one specific, surprising complaint — the axial tilt —
// instead of the usual landlord, water or mosquito lines. The planet is
// a faulty product with a repair ticket open since the Ice Age, and the
// weather is the defect. 156 characters, inside the 159 gate, one line.
const COUNT = LINE.length;

if (LINE !== LINE.trim()) {
  throw new Error("LINE has leading or trailing whitespace");
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
console.log(`entry: ${COUNT}/159 chars`);
console.log(LINE);
