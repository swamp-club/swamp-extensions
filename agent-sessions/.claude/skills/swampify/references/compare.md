# Showing a comparison

`compare` writes `swampify-comparison-<option id>` (core's comparison v2). Show
it from what is stored; compute nothing beyond reading it. Tokens are the unit.

## What to show, in this order

1. **Build cost**, always: the build session's tokens (input, output, cache
   reads and writes) and its active time. It is the session that ran this
   option's `pick` and `built`, from the pick to the built call.
2. **Raw, before**: `history.occurrences`, and per occurrence two ranges, median
   with min to max:
   - `chore`: the occurrence's own calls (their share of their turns' tokens);
   - `wholeTurns`: the whole turns that held it.

   Say that a turn did more than the chore, so the truth lies between them.
   Never give one number.
3. **Swamp, first run**: wall-clock time, model tokens and outcome. A behavior
   run spends no model tokens. A workflow's model steps (an agent-runner step)
   are not counted, so say so when the target is a workflow that has them.
4. **Break-even**, always: `breakEven.low` to `breakEven.high` occurrences
   recover the build cost (`low` against whole turns, `high` against the chore).
   A `null` side never pays back against that measure: say so plainly.
5. **Since it was built** (`forward.since`): `forward.raw.occurrences` still
   done by hand, and `forward.swamp.occurrences` done through the target, each
   with its per-occurrence range when there are any. Right after the build both
   are usually 0; they fill in on later visits.
6. **Repeatability**, as a fact: the swamp side gives the same output each run;
   the raw runs don't.

## Money

Leave money out unless the user gives a price table. With one, run
`compare --input-file prices.yaml`, where the file holds
`prices: {input, output, cacheRead, cacheWrite}` in US dollars per million
tokens, and label every figure from `estimatedUsd` an estimate.

## Example

```text
Synthetic report, built as the behavior synthetic-report
  Build: 12,400 tokens, 6 min active
  Before (14 times): per time, 900 to 3,100 tokens (chore up to whole turns),
    medians; 5 to 9 tool calls
  Swamp, first run: 1.2 s, no model tokens, succeeded
  Break-even: after 4 to 14 runs
  Since 2026-11-02: 0 by hand, 0 through swamp (fills in later)
  The behavior gives the same output each run; the raw runs didn't.
```
