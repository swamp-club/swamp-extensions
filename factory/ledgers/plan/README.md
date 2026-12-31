# @swamp/factory/plan

How the work on an item will be done, version by version. Use it when a plan is
reviewed or approved before the work starts, or the work is checked against it.
It is a ledger, one of the parts for
[building your own factory](https://github.com/swamp-club/swamp-extensions/blob/main/factory/README.md)
on swamp.

A plan is a text and a list of named steps. The ledger makes each new version
the item's current plan, so reviews and approvals of the last one stop counting.

## Start

You need the open item `acme-42` from
[the item's Start](https://github.com/swamp-club/swamp-extensions/blob/main/factory/ledgers/item/README.md#start).
Its ledger is named `<item>-plan`. This one also writes the plan to a file,
whose folder must exist:

```sh
swamp extension pull @swamp/factory/plan
mkdir -p plans
swamp behavior create @swamp/factory/plan acme-42-plan
swamp behavior run acme-42-plan open \
  --input 'settings:json={"requiredSteps":["rollback"],"file":"plans/acme-42.md"}'
swamp behavior run acme-42-plan write \
  --input body="Add a login page, since people cannot sign in." \
  --input 'steps:json=[
    {"id":"page","text":"Add the page and its test"},
    {"id":"rollback","text":"Turn off the login flag"}]'
```

It needs `@swamp/factory/item` 2026.12.23.5 or later. An older one refuses its
note, and your gate stays shut.

## Methods

Arguments in brackets are optional.

| Method    | Arguments               | What it does                                                                                                         |
| --------- | ----------------------- | -------------------------------------------------------------------------------------------------------------------- |
| `open`    | `settings`              | Gives the ledger its settings. Safe to run again with the ones it has.                                               |
| `write`   | `body`, `steps`, [`by`] | Saves a plan and makes it the item's current one. `body` is Markdown; `steps` is a list of `{ id, text }`, in order. |
| `export`  | none                    | Writes the current plan to `file` again, as for a new working directory. Changes no version.                         |
| `summary` | `subject`               | Writes the note again, after something failed.                                                                       |
| `repin`   | `settings`              | Changes the settings, judges the plan by the new ones, and moves its file if they name another.                      |
| `show`    | none                    | Reads every version with its steps, author and document. Saved as `view-main`.                                       |

`by` is who the entry comes from, as the caller says: `kind` (`person`, `agent`
or `rule`), `id`, and optionally `model` and `version`. Without it, swamp says
who ran the method. What a caller says is never marked as verified.

To revise a plan, `write` it again. Any change makes a new version and a new
round. **Writing the same plan again keeps its version and its reviews,** so a
stage that is tried again loses nothing. Its author and date stay as well.

## Settings

| Setting         | Means                                                                    | Without it         |
| --------------- | ------------------------------------------------------------------------ | ------------------ |
| `requiredSteps` | The step ids every plan must have. An empty list means none.             | `open` is refused  |
| `approval`      | `person` or `none`: whether a person must approve. Your process does it. | `person`           |
| `file`          | Where in the swamp repository to write the plan.                         | No file is written |

`write` refuses a plan that lacks a required step, or uses an id twice. It
compares ids, never what a step says: whether the rollback is any good is for a
reviewer.

### Where the file goes

Writing a file is an effect on the server, so whoever may run `write` cannot
choose where:

- **Not on a remote worker.** There is no repository to write it in, so `write`,
  `export` and `repin` are refused there before anything changes. Without a
  `file` they work.
- **A ledger with a `file` must be opened first.** Until then `write` and
  `export` are refused. Let your stage open it, and keep `open` and `repin` for
  the factory's owner.
- **The path stays inside the swamp repository.** It is relative, uses `/`, has
  no `..`, `.swamp` or `.git` in it, and ends in `.md`, so a plan is never code
  or a workflow that swamp loads. Anything else is refused, and so is a linked
  folder that leads to such a place.
- **It never touches a file it did not write.** The file starts with a mark: the
  ledger's name, and a checksum of the plan below it. Only a file with this
  ledger's name and the right checksum, or with the exact text of a plan it
  holds, is replaced or removed. If anything else is at the path, `open`,
  `write` and `export` are refused and change nothing, and so is a `repin` that
  moves the plan there. That goes for a link, another ledger's plan and a plan
  somebody changed, also when they left the mark on. The message says which it
  is. Have a person find out why, then move that file or choose another path.
- **Give each item a file of its own.** When two ledgers name the same one, the
  second `open` is refused, or its first `write` is.
- **A `repin` that names another file moves the plan there at once** and removes
  the old one. Point your checkers at the new place too. If the old file is no
  longer the ledger's, it stays, and `moved-main` says so in `left`. Its
  `written` is false when nothing was put at the new place, as when the item's
  current plan is not one of this ledger's. If a `repin` fails, run it again: it
  writes a file that is missing.
- **Its folder must exist** when a plan is written.
- **After a failed write the file is gone.** It is not there either while a new
  plan is being written. A check then ends as an error, and never reviews
  another plan than the current one. Run `write` again, or `export` to put the
  current plan back.
- **What a killed write left is cleared** by the next `open`, `write`, `export`
  or `repin`. Until then its folder can hold a hidden file such as
  `.acme-42-plan.<id>.tmp`.

A plan written by 2026.12.23.1 has no mark. It stays as it is, with its reviews,
until you write a different one.

## Have it reviewed

Whoever does the work must not be able to change what the work is checked
against. If they can, dropping a step from the plan makes work that skipped it
pass. So:

1. **Keep the plan outside the worker's folder.** Here the item is worked on in
   `work/acme-42`, and its plan is `plans/acme-42.md`. That alone stops nobody
   who can write elsewhere on the machine.
2. **Have the checker take the plan from the ledger, or compare the file.** A
   `checker-lens` with `documents: [plan]` gets the text from the ledger and
   needs no file. For a `checker-command`, name the file in `expectedFiles`. It
   asks the item which plan is current, and compares the file with it before and
   after its work. An edited or missing plan ends the check as an error: there
   is no evidence, and the gate stays shut.

This is a stage's part for the last check, with `inputs.item` as the item:

```yaml
- name: open-conformance
  task:
    type: behavior
    behaviorType: "@swamp/factory/checker-lens"
    behaviorName: ${{ inputs.item }}-conformance
    methodName: open
    globalArgs:
      verifier: conformance
      prompt: Does the commit do every step of the plan? Report each one it does not.
      workingDir: work/${{ inputs.item }}
      documents: [plan]
      model: claude-opus-5-6
      runner:
        settings: { version: "2.1.358", auth: cli, provider: claude }
- name: conform
  dependsOn:
    - { step: open-conformance, condition: { type: succeeded } }
  task:
    type: workflow
    workflowIdOrName: "@swamp/factory/verify"
    inputs:
      item: ${{ inputs.item }}
      kind: commit
      checkers: ["${{ inputs.item }}-conformance"]
```

A
[`checker-lens`](https://github.com/swamp-club/swamp-extensions/blob/main/factory/slots/checker-lens/README.md)
and a
[`checker-command`](https://github.com/swamp-club/swamp-extensions/blob/main/factory/slots/checker-command/README.md)
both have `expectedFiles`, from 2026.12.23.5 and 2026.12.23.4 on, and
`checker-lens` has `documents` from 2026.12.27.1 on. The review of the plan
itself is the same with `kind: plan`.

- **An edited plan needs a person.** `export` does not repair it: it is refused
  when anything but the current plan is there. Somebody changed their own
  standard, and that should be seen. Move the file away once you know why, then
  run `export` and check again.
- **The mark is no signature.** It keeps the ledger from replacing somebody's
  file by accident. Whoever edits a plan can work out a new checksum, and a
  later `write` then replaces that file without a word. The check still ends as
  an error, since it goes by the item and not by the mark.
- **You need no `export` before each check.** Run it when the file is missing,
  as in a new copy of the repository. A checker of your own that does not
  compare the file does need it right before every check, after the worker has
  stopped, and even then the plan can change while it works.

A plan's subject is `plan:<item>@sha256:<hash>#<round>`, with the SHA-256 of the
whole file, mark and all.

### The two ledgers it needs

The checks record on the item's
[findings](https://github.com/swamp-club/swamp-extensions/blob/main/factory/ledgers/findings/README.md)
and
[evidence](https://github.com/swamp-club/swamp-extensions/blob/main/factory/ledgers/evidence/README.md)
ledgers. Open both before the first check, and name `plan` and `commit` in each,
since they refuse answers about a kind they leave out:

```yaml
# acme-42-findings
requiredVerifiers:
  plan:
    - { name: review, type: "@swamp/factory/checker-lens", checker: review }
  commit:
    - {
        name: conformance,
        type: "@swamp/factory/checker-lens",
        checker: conformance,
      }
acceptWhen: actor.kind == "person"
# acme-42-evidence
requiredEvidence: { plan: [], commit: [] }
```

## Did the work follow it?

That is a check like any other, on the commit: have a checker compare the two,
as above, and record each deviation as a finding. To justify one, a person marks
it `accepted` with a reason on the findings ledger, whose `acceptWhen` says who
may.

## What it writes

Each version is kept with its steps, author and document; `show` lists them. If
your settings name a `file`, the current one is there as well.

### What a gate reads

`note-plan-plan` on the item has this `summary`:

| Field           | Means                                                                                     |
| --------------- | ----------------------------------------------------------------------------------------- |
| `version`       | 1 for the first plan, and one more for each new one. For people: gates go by the subject. |
| `steps`         | How many steps it has.                                                                    |
| `missing`       | Required steps it lacks. Empty after a `write`; a `repin` that requires more can fill it. |
| `needsApproval` | Whether a person must approve it.                                                         |

A gate checks `current` and `size(...summary.missing) == 0`. The note's
`judgedAt` is when this version was first written.

## A process to copy

The ledger has no states of its own. Drafting, review and sending back are steps
of your item, in its process. This one has a plan written, reviewed and
approved, then the work done and compared with the plan. Put both files in your
repository's `extensions/models/`; every item named `acme-...` follows it.

```ts
// extensions/models/acme_process.ts
const states = [
  "new",
  "draft",
  "in_review",
  "approved",
  "needs_attention",
  "rejected",
  "done",
];

// The states where the factory itself does something that can get stuck.
export const workingStates = ["draft", "in_review", "approved"];

// The item methods ledgers and people use in any state.
const housekeeping = Object.fromEntries(
  ["note", "link", "set_field", "advance"].map((
    m,
  ) => [m, { from: states }]),
);

const note = (ledger: string, kind: string) =>
  `self.data["note-${ledger}-${kind}"]`;

// The note is there, about the current version and finished.
const finished = (n: string) =>
  `${n} != null && ${n}.attributes.current && "summary" in ${n}.attributes`;

// Everything required has reported, and nothing blocks. A finding a person
// accepted does not block.
const clean = (kind: string) => {
  const n = note("findings", kind);
  const s = `${n}.attributes.summary`;
  return `${finished(n)} && ${s}.blocking == 0 && ` +
    `${s}.missingVerifiers == 0 && ${s}.errored == 0`;
};

const plan = note("plan", "plan");
const complete = `${finished(plan)} && ` +
  `size(${plan}.attributes.summary.missing) == 0`;

// The plan is the one that was approved: nobody wrote another since.
const unchanged = `${plan}.attributes.judgedAt != null && ` +
  `(lifecycle.since == null || ${plan}.attributes.judgedAt < lifecycle.since)`;

// The commit's round started after this plan was written, so whatever compared
// the work with a plan read this one. When a check finished does not say that:
// it may have started before the plan changed.
const commit = 'self.data["subject-commit"]';
const compared = `${commit} != null && "at" in ${commit}.attributes && ` +
  `${plan}.attributes.judgedAt != null && ` +
  `${commit}.attributes.at > ${plan}.attributes.judgedAt`;

const needs = (message: string, ...conditions: string[]) => ({
  when: "${{ " + conditions.join(" && ") + " }}",
  message,
});

export const extension = {
  type: "@swamp/factory/item",
  select: { name: "acme-*" },
  lifecycle: {
    states,
    final: ["rejected", "done"],
    transitions: {
      ...housekeeping,
      open: { from: ["new"], to: "draft" },
      acme_submit: {
        from: ["draft"],
        to: "in_review",
        requires: needs("The plan is not written, or lacks a step.", complete),
      },
      // The third time it is sent back, it is rejected instead.
      acme_send_back: {
        from: ["in_review"],
        to: "draft",
        limit: {
          times: 2,
          then: "rejected",
          resetOn: ["approved", "needs_attention"],
        },
      },
      // For a person. Grant it to people only.
      acme_approve: {
        from: ["in_review"],
        to: "approved",
        requires: needs(
          "The plan needs clean reviews.",
          complete,
          clean("plan"),
        ),
      },
      // For a stage, when the plan's settings ask for no person.
      acme_approve_unattended: {
        from: ["in_review"],
        to: "approved",
        requires: needs(
          "The plan needs clean reviews, or a person to approve it.",
          complete,
          clean("plan"),
          `${plan}.attributes.summary.needsApproval == false`,
        ),
      },
      // The plan has to change after all.
      acme_replan: { from: ["approved"], to: "draft" },
      acme_finish: {
        from: ["approved"],
        to: "done",
        requires: needs(
          "The work needs clean checks against the plan that was approved.",
          complete,
          unchanged,
          clean("plan"),
          clean("commit"),
          compared,
        ),
      },
      // A failed stage passes its own state, so it cannot stall an item that
      // has moved on. The timers pass nothing.
      acme_stalled: {
        from: workingStates,
        to: "needs_attention",
        requires: {
          when: '${{ !("state" in args) || args.state == lifecycle.state }}',
        },
      },
      acme_resume: { from: ["needs_attention"], to: "draft" },
    },
    timers: workingStates.map((state) => ({
      in: state,
      after: "2d",
      run: "acme_stalled",
    })),
  },
};
```

```ts
// extensions/models/acme_stages.ts
import { z } from "npm:zod@4.6.7";

interface StageContext {
  definition: { name: string };
  lifecycle?: { state: string };
}

const stage = (description: string) => ({
  description,
  arguments: z.object({ state: z.string().optional() }),
  execute: (_args: unknown, context: StageContext) => {
    if (!context.lifecycle) {
      throw new Error(`No process applies to "${context.definition.name}"`);
    }
    return Promise.resolve({ dataHandles: [] });
  },
});

export const extension = {
  type: "@swamp/factory/item",
  methods: [{
    acme_submit: stage("The plan is ready for review"),
    acme_send_back: stage("The plan has to change"),
    acme_approve: stage("A person approves the plan"),
    acme_approve_unattended: stage("The plan needs no person"),
    acme_replan: stage("The approved plan has to change"),
    acme_finish: stage("The work followed the plan"),
    acme_stalled: stage("A stage failed or went quiet"),
    acme_resume: stage("A person looked at it"),
  }],
};
```

- **Name the conformance checker in `requiredVerifiers`** for `commit`, on the
  findings ledger. Then `acme_finish` waits for it, and for every deviation it
  found to be fixed or accepted.
- **After a new plan the commit is checked again,** also when it is the same
  one. A new plan voids what was said of the last plan, not of the work, so run
  `advance` with `kind=commit`, its digest and `newRound=true`, and then
  `verify`. Until then `acme_finish` is refused.
- **A person approves by running `acme_approve`.** With sign-in on under
  `swamp serve`, grant it to people only. To count different people and keep a
  rejection, have the gate read the note of the
  [approval ledger](https://github.com/swamp-club/swamp-extensions/blob/main/factory/ledgers/approval/README.md)
  as well.
- **Another plan written after the approval** shuts `acme_finish`, and
  `acme_replan` takes the item back to have it reviewed. The same plan written
  again shuts nothing.
- **A person who puts an item back to work** sends it to `draft`. If the plan is
  still good it only has to be submitted and approved again, since its reviews
  stand.
- **The limit counts from the last approval,** or from when a person last
  stepped in.

## Limits

- **It judges ids, not content.** Whether a step is any good is for a reviewer.
- **It approves nothing.** `approval` only tells your process whether a person
  must; the process above does it.
- **On a remote worker** a plan with a `file` cannot be written: see
  [Where the file goes](#where-the-file-goes). Swamp does not say there who
  started the run, so entries are by `unknown`.

## More

- The
  [factory README](https://github.com/swamp-club/swamp-extensions/blob/main/factory/README.md)
  shows how the parts fit together, with a whole process to copy.
- The factory guide in the swamp skill helps your coding agent build a factory
  with you. `swamp repo init` installs it, and `swamp repo upgrade` brings it to
  a repository you have.
