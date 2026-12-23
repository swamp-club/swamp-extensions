# @swamp/sumologic-sink

Sends `swamp serve` audit events to a Sumo Logic
[HTTP Logs and Metrics Source](https://www.sumologic.com/help/docs/send-data/hosted-collectors/http-source/logs-metrics/),
one JSON event per line.

> **Status.** Tested end to end against Sumo Logic's own mock receiver, not yet
> against a real Sumo Logic account.

## Requirements

- swamp `20261223.121841.0` or later
- A Sumo Logic hosted collector with an HTTP Logs and Metrics Source

## Installation

```sh
swamp extension pull @swamp/sumologic-sink
```

## Set it up

1. In Sumo Logic, create the HTTP source with these settings:
   - **Enable One Message Per Request**: off. The sink sends many events in one
     request.
   - **Multiline Processing**: off. Each event is one line.

2. Put the source's `https` URL in a vault. The URL is the credential: anyone
   who has it can send data to your source.

   ```sh
   swamp vault create local_encryption siem
   swamp vault put siem sumo-url
   ```

3. Add the sink to `serve.yaml`:

   ```yaml
   version: 2
   audit:
     stores: # required: without a store, audit is off and no sink runs
       - target: repo
     sinks:
       - type: "@swamp/sumologic-sink"
         filter: { tier: all }
         config:
           url: "@vault=siem:sumo-url"
           category: swamp/audit
   ```

4. Restart serve, or run `swamp serve reload`.

Then search Sumo Logic for `_sourceCategory="swamp/audit" | json auto`.

## Configuration

| Key          | Required | Description                                                         |
| ------------ | -------- | ------------------------------------------------------------------- |
| `url`        | yes      | The HTTP source's `https` URL. Use `@vault=<vault>:<key>`           |
| `category`   | no       | Source category (`_sourceCategory`). Defaults to `swamp/audit`      |
| `sourceName` | no       | Source name (`_sourceName`). Defaults to the one set in Sumo Logic  |
| `sourceHost` | no       | Source host (`_sourceHost`). Defaults to the one set in Sumo Logic  |

`filter` belongs to serve, not to this sink. Without it, serve sends management
events only; `tier: all` sends everything.

## What to expect

- **Personal data is sent in plain text.** Events include principal names,
  emails and source IPs.
- **An event can arrive twice.** When a request fails, serve sends the whole
  batch again, waiting from 1 up to 60 seconds between attempts. Each event's
  `id` is unique, so use it to remove duplicates:
  `| json "id" | dedup 1 by id`.
- **Events can be missing after serve stops.** Events still waiting for a retry
  are not sent again after a restart, and neither is the shutdown event itself if
  Sumo Logic refuses it. Serve's own audit log still has them.
- **Ingest budgets can drop events silently.** Sumo Logic answers 200 for data
  it drops because a source is over its
  [ingest budget](https://www.sumologic.com/help/docs/send-data/hosted-collectors/http-source/troubleshooting/),
  so the sink cannot tell. Compare with serve's own audit log if you use one.
- **Requests stay under 1 MB**, as Sumo Logic asks. Larger batches are split
  between events. A single event over 1 MB is sent on its own; if Sumo Logic
  refuses it, serve keeps retrying and later events wait behind it.

## Troubleshooting

Failed deliveries appear in serve's log. They never include the source URL.

| Message                                | What to do                                                                 |
| -------------------------------------- | -------------------------------------------------------------------------- |
| `Sumo Logic answered 401`              | The URL's token is wrong or was regenerated. Update the vault              |
| `Sumo Logic answered 429`              | The account is being throttled. Serve keeps trying                         |
| `Sumo Logic answered 301` (or any 3xx) | Check the host in the URL. The sink never follows a redirect               |
| `Sumo Logic did not answer within 20s` | Check Sumo Logic's status page and your network                            |
| `Could not reach Sumo Logic`           | Check the host in the URL, DNS, and that serve can make outbound requests  |

If nothing arrives and nothing fails, check that `serve.yaml` has an
`audit.stores` entry.

## Development

```sh
deno task check
deno task lint
deno task fmt:check
deno task test
```

The tests use a local HTTP server, never Sumo Logic. For an end-to-end check,
Sumo Logic publishes a mock receiver. The image has no entrypoint, so name the
binary:

```sh
docker run -d --rm -p 127.0.0.1::3000 sumologic/sumologic-mock:2.33.0 \
  /usr/bin/sumologic-mock --store-logs --print-logs --print-headers
```

`--drop-rate <n>` makes it refuse about `n` percent of requests. The sink accepts
`http` URLs only for this machine, such as the mock's `http://127.0.0.1:<port>`.

## License

AGPL-3.0-or-later. See [LICENSE.txt](LICENSE.txt).
