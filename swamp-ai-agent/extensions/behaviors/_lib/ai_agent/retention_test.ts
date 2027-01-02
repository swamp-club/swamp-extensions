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

import { assertEquals } from "jsr:@std/assert@1.0.19";
import EXAMPLES from "../../../apps/agent-chat/src/chat/kept_examples.json" with {
  type: "json",
};
import { settingsProblems, SettingsSchema } from "./config.ts";
import {
  isExpired,
  keptFor,
  timeLeft,
  traceTime,
  unexpired,
} from "./retention.ts";

const NOW = Date.UTC(2026, 11, 30);
const MINUTE = 60_000;
const DAY = 24 * 60 * MINUTE;

Deno.test("isExpired: at swamp's own end of each unit, and never without one", () => {
  // as swamp's `data gc` counts them
  for (
    const [lifetime, ms] of [
      ["1m", MINUTE],
      ["30m", 30 * MINUTE],
      ["12h", 12 * 60 * MINUTE],
      ["2d", 2 * DAY],
      ["1w", 7 * DAY],
      ["2mo", 60 * DAY],
      ["1y", 365 * DAY],
    ] as const
  ) {
    const old = (ms: number) => ({
      lifetime,
      createdAt: new Date(NOW - ms).toISOString(),
    });
    assertEquals(
      [ms - 1, ms, ms + 1].map((age) => isExpired(old(age), NOW)),
      [false, false, true],
      lifetime,
    );
  }
  for (
    const lifetime of ["infinite", "ephemeral", "job", "workflow", "", "9x"]
  ) {
    assertEquals(
      isExpired({ lifetime, createdAt: "2001-01-01T00:00:00Z" }, NOW),
      false,
      lifetime,
    );
  }
  assertEquals([isExpired({}, NOW), isExpired({ lifetime: "1m" }, NOW)], [
    false,
    false,
  ]);
});

Deno.test("unexpired: leaves out only those past their time", () => {
  const at = (name: string, minutes: number) => ({
    name,
    lifetime: "30m",
    createdAt: new Date(Date.now() - minutes * MINUTE).toISOString(),
  });
  assertEquals(
    unexpired([at("a", 29), at("b", 31), at("c", 1)]).map(({ name }) => name),
    ["a", "c"],
  );
});

Deno.test("keptFor: job and workflow only in a workflow's run, as nothing would ever remove them", () => {
  const run = { workflowId: "w", workflowRunId: "r" };
  for (const setting of ["job", "workflow"]) {
    assertEquals(keptFor(setting, run), { lifetime: setting, stored: true });
    for (
      const tags of [undefined, {}, { workflowId: "w" }, { workflowRunId: "r" }]
    ) {
      const { lifetime, stored } = keptFor(setting, tags);
      assertEquals([lifetime, stored], ["ephemeral", false]);
    }
  }
  assertEquals(keptFor("ephemeral", run).stored, false);
  assertEquals(keptFor("30m"), { lifetime: "30m", stored: true });
});

Deno.test("keepAnswersFor: takes a time or one of swamp's words, and no time of zero", () => {
  const takes = (keepAnswersFor: string) =>
    SettingsSchema.safeParse({
      instructions: "I",
      model: { provider: "anthropic", id: "m", apiKey: "k" },
      keepAnswersFor,
    }).success;
  assertEquals(
    ["1m", "12h", "30d", "2w", "6mo", "1y"].concat([
      "infinite",
      "ephemeral",
      "job",
      "workflow",
    ]).filter((one) => !takes(one)),
    [],
  );
  assertEquals(
    ["0m", "0h", "05m", "1", "m", "1s", "1M", " 1h", "1h\n", "Ephemeral", ""]
      .filter(takes),
    [],
  );
});

Deno.test("traceTime: its own time, and never longer than the answer's", () => {
  // the app tells the time before anybody asks, and has the same examples
  for (const { keepFor, answers, results } of EXAMPLES) {
    assertEquals(
      traceTime(keepFor, { lifetime: answers, stored: true }),
      results,
      `${keepFor} with ${answers}`,
    );
  }
  for (const lifetime of ["job", "workflow"] as const) {
    assertEquals(traceTime(undefined, { lifetime, stored: true }), lifetime);
  }
});

Deno.test("trace: takes a time from 30 minutes to a year, and fits how answers are kept", () => {
  const settings = (trace: unknown, keepAnswersFor = "30d") =>
    SettingsSchema.safeParse({
      model: { provider: "anthropic", id: "m", apiKey: "K" },
      instructions: "I",
      keepAnswersFor,
      trace,
    });
  for (const keepFor of ["30m", "12h", "1y", "365d"]) {
    assertEquals(settings({ toolResults: true, keepFor }).success, true);
  }
  for (
    const keepFor of [
      "29m",
      "366d",
      "2y",
      "infinite",
      "job",
      "ephemeral",
      "0d",
      "7",
    ]
  ) {
    assertEquals(settings({ toolResults: true, keepFor }).success, false);
  }
  assertEquals(settings({ results: true }).success, false);
  // what is used when it is left out must not show as somebody's choice
  assertEquals(settings({ toolResults: true }).data?.trace, {
    toolResults: true,
  });
  assertEquals(settings({}).data?.trace, { toolResults: false });
  const problems = (trace: unknown, keep: string) =>
    settingsProblems(settings(trace, keep).data!).length;
  assertEquals(problems({ toolResults: true }, "ephemeral"), 1);
  assertEquals(problems({ toolResults: false }, "ephemeral"), 0);
  for (const keep of ["job", "workflow"]) {
    assertEquals(problems({ toolResults: true }, keep), 0);
    assertEquals(problems({ toolResults: true, keepFor: "1d" }, keep), 1);
  }
});

Deno.test("timeLeft: what a record has left, in whole minutes", () => {
  const now = Date.parse("2027-01-02T00:00:00Z");
  const left = (lifetime: unknown, createdAt: unknown) =>
    timeLeft({ lifetime, createdAt }, now);
  assertEquals(left("infinite", "2020-01-01T00:00:00Z"), "infinite");
  assertEquals(left("30d", "2027-01-01T00:00:30Z"), "41760m");
  assertEquals(left("1h", "2027-01-01T23:00:30Z"), undefined);
  assertEquals(left("1h", "2020-01-01T00:00:00Z"), undefined);
  for (const odd of [undefined, "ephemeral", "job"]) {
    assertEquals(left(odd, "2027-01-01T00:00:00Z"), undefined);
  }
  assertEquals(left("1h", undefined), undefined);
});
