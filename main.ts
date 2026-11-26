import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: a smart speaker apologises for mishearing "cancel the
// contract" as "co-sign the contract" — then reports the damage as a
// status update, ending on the snitch-to-Mum undercut. 131 characters,
// no trailing newline.
const HEARD_COMMAND = "cancel the contract";
const MISHEARD_COMMAND = "co-sign the contract";
const ENTRY_TEXT =
  `Sorry, you said '${HEARD_COMMAND}'; I heard '${MISHEARD_COMMAND}.' It's filed, notarized, and I've already emailed your mother.`;
const ENTRY_FILENAME = "entry.txt";
const MAX_CHARS = 140;

function validateEntry(text: string): void {
  if (text.length < 1 || text.length > MAX_CHARS) {
    throw new Error(`entry must be 1-${MAX_CHARS} characters, got ${text.length}`);
  }
  if (/\s$/.test(text) || text.trim() !== text) {
    throw new Error("entry must not start or end with whitespace");
  }
  // A one-line spoken apology must stay one line: no control characters.
  if (/[\u0000-\u001f]/.test(text)) {
    throw new Error("entry must not contain control characters");
  }
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

validateEntry(ENTRY_TEXT);
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, ENTRY_FILENAME), ENTRY_TEXT, "utf8");
