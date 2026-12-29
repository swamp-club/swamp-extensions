# @swamp/nats

Starts and wakes `swamp serve` workflows from the messages of a
[NATS JetStream](https://docs.nats.io/nats-concepts/jetstream) stream. A message
is acknowledged only once swamp has taken it, so none is lost when serve or NATS
stops.

## Requirements

- swamp `20261228.224039.0` or later, or `20261229.195003.0` or later to run the
  source on a remote worker
- A NATS server with JetStream, and a stream. The source does not create one.
  Several `subjects` in one entry need NATS 2.10 or later.

Core NATS subjects do not work by themselves: core NATS has no acknowledgement
and no redelivery. Capture the subject in a stream, and read that.

## Installation

```sh
swamp extension pull @swamp/nats
```

## Set it up

1. Create the workflow, for example with `swamp workflow create fulfil-order`,
   and give it a `trigger.signal`:

   ```yaml
   name: fulfil-order
   version: 1
   inputs:
     required: [order]
     properties:
       order: { type: string }
       total: { type: number }
   trigger:
     signal:
       key: order-event
       scope: order
       inputs:
         total: "${{ signal.payload.total }}"
   jobs:
     - name: main
       steps:
         - name: ship
           task:
             type: model_method
             modelType: command/shell
             modelName: "ship-${{ run.id }}"
             methodName: execute
             inputs:
               run: 'echo "shipping $ORDER for $TOTAL"'
               env:
                 ORDER: "${{ inputs.order }}"
                 TOTAL: "${{ string(inputs.total) }}"
   ```

2. Add the source to `.swamp/serve.yaml`:

   ```yaml
   version: 2
   event-sources:
     - name: eu-orders
       type: "@swamp/nats"
       config:
         servers: ["nats.example.com:4222"]
         stream: ORDERS
         durable: swamp-eu-orders
         subjects: ["orders.eu.>"]
         auth: { credentials: "@vault=ops:nats-creds" }
         tls: {}
       signal:
         workflow: fulfil-order
         key: order-event
         filter: >-
           ${{ has(event.body.id) && type(event.body.id) == string &&
           event.body.id.matches('^[A-Za-z0-9-]{1,64}$') &&
           has(event.body.total) && type(event.body.total) == double }}
         scope: "${{ event.body.id }}"
         payload:
           total: "${{ event.body.total }}"
   ```

3. Unless serve runs with `--auth-mode none`, let event sources signal the
   workflow:

   ```sh
   swamp access grant create --subject service:event-source --allow signal \
     --on workflow:fulfil-order --server wss://<your serve>
   ```

4. Run `swamp serve check-config`, then restart serve or run
   `swamp serve reload`.

Now `nats pub orders.eu.new '{"id":"A-1","total":12.5}'` starts a run.

Use as many entries as you need, for any server, stream and subjects. Give each
one its own `name` and its own `durable`: two entries that share a durable take
each other's messages.

## Configuration

| Key                  | Required | Description                                                                                   |
| -------------------- | -------- | --------------------------------------------------------------------------------------------- |
| `servers`            | yes      | One or more of `host`, `host:port` or `nats://host:port`                                      |
| `stream`             | yes      | The stream to read                                                                            |
| `durable`            | yes      | The durable consumer that keeps the position; created if it does not exist                    |
| `subjects`           | no       | Only messages on these subjects, wildcards allowed. Defaults to all                           |
| `start`              | no       | Where a new durable begins: `all` (default), `new`, `{ sequence: 12 }` or `{ time: "2026-12-01T00:00:00Z" }` |
| `ackWaitSeconds`     | no       | How soon the server delivers a message again if the source is gone. 5 or more, defaults to 30 |
| `auth`               | no       | One of the logins below                                                                       |
| `tls`                | no       | See [TLS](#tls)                                                                               |
| `allowPlaintextAuth` | no       | Allows a password or token without `tls`. Defaults to `false`                                 |

**`start` is used once, to create the durable.** After that the server keeps the
position, and a restart goes on from there. Leave `start` as it is: with another
value the source does not run, since NATS cannot move a durable that exists. To
begin somewhere else, set a new `durable` name with it. With `all`, the first start works through everything the stream
still holds, and each message that passes `filter` starts a run. With `new`,
messages sent while the durable does not exist are skipped, also after someone
deletes it.

**The source never changes a durable that exists.** If its settings differ from
the entry's, the source reports what differs and does not run. Edit the durable
with the `nats` CLI, or use a new `durable` name with a `start`.

### Login

| `auth`                                     | Method                                                             |
| ------------------------------------------ | ------------------------------------------------------------------ |
| `{ user: swamp, password: "@vault=…" }`    | User and password                                                  |
| `{ token: "@vault=…" }`                    | Token                                                              |
| `{ nkeySeed: "@vault=…" }`                 | NKey: the user's seed, which starts with `SU`                      |
| `{ credentials: "@vault=…" }`              | JWT: the whole content of a `.creds` file, or `@file=<path>` to it |

A password or token would cross the network in the clear without TLS, so the
source refuses that unless every server is on this machine or
`allowPlaintextAuth` is `true`. An NKey or credentials only sign a challenge.

### TLS

With `tls` set, even to `{}`, the source never connects without it. Without
`tls` it still uses TLS when the server offers it.

| `tls` key        | Description                                                                          |
| ---------------- | ------------------------------------------------------------------------------------ |
| `ca`             | CA certificates to trust, in place of the public ones                                |
| `cert`, `key`    | Client certificate and key, for a server that asks for one                           |
| `handshakeFirst` | `true` if the server is set to `handshake_first`                                     |

`ca`, `cert` and `key` are PEM text, so give them as references:
`ca: "@file=/etc/nats/ca.pem"`, `key: "@vault=ops:nats-key"`. serve reads the
file, also for a source that runs on a worker.

### Server permissions

For stream `S` and durable `D`, the NATS user needs:

| Allow     | Subject                                                                               |
| --------- | ------------------------------------------------------------------------------------- |
| subscribe | `_INBOX.>`                                                                            |
| publish   | `$JS.API.CONSUMER.INFO.S.D`                                                           |
| publish   | `$JS.API.CONSUMER.MSG.NEXT.S.D`                                                       |
| publish   | `$JS.ACK.S.D.>`                                                                       |

To create the durable, it also needs to publish to one of these. Leave it out if
you create the durable yourself, with explicit ack, a max ack pending of 1, no
max deliver, and the entry's ack wait, subjects and start.

| `subjects` | Subject                                       |
| ---------- | --------------------------------------------- |
| not set    | `$JS.API.CONSUMER.CREATE.S.D`                 |
| one        | `$JS.API.CONSUMER.CREATE.S.D.<the subject>`   |
| several    | `$JS.API.CONSUMER.DURABLE.CREATE.S.D`         |

## The event

`filter`, `scope` and `payload` can read:

| Expression                       | Value                                                    |
| -------------------------------- | -------------------------------------------------------- |
| `event.body`                     | The message, parsed as JSON                              |
| `event.attributes.subject`       | The subject it was sent to                               |
| `event.attributes.deliveryCount` | `"1"` the first time, more when it was delivered again   |
| `event.attributes.bodyFormat`    | `json`, or `text` when `body` is the message as a string |
| `event.id`                       | Stream, sequence number and the time NATS stored it      |

A message that is not JSON is sent as text, as is JSON that swamp would refuse
(nested deeper than 128 levels, or with a number too large for a double). Leave
such messages out with `event.attributes.bodyFormat == "json"`, or by checking
the type of each field as above.

## What to expect

- **One message at a time.** The next one waits until swamp has taken this one,
  which can last as long as a run if the workflow is busy with the same scope.
  Give the workflow a `scope`.
- **A message can arrive twice**, for example after a crash. swamp recognises it
  by `event.id` and starts nothing.
- **A message swamp refuses for good stops the source**, and it stays in the
  stream. Admin health names the source. Fix the cause or tighten `filter`, then
  run `swamp serve reload`.
- **After an interruption, the message in hand comes back after
  `ackWaitSeconds`.** Until then nothing else is delivered.
- **After a long NATS outage it can take up to 5 minutes to go on.** serve waits
  longer between attempts, from 1 second up to 5 minutes.
- **A signal's payload may be 16 KiB.** Map the fields the workflow needs.
- **A workflow that publishes to a stream it is started from can loop.** Nothing
  stops it.

## Troubleshooting

Errors are in serve's log and in admin health. They never hold a message's
content.

| Message                                        | What to do                                                                                 |
| ---------------------------------------------- | ------------------------------------------------------------------------------------------ |
| `no server could be reached`                   | Check `servers`, and that serve (or the worker) can reach them                             |
| `the server refused the login`                 | Check `auth`                                                                               |
| `the user lacks a permission`                  | See [Server permissions](#server-permissions)                                              |
| `it may want a client certificate`             | Set `tls.cert` and `tls.key`                                                               |
| `is not signed by a trusted CA`                | Set `tls.ca` to the CA that signed the server's certificate                                |
| `the durable '…' does not fit this entry`      | Edit the durable or the entry, or use a new `durable` name                                 |
| `could not read stream '…': stream not found`  | Create the stream; the source does not                                                     |
| `the server did not confirm an acknowledgement`| Nothing if it is rare: the message comes again and swamp recognises it                     |

## Development

```sh
deno task check
deno task lint
deno task fmt:check
deno task test          # against a stand-in for NATS on this machine
deno task test:bundle   # the same conformance check on the bundled source
deno task test:brokers  # real NATS servers in Docker
```

`test:brokers` needs Docker and OpenSSL. It covers what the stand-in cannot: a
message held past the ack wait, a server restart, a recreated stream, TLS, every
login and the permissions above.

## License

AGPL-3.0-or-later. See [LICENSE.txt](LICENSE.txt).
