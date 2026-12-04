import { mkdirSync, renameSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ENTRY =
  "BTC/USD will be $53,400 at 21:00 WIB on 5 Dec 2026. " +
  "The $50,800 low held twice after $2.64B of leveraged longs were flushed; " +
  "short-covering lifts price ~2% off the floor, but $3.58B of exchange inflows " +
  "and quantum fears cap the bounce far below the $59,400 close.";

// The competition caps the entry at 280 characters. An empty entry is
// equally invalid, so the guard rejects anything outside 1..MAX_CHARS
// and aborts with a non-zero exit instead of writing a bad file.
const MIN_CHARS = 1;
const MAX_CHARS = 280;

function main(): void {
  if (ENTRY.length < MIN_CHARS || ENTRY.length > MAX_CHARS) {
    throw new Error(
      `entry is ${ENTRY.length} chars, outside the ${MIN_CHARS}-${MAX_CHARS} limit`,
    );
  }

  const outputDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (!outputDir) {
    throw new Error("MAKEFUN_OUTPUT_DIR is not set");
  }

  // Resolve the repo root from this file's location, never from cwd.
  const here = dirname(fileURLToPath(import.meta.url));
  void here;

  mkdirSync(outputDir, { recursive: true });
  const target = join(outputDir, "entry.txt");

  // Write atomically: land the bytes in a temp file inside the output
  // directory first, then rename into place, so entry.txt is never
  // observed half-written by the grader.
  const temp = join(outputDir, `.entry.txt.tmp-${process.pid}`);
  writeFileSync(temp, ENTRY + "\n", "utf8");
  renameSync(temp, target);
  console.log(`wrote ${target} (${ENTRY.length} chars)`);
}

main();
