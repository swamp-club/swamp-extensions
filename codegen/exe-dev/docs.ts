// README and manifest text for the exe.dev package. Method tables, the argument
// table and the token's command list come from the same data as the models;
// docs_test.ts checks the hand-written examples against them.

import {
  describeFlag,
  EXTENSION_NAME,
  generatedFlags,
  modelMethods,
  type ModelName,
} from "./extensionModelGenerator.ts";
import { MODELS } from "./resources.ts";
import type { ExeDevSchema } from "./types.ts";

export const LABELS = [
  "exe-dev",
  "vm",
  "virtual-machine",
  "sandbox",
  "cloud",
  "compute",
  "linux",
  "dev-environment",
  "ai-agents",
  "remote-exec",
  "file-transfer",
  "sharing",
  "integrations",
  "ssh-key",
  "api-key",
  "custom-domain",
  "backup",
  "s3",
];

/** The `--cmds` value that lets a token run every method of the models. */
export function tokenCommands(...models: ModelName[]): string {
  const paths = models.flatMap((model) => Object.keys(MODELS[model]));
  return [...new Set(paths)].join(",");
}

/** Run against exe.dev with the job, the upload and the create failing. */
export const SANDBOX_WORKFLOW = `name: sandbox-job
description: Run a script on a throwaway VM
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
    # Runs when the work fails too, but only if this run created the VM.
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

function methodTable(schema: ExeDevSchema, model: ModelName): string {
  return [
    "| Method | What it does |",
    "| --- | --- |",
    ...modelMethods(schema, model).map(({ name, description }) =>
      `| \`${name}\` | ${cell(description)} |`
    ),
  ].join("\n");
}

function createArguments(schema: ExeDevSchema): string {
  return [
    "| Argument | What it sets |",
    "| --- | --- |",
    ...generatedFlags(schema, "vm", "new").map(({ arg, flag, spec }) =>
      `| \`${arg}\` | ${cell(describeFlag(flag, spec))} |`
    ),
  ].join("\n");
}

export const RELEASE_NOTES =
  `First release. Manage exe.dev VMs from swamp over the HTTPS API.
- \`vm\`: create, copy, resize, pause, restart, rename and delete VMs; run
  commands; upload and download files; read usage.
- \`share\`: web visibility and port, people, team, share links and inbound
  email.`;

/** Shown on the extension's page, above the README. */
export function generateDescription(schema: ExeDevSchema): string {
  return `Create and run [exe.dev](https://exe.dev) virtual machines from swamp: persistent
Linux VMs that start in seconds, each with its own HTTPS address. Use them as
sandboxes for jobs and AI agents, as development machines, or to host small
services.

Everything goes over exe.dev's HTTPS API with a bearer token. There is no
\`ssh\` binary, SSH key or CLI to install, so it works in CI and on remote
workers, and the token can be limited by command, VM tag, IP range and expiry.

## Highlights

- **A VM's whole life**: create, copy, resize, pause, resume, restart, rename
  and delete, with its size, tags and outbound network access kept as declared.
- **Run commands** with stdout, stderr and the exit code stored as data. A
  failing command fails the step, unless you accept its exit code.
- **Copy files** up to 100MB either way, checked by SHA-256 and swapped into
  place only when complete.
- **Control who gets in**: public or private web access, people by email, your
  team, share links and inbound email.
- **Give VMs services, not credentials**: exe.dev adds API keys and tokens to
  requests on their way out, so code on the VM can use a service without ever
  seeing its key.
- **Manage keys**: SSH keys, and API keys limited by command, VM and expiry,
  with new tokens stored straight in a vault.
- **Use your own domains**: put a domain on a VM, and get the exact DNS records
  to add as data when they are missing.
- **Back up and restore**: copy a VM's disk to an S3 bucket of yours, and create
  a new VM from any backup.
- **Safe to run again**: a lost connection never creates a second VM, deleting
  a missing VM succeeds, and updates send only what differs.
- **Careful with secrets**: tokens come from a vault or the environment, share
  link tokens stay out of plain state, and errors are redacted.

## Models

### \`${EXTENSION_NAME}/vm\`

${methodTable(schema, "vm")}

### \`${EXTENSION_NAME}/share\`

${methodTable(schema, "share")}

### \`${EXTENSION_NAME}/integration\`

${methodTable(schema, "integration")}

### \`${EXTENSION_NAME}/ssh-key\`

${methodTable(schema, "ssh-key")}

### \`${EXTENSION_NAME}/api-key\`

${methodTable(schema, "api-key")}

### \`${EXTENSION_NAME}/domain\`

${methodTable(schema, "domain")}

### \`${EXTENSION_NAME}/backup\`

${methodTable(schema, "backup")}

## Quick start

\`\`\`bash
swamp extension pull ${EXTENSION_NAME}
swamp model create ${EXTENSION_NAME}/vm sandbox \\
  --global-arg name=my-sandbox \\
  --global-arg 'token=\${{ vault.get(exe, EXE_TOKEN) }}'
swamp model method run sandbox create
swamp model method run sandbox exec --input command='uname -a'
\`\`\`

The README covers creating a token, a complete workflow that cleans up after
itself, and how each method behaves when something goes wrong.

Not covered yet: pools and teams.`;
}

export function generateReadme(schema: ExeDevSchema): string {
  return `# ${EXTENSION_NAME}

[swamp](https://github.com/swamp-club/swamp) models for
[exe.dev](https://exe.dev), which runs persistent Linux VMs, each with its own
HTTPS address.

- **\`vm\`** creates and manages VMs, runs commands on them, and copies files.
- **\`share\`** controls who can reach a VM.
- **\`integration\`** lets VMs use a service without holding its credentials.
- **\`ssh-key\`** and **\`api-key\`** manage the keys of your account.
- **\`domain\`** serves a VM at a domain of yours.
- **\`backup\`** copies a VM's disk to an S3 bucket, and restores it.

Everything goes over exe.dev's HTTPS API. You need a token, but no \`ssh\`
binary or SSH key where swamp runs.

- [Quick start](#quick-start)
- [The token](#the-token)
- [The vm model](#the-vm-model)
- [The share model](#the-share-model)
- [The integration model](#the-integration-model)
- [The key models](#the-key-models)
- [The domain model](#the-domain-model)
- [The backup model](#the-backup-model)
- [A workflow that cleans up](#a-workflow-that-cleans-up)
- [Good to know](#good-to-know)
- [Troubleshooting](#troubleshooting)

## Quick start

Create a token with your exe.dev account. This one can run every
method of \`vm\` and \`share\`, and lasts 30 days:

\`\`\`bash
ssh exe.dev 'ssh-key generate-api-key --label=swamp --exp=30d --cmds="${
    tokenCommands("vm", "share")
  }"'
\`\`\`

Install the extension and store the token. \`vault put\` asks for the value, so
it stays out of your shell history:

\`\`\`bash
swamp extension pull ${EXTENSION_NAME}
swamp vault create local_encryption exe
swamp vault put exe EXE_TOKEN
\`\`\`

Describe a VM, create it and use it:

\`\`\`bash
swamp model create ${EXTENSION_NAME}/vm sandbox \\
  --global-arg name=my-sandbox \\
  --global-arg cpu=2 \\
  --global-arg memory=4GB \\
  --global-arg 'token=\${{ vault.get(exe, EXE_TOKEN) }}'

swamp model method run sandbox create
swamp model method run sandbox exec --input command='uname -a'
swamp model method run sandbox delete
\`\`\`

## The token

Set it in either place. The argument wins when both are set.

1. The \`token\` argument, from a vault as above.
2. The \`EXE_TOKEN\` environment variable, which suits CI.

Give a token only what it needs:

- **\`--cmds\`** lists the commands it may run. A refused command says which one
  is missing. To only run commands on existing VMs, \`--cmds="ls,ssh"\` is
  enough. The sections on the other models list what those need.
- **\`--tag=TAG\`** limits it to VMs with that tag. VMs it creates get the tag.
- **\`--exp\`** and **\`--ips\`** limit how long, and from where, it works.

## The vm model

${methodTable(schema, "vm")}

\`get\`, \`copy\`, \`rename\`, \`delete\` and the other methods that take \`name\`
work on any VM the token can see. Without it, they use the VM the model
describes:

\`\`\`bash
swamp model method run sandbox list --input pattern='web-*'
swamp model method run sandbox stat --input name=another-vm --input range=7d
\`\`\`

### Describing a VM

${createArguments(schema)}

\`update\` applies \`cpu\`, \`memory\`, \`disk\`, \`egress\`, \`comment\` and \`tags\`.
The others only matter to \`create\`. An argument you leave out is left alone.

### Running commands

\`\`\`bash
swamp model method run sandbox exec --input command='systemctl is-active nginx'
swamp model method run sandbox exec --input command='./build.sh' --input timeoutSeconds=1800
\`\`\`

The result is stored as \`<vm>.exec\`, with \`stdout\`, \`stderr\` and
\`exitCode\`. A non-zero exit fails the method, after the output is stored; set
\`okExitCodes\` to accept others. Output is stored as it is, so do not print
secrets.

\`\`\`bash
swamp model method run sandbox exec --input command='grep -q ready app.log' --input 'okExitCodes:json=[0, 1]'
swamp model method run sandbox exec --input command='./probe.sh' --input okExitCodes=any
\`\`\`

### Copying files

\`\`\`bash
swamp model method run sandbox upload \\
  --input source=./app.tar.gz --input destination=/tmp/app.tar.gz
swamp model method run sandbox upload \\
  --input source=./run.sh --input destination=run.sh --input mode=755
swamp model method run sandbox download \\
  --input source=/var/log/syslog --input destination=./syslog
\`\`\`

Remote paths are relative to the home directory unless absolute; \`~\` is not
expanded. Files can be up to 100MB. Uploads go in many small requests and take
about 25 seconds per MB, so for large files download them from the VM with
\`exec\` and \`curl\`, or use \`scp\` with an SSH key.

## The share model

${methodTable(schema, "share")}

Every VM has an address, \`https://<vm>.exe.xyz\`, that only you can open at
first. This opens port 3000 of a VM to everyone, and gives one person a root
shell:

\`\`\`yaml
globalArguments:
  vm: my-sandbox
  port: 3000
  visibility: public
  users:
    - email: sam@example.com
      level: root
  token: \${{ vault.get(exe, EXE_TOKEN) }}
\`\`\`

\`\`\`bash
swamp model create ${EXTENSION_NAME}/share access
swamp model edit access     # set the arguments above
swamp model method run access create
\`\`\`

- **\`users\` is the complete list.** Anyone not on it loses access. Leave the
  argument out to leave people alone.
- **exe.dev emails people** when you add them.
- **A share link lets in whoever holds it.** \`add_link\` stores the link in the
  \`<vm>.link\` record, with its token in your vault. Revoke one with
  \`remove_links\` and \`linkToken\`, or every link with \`all\`.
- **\`delete\` takes back everything**: the VM becomes private, with no users,
  links or team access. The VM itself is not touched.

## The integration model

${methodTable(schema, "integration")}

An integration puts a service behind \`https://<name>.int.exe.xyz\`, which only
the VMs it is attached to can reach. exe.dev adds the credentials to each
request on its way out, so nothing on the VM can read them.

This lets every VM tagged \`agent\` call an API:

\`\`\`yaml
globalArguments:
  name: orders
  type: http-proxy
  target: https://api.example.com
  bearer: \${{ vault.get(exe, ORDERS_API_KEY) }}
  attachments:
    - tag:agent
  token: \${{ vault.get(exe, EXE_TOKEN) }}
\`\`\`

\`\`\`bash
swamp model create ${EXTENSION_NAME}/integration orders
swamp model edit orders     # set the arguments above
swamp model method run orders create
swamp model method run orders attach --input to=vm:my-sandbox --input duration=2h
\`\`\`

- **\`attachments\` is the complete list** for \`update\`, which detaches anything
  else. Leave the argument out to manage them with \`attach\` and \`detach\`.
- **\`attach\` with a \`duration\` or \`until\` sets the limit** even if the
  integration was attached for good.
- **Each type has its own flags**, listed in
  [exe.dev's documentation](https://exe.dev/docs/integrations). The common ones
  are arguments. Give the rest by name in \`options\`, such as \`bucket\` for
  \`s3\`, and credentials such as \`openai-key\` in \`secretOptions\`,
  where swamp accepts only vault expressions.
- **Always take credentials from a vault**, with \`vault.get(...)\`. exe.dev
  masks them when \`get\` reads the integration back, and the record leaves out
  any user name, password or query in \`target\`. Prefer \`bearer\` or
  \`headers\` to a credential in \`target\`: the definition keeps that address
  as you wrote it.
- **\`github\` needs your GitHub account connected first**, once, with
  \`ssh exe.dev integrations setup github\`.
- **The token needs these commands**, besides any others it has:
  \`${tokenCommands("integration")}\`
- Team integrations are not covered.

## The key models

${methodTable(schema, "api-key")}

An API key is a token for exe.dev's HTTPS API. exe.dev shows it only once, so
\`create\` stores it in the \`<name>.key\` record, with the token in your vault:

\`\`\`bash
swamp model create ${EXTENSION_NAME}/api-key ci-key \\
  --global-arg name=ci \\
  --global-arg cmds=ls,ssh \\
  --global-arg exp=30d \\
  --global-arg 'token=\${{ vault.get(exe, EXE_TOKEN) }}'
swamp model method run ci-key create
\`\`\`

\`ssh-key\` does the same for public keys that sign in with \`ssh\`:

${methodTable(schema, "ssh-key")}

\`\`\`bash
swamp model create ${EXTENSION_NAME}/ssh-key laptop \\
  --global-arg name=laptop \\
  --global-arg publicKey="$(cat ~/.ssh/id_ed25519.pub)" \\
  --global-arg 'token=\${{ vault.get(exe, EXE_TOKEN) }}'
swamp model method run laptop create
\`\`\`

- **A key cannot be changed**, apart from its name. To change what it may do,
  delete it and create it again.
- **An SSH key you add with an API key gets that API key's limits**: the same
  commands and the same expiry. \`permissions\` in the record shows them, but
  only until the next \`get\` or \`sync\`, as exe.dev does not list them.
- **\`delete\` refuses the key the model signs in with.**
- **The token needs these commands**, besides any others it has. Whoever holds it
  can add keys to your account, so keep it apart from the token for your VMs:
  \`${tokenCommands("ssh-key", "api-key")}\`

## The domain model

${methodTable(schema, "domain")}

This serves a VM at \`app.example.com\`, over HTTPS with a certificate from
exe.dev:

\`\`\`bash
swamp model create ${EXTENSION_NAME}/domain app-domain \\
  --global-arg vm=my-sandbox \\
  --global-arg domain=app.example.com \\
  --global-arg 'token=\${{ vault.get(exe, EXE_TOKEN) }}'
swamp model method run app-domain create
\`\`\`

- **DNS comes first.** exe.dev only accepts a domain whose DNS points at the VM:
  here, a CNAME from \`app.example.com\` to \`my-sandbox.exe.xyz\`. Until then
  \`create\` fails, names the record to add, and stores it as
  \`<domain>.dns\` with \`type\`, \`name\` and \`value\`, so another model can
  create it. Then run \`create\` again.
- **For a bare domain** such as \`example.com\`, which cannot have a CNAME, use
  your DNS provider's ALIAS, ANAME or flattened CNAME. exe.dev's
  [guide](https://exe.dev/docs/cnames) covers the common providers.
- **Remove the DNS record when you delete the VM.** After 24 hours anyone can
  take the VM's name, and your record would point at their VM.
- **On Cloudflare, turn the proxy off** for the record (DNS only).
- **\`domain: "*.app.example.com"\`** serves every name one level below it. Its
  record is named \`_wildcard.app.example.com\`.
- **\`wildcard: true\`** shares one certificate between many names under the
  same domain. It needs a team plan and one more DNS record, which \`create\`
  names too.
- **The token needs these commands**, besides any others it has:
  \`${tokenCommands("domain")}\`

## The backup model

${methodTable(schema, "backup")}

A backup is a copy of a VM's whole disk in an S3 bucket of yours. Only parts the
bucket does not have yet are uploaded. exe.dev reaches the bucket through an
integration, so set that up once with the \`integration\` model:

\`\`\`yaml
globalArguments:
  name: backups
  type: s3
  options:
    endpoint: https://t3.storage.dev
    bucket: acme-exe-backups
  secretOptions:
    access-key-id: \${{ vault.get(exe, S3_ACCESS_KEY_ID) }}
    secret-access-key: \${{ vault.get(exe, S3_SECRET_ACCESS_KEY) }}
  token: \${{ vault.get(exe, EXE_TOKEN) }}
\`\`\`

Leave out \`attachments\`: VMs do not need it, and these keys can delete your
backups. For AWS without stored keys, use an integration of type \`wif\`, as in
[exe.dev's guide](https://exe.dev/docs/vm-backups).

\`\`\`bash
swamp model create ${EXTENSION_NAME}/backup web-backup \\
  --global-arg vm=web \\
  --global-arg bucket=acme-exe-backups \\
  --global-arg integration=backups \\
  --global-arg 'token=\${{ vault.get(exe, EXE_TOKEN) }}'
swamp model method run web-backup create
swamp model method run web-backup restore --input newName=web-restored
swamp model method run web-backup vacuum --input keepDays=30 --input dryRun=true
\`\`\`

- **Methods wait for the job to end**, up to an hour. Set \`waitSeconds\` to
  change that, or to 0 to return at once. The job runs on exe.dev, so it goes on
  even if swamp stops waiting; \`get\` with the job's \`name\` follows it again.
- **exe.dev names each backup** after the VM and the time, such as
  \`web-20261228-1039\`. That is also the name of its record. \`status\` says
  whether the backup exists, and \`state\` how it went.
- **\`restore\` always makes a new VM.** Without \`name\` it uses the newest
  complete backup. The new VM's record belongs to the \`vm\` model: run
  \`list\` there to track it.
- **\`vacuum\` works on the whole location**, not only this VM. It deletes
  backups older than \`keepDays\` (at least 7) but keeps each VM's newest. Try
  \`dryRun\` first. Backups and restores there fail while it runs. If the
  connection drops as it starts, it may be running all the same; run it again.
- **Do not expire old objects in the bucket.** New backups reuse old parts.
- **exe.dev calls backups a development preview**, so they may change.
- **The token needs these commands**, besides any others it has:
  \`${tokenCommands("backup")}\`

## A workflow that cleans up

This runs a script on a throwaway VM, and deletes the VM even when the script
fails. Scaffold it with \`swamp workflow create sandbox-job\`, keep the \`id\`
that gives you, and replace the rest:

\`\`\`yaml
${SANDBOX_WORKFLOW}
\`\`\`

\`\`\`bash
swamp workflow run sandbox-job
\`\`\`

\`clean-up\` depends on \`create\` succeeding on purpose. If the name was already
taken, the VM belongs to something else and must not be deleted.

## Good to know

- **\`delete\` on \`vm\` deletes the disk too.** exe.dev holds the name for you
  for 24 hours, then anyone can take it.
- **\`create\` and \`copy\` never run twice.** If the connection drops, they
  look for the VM instead of asking for another one. If they cannot find it, the
  error says so; run \`list\` before trying again.
- **A bigger VM may need a restart.** \`update\` warns when it does, or restarts
  it with \`--input restart=true\`. Disks can only grow.
- **\`tags\` is the complete list** for \`update\`, like \`users\` for sharing.
- **\`copy\` follows your model.** Sizes and network access set on the model
  apply to the copy too.
- **There is no power off.** \`pause\` saves memory to disk and frees the CPU and
  RAM; \`resume\` picks up where it left off.
- **\`egress: integrations\`** stops a VM reaching the internet, except through
  the exe.dev integrations attached to it. It suits untrusted code.
- **Deleted items keep their record**, with \`status: deleted\` and their last
  known details. Since swamp 20261227.224248.0, \`delete\` also marks the record
  as deleted in swamp, so \`lifecycle == "active"\` finds what is left. On older
  versions, filter on \`status\`.
- **What a VM did stays readable.** Output of \`exec\`, copied files and usage
  samples are not marked as deleted with the VM.
- **If \`get\` says the resource was deleted**, run \`sync\` or \`list\` instead.
  Swamp refuses \`get\` once everything a model stored has been deleted, even if
  the item exists again.
- **Put secrets for \`env\` and \`setupScript\` in a vault** and refer to them
  with \`vault.get(...)\`. They are not stored in the VM's record.

## Troubleshooting

| Message | What to do |
| --- | --- |
| \`No exe.dev API token\` | Set the \`token\` argument or \`EXE_TOKEN\`. |
| \`command not allowed by token permissions\` | Create a token whose \`--cmds\` includes the command named in the error. |
| \`VM "..." already exists\` | Run \`sync\` or \`list\` to track that VM, or pick another name. |
| \`comment must not contain HTML metacharacters\` | exe.dev refuses quotes, \`&\`, \`<\` and \`>\` in comments. |
| \`name "..." is already in use\` | Another integration, perhaps a team one, has that name. |
| \`flag provided but not defined\` | That integration type has no such option. Check its page in exe.dev's documentation. |
| \`DNS for ... does not point to ...\` | Add the record the error names. DNS changes can take a while to spread. |
| \`integration ... is for bucket ... only\` | \`bucket\` must be the one the integration was made with. |
| \`a backup of "..." is already running\` | Follow it with the \`backup\` model's \`get\` and \`waitSeconds\`. |
| \`The command on "..." exited N\` | The command ran and failed. Read the \`<vm>.exec\` record. |

## More

- \`swamp model type describe ${EXTENSION_NAME}/vm\` lists every argument.
- [exe.dev's documentation](https://exe.dev/docs)
- These models are generated from exe.dev's published SDK. Their source is in
  [swamp-extensions](https://github.com/swamp-club/swamp-extensions/tree/main/codegen/exe-dev).

## License

AGPLv3 — see [LICENSE.txt](./LICENSE.txt).
`;
}
