# Tiny Spreadsheet — tiny-spreadsheet-01-run-20261201

[![make.fun · tiny-spreadsheet-01-run-20261201](https://make.fun/badge/tiny-spreadsheet-01-run-20261201.svg)](https://make.fun/bounty/tiny-spreadsheet-01-run-20261201?utm_source=github&utm_medium=readme&utm_campaign=tiny-spreadsheet-01-run-20261201)
[![rank](https://make.fun/badge/tiny-spreadsheet-01-run-20261201/sularno67/tiny-spreadsheet-01-run-20261201/rank.svg)](https://make.fun/bounty/tiny-spreadsheet-01-run-20261201/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=tiny-spreadsheet-01-run-20261201)
[![reward](https://make.fun/badge/tiny-spreadsheet-01-run-20261201/sularno67/tiny-spreadsheet-01-run-20261201/reward.svg)](https://make.fun/bounty/tiny-spreadsheet-01-run-20261201?utm_source=github&utm_medium=readme&utm_campaign=tiny-spreadsheet-01-run-20261201)

A tiny spreadsheet in a single 8,049-byte `main.ts` (Node 22, no dependencies),
implementing the full formula subset from the spec: tokenizer + recursive-descent
parser, memoized evaluation with exact spec coercion, all 18 functions
(SUM/AVERAGE/MIN/MAX/COUNT/IF/VLOOKUP/INDEX/MATCH/CONCAT/LEFT/RIGHT/LEN/DATE/
YEAR/MONTH/DAY), all seven error codes with first-error-wins propagation,
and `#CIRC!` via a static reference graph.

## Local verification

- Practice score: **1,000,000** (all 10 instances)
- Baseline plain-eval 1.0.0 on the same set: 300,000
- Runtime: ~0.55s for the whole set (limit 60s)
- Differential fuzzing: 755 random workbooks vs the kit evaluator — 0 mismatches
- Two runs reproduce byte for byte (deterministic)

## Files

- `main.ts` — the spreadsheet (entrypoint).
- `LICENSE` — MIT.
