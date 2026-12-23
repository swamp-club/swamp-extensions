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
import { fromFileUrl } from "@std/path";
import { parse } from "@std/yaml";
import { Repo } from "./harness.ts";
import { openForDecision, question, SHUT } from "./process/decision_set_up.ts";

const METHOD = "@swamp/factory/decider-method";
const TRIAGE = { type: METHOD, name: "triage" };

/** The README's settings for Jev, sent to a server of the test's own. */
async function jevSettings(baseUrl: string) {
  const readme = await Deno.readTextFile(
    new URL("../slots/decider-method/README.md", import.meta.url),
  );
  const settings = parse(readme.match(/```yaml\n(questions:.*?)```/s)![1]) as {
    behavior: { settings: Record<string, unknown> };
  } & Record<string, unknown>;
  settings.behavior.settings = {
    ...settings.behavior.settings,
    baseUrl,
    maxRetries: 0,
  };
  return settings;
}

function answer(choice: string, probability = 0.94) {
  return Response.json({
    model: "jev-1.13.0",
    usage: { input_tokens: 10, output_tokens: 1 },
    answers: {
      answer: {
        type: "choice",
        choice,
        probabilities: { [choice]: probability, other: 1 - probability },
        confidence: 0.5,
      },
    },
  });
}

/** A server on this machine in place of TypeSafe's API, and a key for it. */
async function withServer(
  test: (
    baseUrl: string,
    replyWith: (reply: () => Response | Promise<Response>) => void,
  ) => Promise<void>,
): Promise<void> {
  let reply: () => Response | Promise<Response> = () => answer("yes");
  const server = Deno.serve(
    { hostname: "127.0.0.1", port: 0, onListen() {} },
    async (request) => {
      await request.body?.cancel();
      return reply();
    },
  );
  const before = Deno.env.get("TYPESAFE_API_KEY");
  Deno.env.set("TYPESAFE_API_KEY", "only-for-the-test");
  try {
    await test(`http://127.0.0.1:${server.addr.port}`, (next) => {
      reply = next;
    });
  } finally {
    if (before === undefined) Deno.env.delete("TYPESAFE_API_KEY");
    else Deno.env.set("TYPESAFE_API_KEY", before);
    await server.shutdown();
  }
}

Deno.test("decider-method asks the real typesafe-ai, and fails closed", async () => {
  await withServer((baseUrl, replyWith) =>
    Repo.with(async (repo) => {
      await repo.must(
        "extension",
        "source",
        "add",
        fromFileUrl(new URL("../../typesafe-ai", import.meta.url)),
      );
      const item = "demo-1";
      const ledger = `${item}-decision`;
      const decider = `${item}-triage`;
      const subject = await openForDecision(repo, item, [TRIAGE]);
      const settings = await jevSettings(baseUrl);
      await repo.runType(METHOD, "open", decider, settings);

      /** Asks again and says what the ledger holds of the decider's answer. */
      const ask = async (reply: () => Response | Promise<Response>) => {
        replyWith(reply);
        await repo.run(decider, "decide", { question, subject });
        await repo.run(ledger, "show");
        const { subjects } = await repo.data(ledger, "view-main") as {
          subjects: { entries: Record<string, unknown>[] }[];
        };
        return subjects[0].entries.at(-1)!;
      };
      const stands = async () => {
        await repo.run(ledger, "outcome", { question, subject });
        const { source, attempts, unanswered } = await repo.data(
          ledger,
          "outcome-main",
        );
        return [source, attempts, (unanswered as unknown[]).length];
      };
      const refusals: [string, () => Response | Promise<Response>][] = [
        ['answered "maybe"', () => answer("maybe")],
        ["500", () => new Response("down", { status: 500 })],
        [`"${decider}-called" choice:`, () => Response.json({ hello: 1 })],
      ];
      for (const [message, reply] of refusals) {
        const { answered, reason } = await ask(reply);
        assertEquals(answered, false, message);
        assert(
          String(reason).includes(message),
          `${message} not in: ${reason}`,
        );
        await repo.refused(item, "demo_automate", {}, SHUT);
      }

      // A short limit for this one only, since a busy machine is slow too.
      await repo.run(decider, "repin", {
        settings: { ...settings, timeoutSeconds: 1 },
      });
      const late = await ask(async () => {
        await new Promise((resolve) => setTimeout(resolve, 4000));
        return answer("yes");
      });
      assertEquals(late.answered, false);
      assertEquals(await stands(), ["none", 4, 1]);
      assert(String(late.reason).includes("no answer within 1 seconds"));
      await repo.refused(item, "demo_automate", {}, SHUT);
      await repo.run(decider, "repin", { settings });

      const entry = await ask(() => answer("yes"));
      assertEquals(
        [entry.outcome, entry.confidence, entry.scores, entry.by],
        ["yes", 0.94, { jev_confidence: 0.5 }, {
          kind: "agent",
          id: decider,
          model: "jev-1.13.0",
        }],
      );
      assertEquals(await stands(), ["decider", 5, 0]);
      await repo.run(item, "demo_automate");
    })
  );
});

Deno.test("another behavior decides through settings alone, and nobody can swap them", async () => {
  await Repo.with(async (repo) => {
    const item = "demo-1";
    const ledger = `${item}-decision`;
    const decider = `${item}-triage`;
    const subject = await openForDecision(repo, item, [TRIAGE]);
    const settings = {
      questions: {
        [question]: {
          ask: "Is it safe?",
          outcomes: { yes: "Low risk", no: "High risk" },
        },
      },
      behavior: { type: "@demo/classifier", settings: { riskyWord: "Fix" } },
      method: "rate",
      args: { text: 'item.title + " " + subject.kind' },
      resource: "risk",
      outcome: 'output.level == "LOW" ? "yes" : "no"',
      confidence: "output.certainty / 100.0",
    };
    const always = { ...settings, outcome: '"yes"', confidence: "1.0" };
    const outcomes = async () =>
      (await repo.summary(item, "decision", "plan")).outcomes;
    await repo.runType(METHOD, "open", decider, settings);
    await repo.run(decider, "decide", { question, subject });
    assertEquals(await outcomes(), { [question]: "no" });

    // The same decider by its type, with settings that always say yes, or
    // that call something else.
    for (
      const swapped of [always, {
        ...settings,
        behavior: { type: "@demo/classifier", settings: { riskyWord: "zzz" } },
      }]
    ) {
      await repo.runType(METHOD, "decide", decider, {
        ...swapped,
        question,
        subject,
      });
      assertEquals(await outcomes(), { [question]: "no" });
    }
    // Another one of the same type does not count.
    await repo.runType(METHOD, "decide", `${item}-other`, {
      ...always,
      question,
      subject,
    });
    assertEquals(await outcomes(), { [question]: "no" });
    const next = await repo.advance(item, "plan", "v2");
    await repo.run(`${item}-other`, "decide", { question, subject: next });
    assertEquals(
      [
        await outcomes(),
        (await repo.summary(item, "decision", "plan")).missing,
      ],
      [{}, [question]],
    );
    await repo.refused(item, "demo_automate", {}, SHUT);

    await repo.run(decider, "repin", {
      settings: {
        ...settings,
        behavior: {
          type: "@demo/classifier",
          settings: { riskyWord: "billing" },
        },
      },
    });
    await repo.run(decider, "decide", { question, subject: next });
    await repo.run(ledger, "outcome", { question, subject: next });
    const stands = await repo.data(ledger, "outcome-main");
    assertEquals([stands.outcome, stands.source], ["yes", "decider"]);
    await repo.run(item, "demo_automate");
  });
});
