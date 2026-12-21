// Operations older API versions still have (codegen/designs/azure.md §2b).
//
// A TypeSpec project describes the API versions it declares; an operation
// dropped from all of them (HorizonDB clusters' start, stop and restart) is
// gone from its resource, though the older API versions Swagger describes
// still serve it. Each such operation is carried into the TypeSpec model from
// the Swagger model of the same resource, with only those older versions, so
// a published method stays while any API version has it. The runtime picks
// among an operation's versions the ones the subscription's provider
// registration lists, so a version Azure no longer serves is never called.

import type { IrOperation, IrProject, IrType, IrTypeRef } from "./ir.ts";
import type { SwaggerHistory } from "./swagger.ts";

type Resource = IrProject["resources"][number];

/** An operation's identity across sources: verb and path shape. */
const opKey = (o: { verb: string; path: string }) =>
  `${o.verb} ${o.path.replace(/\{[^}]+\}/g, "{}").toLowerCase()}`;

/** A resource's identity across sources: its type and instance path shape. */
export const resourceKey = (r: Resource) =>
  `${r.provider}/${r.types.join("/")}`.toLowerCase() + " " +
  r.instancePath.replace(/\{[^}]+\}/g, "{}").toLowerCase().replace(/\/+$/, "");

/** Every type a type references, itself included. */
function reachable(types: Record<IrTypeRef, IrType>, roots: IrTypeRef[]) {
  const seen = new Set<IrTypeRef>();
  const stack = [...roots];
  while (stack.length) {
    const ref = stack.pop()!;
    if (seen.has(ref)) continue;
    seen.add(ref);
    const t = types[ref];
    if (!t) continue;
    stack.push(...refsOf(t));
  }
  return seen;
}

function refsOf(t: IrType): IrTypeRef[] {
  switch (t.kind) {
    case "array":
      return [t.items];
    case "record":
      return [t.values];
    case "union":
      return t.variants;
    case "model":
      return [
        ...t.props.map((p) => p.type),
        ...Object.values(t.discriminator?.subtypes ?? {}),
      ];
    default:
      return [];
  }
}

function renamed(t: IrType, rn: (r: IrTypeRef) => IrTypeRef): IrType {
  switch (t.kind) {
    case "array":
      return { ...t, items: rn(t.items) };
    case "record":
      return { ...t, values: rn(t.values) };
    case "union":
      return { ...t, variants: t.variants.map(rn) };
    case "model":
      return {
        ...t,
        props: t.props.map((p) => ({ ...p, type: rn(p.type) })),
        ...(t.discriminator
          ? {
            discriminator: {
              property: t.discriminator.property,
              subtypes: Object.fromEntries(
                Object.entries(t.discriminator.subtypes).map((
                  [k, v],
                ) => [k, rn(v)]),
              ),
            },
          }
          : {}),
      };
    default:
      return t;
  }
}

/**
 * Operations whose types live in another project, with those types copied
 * into `into` under a prefix (so they can't collide with its own) and the
 * operations' references renamed to match.
 */
export function importOperationTypes(
  ops: IrOperation[],
  from: Record<IrTypeRef, IrType>,
  into: Record<IrTypeRef, IrType>,
  prefix: string,
): IrOperation[] {
  const rn = (r: IrTypeRef) => prefix + r;
  const roots = ops.flatMap((o) => [
    ...o.query.map((p) => p.type),
    ...(o.headers ?? []).map((p) => p.type),
    ...(o.body ? [o.body.type] : []),
    ...(o.response ? [o.response] : []),
  ]);
  for (const ref of reachable(from, roots)) {
    const t = from[ref];
    if (t) into[rn(ref)] = renamed(t, rn);
  }
  return ops.map((o) => ({
    ...o,
    query: o.query.map((p) => ({ ...p, type: rn(p.type) })),
    ...(o.headers
      ? { headers: o.headers.map((p) => ({ ...p, type: rn(p.type) })) }
      : {}),
    ...(o.body ? { body: { ...o.body, type: rn(o.body.type) } } : {}),
    ...(o.response ? { response: rn(o.response) } : {}),
  }));
}

const PREFIX = "older:";

/**
 * The TypeSpec resource with the operations only older API versions have,
 * taken from the Swagger resource of the same type and instance path, and
 * the project's types plus the ones those operations use. Null when nothing
 * is carried.
 *
 * @param tsVersions the TypeSpec project's API versions: an operation is
 *   carried with the other versions only, since TypeSpec has the last word on
 *   its own
 */
export function carryOlderOperations(
  target: { resource: Resource; ir: IrProject },
  older: { resource: Resource; ir: IrProject; history: SwaggerHistory },
  tsVersions: Set<string>,
): { resource: Resource; ir: IrProject; carried: string[] } | null {
  const have = new Set(target.resource.operations.map(opKey));
  // A resource with a fixed name (sites/{name}/config/logs) is not listed:
  // older Swagger gives every config/* type the shared config collection's
  // list, which returns other types.
  const fixedName = !/\}\/?$/.test(target.resource.instancePath);
  const carried: IrOperation[] = [];
  for (const op of older.resource.operations) {
    if (have.has(opKey(op))) continue;
    if (fixedName && op.kind === "list") continue;
    const versions = older.history.opVersions(op.verb, op.path)
      .filter((v) => !tsVersions.has(v)).sort().reverse();
    if (!versions.length) continue;
    have.add(opKey(op));
    carried.push({ ...op, versions });
  }
  if (!carried.length) return null;

  // The Swagger types those operations use, renamed so they can't collide
  // with the project's own.
  const types = { ...target.ir.types };
  const ops = importOperationTypes(carried, older.ir.types, types, PREFIX);
  return {
    resource: {
      ...target.resource,
      operations: [...target.resource.operations, ...ops],
    },
    ir: { ...target.ir, types },
    carried: ops.map((o) => `${o.verb} ${o.path}`),
  };
}
