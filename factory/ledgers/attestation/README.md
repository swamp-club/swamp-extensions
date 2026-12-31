# @swamp/factory/attestation

A record of what let one exact version of an item through: which checks,
evidence and decisions stood behind it, who gave them, and where each came from.
Use it when a process should not ship without that record, or when somebody
without your swamp repository asks for it. It is a ledger, one of the parts for
[building your own factory](https://github.com/swamp-club/swamp-extensions/blob/main/factory/README.md)
on swamp.

It is a record and not a signature. It catches honest mistakes, such as shipping
a version that is not the one that was checked.

## Start

You need the open item `acme-42` and its evidence ledger, with the evidence that
[the evidence ledger's Start](https://github.com/swamp-club/swamp-extensions/blob/main/factory/ledgers/evidence/README.md#start)
records. This ledger is named `<item>-attestation`:

```sh
swamp extension pull @swamp/factory/attestation
swamp behavior create @swamp/factory/attestation acme-42-attestation
swamp behavior run acme-42-attestation open \
  --input 'settings:json={"requires":{"commit":["evidence-commit"]}}'
swamp behavior run acme-42-attestation assemble \
  --input subject=commit:acme-42@4b1d0a#1
swamp behavior run acme-42-attestation show
```

The answer has the document as text, and its `digest`.

## Methods

Arguments in brackets are optional.

| Method     | Arguments              | What it does                                                                          |
| ---------- | ---------------------- | ------------------------------------------------------------------------------------- |
| `open`     | `settings`             | Gives the ledger its settings. Safe to run again with the ones it has.                |
| `assemble` | `subject`, [`process`] | Writes the document. Safe to run again: one that would say the same stays as it is.   |
| `check`    | `subject`              | Reads whether the document still says what the ledgers say. Saved as `view-check`.    |
| `summary`  | `subject`              | Writes the note again, after something failed.                                        |
| `repin`    | `settings`             | Changes the settings. A document stays, and counts while it covers what they ask for. |
| `show`     | none                   | Reads every subject with its document. Saved as `view-main`.                          |

**When something is missing, `assemble` writes no document and does not fail.**
The note then has `complete: false` and says what is missing, and your process's
gate stays closed. An earlier document for the same version no longer counts.

**`process`** says which rules the item followed: a `digest` of them and, if you
like, a `version`. The ledger cannot look this up, so your stage passes it in,
[as below](#ask-for-it-before-an-item-ships). Without it the document has
`"process": null`.

`check` answers with `matches`, and for one that does not, why: `missing`,
`intact` (its text still has its digest) and `changed` (the notes that now say
something else).

## Settings

| Setting    | Means                                                                                                                                  | Without it                                                              |
| ---------- | -------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------- |
| `requires` | The notes on the item that each kind of subject needs, by their names without `note-`: `findings-commit`. An empty list asks for none. | `open` is refused. So is `assemble` for a kind of subject it leaves out |

The notes may be about another kind of subject: a commit can require
`findings-plan`. A note of findings, evidence or decision counts when it is
about the current version and its ledger misses nothing that its settings ask
for.

You can also name another ledger's note, such as `plan-plan` or one of a ledger
of your own. Of such a note only this is looked at: that it is finished, about
the current version, and that a list `missing` in its summary is empty. Anything
else it says, such as that a plan still needs approval, is for your own gate.

## What it writes

### What a gate reads

`note-attestation-<kind>` on the item has this `summary`:

| Field      | Means                                                        |
| ---------- | ------------------------------------------------------------ |
| `complete` | Whether there is a document that covers all `requires` asks. |
| `missing`  | What is missing, and why, as `findings-commit (pending)`.    |
| `digest`   | The document's digest, or null.                              |
| `at`       | When it was made, or null.                                   |
| `subjects` | What it covers, by kind of subject.                          |

A gate asks for `current` and for `complete`. `current` alone is also true while
the note is being written, and after an `assemble` that found something missing.

**The note is void once anything it covers moves on,** also something of another
kind: when a commit's attestation covers a check of the plan and the plan gets a
new version, run `assemble` again.

### The document

It is JSON:

| Field             | Holds                                                                                                                             |
| ----------------- | --------------------------------------------------------------------------------------------------------------------------------- |
| `subject`         | The exact version it is about.                                                                                                    |
| `made`            | When, and who ran it.                                                                                                             |
| `settingsVersion` | Which of this ledger's settings it was made by, and under `requires` what they asked for.                                         |
| `process`         | What the stage said about the process's rules, or null.                                                                           |
| `covers`          | Every current note of findings, evidence and decision, and whatever `requires` names, with its `result` and the `entries` behind. |
| `unread`          | Notes that nothing required and that could not be copied, and why.                                                                |
| `leftOut`         | The names of the item's other notes, such as those of leases.                                                                     |

What it covers has the `settingsVersion` that its ledger judged the `result` by.
Each entry has who it is from, the settings version it was recorded under, and
the behavior, record and version it was read from. Of a note that is not from
findings, evidence or decision it has only when it was judged.

**`counts` says whether an entry is behind the result.** The others are there
because somebody recorded them: a verdict typed in where a run is asked for, or
an answer that was overruled. A finding that somebody accepted is under
`disposed`, with who did it.

It holds no titles, reasons or data, since strangers may have written some of
it. The names in `by` are as they were given.

`digest` is the SHA-256 of the text as it stands. To hand the document on, and
for its reader to check it:

```sh
swamp data get acme-42-attestation view-main --json |
  jq -j '.content.subjects[-1].entries[0].document' > attestation.json
shasum -a 256 attestation.json
```

The reader needs the digest from somewhere else than the file, such as the pull
request. Whoever can change both can change what it says.

## Ask for it before an item ships

This changes the process from the
[factory README](https://github.com/swamp-club/swamp-extensions/blob/main/factory/README.md#build-your-own-factory):
after `building` an item goes to `attesting`, a short stage that writes the
document.

In `extensions/models/acme_process.ts`:

```diff
   "building",
+  "attesting",
   "needs_attention",
```

```diff
-export const workingStates = ["planning", "building"];
+export const workingStates = ["planning", "building", "attesting"];
```

```diff
+const attestation = 'self.data["note-attestation-commit"]';
+const isAttested = [
+  `${attestation} != null`,
+  `${attestation}.attributes.current`,
+  `"summary" in ${attestation}.attributes`,
+  `${attestation}.attributes.summary.complete == true`,
+].join(" && ");
+
 const requires = (message: string, ...all: string[]) => ({
```

```diff
-      acme_ship: { from: ["building"], to: "done" },
+      acme_built: { from: ["building"], to: "attesting" },
+      acme_ship: {
+        from: ["attesting"],
+        to: "done",
+        // The checks and approvals too: the plan may have changed since.
+        ...requires(
+          "It needs a clean, approved plan and a complete attestation.",
+          planIsClean,
+          planIsApproved,
+          isAttested,
+        ),
+      },
+      // Not acme_resume, which would do the work again. An item that stalled
+      // before anybody approved its plan cannot go this way.
+      acme_attest_again: {
+        from: ["needs_attention"],
+        to: "attesting",
+        ...requires("The plan has no approval.", planIsApproved),
+      },
```

**Keep your own conditions.** The document says what the checks found, and does
not refuse blocking findings or a missing approval. It is also of the moment it
was written.

In `extensions/models/acme_stages.ts`:

```diff
-    acme_ship: stage("It is out"),
+    acme_built: stage("The work is done"),
+    acme_ship: stage("It is out"),
+    acme_attest_again: stage("A person looked at it, and the work is done"),
```

In `extensions/models/acme_next.ts`, a method that says which rules are in
force:

```diff
   methods: [{
+    acme_rules: {
+      description: "A hash of the process's rules",
+      kind: "read" as const,
+      arguments: z.object({}),
+      execute: async (_args: unknown, context: NextContext) => {
+        const rules = new TextEncoder().encode(
+          JSON.stringify(process.lifecycle),
+        );
+        const hash = await crypto.subtle.digest("SHA-256", rules);
+        const digest = Array.from(
+          new Uint8Array(hash),
+          (byte) => byte.toString(16).padStart(2, "0"),
+        ).join("");
+        return {
+          dataHandles: [
+            await context.writeResource("view", "view-rules", { digest }),
+          ],
+        };
+      },
+    },
     acme_next: {
```

The workflow `acme-building` now moves the item with `acme_built`. The workflow
`acme-attesting` is
[the lease README's stage](https://github.com/swamp-club/swamp-extensions/blob/main/factory/ledgers/lease/README.md#one-run-per-stage)
with `attesting` in place of `building`. Its step `work` becomes these two, and
its step `move` runs `acme_ship`:

```yaml
- name: rules
  dependsOn:
    - { step: claim, condition: { type: succeeded } }
  guard: >-
    ${{ !model.method('lease-' + inputs.item + '-stage-attesting', 'keep', {'turn': steps.claim.outputs.turn}).mayWork }}
  task:
    type: behavior
    behavior: ${{ inputs.item }}
    methodName: acme_rules
- name: work
  dependsOn:
    - { step: rules, condition: { type: succeeded } }
  guard: >-
    ${{ !model.method('lease-' + inputs.item + '-stage-attesting', 'keep', {'turn': steps.claim.outputs.turn}).mayWork }}
  task:
    type: behavior
    behavior: ${{ inputs.item }}-attestation
    methodName: assemble
    inputs:
      subject: ${{ data.latest(inputs.item, 'subject-commit').attributes.subject }}
      process:
        digest: ${{ steps.rules.outputs.digest }}
```

Create and `open` the item's attestation ledger, and `advance` its commit,
before `acme_built`. In this process only the plan is checked, so its settings
are `{"requires":{"commit":["findings-plan"]}}`.

When something is missing, `acme_ship` is refused and the item goes to
`needs_attention`. Its note says what is missing. Put that right, then run
`acme_attest_again`.

A stage that is killed is started again by `drive` or `heal`, as any other, and
leaves one document.

## Limits

- **It is not a signature.** Whoever may run your ledgers can write something
  false there, and it will be copied. Limit who can run them.
- **It does not say that the work is good,** only what was recorded about it.
- **`process` is what the stage passed in,** at the moment it wrote. It covers
  the lifecycle and not the stages' workflows, and swamp does not keep which
  rules an item followed before that.
- **It says who swamp named.** For an approval that must be a certain person's,
  see what `verified` means in
  [the evidence README](https://github.com/swamp-club/swamp-extensions/blob/main/factory/ledgers/evidence/README.md#proof-that-something-ran).
- **Run it where swamp can look the item and its ledgers up,** in a checkout
  that knows them. In a method that runs with the rights of whoever asked it
  cannot, so nothing is complete there.
- **Upgrade `@swamp/factory/item` and `@swamp/factory/decision` with it,** to
  2026.12.31.1 or later. With an older item or decision ledger nothing is
  complete, and `missing` says `(older version)`. After you upgrade the decision
  ledger, run its `summary` for a version it had already decided.
- **On a remote worker** swamp does not say who started the run, so entries are
  by `unknown`. See
  [what works on one](https://github.com/swamp-club/swamp-extensions/blob/main/factory/README.md#on-a-remote-worker).

## More

- The
  [factory README](https://github.com/swamp-club/swamp-extensions/blob/main/factory/README.md)
  shows how the parts fit together, with a whole process to copy.
- The factory guide in the swamp skill helps your coding agent build a factory
  with you. `swamp repo init` installs it, and `swamp repo upgrade` brings it to
  a repository you have.
