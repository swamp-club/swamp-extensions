# @swamp/factory/source-payload

Turns what other systems send, such as alerts, into events on items: the same
event once, and the events of one alert on one item. Use it when webhooks start
your factory's work. It fills the source slot (`source@1`), one of the parts for
[building your own factory](https://github.com/swamp-club/swamp-extensions/blob/main/factory/README.md)
on swamp.

It is configured, not coded: its settings say in CEL how to read a payload. It
never decides what to do about an event, and never asks an AI.

## Start

You need the process from
[the item's Start](https://github.com/swamp-club/swamp-extensions/blob/main/factory/ledgers/item/README.md#start),
whose items are named `acme-...`. This makes a source for payloads such as
`{"id":"disk","state":"firing","text":"Disk is full"}`, and gives it one:

```sh
swamp extension pull @swamp/factory/source-payload
swamp behavior create @swamp/factory/source-payload alerts \
  --global-arg items=acme \
  --global-arg 'eventId=[event.id, event.state]' \
  --global-arg signalId=event.id \
  --global-arg status=event.state \
  --global-arg title=event.text
swamp behavior run alerts open
swamp behavior run alerts receive --input delivery=first \
  --input 'payload:json={"id":"disk","state":"firing","text":"Disk is full"}'
swamp data query 'modelName == "alerts" && name == "delivery-first"' \
  --select attributes.items
```

The answer names the item it belongs to. The
[signals ledger's Start](https://github.com/swamp-club/swamp-extensions/blob/main/factory/ledgers/signals/README.md#start)
goes on from here and records it there. For real webhooks, take
[settings to copy](#grafana) and [set it up](#set-it-up).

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

## Methods

Arguments in brackets are optional.

| Method        | Arguments                          | What it does                                                                                                                                                                                    |
| ------------- | ---------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `open`        | none                               | Saves the settings it was created with. It takes nothing in before that.                                                                                                                        |
| `receive`     | `payload`, `delivery`              | Turns a payload that was already verified into events, and saves them for their items. All of it, or nothing.                                                                                   |
| `resolve`     | `item`, `delivery`, [`when`]       | Marks everything on an item as resolved, because your process closed it. `when` is a date and time; now without it.                                                                             |
| `undelivered` | `delivery`, [`minutes`], [`limit`] | Lists the items whose signals ledger has not reported everything that came in. It looks at items something came in for in the last `minutes` (1440), and lists at most `limit` (50, up to 200). |
| `repin`       | `settings`                         | Changes the settings. After a change of `items`, `signalId` or `correlateBy`, open items hear of nothing more.                                                                                  |

`delivery` is a name you choose for the call, such as the workflow's run id. The
answer is saved as `delivery-<name>`, so each run reads back its own.

## Settings

All but `items`, `statuses`, `windowMinutes` and `limits` are CEL. `events`
reads `payload`; the others read `event` and `payload`.

| Setting         | Means                                                                                                           | Without it                            |
| --------------- | --------------------------------------------------------------------------------------------------------------- | ------------------------------------- |
| `items`         | What the names of its items start with. Your process selects them by it.                                        | Refused                               |
| `events`        | The list of events in the payload.                                                                              | The payload is one event              |
| `eventId`       | The same for the same event, however often it is sent.                                                          | Refused                               |
| `signalId`      | Which alert it is about.                                                                                        | Refused                               |
| `status`        | The sender's word for its status.                                                                               | Refused                               |
| `statuses`      | What each word means: `firing` or `resolved`. A word that is not here refuses the payload.                      | The words are `firing` and `resolved` |
| `at`            | When it happened: a date, or seconds or milliseconds since 1970.                                                | When it arrived                       |
| `title`         | A line for people.                                                                                              | The signal's id is the item's title   |
| `url`           | Where to look.                                                                                                  | None                                  |
| `fields`        | Whatever else your deciders and people need, by name. Saved in the clear, so no secrets.                        | None                                  |
| `correlateBy`   | Events with the same one share an item.                                                                         | Each signal has its own               |
| `windowMinutes` | How long after everything on it resolved an item is still joined.                                               | `240`                                 |
| `limits`        | `events` in a payload, length of a `text` and size of an event's `fields`. Longer text is cut and marked `cut`. | `200`, `1000` and `8000`              |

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

Create the source with your own settings and `open` it once, before any webhook
can reach it, as in [Start](#start).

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
  swamp can't know how far it got. If
  `swamp data query 'modelName == "<item>" && name == "item-main"'` finds the
  record, it was opened: run `swamp behavior lifecycle set <item> <state>` with
  the state your process moves to on `open`. If there is none, set its first
  state, and the next run opens it. With the wrong one the item stays stuck.
- **No behavior definition is named after the item or its ledger.** The kill
  came during its very first run. `swamp data prune` clears that. It deletes the
  data of every behavior that no longer exists, for good, so look at
  `swamp data prune --dry-run` first.

A repeat is known by its id, among the last 1000 events of its signal's item and
of the item before. An older one counts as a new event, but its own time (`at`)
makes it late, so it changes no status.

### When your process closes an item

An alert may stay firing at the sender after a person has closed the item. Have
your process call `resolve` with the `item`, a `delivery` and optionally `when`,
then hand the delivery on as above. Everything on the item then counts as
resolved, and the window starts.

### Who may run it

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

## What it writes

`delivery-<name>` has what one call took in: its `items`, each with the
`receipt` to hand to the signals ledger, and `accepted`, `repeated` and
`unmatched`. `intake-<item>` has everything it knows of one item.

## Limits

### What an outsider can and can't do

Everything a sender wrote is kept under `untrusted`. Swamp never evaluates an
expression in a payload. Still, a decider's prompt should say that it is data,
and an AI should not have the last word on it: put
[rules first](https://github.com/swamp-club/swamp-extensions/blob/main/factory/ledgers/decision/README.md),
and cap the AI.

### Where it runs

- **On an S3 or GCS datastore, let one `swamp serve` take in events.** With more
  than one clone doing so, two can open the same item apart from each other
  ([swamp-club#6381](https://swamp-club.com/lab/6381)).
- **It works
  [on a remote worker](https://github.com/swamp-club/swamp-extensions/blob/main/factory/README.md#on-a-remote-worker).**

## More

- The
  [factory README](https://github.com/swamp-club/swamp-extensions/blob/main/factory/README.md)
  shows how the parts fit together, with a whole process to copy.
- The factory guide in the swamp skill helps your coding agent build a factory
  with you. `swamp repo init` installs it, and `swamp repo upgrade` brings it to
  a repository you have.
