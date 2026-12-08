// One-Line Memecoin Pitch — TwoPercentBattery
// Writes exactly one line (110 characters, no trailing newline) to /output/entry.txt.
// Winner of a 10-candidate pairwise mock-judge tournament (Gemini gemini-3.5-flash-lite,
// judged on the real criteria in RULES.txt): 3 wins, 0 losses.
// Runner-ups: GymJanuary, ProcrastiCoin (1 win each).
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "TwoPercentBattery: the coin that only trades at 2% battery, when every decision in your life suddenly matters.";

if (ENTRY.length < 1 || ENTRY.length > 160) {
  throw new Error(`entry must be 1-160 characters, got ${ENTRY.length}`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry must not be whitespace only");
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
