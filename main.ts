import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Bitcoin closes 2027 at $210,000 — wrong if it prints below $41,334, the 6 December 2026 flush low, ever again.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} characters to /output/entry.txt`);
