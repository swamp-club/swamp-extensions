# Daytona Provider Design

## 1. Purpose

The Daytona provider generates `@swamp/daytona` in `model/daytona/`, with two
models: `sandbox` and `snapshot`. Images, volumes and secrets are not covered
yet.

```sh
deno task fetch-schema:daytona   # read the API documents from Daytona's repository
deno task generate:daytona       # generate models from them
```

The settings and the stored fields come from the spec, so they follow it every
night. The methods are hand-written in `codegen/daytona/runtime/` and copied
into the package's `_lib/`, as for [E2B](e2b.md).

## 2. The API

Daytona has two platforms. This is for v2, which began in November 2026. The
older one at `app.daytona.io` has another API and other sandboxes.

|         | Management                  | Inside a sandbox ("toolbox")                    |
| ------- | --------------------------- | ----------------------------------------------- |
| Address | `https://api.daytona.com`   | `toolbox_proxy_url` of the sandbox, `/`, its ID |
| Key     | API key                     | A token for one sandbox                         |
| Spec    | `contract/api-openapi.json` | `contract/toolbox-openapi.json`                 |

The API key would open the toolbox too. The runtime gets a token for each method
instead, limited to the toolbox of one sandbox and to an hour, and a new one
before it ends. It is never stored.

## 3. Schema Source

`fetch-schema` reads the newest commit of
[daytona/clients](https://github.com/daytona/clients). The API publishes its own
document at `/openapi.json`, which can be a little ahead, but a commit can be
named in the release notes and read again.

`checkCoverage` compares both documents with `COVERAGE` in `generator.ts`:

- An operation in `used` that has gone or is deprecated is an error.
- An operation that is in none of `used`, `skipped` and `areas` is an error too.

Errors do not stop generation. The command exits with 2, by which the nightly
run keeps the output and still fails. A change of behaviour that the documents
do not mention is not noticed.

The documents are OpenAPI 3.1, which writes null as one type of a list or one
choice of `oneOf`. `resolve` drops it: a setting that is not wanted is left out,
and every stored field may be null anyway.

## 4. Decisions

### Names

Daytona gives sandboxes names but lets several have the same one. `create`
refuses a name that is taken. Otherwise a sandbox is looked up by the ID in
swamp's own record, and then by its name through a search. The order matters: a
search does not find a sandbox in the first second or so.

### Persistent by default

Without settings, Daytona deletes a sandbox after 5 minutes with everything in
it. Here `persistent` is on, by which the timeout pauses it instead. The timeout
itself is left to Daytona, because a project can have a default of its own.

`create_timeout_seconds` is 300 instead of a day, so a method does not wait that
long for free capacity.

### Retries

Creating and forking send a key by which Daytona recognises a repeat. Taking a
snapshot has none, so it is not repeated; after a lost answer the runtime looks
for the name, which it had seen to be free.

### Running a command

A command is a process with a tag that only this call uses. Starting it is not
repeated. After a lost answer the runtime looks for the tag: the command is
either followed from there or never started. Its record holds the command and
its output, and is deleted at the end.

The answer to `/wait` says `timed_out` both when the wait is over and when the
command was killed, so the state is read from the process itself.

Daytona's timeout runs on during a command. `keepAlive` sends the timeout that
the sandbox already has, which starts its countdown again and changes nothing
else.

### Forks and snapshots

Both keep files, programs, variables and network rules, and lose labels. `fork`
sets the labels again.

## 5. What the API does that its spec does not say

- Without the ID in the path, the toolbox answers 401.
- `timeout_at` is out of date for a few seconds after a resume.
- A deleted sandbox can still be read, with the status `deleted`, and deleting
  it again is accepted.
- `wait_exact` returns when the time is up as well, with the sandbox as it is.
- The status can go back for a moment: a fork that was `running` reads as
  `assigned` right after.
- A paused sandbox cannot be saved as a snapshot, only a running one.
- Uploading with `atomic` keeps the owner and mode of a file that exists, writes
  through a link, and creates missing directories.
- Resizing exists for macOS only.
- Of a command's output, the last 8 MiB are kept.
