# E2B Provider Design

## 1. Purpose

The E2B provider generates `@swamp/e2b` in `model/e2b/`, with two models:
`sandbox` and `snapshot`.

```sh
deno task fetch-schema:e2b   # read the API documents from E2B's repository
deno task generate:e2b       # generate models from them
```

The settings and the stored fields come from the spec, so they follow it every
night. The methods are hand-written in `codegen/e2b/runtime/` and copied into
the package's `_lib/`: a command that outlives its connection cannot be derived
from a spec.

---

## 2. The API

There are two, with different keys.

|         | Management                  | Inside a sandbox (`envd`)                                                    |
| ------- | --------------------------- | ---------------------------------------------------------------------------- |
| Address | `https://api.e2b.app`       | `https://sandbox.e2b.app`, or `https://49983-<id>.<domain>` when self-hosted |
| Key     | `X-API-Key`                 | `X-Access-Token` of the sandbox, with its ID and port in headers             |
| Style   | REST, in `spec/openapi.yml` | `/files` is REST; processes use the Connect protocol, as JSON                |

The token is read with the sandbox when it is needed and is never stored.

## 3. Schema Source

`fetch-schema` reads the newest commit of
[e2b-dev/E2B](https://github.com/e2b-dev/E2B): the management API, the document
for `/files`, and the protocol of processes. `generator.ts` follows `$ref` and
`allOf`, and skips deprecated fields.

`checkCoverage` compares the spec with the tables in `generator.ts`:

- An operation in `OPERATIONS` that has gone or is deprecated is an error.
- An operation that is in none of `OPERATIONS`, `SKIPPED` and `SKIPPED_AREAS` is
  an error too, so new sandbox calls are noticed.
- So is losing `/files`, or the parts of the process protocol the runtime needs.

Errors do not stop generation. The command exits with 2, by which the nightly
run keeps the output and still fails. A change of behaviour that the documents
do not mention is not noticed.

Templates, volumes and stored secrets are not covered yet. E2B's calls for its
own operators and those marked `/unstable` are left out.

---

## 4. Decisions

### Names

E2B gives a sandbox an ID and nothing else. The model's `name` is kept in its
metadata, under `swamp-name`. A sandbox is looked up by the ID in swamp's own
record first, and by that metadata otherwise. The record tells two sandboxes
with one name apart, and it finds one that is too new to be listed.

### Defaults that differ from E2B's

E2B deletes a sandbox after 15 seconds unless told otherwise. Here it runs for 5
minutes and is then paused, and deleted after 7 days without use.

### Repeating requests

Create and snapshot send an `Idempotency-Key`, so a repeat gets the first
answer. Every other request asks for a state, not a change, and can be repeated.
Starting a command is the exception: it is never repeated.

### Commands

The command's output goes to files in a private folder in `/tmp`, and is read
when it ends. E2B sends output only to who is connected, so streaming would lose
what was written while a connection was down. It also means that a background
process does not hold the call open.

Each command has a tag. After a lost connection the runtime connects to the tag
again, and if E2B has forgotten the process, reads the exit code from a file.

At its time limit every process that has the command's marker in its environment
is killed, as root. E2B's own limit kills only the shell. It is set a little
later, in case nobody is left to do the rest.

A sandbox with a command that has less than 2 minutes left gets 5.

### Files

E2B's file API ignores permissions: a normal user can write to `/etc` with it,
and read `/etc/shadow`. So the content goes through a temporary file, and a
command, which is subject to permissions, does the last step. It also checks the
SHA-256.

### Forks

E2B has a call for it, which is not used. It copies the metadata, and so the
name, and the copy is deleted at its timeout. `fork` takes a snapshot and
creates a sandbox from it. **A snapshot does not hold the network rules**, so
they are read from the original and sent along. The snapshot's ID is in the
copy's metadata, under `swamp-fork-snapshot`, and `delete` removes both. It
first checks that the ID is a snapshot, because the same call deletes templates,
and that E2B too says the sandbox was made from it.

### Secrets

E2B returns the headers it injects and the tokens of the sandbox in plain text.
Neither is stored. Only header values and the proxy's password are marked
sensitive, because swamp refuses literal text anywhere in a marked value.

---

## 5. What E2B Really Does

Seen on the live API, and copied by the stand-in server in `fakeServer.ts`:

- An exit code of 0 is left out of the answer.
- A command that runs as root starts in the normal user's home directory too, so
  relative paths mean the same with and without `sudo`.
- For a paused sandbox, timeout, network and snapshot answer with the same 404
  as for one that does not exist, and calls into it with 502.
- After a pause without memory, a sandbox no longer has its `envVars`. `exec`
  sends them with every command.
- A timeout past what the plan allows is cut short without an error.
- An unknown key in a network update is ignored, and the rules are cleared. The
  settings are strict for that reason.
- Repeating a `state` in a query is refused; `running,paused` works.
- Deleting a snapshot is refused while a sandbox made from it exists.

## 6. Tests

`integration_test.ts` runs the generated models against `fakeServer.ts`, which
runs commands for real. `generator_test.ts` covers generation, the coverage
check and the examples in the README. Neither needs E2B.
