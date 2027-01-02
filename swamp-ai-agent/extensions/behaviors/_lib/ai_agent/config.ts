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
import { addressProblem, isThisMachine } from "./providers/address.ts";
import { PROVIDER_NAME } from "./providers/routed.ts";
import { DataQuerySchema } from "./queries.ts";
import { isTraceTime, KEEP_FOR } from "./retention.ts";

const JsonSchemaObject = z.record(z.string(), z.unknown());

function isWebAddress(value: string): boolean {
  if (!URL.canParse(value)) return false;
  const { protocol, username, password } = new URL(value);
  return ["https:", "http:"].includes(protocol) && username === "" &&
    password === "";
}

const isInTheClear = (url: string) =>
  new URL(url).protocol === "http:" && !isThisMachine(url);

const ADDRESS =
  "must be an https address, or http on this machine, with no user or password";

/** the key and the prompt go here, so it is never sent in the clear */
const Address = z.string().refine(
  (value) => isWebAddress(value) && !isInTheClear(value),
  ADDRESS,
);

/** dollars for one token are far below these, so that mistake is refused */
const usdPerMillion = (least: number, missing?: string) => {
  const message =
    `is in US dollars per million tokens, from ${least} to 1000. For a model that costs nothing, set price: free`;
  return z.number({ error: missing ?? message }).min(least, message).max(
    1000,
    message,
  );
};

const PriceSchema = z.union([
  z.literal("free"),
  z.strictObject({
    inputUsdPerMillion: usdPerMillion(0.01),
    outputUsdPerMillion: usdPerMillion(0.01),
    cacheWriteUsdPerMillion: usdPerMillion(
      0.01,
      "is needed, in US dollars per million tokens. If your provider charges nothing extra to write to its cache, give the input price",
    ),
    cacheReadUsdPerMillion: usdPerMillion(0.001).optional().describe(
      "The input price if left out",
    ),
  }),
], {
  // or all that is said of a wrong price is "Invalid input"
  error: ({ errors }) =>
    (errors as z.core.$ZodIssue[][]).at(-1)
      ?.map(({ path, message }) => [...path, message].join(" ")).join("; "),
});

export type SetPrice = z.infer<typeof PriceSchema>;

/** what a request already has, says who sends it, or a cloud's metadata service asks for */
const REFUSED_HEADERS: ReadonlySet<string> = new Set([
  "accept",
  "accept-encoding",
  "accept-language",
  "authorization",
  "connection",
  "content-length",
  "content-type",
  "cookie",
  "host",
  "metadata",
  "metadata-flavor",
  "transfer-encoding",
  "user-agent",
  "x-aws-ec2-metadata-token",
]);

const HEADER_NAME = /^[A-Za-z0-9!#$%&'*+.^_`|~-]+$/;

const HeadersSchema = z.record(
  z.string(),
  z.string().regex(
    /^[\x21-\x7e]([\x20-\x7e]*[\x21-\x7e])?$/,
    "has a value that a header can't have",
  ),
);

const ModelSchema = z.strictObject({
  provider: z.enum(["anthropic", "openai", "gateway", "openai-compatible"])
    .describe(
      "gateway is Vercel's AI Gateway. openai-compatible is any other server that speaks OpenAI's chat completions, such as OpenRouter, LiteLLM, Ollama or vLLM",
    ),
  id: z.string().min(1).max(200).describe(
    "The model as its provider names it, such as claude-opus-5-6. It must be able to use tools, and be on the public price list unless you set `price`",
  ),
  apiKey: z.string().min(1).optional().meta({ sensitive: true }).describe(
    "The provider's key. Name it with ${{ vault.get(<vault>, <key>) }}. Only openai-compatible can go without",
  ),
  effort: z.enum(EFFORTS).optional().describe(
    "How much the model thinks, which is most of what an answer costs. The provider's own default if left out",
  ),
  temperature: z.number().min(0).max(2).optional().describe(
    "How much answers vary, from 0 to 2, or to 1 for anthropic. Current Claude and OpenAI reasoning models don't use it, topP or seed",
  ),
  topP: z.number().gt(0).max(1).optional().describe(
    "Above 0, up to 1: a lower one keeps to likelier words",
  ),
  // some servers take a negative one to mean a random one
  seed: z.number().int().min(0).max(2_147_483_647).optional().describe(
    "Makes answers more alike where a model takes it, and never surely the same",
  ),
  baseURL: z.string().refine(isWebAddress, ADDRESS).optional().describe(
    "A regional address or company proxy to use in place of the provider's own. openai-compatible has none of its own, so it needs this",
  ),
  allowHttp: z.boolean().optional().describe(
    "Lets openai-compatible use http to another machine, where others on the network can read the questions and answers. Never with `apiKey` or `headers`",
  ),
  headers: HeadersSchema.optional().meta({ sensitive: true }).describe(
    "More headers for each request of openai-compatible. They are secret, like the key",
  ),
  price: PriceSchema.optional().describe(
    "What the model costs, for gateway and openai-compatible, or free for one on your own machine or network. A price on the public list still counts where it is higher",
  ),
  maxOutputTokens: z.number().int().min(1).max(1_000_000).optional().describe(
    "The most one reply may be. Needed for a model that is not on the public price list",
  ),
  gatewayProviders: z.array(
    z.string().regex(PROVIDER_NAME, "is not a provider's name"),
  ).min(1).max(20).optional().describe(
    "The only providers the gateway may use. The model's own maker if left out. Needs `price`, as theirs may differ",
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
    "basic: search and read data, behaviors, workflows, runs and waiting approvals. all: every read tool swamp has",
  ),
  // no default, like offerWorkflows
  queries: z.array(DataQuerySchema).max(50).optional().describe(
    "Data queries that are written once, each a tool of its own. They find only what `resources` covers and the person asking may read",
  ),
});

const LimitsSchema = z.strictObject({
  costUsd: z.number().positive().max(100).default(0.5).describe(
    "The most one question may cost, at the agent's price for the model",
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
  trace: z.strictObject({
    toolResults: z.boolean().default(false).describe(
      "Whether to keep what the agent's tools returned for each question, and what the model wrote before it used them. Anyone who may read this behavior's data can read it, whoever asked. Vault values that the run knows are masked, and other secrets are not",
    ),
    keepFor: z.string().refine(
      isTraceTime,
      "is a time from 30m to 1y, such as 12h or 7d",
    ).optional().describe(
      "How long that is kept, and never longer than the answer. 7 days if left out",
    ),
  }).optional().describe("What is kept of how an answer came about"),
  // no default: older versions refuse an agent that has a setting they don't know
  offerWorkflows: z.boolean().optional().describe(
    "Whether the agent offers a workflow for a question somebody keeps asking, and lets saved workflows run its tools without the model. It does if left out, unless the agent keeps no answers. Anyone who may read the agent, its runs or its data, or the workflow's runs, can read the results",
  ),
});

export type Settings = z.infer<typeof SettingsSchema>;
/** swamp's own tools whose whole results a saved workflow can use */
export const RUN_SEARCH = "run_search";
export const APPROVALS = "workflow_approval_list";

/** the tools whose calls a saved workflow can repeat */
export const repeatable = ({ tools, reads }: Settings) => [
  ...tools,
  ...(reads.queries ?? []),
  ...(reads.resources.length === 0
    ? []
    : [{ name: RUN_SEARCH }, { name: APPROVALS }]),
];

export type ModelSettings = Settings["model"];
export type MethodTool = Settings["tools"][number];

/**
 * What is wrong with settings that are each right by themselves, without the
 * value of any. The schema can't say it: swamp words every problem of a schema
 * as "Invalid input" when code in it sees a secret
 */
export function settingsProblems(
  { model, trace, keepAnswersFor, tools, reads }: Settings,
): string[] {
  const { provider, apiKey, baseURL, headers, price } = model;
  const gateway = provider === "gateway";
  const compatible = provider === "openai-compatible";
  const problems: string[] = [];
  const queries = reads.queries ?? [];
  if (
    new Set([...tools, ...queries].map(({ name }) => name)).size <
      tools.length + queries.length
  ) problems.push("two of its tools or queries have the same name");
  if (
    queries.length > 0 && !reads.resources.some((one) => /^data:/.test(one))
  ) {
    problems.push(
      "reads.queries find nothing without a data: entry in reads.resources",
    );
  }
  if (trace?.toolResults === true && keepAnswersFor === "ephemeral") {
    problems.push(
      "trace.toolResults can't be on with keepAnswersFor: ephemeral, which keeps nothing",
    );
  }
  if (
    trace?.keepFor !== undefined && /^(job|workflow)$/.test(keepAnswersFor)
  ) {
    problems.push(
      `trace.keepFor can't be used with keepAnswersFor: ${keepAnswersFor}, as what tools returned then goes with the answer`,
    );
  }
  const unless = (
    right: boolean,
    field: keyof ModelSettings,
    message: string,
  ) => {
    if (!right) problems.push(`model.${field} ${message}`);
  };

  unless(
    apiKey === undefined ? compatible : apiKey.trim() !== "",
    "apiKey",
    apiKey === undefined ? `is needed for ${provider}` : "is blank",
  );
  unless(
    provider !== "anthropic" || (model.temperature ?? 0) <= 1,
    "temperature",
    "can be at most 1 for anthropic",
  );
  for (const field of ["headers", "allowHttp"] as const) {
    unless(
      model[field] === undefined || compatible,
      field,
      "is only for openai-compatible",
    );
  }
  for (const name of Object.keys(headers ?? {})) {
    unless(HEADER_NAME.test(name), "headers", "has a name that is not one");
    unless(
      !REFUSED_HEADERS.has(name.toLowerCase()),
      "headers",
      `can't set ${name}`,
    );
  }
  unless(
    price === undefined || gateway || compatible,
    "price",
    `is not for ${provider}, whose prices are on the public list`,
  );
  if (gateway) {
    unless(
      model.effort === undefined || model.id.startsWith("openai/"),
      "effort",
      "works through the gateway only with OpenAI's models. For Claude with effort, use provider: anthropic",
    );
  }
  unless(
    model.gatewayProviders === undefined || gateway,
    "gatewayProviders",
    "is only for gateway",
  );
  unless(
    model.gatewayProviders === undefined || typeof price === "object",
    "price",
    "is needed with gatewayProviders, as each provider has its own price",
  );
  unless(baseURL !== undefined || !compatible, "baseURL", "is needed");
  unless(
    price !== "free" || model.maxOutputTokens !== undefined,
    "maxOutputTokens",
    "is needed with price: free",
  );
  unless(
    price !== "free" ||
      compatible && apiKey === undefined && headers === undefined,
    "price",
    "can be free only for openai-compatible, and without apiKey or headers",
  );
  // one that is no address at all has been told of already
  if (baseURL === undefined || !isWebAddress(baseURL)) return problems;

  if (isInTheClear(baseURL)) {
    unless(
      compatible && model.allowHttp === true,
      "baseURL",
      compatible
        ? "must be https, or http on this machine. For http to another machine on a network you trust, set allowHttp: true"
        : ADDRESS,
    );
    unless(
      apiKey === undefined && headers === undefined,
      "allowHttp",
      "can't be used with apiKey or headers, as others on the network could read them",
    );
  }
  if (gateway || compatible) {
    const problem = addressProblem(
      baseURL,
      price === "free" ? "private" : "anywhere",
    );
    unless(problem === undefined, "baseURL", problem ?? "");
  }
  return problems;
}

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

/** the settings with nothing secret in them; headers can hold a key too */
export function withoutKey({ model, ...settings }: Settings) {
  const { apiKey: _, headers: __, ...rest } = model;
  return { ...settings, model: rest };
}
