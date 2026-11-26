// An excuse for dodging a meeting, in a single line.
//
// The program prints one fixed excuse and writes it to entry.txt.
// It always produces the same bytes: nothing here reads the clock,
// rolls dice, touches the network, or opens any other file.
//
// The gag: a calendar packed with pointless meetings has now scheduled
// its owner into a meeting about dodging meetings. The punchline sits
// at the very end, and the narrator — a habitual meeting-skipper —
// is the one being laughed at. No wifi, no cat, no dentist: the fresh
// angle is the calendar turning on its owner.
import * as fs from "node:fs";
import * as path from "node:path";

// The excuse is assembled from two halves so each can be tweaked alone.
// APOLOGY: sorry + the clash in the diary. PUNCH: the subject of that
// meeting — the narrator's own skipping habit, saved for the last words.
const APOLOGY = "Sorry, I can't make it \u2014 my calendar just booked me into a meeting";
const PUNCH = "about why I keep skipping meetings.";
const ENTRY_LINE = buildLine(APOLOGY, PUNCH);

// Stick the two halves together with one space; the punch stays last.
function buildLine(apology: string, punch: string): string {
  return `${apology} ${punch}`;
}

// Rule for the entry file: UTF-8, 1–200 characters counted as code
// points, and more than just blank space.
checkGate(ENTRY_LINE);

function checkGate(line: string): void {
  const codePoints = [...line].length;
  if (codePoints < 1 || codePoints > 200 || line.trim().length === 0) {
    throw new Error(`line is ${codePoints} code points, outside the 1-200 gate`);
  }
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
writeEntry(ENTRY_LINE, outDir);

// Save the line to the entry file, making the folder first if needed.
function writeEntry(line: string, dir: string): void {
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(outputPath(dir), line, "utf8");
}

// Where the entry file lives inside the output folder.
function outputPath(dir: string): string {
  return path.join(dir, "entry.txt");
}

console.log(ENTRY_LINE);
