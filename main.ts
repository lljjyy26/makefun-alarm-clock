// Alarm-clock excuse note: the clock speaks for its owner, Mark.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const excuseNote =
  "Excuse Mark: I rang at 7:00, he snoozed me nine times, promised the pillow five more minutes, and woke up married to it at 8:00.";

const outFolder = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outFolder, { recursive: true });
writeFileSync(join(outFolder, "entry.txt"), excuseNote + "\n", "utf8");
