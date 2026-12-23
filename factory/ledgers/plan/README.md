# @swamp/factory/plan

How the work will be done, version by version. It is one of the parts for
[building your own factory](https://github.com/swamp-club/swamp-extensions/blob/main/factory/README.md)
on swamp.

A plan is a text and a list of named steps. The ledger makes each new version
the item's current plan, so reviews and approvals of the last one stop counting.

## Start

Each item has its own ledger, named `<item>-plan`:

```sh
swamp extension pull @swamp/factory/plan
swamp behavior create @swamp/factory/plan acme-42-plan
swamp behavior run acme-42-plan open \
  --input 'settings:json={"requiredSteps":["rollback"],"file":"work/acme-42/plan.md"}'
swamp behavior run acme-42-plan write \
  --input body="Add a login page, since people cannot sign in." \
  --input 'steps:json=[
    {"id":"page","text":"Add the page and its test"},
    {"id":"rollback","text":"Turn off the login flag"}]'
```

It needs `@swamp/factory/item` 2026.12.23.5 or later. An older one refuses its
note, and your gate stays shut.

## Methods

| Method    | What it does                                                                                 |
| --------- | -------------------------------------------------------------------------------------------- |
| `open`    | Gives the ledger its settings. Safe to run again with the ones it has.                       |
| `write`   | Saves a plan from its `body` and `steps`, and makes it the item's current one.               |
| `export`  | Writes the current plan to `file` again, as for a new working directory. Changes no version. |
| `summary` | Writes the note again, after something failed.                                               |
| `repin`   | Changes the settings and judges the plan by the new ones.                                    |
| `show`    | Reads every version with its steps, author and document. Saved as `view-main`.               |

To revise a plan, `write` it again. Any change makes a new version and a new
round. **Writing the same plan again keeps its version and its reviews,** so a
stage that is tried again loses nothing. Its author and date stay as well.

## Settings

| Setting         | Means                                                                    | Without it         |
| --------------- | ------------------------------------------------------------------------ | ------------------ |
| `requiredSteps` | The step ids every plan must have. An empty list means none.             | Refused            |
| `approval`      | `person` or `none`: whether a person must approve. Your process does it. | `person`           |
| `file`          | Where in the swamp repository to write the plan.                         | No file is written |

`write` refuses a plan that lacks a required step, or uses an id twice. It
compares ids, never what a step says: whether the rollback is any good is for a
reviewer.

### Where the file goes

Writing a file is an effect on the server, so whoever may run `write` cannot
choose where:

- **A ledger with a `file` must be opened first.** Until then `write` and
  `export` are refused. Let your stage open it, and keep `open` and `repin` for
  the factory's owner.
- **The path stays inside the swamp repository.** It is relative, uses `/`, has
  no `..`, `.swamp` or `.git` in it, and ends in `.md`, so a plan is never code
  or a workflow that swamp loads. Anything else is refused, and so is a linked
  folder that leads to such a place.
- **It never touches a file it did not write.** Only a file with the exact text
  of one of this ledger's plans is replaced or removed. If anything else is at
  the path, also a link or a plan somebody changed, `open`, `write`, `export`
  and `repin` are refused and change nothing. Move that file or choose another
  path. A write that was killed half way can leave a plan the ledger does not
  know: write the same plan again, or move the file.
- **A `repin` that names another file moves the plan there at once** and removes
  the old one. Point your checkers at the new place too. If the old file is no
  longer the ledger's, it stays, and `moved-main` says so in `left`. Its
  `written` is false when nothing was put at the new place, as when the item's
  current plan is not one of this ledger's.
- **Its folder must exist** when a plan is written.
- **After a failed write the file is gone.** It is not there either while a new
  plan is being written. A check then ends as an error, and never reviews
  another plan than the current one. Run `write` again, or `export` to put the
  current plan back.

## Have it reviewed

Checkers read files. Give the ledger a `file` and name the same one in the
checker, such as `files: ["plan.md"]` with the `workingDir` it is in on a
[`checker-lens`](https://github.com/swamp-club/swamp-extensions/blob/main/factory/slots/checker-lens/README.md).
A check that compares the work with the plan needs both in one place, so keep
the item's working directory inside the swamp repository, as `work/acme-42` is.
Then run `verify` with `kind=plan`, as for anything else.

A plan's subject is `plan:<item>@sha256:<hash>#<round>`, with the SHA-256 of the
document in `file`. Nothing stops somebody from changing the file after it was
written, and a checker then reviews something else than the subject names. Its
run record keeps the SHA-256 of each file it read, so you can compare them. Let
only the ledger write there.

## Did the work follow it?

That is a check like any other, on the commit: have a checker compare the two,
and record each deviation as a finding. To justify one, a person marks it
`accepted` with a reason on the
[findings ledger](https://github.com/swamp-club/swamp-extensions/blob/main/factory/ledgers/findings/README.md),
whose `acceptWhen` says who may.

## What a gate reads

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
- **A person approves by running `acme_approve`,** until the approval ledger is
  built. With sign-in on under `swamp serve`, grant it to people only. Then the
  same gate will ask for that ledger's note as well.
- **Another plan written after the approval** shuts `acme_finish`, and
  `acme_replan` takes the item back to have it reviewed. The same plan written
  again shuts nothing.
- **A person who puts an item back to work** sends it to `draft`. If the plan is
  still good it only has to be submitted and approved again, since its reviews
  stand.
- **The limit counts from the last approval,** or from when a person last
  stepped in.
