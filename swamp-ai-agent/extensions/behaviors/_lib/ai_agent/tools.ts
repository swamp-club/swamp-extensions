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

import { accessEnded, type AsCaller, type RunData } from "./caller.ts";
import type { MethodTool, Settings } from "./config.ts";
import {
  isRecord,
  type JsonSchema,
  problemsOf,
  shownArguments,
} from "./json_schema.ts";
import type { ToolDefinition } from "./provider.ts";
import type { AgentTools, ToolReply } from "./question.ts";

/** the ones most questions need; each is more for the model to read */
const BASIC: ReadonlySet<string> = new Set([
  "data_query",
  "data_search",
  "data_get",
  "behavior_search",
  "behavior_get",
  "workflow_search",
  "workflow_get",
  "run_search",
  "behavior_run_get",
  "behavior_run_logs",
  "workflow_run_get",
  "workflow_run_logs",
]);

const NOTHING_FOUND =
  "Nothing came back. The person asking may not be allowed to see everything, so say that you found nothing you could see, not that there is nothing.";

export interface CelEnvironment {
  parse(expression: string): unknown;
  evaluate(expression: string, values: Record<string, unknown>): unknown;
}

interface OpenTool extends MethodTool {
  readonly shown: JsonSchema;
}

const reply = (ok: boolean, whole: string, most: number): ToolReply => ({
  ok,
  text: cut(whole, most),
  whole: { text: whole, most },
});

const refusal = (text: string): ToolReply => reply(false, text, MAX_OWN_CHARS);

/** what an eval's case changes about a tool call */
export interface CallOptions {
  /** what a tool gives, by its name, in place of running it */
  readonly mocks?: Readonly<Record<string, unknown>>;
  /** asked before each real run of a behavior's method; false refuses it */
  readonly mayRun?: () => boolean;
}

/** what swamp cuts the results of its own tools to */
const MAX_OWN_CHARS = 32 * 1024;
/** swamp cuts the errors of its own tools at 512 characters */
const SHORT_ERROR = 500;

export interface OpenedTools {
  readonly tools: AgentTools;
  /** the same tools, for a case */
  toolsWith(options: CallOptions): AgentTools;
  /** how many of the agent's tools the asker may not use, and so are left out */
  readonly missing: number;
}

/** every tool as the asker may use it; it stops a question whose tools are set up wrong */
export async function openTools(
  me: AsCaller,
  settings: Settings,
  cel: () => CelEnvironment,
): Promise<OpenedTools> {
  const described = await Promise.all(
    settings.tools.map((tool) => describe(me, tool, cel)),
  );
  const methods = new Map(
    described.flatMap((found) =>
      found === undefined ? [] : [[found.definition.name, found] as const]
    ),
  );
  const { reads } = settings;
  const swamps = reads.resources.length === 0
    ? []
    : me.tools().filter(({ name }) => reads.tools === "all" || BASIC.has(name));
  const taken = swamps.find(({ name }) => methods.has(name));
  if (taken !== undefined) {
    throw new Error(
      `The agent's tool ${taken.name} has the name of one of swamp's own. An admin needs to rename it`,
    );
  }
  const own = new Map(swamps.map((tool) => [tool.name, tool]));
  const toolsWith = (options: CallOptions): AgentTools => ({
    definitions: [
      ...[...methods.values()].map(({ definition }) => definition),
      ...swamps.map(({ name, description, inputSchema }) => ({
        name,
        description,
        inputSchema,
      })),
    ],
    accessEnded: () => accessEnded(me),
    call: async (name, args) => {
      // swamp would run any of its read tools, offered or not
      const offered = own.get(name);
      if (offered !== undefined) {
        const { mocks = {} } = options;
        if (Object.hasOwn(mocks, name)) {
          // swamp checks them for a real call
          const problems = argumentProblems(offered.inputSchema, args);
          if (problems.length > 0) return refusal(problems.join("\n"));
          const text = mocked(mocks[name]);
          return reply(true, isEmpty(text) ? noted(text) : text, MAX_OWN_CHARS);
        }
        const { ok, text: given, truncated } = await me.callTool(name, args);
        const text = ok && isEmpty(given) ? noted(given) : given;
        // swamp cuts an error without saying so
        const isWhole = truncated === false &&
          (ok || given.length <= SHORT_ERROR);
        return isWhole
          ? { ok, text, whole: { text, most: text.length } }
          : { ok, text };
      }
      const method = methods.get(name);
      return method === undefined
        ? refusal("There is no such tool.")
        : await run(me, method.tool, args, cel, options);
    },
  });
  return {
    missing: described.length - methods.size,
    tools: toolsWith({}),
    toolsWith,
  };
}

const argumentProblems = (schema: JsonSchema, args: unknown) =>
  isRecord(args)
    ? problemsOf(schema, args)
    : ["The arguments must be an object."];

/** as the model gets it: text as it is, and anything else as JSON */
/** what a test case may write for a method that saved nothing */
const NOTHING = new Set(["", "[]", "{}", "null"]);

const mocked = (value: unknown) =>
  typeof value === "string" ? value : JSON.stringify(value) ?? "null";

/** undefined for a tool the asker can't see */
async function describe(
  me: AsCaller,
  tool: MethodTool,
  cel: () => CelEnvironment,
): Promise<
  { readonly tool: OpenTool; readonly definition: ToolDefinition } | undefined
> {
  const wrong = (problem: string) =>
    new Error(
      `The agent's tool ${tool.name} is set up wrong: ${problem}. An admin needs to change it`,
    );
  if (tool.guard !== undefined) {
    try {
      cel().parse(tool.guard);
    } catch {
      throw wrong("its guard is not a CEL expression");
    }
  }
  const reply = await me.request("model.method.describe", {
    modelIdOrName: tool.behavior,
    methodName: tool.method,
  });
  if (!reply.ok) {
    if (reply.code === "caller_access_unavailable") {
      throw new Error("Your access ended before the agent could start");
    }
    return undefined;
  }
  const data = isRecord(reply.payload) ? reply.payload.data : undefined;
  const method = isRecord(data) ? data.method : undefined;
  if (!isRecord(data) || !isRecord(method) || !isRecord(method.arguments)) {
    throw wrong("swamp described its method in a form the agent can't read");
  }
  // a kind swamp guessed from the method's name is no promise
  if (
    method.kindSource !== "declared" ||
    method.kind !== "read" && method.kind !== "list"
  ) {
    throw wrong(
      `${tool.behavior}'s method ${tool.method} is not declared read or list, and an agent only reads`,
    );
  }
  const specs =
    (Array.isArray(data.dataOutputSpecs) ? data.dataOutputSpecs : []).map((
      spec,
    ) => isRecord(spec) ? spec.specName : undefined);
  const unknown = tool.returns?.find((name) => !specs.includes(name));
  if (unknown !== undefined) {
    throw wrong(`it returns ${unknown}, which its behavior does not have`);
  }
  const { schema, problems } = shownArguments(
    method.arguments,
    tool.arguments,
    tool.expose,
  );
  if (problems.length > 0) throw wrong(problems.join("; "));
  const description = tool.description ?? method.description;
  return {
    tool: { ...tool, shown: schema },
    definition: {
      name: tool.name,
      description: typeof description === "string" ? description : tool.name,
      inputSchema: schema,
    },
  };
}

async function run(
  me: AsCaller,
  tool: OpenTool,
  args: unknown,
  cel: () => CelEnvironment,
  { mocks = {}, mayRun }: CallOptions,
): Promise<ToolReply> {
  if (!isRecord(args)) return refusal("The arguments must be an object.");
  const shown = tool.shown.properties as Record<string, unknown>;
  const extra = Object.keys(args).find((name) => !Object.hasOwn(shown, name));
  if (extra !== undefined) {
    return refusal(`The tool does not take ${JSON.stringify(extra)}.`);
  }
  const problems = problemsOf(tool.shown, args);
  if (problems.length > 0) return refusal(problems.join("\n"));
  const values = { ...args, ...tool.arguments };
  if (tool.guard !== undefined && !holds(tool.guard, values, cel)) {
    return refusal(
      tool.guardMessage ?? "The agent's settings refuse this call.",
    );
  }
  if (Object.hasOwn(mocks, tool.name)) {
    const text = mocked(mocks[tool.name]);
    return reply(
      true,
      NOTHING.has(text.trim()) ? noted(text) : text,
      tool.maxResultChars,
    );
  }
  if (mayRun?.() === false) return refusal("No more tools may run.");
  // from fixed fields: nothing the model wrote says what runs
  const ran = await me.runModel({
    definition: tool.behavior,
    method: tool.method,
    arguments: values,
  });
  const text = ran.ok
    ? resultOf(ran.resources, tool.returns)
    : ran.error.message;
  return reply(ran.ok, text, tool.maxResultChars);
}

/** a guard that fails refuses the call */
function holds(
  guard: string,
  input: Record<string, unknown>,
  cel: () => CelEnvironment,
): boolean {
  try {
    return cel().evaluate(guard, { input }) === true;
  } catch {
    return false;
  }
}

function resultOf(
  resources: readonly RunData[],
  returns: readonly string[] | undefined,
): string {
  const data = resources.filter(({ kind, specName }) =>
    kind !== "file" && (returns === undefined || returns.includes(specName))
  ).map(({ specName, name, attributes }) => ({
    spec: specName,
    name,
    // swamp leaves it out of a run with very much data
    data: attributes ?? "too large to show",
  }));
  const text = JSON.stringify(data);
  return data.length === 0 ? noted(text) : text;
}

const noted = (text: string) => `${text}\n${NOTHING_FOUND}`;

/** every search of swamp's own replies with its results, inside data */
function isEmpty(text: string): boolean {
  let reply: unknown;
  try {
    reply = JSON.parse(text);
  } catch {
    return false;
  }
  const data = isRecord(reply) ? reply.data : undefined;
  if (!isRecord(data) || !Array.isArray(data.results)) return false;
  // a query that picks fields has them elsewhere, and only counts them here
  return data.results.length === 0 && (data.total ?? 0) === 0;
}

export function cut(text: string, most: number): string {
  return text.length <= most
    ? text
    : `${text.slice(0, most)}\n[cut: ${text.length} characters in all]`;
}
