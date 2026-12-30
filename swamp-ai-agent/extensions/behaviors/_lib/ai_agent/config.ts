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
import type { CeilingEntry } from "./caller.ts";
import { EFFORTS } from "./provider.ts";
import { KEEP_FOR } from "./retention.ts";

const JsonSchemaObject = z.record(z.string(), z.unknown());

/** the key and the prompt go here, so it is never sent in the clear */
const Address = z.string().refine(
  (value) => {
    if (!URL.canParse(value)) return false;
    const { protocol, hostname, username, password } = new URL(value);
    if (username !== "" || password !== "") return false;
    return protocol === "https:" ||
      protocol === "http:" &&
        ["127.0.0.1", "[::1]", "localhost"].includes(hostname);
  },
  "must be an https address, or http on this machine, with no user or password",
);

const ModelSchema = z.strictObject({
  provider: z.enum(["anthropic", "openai"]),
  id: z.string().min(1).max(200).describe(
    "The model as its provider names it, such as claude-opus-5-6. It must be on the public price list and able to use tools",
  ),
  apiKey: z.string().min(1).meta({ sensitive: true }).describe(
    "The provider's key. Name it with ${{ vault.get(<vault>, <key>) }}",
  ),
  effort: z.enum(EFFORTS).optional().describe(
    "How much the model thinks, which is most of what an answer costs. The provider's own default if left out",
  ),
  baseURL: Address.optional().describe(
    "A regional address or company proxy to use in place of the provider's own",
  ),
  priceList: Address.optional().describe(
    "A copy of the public price list, for a server that can't reach it",
  ),
});

const MethodToolSchema = z.strictObject({
  name: z.string().regex(
    /^[a-zA-Z][a-zA-Z0-9_-]{0,63}$/,
    "starts with a letter, and uses only letters, digits, _ or -",
  ).describe("The tool's name as the model sees it"),
  description: z.string().min(1).optional().describe(
    "What the tool does and when to use it, for the model. The method's own description if left out",
  ),
  behavior: z.string().min(1).max(400).regex(
    /^[^*]+$/,
    "names one behavior, so it can't hold a *",
  ).describe("The name of the existing behavior to run, not its id"),
  method: z.string().min(1).describe(
    "The method to run. It must be declared read or list",
  ),
  arguments: z.record(z.string(), z.unknown()).default({}).describe(
    "Arguments that are always sent. The model is not shown them and can't change them",
  ),
  expose: z.array(z.string()).optional().describe(
    "The only arguments the model is shown. Every one that is not fixed if left out",
  ),
  guard: z.string().min(1).optional().describe(
    "A CEL expression over `input`, the arguments the method would get. The call runs only when it is true",
  ),
  guardMessage: z.string().optional().describe(
    "What the model is told when the guard refuses a call",
  ),
  returns: z.array(z.string().min(1)).min(1).optional().describe(
    "The only resource specs whose data goes to the model. All that the method wrote if left out",
  ),
  maxResultChars: z.number().int().min(100).max(200_000).default(20_000)
    .describe("A longer result is cut to this many characters"),
});

const ReadsSchema = z.strictObject({
  resources: z.array(
    z.string().max(512).regex(
      /^(data|behavior|model|workflow):.+$/,
      "is data:, behavior: (or model:) or workflow: and a name, which may end with *",
    ),
  ).max(50).default([]).describe(
    "What the agent may look at with swamp's own read tools, such as data:web-*. Never more than the person asking may read",
  ),
  tools: z.enum(["basic", "all"]).default("basic").describe(
    "basic: search and read data, behaviors, workflows and runs. all: every read tool swamp has",
  ),
});

const LimitsSchema = z.strictObject({
  costUsd: z.number().positive().max(100).default(0.5).describe(
    "The most one question may cost, at the public list price",
  ),
  modelCalls: z.number().int().min(1).max(100).default(10),
  toolCalls: z.number().int().min(1).max(100).default(20),
  // under the 60 seconds swamp waits for a behavior's lock, or a slow
  // question makes the next person's fail before it starts
  seconds: z.number().int().min(1).max(3600).default(45),
});

/** the whole agent; whoever asks can change none of it */
export const SettingsSchema = z.strictObject({
  model: ModelSchema,
  instructions: z.string().min(1).max(50_000).describe(
    "What the agent is for and how it should answer",
  ),
  tools: z.array(MethodToolSchema).max(50).default([]).refine(
    (tools) => new Set(tools.map(({ name }) => name)).size === tools.length,
    "two tools have the same name",
  ).describe("The behavior methods the model may run"),
  reads: ReadsSchema.default({ resources: [], tools: "basic" }),
  limits: LimitsSchema.default({
    costUsd: 0.5,
    modelCalls: 10,
    toolCalls: 20,
    seconds: 45,
  }).describe("The most one question may use"),
  inputSchema: JsonSchemaObject.optional().describe(
    "A JSON Schema for the input a question brings. No input is taken if left out",
  ),
  outputSchema: JsonSchemaObject.optional().describe(
    "A JSON Schema the answer must match. The answer is text if left out",
  ),
  // loosely, as swamp checks all of this for every method, and a mistake in a
  // test case must not stop people's questions. `eval` checks the rest
  evals: z.unknown().optional().describe(
    "Test cases for the eval method: `costUsd`, the most one eval may cost, without which evals are off, and `cases`. The README has every field",
  ),
  keepAnswersFor: z.string().regex(
    KEEP_FOR,
    "is a duration such as 30m, 12h, 30d or 1y, or one of infinite, ephemeral, job and workflow",
  ).default("30d").describe(
    "How long questions and answers are kept: a time, infinite, ephemeral for not at all, or job or workflow for as long as the workflow run that asked. Anyone who may read this behavior's data can read them",
  ),
});

export type Settings = z.infer<typeof SettingsSchema>;
export type MethodTool = Settings["tools"][number];

/** the most the agent may do, from its settings and nothing else */
export function ceilingOf({ tools, reads }: Settings): CeilingEntry[] {
  return [
    ...tools.map(({ behavior }) => ({
      actions: ["read", "run"] as const,
      resource: `model:${behavior}`,
    })),
    ...reads.resources.map((resource) => ({
      actions: ["read"] as const,
      resource,
    })),
  ];
}
