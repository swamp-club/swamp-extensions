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
import { EffortSchema } from "./agent_runner/schemas.ts";
import { FactoryError } from "./factory/errors.ts";
import { BudgetSettings, WorkerSettings } from "./factory_slot/worker.ts";
import { couldReach, InputSchema, PatternSchema } from "./scope.ts";

const AgentSchema = z.object({
  provider: z.enum(["claude", "codex"]).default("claude"),
  version: z.string().regex(/^[a-zA-Z0-9._-]+$/).describe(
    "The CLI version to install and use. Claude Code needs 2.1.223 or later",
  ),
  auth: z.enum(["apiKey", "cli"]).default("apiKey").describe(
    "apiKey: from an environment variable. cli: the CLI's own sign-in",
  ),
  apiKeyEnvVar: z.string().min(1).optional().describe(
    "Which variable, when it is not the provider's usual one",
  ),
}).strict();

export const SettingsSchema = z.object({
  ...WorkerSettings,
  agent: AgentSchema,
  model: z.string().min(1).optional().describe("The CLI's default without it"),
  effort: EffortSchema.optional(),
  prompt: z.string().trim().min(1).optional().describe(
    "Your own instructions, given to the agent before the plan",
  ),
  setup: z.array(z.string()).min(1).optional().describe(
    "A program and its arguments to run in the fresh clone before the agent, such as an install. No shell, and no sandbox",
  ),
  setupInputs: z.array(InputSchema).optional().describe(
    'Every path in the repository that setup reads. A folder ends with "/"',
  ),
  scope: z.array(PatternSchema).min(1).describe(
    "The files the agent may change, such as src/**",
  ),
  budget: z.object({
    usd: z.number().min(0.01).optional().describe(
      "For each attempt. Claude needs it, and Codex has no such limit",
    ),
    ...BudgetSettings,
  }).strict(),
}).strict().meta({
  secrets:
    "The agent must not see one, and approvedWhen cannot compare with one. What setup needs can be in a file its tools read under HOME, such as ~/.npmrc",
});
export type Settings = z.infer<typeof SettingsSchema>;

/** Throws when settings contradict each other. */
export function checkSettings(settings: Settings): void {
  const { agent, budget, scope, setup, setupInputs } = settings;
  const refuse = (why: string) =>
    new FactoryError("settings_invalid", `Settings are refused: ${why}`);
  if (agent.provider === "claude" && budget.usd === undefined) {
    throw refuse("budget.usd must say what one attempt may cost");
  }
  if (agent.provider === "codex" && budget.usd !== undefined) {
    throw refuse(
      "Codex cannot stop at a cost, so leave budget.usd out. budget.minutes limits it",
    );
  }
  if (agent.auth === "cli" && agent.apiKeyEnvVar) {
    throw refuse('agent.apiKeyEnvVar does nothing with auth "cli"');
  }
  if (setup && !setupInputs) {
    throw refuse(
      "setupInputs must list every path that setup reads, or be an empty list for none. Setup has no sandbox",
    );
  }
  if (!setup && setupInputs) {
    throw refuse("setupInputs does nothing without setup");
  }
  for (const input of setupInputs ?? []) {
    const pattern = scope.find((pattern) => couldReach(pattern, input));
    if (pattern) {
      throw refuse(
        `scope "${pattern}" could let the agent change "${input}", which setup reads without a sandbox`,
      );
    }
  }
}
