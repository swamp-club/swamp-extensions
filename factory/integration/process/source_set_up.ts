// Copyright (C) 2026 Elder Swamp Club, Inc.
//
// This program is free software: you can redistribute it and/or modify
// it under the terms of the GNU Affero General Public License as published by
// the Free Software Foundation, either version 3 of the License, or
// (at your option) any later version.
//
// This program is distributed in the hope that it will be useful,
// but WITHOUT ANY WARRANTY; without even the implied warranty of
// MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
// GNU Affero General Public License for more details.
//
// You should have received a copy of the GNU Affero General Public License
// along with this program.  If not, see <https://www.gnu.org/licenses/>.

import { assert } from "@std/assert";
import { fromFileUrl } from "@std/path";
import { parse, stringify } from "@std/yaml";
import { filesInReadme, Repo, type Result, type Shared } from "../harness.ts";

const README = "slots/source-payload/README.md";

/** The README's blocks, by the name in their first line. */
async function blocks(): Promise<Map<string, string>> {
  const path = fromFileUrl(new URL(`../../${README}`, import.meta.url));
  const text = await Deno.readTextFile(path);
  return new Map(
    [...text.matchAll(/^```\w+\n# (\S+)\n([\s\S]*?)^```$/gm)]
      .map(([, name, body]) => [name, body]),
  );
}

async function block(name: string): Promise<string> {
  const found = (await blocks()).get(name);
  assert(found, `The README has no "${name}"`);
  return found;
}

interface Intake {
  trigger: unknown;
  inputs: unknown;
  jobs: { name: string; dependsOn?: { job: string }[] }[];
}

/** The README's own process, settings and workflows, for these sources. */
export async function onAlerts(
  sources: readonly string[],
  test: (alerts: Alerts) => Promise<void>,
  shared?: Shared,
): Promise<void> {
  const files = await filesInReadme("ledgers/signals/README.md");
  await Repo.with(
    async (repo) => {
      const intake = await block("intake");
      const again = parse(await block("intake-again")) as Intake;
      for (const source of sources) {
        await repo.create(
          "@swamp/factory/source-payload",
          source,
          parse(await block(source)) as Record<string, unknown>,
        );
        await repo.run(source, "open");
        const own = intake.replaceAll("grafana", source);
        await repo.workflow(`intake-${source}`, own);
        // As the README says: the same two jobs, after the look.
        const later = (parse(own) as Intake).jobs.filter(({ name }) =>
          name !== "receive"
        );
        later[0].dependsOn![0].job = "look";
        await repo.workflow(
          `intake-again-${source}`,
          stringify({ jobs: [...again.jobs, ...later] })
            .replaceAll("grafana", source)
            .replaceAll('"delivery-" + run.id', '"delivery-again-" + run.id'),
        );
      }
      await test(new Alerts(repo));
    },
    files,
    shared,
  );
}

export class Alerts {
  constructor(readonly repo: Repo) {}

  /** Starts a run as the webhook would, whatever comes of it. */
  send(source: string, payload: unknown): Promise<Result> {
    return this.repo.swamp(...this.args(source, payload));
  }

  args(source: string, payload: unknown): string[] {
    return [
      ...["workflow", "run", `intake-${source}`],
      ...["--input", `payload:json=${JSON.stringify(payload)}`],
    ];
  }

  async sent(source: string, payload: unknown): Promise<void> {
    const { ok, output } = await this.send(source, payload);
    if (!ok) throw new Error(`intake-${source} failed:\n${output}`);
  }

  /**
   * What the README tells a person to do for an item it lists and swamp refuses.
   * Says which it was, and sends the payload again.
   */
  async recover(
    source: string,
    payload: unknown,
    refusal: string,
  ): Promise<"opened" | "not opened" | "no definition"> {
    const { repo } = this;
    const delivery = `look-${crypto.randomUUID()}`;
    await repo.run(source, "undelivered", { delivery });
    const { items } = await repo.data(source, `delivery-${delivery}`) as {
      items: { item: string }[];
    };
    assert(items.length === 1, `it is not listed:\n${refusal}`);
    const [{ item }] = items;
    if (refusal.includes("No behavior definition is named")) {
      await repo.must("data", "prune", "--force");
      await this.sent(source, payload);
      return "no definition";
    }
    assert(refusal.includes("lost transition"), refusal);
    const { ok: opened } = await repo.swamp("data", "get", item, "item-main");
    const state = opened ? "open" : "new";
    await repo.must("behavior", "lifecycle", "set", item, state);
    await this.sent(source, payload);
    return opened ? "opened" : "not opened";
  }

  /** The items there are, oldest name first. */
  async items(): Promise<string[]> {
    const found = JSON.parse(
      await this.repo.must(
        ...["data", "query", 'name == "item-main"'],
        ...["--select", "modelName", "--json"],
      ),
    ) as { results: string[] };
    return found.results.sort();
  }

  summary(item: string): Promise<Record<string, unknown>> {
    return this.repo.summary(item, "signals", "event");
  }

  /** How many versions of the item's event there have been. */
  async round(item: string): Promise<number> {
    return Number((await this.repo.data(item, "subject-event")).round);
  }
}

const minutesAgo = (minutes: number) =>
  new Date(Date.now() - minutes * 60_000).toISOString();

/** What Grafana sends about one alert. Times are minutes ago. */
export function grafana(
  fingerprint: string,
  { started, ended }: { started: number; ended?: number },
): Record<string, unknown> {
  const status = ended === undefined ? "firing" : "resolved";
  return {
    status,
    alerts: [{
      status,
      labels: { alertname: `Alert ${fingerprint}`, max_priority: "p2" },
      annotations: { summary: "Text from outside" },
      startsAt: whole(started),
      endsAt: ended === undefined ? "0001-01-01T00:00:00Z" : whole(ended),
      fingerprint,
    }],
  };
}

/** The same time each time a test names it, though the clock runs on. */
const named = new Map<number, string>();
function whole(minutes: number): string {
  if (!named.has(minutes)) named.set(minutes, minutesAgo(minutes));
  return named.get(minutes)!;
}

export function axiom(
  action: "Open" | "Closed",
  minutes: number,
): Record<string, unknown> {
  return {
    action,
    event: {
      monitorID: "mon_1",
      title: "Error rate",
      body: "Errors above 5%",
      timestamp: whole(minutes),
      value: 7,
      groupValues: ["api"],
    },
  };
}

export function gcp(
  state: "open" | "closed",
  { started, ended }: { started: number; ended?: number },
): Record<string, unknown> {
  const seconds = (minutes?: number) =>
    minutes === undefined ? null : Date.parse(whole(minutes)) / 1000;
  return {
    incident: {
      incident_id: `0.${started}`,
      state,
      started_at: seconds(started),
      ended_at: seconds(ended),
      policy_name: "Serve unhealthy",
      summary: "Uptime check failed",
      url: "https://console.cloud.google.com/1",
    },
  };
}

export { block };
