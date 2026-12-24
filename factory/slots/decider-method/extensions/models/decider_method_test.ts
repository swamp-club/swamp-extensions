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
import {
  assert,
  assertEquals,
  assertRejects,
  assertStringIncludes,
} from "@std/assert";
import { parse } from "@std/yaml";
import type { z } from "zod";
import { assertDeciderConformance } from "../../../../_shared/testing/decider_conformance.ts";
import { DeciderHost } from "../../../../_shared/testing/decider_host.ts";
import { FakeItem } from "../../../../_shared/testing/fake_item.ts";
import {
  LedgerHost,
  type LedgerModel,
} from "../../../../_shared/testing/ledger_host.ts";
import type { Behavior } from "../../../../_shared/testing/slot_host.ts";
import {
  ChoiceArgsSchema,
  ChoiceResultSchema,
} from "../../../../../typesafe-ai/extensions/models/typesafe_ai.ts";
import {
  GlobalArgsSchema,
  RunArgsSchema,
  RunResultSchema,
} from "../../../../../agent-runner/extensions/models/_lib/schemas.ts";
import { errorCodeOf } from "./_lib/factory/errors.ts";
import { model } from "./decider_method.ts";

const decider = model as unknown as LedgerModel;
const question = "safe_to_automate";
const CALLED = "wi-1-decider-called";

/** The settings the README gives for a provider, so that they stay right. */
async function readmeSettings(
  provider: string,
): Promise<Record<string, unknown>> {
  const readme = await Deno.readTextFile(
    new URL("../../README.md", import.meta.url),
  );
  const found = [...readme.matchAll(/```yaml\n(.*?)```/gs)]
    .map(([, yaml]) => parse(yaml) as Record<string, unknown>)
    .find((settings) => JSON.stringify(settings).includes(provider));
  assert(found, `The README has no settings for ${provider}`);
  return found;
}

const JEV = await readmeSettings("@swamp/typesafe-ai");

/** Stands in for typesafe-ai, held to its own schemas. */
function jev(
  choice = "yes",
  probability = 0.94,
  seen: Record<string, unknown>[] = [],
): Record<string, Behavior> {
  return {
    [CALLED]: (method, args) => {
      assertEquals(method, "choice");
      const { baseUrl, timeoutMs, maxRetries, ...asked } = args;
      assertEquals([baseUrl, timeoutMs, maxRetries], [
        "https://api.typesafe.ai",
        10000,
        1,
      ]);
      const { state, instructions, criteria } = ChoiceArgsSchema.parse(asked);
      seen.push(asked);
      return Promise.resolve([{
        name: "choice-latest",
        specName: "choice",
        modelType: "@swamp/typesafe-ai",
        attributes: ChoiceResultSchema.parse({
          model: "jev-1.13.0",
          state,
          instructions,
          criteria,
          choice,
          probabilities: { [choice]: probability, other: 1 - probability },
          confidence: 0.5,
          usage: { input_tokens: 10, output_tokens: 1 },
          evaluatedAt: "2026-12-23T10:00:00.000Z",
        }),
      }]);
    },
  };
}

const fails = (message: string): Record<string, Behavior> => ({
  [CALLED]: () => Promise.reject(new Error(message)),
});

/** A behavior that saves these records and nothing else. */
const leaves = (
  ...records: { specName?: string; attributes: Record<string, unknown> }[]
): Record<string, Behavior> => ({
  [CALLED]: () =>
    Promise.resolve(
      records.map((record, index) => ({
        name: `record-${index}`,
        modelType: "@demo/any",
        ...record,
      })),
    ),
});

const PLAIN = {
  questions: { [question]: { ask: "Safe?", outcomes: { yes: "It is" } } },
  behavior: { type: "@demo/any" },
  method: "ask",
  outcome: "output.answer",
  confidence: "output.sure",
};
const SURE = { answer: "yes", sure: 0.9 };

function hostFor(
  settings: Record<string, unknown>,
  behaviors: Record<string, Behavior>,
) {
  return new DeciderHost({
    model: decider,
    question,
    outcomes: ["yes", "no"],
    settings,
    behaviors,
  });
}

/** What the decider's own record says about one plan. */
async function decide(
  settings: Record<string, unknown>,
  behaviors: Record<string, Behavior>,
) {
  const host = hostFor(settings, behaviors);
  await host.decide(await host.item.advance("plan", "v1"));
  return runOf(host);
}

function runOf(host: DeciderHost) {
  const run = [...host.records.values()].find(({ name }) =>
    name.startsWith("run-")
  );
  return run!.attributes as {
    outcome: string;
    reason?: string;
    confidence?: number;
    scores?: Record<string, number>;
    by: Record<string, unknown>;
    details?: Record<string, unknown>;
  };
}

Deno.test("decider-method: passes decider@1 with the README's settings for Jev", async () => {
  await assertDeciderConformance({
    model: decider,
    question,
    outcomes: ["yes", "no"],
    decides: { settings: JEV, behaviors: jev(), outcome: "yes" },
    swapped: { settings: { ...JEV, outcome: '"no"' }, outcome: "no" },
    cannot: {
      "an error": { settings: JEV, behaviors: fails("503") },
      "an answer that was not offered": {
        settings: JEV,
        behaviors: jev("maybe"),
      },
      "a timeout": {
        settings: { ...JEV, timeoutSeconds: 0.01 },
        behaviors: {
          [CALLED]: async () => {
            await new Promise((resolve) => setTimeout(resolve, 40));
            return [];
          },
        },
      },
    },
    asks: {
      "a model that says so": {
        settings: JEV,
        behaviors: jev("needs_person"),
      },
    },
    ai: {
      model: "jev-1.13.0",
      unsure: { settings: JEV, behaviors: jev("yes", 0.6) },
    },
  });
});

Deno.test("decider-method: the README's settings have an agent answer in one line", async () => {
  const settings = await readmeSettings("@swamp/agent-runner");
  let sent: z.infer<typeof RunArgsSchema> | undefined;
  /** What comes of it when the agent says this. */
  const says = async (output: string, exitCode = 0) => {
    const host = hostFor(settings, {
      [CALLED]: (method, { provider, version, auth, ...args }) => {
        assertEquals(method, "run");
        GlobalArgsSchema.parse({ provider, version, auth });
        sent = RunArgsSchema.parse(args);
        return Promise.resolve([{
          name: "run-1",
          specName: "runResult",
          modelType: "@swamp/agent-runner",
          attributes: RunResultSchema.parse({
            output,
            exitCode,
            usage: { model: "claude-haiku-5-5", costUsd: 0.01 },
          }),
        }]);
      },
    });
    await host.item.run("open", { title: "Fix it" });
    await host.decide(await host.item.advance("plan", "v1"), {
      body: "It is broken",
    });
    const { outcome, confidence, by } = runOf(host);
    return [outcome, confidence, by.model];
  };
  assertEquals(await says("yes 0.93\n"), ["yes", 0.93, "claude-haiku-5-5"]);
  assertEquals((await says("no 1")).slice(0, 2), ["no", 1]);
  for (const part of ["Fix it\nIt is broken", "\nno: It is risky", " 0.7"]) {
    assertStringIncludes(sent!.prompt, part);
  }
  assertEquals(
    [sent!.readOnly, sent!.sandbox, sent!.persistSession],
    [true, "required", false],
  );
  assert(sent!.timeLimitMinutes! * 60 < Number(settings.timeoutSeconds));
  for (
    const [output, exitCode] of [
      ["Sure: yes 0.93", 0],
      ["yes 0.93 because", 0],
      ["yes", 0],
      ["yes 7", 0],
      ["maybe 0.9", 0],
      ["", 0],
      ["yes 0.93", 1],
    ] as const
  ) {
    assertEquals((await says(output, exitCode))[0], "needs_person", output);
  }
});

Deno.test("decider-method: sends what the settings say and keeps where the answer is", async () => {
  const seen: Record<string, unknown>[] = [];
  const host = hostFor(JEV, jev("yes", 0.94, seen));
  await host.item.run("open", { title: "Fix it", fields: { lines: 3 } });
  await host.decide(await host.item.advance("plan", "v1"), { files: 2 });
  assertEquals(seen, [{
    state: {
      title: "Fix it",
      fields: { lines: 3 },
      notes: {},
      inputs: { files: 2 },
    },
    instructions: "Can this plan be carried out without a person watching?",
    criteria: (JEV.questions as Record<string, { outcomes: unknown }>)[question]
      .outcomes,
  }]);
  const { confidence, scores, by, details } = runOf(host);
  assertEquals([confidence, scores], [0.94, { jev_confidence: 0.5 }]);
  assertEquals(by, { kind: "agent", id: "wi-1-decider", model: "jev-1.13.0" });
  assertEquals(details, {
    settingsVersion: 1,
    called: {
      behavior: CALLED,
      type: "@swamp/typesafe-ai",
      method: "choice",
      record: "choice-latest",
      version: 1,
    },
  });
});

Deno.test("decider-method: CEL whole numbers reach the method as numbers", async () => {
  let sent: unknown;
  await decide({ ...PLAIN, args: { limits: '{"a": 1, "b": [2, 2.5]}' } }, {
    [CALLED]: (_method, args) => {
      sent = args;
      return Promise.resolve([]);
    },
  });
  assertEquals(sent, { limits: { a: 1, b: [2, 2.5] } });
});

Deno.test("decider-method: an answer it cannot use needs a person", async () => {
  const cases: [string, Record<string, unknown>, Record<string, Behavior>][] = [
    ["not one of yes", {}, leaves({ attributes: { answer: "ja", sure: 1 } })],
    ["not one of yes", {}, leaves({ attributes: { answer: 1, sure: 1 } })],
    ["No such key", {}, leaves({ attributes: { answer: "yes" } })],
    [
      '"confidence" gives no number',
      {},
      leaves({
        attributes: { answer: "yes", sure: null },
      }),
    ],
    ["not 0 to 1", {}, leaves({ attributes: { answer: "yes", sure: 94 } })],
    [
      '"model" gives no name',
      { model: "output.model" },
      leaves({
        attributes: { ...SURE, model: "" },
      }),
    ],
    [
      '"scores.x" gives no number',
      { scores: { x: "output.answer" } },
      leaves({
        attributes: SURE,
      }),
    ],
    [
      '"args.x" could not',
      { args: { x: "inputs.gone" } },
      leaves({
        attributes: SURE,
      }),
    ],
    ["it left none", {}, leaves()],
    ["no question", { questions: {} }, leaves({ attributes: SURE })],
  ];
  for (const [message, settings, behaviors] of cases) {
    const { outcome, reason = "" } = await decide(
      { ...PLAIN, ...settings },
      behaviors,
    );
    assertEquals(outcome, "needs_person", message);
    assert(reason.includes(message), `no "${message}" in: ${reason}`);
  }
});

Deno.test("decider-method: reads one record of the kind it is told", async () => {
  const two = leaves(
    { specName: "answer", attributes: SURE },
    { specName: "summary", attributes: { count: 1 } },
  );
  const unnamed = await decide(PLAIN, two);
  assertEquals(unnamed.outcome, "needs_person");
  assert(unnamed.reason?.includes("answer, summary. Name one kind"));
  const named = await decide({ ...PLAIN, resource: "answer" }, two);
  assertEquals([named.outcome, named.confidence], ["yes", 0.9]);
  const gone = await decide({ ...PLAIN, resource: "gone" }, two);
  assertEquals(gone.outcome, "needs_person");
});

Deno.test("decider-method: the method may ask for a person without a confidence", async () => {
  const { outcome, reason } = await decide(
    PLAIN,
    leaves({ attributes: { answer: "needs_person" } }),
  );
  assertEquals([outcome, reason], [
    "needs_person",
    `"${CALLED}" asks for a person`,
  ]);
});

Deno.test("decider-method: calls a behavior you made by its name", async () => {
  const { outcome, by, details } = await decide(
    { ...PLAIN, behavior: "shared-ai" },
    { "shared-ai": leaves({ attributes: SURE })[CALLED] },
  );
  assertEquals(outcome, "yes");
  assertEquals(by, { kind: "agent", id: "wi-1-decider" });
  assertEquals((details?.called as { behavior: string }).behavior, "shared-ai");
});

Deno.test("decider-method: a run cannot bring its own settings", async () => {
  const no = leaves({ attributes: { answer: "no", sure: 0.9 } })[CALLED];
  const yes = leaves({ attributes: SURE })[CALLED];
  const mine = {
    ...PLAIN,
    questions: {
      [question]: { ask: "Safe?", outcomes: { yes: "It is", no: "Not" } },
    },
    behavior: "honest",
  };
  const others = [
    { ...mine, behavior: "eager" },
    { ...mine, outcome: '"yes"', confidence: "1.0" },
  ];
  for (const opened of [true, false]) {
    const host = hostFor(mine, { honest: no, eager: yes });
    let subject = await host.item.advance("plan", "v1");
    // Without open, the first decide saves them.
    if (opened) await host.run("open");
    else await host.decide(subject);
    for (const settings of others) {
      host.settings = settings;
      const error = await assertRejects(() => host.run("open"), Error);
      assertEquals(errorCodeOf(error.message), "already_open");
      await host.decide(subject);
      assertEquals(await host.outcome(subject), "no");
    }
    assert(!host.called.includes("eager.ask"));

    await host.run("repin", { settings: others[0] });
    await host.decide(subject);
    // It said something else about this version before.
    assertEquals(await host.outcome(subject), "needs_person");
    subject = await host.item.advance("plan", "v2");
    await host.decide(subject);
    assertEquals(await host.outcome(subject), "yes");
    assertEquals(runOf(host).details?.settingsVersion, 2);
    // A stage that brings the settings from before must stop.
    host.settings = mine;
    const error = await assertRejects(() => host.run("open"), Error);
    assertEquals(errorCodeOf(error.message), "already_open");
    await host.decide(subject);
    assertEquals(await host.outcome(subject), "yes");
  }
});

Deno.test("decider-method: refuses settings that could never work", async () => {
  const errors = (settings: Record<string, unknown>) =>
    new LedgerHost(decider, "wi-1-decider", settings, new FakeItem("wi-1"))
      .checkErrors();
  assertEquals(await errors(JEV), []);
  assertEquals(await errors(await readmeSettings("rote")), []);
  const own = (settings: Record<string, unknown>) => ({
    behavior: { type: "@demo/any", settings },
  });
  for (
    const bad of [
      { outcome: "answer.choice" },
      { outcome: "output." },
      { args: { state: "output.x" } },
      { scores: { x: "item.title" } },
      { confidence: undefined },
      { timeoutSeconds: 0 },
      { questions: { [question]: { ask: "Safe?", outcomes: {} } } },
      { args: { apiKey: '"sk-1"' } },
      own({ apiKey: "sk-1" }),
      own({ http: [{ accessToken: "t" }] }),
      own({ secretAccessKey: "k" }),
      own({ private_key: "k" }),
      own({ credentials: { user: "u" } }),
      { extra: true },
    ]
  ) {
    assertEquals(
      (await errors({ ...PLAIN, ...bad })).length > 0,
      true,
      JSON.stringify(bad),
    );
  }
  // Names the variable that holds a key, which is no secret.
  assertEquals(
    await errors({
      ...PLAIN,
      ...own({ apiKeyEnvVar: "MY_KEY", maxTokens: 5 }),
    }),
    [],
  );
});
