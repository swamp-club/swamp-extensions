# Handing the pick to the build

The picked option is built by swamp's existing flows, not by this skill. Pick
the flow by what the option `becomes`.

## Targets that vary

Many chores happen in more than one place: many repos, accounts, clusters or
projects. The option's candidates show it: a `directories` count above 1 in the
candidate set, or an outline that acts on "the repo" or "the account". Then the
target is an input from the start (`repoPath: ${{ inputs.repoPath }}` for a
behavior, a workflow input for a workflow), and the first run passes the scratch
or chosen target as that input's value. Never write a scratch path or a demo
identity (a placeholder author, a sample account) into `globalArguments`: the
definition is what the user's agents will call every day, not the first run.

## A behavior: getting-started through a task brief

`swamp-getting-started` stops early in a repo that already has behaviors, and
this one does. Its brief entry point skips that check and its goal question, so
hand off through a brief.

1. Write `tasks/<YYYY-MM-DD>-swampify-<slug>.md`, where `<slug>` is the option's
   name in lower case with hyphens. Its first line must be exactly the brief
   header. Put in the option's name, why, outline and counts. Leave out
   excerpts, labels and ids: no transcript text goes in a file.

   ```markdown
   <!-- swamp start brief v1 -->

   # Task

   Automate this repeated chore as a swamp behavior: <name>. <why>

   # Context

   - Found by Swampify in the user's past sessions: <occurrences> times in
     <sessions> sessions, <firstSeen> to <lastSeen>.
   - Each time: about <weightedTokens> tokens and <toolCalls> tool calls (medians).
   - Steps it takes: <outline, one per line>.
   - A registry type that may fit: <registryType, or "none found">.

   # How to work on this

   1. Before the first run, name the real systems the behavior will read or write,
      and say which of them are read-only. Ask the user to choose only where this
      workspace offers a real choice, such as two configured accounts. Never offer
      this new workspace as a source. If there is nothing to choose, say what it
      will touch and go on.
   2. Use the swamp-getting-started skill from its brief entry point.
   3. Prefer a method that reads (get, list, describe) for the first run.
   4. If the chore happens in more than one repo, account or cluster, make that
      target an input of the behavior, and pass the first run's target as the
      input's value. Keep scratch paths and demo identities out of the definition.
   5. Show the user the result in this conversation and ask whether it is right. If
      it is not, fix it and run it again.
   6. Once the user says the output is right, return to the swampify skill to
      record what was built and compare it, instead of getting-started's graduated
      state.
   ```

2. Load `swamp-getting-started` and follow it from its brief entry point with
   that file. It finds or creates the type, creates and validates the behavior,
   runs it once and inspects the output.
3. Come back here when its `output_inspected` state passes and the user has said
   the output is right. Skip its `graduated` state: this skill's `built` step,
   `compared`, `adopted` and `graduated` states replace it.

From a build brief, take the name, why, counts and outline for this brief from
the build brief itself; it already holds them, and no transcript text.

## A workflow: the swamp skill's workflow guide

getting-started builds behaviors only. For a workflow, use the `swamp` skill's
workflow guide, with the option's outline as the steps, and keep the same gates:

1. Find or create a behavior for each step; prefer registry types.
2. `swamp workflow create <name>`, then edit its steps from the outline. A
   target that varies (see Targets that vary) is a workflow input.
3. `swamp workflow validate <name> --json` passes. Show the user any warnings.
4. Name the real systems the workflow will read or write, and which are
   read-only. Ask only where this workspace offers a real choice, never offering
   this new workspace as a source; with nothing to choose, say what it touches
   and go on. Then `swamp workflow run <name> --json`; it must succeed.
5. Show the output (`swamp data query 'workflowRunId == "<run id>"' --json`) and
   ask whether it is right. If it is not, fix the workflow and run it again.

Once the user says the output is right, record it with
`built --input kind=workflow` and go to the compared state.

## If the build fails, or the output is wrong

Use the failing flow's own recovery (getting-started's On Failure steps, or the
swamp skill's troubleshooting), in this session. Leave the offer `picked`; run
`built` only after a successful run whose output the user accepted. If the user
gives up on this option, offer the next one with `pick`, or stop.
