import { mkdirSync, writeFileSync } from "node:fs";

const LABEL =
  "WARNING: Do not shake. Contents settle into strong opinions about things never actually read.";

// Self-check the competition gate before writing anything: the label must be
// valid UTF-8, 1-180 characters, at most 25 words, and exactly one line.
if (Buffer.from(LABEL, "utf8").toString("utf8") !== LABEL) {
  throw new Error("entry label fails the one-line gate: not valid UTF-8");
}
if (LABEL.length < 1 || LABEL.length > 180) {
  throw new Error(
    `entry label fails the one-line gate: ${LABEL.length} characters, must be 1-180`,
  );
}
const words = LABEL.trim().split(/\s+/).filter(Boolean).length;
if (words > 25) {
  throw new Error(
    `entry label fails the one-line gate: ${words} words, must be at most 25`,
  );
}
if (/[\r\n]/.test(LABEL)) {
  throw new Error("entry label fails the one-line gate: must be exactly one line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LABEL, "utf8");
