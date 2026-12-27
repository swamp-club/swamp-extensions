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
import { CommitCopy } from "../slot_lib/commit_copy.ts";
import {
  type Answer,
  type CheckerContext,
  checkerResources,
  CheckerSettings,
  checkerSettings,
  requireExpected,
  runCheck,
} from "../slot_lib/checker.ts";
import { attributionFrom } from "../lib/by.ts";
import type { LedgerContext } from "../lib/context.ts";
import { effectiveSettings, keepSettings } from "../lib/settings.ts";
import { parseSubject } from "../lib/subject.ts";
import { keeping } from "./kept.ts";
import type { LedgerModel } from "./ledger_host.ts";

/** One way each for a checker to break `checker@1`. */
export type Flaw =
  | "accepts old settings after a repin"
  | "passes on error"
  | "keeps no run record"
  | "names no version"
  | "checks when opened"
  | "has no open"
  | "follows the settings of each run"
  | "does not say by which settings"
  | "checks the wrong commit"
  | "misses a commit that moves"
  | "checks the live folder"
  | "changes the live folder"
  | "records evidence first"
  | "proves a refused answer"
  | "calls an error evidence"
  | "carries on without evidence"
  | "does not say who"
  | "names findings anew"
  | "accepts any subject"
  | "skips without a trace"
  | "judges a changed file"
  | "checks an empty folder"
  | "needs its answers in full";

const Settings = z.object({
  ...CheckerSettings,
  answer: z.enum(["pass", "fail", "skipped", "error", "move", "look"]),
});
type Settings = z.infer<typeof Settings>;

async function work(settings: Settings, dir: string): Promise<Answer> {
  switch (settings.answer) {
    case "error":
      throw new Error("no such command");
    case "skipped":
      return { verdict: "skipped", reason: "nothing to check" };
    case "fail":
      return {
        verdict: "fail",
        findings: [{ rule: "bug", severity: "high", title: "A bug" }],
      };
    case "move":
      await Deno.writeTextFile(`${dir}/tracked.txt`, "moved\n");
      return { verdict: "pass" };
    case "look": {
      const text = await Deno.readTextFile(`${dir}/tracked.txt`);
      const extra = await Deno.stat(`${dir}/extra.txt`)
        .then(() => true, () => false);
      return text === "one\n" && !extra ? { verdict: "pass" } : {
        verdict: "fail",
        findings: [{ severity: "high", title: "Not the commit's files" }],
      };
    }
    case "pass":
      return { verdict: "pass" };
  }
}

/** The contract written out by hand, so that one part can be broken. */
async function rough(
  context: CheckerContext,
  subject: string,
  settings: Settings,
  settingsVersion: number,
  flaw?: Flaw,
): Promise<void> {
  const { kind, id, digest } = parseSubject(subject);
  const repoDir = context.repoDir!;
  const { workingDir } = settings;
  const dir = workingDir?.startsWith("/")
    ? workingDir
    : workingDir
    ? `${repoDir}/${workingDir}`
    : repoDir;
  const name = settings.verifier;
  const evidence = { kind: "check_run", name };
  const by = { kind: "rule", id: context.definition.name };
  const bind = async () => {
    if (
      flaw !== "checks an empty folder" && !workingDir?.startsWith("/")
    ) await Deno.stat(`${repoDir}/.swamp.yaml`);
    if (flaw !== "judges a changed file") {
      await requireExpected(
        flaw === "needs its answers in full"
          ? { ...context, queryData: undefined }
          : context,
        id,
        dir,
        settings.expectedFiles,
      );
    }
  };
  let answer: Answer;
  let copy: CommitCopy | undefined;
  try {
    await bind();
    if (kind === "commit" && flaw !== "checks the wrong commit") {
      copy = await CommitCopy.make(dir, digest);
    }
    const at = flaw === "checks the live folder" ? dir : copy?.dir ?? dir;
    answer = await work(settings, at);
    if (flaw === "checks the live folder" && settings.answer === "move") {
      await Deno.writeTextFile(`${dir}/tracked.txt`, "one\n");
      throw new Error("It moved");
    }
    if (flaw === "changes the live folder" && settings.answer === "move") {
      await Deno.writeTextFile(`${dir}/left`, "");
    }
    if (flaw !== "misses a commit that moves") {
      await copy?.requireUnchanged();
      await bind();
    }
  } catch (error) {
    answer = flaw === "passes on error"
      ? { verdict: "pass" }
      : { verdict: "error", reason: (error as Error).message };
  }
  await copy?.remove();
  if (flaw === "names findings anew") {
    answer = {
      ...answer,
      findings: answer.findings?.map((f) => ({
        ...f,
        rule: crypto.randomUUID(),
      })),
    };
  }
  if (flaw === "skips without a trace" && answer.verdict === "skipped") return;

  const record = async (ledger: string, args: Record<string, unknown>) => {
    const result = await context.runModel!({
      definition: `${id}-${ledger}`,
      method: "record",
      arguments: { subject, ...args },
    });
    if (!result.ok) throw new Error(result.error.message);
  };
  const publish = async ({ verdict, reason, findings = [] }: Answer) => {
    const said = { verdict, ...(reason ? { reason } : {}), findings };
    const who = flaw === "does not say who" ? {} : { by };
    if (flaw === "keeps no run record") {
      if (verdict !== "error") await record("evidence", evidence);
      await record("findings", { verifier: name, ...said, ...who });
      return;
    }
    const { version } = await context.writeResource("run", "run-1", {
      subject,
      evidence,
      ...said,
      ...who,
      bound: kind === "commit",
      ...(flaw === "does not say by which settings"
        ? {}
        : { details: { settingsVersion } }),
    });
    const receipt = {
      behavior: context.definition.name,
      name: "run-1",
      ...(flaw === "names no version" ? {} : { version }),
    };
    const prove = async () => {
      const looked = verdict === "pass" || verdict === "fail";
      const claims = flaw === "calls an error evidence" && verdict === "error";
      if (!looked && !claims) return;
      try {
        await record("evidence", { ...evidence, receipt });
      } catch (error) {
        if (flaw !== "carries on without evidence") throw error;
      }
    };
    if (flaw === "records evidence first") await prove();
    try {
      await record("findings", { verifier: name, receipt });
    } catch (error) {
      if (flaw === "proves a refused answer") await prove();
      throw error;
    }
    if (flaw !== "records evidence first") await prove();
  };
  try {
    await publish(answer);
  } catch (error) {
    try {
      await publish({ verdict: "error", reason: (error as Error).message });
    } catch (again) {
      if (flaw !== "accepts any subject") throw again;
    }
  }
}

/** A checker that does what its settings say, broken in one way if asked. */
export function testChecker(how: "shared" | "by hand" | Flaw): LedgerModel {
  const model: LedgerModel = {
    type: "@demo/checker",
    globalArguments: Settings,
    resources: {
      ...checkerResources,
      run: {
        ...checkerResources.run,
        // By hand, so that a flaw reaches the ledgers.
        ...(how === "shared"
          ? {}
          : { schema: z.record(z.string(), z.unknown()) }),
      },
    },
    methods: {
      ...checkerSettings(Settings),
      ...(how === "accepts old settings after a repin"
        ? {
          open: {
            arguments: z.object({}),
            execute: async (args: unknown, context: LedgerContext) => {
              const saved = await context.readResource("settings-main");
              if (Number(saved?.settingsVersion) > 1) return;
              await checkerSettings(Settings).open.execute(args, context);
            },
          },
        }
        : {}),
      ...(how === "checks when opened"
        ? {
          open: {
            arguments: z.object({}),
            execute: (_args: unknown, context: CheckerContext) =>
              context.writeResource("run", "run-0", {}),
          },
        }
        : {}),
      check: {
        arguments: z.object({ subject: z.string() }),
        execute: async (
          { subject }: { subject: string },
          context: CheckerContext,
        ) => {
          if (how !== "shared") {
            await keepSettings(context, Settings, attributionFrom(context));
            const { settings, settingsVersion } = await effectiveSettings(
              context,
              Settings,
            );
            await rough(
              context,
              subject,
              how === "follows the settings of each run"
                ? Settings.parse(context.globalArgs)
                : settings,
              settingsVersion,
              how === "by hand" ? undefined : how,
            );
            return;
          }
          await runCheck(context, subject, Settings, (settings) => ({
            by: { kind: "rule", version: "1" },
            work: (dir) => work(settings, dir),
          }));
        },
      },
    },
  };
  if (how === "has no open") delete model.methods.open;
  return keeping(model);
}
