// Caught Red-Handed: The Guilty Cat
//
// The artwork ships next to this file as entry.png. All this program
// has to do is deliver that picture to wherever the grader expects it:
// the folder named by MAKEFUN_OUTPUT_DIR, or /output when that
// variable is not set. Keeping the image pre-rendered means the run
// needs no fonts, no image libraries, and no network — just a copy.

import { copyFileSync, existsSync, mkdirSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Resolve paths relative to this file, not the caller's cwd, so the
// program works no matter where it is launched from.
const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "entry.png");

if (!existsSync(source)) {
  throw new Error(`Missing artwork: expected entry.png beside main.ts at ${source}`);
}

// A blank or whitespace-only variable is effectively unset, so fall
// back to /output instead of creating a stray folder named "   ".
const configuredDir = (process.env.MAKEFUN_OUTPUT_DIR ?? "").trim();
const outputDir = configuredDir || "/output";
mkdirSync(outputDir, { recursive: true });

const destination = join(outputDir, "entry.png");
copyFileSync(source, destination);

// Report the delivered size so a truncated copy stands out in logs.
const deliveredBytes = statSync(destination).size;
console.log(
  `Guilty cat delivered to ${destination} (${deliveredBytes} bytes; he was framed, allegedly).`,
);
