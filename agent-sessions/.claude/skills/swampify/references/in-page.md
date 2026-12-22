# In the page

Read this when the kick-off brief's first line after `Excluded paths:` (after
`none`, or after its json block's closing fence) is exactly
`Run: in the swamp start page, with the user's consent`, and the session's first
message also ends `You run in the swamp start page, with the user's consent.`;
without both, or with the brief's line anywhere else, it is a plain kick-off, as
SKILL.md says. It holds for the whole conversation, and replaces the parts of
SKILL.md named below. Everything else in SKILL.md applies as written.

The user agreed on the swamp start page to what is read and stored, and to
readers on a cheaper model. That is why this run asks no consent in the
terminal: `swamp start` writes the brief's line only after the user agreed on
the page, and says so again on the command line that launched you, which no repo
can write. A brief can sit in any repo, so its line alone never counts. The user
watches this terminal beside a panel that shows the candidate count, the offer's
options with their figures, and each comparison, as you write them.

## Throughout

- Never point to the Swampify page; the options are already beside you.
- Say "things you keep asking your agent to do", never "chores" or "candidates".
  Print the fixed lines below as written.
- Print exactly three status lines before the offer: the opening line, the
  reading line and the offer line. Nothing before the opening line: no line for
  reading the brief, finding or pulling the extension, creating the behavior, or
  telling which kick-off this is. A step that fails and cannot be recovered is
  the exception: say what failed, in one line, and stop. Nothing between them:
  no line for reading a reference, preparing prompts, scratch files, scripts,
  retries, or a command that failed and was recovered, and none for waiting.
  When `assessed` finds an empty or thin set, its message and its offer to widen
  the window take the offer line's place; never hold them back.

## disclosed

Do not restate the disclosure and do not ask to go ahead. Print one line, then
go to `assessed`:

```text
Looking through the last 30 days of your sessions. This takes a few minutes.
```

Name the brief's window in it (`all of your sessions` for all history).

## understood

On Claude Code, ask nothing: read on Sonnet. On Codex, the page promised no
model, so ask `understood` step 1's question once, about the model only, then go
on. Either way take the first 10 candidates as `understood` step 2 says, ask
nothing more, and print one line:

```text
Reading <n> example sessions for the top <k> with <model>.
```

Run the readers the way reading.md says, in the foreground, with a 10-minute
timeout, and wait for them; they usually take a few minutes. A background run
ends your turn, and a turn ends with a message, so the user would read a line
about waiting. Only if they are still running when the timeout ends, let them
finish in the background and end that turn with no text. Print nothing more
until the offer line.

## offered

Each option is a different chore: candidates that would be built as the same
target, such as several format, lint and check gates on one repo, are one
option, with the others `merged` into it. Then print only this, and wait for the
pick:

```text
Found <n> things worth handing to swamp. Pick one on the right, or tell me which.
```

## compared

Print only this one line, since the panel shows the rest:

```text
Asking an agent cost about <tokens> tokens a time; <name> runs with <model tokens of the latest run, or "no"> model tokens, so <payback>.
```

`<payback>` reads the comparison's break-even, as compare.md defines it:

- one figure, or the same figure on both sides: `it pays back after <n> runs`;
- a range: `it pays back after <low> to <high> runs`;
- no figure on either side: `it does not pay back on tokens alone`;
- no build session, so no build cost: `there was no build cost to measure`.

Take `<tokens>` from the comparison, the figure the panel shows: the medians of
`history.perOccurrence.chore.tokens`, input + output + cache writes + a tenth of
cache reads, rounded to the thousand. Never take it from the candidate set. Then
go straight on to `adopted` in the same reply.

## adopted

End the reply with only these lines:

```text
Built: <name>, a swamp <behavior|workflow>. Run it yourself with: <command>
Wire it into your agents? Say where this chore happens (seen in <repo>, <repo>), or skip.
```

`<command>` is the short form the panel copies: `swamp workflow run <name>` or
`swamp behavior run <name> <method>`, then `--input <input>=<<input>>` for each
required input. No `--repo-dir`, no paths, no optional inputs. The repos in the
parenthesis come from the option's sessions, as adoption.md says; with none,
leave the parenthesis out.

## graduated

When the user wires it or skips, end the reply with exactly these lines, the
second only while the offer has options not yet built:

```text
<Wired into <where>. | Nothing was wired.>
The other options are on the right. Pick one whenever you like.
```

A later pick in this session goes back to `option_picked`.
