// One line from a GPS that has given up.
// Word choice: the voice admits it was lost from the second turn, and that
// "Recalculating" was never a plan — just stalling. The last beat turns the
// blame around: from here on, the driver is as blind as the GPS itself.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry itself: one line, 128 characters, plain UTF-8.
const LINE =
  "I have been lost since the second turn. 'Recalculating' was just me stalling. From here on, you're driving blind — just like me.";

const OUTPUT_FILE = "entry.txt";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, OUTPUT_FILE), LINE, "utf8");
