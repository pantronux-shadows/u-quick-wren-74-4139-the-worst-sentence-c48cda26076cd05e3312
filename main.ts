import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY: string =
  'I ran git blame on the "pointless check" you deleted in this diff—you wrote it in October to stop the double-charge bug this PR brings back.';

function main(): void {
  const outputDir: string = process.env.OUTPUT_DIR || "/output";
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "entry.txt"), ENTRY, "utf8");
}

main();
