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

import { assert, assertEquals, assertRejects } from "@std/assert";
import { parse } from "@std/yaml";
import { assertSourceConformance } from "../../../../_shared/testing/source_conformance.ts";
import { SlotHost } from "../../../../_shared/testing/slot_host.ts";
import { DeliverySchema, IntakeSchema } from "./_lib/factory_slot/source.ts";
import { model } from "./source_payload.ts";

const START = Date.parse("2026-01-01T00:00:00Z");
const at = (minute: number) => new Date(START + minute * 60_000).toISOString();

const SETTINGS = {
  items: "alert",
  events: "payload.alerts",
  eventId: "event.id",
  signalId: "event.signal",
  status: "event.status",
  at: "event.at",
  title: "event.title",
  windowMinutes: 60,
};

const alert = (more: Record<string, unknown> = {}) => ({
  id: "e1",
  signal: "disk",
  status: "firing",
  at: at(0),
  title: "Disk full",
  ...more,
});

function host(settings: Record<string, unknown> = {}) {
  const it = new SlotHost("alerts", {
    model,
    settings: { ...SETTINGS, ...settings },
  });
  const receive = async (payload: unknown, delivery = "d1") => {
    await it.run("receive", { payload, delivery });
    const taken = DeliverySchema.parse(
      it.records.get(`delivery-${delivery}`)?.attributes,
    );
    const intakes = taken.items.map(({ receipt }) =>
      IntakeSchema.parse(it.records.get(receipt.name)?.attributes)
    );
    return { ...taken, intakes, events: intakes.flatMap((i) => i.events) };
  };
  return { it, receive };
}

async function opened(settings: Record<string, unknown> = {}) {
  const made = host(settings);
  await made.it.run("open");
  return made;
}

Deno.test("source-payload: passes source@1", async () => {
  await assertSourceConformance({
    model,
    settings: SETTINGS,
    otherSettings: { ...SETTINGS, windowMinutes: 5 },
    badSettings: [
      {},
      { ...SETTINGS, items: "Alert" },
      { ...SETTINGS, items: "lease-x" },
      { ...SETTINGS, eventId: "event." },
      { ...SETTINGS, signalId: "other.id" },
      { ...SETTINGS, events: "event.alerts" },
      { ...SETTINGS, statuses: { up: "fine" } },
      { ...SETTINGS, unknown: true },
    ],
    payload: (events) => ({
      alerts: events.map(({ minute, ...event }) => ({
        title: "t",
        ...event,
        at: at(minute),
      })),
    }),
    badPayloads: [
      {},
      { alerts: "none" },
      ...[
        { id: undefined },
        { id: "" },
        { id: null },
        { id: {} },
        { signal: [] },
        { signal: [null, ""] },
        { signal: "__proto__" },
        { status: "unknown" },
        { status: "constructor" },
        { at: "yesterday" },
        { title: 7 },
      ].map((bad) => ({ alerts: [alert(), alert({ id: "e2", ...bad })] })),
    ],
  });
});

Deno.test("source-payload: a refusal names the event, not the sender's text", async () => {
  const { receive } = await opened();
  const error = await assertRejects(
    () => receive({ alerts: [alert(), alert({ status: "SECRET-WORD" })] }),
    Error,
  );
  assert(error.message.includes("event 2"), error.message);
  assert(!error.message.includes("SECRET-WORD"), error.message);
});

Deno.test("source-payload: text that looks like an expression stays text", async () => {
  const text = "${{ vault.get('ops', 'key') }}";
  const { receive } = await opened({ fields: { summary: "event.title" } });
  const { events: [event] } = await receive({
    alerts: [alert({ title: text })],
  });
  assertEquals(event.untrusted, {
    title: text,
    fields: { summary: text },
    cut: false,
  });
  // Swamp evaluates arguments that are not marked as data.
  const { payload } = model.methods.receive.arguments.shape;
  assertEquals(payload.meta()?.data, true);
});

Deno.test("source-payload: long text is cut, and too many events are refused", async () => {
  const limits = { events: 2, text: 10, fields: 60 };
  const { receive } = await opened({
    limits,
    fields: { labels: "event.labels" },
  });
  const one = async (more: Record<string, unknown>, delivery: string) => {
    const { events } = await receive(
      { alerts: [alert({ labels: {}, id: delivery, ...more })] },
      delivery,
    );
    return events.at(-1)!.untrusted;
  };
  assertEquals((await one({ title: "0123456789" }, "a")).cut, false);
  assertEquals(await one({ title: "0123456789x" }, "b"), {
    title: "0123456789",
    fields: { labels: {} },
    cut: true,
  });
  // An emoji is two units, and half of one is no text.
  assertEquals((await one({ title: "012345678😀" }, "c")).title, "012345678");
  assertEquals(
    await one({ labels: { a: ["0123456789x"] } }, "d"),
    {
      title: "Disk full",
      fields: { labels: { a: ["0123456789"] } },
      cut: true,
    },
  );
  const many = Object.fromEntries(
    Array.from({ length: 9 }, (_, i) => [`k${i}`, "0123456789"]),
  );
  assertEquals((await one({ labels: many }, "e")).fields, {});
  const three = [1, 2, 3].map((id) => alert({ id, labels: {} }));
  await assertRejects(() => receive({ alerts: three }), Error, "limit is 2");
});

Deno.test("source-payload: ids can be made of parts, and never run together", async () => {
  const { receive } = await opened({ signalId: "[event.a, event.b]" });
  const { items } = await receive({
    alerts: [["x", "yz"], ["xy", "z"], ["x", null]].map(([a, b], id) =>
      alert({ id, a, b })
    ),
  });
  assertEquals(items.length, 3);
});

Deno.test("source-payload: a time can be seconds or milliseconds, and never ahead", async () => {
  const { receive } = await opened();
  const { events } = await receive({
    alerts: [
      alert({ id: 1, at: START / 1000 }),
      alert({ id: 2, at: START + 60_000 }),
      alert({ id: 3, at: "2999-01-01T00:00:00Z" }),
    ],
  });
  assertEquals(events.slice(0, 2).map((e) => e.at), [at(0), at(1)]);
  assert(events[2].at <= new Date().toISOString());
});

Deno.test("source-payload: correlateBy puts signals on one item", async () => {
  const { receive } = await opened({ correlateBy: "event.service" });
  const pair = (status: string, id: string, minute: number) =>
    ["disk", "cpu"].map((signal) =>
      alert({ id: id + signal, signal, status, service: "db", at: at(minute) })
    );
  const first = await receive({ alerts: pair("firing", "a", 0) });
  assertEquals(first.items.length, 1);
  // One of two resolved: the item is still firing, so no window runs.
  const [disk, cpu] = pair("resolved", "b", 5);
  await receive({ alerts: [disk] }, "d2");
  const again = await receive(
    { alerts: [alert({ id: "c", service: "db", at: at(900) })] },
    "d3",
  );
  assertEquals(again.items[0].item, first.items[0].item);
  assertEquals(again.events.at(-1)?.reopened, false);
  await receive({ alerts: [{ ...cpu, at: at(901) }] }, "d4");
});

Deno.test("source-payload: two sources never share an item", async () => {
  const names = await Promise.all(["one", "two"].map(async (name) => {
    const it = new SlotHost(name, { model, settings: SETTINGS });
    await it.run("open");
    await it.run("receive", { payload: { alerts: [alert()] }, delivery: "d" });
    return [...it.records.keys()].find((key) => key.startsWith("intake-"));
  }));
  assert(names[0] !== names[1]);
});

/** The README's own settings, by the name in their first line. */
async function readmeSettings(name: string): Promise<Record<string, unknown>> {
  const text = await Deno.readTextFile(
    new URL("../../README.md", import.meta.url),
  );
  const block = [...text.matchAll(/^```yaml\n# (\S+)\n([\s\S]*?)^```$/gm)]
    .find(([, title]) => title === name);
  assert(block, `The README has no settings "${name}"`);
  return parse(block[2]) as Record<string, unknown>;
}

const shapes: Record<string, {
  fired: unknown;
  /** The same event as `fired`, sent again. */
  again: unknown;
  resolved: unknown;
  title: string;
}> = {
  grafana: {
    ...(() => {
      const send = (status: string, endsAt: string, values = 91) => ({
        receiver: "ops",
        status,
        groupKey: '{}:{alertname="DiskFull"}',
        alerts: [{
          status,
          labels: { alertname: "DiskFull", host: "db-1", max_priority: "p2" },
          annotations: { summary: "Disk is 91% full" },
          startsAt: "2026-01-01T00:00:00Z",
          endsAt,
          values: { A: values },
          fingerprint: "c6eadffa33fcdf37",
          generatorURL: "https://grafana.example/alerting/1",
        }],
      });
      return {
        fired: send("firing", "0001-01-01T00:00:00Z"),
        again: send("firing", "0001-01-01T00:00:00Z", 93),
        resolved: send("resolved", "2026-01-01T00:20:00Z"),
      };
    })(),
    title: "DiskFull",
  },
  axiom: {
    ...(() => {
      const send = (action: string, timestamp: string) => ({
        action,
        event: {
          monitorID: "mon_1",
          title: "Error rate",
          body: "Errors above 5%",
          timestamp,
          value: 7,
          groupKeys: ["service"],
          groupValues: ["api"],
        },
      });
      return {
        fired: send("Open", "2026-01-01T00:00:00Z"),
        again: send("Open", "2026-01-01T00:00:00Z"),
        resolved: send("Closed", "2026-01-01T00:20:00Z"),
      };
    })(),
    title: "Error rate",
  },
  gcp: {
    ...(() => {
      const send = (state: string, ended: number | null) => ({
        version: "1.2",
        incident: {
          incident_id: "0.abc",
          state,
          started_at: START / 1000,
          ended_at: ended,
          policy_name: "Serve unhealthy",
          summary: "Uptime check failed",
          url: "https://console.cloud.google.com/1",
        },
      });
      return {
        fired: send("open", null),
        again: send("open", null),
        resolved: send("closed", START / 1000 + 1200),
      };
    })(),
    title: "Serve unhealthy",
  },
};

for (
  const [name, { fired, again, resolved, title }] of Object.entries(shapes)
) {
  Deno.test(`source-payload: the README's ${name} settings read its payloads`, async () => {
    const it = new SlotHost(name, {
      model,
      settings: await readmeSettings(name),
    });
    await it.run("open");
    const send = async (payload: unknown, delivery: string) => {
      await it.run("receive", { payload, delivery });
      return DeliverySchema.parse(
        it.records.get(`delivery-${delivery}`)?.attributes,
      );
    };
    const first = await send(fired, "d1");
    assertEquals([first.items.length, first.accepted], [1, 1]);
    const repeat = await send(again, "d2");
    assertEquals([repeat.accepted, repeat.repeated], [0, 1]);
    const last = await send(resolved, "d3");
    assertEquals(last.items[0].item, first.items[0].item);
    const intake = IntakeSchema.parse(
      it.records.get(last.items[0].receipt.name)?.attributes,
    );
    assertEquals(
      Object.values(intake.signals).map((
        { status, at: when },
      ) => [status, when]),
      [["resolved", at(20)]],
    );
    assertEquals(intake.events[0].untrusted.title, title);
    assert(!intake.events[0].untrusted.cut);
  });
}

Deno.test("source-payload: remembers every event of the largest payload", async () => {
  const { receive } = await opened({
    limits: { events: 1000, text: 1000, fields: 8000 },
  });
  const payload = {
    alerts: Array.from({ length: 1000 }, (_, i) => alert({ id: `e${i}` })),
  };
  const first = await receive(payload, "d1");
  assertEquals([first.accepted, first.items.length], [1000, 1]);
  const again = await receive(payload, "d2");
  assertEquals([again.accepted, again.repeated], [0, 1000]);
});
