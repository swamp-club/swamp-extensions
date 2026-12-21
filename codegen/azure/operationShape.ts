// How an ARM operation becomes a method: its descriptor (what the runtime
// sends) and its method-argument fields (what the user passes). Shared by
// resource models (extensionModelGenerator.ts) and provider models
// (providerModelGenerator.ts), so both name and type arguments the same way.

import type { IrOperation, IrProp } from "./ir.ts";
import { isWritable, type ZodEmitter } from "./zodEmitter.ts";
import { spanningParameters } from "./providerOps.ts";

export const q = (s: string) => JSON.stringify(s);

/** A method argument and the name it has on the wire. */
export interface ArgMapping {
  arg: string;
  wire: string;
}

export interface OpDescriptor {
  verb: string;
  path: string;
  lro: boolean;
  query: ArgMapping[];
  bodyFields: ArgMapping[] | null;
  bodyArg: string | null;
  returnsBody: boolean;
  versions: string[];
  /** Path parameters spelled differently from the instance path, or its own. */
  pathArgs?: Record<string, string>;
  headers?: ArgMapping[];
  /** Path parameters that may span segments or be empty (§21). */
  spanArgs?: string[];
}

/** A method argument and its schema line. */
export interface Field {
  arg: string;
  field: string;
}

/**
 * swamp fills method arguments from same-named global arguments, so an
 * argument whose wire name is a global argument's name is renamed
 * (location -> locationArg) and mapped back when the request is built.
 */
export function argName(
  wire: string,
  taken: Set<string>,
  globalNames: Set<string>,
): string {
  let arg = globalNames.has(wire) || taken.has(wire) ? `${wire}Arg` : wire;
  for (let i = 2; globalNames.has(arg) || taken.has(arg); i++) {
    arg = `${wire}Arg${i}`;
  }
  taken.add(arg);
  return arg;
}

/**
 * Path parameters are matched to the instance path by the type segment
 * before them, and how often that segment has appeared (ProviderHub nests
 * resourcetypeRegistrations twice), so an operation that spells one
 * differently (virtualHubs/{hubName} vs {virtualHubName}) still fills it
 * from the same global argument.
 */
export function segmentKeys(p: string): (string | null)[] {
  const segs = p.split("/");
  const seen = new Map<string, number>();
  return segs.map((seg, i) => {
    if (!/^\{.+\}$/.test(seg)) return null;
    const type = (segs[i - 1] ?? "").toLowerCase();
    const n = seen.get(type) ?? 0;
    seen.set(type, n + 1);
    return `${type}#${n}`;
  });
}

/** What describing an operation needs from the model it belongs to. */
export interface OperationContext {
  em: ZodEmitter;
  /** Global argument names: a method argument never takes one. */
  globalNames: Set<string>;
  /** Path parameter -> the global argument that fills it. */
  pathParams: Record<string, string>;
  /** Instance-path parameter, by segmentKeys key -> its global argument. */
  instanceByType: Map<string, string>;
  /** API versions (stable and preview) the operation exists in. */
  opVersions: (op: IrOperation) => string[];
}

/** Builds an operation's descriptor and its method-argument fields. */
export function describeOperation(
  ctx: OperationContext,
  op: IrOperation,
  withBody: boolean,
  taken = new Set<string>(),
): { desc: OpDescriptor; fields: Field[] } {
  const { em, pathParams, instanceByType } = ctx;
  const name = (wire: string) => argName(wire, taken, ctx.globalNames);
  const fields: Field[] = [];
  const pathArgs: Record<string, string> = {};
  const segs = op.path.split("/");
  const spans = spanningParameters(op.path);
  segmentKeys(op.path).forEach((k, i) => {
    if (!k) return;
    const param = segs[i].slice(1, -1);
    const global = instanceByType.get(k);
    if (global) {
      if (pathParams[param] !== global) pathArgs[param] = global;
      return;
    }
    if (pathParams[param]) return;
    // A parameter only this operation has becomes a required argument.
    const arg = name(param);
    pathArgs[param] = arg;
    fields.push({
      arg,
      field: `    ${q(arg)}: z.string().describe(${
        q(
          param === "parentResourcePath" && spans.includes(param)
            ? `Path parameter ${param}; may contain / (servers/myserver) or be empty.`
            : spans.includes(param)
            ? `Path parameter ${param}; may contain / (servers/databases).`
            : `Path parameter ${param}.`,
        )
      }),`,
    });
  });
  const headers: ArgMapping[] = [];
  for (const p of op.headers ?? []) {
    const arg = name(p.name);
    headers.push({ arg, wire: p.name });
    fields.push({ arg, field: `    ${q(arg)}: ${em.param(p, p.optional)},` });
  }
  const query: ArgMapping[] = [];
  for (const p of op.query) {
    const arg = name(p.name);
    query.push({ arg, wire: p.name });
    fields.push({ arg, field: `    ${q(arg)}: ${em.param(p, p.optional)},` });
  }
  let bodyFields: ArgMapping[] | null = null;
  let bodyArg: string | null = null;
  if (withBody && op.body) {
    const m = op.body.model ? em.model(op.body.type) : null;
    if (m) {
      bodyFields = [];
      // A polymorphic body (a restore request keyed on objectType) offers
      // every subtype's fields; one with different models per subtype
      // accepts them all.
      const own: IrProp[] = [
        ...m.props,
        ...Object.values(m.discriminator?.subtypes ?? {}).flatMap((s) =>
          em.model(s)?.props ?? []
        ),
      ];
      const byName = new Map<string, IrProp[]>();
      for (const p of own) {
        if (!isWritable(p) || op.query.some((x) => x.name === p.name)) {
          continue;
        }
        const seen = byName.get(p.name) ?? [];
        if (!seen.some((x) => x.type === p.type)) seen.push(p);
        byName.set(p.name, seen);
      }
      for (const [wire, ps] of byName) {
        const arg = name(wire);
        bodyFields.push({ arg, wire });
        fields.push({
          arg,
          field: `    ${q(arg)}: ${
            ps.length === 1 ? em.prop(ps[0], "in", true) : em.decorate(
              ps[0],
              em.merged(ps.map((x) => x.type)),
              "in",
              true,
            )
          },`,
        });
      }
    } else {
      bodyArg = name("body");
      fields.push({
        arg: bodyArg,
        field: `    ${q(bodyArg)}: ${
          em.type(op.body.type, "in")
        }.describe("Request body").optional(),`,
      });
    }
  }
  const desc: OpDescriptor = {
    verb: op.verb,
    path: op.path,
    lro: op.lro,
    query,
    bodyFields,
    bodyArg,
    returnsBody: op.response !== undefined,
    versions: ctx.opVersions(op),
  };
  if (Object.keys(pathArgs).length) desc.pathArgs = pathArgs;
  if (headers.length) desc.headers = headers;
  if (spans.length) desc.spanArgs = spans;
  return { desc, fields };
}
