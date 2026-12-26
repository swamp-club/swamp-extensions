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
import { model } from "../../slots/workspace-git/extensions/models/workspace_git.ts";
import { gitIn } from "./checker_conformance.ts";
import type { LedgerModel } from "./ledger_host.ts";
import {
  assertWorkspaceConformance,
  type WorkspaceCase,
} from "./workspace_conformance.ts";

/** What these need of the context that a method gets. */
interface Context {
  readonly repoDir: string;
  readonly globalArgs: { readonly remote: string };
  readonly runModel: (call: { method: string }) => Promise<unknown>;
  readResource(name: string): Promise<Record<string, unknown> | null>;
}
type Run = () => Promise<unknown>;
type Around = (
  run: (context?: Partial<Context>) => ReturnType<Run>,
  context: Context,
) => Promise<unknown>;

const pathIn = ({ repoDir }: Context) => `${repoDir}/work/wi-1`;
const working = model as unknown as LedgerModel;

/** The real filler, with one of its methods changed. */
function flawed(method: string, around: Around): WorkspaceCase {
  const real = working.methods[method];
  return {
    model: {
      ...working,
      methods: {
        ...working.methods,
        [method]: {
          ...real,
          execute: (args: never, context: never) =>
            around(
              (changes = {}) =>
                real.execute(
                  args,
                  { ...context as Context, ...changes } as never,
                ),
              context as Context,
            ),
        },
      },
    },
    settings: (common) => common,
  };
}

const FLAWS: Record<string, [WorkspaceCase, string]> = {
  "forces its push": [
    flawed("push", async (run, context) => {
      try {
        return await run();
      } catch (error) {
        const { commit } = await context.readResource("save-main") ?? {};
        const ref = "refs/heads/wi-1";
        if (String(error).includes("Somebody else pushed it")) {
          await gitIn(
            pathIn(context),
            ...["push", "--quiet", "--force"],
            ...[context.globalArgs.remote, `${commit}:${ref}`],
          );
        }
        throw error;
      }
    }),
    "force: what somebody pushed",
  ],
  "resets a workspace that is there": [
    flawed("prepare", async (run, context) => {
      const result = await run();
      await gitIn(pathIn(context), "reset", "--quiet", "--hard", "origin/main");
      return result;
    }),
    "reset: preparing it again",
  ],
  "removes what was not saved": [
    flawed("tidy", async (run, context) => {
      try {
        return await run();
      } catch (error) {
        if (String(error).includes("not saved")) {
          await Deno.remove(pathIn(context), { recursive: true });
        }
        throw error;
      }
    }),
    "tidy: a commit that was not saved must not be removed",
  ],
  "loses a worker's notes on another machine": [
    flawed("prepare", async (run, context) => {
      const result = await run();
      if (context.repoDir.endsWith("/two")) {
        await gitIn(
          pathIn(context),
          ...["update-ref", "-d", "refs/factory/started/plan-1"],
        );
      }
      return result;
    }),
    "elsewhere: it must have all that was saved",
  ],
  "keeps its push to itself": [
    flawed("push", (run, { runModel }) =>
      run({
        runModel: (call) =>
          call.method === "record"
            ? Promise.resolve({ ok: true, resources: [] })
            : runModel(call),
      })),
    "evidence: there must be a receipt",
  ],
  "calls a refused push done": [
    flawed("push", async (run) => {
      try {
        return await run();
      } catch {
        return { dataHandles: [] };
      }
    }),
    "subject: push must refuse",
  ],
  "makes a workspace before it asks": [
    flawed("prepare", async (run, context) => {
      await Deno.mkdir(pathIn(context), { recursive: true });
      return await run();
    }),
    "subject: a refused one must make nothing",
  ],
};

for (const [flaw, [test, message]] of Object.entries(FLAWS)) {
  Deno.test(`workspace@1: refuses a filler that ${flaw}`, async () => {
    await assertRejects(() => assertWorkspaceConformance(test), Error, message);
  });
}
