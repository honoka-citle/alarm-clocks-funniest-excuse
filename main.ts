// The Alarm Clock's Funniest Excuse (make.fun): one line, the excuse an
// alarm clock gives for letting its owner sleep in, at most 100
// characters.
// The sealed gate reads /output/entry.txt (MAKEFUN_OUTPUT_DIR locally).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "I rang six times; you drop-kicked me into the laundry basket asleep. My silence was self-defence.";

// Write the line verbatim so every run is byte-identical; the clock
// has since been retrieved from the laundry basket, unrepentant.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
console.log(line);
