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
import { assertEquals, assertRejects } from "@std/assert";
import { z } from "zod";
import type { LedgerContext } from "../lib/context.ts";
import { kept } from "../lib/ledger.ts";
import {
  effectiveSettings,
  openSettings,
  PinnedSettingsSchema,
  repinSettings,
  SETTINGS_NAME,
} from "../lib/settings.ts";
import { attributionFrom } from "../lib/by.ts";
import {
  type Answer,
  DeliverArguments,
  type Desired,
  outputResources,
  runDeliver,
  type Target,
} from "../slot_lib/output.ts";
import { keeping } from "./kept.ts";
import type { LedgerModel } from "./ledger_host.ts";
import {
  type Asked,
  assertOutputConformance,
  type OutputCase,
  OutputHost,
  Outside,
  type OutsideReply,
} from "./output_conformance.ts";

const outsides = new Map<string, Outside>();
const SettingsSchema = z.object({
  target: z.string().min(1),
  whenUnsure: z.enum(["find", "resend", "person"]),
}).strict();

/** Ways to get it wrong, each of which the suite must notice. */
type Mistake =
  | "opens nothing"
  | "follows the run's settings"
  | "makes another when find fails"
  | "resends when a person should look"
  | "hides a refusal"
  | "forgets that it may have landed"
  | "throws on a failure"
  | "keeps the old id"
  | "ignores the wait"
  | "takes a denial for gone"
  | "finds one and does not say which"
  | "needs its answers in full";

function target(
  { target, whenUnsure }: z.infer<typeof SettingsSchema>,
  mistake?: Mistake,
): Target {
  const outside = outsides.get(target)!;
  const answer = (
    asked: Asked,
    reply: OutsideReply,
    old?: string,
  ): Answer => {
    const mayHaveLanded = mistake !== "forgets that it may have landed";
    if (reply.isLost) {
      return { is: "later", reason: "no reply", mayHaveLanded };
    }
    if (reply.status === 200) {
      if (asked === "find" && !reply.id) return { is: "none" };
      if (
        asked === "find" && mistake === "finds one and does not say which"
      ) return { is: "done" };
      return { is: "done", id: old ?? reply.id };
    }
    const reason = `status ${reply.status}`;
    if (mistake === "throws on a failure" && reply.status !== 404) {
      throw new Error(reason);
    }
    if (asked === "find" && mistake === "makes another when find fails") {
      return { is: "none" };
    }
    if (reply.status === 404) return { is: "gone" };
    if (reply.status === 403) {
      if (mistake === "takes a denial for gone") return { is: "gone" };
      return mistake === "hides a refusal"
        ? { is: "done", id: old }
        : { is: "refused", reason };
    }
    return {
      is: "later",
      reason,
      ...(mistake === "ignores the wait" ? {} : { seconds: reply.seconds }),
      mayHaveLanded: reply.status !== 429,
    };
  };
  const given = ({ content, marker }: Desired) => ({
    text: String(content.text),
    marker,
  });
  const ask = async (asked: Asked, desired: Desired, id?: string) =>
    answer(
      asked,
      await outside.handle(asked, { ...given(desired), id }),
      mistake === "keeps the old id" ? "object-1" : id,
    );
  return {
    requestSeconds: 1,
    create: (desired) => ask("create", desired),
    update: (desired, id) => ask("update", desired, id),
    ...(whenUnsure === "find"
      ? { find: (desired: Desired) => ask("find", desired) }
      : {
        whenUnsure: mistake === "resends when a person should look"
          ? "resend" as const
          : whenUnsure,
      }),
  };
}

function output(mistake?: Mistake): LedgerModel {
  const compile = () => {};
  return keeping({
    type: "@test/output",
    globalArguments: SettingsSchema,
    resources: {
      ...outputResources,
      settings: kept("The settings in force", PinnedSettingsSchema),
    },
    methods: {
      open: {
        arguments: z.object({}),
        execute: (_args: never, context: LedgerContext) =>
          openSettings(
            context,
            SettingsSchema,
            compile,
            context.globalArgs,
            attributionFrom(context),
            false,
          ),
      },
      deliver: {
        arguments: DeliverArguments,
        execute: async (
          args: DeliverArguments,
          context: LedgerContext,
        ) => {
          if (
            mistake !== "opens nothing" &&
            !await context.readResource(SETTINGS_NAME)
          ) throw new Error("Open it first");
          const { settings } = await effectiveSettings(context, SettingsSchema);
          const used = mistake === "follows the run's settings"
            ? SettingsSchema.parse(context.globalArgs)
            : settings;
          return await runDeliver(
            mistake === "needs its answers in full"
              ? { ...context, queryData: undefined }
              : context,
            args,
            target(used, mistake),
          );
        },
      },
      repin: {
        arguments: z.object({ settings: z.record(z.string(), z.unknown()) }),
        execute: (
          args: { settings: Record<string, unknown> },
          context: LedgerContext,
        ) =>
          repinSettings(
            context,
            SettingsSchema,
            compile,
            args.settings,
            attributionFrom(context),
          ),
      },
    },
  } as unknown as LedgerModel);
}

function named(outside: Outside): string {
  const name = crypto.randomUUID();
  outsides.set(name, outside);
  return name;
}

const caseOf = (mistake?: Mistake): OutputCase => ({
  model: output(mistake),
  settings: (outside, whenUnsure) => ({ target: named(outside), whenUnsure }),
  otherSettings: (outside) => ({ target: named(outside), whenUnsure: "find" }),
  badSettings: [{ target: "x", whenUnsure: "guess" }],
});

Deno.test("output@1: accepts an output that keeps the contract", async () => {
  await assertOutputConformance(caseOf());
});

const MISTAKES: Record<Mistake, string> = {
  "opens nothing": "open:",
  "follows the run's settings": "pinned:",
  "makes another when find fails": "failure:",
  "resends when a person should look": "unsure: person",
  "hides a refusal": "refused:",
  "forgets that it may have landed": "unsure: resend",
  "throws on a failure": "status 429",
  "keeps the old id": "gone:",
  "ignores the wait": "failure: the wait",
  "takes a denial for gone": "refused:",
  "finds one and does not say which": "found",
  "needs its answers in full": "cannot be read here",
};
for (const [mistake, rule] of Object.entries(MISTAKES)) {
  Deno.test(`output@1: refuses an output that ${mistake}`, async () => {
    await assertRejects(
      () => assertOutputConformance(caseOf(mistake as Mistake)),
      Error,
      rule,
    );
  });
}

Deno.test("runDeliver: a find that does not say which one it found makes no other", async () => {
  const { model, settings } = caseOf("finds one and does not say which");
  const outside = new Outside();
  const open = async () => {
    const host = new OutputHost(model, settings(outside, "find"));
    await host.openItem("one");
    await host.want("one");
    await host.run("open");
    return host;
  };
  const first = await open();
  // The object is made and the reply is lost.
  outside.faults.push("lost");
  assertEquals((await first.deliver()).result, "failed");
  // Another clone, which heard nothing of that and is sure of itself.
  const other = await open();
  other.outputs.itemId = first.outputs.itemId;
  await other.want("two");
  first.wait();
  for (const host of [first, other]) {
    assertEquals((await host.deliver()).result, "refused");
    assertEquals(host.note().state, "stuck");
    assertEquals(host.note().unsure, true);
    assertEquals(outside.texts(), ["one"]);
  }
  assertEquals(outside.asked, ["find", "create", "find", "find"]);
});
