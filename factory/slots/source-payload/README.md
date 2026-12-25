# @swamp/factory/source-payload

Turns what other systems send, such as alerts, into events on items: the same
event once, and the events of one alert on one item. It is one of the parts for
[building your own factory](https://github.com/swamp-club/swamp-extensions/blob/main/factory/README.md)
on swamp, and fills the `source@1` slot.

It is configured, not coded: its settings say in CEL how to read a payload. It
never decides what to do about an event, and never asks an AI.

## What it does

`receive` takes one payload and:

1. reads every event in it. If one lacks something, the whole payload is refused
   and nothing is saved;
2. finds the item each event belongs to;
3. saves the events in its own records.

It calls nothing else, so once the step has succeeded the events are safe,
whatever happens later. Then
[`@swamp/factory/signals`](https://github.com/swamp-club/swamp-extensions/blob/main/factory/ledgers/signals/README.md)
records them on each item, in a step of its own.

Checking that a request is genuine is not its job. That is
[your webhook route's](#the-route), before a run starts.

### Which item an event goes to

| The event                                                     | Goes to                                          |
| ------------------------------------------------------------- | ------------------------------------------------ |
| has an id it has seen                                         | the same item as before, and changes nothing     |
| is of a signal whose item still has something firing          | that item                                        |
| fires at most `windowMinutes` after everything on it resolved | that item, marked `reopened`                     |
| fires later than that, or for the first time                  | a new item                                       |
| says that something resolved, of a signal that has no item    | none. It is listed under `unmatched`             |
| happened before the last event of its signal                  | the same item. It is kept, and changes no status |

An item is named `<items>-<hash of the signal>-<number>`, so two runs that get
the same new signal at once come to the same item.

It remembers the last 1000 event ids of each item.

## Settings

| Setting         | What it is                                                                                                                          |
| --------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| `items`         | What the names of its items start with. Your process selects them by it.                                                            |
| `events`        | CEL over `payload`: the list of events. Without it the payload is one event.                                                        |
| `eventId`       | CEL over `event` and `payload`, as are all below: the same for the same event, however often it is sent.                            |
| `signalId`      | Which alert it is about.                                                                                                            |
| `status`        | The sender's word for its status.                                                                                                   |
| `statuses`      | What each word means: `firing` or `resolved`. A word that is not here refuses the payload.                                          |
| `at`            | When it happened: a date, or seconds or milliseconds since 1970. Without it, when it arrived.                                       |
| `title`, `url`  | A line for people, and where to look.                                                                                               |
| `fields`        | Whatever else your deciders and people need, by name. Saved in the clear, so no secrets.                                            |
| `correlateBy`   | Events with the same one share an item. Without it, each signal has its own.                                                        |
| `windowMinutes` | How long after everything on it resolved an item is still joined. 240 without it.                                                   |
| `limits`        | `events` in a payload (200), length of a `text` (1000) and size of an event's `fields` (8000). Longer text is cut and marked `cut`. |

An id can be text, a number or a list of parts. A list is hashed, so its parts
never run together. An expression that reads something a payload lacks refuses
it, so use `"x" in event ? event.x : ""` for what may be missing.

Leave out of `eventId` whatever changes while the event is the same, such as a
measured value. Otherwise each repeat is a new event, and your AI is asked
again.

A vault reference in a setting
[is refused](https://github.com/swamp-club/swamp-extensions/blob/main/factory/README.md#secrets-in-settings).
To know that the sender is the right one, have `swamp serve` verify
[its signature](#the-route), before any run starts.

### Grafana

```yaml
# grafana
items: alert
events: payload.alerts
eventId: "[event.fingerprint, event.status, event.startsAt, event.endsAt]"
signalId: event.fingerprint
status: event.status
at: 'event.status == "resolved" ? event.endsAt : event.startsAt'
title: '"alertname" in event.labels ? event.labels.alertname : "Alert"'
url: '"generatorURL" in event ? event.generatorURL : ""'
fields:
  labels: event.labels
  annotations: '"annotations" in event ? event.annotations : {}'
```

### Axiom

```yaml
# axiom
items: alert
eventId: "[event.event.monitorID, event.action, event.event.timestamp]"
signalId: '[event.event.monitorID, "groupValues" in event.event ? event.event.groupValues : []]'
status: event.action
statuses: { Open: firing, Closed: resolved }
at: event.event.timestamp
title: event.event.title
fields:
  body: '"body" in event.event ? event.event.body : ""'
```

### Google Cloud Monitoring

```yaml
# gcp
items: alert
eventId: "[event.incident.incident_id, event.incident.state]"
signalId: event.incident.incident_id
status: event.incident.state
statuses: { open: firing, closed: resolved }
at: 'event.incident.state == "closed" ? event.incident.ended_at : event.incident.started_at'
title: event.incident.policy_name
url: event.incident.url
fields:
  summary: event.incident.summary
```

A Pub/Sub push wraps this in base64. Unwrap it in the webhook extension that
verifies Google's token, with its `transform`.

## Set it up

Create the source and open it once, before any webhook can reach it:

```sh
swamp extension pull @swamp/factory/source-payload
swamp behavior create @swamp/factory/source-payload grafana --global-arg ...
swamp behavior run grafana open
```

`open` saves the settings, and the source goes only by those until somebody
calls `repin`. It takes nothing in before `open`.

`items`, `signalId` and `correlateBy` decide which item an event goes to. Change
one and events go to new items from then on, while those still open never hear
that anything resolved. Close these with
[`resolve`](#when-your-process-closes-an-item).

### The workflow

One run for each request. The first job saves the events; the second hands each
item its own.

```yaml
# intake
trigger:
  inputs:
    payload: ${{ webhook.body }}
inputs:
  type: object
  properties:
    payload: {}
  required: [payload]
jobs:
  - name: receive
    steps:
      - name: receive
        task:
          type: behavior
          behavior: grafana
          methodName: receive
          inputs:
            payload: ${{ inputs.payload }}
            delivery: ${{ run.id }}
  - name: prepare
    dependsOn:
      - job: receive
        condition: { type: succeeded }
    steps:
      - name: prepare-${{ self.to.item }}
        forEach:
          item: to
          in: ${{ data.latest("grafana", "delivery-" + run.id).attributes.items }}
        task:
          type: behavior
          behaviorType: "@swamp/factory/signals"
          behaviorName: ${{ self.to.item }}-signals
          methodName: prepare
  - name: open
    dependsOn:
      - job: prepare
        condition: { type: completed }
    steps:
      - name: open-${{ self.to.item }}
        forEach:
          item: to
          in: ${{ data.latest("grafana", "delivery-" + run.id).attributes.items }}
        task:
          type: behavior
          behaviorType: "@swamp/factory/signals"
          behaviorName: ${{ self.to.item }}-signals
          methodName: open
          inputs:
            settings:
              source: { type: "@swamp/factory/source-payload", name: grafana }
  - name: record
    dependsOn:
      - job: open
        condition: { type: completed }
    steps:
      - name: record-${{ self.to.item }}
        forEach:
          item: to
          in: ${{ data.latest("grafana", "delivery-" + run.id).attributes.items }}
        task:
          type: behavior
          behaviorType: "@swamp/factory/signals"
          behaviorName: ${{ self.to.item }}-signals
          methodName: record
          inputs:
            receipt: ${{ self.to.receipt }}
```

Keep `delivery: ${{ run.id }}`. It is what keeps two runs apart: each reads back
exactly what it took in, never "the latest".

Keep the ledger's `open` a step of the workflow too. Swamp creates a behavior
the first time it runs, and two runs that do so at once are only kept apart when
they are workflow steps. And keep `prepare` a job before it. It saves nothing,
so a run killed while swamp first gets to know the ledger, which can
[strand its name](#when-something-fails), leaves nothing of yours behind.

### The route

Name your workflow in a webhook route of `swamp serve`, with the sender's scheme
and a secret. Serve refuses whatever is not signed, before any run starts:

```sh
swamp serve --webhook '/hooks/grafana:intake:@env=GRAFANA_SECRET:generic:x-grafana-alerting-signature'
```

Webhooks run one at a time unless you raise `--max-concurrent-webhook-runs`.
More at once is safe here. They take turns at `receive`, which needs about two
seconds for 200 alerts, and swamp gives up on a turn after 60 seconds.

### When something fails

The sender has its answer by then and won't send again. So run a second workflow
on a schedule. It hands on whatever an item's ledger has not reported:

```yaml
# intake-again
jobs:
  - name: look
    steps:
      - name: look
        task:
          type: behavior
          behavior: grafana
          methodName: undelivered
          inputs: { delivery: "again-${{ run.id }}" }
```

followed by the jobs `prepare`, `open` and `record` from above, the first
depending on `look`, reading `"delivery-again-" + run.id`. Handing something on
twice changes nothing.

An item it keeps listing needs a person. The usual reason is a run that was
killed at a bad moment. The events are safe in the source, and are handed on
once swamp has been told how to go on. Its error says which of these it is:

- **A lost transition.** The kill came while the item was being opened, and
  swamp can't know how far it got. If `swamp data get <item> item-main` finds
  the record, it was opened: run `swamp behavior lifecycle set <item> <state>`
  with the state your process moves to on `open`. If there is none, set its
  first state, and the next run opens it. With the wrong one the item stays
  stuck.
- **No behavior definition is named after the item or its ledger.** The kill
  came during its very first run. `swamp data prune` clears that. It deletes the
  data of every behavior that no longer exists, for good, so look at
  `swamp data prune --dry-run` first.

A repeat is known by its id, among the last 1000 events of its signal's item and
of the item before. An older one counts as a new event, but its own time (`at`)
makes it late, so it changes no status.

## When your process closes an item

An alert may stay firing at the sender after a person has closed the item. Have
your process call `resolve` with the `item`, a `delivery` and optionally `when`,
then hand the delivery on as above. Everything on the item then counts as
resolved, and the window starts.

## Who may run it

Whoever can call `receive` can make up events, and whoever can call `resolve`
can silence an item. Give people neither.

By default a webhook run needs no grant. It acts as `service:webhook`. With
`--steps-require-explicit-grant`, give it these:

```sh
# grants
swamp access grant create --subject service:webhook --allow run --on behavior:grafana --methods receive
swamp access grant create --subject service:webhook --allow run --on 'behavior:alert-*' --methods prepare,open,record,show,advance,note
swamp access grant create --subject service:webhook --allow run --on 'behavior:@swamp/factory/signals' --methods prepare,open,record
swamp access grant create --subject service:webhook --allow run --on 'behavior:@swamp/factory/item' --methods show,open
```

The workflow that closes items needs only this, for whoever starts it:

```sh
swamp access grant create --subject service:lifecycle-trigger --allow run --on behavior:grafana --methods resolve
```

## What an outsider can and can't do

Everything a sender wrote is kept under `untrusted`. Swamp never evaluates an
expression in a payload. Still, a decider's prompt should say that it is data,
and an AI should not have the last word on it: put
[rules first](https://github.com/swamp-club/swamp-extensions/blob/main/factory/ledgers/decision/README.md),
and cap the AI.
