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
import { parse, stringify } from "@std/yaml";
import { Repo, type Result, type Shared } from "./harness.ts";
import { question } from "./process/decision_set_up.ts";
import {
  block as outputBlock,
  Incidents,
  ITEM as INCIDENT,
} from "./process/output_set_up.ts";
import {
  block as sourceBlock,
  grafana,
  onAlerts,
} from "./process/source_set_up.ts";

const ITEM = "demo-1";
const RULES = "@swamp/factory/decider-rules";
const METHOD = "@swamp/factory/decider-method";
const PLAN = `${ITEM}-plan`;
const LEASE_TYPE = "@swamp/factory/lease";
const LEASE = `lease-${ITEM}`;

interface Workflow {
  trigger?: unknown;
  jobs: { steps: Record<string, unknown>[] }[];
}

/** The same workflow with every step on the worker. */
function onTheWorker(yaml: string): string {
  const { trigger: _, ...workflow } = parse(yaml) as Workflow;
  for (const step of workflow.jobs.flatMap(({ steps }) => steps)) {
    Object.assign(step, { labels: { role: "builder" }, writes: true });
  }
  return stringify(workflow);
}

/** Adds a workflow that runs one method on the worker. */
async function there(
  repo: Repo,
  name: string,
  behavior: string,
  methodName: string,
  inputs: Record<string, unknown> = {},
): Promise<void> {
  const task = { type: "behavior", behavior, methodName, inputs };
  const steps = [{ name, task }];
  await repo.workflow(
    name,
    onTheWorker(stringify({ jobs: [{ name, steps }] })),
  );
}

type Swamp = (...args: string[]) => Promise<Result>;

/**
 * Runs a method on the machine of the server. While it serves, the server alone
 * may write, so a local run would wait and be refused.
 */
async function here(
  run: Swamp,
  behavior: string,
  method: string,
  args: Record<string, unknown> = {},
): Promise<void> {
  const inputs = Object.entries(args).flatMap(([name, value]) => [
    "--input",
    `${name}:json=${JSON.stringify(value)}`,
  ]);
  const { ok, output } = await run(
    ...["behavior", "run", behavior, method],
    ...inputs,
  );
  assert(ok, output);
}

async function sha256(text: string): Promise<string> {
  const bytes = new TextEncoder().encode(text);
  const hash = new Uint8Array(await crypto.subtle.digest("SHA-256", bytes));
  return `sha256:${hash.toHex()}`;
}

/**
 * The local datastore, and whatever this variable names as a JSON list, such as
 * S3 and GCS emulators. See `output_clones_test.ts`.
 */
const datastores: [string, () => Shared | undefined][] = [
  ["", () => undefined],
  ...(JSON.parse(
    Deno.env.get("FACTORY_TEST_DATASTORES") ?? "[]",
  ) as Exclude<Shared, { path: string }>[]).map((
    { config, ...rest },
  ): [string, () => Shared] => [`, ${rest.type}`, () => ({
    ...rest,
    // One for each test, which must not see what the one before it left.
    config: { ...config, prefix: crypto.randomUUID() },
  })]),
];

for (const [place, ownShared] of datastores) {
  Deno.test(`on a remote worker: checks, decisions, plans and leases${place}`, async () => {
    await Repo.with(
      async (repo) => {
        const work = join(repo.dir, "work");
        await Deno.mkdir(work);
        await Deno.writeTextFile(join(work, "design.md"), "Do it.\n");
        await repo.create("@swamp/factory/item", ITEM, { leases: [LEASE] });
        await repo.run(ITEM, "open", { title: "Fix it" });
        await repo.create(LEASE_TYPE, LEASE);

        // The file must be the design the item has, and later it is not.
        const design = await repo.advance(
          ITEM,
          "design",
          await sha256("Do it.\n"),
        );
        await repo.create("@swamp/factory/findings", `${ITEM}-findings`);
        await repo.run(`${ITEM}-findings`, "open", {
          settings: { requiredVerifiers: { design: ["design-check"] } },
        });
        await repo.create("@swamp/factory/evidence", `${ITEM}-evidence`);
        await repo.run(`${ITEM}-evidence`, "open", {
          settings: {
            requiredEvidence: {
              design: [{ kind: "check_run", name: "design-check" }],
            },
          },
        });
        await repo.create("@swamp/factory/checker-command", "design-check", {
          verifier: "design-check",
          command: ["true"],
          workingDir: work,
          expectedFiles: { design: "design.md" },
        });

        const deciders = [RULES, { type: METHOD, name: "method" }];
        await repo.create("@swamp/factory/decision", `${ITEM}-decision`);
        await repo.run(`${ITEM}-decision`, "open", {
          settings: {
            questions: {
              design: {
                [question]: {
                  outcomes: ["yes", "no"],
                  deciders,
                  minConfidence: 0.9,
                },
              },
            },
          },
        });
        await repo.create(RULES, "rules", {
          questions: {
            [question]: [{
              name: "titled",
              outcome: "yes",
              when: { title: { check: 'item.title == "Fix it"' } },
            }],
          },
        });
        await repo.create(METHOD, "method", {
          questions: {
            [question]: {
              ask: "Is it safe?",
              outcomes: { yes: "Yes", no: "No" },
            },
          },
          behavior: {
            type: "@demo/classifier",
            settings: { riskyWord: "Fix" },
          },
          method: "rate",
          args: { text: "item.title" },
          resource: "risk",
          outcome: 'output.level == "LOW" ? "yes" : "no"',
          confidence: "output.certainty / 100.0",
        });

        await repo.create("@swamp/factory/plan", PLAN, { requiredSteps: [] });
        await repo.run(PLAN, "open", { settings: { requiredSteps: [] } });
        const steps = [{ id: "build", text: "Build it" }];

        await there(repo, "check", "design-check", "check", {
          subject: design,
        });
        for (const name of ["rules", "method"]) {
          await there(repo, `decide-${name}`, name, "decide", {
            question,
            subject: design,
          });
        }
        await there(repo, "write-one", PLAN, "write", { body: "One", steps });
        await there(repo, "write-two", PLAN, "write", { body: "Two", steps });
        await there(repo, "acquire", LEASE, "acquire", { subject: design });

        await repo.withRemote("role=builder", async (run) => {
          const go = async (workflow: string) => {
            const { ok, output } = await run("workflow", "run", workflow);
            assert(ok, output);
          };
          const checked = async () => {
            await go("check");
            const { verifiers } = await repo.summary(
              ITEM,
              "findings",
              "design",
            );
            return (verifiers as Record<string, string>)["design-check"];
          };
          assertEquals(await checked(), "pass");
          await Deno.writeTextFile(join(work, "design.md"), "Do more.\n");
          assertEquals(await checked(), "error");

          const answers = async () => {
            await here(run, `${ITEM}-decision`, "show");
            const { subjects } = await repo.data(
              `${ITEM}-decision`,
              "view-main",
            ) as {
              subjects: {
                entries: {
                  answered: boolean;
                  outcome: string;
                  reason?: string;
                }[];
              }[];
            };
            return subjects[0].entries.map(({ answered, outcome }) => [
              answered,
              outcome,
            ]);
          };
          await go("decide-rules");
          await go("decide-method");
          // The title has the risky word, so the classifier says no.
          assertEquals(await answers(), [[true, "yes"], [true, "no"]]);

          await go("write-one");
          await go("write-two");
          const { subject } = await repo.data(ITEM, "subject-plan");
          const note = await repo.data(ITEM, "note-plan-plan");
          assertEquals([note.subject, note.current], [subject, true]);
          assert(String(subject).endsWith("#2") && note.summary);

          await go("acquire");
          const held = await repo.summary(ITEM, LEASE, "design");
          assertEquals([held.held, held.turn], [true, 1]);

          // There is no repository there to write a file in.
          await here(run, PLAN, "repin", {
            settings: { requiredSteps: [], file: "plan.md" },
          });
          const refused = await run("workflow", "run", "write-one");
          assert(!refused.ok);
          assert(
            refused.output.includes("which is not here, as on a remote worker"),
            refused.output,
          );
          assertEquals(
            (await repo.data(ITEM, "subject-plan")).subject,
            subject,
          );
        });
      },
      undefined,
      ownShared(),
    );
  });

  Deno.test(`on a remote worker: an output posts once, then edits${place}`, async () => {
    await Incidents.with(
      "webhook",
      async (incidents) => {
        const { repo, discord } = incidents;
        await incidents.open(INCIDENT, "Disk full");
        await repo.workflow(
          "remote",
          onTheWorker(await outputBlock("outputs")),
        );
        await repo.withRemote("role=builder", async (run) => {
          const go = async () => {
            const { ok, output } = await run(
              ...["workflow", "run", "remote", "--input", `item=${INCIDENT}`],
            );
            assert(ok, output);
          };
          await go();
          await go();
          assertEquals(discord.asked, ["POST webhook"]);
          await here(run, INCIDENT, "incident_close");
          await go();
          assertEquals(discord.asked, ["POST webhook", "PATCH webhook"]);
          assertEquals(discord.messages.length, 1);
          assertEquals(
            (await incidents.note(INCIDENT)).state,
            "delivered",
          );
        });
      },
      {},
      ownShared(),
    );
  });

  Deno.test(`on a remote worker: signals open an item once and keep it current${place}`, async () => {
    await onAlerts(["grafana"], async (alerts) => {
      const { repo } = alerts;
      await repo.workflow("remote", onTheWorker(await sourceBlock("intake")));
      await repo.withRemote("role=builder", async (run) => {
        const send = async (payload: unknown) => {
          const { ok, output } = await run(
            ...["workflow", "run", "remote"],
            ...["--input", `payload:json=${JSON.stringify(payload)}`],
          );
          assert(ok, output);
        };
        await send(grafana("aaaa", { started: 9 }));
        const [item, ...others] = await alerts.items();
        assertEquals(others, []);
        assertEquals((await alerts.summary(item)).firing, 1);
        await send(grafana("aaaa", { started: 9, ended: 1 }));
        const { firing, count } = await alerts.summary(item);
        assertEquals([firing, count], [0, 2]);
        assertEquals(await alerts.items(), [item]);
      });
    }, ownShared());
  });
}
