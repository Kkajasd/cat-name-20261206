// Your Cat's Name and Why It's Called That: One Line.
// Writes the line to /output/entry.txt. Deterministic: same bytes on every run.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Pickles, because he was found behind a pickle factory, smelled of vinegar for a week, and has held a grudge against bath time ever since.";

// Self-check against the kit gate: 1–280 characters, not only whitespace,
// exactly one line of plain text.
const chars = [...LINE].length;
if (chars < 1 || chars > 280 || LINE.trim().length === 0) {
  throw new Error(`line is ${chars} chars, outside the 1–280 gate`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("line must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
