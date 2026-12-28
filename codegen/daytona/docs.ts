// README and manifest text for @swamp/daytona. The tables come from the same
// data as the models; generator_test.ts checks the hand-written examples.

import {
  type DaytonaSchema,
  EXTENSION_NAME,
  methods,
  MODEL_NAMES,
  type ModelName,
  settings,
  type WithSettings,
} from "./generator.ts";

export const LABELS = [
  "daytona",
  "sandbox",
  "sandboxes",
  "vm",
  "cloud",
  "compute",
  "linux",
  "ai-agents",
  "remote-exec",
  "file-transfer",
  "snapshot",
  "image",
  "dockerfile",
  "secrets",
  "volume",
];

export const RELEASE_NOTES =
  `First release. Create and run Daytona sandboxes from swamp, on Daytona v2.
- \`sandbox\`: create, pause, stop, start, fork and delete sandboxes; run
  commands; upload and download files; change timeouts, labels and network
  rules; give ports a web address; take snapshots.
- \`snapshot\`: read, list and delete snapshots.
- \`image\`: import images, and build them from a Dockerfile.
- \`secret\`: secrets that a sandbox can use but not read.
- \`volume\`: files that outlive a sandbox.
- \`registry\`: logins for private registries.`;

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
          inputs: { source: ./job.sh, destination: /work/job.sh, mode: "755" }
      - name: run
        dependsOn: [{ step: upload, condition: { type: succeeded } }]
        task:
          type: model_method
          modelIdOrName: sandbox
          methodName: exec
          inputs: { command: ./job.sh, cwd: /work, timeoutSeconds: 1800 }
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

const methodTable = (schema: DaytonaSchema, model: ModelName) =>
  [
    "| Method | What it does |",
    "| --- | --- |",
    ...methods(schema, model).map(({ name, description }) =>
      `| \`${name}\` | ${cell(description)} |`
    ),
  ].join("\n");

const settingsTable = (schema: DaytonaSchema, model?: WithSettings) =>
  [
    "| Argument | What it sets |",
    "| --- | --- |",
    ...settings(schema, model).map(({ name, text }) =>
      `| \`${name}\` | ${cell(text)} |`
    ),
  ].join("\n");

/** Shown on the extension's page, above the README. */
export function generateDescription(schema: DaytonaSchema): string {
  return `Create and run [Daytona](https://www.daytona.com) sandboxes from swamp:
isolated Linux virtual machines that start in about a second. Use them to run
untrusted code, builds and tests, or to give an AI agent a machine of its own.

Works with Daytona v2, over its API with an API key. There is no SDK or CLI to
install.

## Highlights

- **Run commands** with stdout, stderr and the exit code stored as data. A
  failing command fails the step, unless you accept its exit code.
- **Long jobs are not cut off**: a sandbox gets more time while a command runs,
  and a lost connection loses neither the command nor its output.
- **Files are not lost to the timeout**: a sandbox is paused when its time is up,
  not deleted, and running a command or copying a file resumes it.
- **Pause, stop, start and fork**: save a sandbox with its running programs, or
  start a copy that goes on where the original is.
- **Snapshots**: prepare a sandbox once, memory and running programs included,
  and start any number of others from it.
- **Your own images**: import one from a registry, private ones too, build one
  from a Dockerfile, or turn a prepared sandbox into one.
- **Secrets that a sandbox cannot leak**: it sees a placeholder, and Daytona puts
  the value in only when a request leaves for a host that you allowed.
- **Volumes** keep files after the sandbox is gone, and bucket volumes can be
  mounted by many at once.
- **Copy files** up to 100MB either way, swapped into place only when complete.
- **Limit the network**: allow only the domains and address ranges you name, on a
  running sandbox too.
- **Web addresses for ports**: open a server in a sandbox to everyone, or only to
  those with a credential.
- **Safe to run again**: a lost answer never creates a second sandbox, and
  deleting a missing one succeeds.

${
    MODEL_NAMES.map((model) =>
      `## \`${EXTENSION_NAME}/${model}\`\n\n${methodTable(schema, model)}`
    ).join("\n\n")
  }

See the README for setup, examples and what a sandbox costs to leave behind.`;
}

export function generateReadme(schema: DaytonaSchema): string {
  return `# ${EXTENSION_NAME}

Create and run [Daytona](https://www.daytona.com) sandboxes from swamp: isolated
Linux virtual machines for untrusted code, builds, tests and AI agents.

This extension is for **Daytona v2**, at \`api.daytona.com\`. It does not see
sandboxes of the older platform at \`app.daytona.io\`.

## Setup

\`\`\`bash
swamp extension pull ${EXTENSION_NAME}
\`\`\`

You need an API key from [app.daytona.com](https://app.daytona.com) that may
read, write and delete what you want to manage here: sandboxes, snapshots,
images, secrets, volumes and registries. The key you get when you sign up has no
access to snapshots. Give the key in the \`apiKey\` global argument, or in
the \`DAYTONA_API_KEY\` environment variable. The global argument wins when both
are set. To keep it in a vault:

\`\`\`bash
swamp vault create local_encryption daytona
swamp vault put daytona DAYTONA_API_KEY
\`\`\`

As in Daytona's own tools, \`DAYTONA_V2_API_URL\` replaces the address of the API.
Your key is sent there, so set it only to a server you trust.

## Quick start

\`\`\`bash
swamp model create ${EXTENSION_NAME}/sandbox sandbox \\
  --global-arg name=my-sandbox \\
  --global-arg 'apiKey=\${{ vault.get("daytona", "DAYTONA_API_KEY") }}'

swamp model method run sandbox create
swamp model method run sandbox exec --input 'command=uname -a'
swamp data query 'modelName == "sandbox" && name == "my-sandbox.exec"' --select content
swamp model method run sandbox delete
\`\`\`

## A throwaway sandbox for a job

The sandbox is deleted whether the job works or not. Set \`persistent: false\` on
the definition too, and Daytona deletes it at its timeout even if swamp is
stopped half-way:

\`\`\`yaml
${SANDBOX_WORKFLOW}
\`\`\`

## \`${EXTENSION_NAME}/sandbox\`

${methodTable(schema, "sandbox")}

Methods that take \`name\` can act on any sandbox of the project. Without it they
act on the one named by the global arguments.

### Names

\`create\` refuses a name that is taken, but Daytona itself does not: two machines
that create the same name at the same moment both get a sandbox. Any method then
fails and lists both IDs, unless swamp has a record that says which one is meant.
You can use an ID (\`sbx_...\`) as the name everywhere, and must for a sandbox made
elsewhere whose name has a dot in it.

### Settings

${settingsTable(schema)}

### Timeouts, pause and stop

Daytona ends a sandbox **5 minutes** after it starts, even a busy one, unless you
set a timeout:

\`\`\`yaml
globalArguments:
  lifecycle_policy:
    timeout_seconds: 3600
    on_timeout: pause
    idle_expiry_seconds: 600
    on_idle_timeout: pause
\`\`\`

What happens then depends on \`persistent\`, which cannot be changed later:

- \`persistent: true\`, the default here: the sandbox is **paused**. Its files,
  memory and running programs are saved. \`exec\`, \`upload\`, \`download\` and
  \`snapshot\` resume it by themselves, and the time starts again.
- \`persistent: false\`: the sandbox is **deleted**, files and all. It cannot be
  paused, stopped or forked.

A sandbox with a volume is the exception: Daytona cannot pause it, so it is
**stopped** when its time is up. Its files stay, its programs end.

\`pause\` keeps running programs; \`stop\` keeps only the files. \`start\` undoes
either.

While \`exec\` runs, the time is started again whenever it is about to run out. The
longest run that your plan allows still applies. \`set_lifecycle\` changes the
timeouts of a sandbox that exists:

\`\`\`bash
swamp model method run sandbox set_lifecycle --input timeout_seconds=7200
\`\`\`

### Running commands

\`exec\` runs its command with \`sh -c\` and stores the result in the
\`<name>.exec\` record: \`stdout\`, \`stderr\`, \`exitCode\`, \`truncated\` and
\`timedOut\`. It fails when the exit code is not in \`okExitCodes\` (\`[0]\` unless
set), and always when \`timeoutSeconds\` passed and the command was killed. The
output is stored first either way.

Commands run as **root** in Daytona's own image, unless you set \`runAs\`. Of a
command with more than 8MB of output, Daytona keeps only the end.

On the command line, give a list as JSON:

\`\`\`bash
swamp model method run sandbox exec \\
  --input '{"command": "grep -c TODO notes.txt", "okExitCodes": [0, 1]}'
\`\`\`

**Pass secrets in \`commandEnv\`, not in the command.** They come on top of the sandbox's
own \`env\`. A program in the sandbox can read either. For a key that it should use
but never see, see [secrets](#swampdaytonasecret).

### Opening a port

Start a server in the background, and give its port an address:

\`\`\`bash
swamp model method run sandbox exec \\
  --input 'command=nohup python3 -m http.server 8000 >/tmp/log 2>&1 &'
swamp model method run sandbox expose_port \\
  --input port=8000 --input public=true
\`\`\`

The address is in the \`<name>.port-8000\` record, as \`url\`. With \`public: true\`,
**anyone who has it can open it**. Without, a request needs a credential of the
sandbox, which this extension does not hand out.

### Limiting the network

A sandbox can reach the whole internet unless \`network_policy\` says otherwise:

\`\`\`yaml
globalArguments:
  network_policy:
    allow_domains: ["registry.npmjs.org", "*.example.com"]
\`\`\`

A list of domains closes everything else. \`block_all: true\` alone closes all.
\`update_network\` replaces the rules of a sandbox that exists with those in the
global arguments, so \`network_policy: {}\` opens everything. Snapshots and forks
keep the rules.

## \`${EXTENSION_NAME}/snapshot\`

${methodTable(schema, "snapshot")}

To prepare a sandbox once and start others from it, take a snapshot and name it
in the definition of the new one:

\`\`\`bash
swamp model method run sandbox snapshot --input snapshotName=prepared
\`\`\`

\`\`\`yaml
globalArguments:
  name: from-prepared
  snapshot: prepared
\`\`\`

The new sandbox has the files, running programs, size, variables and network
rules of the first. Labels and timeouts are not in a snapshot, so set them again.
For a single copy, \`fork\` does it in one step and takes those along.

A snapshot can only be deleted after every sandbox that was made from it.

## \`${EXTENSION_NAME}/image\`

${methodTable(schema, "image")}

An image is what a sandbox starts from. Import one from a registry:

\`\`\`yaml
globalArguments:
  name: python
  source: { type: registry, ref: python:3.12-slim }
\`\`\`

Or build one. Without \`context\`, \`dockerfile\` is the content itself:

\`\`\`yaml
globalArguments:
  name: tools
  dockerfile: |
    FROM debian:13-slim
    RUN apt-get update && apt-get install -y git curl
\`\`\`

If the Dockerfile copies files, give their directory. \`dockerfile\` is then the
path of the Dockerfile in it, and only needed if that is not \`Dockerfile\`:

\`\`\`yaml
globalArguments:
  name: my-app
  context: ./app
  exclude: [node_modules, "*.log"]
\`\`\`

\`create\` waits until the image is ready. Then name it in the \`image\` setting of
a sandbox. When a build fails, the error has the end of its log and the
\`<name>\` record all of it, as \`error\`. Correct the Dockerfile and run \`create\`
again.

**An image does not change.** \`create\` with the same definition does nothing, even
if the tag in the registry has moved on. With another definition it fails: use a
new name, or delete the image first, which needs every sandbox made from it to be
gone.

To make an image of a sandbox that you have prepared by hand, use its
\`capture_image\` method, unless it has a [volume](#swampdaytonavolume). An image holds the files only; a snapshot holds the
running programs too.

${settingsTable(schema, "image")}

## \`${EXTENSION_NAME}/secret\`

${methodTable(schema, "secret")}

With a secret, a program can use a key without being able to read it. The variable
in the sandbox holds a placeholder such as \`dtns_...\`. Daytona replaces it in
HTTPS requests to the hosts you allow, and masks the value in their answers.

\`\`\`yaml
globalArguments:
  name: OPENAI_API_KEY
  value: \${{ vault.get("daytona", "OPENAI_API_KEY") }}
  allowed_domains: [api.openai.com]
\`\`\`

Attach it in the definition of a sandbox, by its name or under another variable:

\`\`\`yaml
globalArguments:
  secrets:
    - OPENAI_API_KEY
    - { name: staging-token, env: API_TOKEN }
\`\`\`

\`set_secrets\` changes the secrets of a sandbox that exists. \`update\` changes the
value or the hosts, and running sandboxes follow. The value never comes back from
Daytona and is not in swamp's records.

${settingsTable(schema, "secret")}

## \`${EXTENSION_NAME}/volume\`

${methodTable(schema, "volume")}

A volume keeps files after the sandbox is deleted:

\`\`\`yaml
globalArguments:
  name: results
  type: bucket
\`\`\`

Mount it in the definition of a sandbox:

\`\`\`yaml
globalArguments:
  volumes:
    - { volume: results, mount_path: /data }
\`\`\`

- **\`type: bucket\`** works for every organization. Files are objects in a bucket:
  good for results, models and data sets, not for a database or a git checkout.
- **\`type: disk\`** is a file system. Daytona has to enable it for your
  organization, and uses it when you leave \`type\` out.
- A sandbox with a volume cannot be paused, forked or saved as a snapshot.
- **Avoid \`capture_image\` on a sandbox with a volume.** In two of our four tests
  Daytona never let go of the volume after that: neither it nor the sandbox's
  place in your limits came free, and only Daytona can fix that.
- \`delete\` deletes a bucket that Daytona made, files and all.

To use a bucket of your own, store its keys as two secrets and name those:

\`\`\`yaml
globalArguments:
  name: my-data
  type: bucket
  bucket:
    name: my-bucket
    region: eu-central-1
    credentials: { access_key_secret: S3_KEY, secret_key_secret: S3_SECRET }
\`\`\`

${settingsTable(schema, "volume")}

## \`${EXTENSION_NAME}/registry\`

${methodTable(schema, "registry")}

Daytona uses these logins when an image comes from a private registry:

\`\`\`yaml
globalArguments:
  host: ghcr.io
  username: my-user
  password: \${{ vault.get("daytona", "GHCR_TOKEN") }}
\`\`\`

There is one login for each host in a project. \`set\` replaces it.

${settingsTable(schema, "registry")}

## What keeps costing money

- **A running sandbox** is charged for CPU and memory, even when idle. \`pause\`
  and \`stop\` end that.
- **Paused and stopped sandboxes, snapshots, images and volumes** take up storage
  until you delete them. Daytona does not do so by itself.
- **Building an image** is charged for the time of the build.

## If something goes wrong

- **401**: the API key is wrong, revoked or expired.
- **403 "missing required project permission"**: make a key with that permission.
- **"is not persistent"**: see [Timeouts, pause and stop](#timeouts-pause-and-stop).
- **A sandbox did not start**: the error has the reason, and \`create\` deletes the
  sandbox again. \`queue_timed_out\` means there was no free capacity within
  \`create_timeout_seconds\`.
- **"still referenced", "still reference" or "is attached"**: a sandbox uses the
  secret, image or volume. Delete the sandbox first. Daytona can need a moment to
  let go of what it used, so \`delete\` waits a little and tries again.
- **"feature 'disk_volumes' is not enabled"**: set \`type: bucket\`.
- **A secret arrives as \`dtns_...\`** at the other side: the host is not in
  \`allowed_domains\`, or the request was not HTTPS.
- **A lost connection** while creating is repeated with a key by which Daytona
  recognises it, so there is never a second sandbox. A command is never started
  twice either: \`exec\` finds the one it started.

## License

AGPL-3.0-or-later. See LICENSE.txt.
`;
}
