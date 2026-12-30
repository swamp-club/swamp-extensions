# @swamp/rabbitmq

Starts and wakes `swamp serve` workflows from the messages of a
[RabbitMQ](https://www.rabbitmq.com) queue, over AMQP 0-9-1. A message is
acknowledged only once swamp has taken it, so RabbitMQ delivers it again if serve
stops first.

**If you read a quorum queue, give it a dead-letter exchange first.** RabbitMQ
drops a message from one after 21 deliveries. See
[Quorum queues](#quorum-queues).

## Requirements

- swamp `20261228.224039.0` or later, or `20261229.195003.0` or later to run the
  source on a remote worker. From `20261230.175821.0` on, serve can
  [stop the source for good](#errors-that-stop-the-source).
- A RabbitMQ server with a classic or quorum queue. The source does not create
  queues, exchanges or bindings.
- Publishers that give each message an id of its own. See [The id](#the-id).

Streams do not work: over this protocol RabbitMQ does not keep a consumer's
position in one, so messages would be skipped. Bind a queue to the same exchange,
and read that.

## Installation

```sh
swamp extension pull @swamp/rabbitmq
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

2. Put the server's URL in a vault, for example
   `amqps://swamp:<password>@rabbit.example.com/shop`, and add the source to
   `.swamp/serve.yaml`:

   ```yaml
   version: 2
   event-sources:
     - name: orders
       type: "@swamp/rabbitmq"
       config:
         url: "@vault=ops:rabbitmq-url"
         queue: orders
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

Now a message with the body `{"id":"A-1","total":12.5}` and a `message-id` starts
a run.

Use as many entries as you need, for any server, virtual host and queue. **Two
entries on one queue share its messages**: each message goes to one of them. To
send every message to two workflows, bind two queues to the exchange.

## Configuration

| Key                  | Required | Description                                                                                 |
| -------------------- | -------- | ------------------------------------------------------------------------------------------- |
| `url`                | yes      | `amqps://user:password@host:port/vhost`, or `amqp://` without TLS. See below                |
| `queue`              | yes      | The queue to read                                                                           |
| `id`                 | no       | Where an event's id comes from. Defaults to `{ from: message-id }`. See [The id](#the-id)   |
| `heartbeatSeconds`   | no       | How often both sides show they are there. 5 or more, defaults to 30                         |
| `ackTimeoutSeconds`  | no       | How long a message may be held. See [The ack timeout](#the-ack-timeout)                     |
| `tls`                | no       | `ca`, `cert` and `key`, for `amqps://`. See [TLS](#tls)                                     |
| `allowPlaintextAuth` | no       | Allows a password in an `amqp://` URL to another machine. Defaults to `false`               |

In `url`, percent-encode special characters in the user, password and virtual
host. Without a virtual host it is `/`. Without a login it is RabbitMQ's default,
`guest`. Options such as `?heartbeat=10` are refused: they have fields of their
own.

### The id

swamp recognises a message that is delivered again by its id, and starts nothing
for it. RabbitMQ gives messages no id, so it has to come from the publisher:

| `id`                               | The id is                                                              |
| ---------------------------------- | ---------------------------------------------------------------------- |
| `{ from: message-id }`             | The `message-id` property                                              |
| `{ from: header, name: order-id }` | A header: text, or a whole number below 2^53                           |
| `{ from: body-hash }`              | A hash of the body. **Two messages with the same body count as one**, and the second starts nothing |

**Each message needs an id of its own.** A second message with a used id is taken
for a repeat and starts nothing.

**A message without the id stops the source for good.** It stays in the queue, and
nothing behind it is read, also if the queue has a dead-letter exchange. To go on,
set `id` to something the message has, or take the message off the queue. Then run
`swamp serve reload`. `filter` cannot skip it, since it never becomes an event.
See [Errors that stop the source](#errors-that-stop-the-source).

### Quorum queues

RabbitMQ 4.0 and later counts how often a quorum queue delivers a message, and
**drops the message after 21 deliveries** unless the queue says otherwise. Each of
these uses one up:

- serve, the source or the connection stops while the message is held
- the message is held past its ack timeout
- the source checks whether the queue is a stream, which it does once per
  connection and only if a message has the header `x-stream-offset`

So set one of these before you start, also on a queue that exists:

```sh
# keep dropped messages: they go to the queue orders-dead, which you create
rabbitmqctl set_policy orders-dlx '^orders$' \
  '{"dead-letter-exchange":"","dead-letter-routing-key":"orders-dead"}' \
  --apply-to queues

# or never drop one
rabbitmqctl set_policy orders-limit '^orders$' '{"delivery-limit":-1}' \
  --apply-to queues
```

One policy applies to a queue at a time, so put both settings in one if you want
both. Classic queues have no such limit.

### The ack timeout

A message is held until swamp has taken it, which can last as long as a run if the
workflow is busy with the same scope. RabbitMQ allows 30 minutes by default. Then
it takes the message back and delivers it again, and swamp recognises it by its
id.

If your runs take longer, raise the limit:

| RabbitMQ      | Quorum queue                                                           | Classic queue                          |
| ------------- | ---------------------------------------------------------------------- | -------------------------------------- |
| 4.3 and later | `ackTimeoutSeconds: 7200`, which overrides the queue's own             | Takes neither setting                  |
| before 4.3    | The queue argument `x-consumer-timeout`, in milliseconds               | The same argument                      |

With `ackTimeoutSeconds` where RabbitMQ would not honour it, the source stops for
good. That includes a node that is still on an older release while you upgrade a
cluster: run `swamp serve reload` once all of them are on 4.3.

### TLS

TLS is used for an `amqps://` URL, and only then.

| `tls` key     | Description                                                |
| ------------- | ---------------------------------------------------------- |
| `ca`          | CA certificates to trust, in place of the public ones      |
| `cert`, `key` | Client certificate and key, for a server that asks for one |

They are PEM text, so give them as references: `ca: "@file=/etc/rabbit/ca.pem"`,
`key: "@vault=ops:rabbitmq-key"`. serve reads the file, also for a source that
runs on a worker. A client certificate does not replace the login in `url`.

### Server permissions

The user needs to read the queue, and nothing else:

```sh
rabbitmqctl set_permissions -p shop swamp '^$' '^$' '^orders$'
```

## The event

`filter`, `scope` and `payload` can read:

| Expression                             | Value                                                    |
| -------------------------------------- | -------------------------------------------------------- |
| `event.body`                           | The message, parsed as JSON                              |
| `event.attributes.routingKey`          | The routing key it was sent with                         |
| `event.attributes.exchange`            | The exchange it was sent to, `""` for the default one    |
| `event.attributes.redelivered`         | `"true"` if it was delivered before                      |
| `event.attributes.bodyFormat`          | `json`, or `text` when `body` is the message as a string |
| `event.attributes["header.<name>"]`    | A header, as text                                        |
| `event.id`                             | The queue and the message's id: `orders:<id>`            |

Headers that are not text arrive as text: numbers as they are, times as
`2026-12-23T04:26:40.000Z`, bytes as base64, lists and tables as JSON. Test for
one that may be missing with `"header.tenant" in event.attributes`.

A message that is not JSON is sent as text, as is JSON that swamp would refuse
(nested deeper than 128 levels, or with a number too large for a double). Leave
such messages out with `event.attributes.bodyFormat == "json"`, or by checking
the type of each field as above.

## What to expect

- **One message at a time.** The next one waits until swamp has taken this one.
  Give the workflow a `scope`.
- **A message can arrive twice**, for example after a crash. swamp recognises it
  by `event.id` and starts nothing.
- **A message swamp refuses for good stops the source**, and it stays in the
  queue. Admin health names the source. Fix the cause or tighten `filter`, then
  run `swamp serve reload`.
- **An error that only you can fix stops the source**. See
  [below](#errors-that-stop-the-source).
- **After a long RabbitMQ outage it can take up to 5 minutes to go on.** serve
  waits longer between attempts, from 1 second up to 5 minutes.
- **A signal's payload may be 16 KiB.** Map the fields the workflow needs.
- **A workflow that publishes to a queue it is started from can loop.** Nothing
  stops it.

## Errors that stop the source

serve starts the source again after most errors, such as a lost connection, a
refused login or a missing queue. These it does not, since trying again cannot
help:

- a message has no usable id
- the queue is a stream
- `ackTimeoutSeconds` is set, and RabbitMQ is older than 4.3 or the queue is not
  a quorum queue

The source stops after one try, and admin health turns `degraded` and gives the
reason. Fix the cause, then run `swamp serve reload`. A restart of serve starts
the source again too.

**swamp before `20261230.175821.0` tries again instead**, after a wait that grows
from 1 second to 5 minutes. This goes for serve and for the worker the source runs
on. Each try uses up one delivery of a message without an id, so a quorum queue
drops that message after about an hour. See [Quorum queues](#quorum-queues).

## Troubleshooting

Errors are in serve's log and in admin health. They never hold a message's
content or the URL.

| Message                                | What to do                                                                              |
| -------------------------------------- | --------------------------------------------------------------------------------------- |
| `a message has no message-id`          | See [The id](#the-id)                                                                   |
| `the server could not be reached`      | Check `url`, and that serve (or the worker) can reach it                                |
| `the server refused the login`         | Check the user and password. RabbitMQ lets `guest` in only from its own machine         |
| `refused the connection after the login` | Check the virtual host in `url`, and the user's permissions there                     |
| `the user may not read the queue`      | See [Server permissions](#server-permissions)                                           |
| `the queue does not exist`             | Create it; the source does not                                                          |
| `another consumer holds the queue`     | Stop the consumer that reads the queue exclusively                                      |
| `the queue is a stream`                | Bind a classic or quorum queue to the same exchange                                     |
| `held longer than its ack timeout`     | See [The ack timeout](#the-ack-timeout)                                                 |
| `it may want a client certificate`     | Set `tls.cert` and `tls.key`                                                            |
| `is not signed by a trusted CA`        | Set `tls.ca` to the CA that signed the server's certificate                             |
| `whether it wants amqps://`            | The port expects TLS: use an `amqps://` URL                                             |

## Development

```sh
deno task check
deno task lint
deno task fmt:check
deno task test          # against a stand-in for RabbitMQ on this machine
deno task test:bundle   # the same conformance check on the bundled source
deno task test:brokers  # real RabbitMQ servers in Docker
```

`test:brokers` needs Docker and OpenSSL. It covers what the stand-in cannot:
classic and quorum queues, the delivery limit, the ack timeout, a server restart,
TLS and the permissions above. It is written for RabbitMQ 4.4; `RABBITMQ_IMAGE`
tries another release.

## License

AGPL-3.0-or-later. See [LICENSE.txt](LICENSE.txt).
