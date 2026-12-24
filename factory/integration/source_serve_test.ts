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

import { assert, assertEquals } from "@std/assert";
import { join } from "@std/path";
import { until } from "./harness.ts";
import {
  type Alerts,
  block,
  grafana,
  onAlerts,
} from "./process/source_set_up.ts";

const SECRET = "for this test only";

async function signature(body: string, secret: string): Promise<string> {
  const text = new TextEncoder();
  const key = await crypto.subtle.importKey(
    "raw",
    text.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const signed = await crypto.subtle.sign("HMAC", key, text.encode(body));
  return [...new Uint8Array(signed)]
    .map((b) => b.toString(16).padStart(2, "0")).join("");
}

/** The README's grants, as arguments. */
async function grants(): Promise<string[][]> {
  return (await block("grants")).trim().split("\n").map((line) =>
    line.replaceAll("'", "").split(" ").slice(1)
  );
}

/** Serves the repo's Grafana route, by default with a grant for each step. */
async function serving(
  alerts: Alerts,
  test: (
    post: (payload: unknown, secret?: string) => Promise<number>,
  ) => Promise<void>,
  flags = ["--steps-require-explicit-grant"],
): Promise<void> {
  const { repo } = alerts;
  const secret = join(repo.dir, "secret");
  await Deno.writeTextFile(secret, SECRET);
  const free = Deno.listen({ hostname: "127.0.0.1", port: 0 });
  const { port } = free.addr;
  free.close();
  const server = repo.start(
    ...["serve", "--host", "127.0.0.1", "--port", String(port)],
    ...["--auth-mode", "token", "--admins", "user:nobody"],
    ...flags,
    ...["--max-concurrent-webhook-runs", "8"],
    "--webhook",
    `/hooks/grafana:intake-grafana:@file=${secret}:generic:x-grafana-alerting-signature`,
  );
  try {
    const url = `http://127.0.0.1:${port}`;
    await until(
      "swamp serve is ready",
      () =>
        fetch(`${url}/ready`).then(async (response) => {
          await response.body?.cancel();
          return response.ok;
        }, () => false),
    );
    await test(async (payload, secret = SECRET) => {
      const body = JSON.stringify(payload);
      const response = await fetch(`${url}/hooks/grafana`, {
        method: "POST",
        headers: {
          "content-type": "application/json",
          "x-grafana-alerting-signature": await signature(body, secret),
        },
        body,
      });
      await response.body?.cancel();
      return response.status;
    });
  } finally {
    server.kill("SIGTERM");
    await server.status;
  }
}

Deno.test("signed webhooks become items, with only the README's grants", async () => {
  await onAlerts(["grafana"], async (alerts) => {
    const { repo } = alerts;
    for (const grant of await grants()) await repo.must(...grant);
    await serving(alerts, async (post) => {
      const hostile = grafana("hostile", { started: 100 }) as {
        alerts: { labels: Record<string, string> }[];
      };
      const text = "${{ vault.get('ops', 'key') }} ${{ 1 + 1 }}";
      hostile.alerts[0].labels.alertname = text;
      assertEquals(await post(hostile, "another secret"), 401);

      const signals = ["a", "b", "c"];
      const statuses = await Promise.all([
        post(hostile),
        ...signals.flatMap((signal) => [
          post(grafana(signal, { started: 100 })),
          post(grafana(signal, { started: 90 })),
        ]),
      ]);
      assert(statuses.every((status) => status === 200), String(statuses));

      const counts = async () => {
        const found: Record<string, unknown> = {};
        for (const item of await alerts.items()) {
          const summary = await alerts.summary(item).catch(() => undefined);
          const event = summary?.event as { signal: string } | undefined;
          if (event) found[event.signal] = summary?.count;
        }
        return found;
      };
      const wanted = { a: 2, b: 2, c: 2, hostile: 1 };
      await until("every event is on its item", async () => {
        const found = await counts();
        return Object.entries(wanted).every(([name, n]) => found[name] === n);
      });
      assertEquals(await counts(), wanted);
      const titles = await Promise.all(
        (await alerts.items()).map(async (item) =>
          (await repo.data(item, "item-main")).title
        ),
      );
      assert(titles.includes(text), JSON.stringify(titles));
    });
  });
});

Deno.test("without the grants a webhook run saves nothing", async () => {
  await onAlerts(["grafana"], async (alerts) => {
    const { repo } = alerts;
    await serving(alerts, async (post) => {
      assertEquals(await post(grafana("a", { started: 100 })), 200);
      await until("the run was refused", async () => {
        const runs = await repo.must(
          ...["workflow", "history", "search", "--json"],
        );
        return runs.includes('"failed"');
      });
      assertEquals(await alerts.items(), []);
      const found = JSON.parse(
        await repo.must("data", "query", 'specName == "intake"', "--json"),
      ) as { results: unknown[] };
      assertEquals(found.results, []);
    });
  });
});

Deno.test("by default a webhook run needs no grant", async () => {
  await onAlerts(["grafana"], async (alerts) => {
    await serving(alerts, async (post) => {
      assertEquals(await post(grafana("a", { started: 100 })), 200);
      await until("the event is on its item", async () => {
        const [item] = await alerts.items();
        if (!item) return false;
        const summary = await alerts.summary(item).catch(() => undefined);
        return summary?.count === 1;
      });
    }, []);
  });
});
