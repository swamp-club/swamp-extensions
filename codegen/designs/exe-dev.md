# exe.dev Provider Design

## 1. Purpose

Clover's exe.dev provider generates swamp extension models for
[exe.dev](https://exe.dev), which runs persistent Linux VMs. The output is one
package, `model/exe-dev/` (`@swamp/exe-dev`), with seven models: `vm`, `share`,
`integration`, `ssh-key`, `api-key`, `domain` and `backup`.

**How to run**:

```sh
deno task fetch-schema:exe-dev   # read the schema out of exe.dev's SDK
deno task generate:exe-dev       # generate models from it
```

---

## 2. The API

There is one endpoint, `POST https://exe.dev/exec`. The body is a command line,
as typed after `ssh exe.dev`; the answer is JSON. There are no resource paths,
no verbs and no request schema, so the path-grouping other providers use has
nothing to work on.

| Property      | Value                                                                     |
| ------------- | ------------------------------------------------------------------------- |
| Auth          | Bearer token, limited by command name, VM tag, client IP range and expiry |
| Request limit | 64KB, no stdin                                                            |
| Time limits   | 30 seconds; `new` 9 minutes, `cp` 5.5 minutes, `ssh` none                 |
| Errors        | `{error, code?, trace_id}`; 422 when a command fails                      |

---

## 3. Schema Source

exe.dev publishes no OpenAPI spec. The schema is read from the source of their
official TypeScript SDK
([boldsoftware/exe-sdk-js](https://github.com/boldsoftware/exe-sdk-js)), whose
`commands.gen.ts` and `types.ts` are generated from the server's own command
tree. `schemaParser.ts` parses both with the TypeScript compiler, not with
regular expressions, and writes `codegen/schemas/exe-dev.json`:

- **commands**: each `transport.call("<path>", ...)` gives a command, its flags
  and their kinds; the method's options interface gives help text and allowed
  values.
- **types**: each response type in `CommandResults`, with references resolved,
  unions merged and literals widened, so a status exe.dev adds later does not
  make stored state fail to validate.

Only the structure and help text are used; no SDK code is copied or shipped.

The newest commit is always used, since finding changes is the point. Both files
come from the same commit, and the release notes name it.

The source has two limits:

- **It lags.** exe.dev syncs the SDK by hand, so a new command appears here only
  after they do that.
- **It types 27 commands' responses**, nearly all about VMs and sharing. The
  rest are `unknown`.

Sources considered and not used: the API explorer's `command-tree.js` (older
than the SDK, and it has no response types), and `<command> --help` over the API
(current, but it needs a token; see section 9).

---

## 4. Generated and Hand-Written Parts

What a method has to do cannot be derived from a command list: that `create`
must look for a VM after a lost response, or that `update` spans four commands.
So the work is split:

| Part                                                     | Where                         |
| -------------------------------------------------------- | ----------------------------- |
| Arguments of `create`, `copy` and `stat`; stored state   | Generated from the schema     |
| Which methods exist                                      | `extensionModelGenerator.ts`  |
| Behaviour, quoting, HTTP                                 | `runtime/`, copied to `_lib/` |
| Which commands and flags are used, skipped or not wanted | `resources.ts`                |

A new flag on `new`, `cp`, `stat`, `integrations add`, `integrations edit`,
`ssh-key add` or `ssh-key generate-api-key` becomes an argument with no change
here.

### Coverage gate

As for Tailscale, drift is a generation error (exit `2`: the output is kept, the
nightly run fails). It is reported when:

- a command is neither used by a model nor in `SKIPPED_COMMANDS`;
- a command with hand-written flags gains one that is neither used nor ignored;
- a command, flag or response field the runtime relies on is gone;
- the SDK gains a command listed in `DOCUMENTED_COMMANDS`. Those are used by a
  model but come from exe.dev's help and docs, as the SDK lacks them, so until
  then nothing checks their flags.

---

## 5. The `vm` Model

A VM's name is its identity, so it is also the instance name of its state. A
definition's global arguments describe one VM, and methods that take `name` can
act on any VM the token sees.

- **`create` and `copy`** refuse a name that is taken. Because the name was free
  just before, a VM found under it after a lost response is the one just made:
  the runtime looks for it, for as long as the server may take, rather than
  repeating the request. If none appears, the error says the outcome is unknown.
- **`update`** reads the live VM and sends only differences: size, egress,
  comment, tags. Egress is tightened first and loosened last. A disk cannot
  shrink, which is checked before anything is changed. Sizes come from `ls -l`,
  whose size fields are not in the published types; when they are missing, the
  size is sent regardless.
- **`rename`** is its own method, since the name is the key.
- **`delete`** marks the VM's state as deleted with the `lifecycle` option of
  `writeResource`, as does a `sync` that finds the VM gone. Records of what the
  VM did (`exec`, `file`, `stat`, `resize`, `shelley`) stay active, as they are
  still read once a throwaway VM is gone.
- **`delete` is of kind `action`.** Swamp before 20261227.224248.0 ignores the
  option, and after a method of kind `delete` would mark every record of the
  definition, including other VMs stored by `list` or `copy` (swamp-club#6454).
- **`get` can be refused.** Once every record of a definition is marked, swamp
  refuses `get` and `update` until something is stored again. `sync` and `list`
  still run, so errors that tell the user to track something name those.
- **`exec`** asks for the line-per-chunk response format, the only one that
  separates stderr and carries the exit code where `fetch` can read it. It
  retries only `vm_unreachable`, which the server reports before the command
  starts. A lost connection does not stop the command on the VM.

- **`upload` and `download`** are built on `ssh`, as exe.dev has no command for
  copying files. An upload sends base64 chunks that fit the 64KB limit to a
  temporary file, checks its SHA-256, then moves it into place; a chunk is never
  sent twice. Expect about 1MB in 25 seconds up; downloads are one stream.
- **State drops `share_links`** at any depth. The types do not mention the
  field, but `ls -l` returns the links' tokens in it.
- **`copy`** has arguments named like global ones (`cpu`, `disk`, `egress`).
  Swamp fills those not given from the definition, so a copy follows the
  definition's sizes, not those of the live source.

Records other than state are named `<vm>.<record>` (`web.exec`). A VM name
cannot hold a dot, so they never meet another VM's state.

## 6. The `share` Model

Sharing always exists for a VM, so `create` and `update` both apply the global
arguments that are set, tightening access before loosening it. `users` is the
exact list. `delete` makes the VM private and removes every user, link and team
share.

A share link's token admits whoever holds it. Swamp does not vault values inside
lists (swamp-club#3038), so stored state lists links without tokens, and
`add_link` writes the new one to a separate record with sensitive fields.
`remove_links` calls its argument `linkToken`, because swamp would fill one
called `token` with the API token.

## 6a. The `integration` Model

The SDK types no integration response, so the state schema names the fields seen
on the real service and lets the rest through.

- **Flags.** Common flags are generated from `integrations add`. The SDK leaves
  out those of single types (`--bucket`, `--openai-key`), so they are given by
  name in `options` and `secretOptions`. Every value of `secretOptions` is
  marked sensitive, so swamp refuses a literal one. Flags that have their own
  argument or method are refused there. `edit` accepting a flag that `add` lacks
  is a generation error, unless it is ignored in `resources.ts`.
- **`update`** sends every setting each time, as stored secrets come back masked
  and cannot be compared. `attachments` is exact: detach first, attach last. A
  time-limited attachment that the model lists is attached again, which makes it
  permanent.
- **Empty answers.** `attach`, `detach`, `edit`, `rename` and `remove` answer
  200 with an empty body, though `edit` answers with JSON for type `llm`.
- **`list`** leaves out team integrations, as the other methods act on personal
  ones and the two can share a name.
- **`delete`** and `sync` mark the record as for `vm`.

## 6b. The `ssh-key` and `api-key` Models

exe.dev keeps both in one list; `api_key_source` tells them apart. They are two
models because they have different inputs, and only API keys have a secret.

- **Names are not unique.** `ssh-key add` accepts a name another key has, and
  `ssh-key remove <name>` then refuses. `create` checks that the name is free,
  `delete` removes by fingerprint, and two keys of one kind and name are an
  error rather than a guess.
- **`create` of an SSH key** replaces the comment in the public key with the
  name, since exe.dev takes the name from there.
- **An API key's token** is shown once. It is stored in a record with a
  sensitive field before anything else is read. If the response is lost, the
  error says to delete the key and create it again.
- **Limits.** A key added with an API key gets that key's commands and expiry.
  Only the response to `add` shows them.
- **`delete`** refuses the key the model signs in with (`current`).
- **A key that is gone** has its state marked, the record `list` made for it as
  a second key of the same name, and the record of its token. The token's record
  is left alone while any key has its fingerprint, or if it has none: after a
  rename the token still works, but its record keeps the old name. Deleting the
  key under its new name therefore leaves that record active.

## 6c. The `domain` Model

- **DNS comes first.** `domain add` answers 200 with an `error` and registers
  nothing when DNS is missing. It accepts a CNAME to the VM; an A record that
  gives the VM's address is refused. `create` then stores the records exe.dev
  asks for (`expected`, and `delegation_name` with `delegation_target` for a
  wildcard certificate) as `<domain>.dns`, and fails. A workflow can create them
  with a DNS model and run `create` again.
- **Names.** A domain is its own record name, with a leading `*.` written as
  `_wildcard.`. Domains are compared in lower case without a final dot.
- **No `update`.** Moving a domain to another VM is `delete` and `create`.
- **`delete`** and `sync` mark the state, and the `dns` record, as deleted.

## 6d. The `backup` Model

- **Jobs.** Backups, restores and vacuums run on after the command that starts
  them. `backup status` answers for all three, so one function follows them, and
  `get` takes a name of any kind: a backup, a restored VM, or a vacuum's ID.
  Methods wait by default and fail when the job does. Waiting only looks, so
  stopping early or losing a look leaves the job alone.
- **Names** come from exe.dev (`<vm>-<date>-<time>`, then `-2` within the same
  minute). A backup whose response was lost is the one of that VM that was not
  listed before; a restore, the one whose `restore_id` was not there before.
- **State** keeps exe.dev's `state` (how the job went) beside `status` (whether
  the backup still exists). A backup that fails to start also gets a record on
  exe.dev, which `list` stores.
- **No `delete`**, as exe.dev has none: `vacuum` removes by age, for the whole
  location. It, `sync` and `list` mark stored backups that `backup list --all`
  still has and `backup list` does not.
- **Credentials** for the bucket stay in the integration.
- **Restored VMs** are not stored as VMs; the `vm` model tracks them.

---

## 7. Command Lines and Secrets

- Every value is quoted with single quotes for the server's shell-style parser.
  Values starting with `-` are put after `--`. The command given to `exec` is
  one quoted word, so the VM's shell sees it exactly as written.
- With no stdin, secrets travel in the command line. Errors name the command but
  never its arguments, and server text is redacted: the token, `registryAuth`,
  `env`, `setupScript`, `prompt`, link tokens, `bearer`, `headers`,
  `secretOptions` and the user name, password and query of `target`, raw and
  quoted. The login and query of any web address in the text go too.
- Only `registryAuth`, `bearer`, `secretOptions` and `token` are marked
  sensitive. Swamp refuses literal values for sensitive arguments, and most
  environment variables and setup scripts hold none.
- VM names are checked, because `ls` treats its argument as a pattern.

## 8. Retries

Only 429 is retried, since the server refuses those before running anything. A
5xx or a lost connection means the outcome is unknown: commands that create,
rename or remove something look for their effect, and other commands fail.

---

## 9. Not Covered

`SKIPPED_COMMANDS` holds the reason for each command. In short:

| Commands                        | Why                                                         |
| ------------------------------- | ----------------------------------------------------------- |
| `integrations setup`, `catalog` | Interactive sign-in, and browsing                           |
| `pool`, `team`                  | Planned; also need a team plan to test                      |
| `billing`, `invite`, `browser`  | Account and personal features                               |
| `git`, `look`, `enroll`         | Documented, but not in the SDK, so the gate cannot see them |

Checking flags against `--help` on the live server would remove the lag in
section 3. It needs a CI token, and it is not known whether a token may read the
help of commands it cannot run.

---

## 10. Testing

No test talks to exe.dev. `fakeServer.ts` is a stateful stand-in that parses
command lines with a shell-style lexer, so a quoting mistake shows up as a wrong
or refused command. Run it by itself to drive the generated package with the
swamp CLI:

```sh
deno run --allow-net exe-dev/fakeServer.ts 8787
```

`vm` and `share` were also run by hand against the real service on 2026-12-27.
That confirmed that `ls` of a missing VM returns an empty list, the size fields
in `ls -l`, and that sizes are powers of 1024. It also showed two things the
published types and docs do not say, which the fake now copies: `ls -l` returns
share link tokens, and comments may not hold `< > & " '` or a backtick.

`integration`, `ssh-key` and `api-key` were run the same way that day. Observed
there, and copied by the fake: a missing integration is a 422 whose message says
`integration "x" not found`; `edit --header` replaces every header; `show` masks
keys, headers and passwords, but leaves a user name from `target` readable in
five other fields, and a query in `target` itself, so the model masks both
before storing the record; attaching with `--for` puts a limit on a permanent
attachment; and `ssh-key rename` and `ssh-key remove` accept a fingerprint.

`domain` and `backup` were run on 2026-12-28, against a CNAME of our own and an
S3 server on a throwaway VM. A registered domain served the VM over HTTPS, a
file written before a backup was in the restored VM, and `vacuum --dry-run` ran
to its end. Not seen on the real service, so the fake's answers are a guess: a
registered wildcard domain, a failed restore, and `backup list --all` after a
vacuum has deleted something, which takes a backup at least 7 days old.
