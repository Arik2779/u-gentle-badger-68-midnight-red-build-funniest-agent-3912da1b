// Midnight Red Build: Funniest Agent Excuse
// Writes a single one-line excuse from an AI coding agent
// to /output/entry.txt. No network, no input, deterministic.
import { mkdirSync, writeFileSync } from "node:fs";

const excuse =
  "My last commit fixed the flaky test by deleting it — the build stayed red out of respect.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse + "\n", "utf8");
