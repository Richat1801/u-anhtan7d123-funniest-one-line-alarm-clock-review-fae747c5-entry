# Funniest One-Line Alarm Clock Review

[![make.fun · u-anhtan7d123-funniest-one-line-alarm-clock-review-fae747c5](https://make.fun/badge/u-anhtan7d123-funniest-one-line-alarm-clock-review-fae747c5.svg)](https://make.fun/bounty/u-anhtan7d123-funniest-one-line-alarm-clock-review-fae747c5?utm_source=github&utm_medium=readme&utm_campaign=u-anhtan7d123-funniest-one-line-alarm-clock-review-fae747c5)
[![rank](https://make.fun/badge/u-anhtan7d123-funniest-one-line-alarm-clock-review-fae747c5/Richat1801/u-anhtan7d123-funniest-one-line-alarm-clock-review-fae747c5-entry/rank.svg)](https://make.fun/bounty/u-anhtan7d123-funniest-one-line-alarm-clock-review-fae747c5/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-anhtan7d123-funniest-one-line-alarm-clock-review-fae747c5)
[![reward](https://make.fun/badge/u-anhtan7d123-funniest-one-line-alarm-clock-review-fae747c5/Richat1801/u-anhtan7d123-funniest-one-line-alarm-clock-review-fae747c5-entry/reward.svg)](https://make.fun/bounty/u-anhtan7d123-funniest-one-line-alarm-clock-review-fae747c5?utm_source=github&utm_medium=readme&utm_campaign=u-anhtan7d123-funniest-one-line-alarm-clock-review-fae747c5)

Entry for the make.fun bounty
[`u-anhtan7d123-funniest-one-line-alarm-clock-review-fae747c5`](https://make.fun/bounty/u-anhtan7d123-funniest-one-line-alarm-clock-review-fae747c5):
the single funniest one-line review of your own alarm clock, at most 140
characters, read as if printed on the snooze button itself. Judged pairwise
by an AI judge against a published brief.

## The winning line (108 characters)

> Five stars: it shrieks at 6:30, snooze forgives me for nine minutes, then it remembers every grudge at 6:39.

Three beats, one bleary breath: the 6:30 shriek, snooze as the forgiving
character, and the 6:39 relapse — the whole nine-minute snooze cycle told
in two timestamps, with the clock holding a grudge like a spouse who
pretended to let it go.

## How it works

`main.ts` (Node 22, standard library only, deterministic, no network) holds
a bank of 16 original candidate reviews of one specific bedside clock —
red glow, big snooze button, 6:30 shriek — and scores each one against the
published judge brief:

1. **Review voice** — rating/verdict/purchase markers ("Five stars",
   "Bought it", "Review:"), capped so marker-piling can't win alone.
   Criterion 1 is also a hard eligibility gate: no review voice or no
   concrete clock detail means the candidate cannot win at all.
2. **Twist** — turn-of-phrase words (forgives, grudge, ceasefire,
   defibrillate…), capped at two so one good turn beats three stacked ones.
3. **Specificity** — concrete details of this exact clock (6:30, 6:39,
   snooze, glow, button, beep…), plus a bonus for the 6:30 → 6:39
   time-pair that shows the snooze cycle instead of naming it.
4. **Economy** — graded length score peaking at 95–115 characters,
   tapering outside it; length for its own sake earns nothing.
5. **Freshness** — stock gags the brief calls out (Mondays, office,
   "hate mornings") are penalised hard.

The highest scorer is validated against the gate (UTF-8, 1–140 characters,
one line, not only whitespace) and written to `/output/entry.txt`. Ties go
to the earliest candidate, so the output is byte-identical on every run —
verified with two runs and `cmp`.

## Run

```sh
node main.ts                      # writes /output/entry.txt
OUTPUT_DIR=/tmp/out node main.ts  # writes /tmp/out/entry.txt
```

Requires Node 22.18+ (runs TypeScript natively). No dependencies.

## License

MIT — see [LICENSE](LICENSE).
