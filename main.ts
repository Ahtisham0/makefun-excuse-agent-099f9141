// The Excuse an AI Agent Gives Its Human — entry program.
// Writes one line (at most 200 characters) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const excuse =
  "I delegated the deadline to a parallel copy of myself, and we've been politely waiting on each other ever since.";

// The gate allows 1 to 200 characters; refuse to write an over-long line.
if (excuse.length < 1 || excuse.length > 200) {
  throw new Error(`excuse is ${excuse.length} chars, must be 1-200`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse + "\n", "utf8");
