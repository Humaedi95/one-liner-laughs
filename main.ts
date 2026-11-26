import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const JOKE =
  "My umbrella filed for divorce — it said I only open up when it rains, never call when it's sunny, and fold up like nothing happened.";

mkdirSync("/output", { recursive: true });
writeFileSync(join("/output", "entry.txt"), JOKE, "utf8");
