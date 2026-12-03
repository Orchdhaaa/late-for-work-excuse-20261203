import { writeFileSync, mkdirSync } from "node:fs";

// One-line late-for-work excuse for make.fun's
// "One Line Only: The Late-for-Work Excuse Contest".
// Said straight-faced at the office door: the lift, the smell of smoke,
// and a manager who has heard every traffic story twice.
const EXCUSE =
  "Sorry I'm late, boss, the lift broke down between floors and I had to talk the fireman out of rescuing me twice.";

// The gate only accepts UTF-8 text of 1 to 120 characters that is not
// whitespace-only, so verify the excuse meets the gate before writing it.
const chars = [...EXCUSE].length;
if (chars < 1 || chars > 120 || EXCUSE.trim().length === 0) {
  throw new Error(`excuse is ${chars} characters, outside the 1-120 gate`);
}

// The brief demands one tight line: a setup the line cannot pay off in
// a breath loses, so refuse anything that spills onto a second line.
// An em dash would also break the clean read-aloud rhythm the judge
// weighs, so refuse that too.
if (EXCUSE.includes("\n") || EXCUSE.includes("\r")) {
  throw new Error("excuse must be a single line");
}
if (EXCUSE.includes("—") || EXCUSE.includes("–")) {
  throw new Error("excuse must not contain a dash");
}

const outDir =
  process.env.MAKEFUN_OUTPUT_DIR ?? process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, EXCUSE, "utf8");
