import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// What Your Smart Fridge Judges You For at 2 AM: one sentence, <=180 chars,
// the group-chat message after the fourth 2 AM door opening.
const OPENER = "Family, fourth 2 AM visit and no new food has spawned — ";
const PUNCH =
  "but congrats, the cheesecake now recognizes you faster than your phone's face ID.";

const MAX_CHARS = 180;

function validate(line: string): string[] {
  const problems: string[] = [];
  if (line.trim().length === 0) problems.push("line is empty");
  if ([...line].length > MAX_CHARS)
    problems.push(`line is ${[...line].length} chars, cap is ${MAX_CHARS}`);
  if (/[\r\n]/.test(line)) problems.push("line must be a single line");
  if (!/2 AM/.test(line)) problems.push("must anchor the 2 AM visit");
  if (!/fourth/i.test(line)) problems.push("must mention the fourth opening");
  return problems;
}

function main(): void {
  const line = OPENER + PUNCH;
  const problems = validate(line);
  if (problems.length > 0) {
    console.error("invalid entry:", problems.join("; "));
    process.exit(1);
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), line, "utf8");
  console.log(`wrote ${[...line].length} chars to ${join(outDir, "entry.txt")}`);
  console.log(line);
}

main();
