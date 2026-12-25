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

import { assertRejects } from "@std/assert";
import { z } from "zod";
import { attributionFrom } from "../lib/by.ts";
import type { LedgerContext, RecordsContext } from "../lib/context.ts";
import {
  effectiveSettings,
  openSettings,
  PinnedSettingsSchema,
  repinSettings,
} from "../lib/settings.ts";
import {
  findUndelivered,
  ItemPrefix,
  type MappedEvent,
  resolveByHand,
  sourceResources,
  takeIn,
} from "../slot_lib/source.ts";
import { keeping } from "./kept.ts";
import type { LedgerModel } from "./ledger_host.ts";
import { assertSourceConformance } from "./source_conformance.ts";

type Flaw =
  | "takes a payload before it is opened"
  | "takes what it can read of a bad payload"
  | "counts a repeat again"
  | "keeps quiet about repeats"
  | "calls the item itself"
  | "has no window"
  | "believes whatever arrives last"
  | "opens an item for a resolution"
  | "numbers items as they come"
  | "forgets a person closed it"
  | "says it is done before it is"
  | "has an argument with a setting's name";

const SettingsSchema = z.object({
  items: ItemPrefix,
  windowMinutes: z.number().default(60),
}).strict();
const limits = { events: 200, text: 1000, fields: 8000 };
const Payload = z.object({
  list: z.array(z.looseObject({ id: z.string().optional() })),
});

/** A source for one sender, in code, with one thing wrong. */
function source(flaw?: Flaw): LedgerModel {
  const compile = (_: unknown, settings: unknown) => settings;
  let count = 0;
  const receive = async (
    { payload, delivery }: { payload?: unknown; delivery: string },
    given: LedgerContext,
  ) => {
    let context = given;
    if (
      flaw !== "takes a payload before it is opened" &&
      !await context.readResource("settings-main")
    ) throw new Error("Open it first");
    const { settings } = await effectiveSettings(context, SettingsSchema);
    let events = Payload.parse(payload).list as unknown as MappedEvent[];
    if (flaw === "takes what it can read of a bad payload") {
      events = events.filter(({ id }) => id);
    }
    if (events.some(({ id }) => !id)) throw new Error("An event has no id");
    if (flaw === "counts a repeat again") {
      events = events.map((event) => ({
        ...event,
        id: `${event.id}${++count}`,
      }));
    }
    if (flaw === "believes whatever arrives last") {
      events = events.map(({ at: _, ...event }) => event);
    }
    if (flaw === "opens an item for a resolution") {
      events = events.map((event) => ({ ...event, status: "firing" }));
    }
    if (flaw === "numbers items as they come") {
      events = events.map((event) => ({
        ...event,
        correlation: `${event.signal}${++count}`,
      }));
    }
    if (flaw === "calls the item itself") {
      await context.runModel?.({ definition: "wi-1", method: "show" });
    }
    if (flaw === "says it is done before it is") {
      // Remembers the call, not whether everything in it was saved.
      if (await context.readResource(`route-${delivery}`)) {
        return { dataHandles: [] };
      }
      await context.writeResource("route", `route-${delivery}`, {
        correlation: delivery,
        n: 1,
        from: 1,
      });
    }
    if (flaw === "keeps quiet about repeats") {
      const { writeResource } = context;
      context = {
        ...context,
        writeResource: (spec, name, data) =>
          writeResource(
            spec,
            name,
            spec === "delivery"
              ? {
                ...data,
                items: (data.items as { accepted: number }[]).filter((item) =>
                  item.accepted > 0
                ),
              }
              : data,
          ),
      };
    }
    return await takeIn(context, delivery, events, {
      prefix: settings.items,
      windowMinutes: flaw === "has no window" ? 1e9 : settings.windowMinutes,
      limits,
    });
  };
  return keeping({
    type: "@test/source",
    globalArguments: SettingsSchema,
    resources: {
      ...sourceResources,
      settings: { schema: PinnedSettingsSchema },
    },
    methods: {
      open: {
        arguments: z.object({}),
        execute: (_: never, context: LedgerContext) =>
          openSettings(
            context,
            SettingsSchema,
            compile,
            context.globalArgs,
            attributionFrom(context),
            false,
          ),
      },
      receive: {
        arguments: z.object({ payload: z.unknown(), delivery: z.string() }),
        execute: receive,
      },
      resolve: {
        arguments: z.object({
          item: z.string(),
          delivery: z.string(),
          ...(flaw === "has an argument with a setting's name"
            ? { windowMinutes: z.number().optional() }
            : {}),
        }),
        execute: async (
          { item, delivery }: { item: string; delivery: string },
          context: LedgerContext,
        ) => {
          if (flaw === "forgets a person closed it") {
            const stored = await context.readResource(`intake-${item}`);
            if (!stored) throw new Error("no such item");
            return await context.writeResource(
              "delivery",
              `delivery-${delivery}`,
              {
                delivery,
                items: [],
                accepted: 0,
                repeated: 0,
                unmatched: [],
                at: "",
              },
            );
          }
          return await resolveByHand(context, delivery, item);
        },
      },
      undelivered: {
        kind: "read",
        arguments: z.object({ delivery: z.string() }),
        execute: (
          { delivery }: { delivery: string },
          context: LedgerContext & RecordsContext,
        ) => findUndelivered(context, delivery, { minutes: 1440, limit: 50 }),
      },
      repin: {
        arguments: z.object({ settings: z.record(z.string(), z.unknown()) }),
        execute: (
          { settings }: { settings: Record<string, unknown> },
          context: LedgerContext,
        ) =>
          repinSettings(
            context,
            SettingsSchema,
            compile,
            settings,
            attributionFrom(context),
          ),
      },
    },
  } as unknown as LedgerModel);
}

const START = Date.parse("2026-01-01T00:00:00Z");

const check = (flaw?: Flaw) =>
  assertSourceConformance({
    model: source(flaw),
    settings: { items: "demo", windowMinutes: 60 },
    otherSettings: { items: "demo", windowMinutes: 5 },
    badSettings: [{}, { items: "Demo" }],
    payload: (events) => ({
      list: events.map(({ minute, ...event }) => ({
        ...event,
        at: new Date(START + minute * 60_000).toISOString(),
      })),
    }),
    badPayloads: [{
      list: [
        { id: "a", signal: "disk", status: "firing" },
        { signal: "disk", status: "firing" },
      ],
    }],
  });

Deno.test("source@1: a source written in code passes", () => check());

const FLAWS: Record<Flaw, string> = {
  "takes a payload before it is opened": "open: it took a payload",
  "takes what it can read of a bad payload": "refused:",
  "counts a repeat again": "repeat: the same event counted twice",
  "keeps quiet about repeats": "repeat: expected one item",
  "calls the item itself": "record: it called something",
  "has no window": "window: 61 minutes",
  "believes whatever arrives last": "window:",
  "opens an item for a resolution": "window:",
  "numbers items as they come": "repeat: expected one item",
  "forgets a person closed it": "resolve:",
  "says it is done before it is": "delivery: it saved no",
  "has an argument with a setting's name": "names:",
};
for (const [flaw, message] of Object.entries(FLAWS)) {
  Deno.test(`source@1: refuses one that ${flaw}`, async () => {
    await assertRejects(() => check(flaw as Flaw), Error, message);
  });
}
