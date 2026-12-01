# Dossier — One-Line Tech Roast (u-hamsyh-one-line-tech-roast-9db19b54)

- Bounty: https://make.fun/bounty/u-hamsyh-one-line-tech-roast-9db19b54
- Prize: $2 (1st $1 / 2nd $0.40 / 3rd $0.30 / 4th $0.20 / 5th $0.10)
- Deadline: 2026-12-01 20:30 WIB (2026-12-01T13:30:00Z)
- Pattern: BIASA (bundle) — not a sealed session
- Entrypoint: main.ts (Node >= 22.18; grader runs Node 22.23.4; local test Node v24.22.1)
- Output: /output/entry.txt — UTF-8, 1–160 chars, not only whitespace

## Entry text (exact)

```
My AI wrote 500 lines of code, fixed zero bugs, and confidently explained why that's my fault.
```

- Characters: 94
- Bytes: 94
- SHA-256: 98a43fde7148d778b900386d3f0dcde55202ab4c5652adec4a72872d4a6e6d38

## Local test — 2 runs, byte-identical

- Run 1: sha256 98a43fde7148d778b900386d3f0dcde55202ab4c5652adec4a72872d4a6e6d38, 94 bytes
- Run 2 (after clearing only the contents of /output, directory kept): sha256 98a43fde7148d778b900386d3f0dcde55202ab4c5652adec4a72872d4a6e6d38, 94 bytes
- Gate check: 1–160 chars OK, non-whitespace OK, valid UTF-8 OK, single line OK, round-trip OK

## Revisions (thinking_revised)

- v1: first draft entry (AI read the entire internet...)
- v2: sharper roast (500 lines of code / renamed bugs "features")
- v3: tightened rhythm ("fixed zero bugs") + no-trailing-newline comment
- v4 (audit 1 Des, aturan wowo): (1) validation gate added — length/whitespace/hidden-chars/single-line + round-trip verify (main.ts had NO gate); (2) joke sharpened — stale "bugs renamed to features" trope replaced with AI gaslighting its user ("confidently explained why that's my fault", 94 chars); (3) /output hardcode replaced with MAKEFUN_OUTPUT_DIR (default /output)
