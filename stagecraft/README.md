# stagecraft

stagecraft builds factories. A factory describes your process to do something
as a collection of **stages**. In each stage, stuff happens to make an
**artifact** or record **evidence**. The rules for moving from one stage to
another are described using **gates**.

A stagecraft factory keeps track of work items in the process and makes sure
they don't move until the gates say so. How work is driven through the factory
is up to you. Agents, humans, and plain old code can each drive different parts
of the flow. Where a person must decide, the work stops and waits for them.
stagecraft's role is limited to defining the stages and gates and keeping track
of each work item's state so that the transitions can be enforced.

A stage's work can be anything: an agent writing a plan, a subagent reviewing
it, a swamp behavior or workflow run, or a person signing off. A factory
can be for whatever you can describe that way:

- **Writing software:** plan, review the plan, implement, verify, review the
  code, release.
- **Creating swamp extensions:** the same, with `swamp extension quality` as a
  gate and a registry push to release.
- **Managing a blog:** draft, editorial review, approval, publish.
- **Incident follow-up:** timeline, analysis, review, sign-off on the action
  items, publish.
- **Swamp models from an OpenAPI spec:** scope a slice of the API, map it to
  models, review the mapping, build and check them.

Each piece of work moving through a factory is a **work item**. It keeps a
journal of everything that happened, who decided what, and how long each stage
took.

## Getting started

The commands here use `swamp behavior`, so you need a swamp from 2026-10-13 or
later.

In a directory for your project (skip `swamp init` if it is already a swamp
repo):

```sh
swamp init
swamp extension pull @swamp/stagecraft
```

That installs the stagecraft models and the stagecraft skill for your agent.
Then ask your agent:

> Set up a stagecraft factory for our post-incident reviews.

The skill walks you through it: what your process is in your own words, who
takes part, where a person decides, and what done means. It picks the closest
example, writes your factory, checks it with `validate`, and shows it to you in
the studio. From there it can start your first work item. You don't write the
factory definition by hand, and you don't need to know the terms below to
begin.

## The studio

The studio lets you visualize a factory in your web browser. Click a stage, an
exit or a gate to see what it does, and see where a person decides
(marked in gold). It reloads when the factory changes, and it is read-only:
your agent makes the edits, and you watch them land.
It follows your system's light or dark setting; the **auto**, **light** and
**dark** buttons in the top bar choose for yourself, and the browser remembers.

![The studio's Design mode, showing a factory's stages and the selected stage's details](docs/studio.png)

- **Design** displays the factory and runs the same checks as `validate`,
  listing anything it finds. You use **copy reference** on any stage and paste
  into your agent session to have it help you modify that stage. A factory too
  wide to read left to right on your screen is drawn top to bottom; the
  **across**, **down** and **auto** buttons choose for yourself.
- **Simulate** plays saved scenarios so you can see how work items flow.
- **Board** shows every work item in the factory, in a column for the stage
  it is in, and moves the cards as your agent advances them. A card says how
  long the item has been in the stage, whether it is waiting on a person
  (highlighted, with how long), whether a limit has parked it, and whether
  it runs an older version of the factory than the current one. Filter by
  any of those, or search by key or title. A work item started by hand, with
  no ticket, is on the Board too. With the built-in tracker, a **Not started**
  column before the first stage lists the open tickets no work item has taken
  yet, with their type, how long since they were filed, and what blocks or
  contains them; open one to see the ticket and the `start-from-ticket` command
  that claims it and starts work on it. **Show claimed** adds the tickets claimed but not yet started.
  A column with nothing to show is a narrow strip with its name and count;
  press it to open it. When columns are scrolled out of view, a button at
  that edge names them and scrolls to the nearest.
- **Work item** (open a Board card, or type a key in the bar) shows one work
  item on its factory's graph: the stages it has been through, how often, the
  path it took, where it is now and what it waits on, in the same words as
  `status`. Its timeline lists everything that happened, its **Ticket** tab
  shows the ticket's description, comments and relations as the tracker last
  recorded them (a work item with no ticket opens on **Now**, and its Ticket
  tab says it has none), and **copy as scenario** turns the run into a
  scenario your agent can save.

Each view has its own address, such as `/f/team/board`, so you can bookmark
it or share it with someone on the same machine.

### In your swamp dashboard

The studio is also a swamp app, `@swamp/stagecraft-studio`, shipped with this
extension. Turn it on once per repo, then open it from the dashboard:

```sh
swamp app approve @swamp/stagecraft-studio
# then open Apps, then Stagecraft studio
swamp dashboard
```

On a deployed `swamp serve`, an operator approves it once and everyone who may
open it sees the same studio, read through the dashboard's own sign-in; there
is nothing else to run. It is the same page as `serve` below, with the same
look, and it follows the dashboard's light or dark setting. The dashboard's
address names the view you are on, so bookmark or share that one; a link to
it opens the studio on the same view.

It asks to read swamp data and definitions, and the repo files it shows: the
factory definitions, skills, and markdown, CSS and woff2 files (prompt files,
skills and your theme can live anywhere in the repo). Swamp never serves
`.git`, `.swamp`, `vaults/` or secret-looking files to an app. Where a file
cannot be read, such as a viewer on a deployed serve without the grant to
read repo files, the studio shows the factory as swamp holds it instead, and
says so. Until the dashboard lets apps write the clipboard, **copy
reference** opens the text selected, for you to copy with Ctrl+C.

### Running it yourself

Without a dashboard, your agent starts it for you, or run it yourself:

```sh
swamp behavior create @swamp/stagecraft/studio studio --json
swamp behavior run studio serve
```

`serve` logs the page's address, such as `http://127.0.0.1:38813/`, and runs
until you stop it with Ctrl-C. It listens on your machine only; to open it from
elsewhere through a reverse proxy or tunnel, see `publicOrigin` in
[REFERENCE.md](REFERENCE.md), "Serving the studio through a reverse proxy", and
`basePath` there to publish it under a path such as `/_stagecraft`. To
see a deployed `swamp serve`'s factories from your machine instead, give `serve`
its URL with `--input server=<url>`; see [REFERENCE.md](REFERENCE.md), "Reading
a factory on a remote serve".

To give the studio your own look (colours, fonts, corner rounding, and how
tabs and buttons look), point the studio's `theme` argument at a CSS file of
theme tokens in your repo. Everyone who opens that studio sees it, and each
viewer still picks light, dark or the system's scheme. The stagecraft skill
installs a complete example, `references/examples/studio-theme.css` in its
folder; see [REFERENCE.md](REFERENCE.md), "Studio theme", for every token.

## Concepts

- **Factory:** your process, as a swamp model your agent creates and edits.
- **Factory definition:** the factory's stages, gates and transitions, held in
  the factory's model file. When a stagecraft release changes the definition
  format, your definitions and running work items are upgraded for you; the
  factory's `validate` writes the upgrade into its file.
- **Stage:** one step of the process: the work done there, by whom, and what it
  must produce. A stage's prompts and skills can be written inline or kept in
  files of their own in the repository, as
  `systemPrompt: { file: prompts/plan.md }`; a work item pins their text when
  it starts, so editing a file reaches new work items only (this needs
  @swamp/stagecraft 2026.11.20.5 or later). REFERENCE.md has the details,
  including work items started on enrolled workers.
- **Product:** what a stage produces. An **artifact** is a document such as a
  plan or a review, or a software change, or anything produced by the stage;
  **evidence** is a fact observed, such as a passing check or
  a person's feedback.
- **Gate:** a rule on leaving a stage, such as "the review has no blocking
  findings" or "a person approved the plan".
- **Transition:** a way out of a stage, forward or back, open when all its
  gates pass.
- **Work item:** one piece of work moving through a factory.
- **Human stop:** a point where only a person can move the work on: an
  approval, a decline, a way back, or giving up.
- **Journal:** the work item's record of every artifact and evidence created,
  along with each decision and move, and who made it.
- **Tracker:** where work items show up (e.g. issues or tickets). stagecraft
  has a minimal built-in tracker, and you can integrate with external trackers
  like Linear.

## Trackers

Every factory publishes its work items to a tracker, so each one has a ticket
whose status follows it through the stages. Each step a work item takes reaches
its ticket as part of that step, with no separate publish, so the ticket is
current whenever the work waits on you. A factory with `publish: manual` leaves
publishing to you.

**Built-in** is the default and needs no account: tickets live in your swamp
repo. The getting-started walkthrough sets it up; `prefix` (up to 12
characters) starts each ticket's id, and a ticket's work item is named after
it: `eng-1`, `eng-2`, and so on.

```sh
swamp behavior create @swamp/stagecraft/tracker board \
  --global-arg prefix=eng --json
```

If your tickets live somewhere stagecraft has no tracker for, such as Jira, a
built-in ticket can take the same id, so its work item and the studio match:
`create --input id=SREMON-2131` files `SREMON-2131`, whose work item is
`sremon-2131`. It is a label only: nothing is synced with the other system. See
[REFERENCE.md](REFERENCE.md#filing-a-ticket-under-an-id-you-choose).

**Linear** connects a Linear workspace. Put your Linear API key in a vault,
create the tracker, and fill in its settings in the model file `create`
prints:

```sh
swamp vault create local_encryption secrets
# Prompts for the key, without echoing it.
swamp vault put secrets linear-token
swamp behavior create @swamp/stagecraft/linear linear --json
```

```yaml
globalArguments:
  apiToken: ${{ vault.get(secrets, linear-token) }}
  teamId: <the id of the team new issues are filed in>
  statuses: { open: Todo, in_progress: In Progress, shipped: Done, closed: Canceled }
  types: { bug: Bug, feature: Feature }
```

The key needs write access; you can limit it to the team. `teamId` is the
team's UUID, not its short key such as ENG. `statuses` maps the factory's status
keys to your team's workflow states, and `types` maps each issue type to one of
your Linear labels. When work starts, the issue is assigned to the key's owner.
A work item is named after its issue: `ABC-12` gives `abc-12`.
Check the connection by fetching an issue:

```sh
swamp behavior run linear fetch_issue --input issue=ABC-1
```

**Your own tracker**: if your tickets live in a system stagecraft has no
tracker for, you can write one as a separate extension, a model with two
methods, `describe` and `operate`, and put a `@swamp/stagecraft/publisher` in
front of it. [TRACKERS.md](TRACKERS.md) is the guide, and the
`@swamp/stagecraft/conformance` workflow checks your tracker against the
contract the trackers stagecraft ships meet. See
[REFERENCE.md](REFERENCE.md#a-tracker-written-as-a-separate-extension).

Then ask your agent to use Linear for your factory. See
[REFERENCE.md](REFERENCE.md#linear) for every Linear method.

## Driving work

Ask your agent to start work, from a title or from a ticket, and it drives the
work item through the factory with the stagecraft skill. At each stage it reads
the work item's status, does the stage's work (itself, through subagents, or by
running a swamp model or workflow), records what the stage produced, and moves
on when exactly one way forward is open.

It stops and asks you whenever a person must decide. It shows you what the
stage produced and lays out your options, each with what it costs: approve,
decline, send the work back with your feedback, or abandon it. It never
approves its own work.

Each step prints a short status: where the work item is, what its exits wait
on, and the next step. `status` prints every reason in full, as does any write
given `--input detail=full`. `stage` says what the current stage expects: its
prompt, each product with its fields and whether it is recorded, and every gate,
met or not.

Every loop in a factory is bounded. A stage that has been reworked too many
times, or dispatched to agents too often in one pass, stops the work item until
a person grants an **override** to go round again. Overrides, like approvals,
are written in the journal with who granted them.

Work can also move with nobody in a session. A swamp workflow on your serve,
run on a schedule or from a webhook, wakes each work item with the shipped
`@swamp/stagecraft/drive` workflow: it takes the steps no person needs to
decide (advancing, running a workflow or behavior stage and recording how it
went) and stops at every human gate, as an agent would. The factory's
`driver_turn` lists the work items waiting on a driver, and a sweep that finds
nothing to do writes nothing. See "Driving work items unattended" in
[REFERENCE.md](REFERENCE.md#driving-work-items-unattended).

See the skill's [driving reference](.claude/skills/stagecraft/references/driving.md),
and its [human stops](.claude/skills/stagecraft/references/driving.md#human-stops)
in particular.

## Where to go next

- [Getting started](.claude/skills/stagecraft/references/getting-started.md):
  the walkthrough your agent follows for a first factory.
- [The stagecraft skill](.claude/skills/stagecraft/SKILL.md): how your agent
  authors a factory and drives its work.
- [Authoring](.claude/skills/stagecraft/references/authoring.md): how a factory
  is made and changed.
- [Saved scenarios](.claude/skills/stagecraft/references/scenarios.md): the
  paths `validate` checks your factory still allows.
- [The examples](.claude/skills/stagecraft/references/examples/) to start
  from, and
  [a whole work item, start to done](.claude/skills/stagecraft/references/examples/build-swamp-extension.md).
- [REFERENCE.md](REFERENCE.md): every method, the definition format, metrics
  and each tracker in detail.
- [DESIGN.md](DESIGN.md): how stagecraft works and why.
