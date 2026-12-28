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

import { ArgumentsSchema } from "./agent.ts";
import { unknownKeys } from "./agent_runner/provider_config.ts";
import { ClaudeConfigSchema } from "./agent_runner/providers/claude.ts";
import { CodexConfigSchema } from "./agent_runner/providers/codex.ts";

export const AGENT_RUNNER = "@swamp/agent-runner";

/** The settings of a lens that this looks at. */
export interface RunnerPart {
  readonly runner: string | {
    readonly type: string;
    readonly settings: Record<string, unknown>;
  };
  readonly reads?: "workingDir" | "machine";
}

/** A setting that would not do what whoever wrote it thinks. */
export interface Problem {
  readonly path: readonly string[];
  readonly message: string;
  /** Where it belongs, when it does something there. */
  readonly to?: readonly string[];
}

const ALWAYS = "take it out, since the lens always sets it itself";
const BESIDE = "take it out, and give it beside runner";
/** What the lens sends with every call, whatever a runner's settings say. */
const OURS: Readonly<Record<string, string>> = {
  prompt: BESIDE,
  model: BESIDE,
  reads: BESIDE,
  workingDir: BESIDE,
  readOnly: ALWAYS,
  persistSession: ALWAYS,
  sandbox: ALWAYS,
  outputSchema: ALWAYS,
  // What another session read could be in it.
  resumeSessionId: "take it out, since each review starts a session of its own",
};

const CONFIGS = {
  claude: ClaudeConfigSchema.shape,
  codex: CodexConfigSchema.shape,
};
/** Whether a setting could open more than the working directory. */
const mayOpen = (key: string, value: unknown) =>
  key === "allowedTools" || key === "sandbox" ||
  (key === "approvalPolicy" && value !== "never");

const isObject = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value);

/**
 * The settings of a lens's own runner that nothing would read, or that would
 * let its agent read more. Such a setting was once ignored, and a rule in the
 * wrong place held nothing.
 */
export function problemsOf({ runner, reads }: RunnerPart): Problem[] {
  if (typeof runner === "string") return [];
  const { type, settings } = runner;
  const at = (...path: string[]) => ["runner", "settings", ...path];
  const problems: Problem[] = Object.keys(settings).flatMap((key) =>
    Object.hasOwn(OURS, key)
      ? [{ path: at(key), message: OURS[key] }]
      : type === AGENT_RUNNER && !Object.hasOwn(ArgumentsSchema.shape, key)
      ? [{ path: at(key), message: `${AGENT_RUNNER} has no such setting` }]
      : []
  );
  if (type !== AGENT_RUNNER) return problems;

  const provider = settings.provider === "codex" ? "codex" : "claude";
  const other = provider === "codex" ? "claude" : "codex";
  const confined = reads !== "machine";
  const opens = (...path: string[]): Problem => ({
    path: at(...path),
    message:
      "take it out, since it lets the agent read more than workingDir, or set reads: machine beside runner",
  });
  const { additionalDirs, providerConfig: config } = settings;
  if (confined && Array.isArray(additionalDirs) && additionalDirs.length > 0) {
    problems.push(opens("additionalDirs"));
  }
  if (config === undefined) return problems;
  if (!isObject(config)) {
    return [...problems, {
      path: at("providerConfig"),
      message: `it must be an object with the key "${provider}"`,
    }];
  }
  for (const path of unknownKeys(config)) {
    const belongs = path.length === 1 &&
      Object.hasOwn(CONFIGS[provider], path[0]);
    problems.push({
      path: at("providerConfig", ...path),
      message: belongs
        ? `put it under "${provider}", since here it does nothing`
        : "nothing reads it",
      ...(belongs && !(confined && mayOpen(path[0], config[path[0]]))
        ? { to: at("providerConfig", provider, path[0]) }
        : {}),
    });
  }
  if (isObject(config[other])) {
    problems.push({
      path: at("providerConfig", other),
      message: `take it out, since this runner's provider is "${provider}"`,
    });
  }
  const mine = config[provider];
  if (confined && isObject(mine)) {
    for (const [key, value] of Object.entries(mine)) {
      if (Object.hasOwn(CONFIGS[provider], key) && mayOpen(key, value)) {
        problems.push(opens("providerConfig", provider, key));
      }
    }
  }
  return problems;
}

/** The settings without these problems. What belongs elsewhere is moved. */
export function repaired(
  settings: Record<string, unknown>,
  problems: readonly Problem[],
): Record<string, unknown> {
  const fixed = structuredClone(settings);
  const holder = (path: readonly string[]) =>
    path.slice(0, -1).reduce((inner, key) => {
      if (!isObject(inner[key])) inner[key] = {};
      return inner[key] as Record<string, unknown>;
    }, fixed);
  for (const { path, to } of problems) {
    const from = holder(path);
    const key = path[path.length - 1];
    if (to && !Object.hasOwn(holder(to), key)) holder(to)[key] = from[key];
    delete from[key];
  }
  return fixed;
}
