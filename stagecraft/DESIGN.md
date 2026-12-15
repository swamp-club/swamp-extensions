# stagecraft design decisions

Decisions about the factory definition format, with the reasoning behind them.
Each names the code that carries it out.

## Working on stagecraft

This section is for people changing stagecraft itself. Using it is in the
[README](README.md) and [REFERENCE.md](REFERENCE.md).

### Publishing

CI publishes any directory whose `manifest.yaml` changes on main, so merging a
change to `manifest.yaml` is a release. `extensions/models/manifest_test.ts`
checks the manifest lists every model and report entry point but the swamp-club
Lab's, the skill and each additional file. swamp bundles each entry point with
everything it imports, so `_lib/` and the embedded studio page need no entry,
and the Lab adapter, which no shipped module imports (rule 7 of
`boundary_test.ts`), stays out of the package.

Shipped code names its packages by `npm:` or `jsr:` specifier (rule 6 of
`boundary_test.ts`), since the registry's quality scorer refuses an import-map
name. `scripts/audit_deps.ts` scans this directory's lockfile. Every generated
studio module stays under a budget below the registry's file limit
(`studio_assets_test.ts`).

### Layout

```
extensions/models/
  engine/
    factory.ts          the factory model type
    work_item.ts          the work-item model type
    studio.ts             the studio model type: a local, read-only page
  tracker/
    builtin.ts            the built-in tracker model type
    linear.ts             the Linear tracker adapter model type
    swamp_club.ts         the swamp-club Lab tracker adapter model type
                          (swamp-club team only; not shipped)
    publisher.ts          the publisher, in front of a tracker written as a
                          separate extension
  boundary_test.ts        the seam: engine and tracker code keep apart
  manifest_test.ts        the manifest lists every shipped entry point
  _lib/
    engine/
      definition_schema.ts   the definition meta-schema
      payload_schema.ts     JSON Schema 2020-12 payload schemas and contracts
      template.ts           {{name}} placeholders in prompts and call targets
      includes.ts           { file } includes: found, put in place, checked
      include_files.ts      reading included files from the repository
      repo_paths.ts         the rules for a file a definition names
      snapshot.ts           the factory's snapshot of its included files
      factory_includes.ts   where a method reads included files: the
                            repository, or the snapshot on a worker
      swamp_names.ts        swamp's model and workflow name rules, mirrored
      canonical.ts          JSON safety (CEL integers) and content digests
      journal.ts            journal events and actors
      run_record.ts         the per-work-item run record
      run_ops.ts            pure operations: start, record, dispatch, approve,
                            advance, reset, retarget
      run_store.ts          storage and the commit protocol
      awaiting.ts           which exits only a person can open, journaled
      metrics.ts            per-work-item metrics from the run and journal
      summary.ts            the summary: timeline and metrics as markdown
      cel_context.ts        the CEL vocabulary for let values, cel gates and when
      cel_refs.ts           the products a CEL expression reads or tests for
      dispatch.ts           dispatch packets: let values, inputs, rendered
                            prompts and targets, products, subagent prompts
      gates.ts              gate evaluation and transition readiness
      graph.ts              graph analysis of a definition
      scenario.ts           saved scenarios: the file format and the runner
      design_view.ts        the view of a definition the studio draws
      work_item_ops.ts      the methods of the factory and work-item types
      studio_server.ts      the studio's routes and their checks
      studio_watch.ts       the studio's file watch, for live reload
      studio_serve.ts       the studio's serve method
      studio_remote.ts      the studio's reads of a remote swamp serve
      studio_theme.ts       a repo's studio theme: its parser, the stylesheet
                            the studio writes from it, and contrast checks
      studio_theme_tokens.ts  the tokens a theme may set, by kind
      studio_theme_watch.ts the theme serve holds, read again on a change
      work_item_reads.ts    reads of a factory's work items through the data
                            query: the Board's cards, and the waiting
                            method's list made from them
      studio_work_items.ts  the poll that tells the studio page when work
                            items change
      studio_work_item.ts   the work-item page's route: one work item
      studio_ticket.ts      the Ticket tab's route: the item's ticket
      studio_cards.ts       the shapes the page gets about work items
      studio_item_types.ts  the shape the work-item page gets
      status_view.ts        status as data, shared by status and the studio
      studio_assets.ts      the studio page, generated by build:studio, with
      studio_asset_app.ts   its script (split with studio_asset_app_2.ts) and
      studio_asset_fonts.ts its fonts, each in modules of their own
      tracker_binding.ts    the tracker a factory is bound to: kinds, types,
                            and the publish cursor status reads
      tracker.ts            the engine as tracker code sees it (the seam)
      tracker_testing.ts    the same, plus what tracker tests drive
      test_support.ts       shared test fixtures
      studio_work_items_testing.ts  a work item from a played scenario, and
                            a data query over it, for the studio's tests
      fake_swamp.ts         a fake swamp method context for tests
    tracker/
      core/
        adapter.ts            the tracker adapter contract
        tracker_methods.ts    the methods every tracker model has, and its ledger
        operations.ts         the tracker operations as data: requests, results,
                              failures and what a tracker says of itself
        publish_rounds.ts     publish and mark_duplicate in planned rounds
        round_method.ts       one round of a run, as the shipped workflows call it
        tracker_model.ts      what every tracker model stagecraft ships has
        contract_checks.ts    the tracker contract's checks, shipped
        conformance_round.ts  those checks, replayed through a tracker's operate
        tracker_conformance.ts  the contract, checked the same way per adapter
        claim.ts              start from a ticket: the ticket index and claim
        stored_login.ts       swamp's stored login (auth.json), read for the
                              built-in tracker's assignee and the Lab's key
        ticket_view.ts        what a ticket shows, from the journal
        test_support.ts       the publish tests' work item
      backends/
        builtin.ts            the built-in tracker: tickets in swamp data
        linear.ts             the Linear GraphQL client
        linear_fake.ts        a local fake of Linear's API, for tests
        swamp_club.ts         the swamp-club Lab REST client (swamp-club
                              team only; not shipped)
        swamp_club_fake.ts    a local fake of the Lab API, for tests (swamp-club
                              team only)
extensions/reports/
  work_item_summary_report.ts  the summary report, run after `summary`
extensions/workflows/     the tracker workflows, written by
                          scripts/build_workflows.ts (deno task build:workflows)
examples/
  notes-tracker/          a tracker written as a separate extension, which the
                          real-engine suite runs; never published
integration/              the real-engine suite, through the swamp CLI
  harness.ts              a throwaway swamp repo per test
  engine/                 the factory and work item
  tracker/                the adapters against local fakes
  extension/              the whole extension: model registration and the skill
    skill_commands.ts     the skill's commands, pulled out to check and run
.claude/skills/stagecraft/
  SKILL.md                the skill: how an agent authors a factory and drives a work item
  references/             a first factory (getting-started.md), authoring
                          (authoring.md), driving in full, and saved
                          scenarios (scenarios.md)
    examples/             the examples to start from (each a definition block
                          and its saved scenarios), and a worked example (a .md)
studio/                   the studio page's source
  src/                    the page (Preact): index.html, studio.css, app.tsx,
                          its views (graph, inspector, findings, source,
                          simulate_view, board_view, work_item_view), the
                          edge cues they share (cues.tsx), and the pure parts
                          they use, with their tests: model.ts (the engine on
                          the model file's text), simulate.ts (scenarios,
                          walks and Copy as scenario on the engine's runner),
                          board.ts (the Board's columns, rails, filters and
                          what is out of view),
                          work_item.ts (one work item: overlay, waits,
                          timeline, and the run as a scenario),
                          route.ts (each view's address), layout.ts (across
                          or down, and which reads in a pane),
                          selection.ts, reference.ts, changes.ts, nav.ts
  fonts/                  the bundled fonts, with their licences
  build.ts                bundles the page into the studio_asset modules
testdata/
  factories/             software-factory's examples, ported
docs/
  studio.png             the README's studio screenshot
README.md                using stagecraft: the registry page
TRACKERS.md              writing a tracker as a separate extension: the guide
REFERENCE.md             every method, format and adapter in detail
DESIGN.md                why it works this way, and this section
```

### Developing

```bash
cd stagecraft
deno task check
deno task lint
deno task fmt
deno task test
deno task test:integration
deno install --frozen
```

These are the same checks that `verification/checks.yaml` runs before a PR.

After changing anything under `studio/`, an engine module the page bundles (the
list is `ENGINE_INPUTS` in `studio/build.ts`), `deno.json` or `deno.lock`, run
`deno task build:studio` and commit the regenerated
`extensions/models/_lib/engine/studio_asset*.ts`; `deno task test` fails until
you do.

`deno task test` runs the unit tests against fakes, and the studio page's tests
on the skill's example definitions. It needs read access, network access to
127.0.0.1 only, where the tracker tests serve fakes of the trackers' APIs, and
the environment variables `LOG_TOKENS` and `LOG_STREAM` only, which the `yaml`
package the page uses reads. `deno task test:integration` runs stagecraft
through the installed `swamp` CLI, each test in a throwaway swamp repo. It fails
if `swamp` is not on `PATH`. It uses your swamp config and login and deno's npm
cache, and needs no network once that cache is warm. See "Tests on the real
engine" below.

The stagecraft skill, in `.claude/skills/stagecraft/`, is tracked here and ships
with the extension. `integration/extension/skill_test.ts` keeps it honest: every
command the skill shows must name a real method with inputs it accepts, the
worked example (`references/examples/build-swamp-extension.md`) runs, as
written, from start to done on the real engine, and so do authoring's commands,
from no factory to a started work item. Authoring's table of graph findings must
name every finding `validate` can report. The README's commands are checked the
same way, and its relative links must resolve.

### The README's studio screenshot

`docs/studio.png` is the studio's Design mode on the `starter` example, with
`plan-review` selected. To redo it after the page changes: in a scratch swamp
repo, source-add this directory, write `starter` into a factory bound to a
built-in tracker, run the studio's `serve`, and capture the page in headless
Chromium over the DevTools protocol at 1280 by 800, after clicking the stage.

## Runtime values: `let`, `{{name}}` placeholders and `passAsInputs`

**Decision.** Values that come from run data are declared once, as named bare
CEL expressions under a stage's `work.let`. Text fields refer to them by name
with `{{name}}` placeholders, which are filled when the stage is dispatched: the
prompts (`systemPrompt`, `command`) and a call's target (`workflow.name`,
`behavior.behaviorIdOrName`). A `workflow` or `behavior` call sends the let values its
`passAsInputs` lists as inputs, and no others. A call stage's rendered
`systemPrompt` is never one of them: it stays in the packet, for the driver.
Carried out in `extensions/models/_lib/engine/template.ts` and `dispatch.ts`,
and checked in `definition_schema.ts`.

```yaml
work:
  mode: behavior
  systemPrompt: | # for the driver; the behavior gets only its inputs
    Run the planner for {{workItem}}, then check its plan answers the
    review at {{changeUrl}} before recording it.
  behavior:
    behaviorIdOrName: "agent-{{agent}}" # each work item has its own agent
    methodName: generate
    inputs: { depth: 2 } # literal inputs
    passAsInputs: [workItem, feedback] # let values sent, types kept
  let:
    agent: item.key
    workItem: item.key
    changeUrl: evidence["change-request"].payload.url
    feedback: '"plan" in validations.artifacts ? validations.artifacts["plan"] : null'
```

Until schemaVersion 2 (#3190) the named values were `work.bindings`, and a call
sent every one of them as an input. A definition at schemaVersion 1 is upgraded
on read (see "Format changes upgrade, they never break"): its `bindings` become
`let`, and its call's `passAsInputs` names every one, so it sends what it always
sent. Its call's target, plain text in v1, is escaped (`escapeTemplate`,
`template.ts`), so a `{{x}}` in it stays literal text and is called as written.

### Why software-factory's `${{ }}` could not be kept

software-factory interpolated `${{ expr }}` anywhere in a definition, at
`status` time. That syntax belongs to swamp: software-factory's definition lived
in a model's `globalArguments`, and swamp evaluates every `${{ }}` there when
the definition is saved, before any run data exists (`expression_parser.ts` in
swamp matches `\$\{\{\s*(.+?)\s*\}\}`). stagecraft's factory definition started
out there too; it now lives in its own file (see "Where a factory definition
lives"), which swamp does not evaluate, but the syntax is still swamp's.
software-factory worked around this by keeping the platform-facing schema loose
and re-parsing the raw definition itself. The result:

- A definition could not be fully validated when it was saved (#1236).
- The same syntax meant two different things, and which one depended on where it
  appeared.

Runtime templating therefore needs a syntax of its own that swamp leaves alone.

### Why `{{name}}`

swamp only matches `${{`, so a plain `{{` passes through untouched. `{{name}}`
is familiar and short. Another delimiter, such as `<%= %>`, would be just as
powerful. The choice only matters for clashes with prompt text, and the rules
below handle the common clashes.

### Why names, not expressions

A placeholder holds a let name, never CEL. Every expression lives in one place,
`work.let`, where:

- it is syntax-checked when the factory definition is checked;
- its resolved value is recorded on the dispatch, typed, so a stage can later be
  replayed and evaluated against a changed prompt;
- it can also be sent as a call's input and be handed to an agent as data, not
  only pasted into text.

The cost is one extra line per value: you cannot write an expression inline in a
prompt.

### Why a call names what it sends (`passAsInputs`)

swamp refuses a method input the method does not declare
(`Unknown method input(s): ...`), for built-in and extension types alike, and a
workflow with a closed inputs schema refuses one too. When every named value was
also an input, a value needed only for a target or a prompt could not exist in a
behavior stage without breaking the call. So a let value is only a value, and a
call lists the ones it sends. Each is sent under its own name with its type kept
(an object stays an object, a null stays null): no template is involved, so
there is no rule about when a value keeps its type and no YAML quoting trap.
Literal `inputs` are unchanged, and a name may not be both a literal input and
passed. `inputsSchema` checks the merged inputs, as before.

The interactive and dispatch modes have no call: every let value is handed to
the agent as data, as before.

### The rules

| Text                                                                    | Meaning                                                                                                                                                                                                                                                             |
| ----------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `{{name}}` or `{{ name }}`                                              | Placeholder. `name` must be a declared let value, or the factory definition is rejected when checked, with the error's path.                                                                                                                                        |
| `{{` around anything else (`{{ .Values.x }}`, `{{#each}}`, `{{ a.b }}`) | Literal text, so most Helm, Handlebars and Go template snippets pass through unescaped.                                                                                                                                                                             |
| `{{` directly after `{` (`{{{body}}}`)                                  | Literal text, so Handlebars triple-stash passes through.                                                                                                                                                                                                            |
| `\{{`                                                                   | A literal `{{`, for text that would otherwise be a placeholder.                                                                                                                                                                                                     |
| `${{`                                                                   | Rejected anywhere in a factory definition. It is swamp's syntax, with no escape; swamp no longer evaluates the definition's file, but the rejection is kept until go-live (see "Where a factory definition lives"), so a prompt cannot yet contain a literal `${{`. |

Bare-word template tags such as Go's `{{end}}` or Handlebars' `{{else}}` look
exactly like placeholders. They are rejected when the factory definition is
checked, as undeclared let values, and are written `\{{end}}`. The failure is
loud and the error names the escape. There is no way to write a literal `\`
directly before a live placeholder.

Let names are identifiers (letters, digits and `_`, not starting with a digit),
so every let value can be used as a placeholder.

In a prompt, strings are inserted as they are, numbers and booleans as text, and
objects and arrays as indented JSON. A placeholder whose value is null or
missing **fails the dispatch** rather than rendering blank. This fixes a
software-factory failure mode: an expression that failed to evaluate was left in
the prompt as literal `${{ … }}`, and a null value became an empty string, so a
broken value produced a prompt that looked fine and was quietly wrong.

### A call's target

`workflow.name` and `behavior.behaviorIdOrName` may hold placeholders, so a
definition can call a model per work item (`agent-{{workItem}}`), which
software-factory allowed with `${{ }}` and #3141 needed. A target is filled more
strictly than a prompt, because it chooses what runs:

- Every placeholder's value must be a **non-empty string**. A null, a missing
  value, a number, an object or an empty string fails the dispatch, rather than
  calling a target made from a stringified or blank value.
- The filled target must be a name **swamp would create**: swamp's own rule for
  a behavior name (for `behaviorIdOrName`) or a workflow name (for `workflow.name`),
  mirrored in `_lib/engine/swamp_names.ts` because swamp does not export it (see
  that file for the swamp source and commit it copies). So a value from run data
  with a space, a newline, uppercase, a leading `-` or leftover braces never
  reaches a swamp command line; the problem names the target, the value and
  swamp's rule. A model id is a lowercase UUID, which the rule accepts.
- A **literal** target (no placeholders) is not checked at dispatch. It may name
  a model or workflow created before swamp's naming rule, which swamp still
  reads, and a schema error would also refuse the pinned copies of every work
  item in progress. The factory's `validate` warns about one instead
  (`target-name`, `graph.ts`). The rule is about values from run data; a name
  written by hand is the author's.
- The filled target is in the packet (`workflow`, `behavior`) and **recorded on
  the dispatch**, so what was called is in the run record. The studio's design
  view shows the template, never a filled name.

A refused dispatch records nothing, so it does not count toward the stage's
dispatch cap.

### Alternative considered: no templating at all

The first draft of this format had no substitution. Bound values were handed to
the agent beside the prompt, and the prompt could only mention them by name in
prose. That gives up control over where a value appears in the text, and it
leaves the agent to connect the two. A marked syntax does everything that draft
did and more, so it was dropped.

### Safety

Substitution puts run data (often LLM-written artifacts, or outside text such as
PR titles) into the prompt, where it can carry prompt injection. Placeholders do
not change that risk compared with software-factory. What they add is that every
substituted value is declared and recorded, so what went into a prompt can be
audited afterwards.

## The runtime: one run record per work item

**Decision.** Each work item is one model instance. Inside it, everything about
the work item lives in a single record under the fixed name `run`: current
stage, entries per stage, the index of recorded products, dispatches, approvals
and the journal. Product payloads live in their own records (`artifact-<name>`,
`evidence-<name>`, where `<name>` is declared by the factory definition), and
the run record indexes each one's version and digest. Code:
`_lib/engine/run_record.ts`, `_lib/engine/run_ops.ts`,
`_lib/engine/run_store.ts`.

### Why

- **Identity by instance, not by name.** software-factory served many work items
  from one instance and put the work item into record names. Reading by name
  prefix let one work item read another's records (#2526), and several other
  defects came from the same habit (#1487, #2342). Here no record name carries
  the work item's identity, so the whole family cannot occur.
- **One commit per change.** Every operation writes any payload first and
  commits by writing the run record last. A crash in between leaves a payload
  version that nothing references, which is ignored, never a half-applied change
  (#1566). This needs no `rollbackOnFailure`, which swamp offers only per method
  and refuses under remote placement (`method_execution_service.ts:882-888` in
  swamp).
- **Stale writes are refused.** The per-instance lock serialises method runs
  that write. Every write the caller makes on the strength of what it last read
  also takes the caller's expected stage, cycle and era, and refuses a mismatch,
  so a writer acting on an out-of-date view fails instead of applying (#1998,
  #2343): recording a product, dispatching, approvals, overrides, `advance`,
  `reset`, `retarget` and `rebind`. Only recording usage does not, because usage arrives
  after the run has moved on. The lock does not cover the first run that
  auto-creates an instance (`model_method_run.ts:431` in swamp), so two
  concurrent first starts can still race; that is accepted for solo use until
  swamp fixes it.
- **Rejections are returned, not thrown.** A product that fails its schema is
  kept on the run as retry feedback and returned to the caller. Throwing would
  let a rollback delete the feedback a retry needs.
- **Swamp never upgrades stored data**, only `globalArguments`. The run record
  carries its own `schemaVersion`, and a record this runtime cannot read is an
  error, never a fresh start. A stored factory definition is upgraded as it is
  read; see "Format changes upgrade, they never break".

### Approvals, usage and actors

- An approval records one decision (approve or decline) and a snapshot of every
  product in the era: version and SHA-256 digest over canonical JSON. What a
  person approves is usually declared on an earlier stage (plan-approval is
  decided on plan-review, about the plan).
- When the exits that only a person can open change, the commit adds an
  `awaiting` event listing them. It is derived from the gates, not something
  anyone did, so its actor is the write that caused the change. A dispatch
  refused at the dispatch cap adds one too, marked as waiting on a dispatch
  override; its actor is the caller who dispatched. See "Summary and metrics".
- Token usage is attached to a dispatch by id, after the work, because it is
  only known then: on the dispatch's product write, or by `record_usage` for a
  dispatch that records no product. A dispatch stage's dispatch keeps one
  record per subagent and adds them up; it is partial until every subagent has
  reported. It is marked attested until a driver measures it. See "2026-11-20:
  a product write carries its dispatch's usage" in the decision log.
- Every event records its actor: the platform's caller
  (`tagOverrides.initiatedBy`), or none where swamp gives none (webhook runs,
  remote workers, nested `runModel` calls). A caller may assert who it acts for;
  that is kept beside the principal, never in place of it, trimmed and
  lowercased so one person is one name.

### Retention (for the model type)

Old versions of `run` are safe to collect: the latest holds the whole journal.
Product records are not: approvals and the run index reference specific
versions, and with a numeric `garbageCollection` swamp prunes old versions on
write. Product records need duration-based retention. Building the CEL context
reads each referenced version and checks it against the recorded digest, so a
pruned version, or one changed outside the runtime, is an error rather than
wrong data.

### Lost references (swamp-club #5548)

Before swamp-club #5519's fix, a v2 datastore could let another clone reuse a
run record version number, so a committed run record version could be replaced
by one that never saw a product write. The payload stays, its reference and the
write's journal event are gone, and gates say the product has not been
recorded. The datastore is consistent, so `datastore sync` cannot help; the
divergence is the runtime's. Code: `_lib/engine/product_check.ts`.

- **Found by reading, repaired by a write.** The factory's `check_products`
  reads every active work item's latest payload versions through swamp's data
  query and compares them with what the run references: its index, the journal
  (`recorded` and `repaired`, every era) and approvals. Not other run record
  versions: those are collected at 20, the journal is kept whole. The work
  item's `repair_products` is a dry run by default; `apply=true` commits one
  run record version re-referencing what fits, with a `repaired` event each.
- **Placed by time, refused when it does not fit.** Nothing records which
  stage a lost payload belonged to, so swamp's `createdAt` for it is placed in
  the current era's stage entries from the journal. It is repaired only if
  that stage declares the product and the payload passes its schema; anything
  else is refused with its reason, never guessed. The reference takes the
  stored payload's own digest, since the recorded one was lost with the event.
- **Maintenance, not a decision.** A repair can make a gate pass, but it does
  not advance, close a dispatch or touch approvals; those stay a driver's or a
  person's acts. Indexed versions that cannot be read, or whose digest differs,
  are reported and left alone.

## Format changes upgrade, they never break

**Decision** (swamp-club #3194). A change to the factory definition format
upgrades what is stored and what people wrote; it never strands a work item in
progress or makes anyone edit a definition by hand.

**The rule.** Every format change:

1. bumps `DEFINITION_SCHEMA_VERSION` (`definition_schema.ts`);
2. appends one step to `DEFINITION_UPGRADES` (`definition_upgrade.ts`): a pure
   JSON-to-JSON function from the previous version to the new one that keeps the
   definition's meaning exactly. It runs on the raw definition, so it moves
   template text (`${{ }}`, `{{name}}`) without evaluating it. A step that
   renames anything a saved scenario names upgrades the factory's scenarios too
   (`upgradeScenarios`);
3. adds an entry to the factory type's `upgrades` for its release, calling
   `upgradeFactoryArguments` like every other entry;
4. adds fixtures at the new version to `testdata/definition-versions/`, and
   updates every fixture's `<name>.expected.json` to the new current form.
   `definition_versions_test.ts` reads every fixture of every version, upgrades
   it, checks the expected form and runs its saved scenarios, and fails when a
   version has no fixture.

**One read path.** `readDefinition` reads `schemaVersion`, applies the steps in
memory and parses with the current schema, so the rest of the engine sees only
the current form. Everything that reads a stored definition goes through it: a
work item's pinned copy (`checkPinned`, which the work-item methods, the
trackers, the studio server and the summary report all use), the factory's own
definition (`loadFactory`), and the studio's view of a factory file. A version
newer than the runtime is refused with "needs a newer @swamp/stagecraft", and
the schema's `schemaVersion` literal says the same when it is reached without
the upgrade.

**Pinned copies are never rewritten.** A work item claimed on v1 keeps its v1
copy and the digest its run recorded. `checkPinned` checks the digest on the
copy as stored, then upgrades it. That works because `pin` stores `jsonSafe` of
the parsed definition, parsing applies no default or transform, and the digest
is over canonical JSON (sorted keys): the stored copy digests to the recorded
value (`work_item_test`, and on the real engine
`integration/engine/definition_upgrade_test.ts`). A schema change that adds a
`.default()` or `.transform()` breaks that and fails those tests.

**A definition someone wrote is upgraded by swamp.** swamp runs a type's
`upgrades` when one of that model's own methods runs, before checking its
`globalArguments`, and saves the result to the model's file, merged into the
existing YAML so its comments stay (`method_execution_service.ts` and
`yaml_definition_repository.ts` in swamp). For a factory that is `validate`. The
entries go by the definition's own `schemaVersion`, not by swamp's
`typeVersion`, so they are right whichever version an instance is at and do
nothing to a current definition. A work item reads the factory's raw model
definition, which swamp does not upgrade for it, so `loadFactory` upgrades in
memory too. swamp behavior validate checks `globalArguments` without running
`upgrades` (swamp-club #3196), so `FactoryArgumentsSchema` upgrades the
definition before its schema check (`upgradeOrPass`); methods never read that
evaluated form.

**Staleness compares current forms.** The studio Board's stale-pin badge and the
work-item page compare the digest of the pinned definition, upgraded, with the
digest of the factory file's definition, upgraded. A v1 pin of a definition that
only moved to v2 is not stale. The run record keeps the digest of the copy as
stored, which is what `checkPinned` checks.

**Run records** use the same `UpgradeChain` (`RUN_CHAIN` in `run_record.ts`):
steps per version, applied in memory by `parseRun`, so every reader sees the
current form. A stored version is never rewritten; the next write commits the
current form as a new one. A step leaves anything malformed as it is, for the
strict schema to refuse. Each version has a frozen fixture in
`testdata/run-records`.

## The CEL vocabulary

Let values, `cel` gates and an approval's `when` see
(`_lib/engine/cel_context.ts`):

| Name          | Value                                                       |
| ------------- | ----------------------------------------------------------- |
| `item`        | `{ key, externalRefs }`                                     |
| `stage`       | `{ id, cycle }`                                             |
| `artifacts`   | name → `{ payload, version, stage, cycle }`                 |
| `evidence`    | name → `{ payload, version, stage, cycle }`                 |
| `validations` | `{ artifacts, evidence }`, each name → the latest rejection |

`artifacts` and `evidence` hold the latest record of each name in the current
era, **from whichever stage recorded it**. The `evidence-recorded` gate is
deliberately different: it only accepts evidence recorded in the current stage
and cycle. The gate asks "did this stage produce it?", while CEL asks "what is
the latest?". A reset starts a new era, so nothing from before it is visible.

These names are reserved. A comprehension macro (`all`, `exists`, `map`, ...) or
`cel.bind` may not bind a variable called `item`, `stage`, `artifacts`,
`evidence` or `validations`; the factory definition schema rejects it. CEL
allows it, and the variable would hide the context's value for the rest of the
expression, which is almost always a mistake. The rule also lets tools that read
CEL take these names to mean the context's. The list is `CEL_VOCABULARY` in
`definition_schema.ts`, checked against `CelContext` when it compiles. Putting
the vocabulary under a single prefix would also do this, at the cost of changing
every factory definition; that is left for later.

One such tool is the product reference check. When a factory definition is
checked, every fixed product name in its CEL must be a declared product of the
kind its map holds: `artifacts.x`, `artifacts["x"]` and
`validations.artifacts.x` must name an artifact, and the same forms on
`evidence` must name evidence (a stage's `resultEvidence` counts). Tests for
presence, `has(...)` and `"x" in artifacts`, are checked too, since a typo there
leaves the test false forever. A lookup by variable (`artifacts[k]`) is not
checked, nor are payload field paths against payload schemas. The walk is
`productRefs` in `_lib/engine/cel_refs.ts`, and it tells reads from tests.

Numbers from run data are CEL doubles, as in swamp's own CEL. Comparing them
with integer literals works (`version >= 2`), but arithmetic needs a double
(`version + 1.0`) or a conversion (`int(version) + 1`).

## Loops and their controls

**Decision.** A factory definition is a directed graph that contains cycles. It
is deliberately not a DAG: rework, re-checking and revision are loops back to
earlier stages, and every loop is bounded by the controls below.

The swamp workflows that do a stage's work are acyclic (they have no loops),
which is why parallel work belongs there (#2699; see "Parallel work inside one
stage"). Looping happens between stages; concurrency happens inside one.

The examples are from `build-swamp-extension.yaml`, under
`.claude/skills/stagecraft/references/examples/`.

### A loop is an ordinary transition back

There is no loop construct. A loop is a transition whose target is an earlier
stage, such as `rework` from `plan-review` back to `plan`. Each entry into a
stage is a new **cycle** of it: the run record counts entries per stage, and the
cycle number is that count. Entering `plan` for the second time starts `plan`
cycle 2.

### Evidence counts only for the current pass

A gate reads what was recorded in this cycle, so a loop cannot pass on the
previous pass's results:

- `evidence-recorded` accepts only evidence recorded in the current stage and
  cycle.
- `artifact-fresh` with `recordedThisCycle: true` accepts only an artifact
  recorded in the current stage and cycle. Both exits of `plan-review` demand a
  review recorded in this pass.
- `human-approval` counts decisions for its gate id in the current stage, cycle
  and era, so an approval given in an earlier pass does not carry over.
- An approval is voided when what it approved changes, even within one pass.
  Resolving findings means recording the findings artifact again, which voids an
  approval bound to the old version. See "Approvals".

### A loop needs a reason

A way back either reads the run data or waits for a person:

- **Rework exits are gated on data.** `rework` from `plan-review` has a `cel`
  gate that needs an open critical or high finding in `plan-review`. With no
  such finding it cannot pass, so an agent cannot loop on its own whim.
- **Manual ways back need a person.** `revise` (after a review is declined
  without a blocking finding) and `recheck` (for a failure that was not the
  code's, such as a flaky test) are `manual: true`. The driver never takes a
  manual transition, even when its gates pass; a person says go.
- **A revised plan carries its reason.** `revise` from `plan-review` also needs
  `plan-feedback`, the person's feedback on the plan, recorded in this pass
  (swamp-club #2770). The evidence is declared `recordedBy: person`: the
  dispatch packet leaves it out, `status` lists it under `a person records:`,
  and recording it after a decline is not rework (see "Why `awaiting` is
  journaled"). `plan` injects the last plan, its review and the feedback, and
  the revised plan lists every round it answers in `feedbackIncorporated`, so
  the feedback reaches the next planning pass and the ticket's history. A person
  can always record feedback, so the gate never wedges the work.

### The cycle limit

A stage may be entered `maxCycles` times, 5 by default, plus once per cycle
override granted for it. `advance` refuses the entry past that. A stage that
should rarely repeat sets a lower limit (`maxCycles: 2`);
`build-swamp-extension.yaml` keeps the default everywhere.

Cycle overrides (`grant_override` with `kind=cycle`) are granted by a person.
They accumulate: every grant in the era counts, and none resets the count. A
reset starts a new era, and with it fresh entry counts and no overrides. See
"Circuit breakers".

A stage's limit counts every way in, so two reviews that send work back to the
same stage share it: a test review's send-back would spend what a code review
was allowed (swamp-club #5093). An exit may set `maxCycles` of its own. It
counts the times the run took that exit in the era, read from the journal's
`advanced` events, which already record the stage left and the exit taken, so
an old run reads with the right counts and no new record. Both limits apply:
the exit's and the entered stage's. A person reopens a closed exit with a
cycle override naming it (`kind=cycle`, `transition=<exit>`); the override
record carries `transition`, and such a grant does not count toward entering
the stage. A repin keeps the counts, since they are read from the journal by
the stage and the exit's name; an exit renamed in the new definition starts
its count fresh, and a reset starts every count afresh. A global transition cannot set one, since nothing may close the way
out. The smaller alternatives the issue offered were weighed: an override on
a `max-cycles` gate keeps the shared count, and a traversal count in CEL leaves
the person's override and the readers (status, `next`, parks, studio) to every
factory to rebuild. An exit's closed limit is a person's step in `next` only
once the exit's gates pass: until the stage's work asks to take it again,
nothing waits on it, and drive goes on with the stage's work.

### The dispatch cap

The cycle limit bounds loops between stages. The dispatch cap bounds a runaway
loop within one pass: a stage entry may take `maxDispatchesPerCycle` dispatches,
2 by default, plus once per dispatch override granted for that stage and cycle.
Past that, `dispatch` is refused as a suspected runaway loop, and the refusal
journals the park: an `awaiting` event waiting on a dispatch override (see "Why
`awaiting` is journaled"), so the wait is measured and published. Neither
bundled factory definition sets it.

Interrupted dispatches (see "The dispatch lifecycle") do not count against
`maxDispatchesPerCycle`: a restart that killed the work is not the work failing.
They count against `maxInterruptionsPerCycle` instead, 3 by default. Past it,
`dispatch` is refused as a suspected restart loop and parks the same way.
Without that second cap a driver could get round the runaway-loop guard by
calling every failure an interruption. One dispatch override lifts both caps by
one; there is no separate interruption override. So a stage entry takes at most
`maxDispatchesPerCycle + maxInterruptionsPerCycle + granted` dispatches before a
person is asked (5 with the defaults), and the guard stays finite.

### Routing on the loop count

A `max-cycles` gate reads how many times a stage has been entered in the era: it
passes while the count is below `limit`, or, with `invert: true`, once it has
reached `limit`. A pair of them routes on the count, for example to stop
reworking and escalate after three passes. No bundled factory definition does
this yet; this is an illustration:

```yaml
- id: code-review
  transitions:
    - name: rework # after the first and second pass
      to: implement
      gates:
        - type: max-cycles
          config: { stage: implement, limit: 3 }
        # ...and the open-finding cel gate, as in the bundled definitions
    - name: escalate # after the third
      to: redesign
      gates:
        - type: max-cycles
          config: { stage: implement, limit: 3, invert: true }
        # ...and the same open-finding cel gate
```

The two gates are on the same stage and limit with opposite `invert`, so the
graph analysis proves the exits exclusive and does not warn that the driver
would have to guess.

### Escape hatches

A loop can never wedge a run:

- **Global transitions are exempt from cycle limits.** `abandon`, a
  `globalTransitions` entry with a `human-approval` gate, can be taken from any
  non-terminal stage, and the cycle limit of the stage it leads to never closes
  it.
- **A reset starts a new era.** `reset` (on a person's word) returns the work
  item to the initial stage with fresh counts. Earlier products, approvals and
  dispatches stay recorded but belong to the old era, so no gate sees them.

### Design-time checks

The factory's `validate` analyses the graph (see "Graph validation"), and four
of its warnings are about loops:

- **`escape-only`:** a loop whose only way out is a global transition such as
  `abandon`.
- **`default-cycle-bound`:** a loop in which no stage sets `maxCycles`, not
  every way round passes an exit with its own `maxCycles`, and no transition
  has a `max-cycles` gate, so only the default limit of 5 bounds it.
  `build-swamp-extension.yaml` gets it for both of its loops.
- **`undescribed-way-back`:** a way back with no `description` saying why it
  goes back.
- **`stage-limit-below-exit-limits`:** a stage whose own limit (set or the
  default) is lower than its first entry plus the limits of the exits into it,
  so the stage's limit stops the work before the exits' limits do.
- **`needs-cycle-override`:** a transition that only a cycle override opens,
  such as an inverted `max-cycles` above the stage's limit.

Loops do not multiply the states the analysis explores, except where an inverted
`max-cycles` gate counts a stage (see "What the analysis assumes"). `validate`
fails if either pass stops at the 100,000-state cap without finishing, because a
partial exploration cannot show that the factory definition is sound.

### Measurement

Loops are measured per era and in total in the per-item metrics (GW-19, #2687;
see "The metrics"): **re-entries** into each stage after its first, **review
rounds** of each reviewed artifact, **declines** and **rejected payloads**, the
cycle and dispatch **overrides** granted, and the time a work item waited parked
at a dispatch cap (a `dispatch-override` wait).

## Gates and limits

Gates are evaluated by `_lib/engine/gates.ts`. Every gate of a transition is
evaluated and every failure is returned, each naming the gate, what it needed
and what it found, so everything in the way is visible at once. Run data that
cannot be read (a payload failing its digest check) becomes a failure on each
gate that needs it, never an exception. The status view (`evaluateTransitions`)
reports each exit's gates **and** the cycle limit of the stage it enters, so it
never shows as ready a transition that `advance` would refuse; that mismatch is
how a driving agent gets stuck (#916).

### Evidence values: `requireField` and `match`

`evidence-recorded` can demand values of the evidence payload in two ways, and a
gate may use both (every condition must hold):

- **`requireField`** maps a dotted field path to the value that must be there,
  compared as canonical JSON.
- **`match`** maps a dotted field path to a JSON Schema 2020-12 fragment the
  value there must satisfy, such as `{ not: { const: bug } }` or
  `{ enum: [high, medium] }`. Fragments are checked when the factory definition
  is saved and validated by the same engine as payload schemas, so there is no
  second dialect. A fragment for one field has nothing to point into, so `$ref`,
  `$dynamicRef`, `$defs`, `$id`, `$anchor` and `$dynamicAnchor` are refused.

A missing field fails both, even under `not`: a condition is about a value that
is there. `match` is a sibling rather than operator objects inside
`requireField` because a `requireField` value may itself be any object, so
`{ in: [...] }` there would be ambiguous.

An optional `message` replaces the gate's opening when a value does not qualify,
with the detail kept after it in parentheses. Missing evidence, or evidence from
another stage or cycle, keeps the standard text: that is about when it was
recorded, not what it holds.

### Approvals

`human-approval` counts, for its gate id in the current stage, cycle and era,
each approver's latest decision:

- An approver is a distinct **platform principal**. Every decision without one
  counts as a single unverified approver, whatever name it asserts, so asserted
  names cannot multiply approvals.
- Any approver's latest decline blocks the gate, and its note is shown.
- An approval counts only while every product it was bound to is unchanged
  (#1501). A product recorded after it does not void it; a changed one does.
  Resolving findings means recording the findings artifact again, so it voids an
  approval bound to the old version: what was approved has changed.

Locally the agent and the person run as the same principal, so an approval
cannot show which of them gave it, and `minApprovals` above 1 needs distinct
principals (serve, later trackers).

**Conditional approval (#2666).** A gate with `when`, a CEL expression over the
same context as a `cel` gate, applies only while `when` is true. While it is
false the gate passes and is not required, whatever decisions were recorded;
`approve` and `decline` still accept its id, and a recorded decline blocks again
once the condition holds in the same stage entry. A `when` that cannot be
evaluated, or is not true or false, fails the gate with the error and counts as
required, so the driver stops and asks; it is not a human stop in the journal,
since the fix is to the run data or the factory definition. CEL has no value for
a missing key, so a `when` that reads evidence which may not exist yet guards it
(`"x" in evidence && ...`, `has(evidence.x.payload.field)`). A conditional gate
is only as strong as the data it reads, and the driving agent records that data:
`when` should read something a person sees anyway, such as the classification
shown before triage, never stand in for a check.

### Circuit breakers

The limits are enforced inside `advance` and `recordDispatch` themselves, not in
the gate evaluator, so no caller can bypass them with a different one:

- **Cycle limit.** A stage may be entered `maxCycles` times (default 5) plus
  once per cycle override granted for it in the era. Global transitions are
  exempt: they are escape hatches (abort, escalate), and a limit on the stage
  one leads to must never close the way out.
- **Exit limit.** An exit with its own `maxCycles` may be taken that many
  times in the era plus once per cycle override granted for that exit.
- **Dispatch cap.** A stage entry may take `maxDispatchesPerCycle` dispatches
  (default 2) plus once per dispatch override for that stage and cycle; past
  that, dispatching is refused as a suspected runaway loop (#916, #899). The
  refusal writes nothing else, but journals the park once (#2703).
- **Interruption cap.** Interrupted dispatches leave the dispatch cap and count
  against `maxInterruptionsPerCycle` (default 3) plus once per dispatch override
  for that stage and cycle; past that, dispatching is refused as a suspected
  restart loop and parks like the dispatch cap (#3144). The park's
  `dispatchOverride` hold names `interruptions` when this cap is the one that
  refused.

Overrides are records of their own (`grantOverride`), checked against the
caller's expected view. Every grant counts and none resets a count
(software-factory kept only the latest grant, #1487, #2175). They are never
approval ids with a reserved prefix, so no id is interpolated into a path or
shell word (#2290). A reset starts a new era, and with it fresh counts.

## Graph validation

**Decision.** The schema checks a factory definition's shape and references when
it is saved. `_lib/engine/graph.ts` then analyses it as a graph, so an author
finds a design problem before a work item hits it. The factory's `validate`
method runs both: graph errors fail it, and warnings are logged one by one.
Starting a work item runs the schema check only, so a warning, or an error the
author has accepted, never stops a work item from loading its factory
definition.

### The propulsion rule

Gates are a veto: `advance` refuses a transition whose gates fail. What moves a
work item is the driver (an agent, a runner, a person), under the rule ported
from software-factory:

- If exactly one transition is fully satisfied and has no `human-approval` gate
  required now (one without `when`, or whose `when` holds), the driver takes it.
- `manual: true` makes a transition wait for a person's explicit go, even when
  every gate passes.
- If several transitions are satisfied at once, the driver asks a person.

So a person choosing between exits is intended wherever a transition is manual
or has a `human-approval` gate without `when`. Anywhere else, two exits that can
pass together leave the driver to guess, and the analysis warns. A conditional
approval does not count, since while its `when` is false no one is asked.

Two exits are exclusive, so never both satisfied, when `evidence-recorded` gates
on the same evidence require values that conflict, when `max-cycles` gates on
the same stage and limit point opposite ways, or when one has `findings-clear`
and the other `findings-open` on the same findings artifact and every severity
`findings-open` counts is one `findings-clear` blocks on. An open finding at
such a severity fails `findings-clear`.

`cel` and `evidence-recorded` gates are compared as required clauses
(`gate_clauses.ts`). Each gate yields clauses, each an `||` of literals that say
what a comparison or test evaluates to, at least one of which holds whenever the
gate passes. `&&`, `||` and `!` are taken apart, so `!(a && b)` requires `a`
false or `b` false. Every other expression is one atom, written one way:
`x != y` is `x == y` false, `a > b` is `b < a`, `m["k"]` is `m.k`, and
`has(evidence.x)` is `"x" in evidence`. An `evidence-recorded` gate on `x`
passes only on evidence recorded in this stage and cycle, and the cel `evidence`
map holds that same record, so the gate requires `"x" in evidence`,
`evidence.x.stage == stage.id` and `evidence.x.cycle == stage.cycle`, all true.

Two exits are then exclusive when one requires a clause every literal of which
contradicts something the other requires on its own. Two literals contradict
when they give the same atom opposite values, or when `a < b` and `b <= a` are
both true. `a < b` and `b <= a` both false is no contradiction, since NaN makes
both comparisons false. Some forms this covers:

- A test that the evidence is absent in this stage and cycle, against
  `evidence-recorded` on it:
  `!("x" in evidence && evidence["x"].stage == stage.id && evidence["x"].cycle == stage.cycle)`,
  with its terms in any order, or its De Morgan form
  `!("x" in evidence) || evidence["x"].stage != stage.id || evidence["x"].cycle != stage.cycle`.
  `!("x" in evidence)` and `!has(evidence.x)` count too, but they keep failing in
  every later cycle once `x` is recorded.
- Complementary comparisons of the same operands: `v >= 2` and `v < 2`,
  `v <= 2` and `v > 2`, `v == 2` and `v != 2`, in either operand order.
- An expression and its negation: `e` and `!(e)`.

Each form also works as one term of a top-level `&&`. Some pairs that can
never both pass are still not recognised: operands must match as written, so
`2` and `2.0` differ, ranges such as `v >= 3` and `v < 2` are not compared, and a
literal stage name is not `stage.id`. Such pairs get the warning, which says
their cel gates could not be compared.

### What the analysis assumes

It explores abstract run states breadth-first, so every finding comes with the
shortest trace of stages from the initial stage to where the problem shows.
There are two passes:

- **Structural pass.** A state is the current stage plus the set of stages
  entered so far. Cycle limits and `max-cycles` gates are ignored, because a
  person can always grant a cycle override. Every finding below except
  `needs-cycle-override` comes from this pass.
- **Count pass.** A state is the current stage plus the entries into each stage,
  under each stage's cycle limit with no overrides. Global transitions are
  exempt from the limit, as in `advance`. `max-cycles` gates are evaluated
  exactly on the counts. This pass only finds transitions that nothing but an
  override opens.

In both passes a gate is judged like this:

- **`evidence-recorded`** passes only in a stage that records the evidence (its
  `evidence` or its `work.resultEvidence`), because the gate accepts only
  evidence from the current stage and cycle.
- **`artifact-fresh` with `recordedThisCycle`** likewise needs the current stage
  to declare the artifact.
- **`artifact-exists`, `findings-clear`, `findings-open`, `artifact-fresh` and
  `cooldown`** pass only once a stage that produces what they read has been
  entered on the path. For `artifact-fresh` that means both the artifact and the
  subject it reviews.
- **`human-approval` and `cel`** are unknowns, so they are assumed to pass. So
  is a `human-approval` gate with `when`: it may apply or not.

The count pass keeps only the states that can show something new. Two states at
the same stage with the same stages entered have passed the same structural
checks, since those read only which stages were entered. If one has no more
entries into any stage than the other, every transition open to the other is
open to it too: an entry below a limit never closes a transition, and a
`max-cycles` gate or a stage's cycle limit refuses only when a count is too
high. So the state with more entries is dropped. An inverted `max-cycles` gate
is the exception, since it passes only after enough entries; the stages such
gates count are compared exactly, not by fewer-or-equal. Every transition adds
one entry, so the breadth-first order always reaches the state with fewer
entries first. This is exact, not an approximation: the findings are those of
the full exploration, which the tests keep as the reference. It also bounds the
count pass by the structural pass, times the counts an inverted gate's stage can
take. Seven stages that each loop on themselves, at the default limit, take 8
count states instead of 175,780 (`graph_test.ts`). A `needs-cycle-override`
finding gives the refusal seen in the state with the fewest entries, so its
message does not depend on the order states are explored in.

Each pass stops at 100,000 states. If the structural pass stops early, its
errors are reported as warnings, because they rest on a partial exploration. The
factory's `validate` fails whenever either pass stops at the cap: a partial
exploration cannot show the factory definition is sound. It names the cap and
the pass that stopped, and still lists the partial findings as warnings.

### Findings

Errors:

- **`unreachable-stage`:** no path from the initial stage enters the stage.
- **`dead-end`:** a reachable non-terminal stage from which no transition that
  can pass leads to a terminal stage. Global transitions count as a way out only
  if the stage they lead to can itself finish.
- **`gate-never-passes`:** a transition from a reachable stage that no path can
  satisfy, with the gate and the reason. A global transition is judged from each
  stage separately, and the finding names the stage. This includes a transition
  whose `evidence-recorded` gates on one evidence require values no single
  payload can hold, such as `a: { b: 1 }` with `a.b: 2`, or `s: a` with a
  `match` of `{ not: { const: a } }`, since every gate of a transition reads the
  same payload.

Warnings:

- **`ambiguous-exit`:** two sibling exits to different stages, neither of them
  manual or behind a `human-approval` gate without `when`, whose gates are not
  provably exclusive. Exclusive means `evidence-recorded` on the same evidence
  requiring values of a field no single payload can hold, or `max-cycles` on the
  same stage and limit with opposite `invert`. Keys are compared as the field
  paths the gate reads, so `a.b: 1` and `a: { b: 2 }` are exclusive. A
  `requireField` value reads as a `const`; of a `match` fragment, only `const`,
  `enum` and a `not` of those are read, and a fragment with none of them is
  never proven exclusive. Other keywords beside a `const` or `enum` only narrow,
  so they are ignored safely; inside a `not` they would narrow what is excluded,
  so a `not` is read only when it holds nothing else but annotations. A set of
  values required above a path is read at the path below; an exclusion above
  says nothing about the path below. CEL cannot be compared. Two exits to the
  same stage are not ambiguous, since the driver reaches the same place
  whichever it picks.
- **`escape-only`:** a stage or loop whose only way to finish is a global
  transition, such as `abandon`.
- **`default-cycle-bound`:** a loop in which no stage sets `maxCycles`, not
  every way round passes an exit with its own `maxCycles`, and no transition
  has a `max-cycles` gate, so only the default limit of 5 bounds it.
- **`undescribed-way-back`:** a way back whose `description` is missing or
  blank. A way back is a transition inside a loop (live and not global) to the
  same stage or one earlier in the file; every loop has at least one. An edge to
  an earlier stage that closes no loop is not one.
- **`product-missing-on-path`:** a stage injects, gates on, or reads in CEL an
  artifact or evidence that some path to it does not produce. An inject is not
  reported when some path produces it and every stage that produces it is in the
  injecting stage's own loop (its strongly connected component over live,
  non-global edges): that is context from an earlier pass, such as the last
  review and a person's feedback handed to the next plan, absent on the first
  pass by design (swamp-club #2770). Nor is one the stage declares in
  `context.optional` that some path produces (swamp-club #4163). A producer
  upstream of the stage but outside its loop is still reported, and gates are
  judged as before. CEL reads
  (swamp-club #2792) are the fixed product references of a stage's `work.let`,
  its `cel` gates and its approvals' `when`, found by the same walker as the
  declared-name check (`cel_refs.ts`). A read of a product the expression also
  tests for anywhere (`has(artifacts.plan)`, `"plan" in artifacts`) is guarded
  and not reported; the guard need not sit around the read, so this is generous
  on purpose. `artifacts.plan` and `validations.artifacts.plan` are the same
  product, reported once per expression. An unguarded read of a missing product
  fails at run time (cel-js throws "No such key"), so a CEL read is reported
  even when no path produces it (gate-never-passes assumes cel gates can pass)
  and even when it comes from the stage's own loop. Let values are evaluated
  when the stage is entered, before it records anything, so the stage's own
  products do not count for them; a gate or `when` is evaluated at the
  transition, where they do. Availability is the stages entered, as for injects,
  which matches the CEL context (the era's latest record of each product, from
  whichever stage recorded it); a work item reset, which starts a new era, is
  not modelled. Payload field paths are not checked, nor are global transitions,
  whose CEL runs from every stage (the same as their named gates). A let value
  read in a loop is judged as on the loop's first pass, so its message can say
  no path produces a product that a later pass has.
- **`needs-cycle-override`:** a transition only an override opens (for example
  an inverted `max-cycles` above the stage's limit). Running out of cycles is a
  designed stop for a person, never a dead end.
- **`exploration-truncated`:** a pass hit the state cap. `validate` fails on it,
  although it is a warning in the report.

The analysis looks at one document at a time.

## Parallel work inside one stage

**Decision.** A work item is in one stage at a time. Work that should run in
parallel goes inside one stage: the stage's work is a swamp workflow whose jobs
run concurrently, and one piece of evidence records how they did together.
Parallel stages are deferred (swamp-club #2665).

### Why one stage at a time

The run record holds a single current stage. Everything in the runtime is keyed
to it:

- `evidence-recorded` and `artifact-fresh` accept only what the current stage
  recorded in its current cycle.
- The cycle limit counts entries into a stage, and the dispatch cap counts per
  stage and cycle.
- Approvals are counted per stage, cycle and era.
- The graph analysis explores states as a current stage plus counts.

Parallel stages would need a set of current stages, a join that says when the
set has finished, and gates and an analysis that understand both. That is a
different runtime. Running things in parallel does not need it.

### The pattern

The stage has `work.mode: workflow` and names a wrapper workflow. The wrapper's
jobs have no `dependsOn` between them, so swamp puts them at the same dependency
level and runs them concurrently (`execution_service.ts` 2299-2371 in swamp at
c48ef142). Each job either does the work directly or runs another workflow with
a nested step (`task: { type: workflow, workflowIdOrName, inputs }`,
`step_task.ts:51`). The stage records one `resultEvidence` that judges the whole
run. It carries whatever later stages need from each part, and its exits gate on
it as usual.

The swamp-extensions factory definition does this for verification.
`verification/workflow-verify.yaml` runs verify-build and verify-reviews as two
nested runs at the same time. The `verify` stage records `verification`: the
wrapper's status and run id, and each child's status and run id. `passed`
requires both children to have succeeded. Before this, the two ran as two stages
one after the other. A reviews failure showed only after the build passed, and
verification took the sum of both times.

### What the engine does, and what the stage must allow for

Checked on swamp 20260929.151817.0 and in its source at c48ef142
(`runWorkflowStep`, `execution_service.ts` 3950-4215):

- **A nested run is a run of its own.** It has its own run id, and its own
  record under its own workflow's id. It also has its own evaluated workflow,
  its own recorded inputs, and its own `${{ run.id }}`. Anything that reads runs
  by workflow name finds it, as `swamp workflow history get` and
  `scripts/build_attestation.ts` do. So the attestation is built from the two
  child runs, not from the wrapper.
- **The wrapper records a child's run id only when the child succeeds.** It is
  the step's `output.runId` in the wrapper's run record. A failed child's run is
  found with `swamp workflow history search <name>`. A child that never started
  has no run, so the evidence makes child run ids optional and `passed` requires
  them.
- **Nothing stops early.** A failed job does not cancel its sibling. The wrapper
  waits for every job and is `failed` if any failed. The stage therefore always
  sees every part's outcome.
- **Nested inputs are not validated** against the child's input schema; only its
  defaults apply. The wrapper declares the inputs itself and passes each one
  explicitly.
- **Concurrency is capped per nesting level.** The cap is the workflow's
  `concurrency` and `SWAMP_MAX_CONCURRENT_STEPS`, whichever is lower. Each child
  applies its own. `SWAMP_MAX_CONCURRENT_STEPS=1` runs the jobs one after the
  other: the stage is still correct, but no faster.
- **Workflows are found by name** in the repository's `workflows/` directory,
  then in the directory tree `SWAMP_WORKFLOWS_DIR` names. So the wrapper lives
  beside the workflows it nests, which is why swamp-extensions keeps it in
  `verification/`.

`integration/engine/verify_workflow_test.ts` runs the real wrapper on the real
engine with stub children. It checks that the children overlap and are runs of
their own, that the wrapper waits for both, and that it fails when either does.

## The dispatch contract

Whoever does a stage's work gets everything it needs from the dispatch, and what
is recorded is what was sent and what came back (swamp-club #2776). In a trial,
the driving agent wrote its own reviewer prompts. It added scope and severity
guidance, and once left a shell placeholder where the plan summary belonged. It
then retyped the reviewers' findings, which lost half their text. The dispatch
record held a prompt no subagent saw.

- **The packet names the products.** `products` lists every artifact and
  evidence the stage declares, each with the schema its payload is checked
  against: the declared schema, the findings contract, both (as `allOf`), or the
  outcome contract for result evidence. `artifactContract` and
  `evidenceContract` in `payload_schema.ts` give the same contracts that
  recording applies, and a test pins that they accept and reject the same
  payloads. Schemas are shown without their `description` and `$comment`, which
  are for the definition's authors.
- **Evidence a person records is not the work's.** An evidence spec with
  `recordedBy: person` (a person's feedback on the plan, say) is left out of
  `products`, so no subagent is asked to write it and no driver records it as
  the stage's work. `status` names it (`a person records: <name>`), the design
  page marks it, and a saved scenario records it as the person. Recording,
  gates, injection and CEL treat it like any evidence. Declaring it on the stage
  whose exit it gates is what lets `evidence-recorded` require it in the current
  pass (swamp-club #2770).
- **The engine writes the subagent prompt.** For a dispatch stage,
  `buildSubagentPrompts` gives each subagent the rendered prompt byte for byte.
  A fixed section follows it: the skill to follow, a `swamp data query` read per
  injected product, and a result file per product with its schema, inline. A
  missing injected product stops the subagent, because it may be working from
  nothing. A route that legitimately leaves one unrecorded declares it in
  `context.optional`: the engine knows at dispatch what the run holds, so it
  leaves the read out and names the product as not recorded, rather than have
  the subagent find out from a failed query (swamp-club #4163). Each read names
  the version the run indexes (`version == N`): swamp's data query otherwise
  prints the latest stored version, which can be one the run never accepted (a
  payload written before a crash, or one refused because swamp changed it on
  save), while gates judge the indexed one. A dispatch whose packet names a
  version the run no longer indexes (the product recorded again since) is
  refused as stale, so the prompts, the packet's reads and the `_stagecraft`
  input always agree with the run that commits. A required inject with no
  version in this era is named missing rather than read (swamp-club #4653). This
  keeps what a reviewer sees in products, not in a let value built to stand in
  for one: an example once summed up a quality score that way, and its prompt
  restated the stage's gates to explain what absence meant. A person's waiver is
  a product too, evidence recorded by the person, so the reviewer reads the
  decision and its reason. Approvals stay out of the CEL context: a gate reading
  one directly would skip the rules that a decline blocks and a changed product
  voids it. The dispatch records these prompts, so replay shows exactly what was
  sent. The driver adds nothing. That makes the driver honest by construction,
  which is stronger than recording whatever addendum it chose to write.
- **Results are files, recorded as written.** Each result path is
  `<resultDir>/<key>-d<dispatchId>-<n>-<product>.json`. `resultDir` is the
  driver's scratch directory, or a new temporary directory that is removed again
  if the dispatch is refused. A result file is a swamp input file, `{"name":
  "<product>", "payload": {...}}`, and the driver records it with
  `--literal-inputs --input-file <path>`, never editing it, with the name and
  expectation also given as `--input` flags, which win over the file, so the
  file supplies only the payload. Payload text is data: with `payload=@<path>`
  swamp would evaluate any `${{ }}` in it, so a vault expression a subagent
  mentioned would be recorded as the secret, redacted on write (swamp-club
  #4596). `--literal-inputs` stops swamp reading `@` as a file, so the file
  carries the name as well, and the driver records it as written, with no tool
  to wrap it, locally or over `swamp serve`. Findings from several subagents on
  one artifact are joined mechanically with `jq`, not by the engine, since no
  bundled definition runs more than one. Each subagent's findings ids carry its
  number, so a join cannot repeat an id.
- **A payload is stored as received, or not recorded.** After writing a
  payload version, the engine reads it back and compares its digest with the
  digest of what the method received. swamp redacts any secret it resolved
  during the run when it stores data, so a payload given without
  `--literal-inputs` that held a resolvable vault expression comes back changed.
  The write is refused before the run record is committed, so no digest the
  stored version could never match is kept, and the version is left
  unreferenced, as after a crash. The read-back catches only a payload swamp
  changed on write, which is a redacted secret: any other expression in text
  given without `--literal-inputs` (an inputs or data reference, say) is
  evaluated before the method runs, stored as evaluated and recorded with no
  error, so `--literal-inputs`, which the skill passes on every write carrying
  text, is what keeps text from being evaluated.
- **Only a person's evidence is recorded on a person's behalf.** A product
  write with `onBehalfOf` is refused unless the product is evidence the stage
  declares `recordedBy: person`. Anything else is the work's own, and a
  subagent's result file, being a whole input file, could otherwise attribute
  its product to a person.

## The dispatch lifecycle

**Decision.** A dispatch is open until it has an outcome: `succeeded`, `failed`
or `interrupted`, set once (swamp-club #3144). A driver records it with
`record_outcome`, named by dispatch id like `record_usage`, since it often
arrives after the run has moved on. Or a new dispatch names the open one it
replaces (`supersedes`), which closes that one as `interrupted` in the same
commit. Or the product write that finishes the work closes it as `succeeded`
in the same commit (swamp-club #5032; see the decision log, 2026-11-24).
Each `dispatch` is one attempt; `stage` is how a driver reads an open one
again. Every new field (`driverId`, `supersedes`, `outcome`, `checkpoint` on
the dispatch; `maxInterruptionsPerCycle` on the stage) is optional, so records
and definitions written before stay valid and the schema versions stay at 1.
That makes it no format change in the sense of "Format changes upgrade, they
never break": every stored definition reads unchanged and means the same, so
there is no step to add. Code: `recordDispatch`, `recordOutcome`,
`recordCheckpoint`, `dispatchCap` in `_lib/engine/run_ops.ts`; `writeCheckpoint`
in `_lib/engine/run_store.ts`.

- **Why no elapsed-time inference.** A serve restart on k3s killed a long LLM
  session in a `behavior` stage on a remote worker. The run record survived; the
  work did not. After a restart the driver wants to dispatch again at once, not
  after a lease lapses, and no timeout tells a long session from a dead one. So
  interruption is always declared: by the driver that retries (`supersedes`), or
  by `record_outcome`.
- **Driver identity and the scan.** `actor` is empty on remote workers, so a
  dispatch records the `driverId` the driver passes. `open_dispatches` lists the
  open dispatches of the current stage and cycle, filtered by driver id; it is a
  read and takes no lock. The driver's rule, at startup and on an interval: an
  open dispatch under my id that is not in my in-flight set is dead, so dispatch
  again with `supersedes`. A restart is the case where the in-flight set is
  empty, so startup and polling are the same query. Only the current stage entry
  has open dispatches; a dispatch of an entry the work item has left with no
  outcome is counted as `none` in the metrics, never as in flight.
- **What the scan cannot see.** A dispatch still in the driver's in-flight set
  whose remote run died: the driver is waiting on the call. A call that fails is
  superseded at once; one that hangs needs swamp to mark the run orphaned
  (#3156).
- **A refused supersede still closes its target.** When the caps refuse the new
  dispatch, the superseded one is still closed as interrupted, committed with
  the park. Otherwise the stored run, with the target still open, would allow a
  dispatch: the commit's awaiting check would drop the park, and the scan would
  find the same dispatch and loop.
- **A packet names its dispatch id.** It is built from the run as read, for the
  next id. A dispatch recorded in between makes it stale, and `dispatch` refuses
  it as stale (no park), so the id in the packet, the inputs recorded and the id
  returned always agree.
- **Checkpoints.** `record_checkpoint` writes a payload for an open dispatch, as
  often as the work likes, under its own record (`checkpoint-d<id>`, resource
  spec `checkpoint`), payload first and the run record last, like products. Only
  the latest dispatch of its stage entry takes one, so work a later dispatch
  replaced cannot overwrite the retry's state. The next dispatch of the same
  era, stage and cycle gets the latest checkpoint as `resume` in its packet,
  with a read pinned to the version the run indexes: a version written just
  before a crash is unreferenced and never handed out. A dispatch stage's
  subagent prompt gains the read only when there is a checkpoint, so prompts are
  otherwise byte for byte as before. stagecraft does not limit a checkpoint's
  size; large state (an agent session) is better kept elsewhere, with the
  checkpoint holding a pointer to it.
- **The `_stagecraft` input.** Every packet carries `workItem`, `dispatchId` and
  `resume`, so any driver can pass them on. A workflow or behavior stage also
  gets them as one input, `_stagecraft`, when its `inputsSchema` declares that
  property and no literal input or passed let value already supplies the name.
  A declaration that lists `inject` also gets each injected product's record
  and indexed version, for the same reason the subagent reads name one
  (swamp-club #4653). It is opt-in: the workflow or method may declare
  `_stagecraft` strictly in its own inputs, which stagecraft cannot see, so an
  added property could make swamp refuse a call that worked before.
  It cannot be filled unconditionally: swamp's CLI refuses an input the method
  does not declare ("Unknown method input(s)", even for a plain `z.object`), and
  a `z.strictObject` method refuses it inside a workflow step. Nor can
  stagecraft ask: a method's context has no model registry, and `runModel` is a
  stub on remote workers, so the stage's `inputsSchema` is the one place that
  says the call takes it. No other channel reaches a remote worker either (run
  tags are not in the remote dispatch envelope). The underscore marks the input
  as the engine's, not the author's. Should swamp expose method schemas to a
  method, the gate can widen to "the method declares it" without a format
  change.

## The model types: a factory and work items

**Decision.** Two model types (`extensions/models/engine/factory.ts`,
`work_item.ts`, logic in `_lib/engine/work_item_ops.ts`):

- A **factory** is an instance whose `globalArguments` hold a team's factory
  definition, the tracker instance its work items publish to, and its saved
  scenarios, `{ definition: {...}, tracker: board, scenarios: [...] }` ("Where a
  factory definition lives", "The factory's tracker", "Saved scenarios").
- A **work item** is one instance per piece of work, named by a key. `start`
  reads the factory's definition and **pins a copy** of it with its digest.
  Every later method uses that copy, so editing the factory never changes a
  running work item. `reset` keeps the pinned copy unless `repin=true` adopts
  the factory's current definition; `repin` adopts it where the item stands.

A third type, the **studio**, only reads: see "The studio server".

**The pinned copy is chosen by version.** The run record names the version of
the pinned copy it uses, and methods read exactly that version and check its
digest. A repin writes the new copy first and commits the run record last, the
same payloads-first rule as products, so an interrupted repin leaves an unused
copy, never a mismatch. Pinned copies are kept by age for ten years, not by
count: they are small and rarely written, and retention must never collect the
one a run reads.

**Repin moves a running item in place (swamp-club #5530).** Pinning is
deliberate: a work item's gates, caps and exits never change under it unseen.
But on a long-running factory a rule change otherwise reaches items in flight
only by starting each over, so `repin` adopts the factory's current definition
at the item's stage and cycle, in the same era, keeping every entry count,
product, approval, dispatch and override as recorded. Caps are computed when
read, so an item already past a new, lower cap needs an override for its next
dispatch or entry, as any other would. Approvals given in the stage entry still
count for a gate of the same id: a person approved those products, and the new
gate still counts approvers and checks the products are unchanged. It refuses
what cannot be adopted safely where the item stands: a stage the new definition
lacks or makes terminal, a finished item, an open dispatch (its work was sent
under the old stage), and a product of the stage entry the new schema refuses;
products of earlier stages are not checked, since they cannot be recorded again
there. What keeps it visible: a person asks for it (`onBehalfOf`, the
no-person line otherwise, and the skill's rule to show the `dryRun` preview
first), the preview names every difference that matters where the item stands,
the `repinned` journal event records both copies, the summary, the studio's
journal and the ticket show it, and `status` and the Board say when an item's
pin is stale. It does not enter the stage again, so no onEnter runs. A held
work item (#5564) may be repinned and stays held: a hold refuses the writes
that move a work item on (dispatch, advance, reset), and a repin moves nothing,
like the gate decisions and overrides a hold lets through. Many items
at once go through the factory's `stale_pins` read and the
`@swamp/stagecraft/repin` workflow, one repin per item, so each keeps its own
expectation, lock and journal entry, and one refusal never stops the rest.

**The factory's schema is the definition's.** The factory type's
`globalArguments` schema is `{ definition, tracker, scenarios }`, with
`definition` the definition schema (`_lib/engine/definition_schema.ts`) and
`scenarios` the saved-scenario list (`_lib/engine/scenario.ts`), so swamp checks
them as it checks any model ("What swamp checks, and what validate checks").
stagecraft's methods still read the definition from the factory's **raw** model
definition through the definition repository, never swamp's evaluated
`globalArguments`, so a pinned copy is exactly what was written, with each
included file's text in place ("Included files"). On a remote worker that model
definition arrives as a plain object with `_globalArguments`; both shapes are
read.

**Keys are stagecraft's.** swamp cannot generate instance names, so a key is the
work's ticket's id, which the tracker's `claim` reserves, and the work item is
created under it. A key is how a person refers to a work item everywhere
(`status`, the summary report, commands, conversation), so it is short enough to
say: `blog-12`, `abc-12`. It does not say what the work is; the title does, and
`status`, the summary and the studio show it beside the key.

- **On the built-in tracker** the ticket is the work, so the ticket's id is the
  key: `<prefix>-<n>`, with `n` from the tracker's counter (see "The built-in
  tracker"). The ticket's first work item is `blog-12`.
- **From an external ticket,** the key is the ticket's own id, lowercased, with
  every character outside `[a-z0-9]` a `-`: Linear's `ABC-12` gives `abc-12`. An
  id that is only a number, like the Lab's `#2711`, takes the tracker instance's
  prefix: `lab-2711`. The id there is for reading only (see "Tracker ids are
  data").
- **A later work item on the same ticket** adds a number: `abc-12-2`,
  `abc-12-3`. `n` is one more than the keys the ticket index lists for the
  ticket (a key a retarget moved onto it counts too, so a number can be
  skipped).
- **A collision** happens only when two tracker instances share a prefix (a
  built-in tracker `abc` beside Linear team `ABC`, or two Linear workspaces with
  one team key), or a key was started by hand. The tracker instance's name then
  qualifies the key, `abc-12-linear`, cut to fit; a ticket whose key was
  qualified keeps the qualifier for its later work items (`abc-12-linear-2`). If
  the qualified key is taken too, `claim` refuses and says to give one tracker
  another prefix. The first tracker to reach a number gets the plain key.
- **A work item that never started takes no key.** swamp creates an instance
  for any method run under a name it lacks, so a `status` or a write under a key
  before its claim leaves an empty work item there. A name is taken only by a
  definition of another type or by a work item with a run record of its own; an
  instance with none (empty, or one a failed `start` left data in, which `start`
  would take over) is free, for `claim` and for the built-in tracker's ids.
  Every method but `start` refuses such a key, naming the repository and
  suggesting `--repo-dir`, never `start` (#4922). stagecraft cannot avoid the
  empty instance: swamp saves the definition before the method runs.
- **A reserved key is taken.** `claim` also counts a key another ticket's index
  record in the repository names, on any tracker instance, reserved and not
  started yet, so two trackers sharing a prefix never both reserve one plain
  key; the second is qualified. Index records and similar-key lists are read
  through a data query, which reaches every repository sharing a datastore, so
  only rows whose model id is this repository's definition of that name count.
- **The prefix** is a tracker instance's `prefix` global argument, on the
  built-in, Linear and swamp-club models: lowercase letters, digits and `-`, at
  most 12 characters, a trailing `-` dropped. Unset, it is the instance's name
  made into one and cut to 12. It belongs to the tracker instance, not the
  factory, since a factory names its tracker. For Linear it is the team's short
  name and never renames a key. Several instances may share a prefix, since
  several repositories may share one Linear team or one tracker. Changing it
  later affects only new ids: existing keys never change.
- **The length** is swamp's: an instance name is at most 64 characters matching
  `^[a-z0-9][a-z0-9_-]*$` (`DEFINITION_NAME_MAX_LENGTH` and
  `DEFINITION_NAME_PATTERN` in swamp's `src/domain/definitions/definition.ts`).
  A longer ticket id, or an old id that already fills the length, is cut before
  the `-<n>` or the qualifier, never refused; `claim` checks the cut key is
  free.
- **A key never changes.** If the work changes meaning the key stays; a person
  may abandon the item and start a new one. `start` takes any unused name, so a
  person may also choose a key by hand for work with no ticket.
- **Old keys** (`team-add-list-method-r2ne`, from before #2966) are only model
  names, so their work items keep working; nothing rewrites them.

**Output and failure.** Methods report through the log, as
`@swamp/issue-lifecycle` does. The CLI shows only a log message's text, never
its properties, so the text carries everything a driver acts on: `status` prints
each exit's readiness and the ids of its human-approval gates (a ready exit that
a person must decide looks otherwise the same as one an agent may take), split
into those a person must decide now and conditional ones whose `when` is false
(`humanGates` and `humanGatesNotRequired` in the logged status), the stage's
work mode, the dispatch count, and payload rejections; and `dispatch` prints the
whole packet. Every write ends its text with the status that follows it, the
same block `status` prints, built from the run the write committed, so reading a
write's output counts as reading status; a dispatch prints it after the last
subagent prompt. The write is committed by then, so a status that cannot be
built is reported in the text, not thrown. Drivers run methods without `--log`:
swamp shows a method's log text without it, and with it prints the text a second
time through its console log sink. `status` is a `read` method, so it takes no
lock. A refused write throws with its reason and writes nothing. A rejected
payload is committed to the run as retry feedback and then thrown: no method
declares `rollbackOnFailure`, so the feedback survives and the caller still gets
a non-zero exit.

**Model types are string literals.** swamp reads a model's `type` from the
source without running it, so each model file writes its type literally; tests
check each equals the constant the code compares against.

**Known gap.** The first `start` of a new work item takes no per-instance lock
(swamp only locks an instance once its definition exists), so two concurrent
first starts can race. That is accepted for solo use until swamp fixes it.

### Where a factory definition lives

**Decision** (swamp-club #2884, replacing #2803's file). A factory definition
lives in the factory's own model definition,
`models/@swamp/stagecraft/factory/<factory>.yaml`, under
`globalArguments.definition`, beside the factory's `tracker` and its saved
`scenarios`:

```yaml
globalArguments:
  tracker: board
  definition: { schemaVersion: 1, stages: [...] }
  scenarios: [{ scenario: plan-to-done, steps: [...] }]
```

#2803 had moved the definition into a file the factory named, because people
pasted it into `globalArguments` by hand while keeping a file copy, and the two
drifted. That reason went when factories became authored and edited only by the
agent: a swamp model definition is already a YAML file in the repo that an agent
edits directly. Keeping the definition there gives one copy in the place swamp
already looks, lets swamp's own checks see it (the old software-factory defect
#1236 was a platform-facing schema of `stages: unknown[]`), and lets a remote
worker start work, since it receives the model definition but not the repo.
There were no users before go-live, so the file form was removed, not kept
beside it.

**Who reads it.** `start` pins the parsed definition and its digest, and every
later method reads the pinned copy, so only the methods that pin or check read
the factory's definition: `validate`, `start`, `reset` with `repin=true`, and
the tracker's `claim`, which starts a work item. All of them go through
`loadFactory` in `_lib/engine/work_item_ops.ts`. The studio reads the model
definition file too, and does not hand-edit it: edits come from the agent.
Editing it never changes a running work item.

**No `init`.** The agent creates the factory with only its tracker
(`swamp behavior create ... --global-arg tracker=<instance>`), then writes the
`definition:` and `scenarios:` blocks of one of the skill's examples into the
file, and never replaces a definition that is there. A method that wrote its own
model definition would have been new and local-only, and an `init` needed the
examples embedded in the engine (`starters.ts`, a generator and a drift test) as
a second copy of each. Each example is now one file holding those two blocks,
and `examples_test.ts` checks every one against the factory type's full schema,
its graph and its scenarios.

**What swamp checks, and what validate checks.** swamp checks a factory's
`globalArguments` against the factory type's schema with `schema.partial()`, in
`swamp behavior validate` and before every method runs (on the evaluated
arguments). `partial()` only makes the top-level keys optional, so a
`definition` or `scenarios` that is present is checked in full, refinements
included; the top level is a plain object with no refinement of its own, since
swamp falls back to checking key by key when it cannot call `partial()`.
`definition` is optional because `swamp behavior create` checks the full schema
whenever a `--global-arg` is given, and a factory is created with only its
tracker. So:

- `swamp behavior validate <factory>` reports a schema error in the definition or a
  scenario, with its path, as
  `<message> at "definition.stages.1.transitions.0.to"`. It does not report a
  missing definition (an optional key), and it skips a key holding a swamp
  expression (below).
- Every factory method stops on the same error first, as
  `Global arguments
  validation failed: ...`, before stagecraft's own code
  runs.
- stagecraft's `validate` checks the schema again on the raw definition (which
  also catches `${{`), then the tracker binding, the graph analysis and the
  saved scenarios, and reports a missing definition with where to write it.

**`{{name}}` is marked as foreign template text.** swamp scans `globalArguments`
for `{{...}}` and fails `swamp behavior validate` on one whose root is a swamp
namespace (`{{run}}`, `{{steps}}`); others are warnings. stagecraft's
placeholders are its own, so `definition` and `scenarios` carry
`.meta({ foreignTemplate: true })`, which silences the scan for the whole
subtree. Bare CEL in gates and let values has no `${{`, so swamp never touches
it. `cli_test.ts` checks a definition with CEL gates and a placeholder named
`run` through `swamp behavior validate` and a start, and that the pinned copy is
the written one; `includes_test.ts` checks the same with prompts in files, the
pinned copy holding their text.

**`${{` stays rejected.** swamp evaluates `${{ }}` anywhere in `globalArguments`
before each method runs, vault and env references included, and skips its schema
check for a top-level key that holds one. So a `${{` under `definition` is
refused by stagecraft's own check of the raw definition (it reaches the method
because swamp skipped the key), never evaluated into a pinned copy. Allowing
swamp-native `${{ }}` later, for a vault or env reference in a specific field,
would mean reading that field from the evaluated arguments while the rest stays
raw, and accepting that swamp then skips the schema check of the whole
definition; it is not enabled here.

### Included files

**Decision** (swamp-club #4937). A stage's `systemPrompt`, `command` and
`constraints`, and each entry of its `skills`, may be `{ file: <path> }`: a
repo-relative path whose text stagecraft reads in. YAML has no include, anchors
reach only within one file, and swamp parses with `@std/yaml`, which refuses an
unknown tag such as `!include`; so the include is an ordinary YAML value that
stagecraft resolves, and swamp's own check of the factory sees it as a value of
the right shape (`stubIncludes` stands each in for empty text before swamp's
schema check). Whole stages and other fragments are not included.

- **Text, byte for byte.** A prompt field's file becomes the field's text with
  nothing changed but a leading byte-order mark, so a file and the same text
  inline pin the same definition and digest, and placeholders and `${{` are
  checked on the text exactly as inline. A skill's file becomes
  `{ file, text }`, sent to its subagent as instructions where a named skill is
  sent by name; no inline form produces it, and writing `text` by hand is
  refused. A plain string stays text even when it looks like a path: the
  studio opens such a string as a pointer the agent reads (#4938), and the two
  never look alike.
- **Read when pinned.** `validate`, `start` and a repinning `reset` read the
  files; `claim` reads them to check, writing nothing; `rebind` and the
  tracker's reads load the structure only, reading none. The pinned copy holds
  the texts, so every later method, the summary report, the studio's
  work-item page and a worker read the copy, never a file, and an edit to a file
  reaches new work items and a repin only. Beside the copy, outside its digest,
  are each value's file and digest (`sources`) and how the files were read
  (`includes`). `status` compares the sources with the files where the
  repository can be read, for work items that have any, and names each changed
  one.
- **The rules every reader keeps** (`repo_paths.ts`, on the constants of the
  studio's reference routes in `file_refs.ts`, #4938): relative to the
  repository, never leaving it (no `..` segment, no absolute path, a symlink
  followed to its real path must stay inside), never through `.git` or `.swamp`
  at any depth or in any case, a regular file of at most 256 KB. For
  an include, also UTF-8 text with no NUL, and not empty: the text becomes part
  of the pinned definition.
- **Workers read a snapshot.** A remote worker receives the factory's model
  definition, not the repository (its directory is an empty dispatch
  directory), and Seth wants remote starts to keep working. So the factory keeps
  a `snapshot` record: the digest of the definition as written (references, not
  texts; the definition only, so editing scenarios leaves it current) and each
  file's path, digest and text. Freshness is whether the sources changed, never
  an age. Every reader that can see the files brings it level and writes only
  when something differs: `validate`, the factory's `snapshot` method (a read
  method, so it takes no lock), and each `start` or repin in the repository
  (through `runModel`; a failed refresh only warns, since the start pinned the
  files). A worker's start is verified when a step before it on the serve took
  the snapshot and passed its version (`snapshotVersion`, which must still be
  the latest), or when it can ask the serve `SWAMP_SERVE_URL` names to refresh
  the snapshot first (a child `swamp workflow run @swamp/stagecraft/snapshot`,
  as a write's publish does). Otherwise it pins the latest snapshot taken for
  its definition, marked unverified with why, which `status` and the studio
  show; a snapshot for another definition, or none, is refused. Two refreshes
  at once write the same content, so the worst case is a duplicate version.
- **Measured** on swamp 20261119, a local serve and an enrolled worker: a method
  running on the worker can run the snapshot workflow through the serve and wait
  for it mid-method, before it writes anything, on a v2 and a v3 datastore
  (0.36 s and 0.39 s), and it reads the new version through `readModelData`
  straight after. In token mode a step gets no server credential (#4916), so a
  worker there needs the step before the start, or pins unverified.
- **The studio** gets each included file's text, or why it cannot be read, with
  the factory's model definition file, and resolves the definition in the page
  with the same code; its watch follows the included files too, so an edit to a
  prompt reloads the page as an edit to the YAML does. Inspect names the file
  beside each included prompt. A factory's digest covers the texts, so a
  changed prompt file marks a work item's pin older, as an edited YAML does. A
  remote serve sends no included texts; the page shows where each text is.
  In the field explorer (#4938) an included prompt's file fills its value's
  source slot, and a skill read from a file is listed by its path; a prompt
  that is a bare path stays a reference the explorer opens.

## Summary and metrics

**Decision.** Metrics are a pure function of the run record and its journal
(`_lib/engine/metrics.ts`), stored as a `metrics` record after every commit. The
`summary` method and the `@swamp/stagecraft/work-item-summary` report render the
same data as markdown (`_lib/engine/summary.ts`,
`extensions/reports/work_item_summary_report.ts`). One thing is newly recorded:
the `awaiting` journal event (`_lib/engine/awaiting.ts`), including a park at
the dispatch cap.

### Why a stored record, not only the report

swamp keeps a report's output for 30 days and five versions, and a report only
exists once something runs it. A team measuring its process needs every work
item, finished or not, over months. The `metrics` record has infinite lifetime,
is written on every commit with no trigger, and one `swamp data query` over
`name == "metrics"` returns it for every work item. It is derived, so it keeps
five versions and can always be rebuilt from the run.

It is written after the run record, in `committingStore`
(`_lib/engine/run_store.ts`). A crash in between leaves it one commit behind,
never ahead of the run; it names the `journalVersion` it was computed from, and
the next commit brings it level. A failed metrics write is logged, not thrown,
because the change it follows is already committed. A terminal work item has no
next commit, and one that has not committed since metrics were introduced has no
record at all, so the `rebuild_metrics` method rewrites the record from the run
whenever it is missing or behind, and writes nothing when it is level. Nothing
in it reads the clock: a stage or wait still running has a start and a null end,
so the same run always gives the same metrics.

### Why `awaiting` is journaled

A wait at a human stop starts when an exit becomes held only by a person, and
the journal did not record that moment. It could be replayed from the journal by
evaluating the gates at each step, but only with the gate code as it is at
replay time and only while every payload version it reads is still stored.
Neither is guaranteed, so every commit evaluates the exits instead and records a
change as it happens.

An exit is **held by a person** when it is not a global transition, its cycle
limit allows entry, every gate that is not a human approval passes (evidence a
person records still to come waits on a person too, so it does not disqualify
the exit), and either one of its human-approval gates is pending, or it is
manual and has gates, all passing, and the agent has no way out of its own. A conditional approval whose
`when` is false passes, so it is no stop.

The agent has a **way out of its own** while a non-manual exit is ready without
a pending approval, waits on a product the stage declares for the agent
(`artifact-exists`, `artifact-fresh`, `evidence-recorded`, or a cooldown
counting from one) that has not been recorded in this stage entry, or waits only
on cooldowns that will lift. A gate that fails on a product already recorded (a
`requireField` or `match` that does not hold, `findings-clear`, `findings-open`,
`max-cycles`, `cel`) leaves a decision, not work: the agent has recorded what it
records. So a manual `complete` whose gates pass from entry waits on nobody
while the agent works toward the merge evidence its `merged` exit needs; once a
failed merge is recorded, `complete` and `new-pr` wait on the person. A pending
or declined approval is not the agent's way either, so a gated manual exit
beside one waits too; the summary counts that time once (see "The metrics"). A
product of another stage cannot be recorded here, and evidence
`recordedBy: person` is not the agent's. A stage whose agent exits are gated
only by `cel` over data not yet recorded has no way out the engine can see: pair
the `cel` gate with an `evidence-recorded` or `artifact-exists` gate.

Excluded, on purpose:

- **A manual exit with no gates** (`recheck`, `revise` on stages other than
  `plan-review`) is a way back a person may always take. Counting it would make
  every stage a stop from the moment it is entered.
- **A global transition** (`abandon`) is an escape hatch, open everywhere.
- **A freshly declined gate** waits on rework, not on a person, until a product
  is recorded after the decline. Evidence a person records
  (`recordedBy:
  person`, such as their feedback) is not rework and does not
  count: after a declined plan and the person's feedback, only `revise` waits on
  them.
- **A conditional approval whose `when` cannot be evaluated** waits on a fix to
  the run data or the factory definition, not on a person.

A cooldown gate counts as passing from when it lifts; the event carries that
time as `readyAt`. Recording the product it counts from again restarts it, and
the new `readyAt` is a change: the wait so far ends (`cleared`) and a new one
starts when the cooldown lifts again. A commit whose run data cannot be read (a
payload failing its digest check) notes nothing, since the journal cannot take a
wrong event back; the next readable commit notes any change. Runs started before
the event existed have no waits rather than guessed ones.

**A park at the dispatch cap** is a stop too: once a dispatch is refused at the
cap, the work item waits on a person to grant a dispatch override. It is not
derived from the gates, and a refusal commits nothing of its own, so the refused
`dispatch` commits the park itself (`parkAtDispatchCap`): an `awaiting` event
with the exits already held plus `dispatchOverride` (the count, limit and grants
the cap had), whose actor is the caller who dispatched. It is written once; a
dispatch refused again while parked writes nothing. Every later commit in the
stage entry carries the hold forward, without a new event, while the cap still
refuses one more dispatch. The commit of a dispatch override drops it with a new
`awaiting`; so do the end of the stage entry and a reset, which start without
one. A park stands only for the grants it saw, so a grant whose commit could not
read the run data still ends it: the next readable commit drops it, and a
dispatch refused after that parks again. Reaching the cap alone parks nothing:
the last allowed dispatch may still advance the work item, so only a refused
dispatch is a stop.

The event is a new journal variant, so a run that holds one cannot be read by an
earlier stagecraft; `dispatchOverride` is the same kind of change. Before
go-live that is accepted: the upgrade is one-way.

### The metrics

Per era, and summed over every era:

| Metric       | Meaning                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| ------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Stage visits | Each entry into a stage: entered, left, duration, and the transition taken out (or `reset`). A terminal stage has no duration.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| Stage time   | Per stage, the time in finished visits, and whether a visit is still open.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| Rework       | Re-entries (entries into a stage after its first in the era), review rounds (versions recorded of each artifact the factory definition declares with `reviews`, using the currently pinned factory definition's links), declines, and rejected payloads.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| Waits        | From the `awaiting` event that adds an exit (or its `readyAt`) until an event drops it (`approved` or `declined` when a decision on one of its gates caused that, otherwise `cleared`), the work item moves on (`advanced`), or a reset. A park at the dispatch cap is a wait of kind `dispatch-override` (every other is `exit`), with no transition: from the refused dispatch until the hold is dropped (`overridden` when a dispatch override caused that, otherwise `cleared`, as when the commit of the grant could not read the run data and a later readable one dropped it), the work item moves on, or a reset. A wait still running has no end. The summary's time is the time covered by finished waits: waits at once count once. |
| Dispatches   | Per stage entry; retries are the dispatches after the first, not counting interrupted ones. How they ended: succeeded, failed, interrupted, open (no outcome, in the entry the work item is in now) or none (no outcome, in an entry it has left).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| Overrides    | Cycle and dispatch overrides granted, with their stage.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| Usage        | Tokens in total and by model (a dispatch's `totalTokens` when reported, else every part it reported added up), the input/output split and the cache read/write pair each over the dispatches that reported them (with the count, so not reported reads apart from zero), tool uses and reported duration, and dispatches without usage, by stage mode; per stage visit too, from the dispatches made in it, wherever their usage was recorded later. Always `attested: true`: the harness or whoever did the work reported it.                                                                                                                                                                                                                                                                                                                                                                                                                     |

A wait that would end before its cooldown lifted is not counted: the person
decided before the exit was ready. With `minApprovals` above 1, one wait stays
open until the gate passes.

The summary shows product versions and digests, never payload contents. Team
roll-ups are out of scope: they are a query over these records.

### The metrics record as a contract

**Decision (swamp-club #5526).** The `metrics` record is data others build on
(a swamp app, a report, a spreadsheet), so its shape is a schema with a
description on every field (`_lib/engine/metrics_schema.ts`). `metrics.ts`
takes its types from it, a test parses computed metrics against it, and
REFERENCE.md's field tables are generated from its descriptions, so none of
the three can drift. Within one `METRICS_SCHEMA_VERSION` fields are only
added; a rename, removal or change of meaning bumps it. Consumers read an
absent field as not known, since a record written before a field was added
lacks it until the next write or `rebuild_metrics`, which rewrites any stored
record that differs from the computed one (compared as canonical JSON, so a
level record is still left alone).

Usage is kept per stage visit as well as per era and item: a dispatch names
its era, stage and cycle, which name exactly one visit, so usage recorded late
lands on the visit that dispatched it. Cache tokens are a second optional pair
beside the input/output split, with `inputTokens` the uncached input, so the
four parts are what a price table charges for; every sum carries the count of
dispatches (or, per model, records) it covers, the pattern the split already
used, so a consumer tells not reported from zero. Stagecraft records tokens,
never prices.

## The design view

**Decision.** `designView` (`_lib/engine/design_view.ts`) derives, once, what
the studio shows of a factory definition: its stages with their handoffs (work
mode, what it calls (as written), skills, injected context, let values and
passAsInputs, result evidence, prompts) and products, each transition's gates in
words, the human stops, the loops back, and the graph analysis's findings with
their traces. The studio bundles it and draws from it rather than re-deriving
the graph. It is pure and reads no clock, so the same factory definition always
gives the same view.

**Descriptions, not comments.** The factory definition, its stages, transitions,
gates, work, artifacts and evidence each take an optional `description`, and the
studio shows them. A description is for the factory definition's authors: no
engine path sends one to whoever does the work, which gets `systemPrompt`,
`command` and `constraints` (`dispatch_test.ts` pins this). On a `workflow` or
`behavior` stage, the one doing the work is the call, and it gets only its
inputs: the rendered `systemPrompt` is in the dispatch packet for the driver,
as its instructions for running the call and recording the result. Factory
definition files carry no YAML comments: agents rewrite the YAML, which drops
them, and the read-only studio shows descriptions, not comments. A note inside
a payload schema uses JSON Schema's own `description` or `$comment`.

**It shows what `validate` refuses.** Graph errors do not stop the view: it
carries every finding, and the studio is where an author sees them, with each
trace walked across the graph.

**Loops back.** A real process has many rework edges, and drawn all at once they
bury the main line, so each transition says whether it closes a cycle. It does
when a depth-first walk along stage transitions (from the initial stage, then
from any stage it never reached, in document order) meets its target on its
current path. Leaving those out leaves a graph with no cycles in which every
stage keeps the edge it was entered by, so leaving out loops never strands a
stage. A global transition is never a loop back.

**Human stops.** A manual transition and a human-approval gate without `when`
are human stops. A human-approval gate with `when` is a conditional one, shown
with its condition, because the graph analysis treats it the same way: it may
not apply.

## The studio server

**One page, two hosts (swamp-club #5272).** The studio page is a swamp app,
`@swamp/stagecraft-studio` (`extensions/apps/studio`), and `serve` hosts the
same page for repos with no dashboard. The page reads only through swamp app
requests: `data.query` for work items and tickets, `model.search` and
`model.get` for factories and the models they name, `file.read` and
`file.list` for the definition file, the files it names and the repo theme.
It answers its own `/api` routes in the browser with this server's router
(`routeStudioRequest`) over dependencies that send those requests
(`studio/src/broker_source.ts`), so the dashboard and `serve` answer each
route the same way. In the dashboard the requests go to the app broker; under
`serve` they go to `POST /request`, which answers them from the method context
with the same reply shapes (`studio_requests.ts`). `serve` has no sign-in, so
it answers only what its old routes did: stagecraft's own models and records
(each predicate must parse alone and is joined to a model-type check), the
trackers factories name, and files under narrower patterns (no `**/*.md`; a
prompt file only by the exact path a factory names). For files it keeps the
app's own rules (`studio_app_files.ts`, mirroring swamp's `repo_files.ts`: the
app.yaml patterns, `.git`, `.swamp*`, the root's `vaults/` and secret-looking
names never served, real paths inside the repo, regular files, 2 MiB). The
page polls: the work items' watch ticks on swamp's data-change feed in the
dashboard (live under serve, polling on the local dashboard) and every 3 s
under `serve`; the factory list, definition files and theme are read again
every 5 s while the page is visible, each file only when its size, time or
digest moved. The `/api` GET routes and the event stream below still answer,
but the page no longer uses them; they go when `serve` is retired.

**Decision.** The studio is a model type of its own, `@swamp/stagecraft/studio`
(`extensions/models/engine/studio.ts`), with one instance per repo and one
method, `serve`. `serve` runs a web server on 127.0.0.1 (port 0, a free one,
unless `port` says otherwise), logs its URL, and runs until swamp aborts the
method on Ctrl-C (`ctx.signal`). The page lists every factory in the repo and
shows its model definition file, which holds its definition and saved scenarios
(#2884), reloading it as it changes (`_lib/engine/studio_server.ts`,
`studio_watch.ts`, `studio_serve.ts`). What the page shows is in "Design mode".

**Its own type, not a factory method.** One studio covers every factory in the
repo through a picker, rather than one server per factory. It finds the
factories with the definition repository's `findAllGlobal`, and each one's file
with the repository's `getPath`, which answers from the path the listing just
cached; it is only called on a definition that listing returned. swamp skips a
model definition file it cannot parse, such as one an agent has left mid-edit,
so `serve` remembers the factories it has listed: one swamp now skips stays
listed, with its file, while that file is there and no factory listed now claims
it, and the page shows why the file does not parse (#2889). A file swamp keeps
outside the repo (a managed-config datastore) is shown by its absolute path. It
takes only its own instance's lock, which `serve` holds while it runs, and never
a factory's, so `validate` and `start` run while it is open.

**Read-only.** The studio views; it never writes (Seth, 2026-09-30: edits come
from the agent, and people do not create or edit factory definitions by hand).
The agent writes the factory's model definition, and the page reloads it. Every
route is `GET`; any other method gets 405. No route writes a file or runs swamp,
a shell or a method, except that a studio reading a remote serve runs swamp's
read commands against it (below).

| Route                                                  | Returns                                                                                                                  |
| ------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------ |
| `GET /`, `/assets/<file>`, `/favicon.ico`              | the page; `/favicon.ico` answers with its icon                                                                           |
| `GET /api/factories`                                   | every factory, with its model definition file                                                                            |
| `GET /api/factories/<factory>`                         | that file: path, text, digest                                                                                            |
| `GET /api/factories/<factory>/refs/<stage>/<field>`    | the repo file that stage's prompt field names (systemPrompt, command or constraints): path, text                         |
| `GET /api/factories/<factory>/skills/<name>`           | a skill the factory lists, from the repo: path, text, and any other places it is                                         |
| `GET /api/events`                                      | server-sent events when a watched file changes, or a watched set of work items                                           |
| `GET /api/work-items?factory=<factory>`                | the Board's card for each work item of the factory, and what could not be read; `&parks=later` leaves cycle-limit parks  |
| `GET /api/work-items/<key>`                            | one work item: its run, pinned definition, status and readiness, and its ticket; `?payloads=1` adds its product payloads |
| `GET /api/work-items/<key>/ticket`                     | the work item's ticket as its tracker instance last recorded it: content, comments and lifecycle entries, relations      |
| `GET /api/tickets?factory=<factory>`                   | the Board's ticket columns: the factory's tracker's open tickets with no work item, and the claimed ones not started     |
| `GET /api/tickets/<factory>/<id>`                      | one ticket on the factory's tracker, as the Ticket tab reads a work item's                                               |
| `GET /f/<factory>/{design,simulate,board}`, `/w/<key>` | the page, at each view's own address                                                                                     |
| `GET /f/<factory>/ticket/<id>`                         | the page, at a ticket's address                                                                                          |
| `GET /assets/theme.css`                                | the repo's studio theme, as the studio rewrote it from what it accepted; empty with no theme                             |
| `GET /assets/theme-fonts/<n>.woff2`                    | the theme's font number `n`, by index, never by a path                                                                   |
| `GET /api/theme`                                       | the theme report: what applies, what was ignored and why, the contrast warnings, and the digest the page reloads by      |
| `POST /request`                                        | the page's swamp app requests (`data.query`, `model.search`, `model.get`, `file.read`, `file.list`), as the dashboard answers them |

The page reads the definition at `globalArguments.definition` in that text and
the saved scenarios at `globalArguments.scenarios`; there is no scenario route
or scenario event.

**Files a definition names** (swamp-club #4938, `studio_refs.ts`,
`file_refs.ts`). A request still names a factory, never a path. The server
reads the factory's model definition file as it is now and serves a file only
when the definition names it: a prompt field whose whole value is one
repo-relative path with an extension (`constraints:
agent-constraints/planning-conventions.md`), or a skill a stage lists. A skill
is only a name, which the agent's harness resolves wherever its skills are
installed, so the studio looks in the repo only, for any agent: the Agent Skills
layout `skills/<name>/SKILL.md` at the root and under each top-level dot folder
(`.agents`, `.claude`, `.codex` and so on), first match shown and the others
named (Seth, 2026-11-20: not Claude-specific, repo only). Every symlink is
followed, and the file must land in the repo outside any `.git` or `.swamp`
folder (at any depth, in any case), be a file, be at most 256 KB (checked
before it is read), and be text; otherwise the route says why. A studio
reading a remote serve reads no files, so these routes say so there.

**A studio theme** (swamp-club #4939, `studio_theme.ts`,
`studio_theme_tokens.ts`, `studio_theme_watch.ts`). A repository's studio can
take one theme, a CSS file the studio's `theme` global argument names. The
studio reads it with a strict parser of its own: `:root` and
`:root[data-theme="light"|"dark"]` blocks of the theme tokens, and
`@font-face` rules for woff2 files in the repo. Every value is checked by its
token's kind and written back from what was parsed, never copied, so
`/assets/theme.css` holds nothing a theme wrote but accepted values; anything
else is dropped, with its line, into the report. The theme file and its fonts
are read with the refs routes' rules (`repoFileAt`: in the repo, outside `.git`
and `.swamp`, symlinks followed, size checked before reading: 64 KB for the
theme, 2 MB a font, 16 faces), and a font must start with the woff2 signature.
Fonts are served by index under a face name of the studio's own, so a theme
cannot shadow a bundled face, and each role's built-in stack follows the
theme's names. Colours are emitted as `light-dark()`, filling a mode the theme
leaves out from the built-in value, so the light, dark and system switch is
unchanged; other per-mode values go under the `data-theme` rules and a
`prefers-color-scheme` rule for the frame before `app.js` runs. `serve` reads
the theme at startup and again when a watched file changes (both serve modes;
a remote studio uses the local repo's theme), logs the report, and sends a
`theme` event, on which the page reloads the stylesheet under a new query.

**Work items are read through swamp's data query** (`ctx.queryData`,
`_lib/engine/work_item_reads.ts`), never from files, so the Board works
whatever datastore holds them. One query reads the latest run record of every
work item whose `attributes.factory` is the factory; one more reads their pinned
definitions, each accepted only when its digest is the one the run recorded
(`checkPinned`), with the exact pinned version read for a run whose latest copy
is another. The route sends a card per work item, only what the Board shows:
where it is, since when, whether a person holds it (from the stage entry's last
`awaiting` event), and what parks it. A cycle-limit park is not recorded in the
run, so it is worked out: an exit whose cycle limit refuses entry and whose
gates all pass, checked through a read-only store over the same query, and only
for items with such an exit. Every value put in a predicate passes `safePart`
first.

**The products those checks read are read in a batch** (swamp-club #4799). On a
remote serve each query is one paced swamp command, 20 a minute, so one query
per product version, repeated for each closed exit, kept a real factory's Board
from loading. `prefetchPayloads` reads the latest copy of every product the
items with a closed, gated exit index, in one query of `modelName in [...] &&
name in [...]` (swamp gives latest versions unless a predicate names a
version), then reads by exact version, in one more query of
`(modelName == k && name == n && version == v) || ...`, each ref whose latest
copy is another. Each query names at most `BATCH_SIZE` work items or versions.
`cachedStore` answers the gate checks from that batch, falls back to the single
read for what it does not hold, and keeps every answer, so each further exit
reads nothing. The work-item page reads its products, and with `?payloads=1`
every version its journal records, the same way. `?parks=later` answers without
those reads: a card that needs them has `parksPending: true` and only its
dispatch-cap park, which reads nothing. The page asks for it on a first look at
a factory's Board, shows it, then reads in full; a refresh after a change
reads in full once, so the poll costs no extra command. The factory's
`waiting` method always reads in full.

**The factory's `waiting` method gives the Board's answer without the studio**
(swamp-club #3297; `_lib/engine/waiting.ts`). It keeps the cards the Board
marks waiting or parked, made by the same `readBoard` code, so a script and the
page cannot disagree. The reads live in `work_item_reads.ts`, apart from the
studio's poll (`studio_work_items.ts`), so the factory model imports none of the
studio's server; rule 8 of `boundary_test.ts` holds it there. The answer is
written as the factory's `waiting` record, not only logged, because swamp's
`--json` output carries a method's records and not its log, and that is what a
script or a `--server` caller reads. A record is a copy of one moment, while a
cooldown can lift with nothing written, so it carries `asOf` and `recheckBy`,
the next lift on an exit only a person will then hold. Nothing about waiting is
stored on the work items: it is worked out at read time. The method is a read:
swamp takes no lock for it, though it writes its record.

**One work item** (`GET /api/work-items/<key>`,
`_lib/engine/studio_work_item.ts`) is read through the same query: its latest
run record (only one whose own key is the key), its pinned definition at the
exact version the run names, checked by digest (not the factory's every pin, as
the Board reads them), and its ticket from the tracker instance's `issue-<id>`
record (only one whose `tracker` is the run's tracker kind, as the run's own key
is checked). With `?payloads=1`, the page's Scenario tab also gets every product
version the journal records, each checked against the recorded digest (null when
no stored copy matches); a live re-read leaves them out, and the tab asks again
only when the journal has grown. Its status comes from `status_view.ts`, the
code the `status` method prints from, over a read-only store on the query, with
the transition readiness it was built from, so the page shows the engine's own
messages and never evaluates a gate itself. A key that fails `safePart` is a 404
before any query, and only a key that has a work item is watched; a run that
does not parse, or a pinned copy that fails its digest, is a 422 with the
reason. The answer's shape is `studio_item_types.ts`, which imports types only
from modules the page already bundles.

**The ticket** (`GET /api/work-items/<key>/ticket`,
`_lib/engine/studio_ticket.ts`, #2969) is the Ticket tab's: the work item's
ticket as its tracker instance last recorded it, read through the same query (a
record counts only when its `tracker` is the run's tracker kind, since a query
is not limited to this repository's namespace). For an external tracker that is
the `issue-<id>` snapshot `fetch_issue`, `claim` or `create` stored, now with
the ticket's description, labels, assignees, times, and its comments and
lifecycle entries (`activity`); for the built-in tracker it is the ticket record
with its `comment-` and `entry-` records. A comment or entry whose id the
instance's delivery ledger records is marked as stagecraft's; a relation names
the newest work item, in any factory, whose run has that ticket in its
`externalRefs` on the same instance. The answer is `none` (the run names no
ticket), `missing` (the instance has no record of it), or the ticket; a record
that does not parse is a 422. It calls no tracker and resolves no credential:
the engine does not import tracker code ("The seam"), so it parses the records
with its own schemas, and the page never contacts Linear or the Lab either. A
newer copy comes from running the tracker's `fetch_issue`; the tab says when its
copy was recorded. Because the read is local, there is no cache: the tab reads
when it opens and on Refresh, and no poll watches it.

**Tickets with no work item** (`GET /api/tickets?factory=<factory>`,
`_lib/engine/studio_tickets.ts`, swamp-club #3828). Before the first stage the
Board has a **Not started** column: the open tickets on the factory's tracker
that no work item has taken. A **Claimed** column, shown when asked for, holds
those `claim` reserved a key for whose `start` has not run; claiming is a step
on the way to starting, so it is hidden by default. Opening either card goes to
the ticket's page, `/f/<factory>/ticket/<id>`, which shows the ticket as the
Ticket tab does (`GET /api/tickets/<factory>/<id>`, the same read) and the
`@swamp/stagecraft/claim` command for this factory.

- **Which tracker.** The instance the factory's `tracker` argument names, as
  validate and start resolve it, read through the definition repository (or
  `model get` on a remote serve). Only the built-in tracker is read for now;
  for any other the route answers `supported: false` with the reason, and the
  Board shows no ticket columns. Every factory bound to an instance shows the
  same queue: a ticket has no factory until it is claimed.
- **What is open.** A built-in ticket in the instance's first status, where
  `create` files it: the first of its `statuses` argument, or `open`, the
  tracker's default, which the engine keeps its own copy of
  (`BUILTIN_FIRST_STATUS`) and `kinds_test.ts` keeps equal to the tracker's. A
  ticket moved off it by hand with no work item is not shown. A `statuses` the
  studio cannot read (a swamp expression, say) is reported, and no ticket is
  called open.
- **What has a work item.** Every run bound to the instance is read and matched
  by `externalRefs`, as the Ticket tab's relations are, so a work item started
  without `claim` counts too, and the instance's `ticket-<id>` claim records say
  which are reserved. A ticket whose newest work item is active is on the Board
  already and is left out. Of the open ones, one whose reserved key has no run
  is Claimed, and the rest are Not started, naming the work item that finished
  if there was one; a claimed ticket closed by hand before it started is in
  neither. A claim's run counts only while it still names the ticket: a
  retarget moves the work item and leaves the old ticket's claim naming it.
- **Read, never called.** Like the Ticket tab, the route reads the records the
  tracker instance keeps, through the data query; a record that does not parse
  is listed as a problem rather than dropped. The card shows the display id,
  title, type, how long since it was filed, and its relations in words
  ("blocked by ts-2 · parent of ts-3"); the ticket page links each related
  ticket to its work item or its own page.
- **An external tracker later.** Records are read by `origin`, so a Linear
  backlog needs only a snapshot of each open ticket on the instance, written by
  a tracker-side read the studio does not make; the column and card stay as
  they are. A snapshot's status is the tracker's name, so what counts as open
  would come from the instance's `statuses` map.
- **Live.** The page watches the instance's `issue` and `ticket` records, and
  every work item's run, since a work item started in another factory on the
  same tracker takes its ticket off this factory's columns too; it hears
  `{"kind":"tickets","factory":...}`. It reads the tickets with the work items
  whichever changed, since a `start` writes only a run. Where they are read
  from is watched too: the factory's `tracker` argument and the instance's
  `statuses` are model definitions, not records, so each poll works the source
  out again and tells the page when it differs. On a remote serve that reads
  the model copies the poll has just refreshed, so it costs no extra call.

**Live updates by poll.** Run records may be in S3 or GCS, not files a watch can
follow, so while a page has a board open, `serve` reads each watched set's
`[modelName, version]` pairs every 3 seconds, a projection rather than whole
records, and sends `{"kind":"work-items","factory":...}` when the set changes. A
work item's page is watched the same way, by its key, and hears
`{"kind":"work-item","key":...}`. The first ask reads where the set stands, so
no change after it is missed. A set not asked for in five minutes is dropped;
the page reads the board again every two minutes, and on returning to a hidden
tab, which keeps it alive.

**Addresses.** Each view has its own path (`/f/<factory>/<view>`, `/w/<key>`,
`/f/<factory>/ticket/<id>`),
which the server answers with the page and the page routes by
(`studio/src/route.ts`), so a view can be reloaded, bookmarked or shared, and
back and forward move between views.

**Where you are** (#2969). The bar's views are links, one tab stop each, to
those addresses; the one shown carries `aria-current="page"`, and a work item's
page marks Board, which it is under, `aria-current="true"`. Until a factory is
picked only Design has an address; Simulate and Board are `aria-disabled`. A
ticket's page marks Board the same way. The work-item page opens with a
breadcrumb, "Board › <key>", its key
`aria-current="page"`, and every route sets the browser tab's title, most
specific first ("blog-12 · Board · blog · Stagecraft Studio"; `titleFor`).

**Security posture.** Any page in any browser tab can send requests to
localhost, so the server trusts nothing a request says about where it came from,
and reveals only files the local account can already read.

| Threat                                       | Control                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| -------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Another machine on the network               | Binds 127.0.0.1 only; a reverse proxy or tunnel the person runs reaches it only at the `publicOrigin` `serve` was given                                                                                                                                                                                                                                                                                                                                                                                                                      |
| DNS rebinding (a hostile name for 127.0.0.1) | `Host` must be `127.0.0.1:<port>` or `localhost:<port>`, or the host of `publicOrigin` when `serve` was given one. A hostile name names itself in `Host`, so it is refused unless it is that configured name, whose DNS the person controls                                                                                                                                                                                                                                                                                                  |
| Another website reading responses            | A request carrying `Origin` must carry the server's own: `http://<Host>` for a loopback `Host`, or exactly `publicOrigin`, scheme included (a public `Host` does not vouch for `http://<Host>`, and `X-Forwarded-Host` is never read); a `Sec-Fetch-Site` other than `same-origin` or `none` is refused, except a person opening `/` itself from a link (a top-level document navigation, which the linking page cannot read); no CORS header is ever sent; `Cross-Origin-Resource-Policy: same-origin` and `nosniff` stop no-cors embedding |
| Reading other files (path traversal)         | A request names a factory, never a path. The only file read is the one swamp's definition repository gives for that factory's model definition                                                                                                                                                                                                                                                                                                                                                                                               |
| A query changed by a crafted name            | A factory must be one the repo lists, and every name put in a data-query predicate passes `safePart` (letters, digits, `.`, `_`, `-`, no `..`), so no quote or operator reaches the predicate                                                                                                                                                                                                                                                                                                                                                |
| Scripts from elsewhere                       | CSP `default-src 'self'`, no inline script or style; the fonts are bundled                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| A theme that restyles or loads from outside  | The theme file is never served: the studio writes `/assets/theme.css` from values it parsed and checked by kind (no selectors but `:root`, no properties but theme tokens, no `url()` outside `@font-face`, no `@import`, `calc()`, `!important` or escapes, nested functions bounded); a font is a woff2 file in the repo served from the studio's own origin by index; the CSP is unchanged                                                                                                                                                  |

There is no token or cookie: nothing is written, and the files are ones the
local account can already read. **If a write route is ever added**, it needs the
design from the studio proposal first: a one-time token exchanged for an
`HttpOnly`, `SameSite=Strict` cookie, a custom header on every call, and a write
that carries the digest the page loaded and is refused on a mismatch.

**Behind a reverse proxy** (swamp-club #3226). Reaching the studio from another
machine goes through a proxy or tunnel the person runs, and the loopback checks
refuse both shapes: a proxy that rewrites `Host` to loopback (Traefik
`passHostHeader: false`) leaves the module script's `Origin` naming the public
site, and a tunnel that forwards the public `Host` (Cloudflare Tunnel) fails the
`Host` check. `serve` takes an optional `publicOrigin`, such as
`https://studio.example.com`: its host is accepted as `Host` and it alone as a
public `Origin`. It is an explicit argument, visible in the run, rather than an
environment variable or trust in `X-Forwarded-Host`, which any client can send.
A browser sets `Origin` itself, so another site's page cannot claim it, and the
`Sec-Fetch-Site` check still refuses cross-site loads. The studio still has no
authentication (Seth, 2026-10-11): it changes nothing, but anyone who reaches
the public origin reads every factory definition and work item, so `serve` logs
a warning saying so and access control belongs in the proxy.

**Under a path prefix** (swamp-club #4227). A proxy that publishes the studio
under a path, such as `https://tools.example.com/_stagecraft`, broke the page:
its files, API calls, event stream and addresses were all root-absolute.
`serve` takes an optional `basePath`. The server answers each route with or
without the prefix (`localPath`), so a proxy that strips it and one that passes
it through both work, and it serves the page with its file URLs under the
prefix and a `stagecraft-base` meta tag naming it (`pageAt`). The page reads
the tag once at startup (`setBasePath`): `routeHref` puts the prefix in front of
each address and `parseRoute` takes it off, and every API call and the event
stream go through `served`. A meta tag rather than `<base href>`, since the
CSP's `base-uri 'none'` stays. Without `basePath` the page is served as built
and every path is as before.

**Reading a remote serve** (swamp-club #3363). To see a deployed factory, the
studio runs on the operator's machine and `serve` takes an optional `server`, a
`swamp serve` URL, instead of running on the serve itself (which held a method
open there, needed cluster access to reach its loopback port, and might not hear
a cancel). With it, the studio reads that serve and not the repo, through
swamp's own read commands with `--server` (`studio_remote.ts`): `model search`
lists the factories, `model get` gives each one's model definition, and
`data query` stands in for `ctx.queryData`, so the Board, work-item and Ticket
routes are unchanged. Each command carries the operator's login and grants, and
swamp resolves the credentials, CA and extra headers itself. The command is the
swamp binary running the method (`Deno.execPath()`), never a `swamp` found on
`PATH`.

`behavior get`, not a method run, gives the definition (Seth, 2026-10-15). On a
scratch serve both took about 0.7s, almost all of it starting swamp, but a
method run on every poll writes output and report data on the serve, takes the
factory's lock, needs a run grant, and needs a stagecraft new enough to have the
method; `model get` is a plain read. It gives the definition as data, so the
page gets YAML written from the fields of a model definition file (the type's
methods, argument schema and staleness that `model get` adds are left out), and
the server file's comments and layout are not shown. A factory name starting
with `-` is never passed to `model get`, which would read it as an option; it is
listed with an error.

Nobody iterates on a deployed factory's definition, so a remote studio watches
no files and polls slowly: the factory list, the definitions the page opened,
and the work items it watches, one poll at a time. Each read starts swamp, so it
polls only while a page holds the event stream (swamp-club #3658): the first
page after a quiet spell gets a poll at once, and the last to leave stops it.
Polls run every 15 seconds, doubling to 60 while a poll tells the page nothing,
and back to 15 on a change. Each swamp command opens its own WebSocket, and
serve allows 50 per source IP a minute (#3399), a budget everyone behind one NAT
address shares, so every remote read, the poll's and the page's, goes through
one paced runner (swamp-club #3906): one command at a time, a page's read ahead
of the poll's, a read already waiting or running shared by whoever asks again,
and at most 20 commands started in any minute (failed ones count). When swamp
says serve rate-limited it, no command starts for 60 seconds, every read in
that time is refused with the same message (logged once), and the next poll
waits it out; the first clean poll after reads it refused sends the page a
`readable` event, so a board or list it could not read is read again. swamp
gives a rate limit no error code yet, so its message is matched until #3963. One
long-lived connection instead of a command per read also waits on #3963. The factory
routes answer from the last poll's reads, so a page load starts no swamp command
once a factory has been read. A failed poll keeps the last reads and is logged
once. The first read happens before the server binds, so a wrong URL, no login
or no grant stops `serve` with swamp's message. `server` and `publicOrigin` are
refused together (Seth, 2026-10-15): the reads carry the operator's identity, so
a remote studio stays on loopback and is never published through a proxy.

**Live reload.** The file watch (`Deno.watchFs`) covers the directory of each
factory's model definition file, so an agent's write by rename is seen. Every
watch is one level deep, on the directory of a path the definition repository
gave. It follows the factory list each time the page reads it, one refresh at a
time so a slow one never wins over a newer list; a refresh that fails keeps the
old watches and the next one retries. swamp says nothing when a factory is
created or removed, so `serve` reads the factory list again every three seconds,
and a change sends `{ kind: "factories" }`, on which the page lists them again;
when the selected factory has gone, the page says so and shows the next. The
watch drops paths nobody asked about, coalesces a save's several events, and
sends `{ kind: "definition", factory }` to every open event stream. Deno's
server waits for open responses when it stops, so the event streams close on the
same signal. A watched directory deleted and made again leaves its watch silent,
so each watched directory is known by its inode too: the next list closes the
old watch, waits for it to end (Deno keeps one watch per path, and a new one
opened before the old has closed sees nothing), watches the new directory, and
sends `definition` for each factory in it, as it does for a factory whose file
newly resolves. Nothing is sent for a change while the page's event stream is
down, so the page lists the factories and reads its definition again when the
stream reconnects.

**The page is embedded, not beside the module.** The page's source is
`studio/src/` (Preact with signals, grown from the prototype; its tokens follow
swamp-club's HUD style) with the fonts in `studio/fonts/`.
`deno task build:studio` bundles it with `deno bundle --platform browser` and
writes every served file into generated modules beside the engine, which `serve`
serves from: the script in `_lib/engine/studio_asset_app.ts` and
`studio_asset_app_2.ts`, the fonts in `studio_asset_fonts.ts`, and the HTML and
CSS, with the map of them all, in `studio_assets.ts`. A model added as an
extension source runs from swamp's bundle directory (`.swamp/bundles/<hash>/`),
so nothing beside the source module can be found from `import.meta.url`, and
`ctx.extensionFile()` needs a manifest. Embedding works the same before and
after go-live, and it stays after go-live too: an embedded page is served the
same way from source, from an installed package and on a remote worker, with no
dependence on how swamp lays out or ships an extension's files.

**Fresh by digest.** `studio_assets.ts` records a sha256 of the build's inputs,
and `studio_assets_test` recomputes it, so a stale page fails the unit tests.
The inputs are `studio/src` (its tests aside), `studio/fonts`,
`studio/build.ts`, the engine modules the page bundles (`ENGINE_INPUTS` in
`build.ts`), and `deno.json` and `deno.lock`, which pin the packages in the
bundle. So a change to one of those engine modules needs
`deno task build:studio` in the same change (accepted 2026-09-30). Text inputs
are hashed with LF line endings, so a checkout that writes CRLF gives the same
digest. Rebuilding and diffing would depend on the Deno version that bundles,
which verification does not pin. `build.ts` refuses to build when the bundle's
graph differs from the inputs: a local module outside `studio/src` and
`ENGINE_INPUTS`, an engine module missing from the list or listed but not
imported, or a remote module that is not an exact npm or JSR version.
`studio_assets_test` also compares `ENGINE_INPUTS` with a walk of the import
lines (it may only read, so it cannot run `deno info`), so an engine import
added without a rebuild fails the tests too. The same test keeps every generated
module under 800 KB, well under the registry's 976.6 KB file limit. The script
is the one to watch: 670 KB with Design mode, 737 KB with Simulate mode and 774
KB with the work-item page's Ticket tab, most of it zod, cel-js and the yaml
packages the engine and page need. If it nears the limit, the next step is to
store it gzipped and serve it with `content-encoding: gzip`, about a fifth of
the size.

## Design mode

**Decision** (swamp-club #2807). The studio's Design mode shows one factory
definition on one screen, and runs stagecraft's own checks on it in the browser
every time the file changes. It never edits: the agent writes the file, and the
page hands the agent a reference to what a person is looking at.

**The engine in the page.** `studio/src/model.ts` reads the file's text with
`@std/yaml`, as `validate` reads the file, so the page shows what `validate`
would; checks it with `DefinitionSchema`, keeping each issue's path; then runs
`analyzeDefinition` and `designView`. The engine is imported by relative path,
never copied. The `yaml` package parses the same text again only for positions,
so a document path (`stages.2.transitions.0`) maps to a line, falling back to
its nearest parent that exists. The server's CSP forbids eval, so the page sets
zod's `jitless` before the engine loads (`jitless.ts`); otherwise zod's probe
for eval logs a violation on every load.

**The layout** (`layout.ts`, from the prototype). One row per tracker status: a
stage's `tracker.status`, else the status its enter entry sets, else its latest
predecessor's in flow order. Columns follow the longest forward path from the
initial stage, loops left out. Each exit is a port on the right of its tile,
with a pip per gate, gold where a person decides. Edges are orthogonal and run
through the channels between columns and rows, one track per edge per channel,
forward edges nearest the tiles. Each edge enters its target at a point of its
own on the tile's left side: ports sit halfway down an exit row and entries on
the row lines, so an exit leaving one tile never runs along an entry into the
next, and the tile grows when it has more entries than rows. Global transitions
leave one ANY STAGE tile. The layout is pure, and the tests check, on every
example definition, that no two edges overlap, no edge passes through a tile,
every edge has its own port and entry, and the same definition gives the same
layout.

**Across or down** (swamp-club #3380). The same lanes, flow and tiles can be
drawn down: each lane a column, side by side, its stages stacked in flow order,
the labels at the top. Tiles keep their ports on the right. An edge from the
same lane, or a lane to the right, enters its target on the right side, so a
step down a lane runs straight down the channel beside it; one from a lane to
the left enters on the left; and in each channel the right-side entries take
the tracks nearest the column, so no two entries at one height run along each
other. The tests check both orientations against the same rules. Across fits
the pane both ways; down fits its width and scrolls down. On auto, the default,
a pane draws down when across would fit below 75% and down fits better, and
goes back across only at 85%, so a resize near the line does not flip it; the
zoom is fitted again only when the orientation changes, so a resize keeps a
person's zoom. A pane hidden while mounted measures nothing, so it keeps its
orientation until it is shown (swamp-club #4312). A toggle in the graph's
tools picks across, down or auto, kept per browser. Cues at the pane's edges name the stages scrolled out of view.

**Selection by identity.** A document path is positional, so when the agent
inserts a stage or an exit, the same path names something else. The page holds
the selection by what it is (`selection.ts`): a stage by id, an exit by its
stage and name, a finding by code, stage and message. Gates have no names, so a
gate is its type, the name it is about (the artifact, the approval id, the
evidence, the stage of a max-cycles gate, a cel gate's expression), and which of
the gates sharing those it is. After each reload the path is found again; a
target that is gone falls back to its exit, then its stage, then nothing. Gates
were not given names: most already have a natural key, and a field every
definition must carry was not worth it for this.

**Copy reference** (`reference.ts`). Every stage, exit, gate and finding has a
button, and `c`, that copies one plain line: the factory's model definition
file, the document path in it, and a readable name, plus the code and message
for a finding. For example
`models/@swamp/stagecraft/factory/team.yaml globalArguments.definition.stages.2.transitions.0 (exit submit: plan → review)`.
Inside the page, paths stay the definition's own (`stages.2`), as the engine's
findings give them; only the source positions and the copied line carry the
`globalArguments.definition` prefix. That is the whole hand-off: no chat, no
request form.

**Changed marks** (`changes.ts`). Each stage, and the global transitions as ANY
STAGE, has a fingerprint of its parsed spec. The browser keeps, per factory in
`localStorage`, the fingerprints it last showed. A stage counts as seen when it
is selected, or on Mark all seen; the first visit records a baseline and marks
nothing. Storage that throws (private windows) only means the marks last as long
as the page.

**The field explorer** (swamp-club #4938; `field_explorer.tsx`,
`field_rows.ts`, `schema_outline.ts`). Inspect shows a stage as every field the
definition schema allows for its work mode, in groups (identity, work, prompts,
products, exits, limits, on the ticket). Each field shows its value, or its
default marked as the default, and says whether it is required. Fields the
stage's mode refuses are left out and named in one line; fields left out with
no default are folded behind one line per group, so a stage reads as what it
sets. Exits stay cards, with their gates' config as rows.

Clicking a field's name opens a box saying what the field does, its default,
its allowed values and the modes it belongs to. Clicking a long value (a
prompt, a JSON Schema) opens the same box with the whole value: a schema as a
list of its fields, with types, required marks, descriptions and constraints,
nested for objects and arrays, rather than its source. A product's schema row
shows what its payload is checked against: a findings artifact with no schema
shows the built-in findings contract, marked built-in, and the evidence entry
that restates the stage's resultEvidence the built-in outcome contract. A
prompt field that names a repo file, and each skill, opens the file itself in
a wider box that scrolls (see "Files a definition names"). Prompts, skills and
markdown files are drawn as markdown by the page's safe renderer
(`markdown.tsx`, now with tables): elements, never an HTML string, a skill's
front matter shown as its fields, with a switch to the exact source.

**Flow and findings** (`flow.ts`). A stage's injected products and the
products its let values read say which stages record them, and each product
card lists what reads it: an inject, a gate (on which exit), a let value, a cel
gate or an approval's `when`, a review link, a ticket entry. Each stage or exit
named is a link that selects it, so a person can follow a product through the
factory. Uses are grouped by stage, each stage named once, and one kind of
gate on several exits is one use naming each exit. A stage's resultEvidence
is drawn among its products, marked as recorded through
`work.resultEvidence`, though no evidence entry lists it: the stage records it
all the same, against the built-in outcome contract (Seth, 2026-11-20: a
stage's products are its artifacts and evidence, wherever they are declared). The graph analysis's findings judged from the stage head its explorer,
each opening its trace. The field box carries **Copy reference**, which names
the field's path in the file (`globalArguments.definition.stages.0.work.constraints`),
and **Show in source**, which opens the Source tab on its lines. The box sits left of the
panel, over the graph, level with the row that opened it; on a page too narrow
for that it goes across the page. Nothing changes on hover (Seth, 2026-11-20:
descriptions shown on hover and focus made exploring noisy and unstable); the
**Describe every field** toggle shows every description under its field at
once. A prompt's row has a slot for the file it came from (swamp-club #4937
fills it). Keyboard: the field names are one tab stop, Up, Down, Home and End
move between them, Right and Left move along a row's buttons (a value that
opens, each skill, each stage an input comes from), Enter opens the box and
moves focus into it, and Escape closes it and returns focus. A busy stage had 28
field names, and 46 tab stops in all before they became one.

**Field descriptions live on the schema.** Each field in
`definition_schema.ts` carries zod metadata (`doc()`): its description, its
default (the engine's own constant, such as `DEFAULT_MAX_CYCLES`), the work
modes that accept it and its explorer group. It is metadata only and never
changes what the schema accepts. `field_docs.ts` reads it for the studio and for
REFERENCE.md's "Stage fields" tables, which `deno task build:reference` writes
between markers. Tests fail when a field has no description, when a default or
a modes list disagrees with what the engine applies or accepts, or when
REFERENCE.md differs from what the task writes, so the studio and the docs
cannot drift.

**A file that fails the schema** shows its problems in Findings and underlines
them in the source; the graph keeps the last version that passed, dimmed and
labelled stale. Reloads coalesce: one in flight is followed by at most one more.

**Keyboard** (`nav.ts`). The graph is one tab stop (an ARIA tree) whose roving
focus is the selection. Arrows move between stages (left and right in a row, up
and down to the nearest stage in the next row; drawn down, they turn with the
lanes, so Down moves along a lane and Right to the next one, and reading order,
lane by lane, is the same either way); Enter steps into a stage's
exits; on an exit, Enter follows it to the stage it leads to and → steps into
its gates; Esc or ← steps back out. `c` copies a reference only while focus is
in the graph, the findings or the inspector, never page-wide (WCAG 2.2 SC
2.1.4). The tests check that every stage, exit and gate is reachable from the
first stage by keys. Scrolling to a selection moves only the pane that holds it,
never the page.

**Theme.** swamp-club's HUD, dark or light. A work mode is shown by colour and
always with a glyph and a label; human stops are gold. Every colour is a token
on `:root` holding a light and a dark value (`light-dark()`), and `studio.css`
writes no colour anywhere else, which its tests check. The page follows the
system's `prefers-color-scheme` until a person picks light or dark in the top
bar; the choice is kept in local storage and the root carries the theme in
effect as `data-theme`. On light, each hue has two values: a bright line colour
for borders, strokes and glows, which needs 3:1, and a darker ink for text,
which needs 4.5:1 (WCAG AA); on dark they are the same neon. Glows, the
selected stage's halo among them, spread less on light. Borders that are a
control's only edge take their own token, at 3:1 on every surface in both
themes. Focus rings are visible, all motion
stops under `prefers-reduced-motion` (a finding's trace then shows at once), and
below 980px the panels stack under the graph, which scrolls in its own pane.

## Simulate mode

**Decision** (swamp-club #2808). The studio's Simulate mode plays a factory's
saved scenarios on the real engine in the browser, re-runs them whenever the
factory's model definition changes, and lets a person step a work item through
by hand from any frame. It never writes: a walk worth keeping goes to the agent
as text, and the agent saves it.

**The runner in the page.** Simulate reads the scenarios through Design mode's
own loader (`model.ts`, which keeps each entry as `@std/yaml` reads it) and the
same `definition` event; there is no route or watch of its own. Each entry is
checked with `parseScenario` and played with the engine's `runScenario`
(`scenario.ts`, bundled with `metrics.ts`), so a frame in the page is the frame
`validate` sees: the committed run after one step, every exit's readiness, and
`computeMetrics` on the scenario's clock. An entry that does not parse is
reported on its own, and the rest still run. A reload that fails the schema does
not re-run: the last results stay under the STALE note, so the scenarios of a
broken file never run against the last good definition.

**Walk from here** (`simulate.ts`). From any frame a person can take a step of
their own: an exit (every exit, so a refusal can be seen), approve or decline on
a pending human approval, an override where a cycle limit closes an exit, a
wait, or a record. A walk is the base scenario's steps up to that frame, copied,
then the person's, run as a scenario like any other, so it replays on every
reload and still runs when its base is renamed or removed. Stepping from an
earlier frame of a walk cuts it back there. Until swamp-club #2809, `record`
offers only the payloads that the factory's saved scenarios already record for
that product; a product with none is listed as having nothing to offer. Another
scenario discards a walk with steps of its own only after a yes.

**Exits as status reads them.** READY, PERSON or BLOCKED comes from an exit's
gate checks and cycle limit, not its failure messages: PERSON is a manual exit
that is otherwise ready, or one whose every failing gate is a human approval
that must be decided now; a closed cycle limit is BLOCKED, with the override
offered.

**Copy as scenario.** A walk shows as one entry for `globalArguments.scenarios`
(no `factory` key), indented to paste: the base's steps as they were, the
person's with `expect: { refused }` on each one the engine refused (its reason,
word for word, which the deterministic clock keeps stable), and a closing
`expect: { stage }`. It is named `<base>-walk`, or `<base>-walk-2` and on when a
saved scenario has that name. The page re-runs the entry on its own and says
whether it passes, and flags an override still carrying the placeholder note
`one more pass`, for the person to give the agent the reason. The person hands
it to the agent, which names it, may shorten the refusal texts, and saves it;
`validate` then runs it with the rest. While a step plays, the frames it
replaces stay, dimmed, and take no clicks; a walk the engine cannot run keeps
its banner, with Discard, and Copy says why it could not run.

**Overlay and dock.** On the graph: the current stage glows, visited stages
carry their entry count, exits taken carry theirs, the current stage's exits are
coloured by what they need, a refused move flashes its exit, a token runs along
each transition taken when stepping forward, and the canvas follows the current
stage. The dock plays the frames (first, back, play, step, last, speed), with a
tick per step coloured by kind, outlined red when not as expected and marked
when it is the person's own, and a ribbon of the stages over them. Space plays
and the arrow keys step, but only while focus is on no control, so a key a
focused button, field, tab list or the graph uses is never taken twice. Under
`prefers-reduced-motion` there is no token, no pulse, and the canvas jumps
rather than scrolls. Timeline positions are set as style properties through the
CSSOM, which the CSP allows; the page writes no style attribute.

## Trackers

**Decision.** A tracker (the built-in tracker, Linear, and the swamp-club Lab,
which is the swamp-club team's own: see "The swamp-club Lab adapter") is reached
only through an **adapter**: its own model type, never part of the work item.
The contract is written once, in `_lib/tracker/core/adapter.ts` and
`_lib/tracker/core/tracker_methods.ts`, and each tracker is a thin model over it
(`extensions/models/tracker/builtin.ts`, with its backend in
`_lib/tracker/backends/builtin.ts`; `extensions/models/tracker/linear.ts`, with
its client in `_lib/tracker/backends/linear.ts`;
`extensions/models/tracker/swamp_club.ts`, with its client in
`_lib/tracker/backends/swamp_club.ts`). Every project has a tracker: with no
external one, the built-in tracker is it.

The contract:

- **Swamp owns the lifecycle facts; the tracker is a view of them.** The work
  item's run record and journal are the truth. What a ticket shows is written
  from them, never read back into them.
- **A ticket's own facts belong to its tracker, and each record says who holds
  them.** A ticket's identity, title, type and status belong to the tracker, and
  the adapter's `issue-<id>` record carries an `origin`. With an external
  tracker (Linear, the Lab) it is `snapshot`: the tracker owns the facts, and
  the record is its last read, stamped `fetchedAt`. `fetch_issue`, `claim` and
  `create` write it, and it may be stale: a change made in the tracker since is
  seen at the next of those reads, which is acceptable because nothing gates on
  it. With the built-in tracker it is `builtin`: the record is the ticket, with
  its body, type and timestamps, and no read overwrites it. The adapter declares
  which it is (`origin`), and the shared methods write a snapshot only for
  `snapshot`.
- **The state piece makes no network calls.** Only adapters talk to a tracker.
  The work-item type and its runtime make no network call. Since #4916 a
  work-item write, after it commits, runs its tracker's `publish` in its own
  process through swamp's `runModel` (a tracker stagecraft ships, and since
  #4996 a publisher on a v3 datastore with no serve), or the shipped
  publish-work-item workflow in a separate swamp process (a tracker written as
  a separate extension, or on a worker), and either may reach the tracker. A
  slow tracker holds the work item's lock while it runs: through `runModel` for
  at most 30 s, each request at most 10 s (the publish bounds itself: the
  2026-11-21 entry for #4983), or up to the child's 90 s bound. It never fails one of the work item's writes: the write is committed
  before the publish starts, and a failed publish is reported, not thrown (see
  the 2026-11-19 entry for #4916).
- **One writer per tracker field.** An adapter's `set_status` is the only code
  that writes a ticket's status, and the publisher (`publish`, below) is its
  only caller for a work item. The same holds for a ticket's type, where the
  tracker has one: `publish` sets it from the entry that names it. A stage that
  wants the ticket to move requests a transition; the publisher reflects it. A
  person moving the ticket in the tracker is outside this rule; reconciling that
  belongs with inbound webhooks.
- **Tracker ids are data.** A work item records them in `externalRefs`: the
  stable id under the tracker's name, and the human identifier under
  `<tracker>.display`, for example `{"builtin": "cue-12", ...}` for a built-in
  ticket, or `{"linear": "<issue UUID>", "linear.display": "ABC-1"}`. `claim`
  makes the key from the display id for a person to read, but no code reads it
  back: `externalRefs` is the only link. It changes only through `start`, which
  sets it, `retarget`, which replaces it whole and journals a `retargeted`
  event (the old and new maps, the reason and the actor), and `rebind`, which
  replaces it together with the tracker binding ("Rebinding", under "The
  publisher"). `retarget` is an
  engine method: it has no gate, changes no stage, and is refused on a finished
  work item (except to give it its first ticket on its tracker, below) and for a
  map that names no ticket (no non-empty stable id, only
  `<tracker>.display` keys), which would silently detach the work item from
  every tracker. It knows nothing of trackers or duplicates, and the publisher
  works out from the journal which ticket each event belongs to (see
  "Retargeting" under "The publisher"). A Linear identifier that changes when an
  issue moves team leaves that key's id stale, which is accepted. Linear
  identifiers change when an issue moves team, so Linear keys on the UUID:
  `comment` and `set_status` refuse an identifier, and `fetch_issue`, which
  accepts either, reports the UUID and the `externalRefs` to start a work item
  with.
- **Credentials never come from factory definition data or method inputs.** An
  adapter's credential is a sensitive global argument, which can be wired with
  `${{ vault.get(<vault>, <key>) }}` so swamp resolves it at run time and
  redacts it from logs. The Linear adapter reads that argument only. The Lab
  adapter resolves its key as issue-lifecycle does: the `apiKey` argument, then
  the `SWAMP_API_KEY` environment variable, then swamp's stored login
  (`auth.json`, written by `swamp auth login`). Its server is the `url`
  argument, then `SWAMP_CLUB_URL`, then the stored login's server (only when the
  key came from there), then `https://swamp-club.com`. Reading the environment
  is reasonable here: it is the credential swamp and issue-lifecycle already use
  for the same service, and it keeps the key out of every definition. One
  difference from issue-lifecycle: the stored login's key is only sent to the
  stored login's own server. A `url` or `SWAMP_CLUB_URL` naming another server,
  with no key of its own, is refused as `auth` rather than handed that key. A
  stored login that exists but cannot be read is also `auth`, never taken as
  "not logged in". Linear's `apiUrl` must be https; plain http is allowed only
  for 127.0.0.1 and `[::1]`, where the tests run a local fake. The swamp-club
  adapter applies the same rule to its resolved server url, wherever it came
  from.
- **Delivery is idempotent on (work item, journal version).** The journal
  version is the length of the run record's journal array. The journal only
  grows (`reset` carries it forward, and only `start` begins one), and its
  length does not depend on swamp's data versions or their retention. A
  `comment` or `set_status` given `workItem` and `journalVersion` records what
  the tracker returned (a comment's id and url, or the status) in the adapter
  instance's delivery ledger, as
  `delivery-<action>-<workItem>-<journalVersion>`. A later call with the same
  key finds that record and writes nothing to the tracker, even if the
  `statuses` mapping has changed since. The record keeps a digest of what was
  asked (the comment body or the status key), so the same key for a different
  ticket or a different request is refused rather than silently skipped. One
  journal version can need a write on two tickets: a retarget's notes to the old
  and the new ticket. `publish` names the new ticket's note with an `-opening`
  suffix, so each ticket has its own key. `relate` and `unrelate` name theirs
  for the relation too (`-<issue>-<type>-<to>`), so one journal version can
  relate several tickets, as a breakdown relates each child.
- **The tracker owns relations.** A ticket's relations to other tickets
  (`parent_of`, `blocked_by`, `related_to`, `duplicate_of`) are tracker facts,
  like its status. Swamp reads them at decision points (`fetch_issue`, `claim`,
  and before each `relate`), never reconciles them, and a relation changed in
  the tracker is seen at the next read; `relate` and `unrelate` do not refresh a
  snapshot. Every tracker keeps the same rules
  (`_lib/tracker/core/relations.ts`): one parent per child, no parent cycle
  (walked 10 deep), one canonical per duplicate, and no duplicate chain. The Lab
  enforces them itself and Linear does not, so each adapter checks them before
  it writes; two relates racing on Linear can both pass. The built-in tracker
  keeps a relation on both tickets' records. A Lab `duplicate_of` leaves the
  issue's status alone.

Every adapter provides eight operations, as swamp methods built by
`trackerMethods`:

| Method        | Inputs                                             | Writes                                                    |
| ------------- | -------------------------------------------------- | --------------------------------------------------------- |
| `create`      | `title`, `body`, `type`: all required              | `issue-<id>`: a snapshot, or the built-in ticket          |
| `fetch_issue` | `issue`: stable id or display identifier           | `issue-<id>`: a snapshot                                  |
| `comment`     | `issue` (stable id), `body`, optional delivery key | the ledger record, when keyed                             |
| `set_status`  | `issue` (stable id), `status` key, optional key    | the ledger record, when keyed                             |
| `relate`      | `issue`, `type`, `to` (stable ids), optional key   | the ledger record, when keyed                             |
| `unrelate`    | `issue`, `type`, `to` (stable ids), optional key   | the ledger record, when keyed                             |
| `claim`       | `issue`: id or display, optional `factory`         | the snapshot, and the ticket index when it reserves a key |
| `publish`     | `workItem`: the work item's key                    | ledger records and its cursor                             |

**Create.** `create` files a new ticket. With an external tracker the ticket is
filed there first and its id is used; swamp never mints an id for a ticket
another tracker owns. The type is required and must be one the tracker has: the
Lab's feature, bug or security (platform needs an admin key), the built-in
tracker's `types`, or, for Linear, which has no issue type, a type the `types`
argument maps to a label (matched exactly among the labels the `teamId` team can
use: its own and the workspace's). Linear files in the `teamId` team and refuses
`create` without one. `create` is not idempotent: see the known gaps.

**Capabilities.** What a tracker offers beside the contract is an explicit
`capabilities` object on the adapter. A capability is present or absent; asking
an adapter for one it lacks is refused as `TrackerError` `invalid`, naming the
capability (`requireCapability`), never degraded silently. `publish` decides
entry mode from whether the capability is present, so it never asks for one an
adapter lacks.

**The history capability.** A tracker that keeps a structured history of each
ticket and a ticket type (the built-in tracker's own records, and the Lab's
lifecycle entries and issue type) offers it as `capabilities.history`
(`postEntry`, `setType`). Linear has neither, so it lacks the capability.
`publish` uses it when the factory definition declares tracker entries; its
writes go through the same ledger (actions `lifecycle_entry` and `set_type`).
The conformance suite checks it for an adapter that declares it (an entry
returns its id, a type move is a no-op the second time, bad credentials are
`auth`) and skips it otherwise. A snapshot may also carry the tracker's own
`details` (the Lab's body, type, author and ripples).

**The ticket's content** (#2969). `fetchIssue` also reads what the studio's
Ticket tab shows: `description`, `labels` (the ticket's type where the tracker
has no labels), `assignees`, `createdAt`, `updatedAt`, and `activity`, the
comments and lifecycle entries oldest first, each with the tracker's id for it.
The snapshot keeps them, so the studio reads them as data. Linear reads its
description, labels and up to 250 comments; the Lab its body, type, ripples and
`lifecycleEntries` (one it cannot read is skipped, as a relationship is); the
built-in tracker its body and its own comment and entry records, through the
data query, when the method has one: without it the read leaves `activity`
absent, meaning not read, so a `claim` never fails for want of it. The
conformance suite checks that a created ticket's body comes back as its
description with its times, and that a comment and an entry come back in
`activity` under the id the write returned: the id the delivery ledger records,
which is how the studio marks what stagecraft posted.

**The assign capability.** A tracker whose tickets have assignees offers
`capabilities.assign` (`assign`): it adds the tracker's user to the ticket's
assignees, keeping those already there, and an already-assigned user writes
nothing. Every tracker has it. A Linear issue has one assignee, so Linear's
replaces whoever is there and reports them in `dropped`. Whom to assign is a
separate mapping, to the tracker's user, which each tracker model supplies as
`assignee` in its options: the built-in tracker takes the stored login's
username, from whichever server, since its assignees are swamp users; the Lab
takes it only when the login is for the server it writes to; Linear takes the
API key's owner (its `viewer`), since every Linear write already acts as that
user and no swamp login maps to a Linear user. `publish` assigns only when a
tracker has both (see "The publisher"). The conformance suite checks the
capability for an adapter that declares it (the user is added once, bad
credentials are `auth`, a missing ticket is `not_found`) and that one without it
refuses.

**The pull request capability.** A tracker that links a pull request on a ticket
offers `capabilities.pullRequests` (`linkPr`): it links the url, and a url
already linked writes nothing. Only the Lab has it, as the issue's `githubPrUrl`
and `githubPrNumber`, which keep one pull request, so a new url replaces the
old. `publish` links one when an entry reads its url (`linkPr`), through the
same ledger (action `link_pr`); a tracker without the capability publishes the
entry without a link. The conformance suite checks it for an adapter that
declares it (linked once, another url replaces it, bad credentials are `auth`, a
missing ticket is `not_found`) and that one without it refuses.

`set_status` takes a stagecraft **status key**, which the `statuses` global
argument maps to the tracker's own status name (Linear statuses belong to a team
and are matched by exact name, then resolved to an id at call time). An unmapped
key is refused, listing the mapped keys; a name the team lacks is refused,
listing the team's statuses. Moving a ticket to the status it already has writes
nothing.

Failures are a `TrackerError` with one of five kinds: `auth`, `not_found`,
`rate_limited`, `invalid` or `upstream`. An `invalid` status move may also carry
the reason `unreachable`: the tracker knows the status, but the ticket cannot
get there from where it is (the Lab only moves forward, and a shipped issue
cannot be closed). A ticket in a status the adapter does not know is plain
`invalid`, so publish reports it rather than skipping the move. Nothing is
retried: every write is idempotent through the ledger or by being a no-op, so
the caller re-runs. `_lib/tracker/core/tracker_conformance.ts` checks this
contract the same way for every adapter, against that adapter's local fake of
its tracker. It checks a bad credential on a write (`comment`), not a read:
swamp-club serves reads to anyone, so a bad key only shows once the adapter
writes.

**Known gaps.** The ledger is read, then the tracker is written, then the
ledger. That relies on swamp running one method at a time per adapter instance,
so keep one adapter instance per tracker workspace. A crash after the tracker
accepted a write but before the ledger record landed repeats that one write on
retry. For a comment that means a duplicate. A hidden marker in the comment
body, searched on retry, would close it if that matters. Ledger records are kept
by age for a year; a replay of a key older than that would write again. Linear
status lookup reads up to 250 statuses per team, Linear's page limit; label
lookup filters by the mapped name on the server, so it has no such limit.
`create` has no ledger key: a crash after the tracker accepted a new ticket but
before swamp saw the reply, and a retry, file a second ticket. That is accepted
for now; the duplicate is closed by hand.

### The seam

**Decision.** Tracker code lives in stagecraft, apart from the engine, and a
test keeps the two apart. The engine is the factory, the work item and
everything under `_lib/engine/`. The tracker is the adapter models in
`extensions/models/tracker/`, the contract in `_lib/tracker/core/`, and the
clients and their fakes in `_lib/tracker/backends/`. `boundary_test.ts` holds
the rules:

- Engine code imports no tracker code. The engine knows only the tracker a
  factory is bound to: the instance's name, its kind and the model type each
  kind needs (for a tracker written as a separate extension, the publisher, and
  the name and contract version its tracker's description record holds), and the
  shape of that instance's publish cursor, which `status` reads as data ("The
  factory's tracker", below), and the names of what a write runs on that
  instance after it commits: its `publish` method (`PUBLISH_METHOD`, through
  swamp's `runModel`) and the shipped publish-work-item workflow
  (`PUBLISH_WORK_ITEM_WORKFLOW`, in a separate swamp process). All of it is in
  `_lib/engine/tracker_binding.ts`, and the engine imports no tracker code: it
  calls each by name through swamp.
- Tracker code imports the engine only through `_lib/engine/tracker.ts`, which
  re-exports exactly what tracker code uses: the run record, the journal types,
  the pinned factory definition, the template renderer, the publish cursor's
  schema and a few work-item helpers. Tracker tests may also use
  `_lib/engine/tracker_testing.ts` (the fakes and the work-item operations they
  drive) and `integration/harness.ts`.
- Tracker core imports no backend, so the contract never depends on one tracker.
- Production code imports no test code, and the surface exports nothing that
  tracker code does not import.

The same split holds for tests: the integration suite has `engine/`, `tracker/`
and `extension/`, and only `extension/`, which checks the extension as a whole,
imports from both sides. Each rule is shown failing on a planted import.

**Why a test, not a package.** A separate tracker extension would have one
consumer, stagecraft. It would also have to publish the run record, the journal
and the pinned factory definition as a cross-package API, because the tracker
reads all three. A test gives the same isolation with none of that: an import
that crosses the line fails the build, and the surface shows in one file exactly
what the tracker depends on.

### The factory's tracker

**Decision.** A factory definition names the kind of tracker it is written for,
`tracker: { kind: <name> }` (`builtin`, `swamp-club`, `linear`, or a tracker
written as a separate extension: "Trackers as separate extensions"), and the
built-in tracker when it names none. The kind belongs to the definition because
what the definition says depends on it: its stage entries need a tracker that
keeps history, and its status keys and type fields must be ones that tracker
has. The factory names the tracker instance, its required `tracker` global
argument, because which instance is a choice per repo and the definition is
portable. The instance keeps the tracker's own settings (the built-in tracker's
`prefix`, `statuses` and `types`, Linear's `teamId`, `statuses` and `types`, the
Lab's `statuses`): the tracker instance is the tracker's definition, so there is
no separate document for it.

- **validate and start check the binding.** Both resolve the instance through
  the definition repository and refuse, naming both sides, a factory with no
  `tracker` argument, an instance no model is named, or one whose model type is
  not the one the kind needs. `kinds_test.ts` on the tracker side keeps each
  kind's type and tracker name equal to its adapter's.
- **start pins it.** The run record carries `tracker: { instance, kind }` beside
  `externalRefs`, so a later edit to the factory never moves a running work item
  to another tracker. A retarget changes the refs, not the tracker; a rebind
  changes both, on purpose ("Rebinding", under "The publisher"). A saved
  scenario runs in memory with no tracker, so it pins
  `{ instance: scenario, kind: <the definition's> }`. start also refuses
  `externalRefs` whose tickets are all on another kind of tracker (a ticket
  claimed on one tracker, started under a factory bound to another): no tracker
  could publish that work item, and status would call it never behind.
- **status shows the lag.** It reads the pinned instance's `cursor-<key>` as
  data (`readModelData`, no network call) and reports the journal version
  delivered against the journal's length:
  `tracker '<instance>' behind by N
  event(s): run publish on it`, and nothing
  once they match. The count is not split by ticket after a retarget. A work
  item with no `externalRefs` under its kind has nothing to publish and is never
  behind. A cursor that cannot be read shows `lag unknown` and the reason, and
  status still answers.
- **publish runs only on the pinned instance**, or on one a rebind moved the
  work item away from, which still owes its ticket the events up to the rebind.
  Any other instance refuses the work item, so the cursors status reads are the
  ones publish moves.

**Not checked yet.** Whether each stage's `tracker.status` key is one the bound
tracker has, and whether a definition with entries is bound to a tracker that
keeps history. Each adapter's default status map is tracker code the engine
cannot import, so this is a tracker-side check method (swamp-club #2847).

### The publisher

**Decision.** `publish` replays one work item's journal to its ticket. It is one
of the shared methods in `_lib/tracker/core/tracker_methods.ts`, so every
adapter has it unchanged, and what it says is a pure function of the run and its
pinned factory definition (`_lib/tracker/core/ticket_view.ts`). Every
work-item write runs it, through the `publish-work-item` workflow, on each
instance with events waiting ("Publishing after each write", below), and the
`publish` workflow with no work item runs it for every work item with events
waiting, which a sweep or a cron can call.

What it does, in order (step 3 is comments; a factory definition with entries is
published as entries instead, below):

1. **Reads the work item** through `context.readModelData(<key>, "run")`, and
   its pinned factory definition: by exact version through `context.queryData`
   (a query naming `version` reaches history; `readModelData` gives only the
   latest), and otherwise, or if that query fails (logged), the latest copy. The
   query is not limited to this repository's namespace, so a candidate is used
   only if its digest is the one the run recorded; when none is, the error lists
   each candidate's reason. The ticket is `externalRefs[<tracker>]`, one ticket
   per segment of the journal (see "Retargeting" below); a work item that never
   had one is refused.
2. **Reads its cursor**, `cursor-<key>` on the adapter instance: the journal
   version delivered so far, the ticket, the last status key written as of the
   cursor's own write, and the status move the last publish could not make, if
   any (`statusFailed`). The cursor's ticket must be the one its journal version
   belongs to: a cursor for an older ticket is where the publish resumes, and
   one for a ticket no retarget explains is refused, since one work item
   projects to one ticket at a time.
3. **Posts a comment for each event after the cursor** that a person on the
   ticket needs, keyed on (work item, that event's journal version). publish
   keeps its own ledger records, `delivery-publish-<action>-<key>-<version>`, so
   a key someone passed to `comment` or `set_status` by hand neither stands in
   for a publish nor blocks it. The events: `started`, `advanced` (worded as
   finishing when the stage is terminal, so `abandoned` is not announced as
   done), `approval` (given or declined, naming the actor's platform principal
   as the journal records it; an asserted actor is free text and left out),
   `awaiting` with exits (each exit and what it needs), `awaiting` parked at the
   dispatch cap (the cap it hit, and that a person must grant a dispatch
   override; any exits held beside it are listed after), a dispatch `override`
   (who granted it), and `reset`. `dispatched`, `usage`, `recorded`, `rejected`,
   a cycle `override` and an `awaiting` with neither exits nor a park post
   nothing; `retargeted` is said by the two tickets' notes (see "Retargeting").
4. **Writes the status once**, keyed on (work item, journal length), and only
   when the current stage's status key differs from the last one written. The
   last one written is publish's own: the latest `set_status` ledger record from
   the cursor's journal version on, else the cursor's key, since a cursor write
   that failed after the status landed leaves the cursor behind. A person who
   moves the ticket in the tracker is not undone by a publish that did not
   change the stage; the next stage whose key differs moves it again. A move the
   tracker refuses as `unreachable` is recorded in the ledger as skipped, counts
   as written, and is logged rather than failing the publish. Any other failure
   (a key missing from the `statuses` argument, a ticket in a status the tracker
   cannot move from, a tracker that is down) still fails the publish, but only
   after the cursor moves past the events delivered before it, keeping the key
   last written and recording the failed move as `statusFailed`. The error names
   the key and what to fix (for an unmapped key, the tracker instance whose
   `statuses` argument lacks it). Later events are not held back: the next
   publish delivers them, and, because the stage's key still differs from the
   cursor's, retries only the move until it lands. The work item's `status`
   prints the failed move until then. On a ticket a retarget left behind, the
   next ticket's events wait for that ticket's move, as the segments are walked
   in order.
5. **Writes the cursor last.** A failure part-way leaves the cursor where it was
   (except for the status move, step 4); the re-run replays from there and the
   ledger turns every write that landed into a no-op. A publish with nothing new
   writes nothing, except a cursor the ledger shows is behind: it is brought
   level, and a failed move that has since landed is cleared.

**Assigning when work starts.** On the work item's `started` event, after that
event's own comment or entry and before any later event's, `publish` assigns the
ticket through the assign capability to the tracker model's `assignee` (the
stored login's user, or Linear's API key owner), under its own ledger key
(action `assign`, the `started` event's journal version). It is best effort and
never retried, as issue-lifecycle's `start` assigns: any failure, finding the
user included (no stored login, a login for another server, a user the tracker
does not know, a tracker that is down), is logged as a warning and recorded in
the ledger as skipped, so a re-run tries nothing and the replay goes on.
Assigning a ticket is a convenience, not a lifecycle fact, and a person can
assign it by hand; a publish that stalled on it would hold back every later
write. In entry mode, when the assign added the user, issue-lifecycle's
`assigned` entry follows, labelled with the ticket's status, under the `started`
event's entry key with an `-assigned` suffix. It is driven from the assign's
ledger record, so a re-run after the entry failed writes it without assigning
again. Only the publish that delivers the `started` event assigns: a work item
first published before `publish` assigned is never assigned by a later one, and
a retarget's new ticket is not assigned. A reset is not a start and assigns
nothing. A tracker without the capability, or without a login mapping, is never
asked.

**Entries instead of comments.** A stage's `tracker.entries` says which of its
journal events become structured entries in the ticket's history: entering the
stage (or starting in it), its first dispatch in a cycle, a product it declares
being recorded, one of its human-approval gates being approved, or the work item
leaving it by a transition (its own or a global one). When the pinned factory
definition declares any and the adapter has the history capability, `publish`
writes those entries and no comments: one entry per event, or none if no entry
answers it (a decline, a wait, a reset, a stage without entries). An advance is
the one event that can be two: the transition out of one stage, written first
and labelled with the status of the stage it goes to, then the entry into the
next. The transition's entry is written under the advance's ledger key with a
`-transition` suffix, so each lands once. This is how a built-in ticket keeps a
history of steps rather than a stream of comments; a definition names each
entry's step, emoji and status label. (The swamp-club team's own factory
definition uses it to write issue-lifecycle's step names on its Lab issues.)
Which event is which step belongs to the factory definition, pinned with it, for
the same reason as the status key. For a recorded product, `publish` reads the
payload at the version the journal names (by query, falling back to the latest
copy) and accepts it only if its digest is the one the journal recorded, so an
entry never describes a later version. `match` picks between entries on one
trigger, `{{field}}` fills the summary from the payload (an absent field is
empty text), and `setsType` names a payload field whose value is written as the
ticket type first, under its own ledger key, as issue-lifecycle writes the type
before its `classified` entry. `linkPr` names a payload field holding a pull
request url, linked next (where the tracker has the pull request capability)
under its own ledger key, as issue-lifecycle's `link_pr` links the pull request
with its `pr_linked` entry. An entry's `targetStatus` is a label only
(swamp-club never moves the issue for it): the entry's own `status` key, else
its stage's, else the last stage's before it, else the ticket's current status.
A key missing from the `statuses` argument labels the entry with the ticket's
current status too, with a warning naming the key: a label is no reason to hold
back the entry and every later one. Summaries are a template, not CEL
(`_lib/engine/entry_summary.ts`). Besides `{{field}}` from the payload, a
summary reads what issue-lifecycle computes for its entries from the event:
`{{$cycle}}` (the stage's cycle, so a stage re-entered for each try counts
attempts), `{{$version}}` (the recorded product's version),
`{{$version.<product>}}` (a product's version as of the event, counted in its
era since a reset clears the products; for an approval, the version in the
approval's own products snapshot, which is the one the person approved),
`{{$input.<name>}}` (an input the first dispatch recorded: a call's literal
inputs and passAsInputs, or an interactive or dispatch stage's let values; only
on `dispatch`, since let values are resolved at dispatch and not on entering the
stage) and `{{count <field>}}` or `{{count <field> <key>=<value>}}` (items of an
array field, or those whose key holds the value). A fixed set rather than CEL
keeps a summary one line of text whose every name is checked when the factory
definition is saved, against the trigger (payload fields and counts only on a
recorded product), the product's schema (the findings contract for
`kind: findings`) and the inputs its dispatch records. The `$` prefix cannot
collide with a payload field: those keys are dropped before sending. Any other
`{{$...}}` or `{{count ...}}` is an error rather than literal text. A summary
needs fixed text besides its placeholders, and names only scalar fields. The
payload sent is the recorded one without keys that start with `$`, which
swamp-club refuses. An entry or type the tracker still refuses outright
(`invalid`) is recorded in the ledger as skipped and logged, and the replay
moves past it: its request comes from a digest-pinned payload, so no re-run
could ever land it, and stalling there would freeze the ticket's status and
every later entry. Other failures stop the publish for a re-run.

**Where the stage-to-status mapping lives: both places.** A stage names a
stagecraft status key (`tracker: { status: in_progress }`), and the adapter's
`statuses` argument maps keys to the tracker's own names. The key belongs in the
factory definition because only its author knows what a stage means, and there
it is pinned by digest with the rest of the run. The tracker's names belong to
whoever runs the workspace, and differ per team. The example factory definitions
use the built-in tracker's default statuses as keys (`open`, `in_progress`,
`shipped`, `closed`), so the built-in tracker needs no `statuses` list and
Linear maps the same keys to its team's names. A stage without a key leaves the
status alone.

**Past events read the definition pinned now.** Whether an `advanced` event is
worded as entering or finishing, which entries an event becomes, and each
segment's status key all come from the factory definition the run pins when
`publish` runs, not the one pinned when the event happened. After a `reset` with
`repin=true`, or a `repin`, an event not yet published from before it is worded
from the newer definition. The journal cannot say otherwise: the `started` event
records no digest, and a reset records only the copy it adopts. The window is
only the events still unpublished at the repin, so it is left as is.

**Retargeting.** A `retargeted` event whose old and new maps name different
tickets for this tracker ends one segment of the journal and starts the next
(`ticketSegments` in `ticket_view.ts`). A retarget of another tracker's ref does
not split this tracker's journal. Events up to and including the retarget belong
to the old ticket, later ones to the new. `publish` walks the segments from the
cursor, doing steps 3 to 5 for each ticket in turn:

- The old ticket gets what it had not been sent yet, then a note naming the new
  ticket (by its display id, else its stable id), and its status only up to the
  stage the work item was in at the retarget. A publish whose cursor was behind
  the retarget therefore finishes the old ticket before touching the new one.
- The new ticket gets a note naming the old one and the stage, then every later
  event, and the current stage's status whatever the old ticket had: its first
  status write is unconditional.
- A ref the retarget adds (no old ticket) gets a "linked" note instead. When it
  is the work item's first ticket on this instance (no earlier ticket, never
  rebound), the journal does not split: the ticket's segment starts at version
  0, so it gets the linked note, then every event from the start, and the
  current stage's status, as if the work item had started with it (swamp-club
  #4987). The note and the index move run when the cursor is before the
  retarget, not only on a segment after the first. A finished work item takes
  such a retarget, and only that: its first ticket on its tracker, every other
  ref kept. A ref it removes leaves the old ticket a note that the work item no
  longer reports to it. The events after that have no ticket for this tracker, so they are never
  pending: once the old ticket has its note, `publish` reports the work item up
  to date.
- The notes are comments in entry mode too, since no entry answers a retarget.
  The new ticket's history starts at the retarget; the earlier entries stay on
  the old ticket, and the note says where they are.
- The reason is free text and is left out of both notes, as an asserted actor
  is. Ref values go into the notes as given: refs from `claim` are safe, but a
  hand-typed one that swamp-club refuses (swamp-club#2284) stops the publish.
- The cursor is written after each ticket, so a failure on the new ticket keeps
  the old ticket's delivery. The old ticket's status write is keyed on the
  journal version before the retarget (the stage is the same there), and the new
  ticket's on the journal length, so no status key names two tickets. swamp
  refuses a method's output that names one record twice, so `publish` reports
  only the last handle of each name; every version is still stored.
- Before anything reaches the new ticket, its ticket index record is pointed at
  the work item (`moveClaim` in `claim.ts`), so `claim` there finds it. The old
  ticket's record keeps the key, and `claim` there sees from the run's
  `retargeted` event that the work item has moved and reserves a new one. A new
  ticket whose record names another work item, reserved or active, is refused
  before anything is written to it: one ticket has one work item at a time. The
  retarget write publishes at once, so no claim of the new ticket comes
  between unless that publish fails or the factory is manual, when the driving
  reference asks for a publish right away.

**Rebinding** (swamp-club #3292). A work item moves to another tracker
instance, of any kind, by `rebind`: an engine method that replaces the run's
tracker binding and its `externalRefs` together and journals one `rebound`
event (each side's binding and refs, the reason and the actor). It is refused
on a finished work item, with stale expectations, to the instance it is on, for
refs with no stable id under the new kind, and without a reason. It moves the
work item only to the tracker its factory is bound to now, and checks that
binding as `validate` and `start` do, against the kind the factory's current
definition names; the pinned definition stays, so the stages do not change. The
engine still calls no tracker: everything tracker-side follows from the event.

- **Segments by instance.** `ticketSegments` takes the publishing instance. A
  `rebound` event away from it ends its last ticket's segment, with a closing
  note naming the new tracker and ticket, and its status only up to the stage
  at the rebind (keyed on the version before it, as for a retarget). One onto
  it starts a segment, with an opening note naming the old tracker and ticket
  and the stage, and an unconditional first status write. Events while the work
  item reports elsewhere have no ticket on the instance, so they are never
  pending there. Two instances of one kind keep their refs under the same key,
  so the split is by instance, never by comparing refs.
- **publish on both instances.** The old instance publishes the work item until
  its ticket has the note, then reports it up to date; the new one publishes
  everything from the rebind. Each moves its own cursor, and `status` counts the
  new instance's lag from the rebind (a missing cursor there has delivered up to
  it) and lists any instance the work item left that is still behind.
- **The ticket index, adopted first.** The index lives on the tracker instance
  (the publisher, for a tracker written as an extension), which the engine
  cannot write. The shipped `@swamp/stagecraft/rebind` workflow therefore runs
  `adopt` first, a round kind on the new instance: it reads the ticket and
  points its index record at the work item, marked `adopting`, before the work
  item names it, and records the instance the work item comes from in a
  `rebind-<key>` record for the workflow's later steps. Then the work item's
  `rebind`, then the publish workflow on the old instance, then on the new one.
  The new instance's publish moves the index as for a retarget (`moveClaim`),
  which finds the record already its own and drops the mark.
- **No second work item.** swamp runs one method at a time per instance, so a
  `claim` of the new ticket after `adopt` finds the record. The record keeps
  the work item's journal version at adoption. While the work item is active,
  reports to another instance and has not been rebound since, claim refuses,
  naming the rebind under way. Once it has finished, or a rebind took it
  elsewhere (another ticket here, or a third tracker), the adoption is
  abandoned and the ticket is free. claim and `moveClaim` decide from one check
  (`claimHolder` in `claim.ts`), so `adopt` and a retarget's publish refuse a
  ticket exactly when claim would. A work item once rebound is matched by its
  instance as well as its refs, since two instances of one kind may share
  ticket ids. On the old instance, claim counts a work item a `rebound` event
  moved away from the ticket as finished, as for a retarget, also when it later
  came back to another ticket there.
- **Failing partway.** A refused `adopt` changes nothing. A refused `rebind`
  leaves the ticket adopted for the work item, which only blocks a claim of that
  ticket while the work item is active and not moved elsewhere; the workflow run
  again finishes it. A failed publish is retried by running the workflow again:
  `adopt` and `rebind` find the move made and write nothing, and both publishes
  run. The two tickets have separate cursors and ledgers, so neither waits on
  the other.
- **The old ticket's note is not held back.** publish refuses to project a work
  item at work onto a ticket marked a duplicate outside its own journal. That
  check applies only on the ticket the work item reports to now, so the old
  ticket still gets its closing note when it was marked a duplicate.
- **Why a workflow and an engine method.** The engine owns the run record and
  must change the binding and refs in one event, so status, publish and the
  studio read one answer; the index is tracker data the engine never writes. The
  workflow puts the tracker-side step before the engine step, which closes the
  window a retarget leaves open (a claim between the retarget and its publish).
  `rebind` can be run alone, which leaves that window, so the skill uses the
  workflow.
- **Every tracker can be rebound to and from.** The notes are comments, which
  every tracker offers (`comment` is one of the operations the contract
  requires), in entry mode too. The tracker contract and the conformance suite
  do not change; `adopt` is stagecraft's own, on the publisher.
- **Studio.** The Board follows the run's binding, so the work item's card moves
  to the new tracker's columns, and its Ticket tab reads the new ticket. On the
  old tracker's Board, a claim naming a work item rebound away is not shown as a
  reservation. The history and the summary word the event.
- **Known gaps.** A definition that reads `item.externalRefs` under a fixed kind
  (a duplicate gate's CEL) is not rewritten by a rebind across kinds. A work item
  moved A to B and back to A before A's first ticket had its closing note:
  `status` counts A from the second arrival and does not report that note,
  though publish on A still delivers it. A
  stagecraft older than the `rebound` event cannot read a run that has one; the
  run record's version does not move, since that would make every new run
  unreadable to it, not only the rebound ones.

**Why replay tolerates a reworded body.** The ledger refuses a key reused for a
different request. `publish` derives its keys from the journal, so a different
request under its own key can only mean a later stagecraft words the same event
differently; a re-run after an upgrade counts it as delivered and logs the
difference. `comment`, `set_status` and `set_type` keep the strict refusal.

**Known gaps.** A crash between the tracker accepting a comment and the ledger
recording it repeats that comment (the adapter contract's gap, above). Catching
up after a long outage posts one comment (or entry) per event. A failed publish
does not block the work item, unlike issue-lifecycle, whose methods fail when
their entry is refused; the ticket falls behind until a later write's publish,
or a `publish` run, succeeds.

**Publishing after each write** (#4916). A work-item write that commits journal
events publishes them before it prints its status (`publishAfterWrite`,
`work_item_ops.ts`, and `publish_after_write.ts`). It reads the lag as status
does (`trackerLag`, no network call), and for each instance with events waiting,
the pinned one first and then any a rebind left that is still owed events,
publishes one of two ways:

- **A tracker stagecraft ships** (built-in, Lab, Linear), where the method has
  its repository: in the write's own process, through swamp's `runModel`,
  running the instance's `publish` method (`PUBLISH_METHOD`) with `quiet`, so
  the tracker logs its warnings but not what it delivered. It is the body the
  rounds plan over, so the writes, ledger keys and re-runs are the same. On a
  v3 datastore it runs under the write's own writer lease, the only way a
  write can publish there without a serve.
- **A tracker written as a separate extension, or a write on an enrolled
  worker:** a child swamp process, `swamp workflow run
  @swamp/stagecraft/publish-work-item --input tracker=<i> --input
  workItem=<key> --json`, with the swamp binary running the method
  (`Deno.execPath()`). `runModel` refuses another extension's model (the
  publisher's rounds call the tracker's `operate`) and answers `ok: false` on
  a worker. The child runs on the method's repository (`--repo-dir`, with
  `SWAMP_REPO_DIR`, `SWAMP_WORKFLOWS_DIR`, `SWAMP_SERVE_URL` and
  `SWAMP_SERVER_URL` dropped from its environment, so a stray setting cannot
  send it elsewhere), or, on a worker, whose repository directory is an empty
  dispatch directory, through the serve `SWAMP_SERVE_URL` names in the worker
  host's environment. A v3 datastore (`format: 3` in `.swamp.yaml`) takes one
  writing process at a time and the method's process holds it, so a child
  `--repo-dir` run would wait out the lock (measured: it blocked until
  stopped); there the child goes through `SWAMP_SERVE_URL` too, which the serve
  running the method takes in its own process (measured: 0.4 s). The child is
  bounded at 90 s, above swamp's 60 s lock timeout, and stopped with SIGTERM
  past it; the ledger makes the next run safe.
- **A tracker written as a separate extension, on a v3 datastore with no
  `SWAMP_SERVE_URL`** (#4996), where a child has nowhere to go: the
  publisher's own `publish` method, in the write's process through `runModel`,
  with the shipped trackers' `quiet`, `timeLimit: 30` and `requestTimeout: 10`.
  It makes the run publish-work-item makes as jobs (`publish_in_process.ts`):
  a round, the tracker's `operate` through `runModel` for each planned write in
  order, each only after the one before succeeded, the read, the next round,
  to the workflow's 12, and the check. Each `operate` is raced against the
  time it may take, since neither `runModel` nor a tracker's own code takes
  stagecraft's signal; a call that loses stops the run with its round record
  stopped, never another round. The limits bound the tracker's calls only: a
  round past the limit still runs, to record what the last calls delivered,
  and the run stops only if it plans more. swamp refuses `runModel` for a tracker
  installed from another collective (swamp #4997), and the write says it did
  not publish, naming the issue. With no `runModel` either, it says so too.

The write prints one line per publish (published, failed with the reason, did
not finish, or not run) and logs the same as `publish` in its structured status;
status's lag line follows as before. A write refused after it committed events
(a park at the dispatch cap, a rejected payload) publishes them before the
refusal. A factory whose `publish` argument is `manual` publishes nothing after a
write. `status`, `summary`, `rebuild_metrics` and `open_dispatches` never
publish.

- **The lock.** swamp locks per model instance (on a v2 datastore, the
  filesystem and S3 and GCS alike: swamp core's `acquireModelLocks` takes one
  lock per model key, and S3's datastore-wide lock is only waited on, held by
  structural commands). The work item's lock is held
  while the child runs, but publish only reads the work item (it locks the
  tracker instance for its own methods), so nothing waits on the write. Two
  writes on one work item cannot publish at once; two work items bound to one
  tracker instance serialise on its lock.
- **The sweep.** `publish` with no `workItem` runs the `pending` round kind,
  which lists, by key, every work item whose run is bound to the instance (or
  was, before a rebind) and has a journal event past its cursor on a segment
  with a ticket here, or a status move it could not make (`waitingOn`,
  `ticket_view.ts`); then a `forEach` of nested `publish-work-item` runs with
  `allowFailure`, so one failing does not stop the rest, unless it found the
  tracker unreachable (an `upstream`, `auth` or `rate_limited` failure): the
  nested run's round then marks the sweep's `pending` record stopped, and the
  `forEach`'s guard skips the work items after it (the 2026-11-21 entry for
  #4983); then the `pending` check, which fails naming each listed work item
  still waiting, and why the sweep stopped if it did. Given a
  `workItem`, `pending` refuses it as publish does (another tracker's, or no
  ticket here), so the run still says why. The listing is the publisher's, from
  its own records, so a tracker written as a separate extension needs nothing
  new and the contract version stays 1.

### Planned rounds

**Decision** (swamp-club #3274). The bodies of `publish` and `mark_duplicate`
reach the tracker only through a port (`TrackerPort` in `tracker_methods.ts`):
its reads, its ledger-guarded writes, the cursor and the ticket index. The
methods' port makes each call as it comes. `publishInRounds` and
`markDuplicateInRounds` (`publish_rounds.ts`) run the same bodies against a port
that plans instead: a write the ledger does not hold yet becomes a planned step,
and a pass stops where the body needs what it cannot know yet. That is a ticket
not read yet, a ticket a planned write may have changed, or the result of an
assign. The steps are made in order, and the body plans again from the top,
finding each one in the ledger, or, for a write with no delivery key, in what
the run has made. A set_status the tracker refuses is planned again knowing it,
so publish records the failed move on the cursor as it does at once; any other
failure ends the run.

**Why.** A tracker written as a separate extension shares no code with
stagecraft, and swamp runs no method of one extension from another's (no
`runModel` on remote workers, and only to declared dependencies). A shipped
workflow can call the bound tracker's methods by name, but it cannot loop, so
the logic has to stop at each point where it needs an answer. Planning over the
unchanged bodies keeps one copy of the logic.

**Proven.** `publish_trace_test.ts` recorded, before the port existed, every
tracker write and record publish makes across comments, entries with assign and
pull requests, retargets, a duplicate mark, and failed, unreachable and refused
writes. Both the method and the rounds reproduce it exactly, and
`mark_duplicate` writes the same both ways. `publish_rounds_test.ts` checks that
the rounds are rounds.

### Trackers as separate extensions

**Decision** (swamp-club #3274). A tracker stagecraft does not ship is written
as a separate extension and treated like the ones it does. It shares no code
with stagecraft: it is a model with two methods. `describe` writes a
`description` record (the tracker's name, the contract version it meets, its
origin, its capabilities, whether it closes duplicates itself, and the user
publish assigns), and `operate` makes one operation from its request and writes
the answer, the result or the failure as data, under the name it is given
(`operations.ts` states each operation's request and result). Everything with
state or logic stays stagecraft's, on a publisher
(`@swamp/stagecraft/publisher`) in front of the tracker: the delivery ledger,
the publish cursor, the ticket index and the snapshots. The writing-a-tracker
guide is `TRACKERS.md`, shipped with the extension, and `examples/notes-tracker`
is a working example.

- **The binding.** A definition names the tracker by the name it described
  itself by (`tracker: { kind: notes }`); `builtin`, `linear` and `swamp-club`
  are reserved. The factory binds to a publisher, and `validate` and `start`
  read the publisher's tracker's description as data and refuse a tracker that
  has not described itself, that calls itself another name or a reserved one, or
  that speaks another contract version. The engine still calls no tracker.
- **One driving path.** The shipped workflows (`publish` and
  `publish-work-item`, `claim`, `create`, `fetch-issue`, `mark-duplicate`,
  `conformance`) drive every tracker, the
  shipped ones included: each tracker model has `describe`, `operate` and
  `round`, and plays both parts itself. A run is rounds ("Planned rounds"):
  `round` records the answers to the last round's calls and plans the next, then
  the tracker's `operate` makes each write, in order, each only after the one
  before succeeded, and the round's read. `scripts/build_workflows.ts` writes
  the workflows out to a bound, since a workflow cannot loop; a check at the end
  fails a run that stopped or did not finish. The skill uses the workflows for
  every tracker; the methods stay for anyone who calls them.
- **Answers are idempotent.** A keyed write's answer is named after its ledger
  record, and `operate` never makes again an answer that succeeded, so a run
  restarted after a crash cannot repeat the write. A failure is an answer that
  counts only for the run that asked; nothing is retried within a run.
- **Conformance.** The contract's checks (`contract_checks.ts`) are shipped code
  with their own assertions and probes that read the ticket back, so they run
  against a tracker reached only through `operate`: the conformance workflow
  replays them one call per round (`conformance_round.ts`), each pass consuming
  the answers so far. stagecraft's own adapters run the same checks in their
  tests, then the checks of stagecraft's shared methods over them
  (`tracker_conformance.ts`, test-only).
- **Versions.** The contract is version 1 (`TRACKER_CONTRACT_VERSION` in
  `tracker_binding.ts`). A change a version-1 tracker would not meet moves it; a
  new optional capability or field does not.

**Why.** A JSR package of the contract was ruled out (Seth). Swamp has no
runtime import between extensions and no library-only extension, and a method
cannot run another extension's method on a remote worker (`runModel` is refused
there, and elsewhere allowed only to declared dependencies). A shipped workflow
can call any instance's method by name on a worker; that was tested under
`swamp serve` with an enrolled worker, with the steps of two extensions in
different collectives. Keeping the state on a stagecraft model leaves a tracker
author two stateless methods to write.

**Known gaps.** A run's rounds are bounded: publish writes out 12, and a long
catch-up or several duplicate marks in one segment may need a second run. A
round's writes reach the tracker before the next round records them in the
ledger, so a crash between leaves the answer for the next run to record. A
tracker written as a separate extension has no `relate` or `unrelate` workflow;
those are made with its `operate`. The built-in tracker's `create` with a
supplied id (#3216) is its own method only. A work item does not move between
trackers (swamp-club #3292).

### Duplicates

**Decision (swamp-club #2799).** The engine decides where a duplicate's work
goes, and the tracker projects that decision; the tracker never reads engine
state to decide an engine move. Marking a ticket a duplicate is a tracker write:
relate it `duplicate_of` the primary, then close it through the `closed` status
key, unless the adapter declares `closesDuplicates` (Linear moves a duplicate to
its reserved Duplicate status itself). Moving its work item is the engine's: a
driver retargets it onto the primary, or takes the definition's duplicate exit.
Both paths share `deliveries().duplicate`.

- **A person:** the `mark_duplicate` tracker method relates and closes, and
  moves no work. With a work item at work on the duplicate, it says the work
  must be moved.
- **An agent:** a stage's `tracker.duplicate` (`on: { approve: <gate> }`,
  `record`, `field`) names a human-approval gate on the stage and the product
  whose field holds the primary's stable id. `publish` marks the ticket the work
  item has at that approval (`duplicateMarks` in `ticket_view.ts` reads the
  product recorded last before it, in the same era), keyed on the approval's
  journal version. A declined approval marks nothing. Only the tracker reads the
  field; the engine checks that the gate, product and field are the stage's own.
- **A duplicate stays closed.** `publish` reads a ticket before it writes a
  status, and leaves the status of a ticket that is a duplicate alone, however
  it was marked, so neither the old ticket's status at a retarget nor a later
  stage reopens it. A mark that names no other ticket the tracker has marks
  nothing, with a warning: an approval with no product recorded before it, a
  product with no primary in its field, a primary the tracker cannot find, or
  the ticket itself (an approval after the retarget onto it). The primary is
  fetched only when a mark is delivered.
- **The close needs a `closed` status key.** Where the tracker does not close a
  duplicate itself, marking checks the mapping before it writes anything, so a
  ticket is never left related but open.
- **Marked outside the journal:** `publish` refuses a work item that is still
  active on a duplicate ticket, naming the primary and both moves. A segment a
  retarget ends, or a finished work item, still publishes, so the move itself
  reaches the ticket. So does a work item whose own approval marked the ticket:
  its product names the ticket's primary. `claim` refuses a duplicate, naming
  the primary. That is the only inbound signal: reconciling a tracker-side
  change belongs with inbound webhooks.

The shipped examples put the agent path on `plan`, their first stage: a
`duplicate-of` product, a `duplicate` exit behind `duplicate-confirmation` to a
terminal `duplicate` stage, and a prompt that checks the primary with
`claim
--input dryRun=true` first. When the primary has no work item the driver
retargets instead of taking the exit, so one approval leads to either move. A
`cel` gate on the exit compares the product's primary with
`item.externalRefs["builtin"]`, so after a retarget the approved gate cannot end
what is now the primary's work. A definition for another tracker kind names that
kind's key there.

**Why the engine decides.** A tracker-side `mark_duplicate` that also chose and
printed the work-item move would read run records to decide an engine move, and
the driver would carry the tracker's decision back across the seam. Keeping the
move in the engine leaves every tracker write a projection of the journal, as
status and comments already are.

**Known gaps.** A mark the tracker refuses under the relation rules (the primary
is itself a duplicate, or the ticket has duplicates of its own) is skipped and
logged, and the ticket is left open. A primary found while working on the
primary itself, with a duplicate that has its own work item, moves nothing
automatically: that work item is refused at its next `publish`, and a person or
a later driver moves it.

### The swamp-club Lab adapter

This adapter is the swamp-club team's own, for its own repositories: it needs a
swamp-club team account, so it is not an option for anyone else, and the skill
and README offer only the built-in tracker and Linear.

`@swamp/stagecraft/swamp-club` is the Lab's adapter. What is particular to it:

- **Ids.** The stable id is the issue number as a string (`2631`); the display
  form is `#2631`. `fetch_issue` accepts either; writes take the number only, as
  every adapter's writes take the stable id.
- **A ripple is a comment.** `comment` posts a ripple and records its id. A
  ripple has no anchor of its own, so its url is the issue's
  (`<server>/lab/<n>`, since the API returns no url either).
- **Statuses only move forward.** The Lab has five statuses: `open`, `triaged`,
  `in_progress`, `shipped` and `closed`. swamp-club accepts only the next step
  along open, triaged, in_progress, shipped, so `set_status` reads the issue's
  current status and PATCHes each step in turn. Moving backwards is `invalid`,
  as is a name that is not one of the five (the message lists them). `closed` is
  one move from anything but `shipped`; a closed issue reopens to `open` and
  walks forward from there. A walk that fails partway says which steps landed,
  and records no delivery, so a re-run starts from wherever the issue really is.
  The `statuses` argument defaults to each Lab status mapped to itself.
- **Beyond the contract.** `assign` adds a user (by swamp-club username) to the
  issue's assignees, keeping those already there; an already-assigned user
  writes nothing. swamp-club refuses the whole list if any id on it has left the
  team, so `assign` keeps only assignees still on the eligible list it has
  already fetched, and names each one it dropped in its result and log line. An
  assignee in the issue's reply without a `userId` could not be kept, so that
  reply is `upstream` rather than a silent unassign. Without a `username` input
  `assign` takes the stored login's user, as issue-lifecycle does, but only when
  the server it writes to is that login's own; otherwise it asks for `username`.
  `set_type` sets the issue's type (one of bug, feature, platform, security);
  the same type again writes nothing. `team_member` says whether the issue's
  author is on swamp-club's team, from a fresh read of the issue and of the
  eligible-assignee roster, matching the author's id and falling back to the
  username, as issue-lifecycle does. It is fail-closed: any failed read is an
  error, never "not on the team". `thank_author` does issue-lifecycle's
  `notify`: the team check, then issue-lifecycle's thank-you ripple (word for
  word, given the plan's summary and the pull request) to an author outside the
  team, or nothing for a team member. A failed lookup posts nothing; `force`
  skips only the roster check. A delivery key makes the ripple idempotent.
  `assign` records issue-lifecycle's `assigned` entry when it adds the user,
  best effort as there. The same assign is the adapter's assign capability,
  through which `publish` assigns the stored login's user when a work item
  starts; the method stays for assigning someone else, or a work item published
  before `publish` assigned. The history capability posts lifecycle entries (the
  server's step, emoji and summary limits checked before the call, a summary
  over 2000 characters cut as issue-lifecycle cuts it) and sets the type. The
  pull request capability sets `githubPrUrl`, and `githubPrNumber` when the url
  has a `/pulls/<n>`, as issue-lifecycle's `link_pr` does: swamp-club does not
  derive them from a `pr_linked` entry, and they put the link in the reporter's
  shipped notification. `fetch_issue` records the body, type, author and ripples
  in `details`. `post_attestation` posts a verification attestation that was
  built elsewhere (`deno task build-attestation`); the adapter only checks that
  `subject.commit` is a full lowercase SHA, and swamp-club validates the rest.
  swamp-club stores every attestation POST, never deduplicating by commit, so
  the adapter keeps an `attestation-<commit>` record of what it posted with a
  digest of the body. The exact same body again posts nothing. A rebuilt
  attestation differs (its timing, at least) and is posted, which is right: CI
  reads the latest attestation for a commit.
- **An admin key.** swamp-club lets any user read issues and ripple, but only an
  admin may move a status past `open` or `closed`, assign, look up assignees
  (and so check the team), post attestations or lifecycle entries, or set the
  type. A 403 says so.
- **One driver per issue.** issue-lifecycle keeps driving every issue it already
  has. The Lab adapter's `claim` refuses an issue that has an issue-lifecycle
  instance in the repository, `issue-<N>`: a definition of type
  `@swamp/issue-lifecycle` by that name (including the one direct type execution
  writes), or, when no definition is found, its `state` data. It refuses even
  once that instance is done, and writes nothing. Two drivers would both write
  the issue's status and history, and migrating an issue between them is not
  supported; deleting the issue-lifecycle instance is the way to hand an issue
  over. The check is stagecraft's alone and read-only (`beforeClaim`, a hook the
  shared `claim` calls once the ticket is fetched).
- **Forked, not shared.** The client is a fork of issue-lifecycle's
  (`extensions/models/_lib/tracker/backends/swamp_club.ts` at the repository
  root). The two are published as separate packages, so neither can import the
  other, and issue-lifecycle is left unchanged for now. The fork keeps the
  endpoints, Bearer auth, the one-step status order, the `auth.json` reader
  (with its `swamp.club` to `swamp-club.com` rewrite), the credential precedence
  and the assignee lookup. It differs where the contract asks: the issue number
  is per call, failures are `TrackerError`s rather than best-effort nulls and
  warnings, there is no `/healthz` probe, assignment fails loudly, and the
  stored key stays with its own server. "Own server" compares parsed origins, so
  case and a default port do not matter. An `auth.json` that is not a JSON
  object, or has a `serverUrl`, `apiKey` or `username` that is not a string, is
  an `auth` error; any url on the `swamp.club` host is rewritten. A reply that
  stalls or breaks off after its headers is `upstream` too.
- **Known gaps.** swamp-club refuses some payload text (swamp-club#2284: a
  string that begins with a dollar sign, among others). The adapter does not
  guess at those rules; the refusal arrives as `invalid` with swamp-club's own
  reason, and the caller rephrases. Issue reads are rate limited per IP.
  `assign` reads the assignees and then writes their union, so an edit made in
  between is lost.

### The built-in tracker

**Decision.** `@swamp/stagecraft/tracker` keeps tickets in swamp data on the
tracker instance, for a project with no external tracker. It implements the
whole contract, `create` and the history capability included, and makes no
network call unless a peer is a swamp serve ("Relations to another tracker"). Its
tracker name, the `externalRefs` key, is `builtin`.

- **Ids.** A ticket's id is `<prefix>-<n>` (`blog-12`): the instance's `prefix`
  (see "Keys are stagecraft's"), then a number from a counter kept in the
  tracker's own data, one `counter-<prefix>` record per prefix. Lowercase,
  because it is also a record name and an instance name: the ticket's first work
  item takes it as its key. The display id is the id, and any case finds it.
  `create` may instead take an id the caller supplies (see "Supplied ids").
  `create` runs under the tracker instance's lock, so two creates never take one
  number. A counter that does not exist yet (a new tracker, a recreated one, a
  new prefix) starts above the highest `n` among the repository's built-in
  tickets with that prefix (a data query over `issue` records) and its model
  definitions named `<prefix>-<n>` or `<prefix>-<n>-...` (the definition
  repository's `findAllGlobal`), so recreating a tracker never reuses an id its
  work items carry. `create` also passes over a number one of its own ticket
  records or any definition already has (a key started by hand, another
  tracker's started work item, a crash between writing the ticket and moving the
  counter), so the counter is a floor, and it is written after the ticket. Once
  its counter exists, a tracker does not see another instance's tickets, so two
  built-in trackers with one prefix can both file `blog-5`; `claim` then
  qualifies the second work item's key (`blog-5-<instance>`).
- **Records.** `issue-<id>` is the ticket (origin `builtin`), latest version
  read, five kept. A comment is a `comment-<id>-<uuid>` record and a lifecycle
  entry an `entry-<id>-<uuid>` record, each written once and kept by version
  count, never by age, so a ticket's history outlives any retention window.
- **Statuses and types are the instance's own lists.** `statuses` defaults to
  `open`, `in_progress`, `shipped`, `closed`; each key is also the status name,
  so the `statuses` map every tracker has is the identity. A new ticket starts
  in the first; a ticket may move between any two, since the factory decides the
  order, not the tracker. An entry must name a declared status. `types` defaults
  to `bug`, `feature`, `security`.
- **Assignees.** A ticket keeps `assignees`, swamp usernames, so the tracker has
  the assign capability; `publish` adds the stored login's username when a work
  item starts. A record written before assignees has no field and reads as no
  one assigned.
- **Claim.** A ticket's work items take the ticket's id as their key: `blog-12`,
  then `blog-12-2` (see "Keys are stagecraft's").
- **Supplied ids.** `create --input id=SREMON-2131` files a ticket whose display
  id is the id as written and whose id, and so its work item's key, is the id
  lowercased (`sremon-2131`). The id must be the key alphabet in either case,
  have a letter, and fit swamp's 64 characters; it is refused when this
  tracker's `issue-<id>` exists, when any tracker's ticket has that id (the same
  data query `highestNumber` makes; without a data query, only this tracker and
  the definitions are checked), when a definition has that name, and when it is
  in the tracker's own `<prefix>-<n>` form, so the counter never meets one and a
  recreated counter's start is never raised by one. The counter is neither read
  nor written. The id is a label: nothing reads the other system's ticket.
- **One method at a time.** `set_status`, `set_type` and `create` read a
  ticket's record and write a whole new version, so, like the ledger, they rely
  on swamp running one method at a time per tracker instance.
- **Settings on the instance.** `prefix`, `statuses` and `types` are the
  instance's global arguments, as are Linear's `teamId` and `types`. A factory
  definition names only the tracker's kind ("The factory's tracker").

**Why a counter.** #2966 replaced #2744's slug-and-suffix ids, which were too
long to say, type or show
(`blog-using-stagecraft-organizing-shipping-blog-posts-6r6t`); see the decision
log. The counter is unique within one swamp repository's data: two clones with
separate local data can each file `blog-5`, and since work-item definitions are
committed files, the clash shows when they merge. Share one datastore, or file a
tracker's tickets from one place.

### Relations to another tracker

**Decision (swamp-club #4376).** A built-in ticket may be `blocked_by` or
`related_to` a ticket in another tracker, named `<tracker>:<id>`, and stagecraft
records and reports that relation. **It applies no rule of its own.** Whether a
blocker stops work is each factory's to decide, in its stages (Seth), so `claim`,
`publish` and the definition schema do not change, and the record says what a status
is called, never whether it means finished.

- **The reference.** Split at the first `:`. The tracker is a model name and the id
  is opaque, in its own case. Built-in ids (`supplied()` included) and model names
  cannot hold a `:`, so no local id is read as one. Only the built-in tracker parses
  `to`: another tracker's ids may hold a `:`.
- **One-sided.** The other tracker may not be writable from here, so only the
  subject's outgoing side is written, and the rule that a relation is kept on both
  tickets holds for local ones alone. There is nothing to race, or to finish after a
  crash.
- **Stored in the existing fields.** `issue` and `display` hold the qualified text.
  A new field would be stripped when an older version parses and rewrites the record
  (`BuiltinIssueSchema` strips unknown keys), leaving a bare id that reads as a local
  ticket. As written, an older version keeps the relation through a rewrite, refuses
  to `unrelate` it, and links to a ticket page that is not there.
- **Read when asked.** `relate` (to keep the stable id) and `fetch_issue` read the
  other tracker; the adapter's own ticket read does not, so `claim` and `publish`
  never contact a peer and a peer being down costs them nothing. A read never
  throws, but a record that cannot be written fails `fetch_issue`, so an older one
  never looks current, and reads stop after 10 seconds each and 30 a call, because the tracker
  instance's lock is held meanwhile.
- **The record.** `relations-<id>`, beside the ticket, since "no read overwrites" a
  built-in ticket. It lists every relation, local ones too, so a factory has one
  place to read. A method has no return value, so a record is how `fetch_issue`
  returns it; a log line does not reach `--json`. It keeps status, id and display,
  not the other ticket's title or body, so little crosses repositories.
- **Peers.** Another instance in the repository needs no configuration. Otherwise
  `peers` names a repository by absolute path or a serve by URL, read with the swamp
  binary's `data query`: local and remote flows both. A peer wins over this
  instance's own name, since two repositories may both call their tracker `board`. The reader is its own, in
  `_lib/tracker/backends/builtin_peers.ts`: the seam keeps tracker code from
  `studio_remote.ts`.
- **Credentials.** A peer's optional token is a sensitive argument from a vault, for
  whoever is not logged in; otherwise swamp's stored login for that URL applies, which
  is per server. A peer's URL comes from a definition, so unlike the studio's reader,
  whose server the operator chooses, the child takes only its account and its own
  directories from the `SWAMP_` environment, kept by name as the integration
  harness does, since a list of what to drop misses each new variable. The token goes in a private temporary file, removed
  however the read ends: `--token` would show in process listings. It goes when the
  read is aborted, not when the child exits, since a child that ignores SIGTERM or a
  descendant holding its pipes can outlast the read, and a file whose write fails is
  removed too (swamp-club #4433).

**Why not a rule in stagecraft.** An earlier answer had dependencies warn and allow an
override (2026-09-30). A warning is a rule too, and one strict factory and one that
ignores dependencies would both be wrong under any default. A definition setting was
considered and declined: a stage already says everything a setting could.

**Why built-in only.** Linear and the Lab have nowhere to keep a foreign reference.
The contract does not change; if a tracker written as an extension wants this, it is
an optional capability in `describe`, which does not move the contract version.

**Known gaps.** The other ticket shows nothing unless related from its side. A deleted
ticket reads as `not_found` until someone runs `unrelate`. A repository path reads as
unresolved where it does not exist. A snapshot peer reports its last read. Status is
not shown in the studio, which reads stored tickets; an external relation there is
plain text. A factory's check is a stage, so it runs however the work item started,
and a person or agent following it could still get it wrong: nothing but the factory
enforces it.

### Start from a ticket

**Decision.** Every adapter has a `claim` method (`_lib/tracker/core/claim.ts`,
exposed by `trackerMethods`). It keeps a **ticket index** on the adapter
instance: one `ticket-<stable id>` record per ticket, naming the ticket's
current work-item key, the factory it starts under, and the keys of its earlier,
finished work items. A ticket finds its work item without scanning every
instance.

`claim` fetches the ticket (by stable id or display identifier), reads its
record, and reads the named work item's run through swamp's `readModelData`:

- **No record:** it loads the factory (checked in full), generates a key no
  definition uses from the ticket's display id and title (a built-in ticket's
  first key is its own id), **writes the record first**, and prints the
  work-item `start` command with the ticket's `externalRefs`. The driver runs
  it.
- **A record whose key has no run:** a reservation whose start never ran. The
  same key and command are printed again, and the index is not written. A
  different factory is refused while the reserved one loads. Once the reserved
  factory no longer loads (deleted, renamed or made invalid), so its start can
  only fail, a different factory that loads takes the reservation over: the
  record is rewritten with the new factory and the **same key**, and the new
  start command is printed. The key stays because the failed start may have left
  a definition under it, which a fresh key would orphan. A dry run says the
  reservation would move and writes nothing.
- **An active run:** reported with its stage and its factory; the index is not
  written. A different factory passed is named as not used.
- **A terminal run** (done or abandoned): the ticket may start a new work item.
  A new key is reserved, and the old one goes to the front of `previous`.
- **A run a retarget moved to another ticket** (its journal has a `retargeted`
  event from this ticket): counted as finished, so a new key is reserved. The
  retarget's `publish` points the new ticket's record at it ("Retargeting",
  under "The publisher").
- **A run a rebind moved to another tracker** (its journal has a `rebound`
  event away from this instance and this ticket): counted as finished, the
  same. A record `adopt` marked for a work item not rebound here yet is refused
  while the work item is active, and free once it has finished ("Rebinding").
- **A run whose `externalRefs` name another ticket with no such retarget:**
  refused, since the index and the work item disagree.
- **A ticket marked a duplicate:** refused, naming its primary ("Duplicates").

`--input dryRun=true` reports the ticket's work item, or that it has none, and
writes nothing, not even the snapshot: a driver checks a primary with it.

**Two claims of one ticket.** `claim` reads the record and then writes it, so it
relies on swamp running one method at a time per adapter instance, as the
delivery ledger does. The adapter instance exists before any claim, so swamp's
per-instance lock applies, and a second claim of the ticket waits and then finds
the first one's reservation.

A claim that succeeds also refreshes the ticket's `issue-<id>` snapshot, as
`fetch_issue` does, after the index is settled. A refused claim writes nothing.
A failed snapshot write is logged as a warning and does not fail the claim: the
index record is the claim's result, and the next read refreshes the snapshot.

`factory` is only needed when a new key is reserved. `claim` never comments,
moves or assigns the ticket; that is the publisher's (GW-17).

**Why write the index first.** A crash between reserving and starting then
leaves a reservation, which the next `claim` hands back, and the start command
is safe to repeat (`start` refuses a work item that has started). Writing the
index after the start would leave a started work item that no index names, and
finding it again would mean scanning every work item.

**One run from a ticket** (swamp-club #4987). The shipped
`@swamp/stagecraft/start-from-ticket` workflow claims the ticket and starts the
key the claim reserved, in one run. It is generated from the claim workflow's
own jobs, under the one run id, because its start step reads the claim round's
record (`round-claim-<run>`, which now carries the claim's answer: the key, the
factory, the ticket, its refs and title, and whether a start is due), and a
nested claim workflow would run under a run id the outer workflow cannot name.
The start step names the work item by type and key (`modelType` and
`modelName`), so swamp creates its instance and takes its lock as for any step.
It passes the claimed ticket's refs, which start checks against the index, so
an index read that fails cannot start the work item without its ticket (review
of #4987). It is skipped when the ticket's work item is at work already. The
workflow's claim rounds take `startsNext`, so the claim's answer says the run
starts the key instead of printing a start command. claim's behaviour, key rule
and printed command are otherwise unchanged, so a driver part-way through a
claim and its printed start is not broken.

**start reads the claim.** A plain `start` of a key the bound tracker's index
has claimed takes the claim's ticket when given no ref under that tracker, and
says so; refs naming another ticket there are refused, naming the claim, and so
is a factory other than the reservation's. The index is read through
`readModelData` on the bound instance, as a worker's start reads its factory's
snapshot, so it answers the same in the repository, under a serve and on an
enrolled worker (measured). An unreadable index warns and starts with the refs
given. A start that leaves the work item with no ticket on the bound tracker
warns that nothing will be published there. The engine reads the records as
data (`start_claim.ts`), so it imports nothing of the tracker layer.

**Why a workflow, and not claim starting the work item.** The printed command
was there because a method could not run another instance. Since then a method
can (`runModel`, which writes already publish through, #4916), so the
alternatives were measured on swamp 20261120, locally, under a serve and with
an enrolled worker:

- **claim starts the work item itself** (`runModel` by type and name, which
  creates the definition): it worked locally (the whole claim 461 ms) and under
  a serve, and the start published. On a worker, swamp refuses it ("context.
  runModel() is not available in remote execution"), so the key is reserved
  and nothing starts; and `runModel` takes no lock on its target, so a start of
  the same key run by hand could race it. Rejected.
- **start claims the ticket**: the same `runModel` limits, reversed, and the key
  is the instance's name, fixed before `start` runs. Either the driver guesses
  claim's key (the ticket's id, `-n` for later work, qualified when taken),
  which is no better than the printed command, or the key rule gives way to a
  name the driver chose. Rejected.
- **A workflow (chosen)**: a claim job, then a start step resolving its
  instance name at run time from the claim's record. It worked locally (0.8 s),
  under a serve (0.6 s) and with the start job placed on an enrolled worker
  (1.5 s), each start publishing to its ticket. No core change is needed.

**Retention.** Index records are never collected by age: a ticket's record must
outlive its work items. Only the latest version is read, so twenty versions are
kept. A record's `previous` list is kept whole: it grows by one key for each
finished work item of the ticket, which is accepted because a ticket rarely has
many.

**Only the run's own key counts.** swamp's `readModelData` labels every record
it returns with the name asked for, including data it attributes to that name
from an earlier definition. `claim` therefore uses only a run record whose `key`
is the claimed key.

**Known gaps.** The index lives per adapter instance, like the ledger, so keep
one instance per tracker workspace. A work item started directly with
`externalRefs`, not through `claim`, is not in the index until a publish moves
the index to it. A claim on another tracker instance than the factory's is not
read by `start`. The index follows a
retarget only once `publish` runs, so a `claim` of the new ticket in between
reserves a second key, and that `publish` is then refused. A reserved key has no
definition until it starts, so `claim` only avoids existing definitions: two
tracker instances that share a prefix can reserve the same key for different
tickets (claims on different instances take different locks), and the second
`start` is then refused, since the key has started. Two drivers running the
printed `start` at once race as any first start does (see "The model types").

## Tests on the real engine

**Decision.** Besides the unit tests, which run against fakes
(`_lib/engine/fake_swamp.ts`, `memoryStore`), an integration suite drives
stagecraft through the installed swamp CLI. Each test gets a throwaway repo
(`swamp init --tool none`, then `swamp extension source add` of this directory),
runs methods by direct type execution, without `--log` as the skill does, and
reads results back from swamp's storage with `swamp data query --single --json`.
Code: `integration/harness.ts`, `integration/engine/cli_test.ts`;
`integration/extension/skill_test.ts`, which checks every command the driving
skill shows and runs its worked example as written; and
`integration/tracker/tracker_test.ts`, which runs the Linear and swamp-club
adapters with their credentials in a vault made inside the temp repo, against
their local fakes.

### Why

Fakes can only show what their author believed about the engine. The GW-6 smoke
run showed the gap: swamp reads a model's type from the source without running
it, so a type given as a constant never registered, and no unit test could see
that. The first suite automates that smoke run. It also closes a GW-4 question
by checking that every payload version and the pinned factory definition read
back from swamp's storage still have the digest taken before they were written.

### How it runs in verification

The suite needs to run the swamp binary, write a temp dir and read the
environment, so it is its own command, `integration`, on the stagecraft target
in `verification/checks.yaml`. The unit `test` command never reaches
`integration/`. A separate command was chosen over widening the unit tests'
flags, so that tests of the pure runtime keep their guarantee: they read files
and nothing else.

Both commands also have `--allow-net=127.0.0.1`, only because the tracker tests
serve a local fake of each tracker's API
(`_lib/tracker/backends/linear_fake.ts`,
`_lib/tracker/backends/swamp_club_fake.ts`) on a free port. Nothing reaches a
live service. The state piece still makes no network calls; its tests would pass
without the flag.

What those flags do not limit:

- `--allow-run=swamp,git` is not a sandbox. The spawned binaries run with the
  caller's full rights. git is there for the descendant-build test, which plays
  a stage's work checking ancestry in a temp repository with no user or system
  git config.
- `--allow-write` is unscoped, because the temp dir is only known at run time.

What the suite depends on:

- **swamp on `PATH`.** Without it the suite fails rather than skipping, so it
  can never pass by checking nothing.
- **The caller's HOME.** swamp's config and stored login and deno's npm cache
  come from the host. That is what lets the suite run with no network. With a
  fresh HOME, swamp needed the network to load the extension. What the suite
  writes there, measured by running it against a copy of HOME on swamp
  `20260929.002922.0` with a warm cache: nothing under `~/.config/swamp` (config
  and login are only read, and the harness turns telemetry and update checks
  off, `SWAMP_NO_UPDATE_CHECK=1`, which would otherwise reach the network and
  write `~/.swamp/last-update-check.json`). swamp's embedded deno opens its
  caches in `~/.swamp/deno-cache` for writing while it loads the extension, and
  adds to them when the extension's dependencies are not cached yet, as any
  swamp run does. The deno test runner keeps its own cache under `DENO_DIR`.
- **The swamp version on the host.** The suite logs `swamp --version` at the
  start of each run, and the path of each repo it creates. It last ran against
  swamp `20260929.002922.0`.
- **Only stagecraft changes trigger it.** A swamp upgrade that breaks stagecraft
  is caught by the next stagecraft change, or by running
  `deno task test:integration` by hand.

Each swamp call runs in the temp repo with telemetry off. The harness sets
`SWAMP_NO_TELEMETRY=1` in the environment of every call rather than passing
`--no-telemetry`: swamp reads the variable before it parses arguments, so it
also covers `swamp --version`, which refuses any other option. `swamp --help`
lists only the flag; the variable is read in swamp's CLI entry point
(`isTelemetryDisabledByEnv`).

Every inherited `SWAMP_` variable is removed from swamp's environment except
`SWAMP_HOME`, so nothing is written into the source tree, another repo,
datastore or server. The rule is by prefix, not a list of known variables: swamp
reads dozens of them (`SWAMP_REPO_DIR`, `SWAMP_DATASTORE`, `SWAMP_MODELS_DIR`,
`SWAMP_SERVE_URL` and more) and adds new ones, and a hand-kept list had already
missed several. `SWAMP_HOME` is kept because it moves swamp's user directory
(config, stored login, the runtime that loads extensions), which the suite takes
from the caller like `HOME`. The cost: `SWAMP_DEBUG` and `SWAMP_LOG_LEVEL` are
removed too, so to see more of swamp's logging, run swamp by hand in the repo
the suite logs. Code: `swampEnv` in `integration/harness.ts`. That includes
`SWAMP_API_KEY` and `SWAMP_CLUB_URL`, so the swamp-club adapter never picks up
the host's key; its test also sets `apiKey` and `url`, so the host's stored
login is not read either.

**Out of scope.** Remote workers and `swamp serve` are not covered. A factory
read on a remote worker arrives as a plain object with `_globalArguments`, and
that shape is still unconfirmed against the real engine. The driving skill is
GW-8. Dispatch and usage run through the CLI in the summary test.

## Saved scenarios

**Decision** (swamp-club #2805; inline since #2884). A factory can be tested
before anyone runs work on it. Saved scenarios are the `scenarios` list in the
factory's `globalArguments`, beside its `definition`, one engine call per step
(the format is in REFERENCE.md, "Saved scenarios"). swamp checks their shape
with the rest of the factory's arguments (`SavedScenariosSchema`, which also
refuses two with one name). The factory's `validate` runs every one after the
schema and graph checks, and fails listing each step that did not do what its
scenario said, as `scenarios.<index> (<name>) step <n> (<label>): <message>`.
The runner is `_lib/engine/scenario.ts`.

**Why.** A factory definition is code people run work on, and its graph analysis
says what can happen, not what does. A scenario pins a known path, including the
gate messages a person or agent sees when a step is refused
(`expect: { refused }`), so a definition change that breaks one fails `validate`
wherever it runs: an author's machine, or CI through `examples_test.ts`. The
walks that were code in `factories_test.ts` are now the examples' scenarios, in
each example's `scenarios:` block; what stayed in code inspects CEL results on
the run a scenario leaves.

What it rests on:

- **In process, on `committingStore(memoryStore())`.** The runner calls the same
  operations a work item's methods do (`startRun`, `recordProduct`,
  `recordApproval`, `advance`, `grantOverride`) with the real gate evaluator,
  against a store that keeps nothing. That is good enough for now; revisit with
  data. A factory's dozen or so scenarios run in well under a second.
- **A simulated clock.** It moves one second per engine reading, plus each
  `wait`, so cooldowns and waits are exact and a run is repeatable. Reading a
  frame's readiness does not move it.
- **Two actors.** Records and automatic moves are `agent:scenario`; approvals,
  declines, overrides and manual moves are `user:scenario`.
- **No Deno API.** The studio will run scenarios in the browser, so the runner
  and everything it imports stay free of Deno APIs; `scenario_test.ts` walks the
  import graph to check. It returns one frame per step, frame n for step n: the
  committed run, readiness from `evaluateTransitions`, `computeMetrics`, and the
  outcome.
- **In the factory, not in files** (#2884). Scenarios were files at
  `scenarios/<factory>/<scenario>.yaml`, keyed by a `factory` field that had to
  match the directory. In the factory's model definition they are schema-checked
  by swamp, travel with the definition to a remote worker (where `validate`
  could not read the files), and need no factory key, path rules or symlink
  checks. The cost is one longer file: a definition with fifteen or so scenarios
  runs to about 2,000 lines, which the studio parses whole on each change.
- **An agent writes them.** The studio views and simulates but never edits, so
  the skill says where scenarios go, the verbs, and to run `validate` after
  writing one (`references/scenarios.md`).

Scenarios have no includes: variants of one late path each repeat the walk that
reaches it. An include step would be its own change.

## Decision log

### 2026-12-14: a driver reads its own next record (swamp-club #5746)

**Decided.** drive and drive-call read and write only `next-<driverId>`,
which `next --input driverId=<id>` writes when the answer changed; the shared
`next` record is left to people and other readers. Seth, 2026-12-14: a
per-driver record rather than passing the step into drive-call; a duplicate
webhook delivery documented, not enforced; a result schema that refuses
drive's payload refused in drive and warned at validate, not in dispatch; the
loser of a simultaneous dispatch still refused with `exclusive`.

- **Why a record, not an input.** On 2026.12.11.1 any `next` run between two
  of a drive's steps rewrote the record it acted on. The expect triple kept
  every write correct, but a stale read could refuse a step, and a plain `next`
  landing between drive's dispatch and supersede steps made drive supersede
  its own live dispatch. Passing the step into drive-call fixes drive-call
  only; drive is the entry point, and a sweep cannot pass it a step without
  changing the sweeps users copied. drive's inputs are unchanged.
- **Its own spec.** A second record under the `next` spec makes
  `data.latest(item, "next")` ambiguous in swamp (measured on swamp
  20261214, format 2 and 3: swamp warns `spec-name-clash` and the read fails),
  which would break anyone reading the shared record. The copies live under
  `driver-next`, same schema. A computed name works in a guard and in
  drive-call's eagerly read `methodName` (measured).
- **driverId is a name.** A workflow builds the record name in CEL and cannot
  encode it, so `next` refuses a driverId swamp would refuse in a data name
  (`..`, `/`, `\`, a null byte; measured: case, dots, spaces and 80
  characters are taken), and drive fails at its first step, naming the rule.
  The only break from 2026.12.11.1, which took any id; a dispatch left open
  under such an id is closed by a person.
- **resultRefused.** The next record says when a workflow or behavior stage's
  own result schema refuses `{status, runId}`, which is all drive records.
  drive then skips dispatch, supersede and the call: before, it dispatched and
  ran the call on every wake and failed to record it until the interruption
  cap parked it. dispatch itself is unchanged, since a person or agent may
  record the richer payload the schema asks for.
- **Duplicates under one driverId.** Telling a second delivery's open dispatch
  from a dead run's needs a liveness signal (a lease, out of scope). The worst
  case is bounded and documented: the call runs twice, one dispatch closes
  interrupted, an advance may wait for the next wake (the two share the
  driver's record), and nothing takes a wrong step.
- **driver_turn.** A held item's cooldowns no longer set `recheckBy`, and a
  finished item is judged from its run record (`onEnterDue`) before any status
  view is built.

Not done: retired drivers' records stay (five versions each, written only on
change); no lease.

### 2026-12-11: the next step as data, a shipped drive workflow, and the driver's turn (swamp-club #5402)

**Decided.** A swamp workflow on serve can drive work items with no session,
and stagecraft gives it what it could not get before: the propulsion rule's
answer as data. Seth, 2026-12-11: the three pieces in one change; the drive
workflow ships with stagecraft, as run-on-enter does; no lease or heartbeat;
no driver built into serve.

- **One rule, rendered.** The rule moved to `next_step.ts`, which returns a
  record (`kind`, the exit, the call, the open dispatch, the expect triple, the
  person's decisions); the `next:` line is rendered from it, so the line and
  the data cannot disagree, and the record carries no meaning the line does
  not. `fix-dispatch` is the one kind beyond the issue's list: it is the
  existing "fix what dispatch not ready names" branch.
- **Written by a read, when it changes.** `next` is a read (no lock, no run
  record) that writes the `next` record only when the answer differs from the
  latest one. Not on every write: a cooldown can lift with nothing written, so
  a record written by writes goes stale, and every write would pay for it
  under the lock. Not by `status`, which stays a pure read. Measured: a read
  writing a work item's record works on a local v3 datastore while a workflow
  is its writer.
- **The driver's turn is a sibling of waiting**, not part of it: `waiting`
  means a person, and the Board shares its code and its record's shape.
- **drive and drive-call.** swamp reads a model step's `methodName` when its
  workflow starts (measured on swamp 20261211); nested, drive-call starts
  after drive has dispatched, so a behavior stage's method is known and its
  call runs as a top-level step, on v2 and v3 alike, with no in-process
  `runModel` bound. drive nests drive-call with `allowFailure` (which makes its
  job count as succeeded, measured), so a failed call shows on the drive-call
  run while drive fails only when its own writes are refused. Text in a call's
  inputs that holds `${{` from run data is passed literally (measured), so no
  refusal is needed.
- **Ownership without a lease.** serve runs a schedule once at a time, so an
  open dispatch under a driver's own id is dead; drive supersedes it, and the
  interruption cap parks a restart loop. One driverId per trigger. Two drives
  woken at once both read `dispatch`, and stagecraft allows parallel dispatches,
  so `dispatch` takes `exclusive=true`: refused under the lock while another
  dispatch of the stage is open.
- **runId.** The result evidence's `runId` is drive-call's run: the call's own
  for a behavior, the starting run for a workflow, since a parent workflow
  cannot read a nested run's id yet (swamp-club #5721).

Not done: dispatch (subagent) and interactive stages in drive (an agent's); a
driver built into serve; a lease or heartbeat.

### 2026-12-08: a terminal stage's onEnter call runs after the write that enters it (swamp-club #5095)

**Decided.** A terminal stage may declare `onEnter`, a swamp workflow or
behavior method stagecraft runs once when a work item enters the stage, on
every path in, global transitions included. Terminal stages only for now (Seth,
2026-12-08: name it `onEnter` so it can open to other stages later; a stage
that is not terminal already does its on-entry work as its own work). It runs
after the advance commits and publishes, in the same call, publisher-style; its
outcome is an `on_enter` journal event; `run_on_enter` runs it again until it
succeeds, and does nothing after. Delivery is at least once, keyed by
`<workItem>:<era>:<stage>:<cycle>`.

**Why the engine, not the definition.** A definition cannot say it today.
Global transitions reach a terminal stage from any stage, so there is no one
stage before it to put the cleanup in; and stagecraft never runs a stage's work
itself (a dispatch hands the driver a packet), so a "closing" stage in front of
each terminal stage runs only if a driver remembers to, and a work item left
there never finishes. Every entry into a stage is an advance (start and reset
land on the initial stage, which cannot be terminal), so hooking the advance
covers every path.

- **After the write, never inside it.** Run inside the transition, a failing
  or slow call would block or undo the finish, and the call's own writes would
  race the work item's. After it, the finish is committed whatever the call
  does, and the call sees the ticket at its new status. No retry runs by
  itself, as no publish retries by itself: status and the studio say the call
  has not succeeded, and a person, a driver or a workflow runs `run_on_enter`.
- **The publisher's routes.** A behavior runs through `runModel` in the
  write's process (v2, v3, a serve), falling back to a child swamp when swamp
  refuses a behavior from another collective (#4997); a workflow, which
  `runModel` cannot run, runs in a child swamp on the repository (v2) or
  through `SWAMP_SERVE_URL` (v3, workers). With neither (a local v3 repository
  with no serve, a worker with no serve) the call does not run, and the shipped
  `@swamp/stagecraft/run-on-enter` workflow runs it at top level: its first
  step writes the due call (`run_on_enter prepare=true`), the second runs it,
  and the last journals it (`record`). Measured on swamp 20261207: a workflow
  step's `workflowIdOrName` and whole `inputs` may be expressions over a record
  an earlier job wrote, but a model step's `methodName` is evaluated before
  the run starts, so a behavior call goes back through `run_on_enter`, which
  runs it in-process at top level.
- **Bounds.** A publish's: 30 s in the write's process (raced; `runModel`
  cannot be stopped), 90 s for a child.
- **Inputs.** The work call's blocks (`inputs`, `passAsInputs`, `let`,
  `inputsSchema`), and the reserved `_stagecraft` input when the
  `inputsSchema` declares it, as a stage's call gets it: the work item,
  factory, stage, cycle, transition, the stage's tracker status key, the
  ticket and the idempotency key.
- **Nothing on the ticket.** The `on_enter` event posts nothing; the call is
  the factory's, and says on the ticket whatever it wants to.
- **One write recorded twice.** An advance with an onEnter call writes the run
  and metrics records twice; swamp refuses a method output naming one data
  instance twice, so a method returns the last handle of each. The fake swamp
  now names its handles, as swamp does, so a unit test sees this.

Not done: a sweep that runs every due call (run-on-enter takes one work item);
a per-call time limit; onEnter on stages that are not terminal.

### 2026-12-07: the studio is a swamp app, in React, and serve hosts the same page (swamp-club #5272)

**Decided.** The studio runs as a swamp app in the dashboard, and `studio
serve` keeps working by hosting the same page (Seth, 2026-12-07: port to the
swamp app standard and use it in both places; a copy packaged for serve is
fine while serve lasts, since it will be deprecated in favour of the app; the
look stays the same, only the implementation changes).

- **React, same look.** The views moved from Preact to React on the app
  platform's React, file for file, with the same markup, class names and
  `studio.css`; no kit components or Tailwind. Signals stay in `state.ts`
  through `@preact/signals-core`, and each view reads them with
  `@preact/signals-react`'s `useSignals()`.
- **One data layer.** The page reads only through app requests and answers
  its own `/api` routes with the server's router, so serve and the app share
  every route ("The studio server"). The engine's read code is bundled
  unchanged: the app's Vite build resolves `npm:` specifiers to its own
  `node_modules` (pinned to the same versions, so push audits what ships) and
  `jsr:` ones to Deno's cache for `deno.lock` (`deno_resolve.ts`), with
  `@std/path` as its posix module in the browser.
- **Files.** `files:read` with patterns by file type (factory definitions,
  skills, `**/*.md`, `**/*.css`, `**/*.woff2`), since prompts and themes can
  live anywhere; wider than serve's routes, which read only what a definition
  names (Seth's call). A factory whose file cannot be read (a datastore
  definition, or a viewer under serve without `read` on
  `access:swamp/repo-files`) shows its definition rebuilt from `model.get`,
  under a path that says so.
- **Theme.** The repo theme's stylesheet goes in as a constructed stylesheet
  (serve's CSP refuses inline styles) and its fonts as `FontFace` from bytes
  (an app's `font-src` is its own path); checked in the dashboard's sandbox.
  The dashboard's light or dark picks the studio's palette.
- **Copy.** A Copy the frame may not write opens a box with the text selected
  for Ctrl+C. Direct copy in the dashboard is a follow-up after swamp-club
  #5495: declare `clipboard:write`, platform 1.9, call the SDK's `copyText`
  when the host lists `clipboard-write`.
- **The serve copy.** `deno task build:studio` builds the page with the app's
  Vite config for serve (`vite.serve.config.ts`, React bundled in production
  mode) into one `app.js`, embedded as before. Reading a remote serve, serve
  names a slower pace in the page (`stagecraft-poll`) and answers only theme
  files (`.css`, `.woff2`) from the repo.

**Measured.** `model.search` takes 2 to 9 s on the local dashboard, where
`data.query` takes about 10 ms; the page shares one factory listing between
requests until the next relist, and a Board opens in 2 to 4 s.

### 2026-12-01: record a dispatch's product as soon as its result is in; usage follows with record_usage (swamp-club #5292)

**Decided.** The skill told drivers to wait until every subagent had handed
back, then record the product with `dispatchId` and `usage` on one write
(#4949). Usage comes from the harness's report (in Claude Code, a task
notification's `<usage>` block), and when that is late or never arrives, after
a compaction say, the driver kept waiting and the work item stalled; one sat
idle for 15 hours. Now the skill records the product as soon as the result is
in, carries whatever usage is already reported, and records each later report
with `record_usage` when it arrives, whatever stage the item is at by then. A
driver never ends a turn waiting for usage. A report known to be lost is
recorded as nothing, never estimated, and the dispatch stays partial.

The engine already allowed this order, so its behaviour is unchanged. A product
write without `dispatchId` or `usage` is accepted and closes the entry's only
open dispatch (#5032). `record_usage` takes no expectation and attaches to a
dispatch that is closed or that the item has left.

**How it fits #4949 and #5032.** Usage is still kept per subagent, each
subagent takes it once, and a dispatch is complete only when every subagent has
reported, whenever the reports arrive. A product write still closes its
dispatch, and `record_usage` still never closes. So a dispatch can now be
closed with its usage still partial. A sent-back subagent still gets one entry
with its reports added together, recorded once its fixed product is accepted
and its last report is in.

**Wording.** `partial (dispatch ended)` claimed that a closed dispatch's
missing subagents would never report. Under this order they usually will, so
every partial dispatch, open or closed, now reads `partial: r of n subagents
reported, usage still to come`, in the write line and the summary.
`DispatchUsage.ended` is renamed `closed`. The metrics field
`dispatchesPartialEnded` keeps its name, since it is a stored record that
queries may read, and is documented as the partial dispatches that are closed.

**Considered.** A `next:` line pointing at missing usage: `next:` is about
moving the work, and a nag for a report that may never come would be noise. The
summary already shows partial dispatches. Letting a product write name its
`dispatchId` without usage, so that with two dispatches open a usage-less write
still closes the right one: that belongs to #5061. Until then the skill says to
carry any usage already in, which names the dispatch, and otherwise that
dispatch stays open until the item moves on.

**Compatibility.** No schema or argument change, and the model version is
unchanged. Only method descriptions and output wording change. Run records read
as before.

### 2026-11-24: stage re-reads an open dispatch; the product write that finishes the work closes it (swamp-club #5032)

**Decided.** The report asked `dispatch` to re-print an open dispatch instead of
opening another, because drivers ran it again to re-read a packet that had
scrolled away, which burned a slot of the cap and left an "open" dispatch
nothing pointed to closing. `dispatch` stays one attempt per call: the cap is
the runaway-loop guard, it counts attempts, and a re-print would let a crashed
attempt retry forever under one id. Every other write either adds or refuses on
a repeat; the reads (`status`, `stage`, `open_dispatches`) are how to look
again. So the fix is the read and the close:

1. `stage --input detail=full` prints an open dispatch's subagent prompts
   exactly as sent, between the lines `dispatch` printed them with, after
   everything else so `next:` follows the last end line; the short form says
   they are there. Before, `stage` printed only the prompt they start with and
   the result paths, so a dispatch stage had no exact re-read. `dispatch`'s
   output names the re-read on its second line, before any prompt, and the
   loop in the skill says never to dispatch again to read.
2. A product write closes its dispatch as `succeeded`, in the same commit, when
   it leaves every product one of the stage's own exits needs from the work
   (the products its `artifact-*`, `findings-*` and `evidence-recorded` gates
   name, among those the packet lists) recorded since the dispatch's
   `dispatched` event. A stage's products are often alternatives (a plan, or
   the duplicate-of only another path records), so one exit's needs are
   enough, not every product. An exit whose needs another exit's include and
   exceed does not count (the check stage's failed exit needs checks; passed
   needs checks and quality, and checks alone may be half the work). A stage
   whose exits gate on none of its products (a call stage gated on an
   approval) closes when all of them are recorded. A dispatch that sent
   subagents also waits for every product their prompts told them to write, so
   the first subagent's product meeting one exit's needs does not close it
   while the others' prompts still matter (found by the adversarial review).
   The dispatch is the one the write names by `dispatchId`, or, with none (interactive work and a call's
   result evidence carry no usage, so no id), the entry's only open one.
3. `next:` says `finish open dispatch <id> and record ..., or close it with
   record_outcome if abandoned`; at the cap with a dispatch open it adds that
   closing an abandoned one as `interrupted` frees its slot. `status` and
   `stage` print one line on closing a dispatch nobody will finish when two are
   open, or one is open at the cap.

**How closing relates to #4949.** Usage and the outcome stay separate facts. A
product write carries its dispatch's usage (#4949) and may now also close it;
`record_usage` never closes, since it is for work that records no product;
`record_outcome` stays for `failed`, `interrupted`, and work whose products the
rule above does not see. A late `record_usage` still attaches to a closed
dispatch, and `partial (dispatch ended)` keeps its meaning: an outcome is
recorded and not every subagent has reported. (Since #5292, 2026-12-01, the
product is recorded before its usage when the usage is late, `record_usage`
takes the rest, and the wording is `usage still to come`.)

**Considered.** Re-printing the open dispatch by default (the report's fix),
with `supersedes` or `record_outcome` to start another: it changes what
`dispatch` means and stops the cap counting silent retries. Refusing `dispatch`
while one is open: a second refusal path for the same mistake, when pointing at
`stage` costs nothing. Closing on every declared product: the examples' plan
stages declare `duplicate-of` too, so nothing would ever close. Evaluating the
exits' gates on the write: a finding or an approval would keep finished work
"open", and the write would need the CEL context.

**Compatibility.** No schema change: `outcome` and the `outcome` journal event
exist, so run records read unchanged, and their open dispatches stay open until
closed. A record that reached the cap through a re-read dispatch closes it with
`record_outcome` `outcome=interrupted`, which frees the slot (interrupted ones
count against `maxInterruptionsPerCycle`, not the cap) and lifts the park
through the commit's awaiting check. Metrics count new finished dispatches as
`succeeded` instead of `none`; trackers hear nothing new, since a succeeded
outcome is not news on a ticket.

### 2026-11-22: a write publishes to a separate-extension tracker on a v3 datastore with no serve (swamp-club #4996)

**Decision.** On a v3 datastore with no `SWAMP_SERVE_URL`, a work-item write
bound to a tracker written as a separate extension publishes in its own
process: it runs the publisher's new `publish` method through `runModel`,
which drives publish-work-item's rounds and calls the tracker's `operate`
through `runModel` ("Publishing after each write", above). It is bounded as the
shipped trackers are (#4983): 30 s for the publish and 10 s an `operate`, each
raced, a lost race stopping the run. v2, a v3 repository with
`SWAMP_SERVE_URL`, and enrolled workers keep the child publish-work-item run.
This narrows the gap 4916 accepted (its entry, below): the trackers it leaves
out are those installed from the registry in another collective.

**Why.** v3 becomes swamp's default datastore format, and the child cannot run
on a local v3 repository while the write holds the one writer lease: a nested
swamp joins a parent's per-model locks (`SWAMP_LOCK_HOLDER_TOKENS`), not its v3
lease, so it waits 60 s and exits 75 (swamp #4998, beside #4993). `runModel`
runs in the write's process under its lease. Its check (swamp core,
`ModelInvocationService`) skips a caller that is not a pulled extension
entirely, allows a target that is not one either, and otherwise needs the
target in the caller's manifest `dependencies` or the same collective, reading
only the caller's manifest (swamp #4997). Measured on swamp 7b758e05 with a
pulled @swamp/stagecraft 2026.11.21.3 and probe extensions: a runModel to a
model in the repository's own `extensions/` answered ok in about 10 ms on v2
and v3; one to a model pulled under another collective was refused on both
("Extension "@swamp/stagecraft" cannot invoke behavior type ... add ... to
dependencies in manifest.yaml"). A tracker author can do nothing about the
refusal: stagecraft would have to list every tracker.

Measured, on the same build: a method that raced a `runModel` call stalled on
a socket that never answers against a 2 s timer returned at 2.0 s, swamp exited
at 2.4 s, the abandoned call wrote nothing, and the next writer took its lease
in 0.38 s; a record a nested `runModel` wrote is read back at once in the same
v3 process. With stagecraft installed as a user has it (the pulled layout,
this change copied in), a `start` bound to the notes tracker on a local v3
repository went from `not published to tracker 'notes-pub': this repository's
datastore is v3 ...` in 467 ms to `published to tracker 'notes-pub'` in
651 ms; with the notes tracker pulled under another collective it says `not
published ...: swamp will not run tracker 'notes' from stagecraft in this
process, since it is installed from another collective (swamp #4997): run
publish after the write, or run writes through a serve with SWAMP_SERVE_URL
set in its environment`, logging swamp's own words. The integration suite runs
stagecraft as a source, which `runModel` never checks, so it covers the
allowed path only.

**Concurrent writes (swamp #4992: `runModel` takes no lock on its target).**
On a local v3 repository one process writes at a time and a write's publishes
run one after another, so nothing runs unlocked at once. A write that a serve
with no `SWAMP_SERVE_URL` runs now takes this route too, and a serve runs
methods at once. Every record the publish writes is keyed by the work item or
its ticket: on the publisher `cursor-<key>`, `delivery-publish-*-<key>-<v>...`,
`ticket-<id>` and the run's own `round-publish-<run>`, and on the tracker its
`answer-...` records, named after those. The sweep's record is the only shared
one, and a write's publish passes no sweep. So two writes on different work
items share no record, and two on one work item are serialised by its own
lock; this is the exposure the shipped trackers' `runModel` publish has had
since #4916. What a tracker keeps in its own records is its author's. No guard
is added. An `operate` that loses its race keeps running until the process
exits; in a serve, a long-lived process, it may finish late. An answer that
lands before the next publish is recorded, not repeated; a publish that starts
before it lands may make that write again, as after a child stopped at its
90 s (read from the code, not measured).

Alternatives not taken: the in-process route on v2 and through a serve too
(about 0.6 s a write against 1.2 to 1.4 s), which would widen the #4992
exposure and give up the child's per-model locks for speed alone; a detached
child that waits for the lease after the write exits, ruled out in 4916 since
the write cannot say how it went; loading the tracker's module into the
write's process, which shares code across extensions; and a target-side
opt-in or a lease hand-off, which are swamp's (#4997, #4998).

### 2026-11-21: a publish stops waiting on a tracker that does not answer (swamp-club #4983)

**Decision.** Two bounds on how long a publish holds its locks against a
tracker that does not answer.

- **A sweep stops on an unreachable tracker.** `@swamp/stagecraft/publish` with
  no `workItem` passes its run id to each nested `publish-work-item` run
  (`sweep`). When a work item's publish stops on a failure of kind `upstream`
  (a timeout, a refused or dropped connection, a 5xx, a reply that cannot be
  read), `auth` or `rate_limited`, its round records the reason in the sweep's
  `pending` record (`stopped`, `stoppedAfter`, and `stoppedBy`, the failure
  kind). The sweep's `forEach` guard then
  skips the rest. A nested run that starts after the stop asks the tracker
  nothing and stops as skipped, as a backstop. The skipped work items stay
  behind, untouched, and the check fails naming them and the cause (the
  tracker did not answer, refused its credentials, or is rate limiting); the next
  sweep or write retries them. `not_found` and `invalid` are about one ticket,
  so the sweep goes on past them. This covers trackers written as separate
  extensions too, since the publisher runs the same round method.
- **The publish after a write bounds itself.** A work-item write's in-process
  publish (`runModel`, trackers stagecraft ships) passes the tracker's
  `publish` `timeLimit: 30` and `requestTimeout: 10`, in seconds. Both reach
  the Linear and Lab adapters through the method context: each request's own
  timeout, joined to an abort signal for the whole publish, so the request in
  flight is cut off at the limit and every later one fails at once. A publish
  that fails past its limit throws with `PUBLISH_LIMIT_REACHED` in front, and
  the write prints `publish to tracker '<i>' did not finish in 30s; ...`. One
  that returns delivered everything, however late. The write is committed
  first and exits 0 either way, and what was delivered is in the ledger. The
  built-in tracker makes no network call and ignores the limits. A manual
  `publish`, the sweep (30 s a request) and the child route (90 s) are
  unchanged.

**Why.** A user on an Azure-blob v3 datastore saw a stalled publish hold a
tracker for 15+ minutes. Measured on 2026.11.20.8 against a loopback Linear
that never answers: each request waited its full 30 s; a sweep of 4 work items
took 123 s, one timeout per work item; and on a v3 datastore with no serve the
publishing process holds the one writer lease all that time, so every other
write in the repository waited and failed after swamp's 60 s. The orphaned-lock
half of the report did not reproduce (a dead holder's lock was taken in
milliseconds) and is swamp core's, with the v3 lease and `run doctor`. Seth's
choices: stop on `upstream`, `auth` and `rate_limited` but not on `not_found`
or `invalid`; leave skipped work items pending and name them; no sweep
deadline; 30 s and 10 s for the write's publish; the sweep keeps 30 s a
request; separate-extension trackers and workers unchanged on the write path.

Alternatives not taken: a sweep deadline, which only cuts short a slow sweep
that works, once the first failure stops a dead one; shorter request timeouts
for the sweep, a catch-up job that can afford to wait; a `timeout` tracker
error kind instead of the message marker, which would change the tracker
contract every separate-extension tracker implements. A single upstream
failure on one ticket (a 500 for that issue) also stops a sweep; the rest stay
pending for the next. A write that owes events to two instances, after a
rebind, gives each its own 30 s.

Measured after the change, with the same stalled Linear on swamp 20261120, on
v2 and v3 datastores, locally and through a serve: one stalled write 30.3 to
30.5 s before, 10.3 to 10.5 s after; a sweep of 4 work items 123.2 to 123.7 s
before, 31.5 to 31.6 s after, with one stalled request instead of four. The
real-engine sweep test shows swamp's guard skipping the work items after the
stop, so the backstop is not what ends them. On v3 with no serve, where the
whole repository waits on the publishing process, a write queued behind two
stalled writes took 18 s instead of 58 s, and a round queued behind a stalled
sweep finished in 28 s where before it failed at swamp's 60 s.

### 2026-11-21: start from a ticket in one run; start takes a claimed key's ticket; a finished work item can be given its ticket (swamp-club #4987)

**Decided.** `@swamp/stagecraft/start-from-ticket` claims a ticket and starts
its work item in one run. A plain `start` of a claimed key takes the claim's
ticket and refuses refs naming another. `retarget` may give a finished work item
its first ticket on its tracker, and the publish then sends the ticket the
whole journal.

A user driving several trackers had work items finished in reality whose
tickets never moved: they had started the claimed keys without the refs claim
printed, so each work item had no ticket, `status` called it never behind, and
once it finished `retarget` refused it. On main the same: claim, start with no
refs, finish, and retarget is refused with "the work item finished at stage
'done'".

Seth asked why claim and start are two actions. The measurements and the
alternatives are under "Start from a ticket" above: a workflow works in every
placement; claim starting the work item through `runModel` does not on a
worker, and start claiming fixes the key too early. The plain-start guard stays
because drivers still run plain starts (claim's printed command, older docs,
other agents), and the finished-item attach stays because work items already
finished without their tickets need a way to be published.

Defaults Seth approved: inherit and say so; refuse conflicting refs; warn, not
refuse, on a start with no ticket (hand-named work with no ticket is
supported); the attach publishes the whole journal rather than a note and the
final status, so the ticket reads as if it had the work item from the start
(the replayed started event assigns it, where the tracker assigns); the shipped
workflow runs its start on the serve, and a team that starts on workers claims
first and places its own start step, which reads the claim on the worker
(measured). An active work item given its first ticket by retarget also gets the
whole journal now, instead of a bare linked note; one published before this
keeps its cursor and is sent nothing again.

### 2026-11-20: a repository can theme its studio (swamp-club #4939)

**Decision.** A repo's studio takes one theme: a CSS file of theme tokens and
woff2 `@font-face` rules, named by the studio's `theme` global argument, read
by a strict parser and rewritten by the studio; see "A studio theme" under The
studio server and REFERENCE.md, "Studio theme". Colour tokens are named by
meaning (accent, highlight, success, warning, danger, person, loop, the work
modes) instead of hue, and buttons, tabs, switches, chips, inputs, headings and
labels read control tokens (fill, text, border, corner, font, weight, case,
letter spacing, shadow, the picked state). With no theme the page is as before.
`check_theme`, a read method, gives the theme report without serving.

**Why.** Teams running a factory want the studio white-labelled to their brand;
colours and fonts matter most, then how the flat controls look (Seth). He
chose a checked CSS file over YAML, since the names are the ones DevTools shows
and a designer can tweak them live, and control tokens over colours-and-corners
only, with variants from values rather than named presets. One theme per repo;
viewers keep the light, dark and system switch. Hue names (`--green` meaning
both "picked" and "passed") could not be themed apart, so green became accent,
success and the workflow mode; cyan highlight and the interactive mode; and so
on, rule by rule, with each view's computed styles compared before and after:
identical. Found in the work: the picked view's glow was clipped once switches
were rounded by `overflow: hidden`, so their end options round instead; the
graph's labels and a few page labels were capitals in code, so a theme could not
set their case, and are now in sentence case with the stylesheet's case token
(capitals by default); the coloured stripe on a graph tile hid its rounded
corners, so it is clipped to the frame; plain "wide" buttons (Go, Refresh,
Copy as scenario, the claim buttons) were the browser's default grey, which no
theme reached and which was 4.37:1 in dark, so they take the button tokens.
Contrast is checked by WCAG AA and only warns; the built-in palette meets every
pair except the journal's ticks (1.4 to 3.8:1 on the panel), which is reported,
not changed here. The page stays read-only and the CSP is unchanged; the
stagecraft and studio versions are bumped.

### 2026-11-20: prompts and skills from files in the repository (swamp-club #4937)

**Decided.** A stage's `systemPrompt`, `command`, `constraints` and each
`skills` entry may be `{ file: <path> }`, read from the swamp repository when a
work item pins the definition and held in the pinned copy as text ("Included
files"). Seth's calls: stagecraft only, not a swamp core include (YAML has
none, and `@std/yaml` refuses `!include`); prompt fields and skills; remote
starts must keep working, so workers read a snapshot the factory keeps, fresh
when the sources are unchanged, never by age; a snapshot refresh checks before
it writes, so unchanged sources write nothing.

**Alternatives.** A worker start refused for a factory with includes (rejected:
remote must work). A time bound on the snapshot (rejected: age says nothing
about whether the files changed). Two schema trees, written and resolved
(rejected: one schema, with includes stood in for in swamp's check, cannot
drift). Converting the starter example (kept inline: many tests and the
getting-started walk-through read it; incident-review shows the form instead).
A new schemaVersion (not needed: the form is additive and a pinned copy holds
plain text, so only a definition that uses it needs the newer stagecraft).

### 2026-11-20: a product write carries its dispatch's usage; usage per subagent; onBehalfOf normalised (swamp-club #4949, #4823)

**Decided.** Three changes to how a dispatch's outcome is recorded.

1. `record_artifact` and `record_evidence` take `dispatchId` and `usage`, and
   record the dispatch's usage in the same commit as the product. The usage is
   checked before the payload is written, so a refused usage writes nothing; a
   payload its schema rejects records no usage, since the work goes back to be
   fixed. The dispatch must be in the current stage and cycle. `record_usage`
   stays for a dispatch that records no product. In factory sessions of Nov 4
   to 18 drivers made 31 `record_usage` calls beside product writes for the
   same dispatches.
2. A dispatch stage's dispatch keeps usage per subagent
   (`dispatch.subagentUsage`, numbered as its prompts were printed). A
   dispatch that sent two or more prompts refuses a record that names no
   subagent, and each subagent takes one record. The engine adds them up:
   tokens and tool uses summed, duration the longest, the input/output split
   only when every record has it, per-model figures per record. The dispatch
   is complete when every subagent has reported and partial until then; the
   summary, metrics (`dispatchesPartial`, `dispatchesPartialEnded`,
   `subagentsReported`, `subagentsExpected`) and the write's own line say so,
   and never show a partial figure as final. A partial dispatch that has an
   outcome reads `partial (dispatch ended)` rather than not final, since its
   missing subagents will never report. Status is unchanged. (#5292,
   2026-12-01, retired that wording: a closed dispatch's reports may still
   come, so every partial dispatch reads `usage still to come`.)
3. `onBehalfOf` is stored trimmed and lowercased, as swamp usernames are, and
   the summary reads older entries the same way; they are never rewritten. A
   person's decision written without it (approve, decline, grant_override,
   reset, retarget, rebind, a manual or global advance, evidence recorded by a
   person) succeeds, and its output says the journal names only the caller.

**Considered.** A later complete record replacing an earlier partial one, or a
journaled correction: either keeps a window where an estimate reads as final,
and needs a rule for which record wins. Per-subagent records remove the reason
to estimate, so there is no estimated marker and no correction. Refusing a
person's decision with no `onBehalfOf` was ruled out: a person running swamp
themselves is already the principal, and serve, workers and tests write with no
person. An alias map was ruled out: one normal form is enough for one person
spelled two ways.

**Compatibility.** The new fields are optional, so run records written before
read unchanged and the run schema stays at version 2. A dispatch-level record on
a dispatch that sent several prompts counts as complete, since nothing in it
says what it covered: such a work item keeps the figure it has. A driver still
recording one total for several subagents is refused, and the refusal says how
to name each. Metrics count no people, so old mixed-case entries change only
how the summary prints them.

### 2026-11-20: Inspect shows each stage as a field explorer (swamp-club #4938)

**Decision.** Inspect shows every stage field the schema allows for the
stage's work mode, with its value or default, required or optional, and a
description; see "The field explorer" under Design mode. The descriptions are
written once, as zod metadata on the definition schema, and REFERENCE.md's
"Stage fields" tables are generated from them.

**Why.** Understanding a stage meant reading the YAML, and nothing said what a
field does or what it defaults to. Decided with Seth: metadata on the schema
rather than a separate table, so a new field without a description fails a
test; generated REFERENCE tables with a drift test, since REFERENCE.md had no
field tables to check against; fields a mode refuses left out and named; the
explorer replaces the old handoff list, limit chips, products and ticket
lists, and exit cards stay. Found in the work: one focusable name per field put
46 tab stops on a busy stage, so the names became one roving tab stop; Seth
found descriptions shown on hover and focus noisy, so a click on a field's name
or a long value opens a box beside the panel instead, with a JSON Schema
outlined as fields; a gate's type row repeated its own line, so the type on the
gate's line opens the box instead;
the human-approval default of 1 was written twice in the engine and is now
`DEFAULT_MIN_APPROVALS`; a findings artifact with no schema showed its schema
as not set, so schema rows show the built-in contract that applies. Seth asked
for a prompt's file and a skill to open on a click: two read-only routes serve
only files the definition names, skills looked for in the repo for any agent.
Then, at his ask: the stage's findings in Inspect (kept on trial: he was not
sure warnings belong there), each product's uses and each input's source, and
Copy reference and Show in source on a field. The page stays read-only, and the stagecraft version
is bumped.

### 2026-11-19: a write publishes to its tracker; publish with no work item (swamp-club #4916)

**Decided.** A work-item write that commits journal events publishes them to
the tracker instance it is bound to before it prints its status, and says how
that went: a tracker stagecraft ships through swamp's `runModel`, in the write's
own process; a tracker written as a separate extension, or a write on an
enrolled worker, through the shipped `publish-work-item` workflow in a child
swamp process. A failed, slow or impossible publish never fails the write. `publish` takes an
optional `workItem`, and without one delivers every work item with events
waiting on the instance. A factory opts out with `publish: manual`. This amends
the Trackers contract's "the state piece makes no network calls" and "The
seam" (above), and supersedes the driving reference's publish after every
write.

In factory sessions of Nov 4 to 18 there were 67 manual publish runs across 3
sessions, each printing about 8K characters of workflow output, and the first
publish in each session failed for want of `--input workItem`. A missed publish
before a human gate leaves the ticket wrong while the person decides.

Four ways were compared:

- **The write runs the bound tracker's publish (chosen).** The engine still
  imports no tracker code and calls no adapter class; it names the tracker's
  `publish` method and the shipped workflow, and swamp runs them. Measured on
  swamp 20261116: swamp locks per instance, a method can run a workflow on
  another instance of the same repository from inside a method or a workflow
  step (0.3 to 0.4 s overhead), and the child sees the write it just
  committed. On the built-in tracker the child publish took 0.65 to 1.0 s
  against a write's 0.4 to 0.7 s. Lab and Linear cost their network round
  trips on top.
- **A wrapper workflow per write.** Keeps the seam untouched, but every write
  becomes a workflow run with swamp's workflow output, which undoes #4907, and
  needs a wrapper per write method, payload inputs included.
- **A sweep or driver tick.** Does not remove the step: the ticket is stale at a
  gate unless the driver runs it. The sweep is still added, for catching up.
- **A detached background child.** Adds no time to the write, but the write
  cannot say how it went, the ticket is not sure to be current at a gate, and
  the child outliving swamp is unproven.

Enrolled workers (Seth): writes must keep working there. A method on a worker
has no repository (its `repoDir` is an empty dispatch directory), no
orchestrator URL, and `runModel` answers `ok: false`. Measured on a local serve
with an enrolled worker (swamp 20261119): a step sees the worker process's
environment and the serve's non-`SWAMP_` variables; the serve does not pass its
`SWAMP_` ones, and swamp keeps the worker's credentials (`SWAMP_SERVER_TOKEN`,
`SWAMP_WORKER_TOKEN`, `SWAMP_ORCHESTRATOR_URL`) from every step. So a worker
write publishes through the serve `SWAMP_SERVE_URL` names on the worker host,
which works against a serve with no auth; against one that needs a token it
fails authentication and says so (Seth ruled out carrying a server credential
to every step around swamp's rule). Either way the write is recorded, and a
workflow that places writes on workers publishes with an unplaced
`@swamp/stagecraft/publish` step after them, which runs on the serve in every
auth mode. A core change exposing the orchestrator's address to dispatches was
not pursued.

In-process publishing through `runModel` (Seth, after the v3 finding: v3
becomes swamp's default datastore format, so a write that cannot publish on a
local v3 repository would bring back the manual step). Measured on swamp
20261119 with local filesystem datastores in v2 and v3 format, driving the
starter on a built-in tracker: on v3 `runModel` runs under the write's own
writer lease and publishes with no blocking, where the child `--repo-dir` run
blocked until stopped; publish took 53 to 80 ms inside the write, and whole
writes about 450 to 600 ms on both formats, against 1.1 to 1.5 s with the
child on v2. A failure (a status key the tracker cannot map) came back as a
value: the write exited 0, was recorded, and printed the reason, and what
publish had delivered before it (a comment, the assignment, the failed move on
the cursor) was kept as the method keeps it. So the trackers stagecraft ships
publish through `runModel` on both formats, locally and in serve. Its limits:

- **Trackers written as separate extensions** keep the child process:
  `runModel` refuses another extension's model unless the caller's manifest
  lists it or both share a collective, and the publisher's rounds call the
  tracker's own `operate`. On a local v3 repository with no serve they do not
  publish after a write; the write says so and the driver runs publish after
  it. That gap is accepted (Seth). Since closed (#4996, the 2026-11-22 entry)
  for a tracker in the repository's own extensions or added with `extension
  source add`; one installed from another collective keeps it (swamp #4997).
- **Workers:** `runModel` answers `ok: false` there, so a worker write keeps the
  child route above.
- **The v2 race.** `runModel` takes no lock on the tracker instance (swamp core
  takes model locks above the execution service it calls; read from the code,
  not measured). On v3 the writer lease serialises processes anyway. On v2, a
  write's publish can race a publish of the same work item from another
  process (a manual `publish` sweep, say), and the two may both post one event's
  comment before either records it in the ledger: the class of the ledger's
  existing crash gap. Writes on one work item stay serialised by the work
  item's own lock, so a driver alone never races itself.
- **No timeout.** A `runModel` call cannot be stopped part-way, so a slow
  tracker holds the write, and its work item's lock, for as long as its adapter
  waits: Linear and the Lab bound each HTTP request at 30 s, and the built-in
  tracker is local. The child route's 90 s bound does not apply to it.
  (Superseded on 2026-11-21 by #4983: the tracker's publish now bounds itself,
  30 s in all and 10 s a request, when a write runs it.)
- **Quiet.** The tracker's `publish` takes `quiet`, which drops its summaries
  and keeps its warnings, so the write's short status stays short.

What each write prints, with #4907's short status: one line per publish after
the write's own (`published to tracker '<i>'`, `publish to tracker '<i>'
failed: <reason>`, `... did not finish in 90s; ...`, `not published to tracker
'<i>': <reason>`), then the status, whose lag line shows what remains.
`record_usage` publishes too, though a usage event posts nothing: its cursor
would otherwise lag, and status cannot tell which events post without the
tracker's knowledge.

### 2026-11-19: writes print a short status; full output on request (swamp-club #4907)

**Decided.** A write prints its own line and a short status by default; `status`
and any write given `detail=full` print the full block, and a dispatch's whole
packet. In factory sessions of Nov 4 to 18, `advance` printed 4 to 19K
characters and `dispatch` 4 to 7K, and a quarter of all method runs were piped
through filters against the skill's rule 2. Measured on the starter example,
the output had two sources: swamp's Data produced box after every run (about
2,400 characters a write, 50 to 78% of every write but `dispatch`) and the
exits' failure reasons.

- **swamp's box.** swamp already lets a resource spec stay out of the Data
  produced box (`display: false`, swamp-club #4391, in swamp since 20261105), so
  every work-item record sets it and no swamp change is needed. The data is
  written and read with `swamp data query` as before. A swamp older than that
  ignores the key and keeps the box.
- **The short status** (`statusLines` with `short`, `work_item_ops.ts`) keeps
  every line rules 1, 3 and 5 and the refusal table rely on: the header, the
  expect line, each exit with its tags and `ready` or `not ready`, the
  person-records, tracker, open-dispatch and parked lines and every rejection.
  What goes is the plain failure reasons: a product not recorded yet and a
  single approval not yet given. A gate marks those itself (`GateCheck.needs`,
  `gates.ts`), so nothing parses reason text; they are named once each on a
  `needs:` line, a global exit's (`abandon`'s) left out. Every other reason,
  such as a cel message, a decline or an unresolved finding, stays on its exit's
  line as written; it is built from the failing gates and the cycle limit
  themselves (`failureLine`, `cycleLimitLine`), not by matching text.
- **`next:` in two parts.** It names the driver's own step, if there is one,
  then every decision open to a person, so neither hides the other (three
  review rounds each found one ordering of early returns hiding another). The
  driver's step follows rule 5: `advance` on the one ready exit neither manual,
  global nor human-gated with no human-gated exit ready; failing that, the
  stage's owed work (dispatch, finish the open dispatch, or fix a packet that
  cannot be built). A person's decisions are every other ready exit (manual and
  global ones tagged), an approval that is all that keeps its exit closed (a
  decline or one of several approvals included), the evidence a person
  records, a cycle override and a dispatch override (the engine's own
  `dispatchCap().allowed`, so the interruption cap counts). A cycle-limited
  exit's needs wait on the override. With neither, it names what the exits
  wait on. A global exit is told by an explicit flag
  (`TransitionReadiness.global`, set by name), and each exit is matched to its
  readiness by name.
- **Global exits are the person's.** A global exit (`abandon`, or an `abort`
  with no gate) leaves the factory's path from any stage, so both forms tag its
  line `(global)`, rule 5 leaves it out of the driver's count like a manual
  exit, and `next:` offers it to the person. The logged structured status
  carries each exit as `status_view` reports it, plus `global`, without the
  other fields the short form is rendered from.
- **Dispatch** cannot be a few hundred characters: its prompts are the work, and
  each prints in full and unchanged in both forms. The packet prints on one line
  without the key, `ready` and empty fields; an interactive stage's product
  schemas stay, since its driver records against them. On the starter example a
  dispatch went from 6,726 characters to 3,169.
- **Every caller.** A method cannot tell an agent from a person, and an opt-in a
  driver must remember on every call is the one it forgets, so the short form is
  the default for people at a terminal too.

This supersedes the part of the 2026-09-30 entry (#2780) that kept one rendering
because a shorter block would be a second format: that format is now the
default, and the full block is `status`. The work-item model version is bumped:
its write output changed. The studio's work-item route serves the same status
data as before.

### 2026-11-05: work mode `method` is `behavior` (swamp-club #3855)

**Decision.** swamp now calls models behaviors, so a stage's `mode: method` with
`method: { modelIdOrName, methodName }` is `mode: behavior` with
`behavior: { behaviorIdOrName, methodName }`, in the definition, the dispatch
packet and the dispatch recorded on the run. Definitions move to schemaVersion 5
and run records to schemaVersion 2, the first run record format change, both
upgraded on read. Documented and printed commands, and the remote studio's own
calls, are spelled `swamp behavior`.

**Choices made with Seth in triage and planning.** `behaviorIdOrName` differs
from a swamp workflow step, which still spells `model_method` and
`modelIdOrName` (swamp-club #4440). That is safe because nothing hands this block
to swamp as a step: a driver reads the packet and runs the command, whose help
already says `behavior_id_or_name`. The generated tracker workflows are real
swamp steps, so they keep swamp's spelling. A v5 definition may not use both
names: parsing applies no transform, so an alias would leave every reader
handling both, and one definition spelled two ways would digest differently and
show a stale pin. Older definitions keep working through the chain, and an old
name in a v5 definition is refused with a message naming the new one. Model
versions: the factory and the work item are 2026.11.05.2, each with a new
`upgrades` entry (the work item's a no-op).

### 2026-11-05: relations to another tracker, and each factory decides (swamp-club #4376)

**Decision.** See "Relations to another tracker". A built-in ticket relates to one in
another tracker as `<tracker>:<id>`; `fetch_issue` writes a `relations-<id>` record;
peers are a repository path or a swamp serve, with an optional vault token. stagecraft
applies no rule: no `claim` gate, warning or definition setting (Seth chose a stage,
in the factory, over a setting), which replaces the 2026-09-30 answer that
dependencies warn. `respect-dependencies.yaml` is the worked example. Model versions:
the built-in tracker 2026.11.05.1.

**Proven.** `integration/tracker/external_relations_test.ts`: two repositories by path
and through a real token-authenticated serve, a status change, every way of being
unresolved, and the token in no file the reading repository keeps. Not proven: a
serve peer on swamp's stored login, since `server-login` writes the user's own
`servers.json`.

### 2026-11-02: a factory with many stages on a laptop screen (swamp-club #3380)

**Decision.** At 100% zoom on a 1440px-wide window, a ten-stage factory reads
without hiding a stage. On the Board, a column that shows no cards is a rail,
a 36px strip with its name and count that opens on a press (opened, it
stays open only while it shows no cards: once it shows some, it is a rail again
when they go, swamp-club #4312); below 1600px,
columns are 208px (168px terminal) and cards denser, with text the same size;
and cues at the board's edges name the columns scrolled out of view, a press
showing the nearest. The page's grid is one column bounded by the window: it
had been sized to its content, so a wide Board was clipped by the body with no
way to scroll to its last columns, which is why the reporter had to zoom out.
The Board's columns follow the flow: by the longest forward path to each stage,
terminal stages last. They had followed the graph's columns, which are counted
per lane, so a lane's first stage, often done, sat beside the initial one.
Design, Simulate and the work-item page draw the graph down when across would
not read (see "Across or down" under "Design mode").

**Why.** Seth chose rails, compact columns and cues for the Board over wrapping
columns onto rows, which breaks reading left to right, and a top-to-bottom
graph over only collapsing the inspector. Down keeps the lanes, the flow and
the router, and changes only where an edge enters, so the layout's rules and
tests carry over. Columns are not expanded on hover: the layout would shift
under the pointer.

### 2026-10-23: the Board shows tickets no work item has taken (swamp-club #3828)

**Decision.** See "Tickets with no work item" under "The studio server". A
Not started column before the first stage, a Claimed column on request, and a
ticket page with the claim command, read from the tracker instance's records.

**Why.** The Board showed nothing of the queue of work waiting to start: a
ticket filed with `@swamp/stagecraft/create` did not appear until it was claimed
and started. Seth scoped the first version to the built-in tracker, with an
approach that could later show a Linear backlog; no prefix filter, and factories
that share a tracker share its queue; claimed is mostly an implementation
detail, so its column is optional.

- **Not a backlog stage.** Starting every ticket into a do-nothing stage would
  move the backlog from the tracker into the factory, pin each waiting item to
  the definition of the day, and need a claim and start just to be visible.
- **Not live.** As with the Ticket tab, the studio calls no tracker. Showing
  tickets filed directly in an external tracker needs a tracker-side read that
  records them; that is left for when an external tracker is wanted.
- **Relations as words.** A card is a link, so its relations are text; the
  ticket page links them. Lines drawn between columns would not survive a
  phone's width, or a layout of the stages for small screens (#3380).

### 2026-10-12: trackers written as separate extensions (swamp-club #3274)

**Decision.** See "Trackers as separate extensions" and "Planned rounds". A
tracker is a model with `describe` and `operate` (Seth chose these two over one
method per operation), reached through a publisher and the shipped workflows,
which drive every tracker (Seth chose one driving path). `tracker.kind` takes
any tracker's name: schemaVersion 3, with an identity step from 2 so an older
stagecraft refuses a v3 definition as needing a newer one; the pinned binding
widens the same way and `RUN_SCHEMA_VERSION` stays 1. The conformance workflow
replays the suite stagecraft's own trackers pass (Seth chose one suite over a
shorter second copy). The relation rules stay in each adapter ("The tracker owns
relations"): the built-in tracker checks them over its own records so it can
finish a half-written relation. Model versions: factory, work item, Linear and
the Lab 2026.10.12.1, the built-in tracker 2026.10.12.2, the publisher
2026.10.12.1; the extension 2026.10.12.2.

**Proven.** `publish_trace_test.ts` recorded publish's tracker writes and
records before any of this, and they are reproduced three ways: the method,
rounds in-process, and the workflow's method calls. On the real engine the
built-in tracker files, claims and publishes through the workflows alone and
passes conformance (84 calls, about 20 seconds); the example notes tracker
binds, validates, is claimed and published to through a publisher, and passes
conformance; and a factory for a tracker its publisher does not reach is
refused.

### 2026-10-12: built-in tickets under a supplied id (swamp-club #3216)

**Decision.** The built-in tracker's `create` takes an optional `id`. The ticket
keeps it as written in `display` (`SREMON-2131`); its stable id and work-item
key are the id lowercased (`sremon-2131`). It is refused when a ticket on any
tracker or a definition already has it, when it has no letter, and when it is in
the tracker's own `<prefix>-<n>` form. The counter is untouched. Only the
built-in model's `create` has the input; the adapter contract's `IssueDraft` and
Linear's `create` are unchanged. The studio shows a ticket ref that is the key
in another case in the key's place, once (`cardHead`, `ticketRefs`), which also
changes Linear cards: `ABC-12` instead of `abc-12 ABC-12`.

**Why.** A team whose tickets live in a system stagecraft has no tracker for
(Jira) wants its work items and the studio to carry those ids. A mirror ticket
numbered by the counter never matches, and a key chosen by hand has no ticket
behind it. The schema already kept `id` and `display` apart, so no stored data
changes. An `externalRef` on counted tickets was considered: it leaves no key
behind for a later Jira tracker to collide with, but keys would still never
match, which is the need.

**Accepted cost.** If a tracker for that system arrives (swamp-club #3274), its
`claim` of `SREMON-2131` finds `sremon-2131` taken by the mirrored ticket's work
item and qualifies the new key (`sremon-2131-<instance>`), as for a key started
by hand; a work item never moves between trackers. The docs say the id is a
label, not a link.

### 2026-10-09: let and passAsInputs, and a call's target from run data (swamp-club #3190)

**Decision.** See "Runtime values: `let`, `{{name}}` placeholders and
`passAsInputs`". `work.bindings` became `work.let`; a `workflow` or `method`
call sends the let values its `passAsInputs` lists, and no others;
`workflow.name` and `method.modelIdOrName` may use `{{name}}`. A filled target
must be made of non-empty strings and be a name swamp would create
(`swamp_names.ts` mirrors swamp's rules, copied at swamp fbfa141c); a literal
target that breaks the rule is a `validate` warning, not an error. The filled
target is in the packet and recorded on the dispatch (`workflow`, `method`,
optional, so every run record stored before still reads; `RUN_SCHEMA_VERSION`
stays 1). The work-item key's 64-character limit now comes from the same module.
This is the first upgrade step, schemaVersion 1 to 2: a stage's `bindings`
become `let`, and a call's `passAsInputs` names every binding in order, which is
exactly what v1 sent, and a call's target is escaped so it stays plain text (a
`{{x}}` in a v1 target was literal; a reviewer caught that v2 would read it as
an undeclared placeholder). Model versions: the factory and the work item are
2026.10.09.1, each with a new `upgrades` entry (the work item's a no-op).

**Why.** The issue asked for `{{binding}}` in a call's target, so a definition
can call a model per work item, as software-factory's `${{ }}` allowed (#3141).
Done that way, a binding used only to name the target would also have been sent
as an input, and swamp refuses a model-method input the method does not declare
(checked on built-in and extension types). Splitting named values from what a
call sends removes that trap without a second kind of binding or a typing rule
for templated inputs (Seth chose this over placeholders in explicit inputs,
2026-10-08). The target rule follows swamp's own naming rules rather than a
pattern of stagecraft's (Seth: one well-defined set of naming rules).

**Not supported.** A downgrade: a stagecraft before this one refuses a v2
definition ("needs a newer @swamp/stagecraft", #3194) and a run record whose
dispatch carries the new target fields, since the run record schema is strict.
Sending a let value under another input name is not supported either; name the
let value after the input.

**Proven.** The #3194 entry deferred a work item pinned at v1 that dispatches,
records and advances after the change: `work_item_test.ts` swaps a work item's
pinned copy for its v1 form and the digest its run records, then dispatches,
records and advances on it, sending what v1 sent. On the real engine,
`integration/engine/definition_upgrade_test.ts` has `validate` rewrite a v1
factory file to its v2 form, and dispatches a templated target (recorded) and
refuses null and a value with a space (nothing recorded). A pinned copy cannot
be swapped through the harness, so the pinned-at-v1 proof is on the fake. It was
also run once by hand on real swamp, as the upgrade gate's path test does (the
gate does not see models under `engine/` yet, swamp-club #3201): on the
published 2026.10.08.2, a factory with a v1 definition and a work item started
on it; after switching to this source, both reached 2026.10.09.1, `validate`
rewrote the factory file to v2, and the work item dispatched on its unchanged v1
pin, sending what v1 sent. `work_item_test` asserts the work item's last
`upgrades` entry is its version, as `factory_test` does for the factory.

### 2026-10-08: stored definitions are upgraded on read (swamp-club #3194)

**Decision.** See "Format changes upgrade, they never break". Every stored
definition is read through `readDefinition`. Pinned copies are checked against
their digest as stored, then upgraded in memory, never rewritten. The factory
type declares `upgrades` that run the same steps, and its schema upgrades before
checking because swamp behavior validate does not run `upgrades` (swamp-club
#3196). The chain is empty: #3190 adds the first step, v1 to v2. Model versions:
the factory is 2026.10.08.1, with its first `upgrades` entry; the work item is
2026.10.08.1 with a no-op entry, since it has no `globalArguments` to change and
swamp moves an instance's `typeVersion` only through an entry. (The repo's
upgrade gate does not see models under `extensions/models/engine/` yet:
swamp-club #3201.)

**Why.** `@swamp/stagecraft` is published, so the notes below that say there are
no users and nothing to upgrade no longer hold. Before this, any format change
would have failed every work item in progress with "the pinned definition is
invalid", and left every factory to be edited by hand.

**Deferred.** The full method-level proof is a work item pinned at v1 that
dispatches, records and advances after the change. It needs a real v2, so #3190
carries it. Here the same path is proven with a made-up version 0
(`definition_upgrade_test.ts`).

### 2026-10-02: the swamp-club Lab adapter is kept, not shipped (swamp-club #2820)

**Decision.** `@swamp/stagecraft` publishes without the swamp-club Lab tracker.
`tracker/swamp_club.ts` is not in the manifest's `models:`, and
`manifest_test.ts` fails if the manifest names it, its backend, its fake or the
auth test data. The built-in tracker read swamp's stored login through the Lab
backend; that reader (`AuthFile`, `CredentialSources`, `readSwampAuthFile`, and
`defaultSources` in place of `DEFAULT_SOURCES`) moved to
`_lib/tracker/core/stored_login.ts`, and both trackers import it from there. It
now takes the reading tracker's name, so a broken `auth.json` is a
`builtin auth` error for the built-in tracker rather than a `swamp-club` one;
the Lab backend keeps its `readSwampAuthFile` and `DEFAULT_SOURCES`, bound to
swamp-club. Rule 7 of `boundary_test.ts` fails on any production module, other
than the Lab's own two, that imports either of them. The Lab code stays in the
repository with its tests, which run from source. This supersedes "The
swamp-club adapter still ships" in the #2842 entry. Other shipped modules name
the Lab only in strings: `"swamp-club"` is still a tracker kind in
`tracker_binding.ts`, and the studio's Ticket tab calls that tracker "the Lab".

**Why.** Nobody outside the swamp-club team can use the Lab, so it should not
arrive with a public install (Seth, 2026-10-02). Whether to delete the Lab code
or move it to a team-only extension is decided after launch.

### 2026-10-02: the studio's Ticket tab, and the nav shows where you are (swamp-club #2969)

**Decision.** The work-item page's Tracker tab became **Ticket**: the bound
ticket's title, status, labels or type, assignees, times, description and its
comments and lifecycle entries, with stagecraft's marked, relations linking to
their work items, and a link out to Linear or the Lab. It reads what the tracker
instance stored (`GET /api/work-items/<key>/ticket`), never the tracker, and
every adapter's `fetchIssue` reads the content it shows. The bar's view tabs
became links with `aria-current`, the work-item page has a "Board › key"
breadcrumb, and every route titles the browser tab.

**Why.** Seth, 2026-10-02: there was "no way to see the ticket's description"
from the studio, and on `/w/<key>` no view was marked.

- **Stored, not live.** The issue proposed the studio call the tracker's
  `fetch_issue` with Linear's key from the vault. That would break "The seam",
  the studio's rule that no route runs a method, and its no-network stance, and
  the studio has no credential path. Seth chose (a): the tab shows the stored
  copy, says when it was recorded, and a newer one comes from `fetch_issue`. So
  there is no cache to tune, and a tracker that is away cannot break the page.
- **One tab, not two.** The Ticket tab grew from the Tracker tab, rather than
  sitting beside it (Seth's call).
- **Markdown as elements.** A tracker's markdown is parsed into Preact elements
  (`studio/src/markdown.tsx`), never into an HTML string: raw HTML stays text,
  links are http(s) only, and images are links. No sanitiser library joins the
  bundle, and a test walks the element tree of a hostile description to prove it
  inert.
- **Links, not tabs.** The views are addresses, so the bar is a nav of links;
  arrow keys no longer move between them, Tab does (Seth agreed). Each panel's
  own tabs stay ARIA tabs.
- **Stagecraft's comments by the ledger.** The delivery ledger records the id
  each write returned, and the conformance suite now checks a read returns the
  same id, so the mark works on every tracker; built-in comments have no author
  to go by.

### 2026-10-02: short work-item ids (swamp-club #2966)

**Decision.** A work item's key is its ticket's id. The built-in tracker numbers
its tickets, `<prefix>-<n>` (`blog-12`); a key claimed from an external ticket
is that ticket's id as-is (`abc-12` for Linear's `ABC-12`), with the tracker
instance's prefix before an id that is only a number (`lab-2711`). A later work
item on the same ticket adds `-2`, `-3`. The factory's `new_key` is removed:
work starts from a ticket (`create`, then `claim`), or under a name chosen by
hand. Every tracker model has an optional `prefix` (at most 12 characters,
default the instance's name). `status` and the summary show the title beside the
key. This replaces the key rules of #2744 and the built-in id rules of #2794;
see "Keys are stagecraft's" and "The built-in tracker".

**Why.** The old keys,
`<factory or display id>-<title slug>-<4 random
characters>` up to 64
characters, were too long to say, type or show, broke the studio's Board
(#2963), and mostly repeated the title every view shows. Seth, 2026-10-02: "I'm
worried they are too long and bad ux." #2744 turned down sequences for three
reasons, and none still holds:

- **"Needs one counter minted in one place."** The built-in tracker is that
  place, and its `create` runs under swamp's per-instance lock (why #2832 was
  closed), so two creates cannot take one number.
- **"Reuses numbers when a factory is recreated."** A new counter starts above
  the highest number the repository's tickets and work items already carry.
- **"Reads like a tracker id."** On the built-in tracker the work item is the
  ticket, so that is the point.

**Decided with Seth.**

- **`new_key` goes.** Every factory names a tracker, and minting in the factory
  would take the factory's lock, not the tracker's, so two factories on one
  tracker could take one number. Filing a ticket first gives every work item a
  ticket and a counted id.
- **Linear keys are the issue's id as-is**: the team key is already in it, so
  the prefix, the team's short name, does not rename it.
- **Duplicate prefixes are allowed**: several repositories may share one Linear
  team, or one built-in tracker.
- **A collision is qualified, not refused**: the tracker instance's name goes
  after the id (`abc-12-linear`, and `abc-12-linear-2` for that ticket's next
  work item). A real namespace would put the tracker in every key and bring back
  long ids. Only when the qualified key is taken too does `claim` refuse.
- **The getting-started flow asks for the prefix**, offering the tracker's name.

**Limits, accepted.** The counter is unique within one swamp repository's data:
two clones with separate local data can each file `blog-5`, and the committed
work-item definitions clash at merge; share a datastore, or file from one place.
Two tracker instances with one prefix can reserve the same key at the same
moment, since each claim takes only its own instance's lock; the second `start`
is refused, as the key has started. No migration: records under the old key
style are read as before. A built-in tracker created with a prefix longer than
12 characters is refused until its `prefix` is shortened; there were no users
before go-live (Seth, 2026-10-02).

### 2026-10-02: the studio's work-item page (swamp-club #2944)

**Decision.** `/w/<key>` shows one work item on the graph of the definition it
pinned: visit counts for this era, the exits taken, the current stage, what it
waits on, its journal as a timeline, Simulate's Metrics on the real run, its
ticket and relations, and **Copy as scenario** for the run. The route is
`GET /api/work-items/<key>` (see "The studio server"); it shares the Board's
read helper, poll and router (#2943).

**Why.** Seth, 2026-10-02: "for any given issue, to visualize where it is (like
we have on swamp-club/lab per issue)". It is the studio's equivalent of the
Lab's per-issue lifecycle view, and with the Board it replaces the planned
Operate mode (#2810), whose "copy this run as a scenario" it carries.

- **Status as data, once.** The pure part of `status` moved to `status_view.ts`;
  the method prints from it unchanged, and the route returns it with the
  readiness it was built from. Evaluating gates in the page as well could
  disagree with the server (a cooldown crossing between the two), so the page
  uses the route's.
- **Visit counts and the path are per era**, as the run's `entries` are, so they
  agree after a reset; earlier eras stay on the timeline.
- **The run as a scenario** is this era's journal as steps: records with the
  payload stored at the version the journal names, approvals and declines, moves
  (with a person's go for a manual exit), cycle overrides, and waits for gaps of
  a minute or more, so cooldowns hold. What a scenario cannot carry is a note on
  the copy, never dropped silently: dispatches, dispatch overrides (so a replay
  past a dispatch cap may differ), retargets, a rejection whose payload the run
  no longer holds, an earlier era. The page replays the copy on the pinned
  definition and says whether it ends where the run is.
- **The older-definition notice** compares the run's pinned digest with the
  digest the page computes from the factory's file; the integration test checks
  both directions on real swamp.
- **Search is a key box** for now (Seth's call); search over the Board's list
  can follow.

### 2026-10-02: the studio's Board, view addresses, and the work item's title (swamp-club #2943)

**Decision.** The studio has a third view, the Board: every work item of a
factory in a column for its stage, read through swamp's data query (see "The
studio server"). Every view now has its own address, and the page routes by
path. The run record keeps the work's title, given to `start`; `claim` and
`new_key` print the start command with it.

**Why.** Design and Simulate show a factory and its scenarios; nothing showed
the real work running through it (Seth, 2026-10-02: "a listing of each work item
and where it is in the factory organized by stage"). The Board replaces the
planned Operate mode (#2810) together with the work-item page (#2944), which
shares this branch's read helper and router.

- **A poll, not a watch.** Run records can be in any datastore, so a watch on
  `.swamp/data` would miss most of them; a version-only query every 3 seconds
  while a board is open costs little and works everywhere.
- **Parked by a cycle limit** (Seth: option a) is an exit whose gates all pass
  but whose target stage is at its cycle limit: only a cycle override moves it.
  Neither the run record nor the journal records it, so the route works it out
  with the pinned definition and the gate checks. An item can be both waiting on
  a person (one exit) and parked (another).
- **The title in the run record** (Seth: "a real omission"). It is optional, so
  every record written before still reads, and `schemaVersion` stays 1. The run
  record schema is strict, so a stagecraft older than this one refuses a record
  that has a title; stagecraft is not published yet, so nothing in use reads
  them.
- **No model versions bumped**: the extension has never been published.

### 2026-10-02: Linear assigns the issue to the API key's owner (swamp-club #2945)

**Decided.** The Linear adapter has the `assign` capability, so `publish`
assigns a Linear issue when it delivers the work item's start, as it does on the
built-in tracker and the Lab. Whom: the API key's owner, Linear's `viewer`. A
Linear issue has one assignee, so assign replaces whoever is there and reports
them in `dropped`. An `Assignment` may carry a `display` name, which publish's
log uses where the tracker's user is an opaque id. The Linear model has an
`assign` method, and `fetch_issue` records the assignee.

**Why.** #2801 left Linear out until its users could be mapped, and a live test
against a real Linear workspace showed issues reaching In Progress with no
assignee and no warning. Every Linear write already acts as the key's owner and
no swamp login maps to a Linear user, so the key's owner is the user the work is
done as. Replacing, not refusing, keeps assigning on start useful on a team
where someone triages and assigns before the work starts; the log names whom it
replaced.

### 2026-10-02: the README is for people using stagecraft (swamp-club #2819)

**Decision.** The README is the registry page and a new user's first read: what
stagecraft is, getting started through the skill's walkthrough, the studio,
concepts, trackers and driving, and where to go next. It does not name the
swamp-club Lab at all. The method-level material it held (the model types, the
definition format, loops, examples, saved scenarios, running it, the studio's
controls, metrics, each tracker adapter and start from a ticket) moved, word for
word, to REFERENCE.md, with the Lab last and still labelled the swamp-club
team's own. The layout, developer tasks and the no-manifest rule moved to
"Working on stagecraft" above. `integration/extension/skill_test.ts` checks the
README's commands as it checks the skill's, and its relative links.

**Why.** The old README was written for people working on the extension, so a
new user had to read past the internals to find out what stagecraft is for.

### 2026-10-01: the extension is named stagecraft (swamp-club #2932)

**Decision.** The extension's public name is stagecraft: its directory is
`stagecraft/`, its types are `@swamp/stagecraft/<type>` (`factory`, `work-item`,
`studio`, `tracker`, `swamp-club`, `linear` and the `work-item-summary` report),
and its skill is `stagecraft`. The vocabulary inside it stays: factory, factory
definition, work item, stage, gate, product, tracker. Stagecraft is what makes
factories, so `@swamp/stagecraft/factory` reads correctly.

**Why.** Seth, 2026-10-01: the product is a factory maker. You use it to build
your own factories, where agents do the work or drive a process: software, web
posts, incident reviews, swamp models or extensions, or anything else expressed
as stages that produce artifacts and evidence, with gates that set the rules for
moving between them. The development code name was never meant to ship. Names
considered: meta-factory (taken by `@atalanta/meta-factory`), millwright,
lockkeeper, workshop, and plain factory, which reads too close to
`@swamp/software-factory` and would make the type `@swamp/factory/factory`.

**Not migrated.** Records written under the old type names are not migrated. The
extension was never published and had no users, so factories made before the
rename are made again.

**Branches.** `scripts/rename_to_stagecraft.ts` did the rename and can be
re-run. A branch made before it runs main's copy on itself before rebasing:
`git show origin/main:stagecraft/scripts/rename_to_stagecraft.ts > /tmp/r.ts`,
then `deno run --allow-read --allow-write --allow-run=git /tmp/r.ts` in the
repo, then `deno task build:studio` and `deno task fmt` in `stagecraft/`;
commit, and rebase. The lifecycle -> factory codemod from #2785 is removed; its
work is done.

### 2026-10-01: the studio is the only visualization; the design page is removed (swamp-club #2911)

**Decision.** The factory's static design page is gone: the `design_page`
method, its `design-page` file, and the HTML and Mermaid renderer. The studio is
the only way to look at a factory definition. `designView`, which the studio
bundles, stays in `_lib/engine/design_view.ts`, without the fields only the page
read (the diagram sources, the drawn edges and their node ids, the truncation
flag, and evidence's `recordedBy`). "The design view" above replaces the section
on the page, and older entries here were edited to drop it.

**Why.** Seth, 2026-10-01, on static exports: "we have the studio. leave it at
that for now." #2811, a static export of the studio to replace this page, was
closed for the same reason. Without this, public users would get two
visualizations at launch. The extension was never published, so there is no
upgrade.

### 2026-10-01: mark a duplicate and move its work to the primary (swamp-club #2799)

**Decision.** The engine decides where a duplicate's work goes and the tracker
projects it (see "Duplicates"). A person marks a duplicate with the tracker's
`mark_duplicate` (relate and close). An agent records a product and stops at a
human-approval gate that a stage's `tracker.duplicate` names; `publish` marks
the ticket when it delivers the approval. The work moves through the engine: a
`retarget` onto the primary when it has no work item, else the definition's
duplicate exit. `publish` and `claim` refuse a ticket marked outside the
journal. `claim` gained `dryRun`, and `publish` moves the ticket index on every
retarget.

**Choices made with Seth in triage.** The first plan had `mark_duplicate` decide
the work-item move and print the engine command for the driver to run, which
ferried a tracker decision across the seam; the engine-decides design replaced
it. The agent path lives on the examples' `plan` stage (neither has a triage
stage), with one approval leading to either move, and a `cel` gate closing the
exit after a retarget. The index moves on every retarget, not only a
duplicate's. A duplicate is closed through the `closed` status key, except on
Linear, which closes it itself. `claim` refuses a duplicate rather than claiming
its primary. The issue's line about superseding a held linked-issues draft from
#2765 was left out: no such draft was found.

**Found on the way.** A `publish` that crossed a retarget wrote the work item's
cursor twice in one method run, and the real engine refuses that output (the
fake swamp did not); `publish` now reports one handle per record name.

### 2026-10-01: a factory whose file does not parse stays in the studio (swamp-club #2889)

**Decision.** swamp's `findAllGlobal` skips a model definition file it cannot
parse, so while an agent had a factory's file mid-edit, the studio's listing
left the factory out, the page fell back to another factory (dropping an open
walk unasked), and it stayed there once the file was fixed. `serve` now keeps a
memory of the factories it has listed, by name and file, which `listFactories`
is given. A factory swamp now skips stays listed while its file is there and no
factory listed now claims the file. It keeps its route, so the page reads the
text and shows the YAML problem with the last good graph marked STALE, and the
watch keeps following the file, so the fix reloads in place. A factory whose
file is gone is forgotten. The page says when the selected factory was removed.
The memory is replaced in one step after a listing's last read; a slower listing
may write it last, which the next one corrects.

**Left out.** A studio started while a file is already broken does not list that
factory until it parses: finding it would mean walking swamp's `models/` layout.
A file that is valid YAML but fails swamp's own definition check is kept the
same way, and the page may draw it. swamp's warning for the skipped file is not
shown.

### 2026-10-01: small driving fixes from the #2711 dogfood (swamp-club #2875)

**Decision.** Three changes. The swamp-club adapter's `post_attestation` says
the attestation id in its message, on a post and on a repeat that posted
nothing. An exit's gate failures are listed once: two gates that read the same
missing evidence fail with the same words, and `status`, `advance`'s refusal,
saved scenarios and the studio now show that line once, while the exit still
keeps one check per gate. The skill tells the driver to pass `onBehalfOf` on
every decision it runs on a person's word (`approve`, `decline`,
`grant_override`, a manual `advance`, `reset`, `retarget`), which the engine has
accepted since #2793; an advance the driver takes on its own names no one. The
swamp-club and work-item model versions are bumped; the factory's is not, as
`validate` changes only where a repeated failure was shown.

**Left out.** The issue also asked for a triage prompt that points at the issue
text, which lived in a local dogfood factory that has since been discarded;
empty report banners on `status`, which swamp itself no longer prints; Lab
tracker docs, which #2842 decided against; and saved scenarios copied by `init`,
which no longer exists since #2884 (a factory's scenarios are its model
definition's `scenarios` block).

### 2026-10-01: a manual exit waits on a person only once the agent has no way out (swamp-club #2874)

**Decision.** A manual exit with gates, all passing, is held by a person only
while the agent has no way out of its own (see "Why `awaiting` is journaled").
The summary's wait time is the time covered by finished waits, so two exits
waiting at once count once; each exit keeps its own row.

**Why.** The dogfood run on #2711 counted `attest.complete` and `merge.complete`
as waits from the moment their stages were entered, while the agent built the
attestation and waited for CI, and summed a `revise` that overlapped a plan
approval: 18m 57s of waits for 16m 09s a person was asked. Whether the agent
still has work is read from the gates and the products recorded, not declared by
the factory definition: the engine already has both.

### 2026-10-01: publish links the pull request on the Lab issue, as issue-lifecycle's link_pr does (swamp-club #2872)

**Decision.** A tracker entry may declare `linkPr`, a payload field holding a
pull request url. `publish` links it after the entry's type and before the
entry, under its own ledger key (`link_pr`), through a new optional
`pullRequests` capability. Only the swamp-club team's Lab adapter has it: it
PATCHes `githubPrUrl`, and `githubPrNumber` when the url has a `/pulls/<n>`, and
writes nothing when the issue already links that url. A later pull request
replaces the link.

**Why.** The dogfood run on #2711 shipped with no pull request on the issue:
swamp-club does not derive the fields from the `pr_linked` entry, so the
reporter's shipped notification had no link.

**Choices made with Seth in triage.** A capability of its own, not part of
history, so the built-in tracker and Linear need nothing. The field is `linkPr`,
since an issue could one day link several pull requests. Issues already
published past `pr_linked` are not backfilled. The team's factory declares
`linkPr: url` on its `pr_linked` entry when it is rebuilt; nothing in this
repository carries that definition since #2842.

### 2026-10-01: the swamp-club Lab is the swamp-club team's own, and the shipped docs say so (swamp-club #2842)

**Decision.** The skill, the README and the examples name only the built-in
tracker and Linear. The `swamp-club-swamp-extensions` example, its mapping and
the tests that pinned its process are deleted: the team's definition lives in
its own factory model (#2884), not in the skill. Tests that used it only as a
large definition moved to `build-swamp-extension`, and the graph pruning test to
seven inline self-loops. The examples' status keys are the built-in tracker's
default statuses (`open`, `in_progress`, `shipped`, `closed`), not the Lab's
`triaged`. The swamp-club adapter still ships, unchanged, and its README section
and "The swamp-club Lab adapter" say it is for the swamp-club team. A guard in
`integration/extension/skill_test.ts` fails on any paragraph of the skill or
README that mentions swamp-club or the Lab without saying so.

**Why.** The first acceptance run of the authoring skill offered the Lab in its
interview (#2818). swamp-club is not a secret, but nobody outside the swamp-club
team can use its Lab, so it must never read as an option. Moving the adapter to
a team-only extension was left for later.

### 2026-10-01: a factory has one name, its model's (swamp-club #2816)

**Decision.** A factory definition has no `name` field. The factory model's name
is the factory's only name: `new_key` leads keys with it, the run record and the
`started` journal event carry it as `factory` (beside
`definition: {
digest, version }`), and `validate`, the summary, ticket comments
and the studio show it. A definition that still has `name` is a schema error,
from swamp's checks and from `validate`.

**Why.** Since #2884 the definition sits in the factory's model definition, next
to the model's own `name`, so one factory had two names, and they differed in
practice (the dogfood factory `swamp-extensions` held a definition named
`swamp-club-swamp-extensions`). Requiring them to match would keep a field with
nothing to say; keeping both would need a reason, and none survived #2884: the
pinned copy already recorded the factory's model name.

**Choices made with Seth in triage.** The field is rejected, not ignored.
Records written before this change are not read: there are no users before
go-live, so `RUN_SCHEMA_VERSION` stays 1 and an old run record fails its strict
parse on the unexpected key. A factory model's name may start with a digit,
which the old definition name could not; keys allow it. Saved scenarios run in
memory under the factory name `scenario`, as their tracker instance is
`scenario`.

### 2026-10-01: the factory definition lives in the factory model, with its schema (swamp-club #2884)

**Decision.** A factory's `globalArguments` are
`{ definition, tracker,
scenarios }`: the definition inline, schema-checked by
swamp as the factory type's own, beside its tracker and its saved scenarios.
`factories/` files, `scenarios/` files, `init`, the embedded starters and
`definition_file.ts` are gone. Every reader, the studio included, reads the
factory's model definition. See "Where a factory definition lives", "What swamp
checks, and what validate checks", and "Saved scenarios".

**Why.** Adam's review (2026-10-01): "I don't understand why the definition is
not itself a model. It will have to grow to have basically every feature models
have (schema, inputs, CEL expressions)." #2803's reason for a separate file,
hand-pasted copies drifting from the file, went when factories became authored
only by the agent. Keeping it in the model gives one copy where swamp looks,
swamp's own checks on it (#1236), and remote workers that can start work.

**Choices made with Seth in triage.** The definition is nested under
`definition` rather than spread across the top level: the definition's
`tracker: { kind }` and the factory's `tracker: <instance>` would otherwise
collide, the definition keeps its kind for scenarios, starters and #2847 where
no instance is known, and nesting keeps swamp's shallow `partial()` checking the
whole definition. `init` was dropped rather than made to write its own model
definition; the skill writes the example in. Saved scenarios moved inline too,
so `validate` works on a remote worker. The dogfood factory was not migrated: it
is reset after this lands. Work items as data inside the factory (Adam's other
suggestion) stay out: one instance per work item ("The runtime: one run record
per work item", #818).

### 2026-10-01: publish assigns the ticket when work starts (swamp-club #2801)

**Decided.** Assigning is an optional tracker capability, `assign`, which the
built-in tracker and the Lab have and Linear lacks. `publish` assigns through it
on the work item's `started` event, to the user swamp's stored login maps to
(each tracker model's `assignee`: the login's username for the built-in tracker,
and for the Lab when the login is for its server), keyed in the delivery ledger.
There is no opt-in: a tracker that can assign does. A failure warns and is never
retried. In entry mode issue-lifecycle's `assigned` entry follows the `started`
event's entry. The Lab adapter's `assign` method stays.

**Why.** issue-lifecycle's `start` assigns, and a driver following stagecraft's
skill never ran the separate `assign`, so its Lab issues stayed unassigned
(#2771). The stored login, not the start event's actor: a local run records no
principal, and a principal is a swamp identity, not a tracker's user. Never
retried, because assigning is a convenience a person can do by hand, and a retry
on every publish would warn forever for a login that cannot assign.

### 2026-09-30: no `--log`, and every write prints the status that follows it (swamp-club #2780)

**Decided.** The skill, the worked example, the hints the extension prints and
the integration suite run methods without `--log`. Under current swamp it prints
every method's text twice: once as the method's output and once through the
console log sink, quoted and joined with `+`. Drivers filtered the doubled text
with `grep` and `sed` and dropped dispatch prompts. The skill says to read a
method's output whole, and its command check refuses `--log`. Every write ends
its text with the full status block, built from the run it committed rather than
read back, and rule 1 counts that as reading status. That keeps one rendering
and one rule, where a shorter block (only `expect` and the exits) would be a
second format. Writes still run one per command. A status that cannot be built
after a committed write is reported, not thrown. The empty report box swamp
draws after every method is swamp's to fix (swamp-club #2813). The work-item
model version is bumped: its write output changed.

### 2026-09-30: Design mode, in the browser, read-only (swamp-club #2807)

**Decision.** The studio's Design mode, built from the prototype: the engine
runs in the page, a pure lane layout draws the definition, and an inspector,
findings with trace walks, a read-only source and Copy reference explain it. See
"Design mode".

**Why.** The issue predates #2803, so its `lifecycles/`, `parseLifecycle` and
`analyzeLifecycle` became `factories/`, `parseDefinition` and
`analyzeDefinition`. Decided with Seth: an engine change the page bundles needs
a studio rebuild in the same change; Preact, signals and the `yaml` package are
added, pinned; changed marks last per browser until a stage is selected; the
graph scrolls in its own pane at phone width. Found in the work: the bundle
passes the single module's size budget, so the page is split into three
generated modules; the `yaml` package reads two environment variables, so the
unit tests allow exactly those; edges sharing an entry point overlapped in the
prototype, so each now has its own; selection is held by identity, since paths
shift; and, from Seth's first use, Enter on an exit follows it.

### 2026-09-30: a factory chooses its tracker, and status shows the lag (swamp-club #2795)

**Decided.** A factory definition names its tracker's kind (`builtin` by
default), the factory names the instance, and `validate` and `start` check the
instance's type against the kind; `start` pins the binding, and `status` reads
the instance's publish cursor to show how far the ticket is behind. The stage
`projection` block is now `tracker`, and the code and docs follow: "the
projection publisher" is "the publisher", and `projection.ts` is
`ticket_view.ts`. See "The factory's tracker".

**Decided with Seth.** The engine may know the bound instance and its kind and
read its cursor as data, which relaxes "nothing in the engine knows a tracker
exists". A binding is required. Tracker settings stay on the tracker instance
rather than moving into the factory definition, as the entry for #2794 expected:
the instance is the tracker's definition. The check of status keys and entries
against the bound tracker is a tracker-side method (#2847).

### 2026-09-30: a person's plan feedback is kept and handed to the next plan (swamp-club #2770)

**Decided with Seth.** The feedback is evidence, `plan-feedback`, on
`plan-review`, not a note on `advance`: `revise` gains an `evidence-recorded`
gate on it, `plan` injects the last plan, its review and the feedback, and the
plan's optional `feedbackIncorporated` carries it to the ticket with
`plan_revised`. All three examples with a plan loop take it. The round is the
cycle the feedback was recorded in, not a field. `revise` is gated even after a
declined approval, and there is no gate on `submit` checking the plan quotes the
feedback: `plan_revised` is published when the plan is recorded, before any
`submit` gate could refuse it.

**Hoists into the engine.** Declaring the evidence on `plan-review`, a dispatch
stage, would have told every reviewer to write it, so evidence gains
`recordedBy: person` (see "The dispatch contract"). Recording it after a decline
is not rework ("Why `awaiting` is journaled"). Injecting products from the
stage's own loop is not a graph warning ("Graph validation"): warnings about the
first pass of a loop would teach authors to ignore warnings.

### 2026-09-30: the studio server, read-only, with its page embedded (swamp-club #2806)

**Decision.** A studio model type whose `serve` method runs a read-only local
server for the studio page. See "The studio server".

**Why.** The issue predates #2785 and #2803, so its `lifecycles/` and holder
became `factories/` and factories: the definition path is whatever the factory
names, checked by `resolveDefinitionPath`, and scenarios sit at
`scenarios/<factory>/`, the location #2805 settled on. Two changes from the
issue text, both from evidence found in triage. The page is embedded in a
generated module rather than found beside the model module and shipped as
`additionalFiles`, because a source-loaded model runs from swamp's bundle
directory. And the build is checked by a digest of its inputs rather than by
rebuilding and diffing, because the bundle depends on the Deno version.

### 2026-09-30: a built-in tracker core; Lab and Linear rebuilt on it (swamp-club #2794)

**Decided.** Every project has a tracker: the built-in one
(`@swamp/stagecraft/tracker`) when there is no external tracker. The adapter
contract gains `create`, an explicit `capabilities` object (history is the
first) and an `origin`; `issue-<id>` records carry `origin: builtin |
snapshot`.
The Lab and Linear implement `create`: an external tracker files the ticket and
its id is used. A missing capability is refused as `invalid`. One conformance
suite runs against all three backends.

**Keys changed.** A claimed key no longer leads with the factory definition
name: an external ticket's key is `<display id>-<slug>-<suffix>`
(`2631-lab-adapter-r2ne`), and a built-in ticket's first work item takes the
ticket's id. The factory definition name added length and no meaning once the
ticket's id is there.

**Decided with Seth.** Ids all lowercase; built-in statuses default to open,
in_progress, shipped and closed, moving in any direction; the built-in tracker
keeps history; `create` takes a required type; Linear files in a configured team
and labels the type; a duplicate from a retried `create` is a known gap; the
prefix is required. Where the configuration lives (the tracker instance's
arguments for now) moves to the factory definition with #2795.

### 2026-09-30: saved scenarios, run by validate (swamp-club #2805)

**Decision.** Saved scenarios at `scenarios/<factory>/<scenario>.yaml`, run in
process by `validate`, and the examples' walks moved out of `factories_test.ts`
into scenario files. See "Saved scenarios".

**Why.** So a definition change that breaks a known path fails `validate`. The
issue used the names from before #2785 and #2803 for the directory and the key;
they are `scenarios/<factory>/` and `factory`, matching the factory's name.

### 2026-09-30: a factory definition lives in a file the factory names (swamp-club #2803)

**Decision.** The factory's `globalArguments` became `{ definition: <path> }`, a
repo-relative YAML file (`factories/<factory>.yaml` by convention), and the
inline definition was removed. A new `init` method copies a starter, one of the
skill's examples embedded in the engine, to that path. See "Where a factory
definition lives".

**Why.** One copy of each definition, where people look for it. The inline copy
and the file drifted, and pasting a definition under `globalArguments` by hand
was the skill's most error-prone step. The issue named the key `lifecycle` and
the directory `lifecycles/`; #2785 renamed the vocabulary first, so they are
`definition` and `factories/`. The issue also asked for the starters to be
resolved beside the model module; swamp bundles models, so they are embedded
instead. No model version was bumped: the extension has never been published.

### 2026-09-30: stage templates and apply cut; examples in the skill instead (swamp-club #2767)

**Cut.** The template model type (`@swamp/stagecraft/template`), the factory's
`apply` method and its `applied-definition` record, the stage template format (a
`contract` of inputs, outputs, exits and parameters, `exit:` transitions,
`{ $param }` placeholders), the five starter stage templates under `templates/`,
and the graph checks only stage templates used (`exit-unreachable`, contract
inputs present from the start).

**Why.** Once triage narrowed it to copy-and-own (#2663, renamed in #2717), the
feature was one-time scaffolding, and an agent does the same by copying YAML and
running `validate`. Nothing used it: neither `build-swamp-extension.yaml` nor
`swamp-club-swamp-extensions.yaml` used a template, `apply`, a contract or a
`$param`, and the starter templates were extracted from those factory
definitions, not used to build them. It was about 1,400 lines of source and
1,800 of tests, plus a public model type and a method that would have become API
at go-live. Removing it before go-live costs users nothing; after go-live it
would be a breaking change. No model version was bumped: the extension has never
been published, so there is nothing to upgrade.

**What replaced it.** Example factory definitions in the skill, under
`.claude/skills/stagecraft/references/examples/`: `minimal`, `starter`,
`build-swamp-extension`, and `swamp-club-swamp-extensions` as a real-world
example. The skill tells an agent to copy the closest one and run `validate`,
and `examples_test.ts` runs `validate` on each so none can rot. They live in the
skill rather than in an `examples/` directory at the extension root because the
skill is what reaches an agent: `swamp extension pull` installs a skill into the
skill directory of every agent tool the repository uses, so a path relative to
the skill works in all of them, whereas files at the extension root land under
the pulled extension's `files/` directory, which the skill cannot name. Push
refuses symlinks, so linking one place to the other is not an option. The
top-level directory of examples is gone too: stagecraft ships no factory
definition of its own.

**What was not kept.** One check only `apply` made: that a contract input read
only by a CEL binding is produced on every path into the stage template
(`productsMissingOnEntry`). Its general form, for any factory definition, is to
warn when a product only CEL reads is not produced on every path to the reading
stage. That came back as part of `product-missing-on-path` (swamp-club #2792;
see "Graph validation").
