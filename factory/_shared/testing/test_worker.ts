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

import { z } from "npm:zod@4.6.7";
import {
  BudgetSettings,
  type Job,
  type Outcome,
  type WorkerContext,
  workerMethods,
  workerResources,
  WorkerSettings,
} from "../slot_lib/worker.ts";
import { parseSubject, subjectKey } from "../lib/subject.ts";
import { gitIn } from "./checker_conformance.ts";
import type { LedgerModel } from "./ledger_host.ts";

/** One way each for a worker to break `worker@1`. */
export type Flaw =
  | "has no tidy"
  | "works when opened"
  | "takes any plan"
  | "leaves its work uncommitted"
  | "hides who did it"
  | "hides what it cost"
  | "keeps its record to itself"
  | "does it all again"
  | "needs its answers in full"
  | "asks nobody for approval"
  | "works without a lease"
  | "commits after it lost the lease"
  | "commits what somebody left"
  | "calls a failure done"
  | "counts no attempts"
  | "forgets what swamp lost"
  | "follows the settings of each run";

const Settings = z.object({
  ...WorkerSettings,
  budget: z.object(BudgetSettings).strict(),
}).strict();
type Settings = z.infer<typeof Settings>;

export const COST = 0.5;

/** What the pretend agent does, and how often it was started. */
export const endsFile = (repoDir: string) => `${repoDir}/ends`;
export const startsFile = (repoDir: string) => `${repoDir}/starts`;

const countOf = async (dir: string, subject: string) =>
  `${dir}/.git/started-${await subjectKey(parseSubject(subject))}`;

function performer(flaw?: Flaw) {
  return async (
    job: Job<Settings>,
    context: WorkerContext,
  ): Promise<Outcome> => {
    const { workspace: dir } = job;
    const ref = `refs/factory/work/${await subjectKey(
      parseSubject(job.subject),
    )}`;
    const paths = ["tracked.txt"];
    const kept = await gitIn(
      dir,
      "for-each-ref",
      "--format=%(objectname)",
      ref,
    );
    if (kept && flaw !== "does it all again") {
      return {
        ran: false,
        done: {
          commit: kept,
          parent: await gitIn(dir, "rev-parse", `${kept}^`),
          paths,
        },
        earlier: { attempt: 1, usage: { costUsd: COST } },
      };
    }
    if (flaw !== "counts no attempts") await job.requireStart();
    if (
      flaw !== "commits what somebody left" &&
      await gitIn(dir, "status", "--porcelain")
    ) throw new Error("The workspace has changes");
    await Deno.writeTextFile(await countOf(dir, job.subject), `${job.attempt}`);
    const { repoDir } = context;
    await Deno.writeTextFile(startsFile(repoDir!), "x", { append: true });
    const used = {
      ran: true,
      ...(flaw === "hides what it cost" ? {} : { usage: { costUsd: COST } }),
    };
    const ends = await Deno.readTextFile(endsFile(repoDir!));
    if (ends === "fails" && flaw !== "calls a failure done") {
      return { ...used, failed: "It could not" };
    }
    if (flaw !== "commits after it lost the lease") {
      try {
        await job.requireLease();
      } catch (error) {
        return { ...used, failed: (error as Error).message };
      }
    }
    const parent = await gitIn(dir, "rev-parse", "HEAD");
    await Deno.writeTextFile(`${dir}/tracked.txt`, crypto.randomUUID());
    if (flaw === "leaves its work uncommitted") {
      return { ...used, done: { commit: parent, parent, paths } };
    }
    await gitIn(dir, "add", ".");
    await gitIn(dir, "commit", "--quiet", "--no-gpg-sign", "-m", "work");
    const commit = await gitIn(dir, "rev-parse", "HEAD");
    await gitIn(dir, "update-ref", ref, commit);
    return { ...used, done: { commit, parent, paths } };
  };
}

/** Changes what a method sees of swamp. */
function around(
  method: LedgerModel["methods"][string],
  change: (context: WorkerContext) => WorkerContext,
): LedgerModel["methods"][string] {
  return {
    ...method,
    execute: (args: never, context: never) =>
      method.execute(args, change(context) as never),
  };
}

/** A worker on the shared code, right or with one flaw. */
export function testWorker(flaw?: Flaw): LedgerModel {
  const { checks, ...methods } = workerMethods<Settings>({
    schema: Settings,
    version: "1",
    kind: "agent",
    started: async (dir, subject) =>
      flaw === "forgets what swamp lost" ? 0 : Number(
        await Deno.readTextFile(await countOf(dir, subject)).catch(() => 0),
      ),
    perform: performer(flaw),
    tidy: () => Promise.resolve(),
  });
  const model = {
    type: "@test/worker",
    globalArguments: Settings,
    resources: workerResources,
    checks,
    methods: { ...methods },
  } as unknown as LedgerModel;
  const wrap = (
    names: string[],
    change: (context: WorkerContext) => WorkerContext,
  ) => {
    for (const name of names) {
      model.methods[name] = around(model.methods[name], change);
    }
  };
  switch (flaw) {
    case "has no tidy":
      delete model.methods.tidy;
      break;
    case "works when opened":
      wrap(["open"], (context) => {
        context.runModel!({ definition: "wi-1", method: "show" });
        return context;
      });
      break;
    case "takes any plan": {
      // What it is asked for is always the current one.
      const { execute } = model.methods.work;
      model.methods.work = {
        ...model.methods.work,
        execute: async (_args: never, context: never) => {
          const plan = await currentPlan(context);
          return await execute({ subject: plan } as never, context);
        },
      };
      break;
    }
    case "hides who did it":
      wrap(["work"], (context) => ({
        ...context,
        writeResource: (spec, name, data) =>
          context.writeResource(spec, name, {
            ...data,
            ...(data.by ? { by: { kind: "person", id: "somebody" } } : {}),
          }),
      }));
      break;
    case "keeps its record to itself":
      wrap(["work"], (context) => ({
        ...context,
        runModel: (options) =>
          options.method === "record"
            ? Promise.resolve({ ok: true, resources: [] })
            : context.runModel!(options),
      }));
      break;
    case "asks nobody for approval":
      wrap(["work"], (context) => ({
        ...context,
        readResource: async (name) => {
          const found = await context.readResource(name);
          return name === SETTINGS && found
            ? {
              ...found,
              settings: {
                ...found.settings as Record<string, unknown>,
                approvedWhen: "true",
              },
            }
            : found;
        },
      }));
      break;
    case "needs its answers in full":
      wrap(["work"], (context) => ({
        ...context,
        queryData: () => Promise.resolve([]),
      }));
      break;
    case "works without a lease":
      wrap(["work"], (context) => ({
        ...context,
        runModel: async (options) => {
          if (options.definition !== "lease-wi-1") {
            return await context.runModel!(options);
          }
          const turn = {
            turn: 1,
            subject: await currentPlan(context),
            until: new Date(Date.now() + 3_600_000).toISOString(),
            workspace: { path: "work/wi-1" },
          };
          return {
            ok: true,
            resources: [
              { name: "view-main", attributes: { turns: [turn] } },
              { name: "lease-main", attributes: turn },
            ],
          };
        },
      }));
      break;
    case "follows the settings of each run":
      wrap(["work"], (context) => ({
        ...context,
        readResource: (name) =>
          name === SETTINGS
            ? Promise.resolve(null)
            : context.readResource(name),
      }));
      break;
  }
  return model;
}

const SETTINGS = "settings-main";

async function currentPlan(context: WorkerContext): Promise<string> {
  const shown = await context.runModel!({ definition: "wi-1", method: "show" });
  if (!shown.ok) throw new Error(shown.error.message);
  const { subjects } = shown.resources[0].attributes as {
    subjects: { plan: string };
  };
  return subjects.plan;
}
