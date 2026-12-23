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
import { model as lease } from "../../ledgers/lease/extensions/models/lease.ts";
import type { ResourceHandle, RunModelResult } from "../lib/context.ts";
import type { LedgerModel } from "./ledger_host.ts";
import {
  assertResourceConformance,
  type ResourceCase,
} from "./resource_conformance.ts";

type Data = Record<string, unknown>;
interface Call {
  definition: string;
  method: string;
  arguments?: Data;
}
interface Context {
  runModel(call: Call): Promise<RunModelResult>;
  readResource(name: string): Promise<Data | null>;
  writeResource(
    spec: string,
    name: string,
    data: Data,
  ): Promise<ResourceHandle>;
  initiatedBy: string;
}

const whole = lease as unknown as LedgerModel;

/** The lease ledger with what swamp gives some of its methods changed. */
function broken(
  change: (context: Context) => Partial<Context>,
  only: string[] = Object.keys(whole.methods),
): LedgerModel {
  return {
    ...whole,
    methods: Object.fromEntries(
      Object.entries(whole.methods).map(([name, method]) => [name, {
        ...method,
        execute: (args: never, context: never) =>
          method.execute(
            args,
            {
              ...(context as Context),
              ...(only.includes(name) ? change(context) : {}),
            } as never,
          ),
      }]),
    ),
  };
}

/** The same with the last turn read as something else. */
const misread = (as: (turn: Data) => Data | null, ...only: string[]) =>
  broken((context) => ({
    readResource: async (name) => {
      const data = await context.readResource(name);
      return name === "lease-main" && data ? as(data) : data;
    },
  }), only);

const leases = (model: LedgerModel): ResourceCase => ({
  model,
  name: "lease-acme-42",
  settings: { breakWhen: "true" },
  minutes: 10,
  stricterSettings: { breakWhen: "false" },
  badSettings: [
    { settings: { breakWhen: "nobody" }, code: "rule_invalid" },
    { settings: { term: 20, maxHold: 10 }, code: "settings_invalid" },
  ],
});

const FLAWS: Record<string, [LedgerModel, string]> = {
  "lends it twice": [
    misread((turn) => ({ ...turn, until: turn.since }), "acquire"),
    "one holder:",
  ],
  "never lets go": [
    misread(
      (turn) => ({ ...turn, until: "2999-01-01T00:00:00.000Z" }),
      "acquire",
    ),
    "expired:",
  ],
  "forgets the number": [misread(() => null, "acquire"), "one holder:"],
  "tells nobody": [
    broken(() => ({
      runModel: () => Promise.resolve({ ok: true, resources: [] }),
    })),
    "note:",
  ],
  "ignores the author": [
    broken(() => ({ initiatedBy: "user:somebody" })),
    "author:",
  ],
  "hides a failed note": [
    broken((context) => ({
      runModel: async (call) => {
        await context.runModel(call);
        return { ok: true, resources: [] };
      },
    }), ["acquire"]),
    "note failure:",
  ],
  "renews for an old version": [
    broken((context) => ({
      runModel: async (call) => {
        await context.runModel(call);
        return { ok: true, resources: [] };
      },
    }), ["renew"]),
    "stale:",
  ],
  "follows another run's settings": [
    broken((context) => ({
      readResource: (name) =>
        name === "settings-main"
          ? Promise.resolve(null)
          : context.readResource(name),
    }), ["break"]),
    "kept:",
  ],
  "takes a run that was cut off for a holder": [
    misread(({ acquiring: _, ...turn }) => turn, "acquire"),
    "killed:",
  ],
  "pins settings when it is refused": [
    broken((context) => ({
      readResource: async (name) => {
        const data = await context.readResource(name);
        if (name === "lease-main" && !data) {
          await context.writeResource("settings", "settings-main", {
            by: { kind: "person", id: "tester" },
            verified: false,
            settingsVersion: 1,
            settings: { breakWhen: "true" },
            at: new Date().toISOString(),
          });
        }
        return data;
      },
    }), ["acquire"]),
    "refused:",
  ],
  "calls another ledger": [
    broken((context) => ({
      runModel: async (call) => {
        await context.runModel({ ...call, definition: "wi-1-findings" });
        return await context.runModel(call);
      },
    }), ["break"]),
    "lock order:",
  ],
  "needs the item to end": [
    {
      ...whole,
      methods: {
        ...whole.methods,
        release: {
          ...whole.methods.release,
          execute: async (args: never, context: never) => {
            const { subject } = args as { subject: string };
            const told = await (context as Context).runModel({
              definition: subject.split(/[:@]/)[1],
              method: "note",
              arguments: { source: "lease-acme-42", subject, summary: {} },
            });
            if (!told.ok && /no such/.test(told.error.message)) {
              throw new Error(told.error.message);
            }
            return await whole.methods.release.execute(args, context);
          },
        },
      },
    },
    "ending:",
  ],
};

Deno.test("resource@1: the lease ledger passes with the in-memory item", () =>
  assertResourceConformance(leases(whole)));

for (const [flaw, [model, rule]] of Object.entries(FLAWS)) {
  Deno.test(`resource@1: a ledger that ${flaw} fails`, async () => {
    await assertRejects(
      () => assertResourceConformance(leases(model)),
      Error,
      rule,
    );
  });
}
