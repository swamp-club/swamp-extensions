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
import type { RunModelResult } from "../lib/context.ts";
import { model as plan } from "../../ledgers/plan/extensions/models/plan.ts";
import { assertMakerConformance, type MakerCase } from "./maker_conformance.ts";
import type { LedgerModel } from "./ledger_host.ts";

interface Call {
  definition: string;
  method: string;
  arguments?: Record<string, unknown>;
}
interface Context {
  runModel(call: Call): Promise<RunModelResult>;
  readResource(name: string): Promise<Record<string, unknown> | null>;
  initiatedBy: string;
}

/** The plan ledger with what swamp gives its methods changed. */
function broken(
  change: (context: Context) => Partial<Context>,
  after: (run: Promise<unknown>) => Promise<unknown> = (run) => run,
): LedgerModel {
  const { methods, ...rest } = plan as unknown as LedgerModel;
  return {
    ...rest,
    methods: Object.fromEntries(
      Object.entries(methods).map(([name, method]) => [name, {
        ...method,
        execute: (args: never, context: never) =>
          after(method.execute(
            args,
            { ...(context as Context), ...change(context) } as never,
          )),
      }]),
    ),
  };
}

const plans = (model: LedgerModel): MakerCase => ({
  model,
  ledger: "plan",
  kind: "plan",
  settings: { requiredSteps: [] },
  stricterSettings: { requiredSteps: ["rollback"] },
  badSettings: [{ settings: { unknown: 1 }, code: "settings_invalid" }],
  incompleteSettings: [{}],
  write: (version) => ({
    method: "write",
    arguments: {
      body: `Plan ${version}`,
      steps: [{ id: "build", text: "Build it" }],
    },
  }),
  isBlocked: ({ missing }) => (missing as string[]).length > 0,
});

const advancing = (
  context: Context,
  args: () => Promise<Record<string, unknown>>,
) => ({
  runModel: async (call: Call) =>
    await context.runModel(
      call.method === "advance"
        ? { ...call, arguments: { ...call.arguments, ...await args() } }
        : call,
    ),
});

const FLAWS: Record<string, [LedgerModel, string]> = {
  "numbers its versions": [
    broken((context) =>
      advancing(context, async () => {
        const index = await context.readResource("subjects-main");
        return { digest: `v${((index?.keys ?? []) as string[]).length + 1}` };
      })
    ),
    "version:",
  ],
  "starts a round every time": [
    broken((context) =>
      advancing(context, () => Promise.resolve({ newRound: true }))
    ),
    "version:",
  ],
  "dates them again": [
    broken((context) => ({
      runModel: (call) =>
        context.runModel(
          call.arguments?.judgedAt
            ? {
              ...call,
              arguments: {
                ...call.arguments,
                judgedAt: new Date().toISOString(),
              },
            }
            : call,
        ),
    })),
    "version:",
  ],
  "ignores the author": [
    broken(() => ({ initiatedBy: "user:somebody" })),
    "author:",
  ],
  "follows another run's settings": [
    broken((context) => ({
      readResource: (name) =>
        name === "settings-main"
          ? Promise.resolve(null)
          : context.readResource(name),
    })),
    "open:",
  ],
  "calls another ledger": [
    broken((context) => ({
      runModel: async (call) => {
        await context.runModel({ ...call, definition: "wi-1-findings" });
        return await context.runModel(call);
      },
    })),
    "lock order:",
  ],
  "hides a failed note": [
    broken(() => ({}), (run) =>
      run.catch((error) => {
        if (!String(error).includes("lock timeout")) throw error;
      })),
    "note failure:",
  ],
};

Deno.test("ledger@1: a ledger that makes its own versions passes", async () => {
  await assertMakerConformance(plans(plan as unknown as LedgerModel));
});

for (const [flaw, [model, rule]] of Object.entries(FLAWS)) {
  Deno.test(`ledger@1: one that makes versions and ${flaw} fails`, async () => {
    await assertRejects(
      () => assertMakerConformance(plans(model)),
      Error,
      rule,
    );
  });
}

Deno.test("ledger@1 of a maker: a repeat may change nothing, if it says so", async () => {
  await assertRejects(
    () =>
      assertMakerConformance({
        ...plans(plan as unknown as LedgerModel),
        repeats: true,
      }),
    Error,
    "repeat: an old version again changed something",
  );
});

Deno.test("ledger@1 of a maker: the method it names must be there", async () => {
  await assertRejects(
    () =>
      assertMakerConformance({
        ...plans(plan as unknown as LedgerModel),
        method: "record",
      }),
    Error,
    'methods: there is no "record"',
  );
});
