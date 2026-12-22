# factory

Build your own factory on swamp: anything that takes work in, does it, checks
it, decides, acts on the world, proves what happened and learns from the result.

A software factory is one example. So is an operations factory that fixes
incidents, an API factory that processes partner requests, a compliance factory
that audits systems every night, or a review process for documents. These
extensions don't give you a factory. They give you the parts, and you build the
one your team actually runs.

**Slots do the work. Ledgers keep the score.** Your process ties them together.

> **Status.** Three ledgers are ready: **item**, **findings** and **evidence**,
> with the shared code and the `ledger@1` and `process@1` suites. Every other
> `@swamp/factory/...` named below is planned, and this page changes as each one
> lands.

## Contents

- [The three parts](#the-three-parts)
- [Ledgers](#ledgers)
- [Slots](#slots)
- [Workflows](#workflows)
- [Build your own factory](#build-your-own-factory)
- [Your rules and your data](#your-rules-and-your-data)
- [AI in a factory](#ai-in-a-factory)
- [Learning from results](#learning-from-results)
- [Reference factories](#reference-factories)
- [What's in this folder](#whats-in-this-folder)
- [Words we use](#words-we-use)
- [Contributing](#contributing)

## The three parts

| Part             | What it is                                                                                                                                                         | Who changes it                                      |
| ---------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------- |
| **Ledgers**      | Where results are kept: the item, its plan, findings, evidence, decisions, approvals, proof, leases and outcomes. One of each, so everything reads the same place. | You set the rules. Nobody swaps a ledger.           |
| **Slots**        | Jobs any tool or AI can do: bring work in, do it, check it, decide, ask a person, act on the world, sign the proof, learn.                                         | You plug in whatever you use.                       |
| **Your process** | The steps, your rules, and which tool fills each slot, as a lifecycle on the item.                                                                                 | You write it, and publish it as your own extension. |

A slot does a job, then writes what happened into a ledger. The rest of the
factory only ever reads ledgers. So when you swap the tool in a slot (Claude for
Codex, a linter for your own tests), nothing else has to change.

| Slot (the job)                | writes into | Ledger (the score) |
| ----------------------------- | ----------- | ------------------ |
| source: bring work in         | →           | item               |
| worker: do the work           | →           | plan, evidence     |
| checker: check it             | →           | findings, evidence |
| decider: choose automatically | →           | decision           |
| messenger: ask a person       | →           | approval           |
| output: act on the world      | →           | evidence           |
| signer: sign the proof        | →           | attestation        |
| learner: learn from results   | ← reads     | outcome            |

## Ledgers

Each ledger has a small **fixed core** that gates, apps and other tools rely on,
and takes **your rules** and **your data** on top.

| Ledger          | Extension                    | Keeps                                                                                                         |
| --------------- | ---------------------------- | ------------------------------------------------------------------------------------------------------------- |
| **item**        | `@swamp/factory/item`        | The thing being worked on: an issue, an incident, a request. Carries the notes other ledgers write for gates. |
| **plan**        | `@swamp/factory/plan`        | How the work will be done, version by version, and afterwards whether each step was done.                     |
| **findings**    | `@swamp/factory/findings`    | Problems found about something, with severity, who found them, and what was done about each.                  |
| **evidence**    | `@swamp/factory/evidence`    | Facts about what happened: a check ran and passed, a PR was opened, a deploy succeeded.                       |
| **decision**    | `@swamp/factory/decision`    | Choices made automatically: triage, which lane, safe to automate. Which model decided, and how sure it was.   |
| **approval**    | `@swamp/factory/approval`    | Who said yes or no, to exactly what. Goes stale when what was approved changes.                               |
| **attestation** | `@swamp/factory/attestation` | Signed proof of what was verified, by whom, under which version of your process.                              |
| **lease**       | `@swamp/factory/lease`       | Exclusive use of something shared: a worktree, an environment, a deploy slot.                                 |
| **outcome**     | `@swamp/factory/outcome`     | What happened after the work finished: it held up, was reverted, or came back.                                |

The first three have their own pages: [item](ledgers/item/README.md),
[findings](ledgers/findings/README.md) and
[evidence](ledgers/evidence/README.md).

Every ledger:

- **names exactly what it judged,** a _subject_ such as `plan:wi-42@v3#1` or
  `commit:wi-42@4b1d0a#2`. When that changes, old findings, evidence and
  approvals stop counting.
- **says who wrote every entry:** a person, an agent (with its model and
  version), a rule, or swamp itself, and whether swamp verified it.
- **writes a short summary onto the item,** so your process's gates only ever
  read the item.

### Subjects and rounds

A subject is `<kind>:<id>@<digest>#<round>`:

- **kind** is what was judged: `plan`, `commit`, `request`. Lowercase letters,
  digits and underscores.
- **id** is the item's name in swamp.
- **digest** is the exact version: `v3`, a commit, `sha256:77ae…`.
- **round** goes up by one each time that kind moves on, and never goes back. If
  a plan goes from v1 to v2 and back to v1, the subjects are `v1#1`, `v2#2` and
  `v1#3`, so an approval of the first v1 does not return with it.

An id cannot contain `:`, `@`, `#` or spaces. A digest may contain `:` but not
the others.

The **item** knows the current subject of each kind. Whatever produces a new
version calls the item's `advance` with its digest, which starts a new round and
voids every note about that kind. Calling it again with the same digest changes
nothing, so a step that is tried again, or a stage that is entered again, keeps
its good notes. A person who wants something judged afresh can ask for a new
round. The item refuses a note about any subject but the current one.

### How a ledger writes

A ledger first makes its note pending, then saves the entry, then writes the
summary. A pending note has no summary, so if anything fails on the way the gate
stays closed, and running the ledger's `summary` finishes the job.

Every note also says when it was judged, in `judgedAt`. That is the time of the
**oldest** result the summary relies on, so one checker that ran again does not
make another checker's old result look new. Disposing a finding, `summary` and
`repin` do not change it. A gate on work done since the item entered its state
adds:

```
judgedAt != null && (lifecycle.since == null || judgedAt > lifecycle.since)
```

### One ledger per item

Each item has its own instance of each ledger, named `<item>-<ledger>`, such as
`wi-42-findings`. Your factory gives it its settings with `open(settings)`
before anything is judged. Opening it again with the settings it has, or with
its first ones, does nothing, so a stage can be tried again even after someone
changed them. Any others are refused. They stay as they were, so changing your
factory does not change items already moving through it. To change one on
purpose, call the ledger's `repin` with the new settings, which cannot leave out
a kind of subject the ledger has already judged. Every entry records which
version of the settings it was judged under.

Ledgers call the item; the item never calls a ledger. Calls in both directions
could each wait for the other's lock until they time out.

## Slots

A slot is a contract: a method with fixed inputs and outputs. Anything that has
the method and passes the slot's conformance suite can fill it.

| Slot          | Contract      | Fillers in this folder                   | Other fillers that fit                           |
| ------------- | ------------- | ---------------------------------------- | ------------------------------------------------ |
| **source**    | `source@1`    | GitHub issues, swamp-club Lab            | Linear, Jira, alerts, schedules                  |
| **worker**    | `worker@1`    | coding agent (Claude Code, Codex)        | scripts, HTTP calls, runbooks                    |
| **checker**   | `checker@1`   | command (tests, lint), LLM lens reviewer | scanners, policy checks, community review lenses |
| **decider**   | `decider@1`   | CEL rules, Jev                           | any classifier                                   |
| **messenger** | `messenger@1` | Slack, CLI and dashboard                 | Telegram, email, paging                          |
| **output**    | `output@1`    | GitHub PRs, merges, labels, comments     | GitLab, deploys, ticket updates                  |
| **signer**    | `signer@1`    | swamp-club attestation                   | in-toto, cosign                                  |
| **learner**   | `learner@1`   | rule and threshold tuner                 | your own                                         |

Every filler:

- **fails closed:** if it can't do its job it says so, and never reports success
  by default;
- **says who** on everything it writes;
- **is idempotent:** repeating a call does nothing new;
- **reports cost** where it costs money, so your process can cap it.

Anything else a step needs to do, such as deploying, granting access or paging,
is just a behavior method. It doesn't need a slot.

## Workflows

`@swamp/factory/workflows` ships three workflows you use as they are or copy:

- **verify:** run several checkers on one subject, in parallel or in order, and
  optionally fix and check again inside the stage, for at most three rounds.
  Workflows have no loops, so those rounds are written out; the usual way to try
  again is a transition back in your process, with a `limit`.
- **intake:** turn webhooks and events into items reliably: no duplicates,
  retries with backoff, parked with a reason when it keeps failing.
- **stage:** the template for each step of your process, started when an item
  enters that state.

## Build your own factory

1. **Start from the parts.** Add the ledgers you need and pick a filler for each
   slot: one from this folder, from the registry, or your own.
2. **Write your process** as a lifecycle attached to `@swamp/factory/item`: your
   states, the gates between them (reading the item's notes), limits on loops,
   and a signal trigger that starts each stage.
3. **Set your rules** on each ledger: severities, what blocks, how many
   approvers, who may approve.
4. **Publish it** as your own extension. Someone else can start from your
   factory and change any part of it.

A process looks like this:

```ts
const states = [
  "new",
  "planning",
  "approving",
  "building",
  "needs_attention",
  "done",
];

// The states in which the factory itself does the work, so it can get stuck.
// Waiting for an approval is not one.
export const workingStates = ["planning", "building"];

// The item methods ledgers and people use in any state. Swamp refuses a method
// your lifecycle does not name, and `from: "*"` leaves out the final states.
const housekeeping = Object.fromEntries(
  ["note", "link", "set_field", "advance"].map((
    m,
  ) => [m, { from: states }]),
);

// A note counts only if it is there, about the current subject and finished.
const usable = (note: string) =>
  `self.data["${note}"] != null && self.data["${note}"].attributes.current && ` +
  `"summary" in self.data["${note}"].attributes`;

const findings = 'self.data["note-findings-plan"].attributes.summary';
const approval = 'self.data["note-approval-plan"].attributes.summary';
const planApproved = [
  usable("note-findings-plan"),
  `${findings}.blocking == 0`,
  `${findings}.missingVerifiers == 0`,
  `${findings}.errored == 0`,
  usable("note-approval-plan"),
  `${approval}.approved`,
  `(${approval}.expiresAt == null || now() < timestamp(${approval}.expiresAt))`,
].join(" && ");

export const extension = {
  type: "@swamp/factory/item",
  select: { name: "acme-*" },
  lifecycle: {
    states,
    final: ["done"],
    transitions: {
      ...housekeeping,
      open: { from: ["new"], to: "planning" },
      acme_planned: { from: ["planning"], to: "approving" },
      acme_approve: {
        from: ["approving"],
        to: "building",
        requires: {
          when: "${{ " + planApproved + " }}",
          message:
            "The plan needs clean checks and an approval that has not expired.",
        },
      },
      acme_ship: { from: ["building"], to: "done" },
      // A failed stage passes its own state, so it cannot stall an item that
      // has moved on. The timers pass nothing.
      acme_stalled: {
        from: workingStates,
        to: "needs_attention",
        requires: {
          when: '${{ !("state" in args) || args.state == lifecycle.state }}',
        },
      },
      acme_resume: { from: ["needs_attention"], to: "planning" },
    },
    timers: workingStates.map((state) => ({
      in: state,
      after: "2h",
      run: "acme_stalled",
    })),
  },
};
```

The stage methods (`acme_planned` and so on) are yours: add them to the item in
a second type extension. Each one calls `requireProcess` from
`_shared/lib/lifecycle.ts` first. Swamp gates nothing on an item your `select`
missed, so without it a mistyped name would run every stage unguarded.

```ts
export const extension = {
  type: "@swamp/factory/item",
  methods: [{
    acme_planned: {
      description: "The plan is ready to approve",
      arguments: z.object({}),
      execute: (_args, context) => {
        requireProcess(context);
        return Promise.resolve({ dataHandles: [] });
      },
    },
    acme_stalled: {
      description: "A stage failed or went quiet",
      arguments: z.object({ state: z.string().optional() }),
      execute: (_args, context) => {
        requireProcess(context);
        return Promise.resolve({ dataHandles: [] });
      },
    },
  }],
};
```

The approval ledger this gate reads is not built yet. Helpers that write these
conditions for you are planned.

- **Check more than `blocking == 0`.** Nothing blocks when no checker has
  reported, or when one failed to run, so also require `missingVerifiers` and
  `errored` to be 0.
- **Leave notes to the ledgers.** A workflow should not call the item's `note`
  itself: it cannot set `judgedAt`, since a workflow expression refuses
  `string(now())`, and a gate would read a claim nobody recorded.
- **Limit who can run the parts directly.** Swamp cannot yet tell an item which
  behavior is calling it, so anyone who can run the item can write a note by
  hand and open a gate, and anyone who can run `findings.record` can write under
  any checker's name. Under `swamp serve`, grant people `run` on your workflows
  and not on the item or its ledgers: by default a workflow's own steps are not
  checked again. With `--steps-require-explicit-grant` they are, so whoever runs
  the workflow needs both. Someone using the repository locally has no such
  limit.
- **Ask for proof where it matters.** Where a gate needs to know a check really
  ran, also gate on evidence, and name the behavior `type` that must have run
  it.
- **Compare `judgedAt`, never `createdAt`,** to ask for fresh work. `summary`
  and `repin` write the note again without anything being judged again.
- **An empty list has nothing to judge.** For a kind whose settings require
  nothing, `judgedAt` stays null until something is recorded, so leave the
  freshness condition out of its gate. Run the ledger's `summary` once so that
  there is a note to read.
- **List your working states.** A state that waits is one too when its stage
  first does something that can fail, such as sending the request. If a signal
  only copies the state somewhere, list that state in `nonWorkingStages`. Each
  working state needs a timer and the `<name>_stalled` transition to
  `needs_attention`, so a stage that fails or goes quiet always ends up in front
  of a person.
- **Let people resume.** `needs_attention` is not a final state and has a way
  back to work. Every `limit` lists it in `resetOn`, so a person who steps in
  gets a fresh set of tries.
- **Notes are named `note-<ledger>-<subject kind>`,** so approving a plan cannot
  open the gate that waits for a commit to be approved.
- **A voided or missing note keeps the gate closed.** Test for the note with
  `!= null` and for its summary with `in`, so people see your message; `has()`
  does not work on `self.data["..."]`.
- **Select items by a name prefix,** as `acme-*` does here. A workflow cannot
  yet tag what it creates, so a `select` on tags misses those items. The item
  refuses to work when no process applies to it.
- **Declare the housekeeping methods in every process.** Without them no ledger
  can write to the item.
- **Start stage methods with your factory's name.** Two factories in one
  repository cannot both add a method called `approve`.

`assertProcessConformance` in `_shared/testing/` (`process@1`) checks these. It
matches conditions as text, so write them as above: it can refuse or miss one
written another way.

The reference factories below are complete examples to copy.

## Your rules and your data

Rules, easiest first:

1. **Settings:** plain values. _Critical and high findings block. Approvals need
   two people and expire after a day._
2. **One-line rules:** CEL expressions. _Block if any finding is a security
   finding. The approver can't be the author._
3. **Your own steps and methods:** attach your own lifecycle to a ledger, or add
   methods to it. Your lifecycle must name the ledger's own writing methods in
   every state, as a process does for the item.

A rule that does not parse, or reads something the ledger does not document, is
refused by `swamp behavior validate` and before any method runs. A rule that
fails while it is evaluated takes the safe side: a blocking rule blocks, an
allowing rule refuses. Reading a field that is not there is such a failure, so
guard optional ones:

```
has(finding.data.cvss) && finding.data.cvss >= 7
```

Data, smallest first:

1. **Extra fields:** give a ledger's `data` field your schema.
2. **A shape per kind:** a schema for each kind of evidence, decision or
   outcome.
3. **A new piece of data:** add a resource and methods to a ledger with a type
   extension.
4. **A ledger we don't have:** build your own and follow the `ledger@1`
   contract, and it works with gates like ours do.

The fixed core of a ledger never changes. Tools that don't know your fields
ignore them.

A `data` schema is JSON Schema, with its own `version`, and has `type: object`
at its root. These keywords are supported:

| Type                | Keywords                                                                                                     |
| ------------------- | ------------------------------------------------------------------------------------------------------------ |
| `object`            | `properties`, `required`, `additionalProperties`                                                             |
| `array`             | `items` (needed), `minItems`, `maxItems`, `uniqueItems`                                                      |
| `string`            | `minLength`, `maxLength`, `pattern`, `enum`, `const`, `format` (`date`, `date-time`, `email`, `uri`, `uuid`) |
| `number`, `integer` | `minimum`, `maximum`, `exclusiveMinimum`, `exclusiveMaximum`, `multipleOf`, `enum`, `const`                  |
| `boolean`           | `enum`, `const`                                                                                              |
| `null`              | none                                                                                                         |

`anyOf` and `allOf` take a list of schemas and stand alone. `title`,
`description` and `examples` are allowed anywhere, and `$schema` at the root
when it names draft 2020-12. A `pattern` cannot use `\p{…}` or `\u{…}`. Every
other schema needs a `type`. Anything else is refused by name, misspellings
included, so a limit you wrote is never quietly skipped.

Do not put secrets in `data`. Store a vault reference instead.

## AI in a factory

AI fills slots, chosen per job:

- **Jev** as a decider: fast, cheap, calibrated yes/no and routing.
- **Claude or Codex** as a worker or checker: planning, writing code, reviewing
  from a particular angle.
- **Smaller models** for tidying input or writing the summary a person reads.

Every AI answer is recorded with its model, version and confidence. If it can't
answer, a person decides. Approvals your rules say need a person stay with a
person.

## Learning from results

The finish isn't the end. After an item finishes, outcomes come back: reverted,
reopened, recurred, or a person overrode an AI decision. They're linked to the
findings, decisions and approvals that led there. The **learner** reads them and
proposes improvements (a sharper review lens, a better threshold, a new rule) as
items in a factory of their own, so a person approves every change.

## Reference factories

| Factory                        | Extension                                  | Shows                                                                                                              |
| ------------------------------ | ------------------------------------------ | ------------------------------------------------------------------------------------------------------------------ |
| **Software, lights off**       | `@swamp/factory/reference-software`        | Issue by webhook, plan, adversarial review, approval, build, verify with a fix loop, ship. A person only approves. |
| **Production change approval** | `@swamp/factory/reference-change-approval` | Two distinct approvers, pre-checks bound to the exact change, an attestation for audit. Nothing to do with code.   |

## What's in this folder

```
factory/
  README.md          this file
  _shared/           code every ledger and slot uses, copied into each by a generator
  ledgers/           one extension per ledger
  slots/             one extension per slot filler
  workflows/         verify, intake and the stage template
  reference/         complete example factories
```

## Words we use

| Word        | Means                                                                  |
| ----------- | ---------------------------------------------------------------------- |
| **factory** | Your process plus the ledgers and slot fillers it uses.                |
| **process** | The lifecycle you attach to the item.                                  |
| **item**    | One piece of work moving through a factory.                            |
| **stage**   | A state of your process, with a workflow that does its work.           |
| **ledger**  | Where one kind of result is kept.                                      |
| **slot**    | A job any tool or AI can do.                                           |
| **filler**  | A tool or AI filling a slot.                                           |
| **subject** | Exactly what was judged, down to the version.                          |
| **stale**   | Judged against an older version or round of the subject. Never counts. |
| **round**   | How many times that kind of subject has moved on. Only goes up.        |
| **note**    | The summary a ledger writes onto the item.                             |
| **gate**    | A rule in your process that reads the notes.                           |
| **outcome** | What happened after the work finished.                                 |

## Contributing

- One concept per extension. A new concept is a new extension.
- A new ledger passes `ledger@1`, a factory's process passes `process@1`, and a
  new filler passes its slot's suite. The first two are in `_shared/testing/`
  and will move to `@swamp-club/swamp-testing`, so you can run them on your own
  extensions too.
- Each extension's `manifest.yaml` sets `minSwampVersion` to the oldest swamp
  with the features it uses, such as `requires`, `limit` and signal triggers.
- Never change a ledger's fixed core or a slot's contract in place. A breaking
  change is a new contract version.
- Shared code lives in `_shared/lib/` and is copied into each extension. Don't
  edit the copies: change the source and run `deno task generate` in `_shared/`.
  `deno task generate:check` fails when a copy differs, and runs before every
  pull request.
