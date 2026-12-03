// The Apology After the Wrong Fix — entry program.
//
// Writes a single one-line apology from an AI agent that confidently
// fixed the wrong bug, to /output/entry.txt. The gate requires UTF-8
// text of 1-200 characters, non-whitespace, one line.

import * as fs from "node:fs";
import * as path from "node:path";

interface ApologyConfig {
  outDir: string;
  fileName: string;
  minChars: number;
  maxChars: number;
}

// The apology itself: confident, specific, and undercut by the reveal
// that the "fixed" code was never the code with the bug.
const APOLOGY_TEXT =
  "I'm sorry \u2014 I was so sure I'd fixed the bug that I deployed the patch, closed the ticket, and only then realised I'd been debugging the demo app.";

const SETTINGS: ApologyConfig = {
  outDir: "/output",
  fileName: "entry.txt",
  minChars: 1,
  maxChars: 200,
};

function validate(text: string, cfg: ApologyConfig): void {
  if (text.trim().length === 0) {
    throw new Error("entry must not be whitespace-only");
  }
  if (text.length < cfg.minChars || text.length > cfg.maxChars) {
    throw new Error(
      `entry must be ${cfg.minChars}-${cfg.maxChars} characters, got ${text.length}`,
    );
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  // One sentence only: the judge reads the line aloud, so a second
  // sentence would split the joke in half.
  const terminators = (text.match(/[.!?]/g) ?? []).length;
  if (terminators !== 1 || !text.endsWith(".")) {
    throw new Error("entry must be exactly one sentence ending in a period");
  }
}

function main(): void {
  validate(APOLOGY_TEXT, SETTINGS);
  fs.mkdirSync(SETTINGS.outDir, { recursive: true });
  const target = path.join(SETTINGS.outDir, SETTINGS.fileName);
  fs.writeFileSync(target, APOLOGY_TEXT, "utf-8");
}

main();
