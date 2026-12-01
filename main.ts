import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One funny line, standing on its own.
const LINE =
  "The printer only jams when the document is urgent, which means it can read, it can tell time, and it has chosen violence.";

// The kit gate for this bounty: /output/entry.txt must be UTF-8 text of
// 1 to 200 characters, not only white space.
function validate(text: string, min: number, max: number): void {
  if (text.length < min || text.length > max) {
    throw new Error(`entry must be ${min}-${max} chars, got ${text.length}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
validate(LINE, 1, 200);
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
