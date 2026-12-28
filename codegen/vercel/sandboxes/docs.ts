// README and manifest text for @swamp/vercel/sandboxes. The tables come from
// the same data as the models; generator_test.ts checks the hand-written examples.

import {
  EXTENSION_NAME,
  methods,
  MODEL_NAMES,
  type ModelName,
  settings,
  type Spec,
  updatable,
} from "./generator.ts";

export const LABELS = [
  "vercel",
  "sandboxes",
  "sandbox",
  "vm",
  "microvm",
  "cloud",
  "compute",
  "linux",
  "ai-agents",
  "remote-exec",
  "file-transfer",
  "snapshot",
];

export const RELEASE_NOTES =
  `First release. Create and run Vercel sandboxes from swamp.
- \`sandbox\`: create, update, stop, resume, fork and delete sandboxes; run
  commands; upload and download files; take snapshots.
- \`snapshot\`: read, list and delete snapshots.`;

/** Creates a sandbox, runs a script in it, and deletes it even on failure. */
export const SANDBOX_WORKFLOW = `name: sandbox-job
description: Run a script in a throwaway sandbox
jobs:
  - name: create
    steps:
      - name: create
        task:
          type: model_method
          modelIdOrName: sandbox
          methodName: create
  - name: work
    dependsOn: [{ job: create, condition: { type: succeeded } }]
    steps:
      - name: upload
        task:
          type: model_method
          modelIdOrName: sandbox
          methodName: upload
          inputs: { source: ./job.sh, destination: job.sh, mode: "755" }
      - name: run
        dependsOn: [{ step: upload, condition: { type: succeeded } }]
        task:
          type: model_method
          modelIdOrName: sandbox
          methodName: exec
          inputs: { command: ./job.sh, timeoutSeconds: 1800 }
  - name: clean-up
    # Runs when the work fails too, but only if this run created the sandbox.
    dependsOn:
      - { job: create, condition: { type: succeeded } }
      - { job: work, condition: { type: completed } }
    steps:
      - name: delete
        task:
          type: model_method
          modelIdOrName: sandbox
          methodName: delete
version: 1`;

const cell = (text: string) => text.replaceAll("|", "\\|");

const methodTable = (spec: Spec, model: ModelName) =>
  [
    "| Method | What it does |",
    "| --- | --- |",
    ...methods(spec, model).map(({ name, description }) =>
      `| \`${name}\` | ${cell(description)} |`
    ),
  ].join("\n");

function settingsTable(spec: Spec): string {
  const changes = updatable(spec);
  return [
    "| Argument | What it sets | Can `update` change it? |",
    "| --- | --- | --- |",
    ...settings(spec, "POST /v4/sandboxes").map(({ name, text }) =>
      `| \`${name}\` | ${cell(text)} | ${
        changes.includes(name) ? "yes" : "no"
      } |`
    ),
  ].join("\n");
}

/** Shown on the extension's page, above the README. */
export function generateDescription(spec: Spec): string {
  return `Create and run [Vercel Sandboxes](https://vercel.com/docs/sandbox) from swamp:
isolated Linux microVMs that start in seconds. Use them to run untrusted code,
builds and tests, or to give an AI agent a machine of its own.

Everything goes over Vercel's REST API with an access token, so there is no SDK
or CLI to install.

## Highlights

- **Run commands** with stdout, stderr and the exit code stored as data. A
  failing command fails the step, unless you accept its exit code.
- **Long jobs are not cut off**: a sandbox's session is extended while a command
  runs, and a lost connection picks the output up where it stopped.
- **Copy files** up to 100MB either way, checked by SHA-256 and swapped into
  place only when complete.
- **Stopped sandboxes wake up**: running a command or copying a file starts a
  persistent sandbox again with its files as they were.
- **Limit the network**: allow or deny domains and address ranges, on a running
  sandbox too, and have Vercel add credentials that code inside never sees.
- **Snapshots and forks**: save a prepared sandbox once, and start any number of
  others from it.
- **Safe to run again**: a lost answer never creates a second sandbox, and
  deleting a missing one succeeds.

${
    MODEL_NAMES.map((model) =>
      `## \`${EXTENSION_NAME}/${model}\`\n\n${methodTable(spec, model)}`
    ).join("\n\n")
  }

See the README for setup, examples and what a sandbox costs to leave behind.`;
}

export function generateReadme(spec: Spec): string {
  return `# ${EXTENSION_NAME}

Create and run [Vercel Sandboxes](https://vercel.com/docs/sandbox) from swamp:
isolated Linux microVMs for untrusted code, builds, tests and AI agents.

## Setup

\`\`\`bash
swamp extension pull ${EXTENSION_NAME}
\`\`\`

Every sandbox belongs to a Vercel project, so you need three things:

| | Global argument | Environment variable |
| --- | --- | --- |
| [Access token](https://vercel.com/docs/rest-api#creating-an-access-token) | \`token\` | \`VERCEL_TOKEN\` |
| [Team ID](https://vercel.com/docs/accounts#find-your-team-id) | \`teamId\` (or \`slug\`) | \`VERCEL_TEAM_ID\` or \`VERCEL_ORG_ID\` |
| [Project ID](https://vercel.com/docs/project-configuration/general-settings#project-id) or name | \`projectId\` | \`VERCEL_PROJECT_ID\` |

The global argument wins when both are set. To keep the token in a vault:

\`\`\`bash
swamp vault create local_encryption vercel
swamp vault put vercel VERCEL_TOKEN
\`\`\`

## Quick start

\`\`\`bash
swamp model create ${EXTENSION_NAME}/sandbox sandbox \\
  --global-arg name=my-sandbox \\
  --global-arg teamId=team_xxx \\
  --global-arg projectId=prj_xxx \\
  --global-arg 'token=\${{ vault.get("vercel", "VERCEL_TOKEN") }}'

swamp model method run sandbox create
swamp model method run sandbox exec --input 'command=uname -a'
swamp data query 'modelName == "sandbox" && name == "my-sandbox.exec"' --select content
swamp model method run sandbox delete
\`\`\`

## A throwaway sandbox for a job

Set \`persistent: false\` on the definition, since nothing needs to be saved. The
sandbox is deleted whether the job works or not:

\`\`\`yaml
${SANDBOX_WORKFLOW}
\`\`\`

## \`${EXTENSION_NAME}/sandbox\`

${methodTable(spec, "sandbox")}

Methods that take \`name\` can act on any sandbox of the project. Without it they
act on the one named by the global arguments.

### Settings

${settingsTable(spec)}

Times are in milliseconds, as in Vercel's API. The inputs that end in \`Seconds\`
are in seconds.

### Sessions

A sandbox runs in *sessions*. A session ends when you run \`stop\`, or when its
\`timeout\` is up: 5 minutes unless you set it.

- A **persistent** sandbox, the default, saves its files when a session ends.
  \`exec\`, \`upload\`, \`download\` and \`snapshot\` start a new session from them
  when they need one. Processes do not survive.
- With \`persistent: false\` nothing is saved, and the sandbox cannot run again
  once it has stopped. One made from a snapshot can, with the snapshot's files.

While \`exec\` runs, the session is extended a few minutes at a time, so that the
command is not cut off. The longest session your plan allows still applies: 45
minutes on Hobby, 24 hours on Pro and Enterprise.

### Starting with files

\`source\` starts a sandbox from a Git repository, a tarball or a snapshot. A
repository is cloned into a folder with its name, here
\`/vercel/Hello-World\`. Give \`exec\` that path as \`cwd\`:

\`\`\`yaml
globalArguments:
  source:
    type: git
    url: https://github.com/octocat/Hello-World.git
\`\`\`

### Running commands

\`exec\` runs its command with \`sh -c\` and stores the result in the
\`<name>.exec\` record: \`stdout\`, \`stderr\`, \`exitCode\`, \`truncated\` and
\`timedOut\`. It fails when the exit code is not in \`okExitCodes\` (\`[0]\` unless
set), and always when \`timeoutSeconds\` passed and the command was killed. The
output is stored first either way.

**Pass secrets in \`commandEnv\`, not in the command.** Vercel stores commands and
returns them to anyone who can read the sandbox. This input was named \`env\`
before, by which a command in another sandbox got the \`env\` of the definition.
Passing \`env\` is an error now, unless it equals that of the definition, which is
ignored.

To leave something running, such as a web server, send its output elsewhere.
\`exec\` otherwise waits for it, since it holds the command's output open:

\`\`\`bash
swamp model method run sandbox exec \\
  --input 'command=nohup node server.js >server.log 2>&1 &'
\`\`\`

The address of each port in \`ports\` is under \`routes\` in the sandbox's record.
Anyone who has the address can open it.

### Limiting the network

A sandbox can reach the whole internet unless \`networkPolicy\` says otherwise:

\`\`\`yaml
globalArguments:
  networkPolicy:
    mode: custom
    allowedDomains: ["registry.npmjs.org", "api.example.com"]
    injectionRules:
      - domain: api.example.com
        headers:
          Authorization: \${{ "Bearer " + vault.get("vercel", "EXAMPLE_KEY") }}
\`\`\`

Vercel adds the header on the way out, so code in the sandbox can call the API
without being able to read the key. \`update\` applies a changed policy to the
running session at once. Vercel does not return header values, so they are never
in the stored data. Write each header as one expression, as above: swamp refuses
plain text around a secret.

### Copying a sandbox

\`fork\` copies the settings and the latest snapshot of a sandbox. Give settings
that should differ in \`settings\`, as JSON:

\`\`\`bash
swamp model method run sandbox fork \\
  --input '{"newName": "copy", "settings": {"timeout": 600000}}'
\`\`\`

They were inputs of their own before, by which a copy of another sandbox got the
settings of the definition. Passing one that way is an error now, unless it
equals the setting of the definition, which is then ignored.

A policy given to \`fork\` shows as \`***\` in the new sandbox's
record, because swamp hides inputs that can hold a secret. The policy is applied
all the same, and \`get\` shows it.

## \`${EXTENSION_NAME}/snapshot\`

${methodTable(spec, "snapshot")}

To prepare a sandbox once and start others from it, run \`snapshot\` and use its
ID, which is in the \`<name>.snapshot\` record:

\`\`\`yaml
globalArguments:
  source:
    type: snapshot
    snapshotId: \${{ data.latest("base", "my-sandbox.snapshot").attributes.id }}
\`\`\`

## What keeps costing money

- **A running sandbox** is charged for memory, even when idle. \`stop\` ends that.
- **Snapshots** are charged for storage, and outlive their sandbox. \`delete\`
  keeps them, because another sandbox may start from them; set
  \`deleteSnapshots: true\` to remove those that nothing else uses.

By default a sandbox keeps only its latest snapshot, and Vercel deletes a
snapshot after 7 days without use. Every \`stop\` takes a snapshot, so it also
replaces one that you took with \`snapshot\`. To keep those, set
\`keepLastSnapshots\` to \`null\` or to a higher \`count\`.

## If something goes wrong

- **403**: the token cannot see the project. Check \`teamId\`, which is needed for
  a project that belongs to a team.
- **402**: the plan's included usage is used up, or the project is paused.
- **"did not start"**: the sandbox is not persistent, or its snapshot has
  expired. Delete it and create it again.
- **A lost connection** while creating is settled by looking for the sandbox. A
  lost answer to starting a command is reported and never repeated, since the
  command may be running.

## License

AGPL-3.0-or-later. See LICENSE.txt.
`;
}
