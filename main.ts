import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const review =
  "Five stars for the heated lap, minus four because the concierge keeps kissing my head right after I use the litter box — I need privacy, Dave.";

// Guard: entry must be exactly one line, 1–159 characters.
const MAX_LENGTH = 159;

function validateEntry(text: string): void {
  if (text.length < 1 || text.length > MAX_LENGTH) {
    throw new Error(
      `entry must be 1–159 characters, got ${text.length}`,
    );
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line without newline characters");
  }
}

validateEntry(review);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", review, "utf8");

// Verify back what was written: the file must hold exactly the review.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== review) {
  throw new Error(
    `written entry does not match review (expected ${review.length} chars, got ${written.length})`,
  );
}
