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
import {
  APPROVALS,
  type MethodTool,
  RUN_SEARCH,
  type Settings,
} from "./config.ts";
import {
  isRecord,
  type JsonSchema,
  problemsOf,
  shownArguments,
} from "./json_schema.ts";
import type { ToolDefinition } from "./provider.ts";
import {
  type DataQuery,
  filled,
  inputsSchema,
  type Matches,
  matchesIn,
  queryProblem,
  requestOf,
} from "./queries.ts";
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
  APPROVALS,
]);

/** swamp's own read tools that the agent's settings let its model use */
const swampsFor = (me: AsCaller, { reads }: Settings) =>
  reads.resources.length === 0
    ? []
    : me.tools().filter(({ name }) =>
      reads.tools === "all" ||
      BASIC.has(name) &&
        (name !== APPROVALS ||
          reads.resources.some((one) => one.startsWith("workflow:")))
    );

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
  const queries = new Map(
    (settings.reads.queries ?? []).map((query) => {
      assertRight(query, cel);
      return [query.name, query] as const;
    }),
  );
  const swamps = swampsFor(me, settings);
  const taken = swamps.find(({ name }) =>
    methods.has(name) || queries.has(name)
  );
  if (taken !== undefined) {
    throw new Error(
      `The agent's tool ${taken.name} has the name of one of swamp's own. An admin needs to rename it`,
    );
  }
  const own = new Map(swamps.map((tool) => [tool.name, tool]));
  const toolsWith = (options: CallOptions): AgentTools => ({
    definitions: [
      ...[...methods.values()].map(({ definition }) => definition),
      ...[...queries.values()].map((query) => ({
        name: query.name,
        description: query.description,
        inputSchema: inputsSchema(query),
      })),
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
      const query = queries.get(name);
      if (query !== undefined) return await lookUp(me, query, args, options);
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

type Checked =
  | { readonly ok: true; readonly values: Record<string, unknown> }
  | { readonly ok: false; readonly reason: string };

/** what the method would get, or why the agent's settings refuse the call */
function checked(
  tool: OpenTool,
  args: unknown,
  cel: () => CelEnvironment,
): Checked {
  const refused = (reason: string): Checked => ({ ok: false, reason });
  if (!isRecord(args)) return refused("The arguments must be an object.");
  const shown = tool.shown.properties as Record<string, unknown>;
  const extra = Object.keys(args).find((name) => !Object.hasOwn(shown, name));
  if (extra !== undefined) {
    return refused(`The tool does not take ${JSON.stringify(extra)}.`);
  }
  const problems = problemsOf(tool.shown, args);
  if (problems.length > 0) return refused(problems.join("\n"));
  const values = { ...args, ...tool.arguments };
  if (tool.guard !== undefined && !holds(tool.guard, values, cel)) {
    return refused(
      tool.guardMessage ?? "The agent's settings refuse this call.",
    );
  }
  return { ok: true, values };
}

// from fixed fields: nothing that whoever calls it wrote says what runs
const runAs = (
  me: AsCaller,
  tool: OpenTool,
  values: Record<string, unknown>,
) =>
  me.runModel({
    definition: tool.behavior,
    method: tool.method,
    arguments: values,
  });

async function run(
  me: AsCaller,
  tool: OpenTool,
  args: unknown,
  cel: () => CelEnvironment,
  { mocks = {}, mayRun }: CallOptions,
): Promise<ToolReply> {
  const call = checked(tool, args, cel);
  if (!call.ok) return refusal(call.reason);
  if (Object.hasOwn(mocks, tool.name)) {
    const text = mocked(mocks[tool.name]);
    return reply(
      true,
      NOTHING.has(text.trim()) ? noted(text) : text,
      tool.maxResultChars,
    );
  }
  if (mayRun?.() === false) return refusal("No more tools may run.");
  const ran = await runAs(me, tool, call.values);
  const text = ran.ok
    ? resultOf(ran.resources, tool.returns)
    : ran.error.message;
  return reply(ran.ok, text, tool.maxResultChars);
}

export type Given =
  | { readonly ok: true; readonly data: readonly RunData[] }
  | {
    readonly ok: false;
    /**
     * unknown: there is no such tool for whoever calls it;
     * forbidden: they see it, and may not run it
     */
    readonly problem: "unknown" | "forbidden" | "refused" | "failed" | "cut";
    readonly reason: string;
  };

/** one of the agent's tools, by name, for a call without a model */
export async function toolNamed(
  me: AsCaller,
  settings: Settings,
  name: string,
  cel: () => CelEnvironment,
  signal: AbortSignal,
): Promise<((args: unknown) => Promise<Given>) | undefined> {
  const query = settings.reads.queries?.find((query) => query.name === name);
  if (query !== undefined) {
    assertRight(query, cel);
    return async (args) => {
      const found = await matches(me, query, args);
      if (!found.ok) return found;
      return found.more ||
          JSON.stringify(found.records).length > query.maxResultChars
        ? { ok: false, problem: "cut", reason: "It finds too much" }
        : { ok: true, data: asData(name, found.records) };
    };
  }
  return await methodTool(me, settings, name, cel) ??
    swampsTool(me, settings, name, signal);
}

const asData = (
  specName: string,
  records: readonly Record<string, unknown>[],
): RunData[] =>
  records.map((attributes, i) => ({
    name: `${specName}-${i + 1}`,
    specName,
    kind: "resource",
    attributes,
  }));

/** a query that could turn an input into more than a value never runs */
function assertRight(query: DataQuery, cel: () => CelEnvironment): void {
  const problem = queryProblem(query, (text) => cel().parse(text));
  if (problem !== undefined) {
    throw new Error(
      `The agent's query ${query.name} is set up wrong: ${problem}. An admin needs to change it`,
    );
  }
}

type Found =
  | (Matches & { readonly ok: true })
  | (Given & { readonly ok: false });

/** security: swamp checks each match as the caller, within `reads` */
async function matches(
  me: AsCaller,
  query: DataQuery,
  args: unknown,
): Promise<Found> {
  const asked = isRecord(args)
    ? filled(query, args)
    : { ok: false as const, reason: "The arguments must be an object." };
  if (!asked.ok) return { ok: false, problem: "refused", reason: asked.reason };
  const reply = await me.request(
    "data.query",
    requestOf(query, asked.predicate),
  );
  if (!reply.ok) {
    return { ok: false, problem: "failed", reason: reply.message };
  }
  const found = matchesIn(query, reply.payload);
  return found === undefined
    ? {
      ok: false,
      problem: "failed",
      reason: "swamp answered in a form the agent can't read",
    }
    : { ok: true, ...found };
}

async function lookUp(
  me: AsCaller,
  query: DataQuery,
  args: unknown,
  { mocks = {} }: CallOptions,
): Promise<ToolReply> {
  if (Object.hasOwn(mocks, query.name)) {
    const asked = isRecord(args)
      ? filled(query, args)
      : { ok: false as const, reason: "The arguments must be an object." };
    if (!asked.ok) return refusal(asked.reason);
    const text = mocked(mocks[query.name]);
    return reply(
      true,
      NOTHING.has(text.trim()) ? noted(text) : text,
      query.maxResultChars,
    );
  }
  const found = await matches(me, query, args);
  if (!found.ok) return refusal(found.reason);
  const { records, more } = found;
  const text = JSON.stringify(records);
  return reply(
    true,
    records.length === 0
      ? noted(text)
      : more
      ? `There are more than these ${records.length}.\n${text}`
      : text,
    query.maxResultChars,
  );
}

const LOADING_TRIES = 20;
const LOADING_MS = 250;

/** the two whose results come whole, and only if the model has them too */
function swampsTool(
  me: AsCaller,
  settings: Settings,
  name: string,
  signal: AbortSignal,
): ((args: unknown) => Promise<Given>) | undefined {
  const type = {
    [RUN_SEARCH]: "execution.search",
    [APPROVALS]: "workflow.approvals",
  }[name];
  const offered = swampsFor(me, settings).find((tool) => tool.name === name);
  if (type === undefined || offered === undefined) return undefined;
  const failed = (reason: string): Given => ({
    ok: false,
    problem: "failed",
    reason,
  });
  return async (args) => {
    const problems = argumentProblems(offered.inputSchema, args);
    if (problems.length > 0) {
      return { ok: false, problem: "refused", reason: problems.join("\n") };
    }
    let payload: Record<string, unknown> = {};
    // a swamp that has just started is still reading older runs
    for (let tries = 1;; tries++) {
      const reply = await me.request(type, {
        ...(name === RUN_SEARCH ? { limit: 100 } : {}),
        ...args as Record<string, unknown>,
      });
      if (!reply.ok) return failed(reply.message);
      payload = isRecord(reply.payload) ? reply.payload : {};
      if (payload.behaviorRuns === undefined || tries === LOADING_TRIES) break;
      await new Promise((done) => setTimeout(done, LOADING_MS));
      signal.throwIfAborted();
    }
    const data = isRecord(payload.data) ? payload.data : {};
    const records = name === RUN_SEARCH ? data.results : data.approvals;
    if (!Array.isArray(records) || !records.every(isRecord)) {
      return failed("swamp answered in a form the agent can't read");
    }
    if (name === RUN_SEARCH) {
      if (payload.behaviorRuns !== undefined) {
        return failed("Some runs of behaviors are not loaded yet. Try again");
      }
      // nobody would see that the rest is missing
      if (payload.total !== records.length) {
        return { ok: false, problem: "cut", reason: "It finds too many runs" };
      }
    }
    return { ok: true, data: asData(name, records) };
  };
}

async function methodTool(
  me: AsCaller,
  settings: Settings,
  name: string,
  cel: () => CelEnvironment,
): Promise<((args: unknown) => Promise<Given>) | undefined> {
  const tool = settings.tools.find((tool) => tool.name === name);
  if (tool === undefined) return undefined;
  const open = () => describe(me, tool, cel);
  if (await open() === undefined) return undefined;
  return async (args) => {
    // again, as another behavior may have taken its name since
    const found = await open();
    if (found === undefined) {
      return { ok: false, problem: "unknown", reason: "It is gone" };
    }
    const call = checked(found.tool, args, cel);
    if (!call.ok) return { ok: false, problem: "refused", reason: call.reason };
    const ran = await runAs(me, found.tool, call.values);
    if (!ran.ok) {
      const problem = await mayNotRun(me, tool) ? "forbidden" : "failed";
      return { ok: false, problem, reason: ran.error.message };
    }
    const data = shownOf(ran.resources, tool.returns);
    return data.some(({ attributes }) => attributes === undefined) ||
        JSON.stringify(listed(data)).length > tool.maxResultChars
      ? { ok: false, problem: "cut", reason: "Its result is too large" }
      : { ok: true, data };
  };
}

/** only a plain no: anything less certain isn't told as a refusal */
async function mayNotRun(
  me: AsCaller,
  { behavior, method }: { readonly behavior: string; readonly method: string },
): Promise<boolean> {
  const reply = await me.request("access.can-i", {
    action: "run",
    resource: `behavior:${behavior}`,
    method,
  });
  return reply.ok && isRecord(reply.payload) &&
    reply.payload.callerMay === "no";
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

const shownOf = (
  resources: readonly RunData[],
  returns: readonly string[] | undefined,
) =>
  resources.filter(({ kind, specName }) =>
    kind !== "file" && (returns === undefined || returns.includes(specName))
  );

const listed = (data: readonly RunData[]) =>
  data.map(({ specName, name, attributes }) => ({
    spec: specName,
    name,
    // swamp leaves it out of a run with very much data
    data: attributes ?? "too large to show",
  }));

function resultOf(
  resources: readonly RunData[],
  returns: readonly string[] | undefined,
): string {
  const data = listed(shownOf(resources, returns));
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
