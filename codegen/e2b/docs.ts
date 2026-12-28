// README and manifest text for @swamp/e2b. The tables come from the same data
// as the models; generator_test.ts checks the hand-written examples.

import {
  type E2bSchema,
  EXTENSION_NAME,
  methods,
  MODEL_NAMES,
  type ModelName,
  settings,
} from "./generator.ts";

export const LABELS = [
  "e2b",
  "sandbox",
  "sandboxes",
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
  `First release. Create and run E2B sandboxes from swamp.
- \`sandbox\`: create, pause, resume, fork and delete sandboxes; run commands;
  upload and download files; change network rules; take snapshots.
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

const methodTable = (model: ModelName) =>
  [
    "| Method | What it does |",
    "| --- | --- |",
    ...methods(model).map(({ name, description }) =>
      `| \`${name}\` | ${cell(description)} |`
    ),
  ].join("\n");

const settingsTable = (schema: E2bSchema) =>
  [
    "| Argument | What it sets |",
    "| --- | --- |",
    ...settings(schema).map(({ name, text }) =>
      `| \`${name}\` | ${cell(text)} |`
    ),
  ].join("\n");

/** Shown on the extension's page, above the README. */
export function generateDescription(): string {
  return `Create and run [E2B](https://e2b.dev) sandboxes from swamp: isolated Linux
microVMs that start in under a second. Use them to run untrusted code, builds
and tests, or to give an AI agent a machine of its own.

Everything goes over E2B's API with an API key, so there is no SDK or CLI to
install.

## Highlights

- **Run commands** with stdout, stderr and the exit code stored as data. A
  failing command fails the step, unless you accept its exit code.
- **Long jobs are not cut off**: a sandbox gets more time while a command runs,
  and a lost connection loses neither the command nor its output.
- **Sandboxes have names**: E2B knows them only by an ID, so the name you pick is
  kept with the sandbox and found again from any machine.
- **Files are not lost to the timeout**: a sandbox is paused when its time is up,
  not deleted, and running a command or copying a file resumes it.
- **Copy files** up to 100MB either way, checked by SHA-256 and swapped into
  place only when complete.
- **Limit the network**: allow or deny domains and address ranges, on a running
  sandbox too, and have E2B add credentials that code inside never sees.
- **Snapshots and forks**: save a prepared sandbox once, memory and running
  programs included, and start any number of others from it.
- **Safe to run again**: a lost answer never creates a second sandbox, and
  deleting a missing one succeeds.

${
    MODEL_NAMES.map((model) =>
      `## \`${EXTENSION_NAME}/${model}\`\n\n${methodTable(model)}`
    ).join("\n\n")
  }

See the README for setup, examples and what a sandbox costs to leave behind.`;
}

export function generateReadme(schema: E2bSchema): string {
  return `# ${EXTENSION_NAME}

Create and run [E2B](https://e2b.dev) sandboxes from swamp: isolated Linux
microVMs for untrusted code, builds, tests and AI agents.

## Setup

\`\`\`bash
swamp extension pull ${EXTENSION_NAME}
\`\`\`

You need an [API key](https://e2b.dev/docs/api-key). Give it in the \`apiKey\`
global argument, or in the \`E2B_API_KEY\` environment variable. The global
argument wins when both are set. To keep the key in a vault:

\`\`\`bash
swamp vault create local_encryption e2b
swamp vault put e2b E2B_API_KEY
\`\`\`

For a self-hosted E2B, set \`domain\` or the \`E2B_DOMAIN\` environment variable.
As in E2B's own tools, \`E2B_API_URL\` and \`E2B_SANDBOX_URL\` replace the two
addresses that follow from it. Your key and the sandbox's access token are sent
there, so set them only to a server you trust.

## Quick start

\`\`\`bash
swamp model create ${EXTENSION_NAME}/sandbox sandbox \\
  --global-arg name=my-sandbox \\
  --global-arg 'apiKey=\${{ vault.get("e2b", "E2B_API_KEY") }}'

swamp model method run sandbox create
swamp model method run sandbox exec --input 'command=uname -a'
swamp data query 'modelName == "sandbox" && name == "my-sandbox.exec"' --select content
swamp model method run sandbox delete
\`\`\`

## A throwaway sandbox for a job

The sandbox is deleted whether the job works or not. Set \`autoPause: false\` on
the definition too, and E2B deletes it at its timeout even if swamp is stopped
half-way:

\`\`\`yaml
${SANDBOX_WORKFLOW}
\`\`\`

## \`${EXTENSION_NAME}/sandbox\`

${methodTable("sandbox")}

Methods that take \`name\` can act on any sandbox that the API key can see.
Without it they act on the one named by the global arguments.

### Names

E2B knows a sandbox only by an ID. This model keeps the \`name\` you choose in the
sandbox's metadata, under \`swamp-name\`, and finds it by that. \`create\` refuses a
name that is taken, but E2B itself does not: two machines that create the same
name at the same moment both get a sandbox. Any method then fails and lists both
IDs, unless swamp has a record that says which one is meant. For a sandbox made elsewhere, use its ID as the name.

### Settings

${settingsTable(schema)}

### Timeout, pause and resume

A sandbox runs until its \`timeout\` is up, 5 minutes unless you set it. Then:

- With \`autoPause: true\`, the default here, it is **paused**: files, memory and
  running programs are saved. \`exec\`, \`upload\`, \`download\`, \`snapshot\` and
  \`fork\` resume it by themselves. E2B deletes it once it has been paused for
  \`pausedRetentionSeconds\`, 7 days unless you set it.
- With \`autoPause: false\` it is **deleted**, files and all.

While \`exec\` runs, the sandbox gets more time in steps of 5 minutes, so it can go
on running for up to that long afterwards. The longest run your plan allows still
applies: 1 hour on the free plan, 24 hours on Pro. \`pause\` with
\`memory: false\` saves only the files, and programs do not come back.

### Running commands

\`exec\` runs its command with \`sh -c\` and stores the result in the
\`<name>.exec\` record: \`stdout\`, \`stderr\`, \`exitCode\`, \`truncated\` and
\`timedOut\`. It fails when the exit code is not in \`okExitCodes\` (\`[0]\` unless
set), and always when \`timeoutSeconds\` passed and the command was killed. The
output is stored first either way.

On the command line, give a list or \`null\` as JSON:

\`\`\`bash
swamp model method run sandbox exec \\
  --input '{"command": "grep -c TODO notes.txt", "okExitCodes": [0, 1]}'
swamp model method run sandbox set_retention \\
  --input '{"pausedRetentionSeconds": null}'
\`\`\`

**Pass secrets in \`env\`, not in the command.** They come on top of the sandbox's
own \`envVars\`.

Something that the command leaves running, such as a web server, goes on after
\`exec\` returns:

\`\`\`bash
swamp model method run sandbox exec \\
  --input 'command=nohup node server.js >server.log 2>&1 &'
\`\`\`

A server that listens on port 3000 is at \`https://3000-<sandboxID>.e2b.app\`, and
the ID is in the sandbox's record. Whether anyone can open that address depends
on \`network.allowPublicTraffic\` and on your project's default for it.

### Limiting the network

A sandbox can reach the whole internet unless \`network\` says otherwise:

\`\`\`yaml
globalArguments:
  network:
    allowOut: ["registry.npmjs.org", "api.example.com"]
    denyOut: ["0.0.0.0/0"]
    rules:
      api.example.com:
        - transform:
            headers:
              Authorization: \${{ "Bearer " + vault.get("e2b", "EXAMPLE_KEY") }}
\`\`\`

\`allowOut\` alone limits nothing: the \`denyOut\` line is what closes the rest. E2B
adds the header on the way out, so code in the sandbox can call the API without
being able to read the key. Write each header as one expression, as above: swamp
refuses plain text around a secret.

\`update_network\` replaces the rules of the running sandbox at once. A rule that
is no longer in the global arguments is gone, so \`network: {}\` opens everything.

**A snapshot does not hold the network rules.** A sandbox you create from one
starts open unless its definition has \`network\` too. \`fork\` copies the rules.

## \`${EXTENSION_NAME}/snapshot\`

${methodTable("snapshot")}

To prepare a sandbox once and start others from it, run \`snapshot\` and use its
ID, which is in the \`<name>.snapshot\` record, as the template:

\`\`\`yaml
globalArguments:
  templateID: \${{ data.latest("base", "my-sandbox.snapshot").attributes.snapshotID }}
\`\`\`

\`fork\` does this in one step for a single copy. The snapshot it takes is deleted
when you delete the copy, unless another sandbox uses it. To keep one, take it
with \`snapshot\`.

## What keeps costing money

- **A running sandbox** is charged for CPU and memory, even when idle. \`pause\`
  ends that.
- **Paused sandboxes and snapshots** take up storage. Paused sandboxes are
  deleted after \`pausedRetentionSeconds\`. Snapshots stay until you delete them;
  \`delete\` with \`deleteSnapshots: true\` removes those of the sandbox.
- If E2B deletes a fork by itself, the snapshot it was made from stays. The
  \`snapshot\` model's \`list\` shows it.

## If something goes wrong

- **401**: the API key is wrong, or belongs to another E2B domain.
- **404 on create**: there is no template with that \`templateID\`, or your key
  cannot see it.
- **400 \`sandbox_cpu_count_disabled\`**: this template has a fixed size, so leave
  out \`cpuCount\` and \`memoryMB\`.
- **"was paused" during \`exec\`**: the sandbox ran for as long as your plan allows.
  Run \`resume\` and the command goes on, but its result is no longer collected.
- **A lost connection** while creating is repeated with a key by which E2B
  recognises it, so there is never a second sandbox. A command is never started
  twice either: \`exec\` finds the one it started.

## License

AGPL-3.0-or-later. See LICENSE.txt.
`;
}
