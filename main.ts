// Funniest One-Line Alarm Clock Review — make.fun entry
// A bank of original one-line reviews, scored deterministically against the
// published judge brief, with the winner gate-validated before it is written.
//
// Judge brief, in order:
//   1. A one-line REVIEW of an alarm clock (not mornings in general)
//   2. Genuinely funny: a twist / punchline that lands in one line
//   3. Written about THIS clock: snooze button, bedside glow, 6:30 shriek
//   4. No wasted words
//   5. Fresh, not the stock "hate Mondays" office gag
// Gate: /output/entry.txt is UTF-8, 1..140 characters, not only whitespace.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 140;

// ---------------------------------------------------------------------------
// Candidate bank. Every line is a review of one specific bedside alarm clock:
// the red-glow plastic brick with the big snooze button on top that shrieks
// at 6:30 and again, unforgiving, at 6:39.
// ---------------------------------------------------------------------------
const CANDIDATES: string[] = [
  "Five stars: it shrieks at 6:30, snooze forgives me for nine minutes, then it remembers every grudge at 6:39.",
  "Five stars: my alarm's snooze button is the only employee who lets me renegotiate my 6:30 deadline nine minutes at a time.",
  "One star: it glows all night like a tiny motel sign, then screams at 6:30 like I owe it rent.",
  "Bought it for gentle mornings; got a plastic drill sergeant whose only mercy is a nine-minute snooze button.",
  "Review: the display lights my ceiling, the beep lights my nervous system, and snooze is the nine-minute apology between them.",
  "It's not loud, exactly; it's a 6:30 smoke alarm that learned my name and holds a grudge against my dreams.",
  "Five stars for reliability, one for mercy: this clock has never missed 6:30, even when I begged it in my sleep.",
  "The snooze button is worn smooth from love; the alarm itself remains a tiny, punctual enemy I pay rent beside.",
  "Five stars: no other appliance can ruin a dream, start an argument, and offer a nine-minute ceasefire from one button.",
  "My alarm clock is punctual, loyal, and completely deaf to 'five more minutes' unless I slap its big plastic forehead.",
  "Four stars, docked one because its 6:30 beep could defibrillate a houseplant, but snooze keeps saving our marriage.",
  "This clock's snooze button is my best friend; its alarm is the friend who shows up at 6:30 yelling through the letterbox.",
  "Excellent value: a bedside glow for ambience, a 6:30 shriek for cardio, and snooze for nine minutes of denial.",
  "It has two settings, bedside glow and hostage negotiation, and both start before I've found my glasses.",
  // Two late challengers, written to attack the leader's own structure:
  // a debt-metaphor version of the 6:30 -> 6:39 snooze cycle, and a
  // physical-comedy version built on slapping the snooze button.
  "Five stars: it shrieks at 6:30, snooze lends me nine minutes, then collects with interest at 6:39.",
  "Five stars: punctual, loyal, and deaf to 'five more minutes' unless I slap its snooze-button forehead at 6:30.",
];

// ---------------------------------------------------------------------------
// Deterministic scoring against the judge brief.
// ---------------------------------------------------------------------------

// Criterion 1: sounds like a review (rating, verdict, purchase language),
// and names the clock / alarm itself rather than mornings in the abstract.
const REVIEW_MARKERS = [
  "five stars", "one star", "four stars", "review:", "bought it",
  "excellent value", "my alarm", "this clock", "alarm clock",
];

// Criterion 3: concrete details of this exact clock.
const SPECIFIC_DETAILS = [
  "6:30", "6:39", "snooze", "glow", "button", "beep", "shriek",
  "shrieks", "display", "bedside", "nine minute", "nine-minute",
];

// Criterion 2: twist / turn-of-phrase words — the joke mechanism.
const TWIST_WORDS = [
  "forgives", "grudge", "renegotiate", "ceasefire", "forehead",
  "defibrillate", "hostage", "apology", "mercy", "enemy", "marriage",
  "letterbox", "motel", "rent", "cardio", "denial", "drill sergeant",
  "lends", "collects", "interest", "deaf to",
];

// Criterion 5: stock gags the brief explicitly tells us to avoid.
const STOCK_GAGS = ["monday", "office", "hate mornings", "coffee first", "adulting"];

function countHits(line: string, phrases: string[]): number {
  const lower = line.toLowerCase();
  let hits = 0;
  for (const phrase of phrases) {
    if (lower.includes(phrase)) hits += 1;
  }
  return hits;
}

function score(line: string): number {
  let total = 0;

  // 1. Review voice, capped so piling on markers cannot win by itself.
  total += Math.min(countHits(line, REVIEW_MARKERS), 2) * 6;

  // 3. Specificity to this clock — the brief's strongest differentiator
  //    after funniness, so each concrete detail earns real weight.
  total += countHits(line, SPECIFIC_DETAILS) * 4;

  // 2. Twist density: one good turn beats three stacked ones.
  total += Math.min(countHits(line, TWIST_WORDS), 2) * 7;

  // 4. Economy: a bleary-breath line lives around 95–115 characters.
  //    Graded, not a cliff: full marks in the sweet spot, tapering a
  //    point per five characters away from it, so a padded line that
  //    spends its budget on setup loses to a tighter twin. Length for
  //    its own sake earns nothing, exactly as the brief says.
  const len = [...line].length;
  const drift = len < 95 ? 95 - len : len > 115 ? len - 115 : 0;
  total += Math.max(0, 10 - Math.floor(drift / 5));

  // A time-pair (6:30 -> 6:39) shows the snooze cycle instead of naming it:
  // the whole nine-minute story in two numbers.
  if (line.includes("6:30") && line.includes("6:39")) total += 8;

  // 5. Freshness: stock gags are penalised hard.
  total -= countHits(line, STOCK_GAGS) * 15;

  return total;
}

// ---------------------------------------------------------------------------
// Gate validation, exactly as the sealed scorer describes it.
// ---------------------------------------------------------------------------
function gateValid(line: string): boolean {
  const chars = [...line].length;
  return chars >= 1 && chars <= MAX_CHARS && line.trim().length > 0 && !line.includes("\n");
}

function pickWinner(candidates: string[]): string {
  let best: string | null = null;
  let bestScore = -Infinity;
  for (const line of candidates) {
    if (!gateValid(line)) continue;
    // Criterion 1 is a hard gate in the brief: a line that is not a
    // review of an alarm clock loses to any line that is. Enforce it
    // before scoring — a candidate needs review voice AND at least one
    // concrete detail of this clock to be eligible at all.
    if (countHits(line, REVIEW_MARKERS) === 0) continue;
    if (countHits(line, SPECIFIC_DETAILS) === 0) continue;
    const s = score(line);
    // Strictly-greater keeps the earliest candidate on a tie: deterministic.
    if (s > bestScore) {
      bestScore = s;
      best = line;
    }
  }
  if (best === null) throw new Error("no gate-valid candidate in the bank");
  return best;
}

function main(): void {
  const winner = pickWinner(CANDIDATES);
  if (!gateValid(winner)) throw new Error("winner failed the gate");
  const outDir = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), winner, "utf8");
  console.log(`wrote ${[...winner].length} chars: ${winner}`);
}

main();
