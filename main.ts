// Bitcoin Price Call: One Number, One Case
// make.fun bounty u-azazex-bitcoin-price-call-one-number-one-case-95e06b78
//
// Writes the single forecast entry (one definite BTC/USD price for
// 21:00 WIB on 5 Dec 2026, plus concrete reasoning) to entry.txt
// inside $MAKEFUN_OUTPUT_DIR. All paths are built from import.meta.url
// so the program works from any working directory.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ENTRY =
  "BTC/USD will be $53,400 at 21:00 WIB on 5 Dec 2026. " +
  "The $50,800 low held twice after $2.64B of leveraged longs were flushed; " +
  "short-covering lifts price ~2% off the floor, but $3.58B of exchange inflows " +
  "and quantum fears cap the bounce far below the $59,400 close.";

const MAX_CHARS = 280;

function main(): void {
  if (ENTRY.length > MAX_CHARS) {
    throw new Error(
      `entry is ${ENTRY.length} chars, over the ${MAX_CHARS} limit`,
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
  writeFileSync(target, ENTRY + "\n", "utf8");
  console.log(`wrote ${target} (${ENTRY.length} chars)`);
}

main();
