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
  type Repair,
  type WorkerContext,
  workerMethods,
  workerResources,
  WorkerSettings,
} from "../slot_lib/worker.ts";
import { parseSubject, subjectKey } from "../lib/subject.ts";
import { gitIn } from "./checker_conformance.ts";
import type { LedgerModel } from "./ledger_host.ts";

/** One way each for a worker to break `worker@1` or, at the end, `repair@1`. */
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
  | "lets cut-offs go on without end"
  | "follows the settings of each run"
  | RepairFlaw;
export type RepairFlaw =
  | "does not say that it can repair"
  | "calls the failed commit done"
  | "repairs without a budget"
  | "pays for a repair twice"
  | "repairs on half an answer"
  | "repairs what somebody else made"
  | "hides a failed repair"
  | "goes on after a limit"
  | "forgets a limit when it is refused"
  | "hides that no attempt is left"
  | "holds on to an old budget";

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

const refOf = async (subject: string) =>
  `refs/factory/work/${await subjectKey(parseSubject(subject))}`;
const repairedFile = async (dir: string, subject: string) =>
  `${await countOf(dir, subject)}-repaired`;

/** The kept commit for a plan, and what it repairs. */
async function madeIn(dir: string, subject: string, flaw?: Flaw) {
  const commit = await gitIn(
    dir,
    ...["for-each-ref", "--format=%(objectname)", await refOf(subject)],
  );
  const head = await gitIn(dir, "rev-parse", "HEAD");
  if (flaw === "repairs what somebody else made" && head !== commit) {
    return { commit: head };
  }
  if (!commit) return undefined;
  const text = await Deno.readTextFile(await repairedFile(dir, subject))
    .catch(() => undefined);
  const about: Repair["about"] | undefined = text && JSON.parse(text);
  return { commit, ...(about ? { repairs: about.commit, about } : {}) };
}

function performer(flaw?: Flaw) {
  return async (
    job: Job<Settings>,
    context: WorkerContext,
  ): Promise<Outcome> => {
    const { workspace: dir } = job;
    const { repair } = job;
    const paths = ["tracked.txt"];
    const made = await madeIn(dir, job.subject);
    const kept = made?.commit;
    if (
      kept && flaw !== "does it all again" &&
      (!repair || flaw === "calls the failed commit done")
    ) {
      return {
        ran: false,
        done: {
          commit: kept,
          parent: await gitIn(dir, "rev-parse", `${kept}^`),
          paths,
          ...(made.about ? { repairs: made.about } : {}),
        },
        earlier: {
          attempt: made.about ? 2 : 1,
          usage: { costUsd: COST },
        },
      };
    }
    if (
      flaw !== "counts no attempts" &&
      !(flaw === "lets cut-offs go on without end" &&
        job.settings.budget.cutOffs > 0) &&
      !(repair && flaw === "repairs without a budget")
    ) await job.requireStart();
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
    if (ends === "limited") {
      return {
        ...used,
        failed: "Too much today",
        limited: flaw !== "goes on after a limit",
      };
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
    if (repair) {
      await Deno.writeTextFile(
        await repairedFile(dir, job.subject),
        JSON.stringify(repair.about),
      );
    }
    await gitIn(dir, "update-ref", await refOf(job.subject), commit);
    const repairs = repair ? { repairs: repair.about } : {};
    return { ...used, done: { commit, parent, paths, ...repairs } };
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
    made: (dir, subject) => madeIn(dir, subject, flaw),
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
    case "does not say that it can repair":
      delete model.methods.state;
      break;
    case "forgets a limit when it is refused":
      wrap(["work"], (context) => ({
        ...context,
        readResource: async (name) => {
          const found = await context.readResource(name);
          if (name !== "last-main" || !found) return found;
          const { stopped: _, ...rest } = found;
          await context.writeResource("last", name, rest);
          return rest;
        },
      }));
      break;
    case "hides that no attempt is left":
      wrap(["state"], (context) => ({
        ...context,
        writeResource: (spec, name, data) =>
          context.writeResource(spec, name, { ...data, exhausted: "" }),
      }));
      break;
    case "holds on to an old budget":
      // Nothing is cleared before it is refused for another reason.
      wrap(["work"], (context) => ({
        ...context,
        readResource: async (name) => {
          const found = await context.readResource(name);
          if (name !== "last-main" || !found) return found;
          const { exhausted: _, ...rest } = found;
          return rest;
        },
      }));
      break;
    case "pays for a repair twice":
      // It takes the commit back when the item does not hear of it.
      wrap(["work"], (context) => ({
        ...context,
        runModel: async (options) => {
          const result = await context.runModel!(options);
          if (options.method === "advance" && !result.ok) {
            const dir = `${context.repoDir}/work/wi-1`;
            await gitIn(dir, "reset", "--quiet", "--hard", "HEAD^");
            const ref = await refOf(await currentPlan(context));
            await gitIn(dir, "update-ref", ref, "HEAD");
          }
          return result;
        },
      }));
      break;
    case "repairs on half an answer":
      wrap(["work"], (context) => ({
        ...context,
        runModel: (options) =>
          options.method === "blockers"
            ? Promise.resolve({
              ok: true,
              resources: [{
                name: "blockers-main",
                attributes: { blockers: [{ title: "Something" }] },
              }],
            })
            : context.runModel!(options),
      }));
      break;
    case "hides a failed repair":
      // As evidence of the work, in the place of the one that was good.
      wrap(["work"], (context) => ({
        ...context,
        writeResource: (spec, name, data) =>
          context.writeResource(
            spec,
            name,
            name.startsWith("repair-")
              ? { ...data, evidence: { kind: "work" } }
              : data,
          ),
        runModel: (options) =>
          context.runModel!(
            options.arguments?.kind === "repair"
              ? {
                ...options,
                arguments: { ...options.arguments, kind: "work" },
              }
              : options,
          ),
      }));
      break;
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
