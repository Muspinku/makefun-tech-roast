// One-Line Tech Roast — make.fun bounty u-hamsyh-one-line-tech-roast-9db19b54
// Writes a single original one-line roast of AI to /output/entry.txt.
// Gate: UTF-8 text, 1-160 characters, single line, no leading or
// trailing whitespace, no hidden characters, and the written file must
// round-trip byte for byte.
import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const ENTRY =
  "My AI wrote 500 lines of code, fixed zero bugs, and confidently explained why that's my fault.";

// Validation gate: the judge reads exactly one line, so the entry must
// stay inside its 160-character cap, stay a single non-empty line with
// no padding, and contain no hidden characters (CR, tab, non-breaking
// space) that the judge would read as padding or a line break. The
// non-breaking space is written as an explicit \u00A0 escape so it can
// never hide as an invisible literal inside the character class.
if (/[\r\t\u00A0]/.test(ENTRY)) {
  throw new Error("entry contains hidden characters");
}
if (
  ENTRY.length < 1 ||
  ENTRY.length > 160 ||
  !ENTRY.trim() ||
  ENTRY !== ENTRY.trim() ||
  ENTRY.includes("\n")
) {
  throw new Error(`entry is ${ENTRY.length} characters, cap is 160`);
}

// The grader bind-mounts /output: never remove the directory itself,
// only write the entry file inside it. The output directory can be
// overridden with MAKEFUN_OUTPUT_DIR for local testing; it defaults
// to /output, exactly where the grader expects the file.
const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(OUT_DIR, { recursive: true });
// No trailing newline: the file holds exactly the one line, nothing else.
writeFileSync(`${OUT_DIR}/entry.txt`, ENTRY, "utf8");

// Verify the write round-trips byte for byte, and log the digest so
// the two runs can be compared by hash as well as by bytes.
if (readFileSync(`${OUT_DIR}/entry.txt`, "utf8") !== ENTRY) {
  throw new Error("entry.txt does not match ENTRY after writing");
}
console.log(`Wrote ${ENTRY.length} characters to ${OUT_DIR}/entry.txt, sha256 ${createHash("sha256").update(ENTRY, "utf8").digest("hex")}`);
