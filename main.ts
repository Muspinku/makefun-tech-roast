// One-Line Tech Roast — make.fun bounty u-hamsyh-one-line-tech-roast-9db19b54
// Writes a single original one-line roast of AI to /output/entry.txt.
// Gate: UTF-8 text, 1-160 characters, not only whitespace.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "My AI wrote 500 lines of code, fixed zero bugs, and renamed the rest 'features'.";

mkdirSync("/output", { recursive: true });
// No trailing newline: the file holds exactly the one line, nothing else.
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} characters to /output/entry.txt`);
