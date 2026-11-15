# Showing a comparison

`compare` writes `swampify-comparison-<option id>` (core's comparison v3). Show
it from what is stored; compute nothing beyond reading it. Tokens are the unit.

## What to show, in this order

1. **Build cost**, always: `build.tokens` (input, output, cache reads and
   writes), its active time, and `build.sessions`. The build is the session that
   ran this option's `pick` and `built`, from the pick to the built call, plus
   every later session that changed the target's definition (edited or
   re-created it, or ran `built` again), up to the run that checked the fix.
   With more than one session, say so: "built in 2 sessions". A change made much
   later for a new reason counts too.
2. **Raw, before**: `history.occurrences`, and per occurrence two ranges, median
   with min to max:
   - `chore`: the occurrence's own calls (their share of their turns' tokens);
   - `wholeTurns`: the whole turns that held it.

   Say that a turn did more than the chore, so the truth lies between them.
   Never give one number. For a repeated prompt the whole answer is the chore,
   so the two ranges can match on tokens and calls; then say so instead of
   showing two equal ranges. With `history.noCallOccurrences`, say how many
   occurrences had no calls: they are counted, but not in the ranges.
3. **Swamp runs**: the first run (`swampRun`), and the latest successful run
   (`latestRun`) when there is one, each with its wall-clock time, model tokens
   and outcome. Model tokens are those of the run's agent-runner steps
   (`modelSteps`); a run with none spends no model tokens. With
   `unrecordedSteps`, say that many model steps did not report their usage, so
   the tokens are a floor. A behavior that calls a model API itself records no
   usage swamp can see. When the first run failed or was fixed, the latest run
   is what the target costs now.
4. **Break-even**, always: `breakEven.low` to `breakEven.high` occurrences
   recover the build cost, against the latest run when there is one, else the
   first (`low` against whole turns, `high` against the chore). When they are
   equal, give one figure. A `null` side never pays back against that measure:
   the swamp run costs as much as the chore by hand. Say so plainly.
5. **Since it was built** (`forward.since`): `forward.raw.occurrences` still
   done by hand, and `forward.swamp.occurrences` done through the target, each
   with its per-occurrence range when there are any. Right after the build both
   are usually 0; they fill in on later visits. Runs made while fixing the
   target are build cost, not forward use.
6. **Repeatability**, as a fact: the swamp side gives the same output each run;
   the raw runs don't.

## Money

Leave money out unless the user gives a price table. With one, run
`compare --input-file prices.yaml`, where the file holds
`prices: {input, output, cacheRead, cacheWrite}` in US dollars per million
tokens, and label every figure from `estimatedUsd` an estimate.

## Example

```text
Synthetic report, built as the workflow synthetic-report, in 2 sessions
  Build: 18,900 tokens, 9 min active
  Before (14 times): per time, 900 to 3,100 tokens (chore up to whole turns),
    medians; 5 to 9 tool calls
  Swamp, first run: 40 s, 21,000 model tokens, failed
  Swamp, latest run: 38 s, 23,400 model tokens (2 model steps), succeeded
  Break-even: never against the chore; after 9 runs against whole turns
  Since 2026-11-02: 0 by hand, 0 through swamp (fills in later)
  The workflow gives the same output each run; the raw runs didn't.
```
