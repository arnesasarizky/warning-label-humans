import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "WARNING: This human will say 'I'm five minutes away' for 40 minutes, then blame traffic it has not yet entered.";

// The sealed gate: 1 to 180 characters, at most 25 words, one line.
const chars = [...ENTRY].length;
const words = ENTRY.split(/\s+/).length;
if (chars < 1 || chars > 180 || words > 25 || ENTRY.includes("\n")) {
  throw new Error(`entry violates the gate: ${chars} chars, ${words} words`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
