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

import { join } from "jsr:@std/path@1.1.4";
import { detectPlatform } from "./agent_runner/platform.ts";
import { getProvider } from "./agent_runner/providers/registry.ts";
import { runAgent } from "./agent_runner/runner.ts";
import {
  type AgentUsage,
  GlobalArgsSchema,
  RunArgsSchema,
} from "./agent_runner/schemas.ts";
import { fetchCli, requireSignIn } from "./factory_slot/agent_cli.ts";
import { requireOwnFolder } from "./factory_slot/git_view.ts";

/**
 * Only ends a hang: the CLI is about 250 MB, which a slow line must still get
 * through. A download that sends nothing at all fails much sooner by itself.
 */
const FETCH_MINUTES = 30;

/** What agent-runner's `run` takes, as swamp gives it: settings and arguments. */
export const ArgumentsSchema = GlobalArgsSchema.extend(RunArgsSchema.shape)
  .strict();

export interface HereContext {
  readonly signal?: AbortSignal;
  readonly logger?:
    & { warning(message: string): void }
    & Partial<Record<"debug" | "info" | "error", (message: string) => void>>;
}

/** The parts of agent-runner's result that a review needs. */
export interface HereResult {
  readonly output: string;
  readonly exitCode: number;
  readonly usage?: AgentUsage;
  readonly capacityStop?: boolean;
  readonly stoppedBy?: string;
  readonly sandboxed: boolean;
  readonly reads?: "workingDir";
  readonly commandsFailed?: boolean;
}

/**
 * Does on this machine what agent-runner's `run` does where the repository is.
 * Swamp runs what a method calls there, also for a method on a remote worker,
 * and the files to review are here. No run of the agent is saved, so what it
 * used is in the check's details alone.
 */
export async function runHere(
  given: Record<string, unknown>,
  { signal = new AbortController().signal, logger }: HereContext,
): Promise<HereResult> {
  const parsed = ArgumentsSchema.safeParse(given);
  if (!parsed.success) {
    const [{ path, message }] = parsed.error.issues;
    throw new Error(
      `runner.settings are not usable: ${[...path, message].join(": ")}`,
    );
  }
  const args = parsed.data;
  const provider = getProvider(args.provider);
  const say = (level: "debug" | "info" | "warning" | "error") =>
  (
    message: string,
  ) => logger?.[level]?.(message);
  // Every review and worker of this user on the machine shares the CLIs in it.
  const cli = await requireOwnFolder();
  const binary = await fetchCli(args, cli, {
    signal,
    limit: {
      ms: FETCH_MINUTES * 60_000,
      reason: `took longer than ${FETCH_MINUTES} minutes`,
    },
  });
  await requireSignIn(args, binary, {
    platform: detectPlatform(),
    signal,
    warn: say("warning"),
  });
  // Codex writes its last message to a file, and reads the schema from one.
  const files = provider.writesFinalMessage
    ? await Deno.makeTempDir({ prefix: "factory-lens-" })
    : undefined;
  try {
    const outputPath = files ? join(files, "output.txt") : "";
    const outputSchemaPath = files && args.outputSchema
      ? join(files, "output-schema.json")
      : undefined;
    if (outputSchemaPath) {
      await Deno.writeTextFile(
        outputSchemaPath,
        JSON.stringify(args.outputSchema),
      );
    }
    const result = await runAgent({
      ...args,
      globalArgs: args,
      model: args.model ?? args.defaultModel,
      repoDir: cli,
      workingDir: args.workingDir ?? cli,
      additionalDirs: args.additionalDirs ?? [],
      outputPath,
      ...(outputSchemaPath ? { outputSchemaPath } : {}),
      providerConfig: args.providerConfig ?? {},
      logger: {
        debug: say("debug"),
        info: say("info"),
        warn: say("warning"),
        error: say("error"),
      },
      signal,
    });
    const last = outputPath
      ? await Deno.readTextFile(outputPath).catch(() => "")
      : "";
    const { stdout, exitCode, usage, capacityStop, stoppedBy, commandsFailed } =
      result;
    return {
      output: last || stdout,
      exitCode,
      ...(usage ? { usage } : {}),
      ...(capacityStop ? { capacityStop } : {}),
      ...(stoppedBy ? { stoppedBy } : {}),
      sandboxed: args.sandbox === "required",
      ...(args.reads ? { reads: args.reads } : {}),
      ...(commandsFailed ? { commandsFailed } : {}),
    };
  } finally {
    if (files) await Deno.remove(files, { recursive: true }).catch(() => {});
  }
}
