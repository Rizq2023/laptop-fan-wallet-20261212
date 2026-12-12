// Last words of a laptop at 1%: a confession about the screaming fan.
// The harness reads /output/entry.txt and gates it at 1-120 characters,
// so this program validates the line before writing and reads it back
// afterwards to prove the file on disk matches the intended confession.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const confession =
  "1% left. The wallet dies with me. My fan mined crypto for three years.";

function checkGate(line: string): void {
  if (line.trim().length === 0) {
    throw new Error("entry line must not be only white space");
  }
  if (line.length < 1 || line.length > 120) {
    throw new Error(`entry line is ${line.length} characters, gate is 1-120`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must stay a single line");
  }
}

checkGate(confession);

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.txt");
writeFileSync(target, confession + "\n", "utf8");

const written = readFileSync(target, "utf8").replace(/\n$/, "");
if (written !== confession) {
  throw new Error("read-back mismatch: entry.txt does not hold the confession");
}
console.log(`entry.txt verified: ${written.length} characters, gate 1-120 ok`);
