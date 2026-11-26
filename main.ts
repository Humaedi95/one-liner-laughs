import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Output location required by the bounty kit.
const OUTPUT_DIR = "/output";
const ENTRY_FILE = "entry.txt";

// Builds the entry text: one original one-liner, exactly as written.
function buildEntry(): string {
  return (
    "My umbrella filed for divorce — it said I only open up when it rains, " +
    "never call when it's sunny, and fold up like nothing happened."
  );
}

// The single one-liner entry, kept verbatim (132 characters, no trailing newline).
const ENTRY_LINE = buildEntry();

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, ENTRY_FILE), ENTRY_LINE, "utf8");
