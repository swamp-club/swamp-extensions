// Generated from factory/_shared/slot_lib/ - do not edit this copy.
// Change the source, then run `deno task generate` in factory/_shared/.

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
import { attributionFrom, type By, BySchema } from "../factory/by.ts";
import type {
  InitiatorContext,
  ItemContext,
  LedgerContext,
  RecordsContext,
  ResourceHandle,
  WriteContext,
} from "../factory/context.ts";
import { FactoryError, withoutErrorCode } from "../factory/errors.ts";
import { kept } from "../factory/ledger.ts";
import {
  effectiveSettings,
  keepSettings,
  openSettings,
  PinnedSettingsSchema,
  repinSettings,
} from "../factory/settings.ts";
import {
  ledgerInstanceName,
  parseSubject,
  type Subject,
  subjectKey,
} from "../factory/subject.ts";
import { digestFiles, requireCommit } from "./binding.ts";

/** The most findings one answer keeps: every note and `show` reads them. */
export const MAX_FINDINGS = 200;
const MAX_REASON = 1000;

/** Settings every checker has. */
export const CheckerSettings = {
  verifier: z.string().regex(
    /^[a-z][a-z0-9_-]*$/,
    "lowercase letters, digits, underscores and hyphens",
  ).describe("The name the findings ledger's requiredVerifiers knows it by"),
  workingDir: z.string().min(1).optional().describe(
    "Where the work under review is. The swamp repository without it",
  ),
  bind: z.enum(["git", "none"]).default("none").describe(
    "git: the working directory must be at the subject's digest. Always so for a commit",
  ),
};

export const CheckFindingSchema = z.object({
  rule: z.string().min(1).optional(),
  severity: z.string().min(1),
  title: z.string().min(1),
  detail: z.string().optional(),
  location: z.object({
    path: z.string().min(1),
    line: z.number().int().min(1).optional(),
  }).optional(),
});
export type CheckFinding = z.infer<typeof CheckFindingSchema>;

/** What a checker found. */
export interface Answer {
  readonly verdict: "pass" | "fail" | "error" | "skipped";
  /** Needed for `error` and `skipped`. */
  readonly reason?: string;
  readonly findings?: readonly CheckFinding[];
  /** The model that answered, when it was one. */
  readonly model?: string;
  /** Anything else worth keeping: an exit code, usage. */
  readonly details?: Record<string, unknown>;
}

/** The record of one check. The ledgers read the answer from it. */
export const RunSchema = z.object({
  subject: z.string(),
  evidence: z.object({ kind: z.literal("check_run"), name: z.string() }),
  verdict: z.enum(["pass", "fail", "error", "skipped"]),
  reason: z.string().optional(),
  findings: z.array(CheckFindingSchema),
  by: BySchema,
  /** Whether the working directory was shown to hold the subject. */
  bound: z.boolean(),
  /** Files git does not track, which a commit says nothing about. */
  untracked: z.number().int().optional(),
  files: z.array(z.object({ path: z.string(), sha256: z.string() })).optional(),
  /** Always the settings version, and what the checker adds. */
  details: z.record(z.string(), z.unknown()).optional(),
});
type Run = z.infer<typeof RunSchema>;

/** What every checker saves. */
export const checkerResources = {
  run: {
    description: "One check of one subject, and what it found",
    schema: RunSchema,
    lifetime: "infinite" as const,
    garbageCollection: 20,
  },
  settings: kept("The settings in force", PinnedSettingsSchema),
};

export interface CheckerContext
  extends
    LedgerContext,
    ItemContext,
    InitiatorContext,
    RecordsContext,
    WriteContext {
  repoDir?: string;
  signal?: AbortSignal;
}

interface CommonSettings {
  readonly verifier: string;
  readonly workingDir?: string;
  readonly bind: "git" | "none";
}

/** One check, by the settings in force. */
export interface Check {
  /** What kind of thing the checker is, and its version. */
  readonly by: Pick<By, "kind" | "version" | "model">;
  /** The files it is told to read, relative to the working directory. */
  readonly files?: readonly string[];
  /** Worst first, to keep the worst when there are too many findings. */
  readonly severities?: readonly string[];
  work(workingDir: string): Promise<Answer>;
}

function messageOf(error: unknown): string {
  return error instanceof Error ? error.message : String(error);
}

function shortened(text: string): string {
  return text.length <= MAX_REASON ? text : `${text.slice(0, MAX_REASON)}...`;
}

function resolved(workingDir: string | undefined, repoDir = Deno.cwd()) {
  if (!workingDir) return repoDir;
  return workingDir.startsWith("/") ? workingDir : `${repoDir}/${workingDir}`;
}

/** Keeps the worst findings, and says how many it left out. */
function bounded(answer: Answer, severities: readonly string[]) {
  const found = answer.findings ?? [];
  if (found.length <= MAX_FINDINGS) {
    return { reason: answer.reason, findings: [...found] };
  }
  const rank = (severity: string) => {
    const at = severities.indexOf(severity);
    return at < 0 ? severities.length : at;
  };
  const left = `${found.length - MAX_FINDINGS} more findings were left out`;
  return {
    reason: answer.reason ? `${answer.reason}. ${left}` : left,
    findings: found.toSorted((a, b) => rank(a.severity) - rank(b.severity))
      .slice(0, MAX_FINDINGS),
  };
}

/** Does the work, with the subject held still around it. */
async function perform(
  check: Check,
  bind: CommonSettings["bind"],
  subject: Subject,
  dir: string,
): Promise<Omit<Run, "subject" | "evidence">> {
  const bound = subject.kind === "commit" || bind === "git";
  const look = async () => ({
    state: bound ? await requireCommit(dir, subject.digest) : undefined,
    files: await digestFiles(dir, check.files ?? []),
  });
  const before = await look();
  const answer = await check.work(dir);
  const after = await look();
  const moved = before.files.find((file, i) =>
    file.sha256 !== after.files[i].sha256
  );
  if (moved) throw new Error(`"${moved.path}" changed during the check`);
  const { reason, findings } = bounded(answer, check.severities ?? []);
  return {
    verdict: answer.verdict,
    ...(reason ? { reason: shortened(reason) } : {}),
    findings,
    by: {
      ...check.by,
      id: "",
      ...(answer.model ? { model: answer.model } : {}),
    },
    bound,
    ...(after.state ? { untracked: after.state.untracked } : {}),
    ...(after.files.length > 0 ? { files: after.files } : {}),
    ...(answer.details ? { details: answer.details } : {}),
  };
}

/**
 * The `open` and `repin` of every checker. Swamp lets a run by type bring
 * settings of its own, so a checker saves the ones it is opened with, or first
 * checks with, and follows only those.
 */
export function checkerSettings<S>(schema: z.ZodType<S>) {
  // A schema says all there is to say about a checker's settings.
  const compile = () => {};
  return {
    open: {
      description: "Create the checker and save its settings, without checking",
      arguments: z.object({}),
      execute: async (_args: unknown, context: LedgerContext) => {
        // These settings can't be left out, so it always finds and keeps them.
        await openSettings(
          context,
          schema,
          compile,
          context.globalArgs,
          attributionFrom(context),
          false,
        );
        return { dataHandles: [] };
      },
    },
    repin: {
      description: "Change the settings. Nothing checked before changes",
      arguments: z.object({ settings: z.record(z.string(), z.unknown()) }),
      execute: async (
        args: { settings: Record<string, unknown> },
        context: LedgerContext,
      ) => {
        await repinSettings(
          context,
          schema,
          compile,
          args.settings,
          attributionFrom(context),
        );
        return { dataHandles: [] };
      },
    },
  };
}

/** Saves the run, then has the ledgers copy it from there. */
async function publish(
  context: CheckerContext,
  subject: Subject,
  run: Run,
): Promise<ResourceHandle> {
  const name = `run-${await subjectKey(subject)}`;
  const handle = await context.writeResource("run", name, run);
  const { version } = handle;
  if (version === undefined) {
    throw new Error("swamp did not say which version of the run it saved");
  }
  const record = async (ledger: string, args: Record<string, unknown>) => {
    if (!context.runModel) {
      throw new FactoryError(
        "item_call_failed",
        "A checker must run where it can call the item's ledgers",
      );
    }
    const result = await context.runModel({
      definition: ledgerInstanceName(subject.id, ledger),
      method: "record",
      arguments: {
        subject: run.subject,
        receipt: { behavior: context.definition.name, name, version },
        ...args,
      },
    });
    if (!result.ok) throw new Error(result.error.message);
  };
  // First, so an answer findings refuses never leaves evidence of a check.
  await record("findings", { verifier: run.evidence.name });
  // An errored or skipped check looked at nothing, so it proves nothing.
  if (run.verdict === "pass" || run.verdict === "fail") {
    await record("evidence", run.evidence);
  }
  return handle;
}

/**
 * `checker@1`: checks a subject and records what came of it on the item's
 * ledgers. Whatever goes wrong becomes an `error`, never a pass. When not even
 * that can be recorded it throws, and the verifier stays missing.
 */
export async function runCheck<S extends CommonSettings>(
  context: CheckerContext,
  about: string,
  schema: z.ZodType<S>,
  checkBy: (settings: S) => Check,
): Promise<{ dataHandles: ResourceHandle[] }> {
  const subject = parseSubject(about);
  await keepSettings(context, schema, attributionFrom(context));
  const { settings, settingsVersion } = await effectiveSettings(
    context,
    schema,
  );
  const check = checkBy(settings);
  const base = {
    subject: about,
    evidence: { kind: "check_run" as const, name: settings.verifier },
  };
  const id = context.definition.name;
  const errored = (error: unknown): Run => ({
    ...base,
    verdict: "error",
    reason: shortened(withoutErrorCode(messageOf(error)) || "It failed"),
    findings: [],
    by: { ...check.by, id },
    bound: false,
    details: { settingsVersion },
  });
  let run: Run;
  try {
    const dir = resolved(settings.workingDir, context.repoDir);
    const result = await perform(check, settings.bind, subject, dir);
    run = {
      ...base,
      ...result,
      by: { ...result.by, id },
      details: { ...result.details, settingsVersion },
    };
  } catch (error) {
    run = errored(error);
  }
  try {
    return { dataHandles: [await publish(context, subject, run)] };
  } catch (error) {
    if (run.verdict === "error") throw error;
    return { dataHandles: [await publish(context, subject, errored(error))] };
  }
}
