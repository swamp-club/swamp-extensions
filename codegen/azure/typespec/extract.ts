// Compiles one ARM TypeSpec project and writes its IrProject as JSON.
//
//   deno run --allow-read --allow-write --allow-env --allow-sys \
//     extract.ts <path/to/main.tsp> <out.json>
//
// Runs in this directory's own Deno project (nodeModulesDir: manual) because
// the TypeSpec compiler imports its libraries at run time with Node module
// resolution. The specs checkout must resolve these node_modules (the Azure
// pipeline links <specs>/node_modules to this directory's node_modules).

import {
  compile,
  type CompilerOptions,
  type DecoratorApplication,
  getDiscriminator,
  getDoc,
  getLifecycleVisibilityEnum,
  getNamespaceFullName,
  getVisibilityForClass,
  isArrayModelType,
  isKey,
  isRecordModelType,
  isSecret,
  type Model,
  type ModelProperty,
  NodeHost,
  type Program,
  resolveCompilerOptions,
  type Scalar,
  type Type,
} from "@typespec/compiler";
import {
  type ArmResourceOperation,
  resolveArmResources,
  type ResolvedResource,
} from "@azure-tools/typespec-azure-resource-manager";
import { getLroMetadata } from "@azure-tools/typespec-azure-core";
import { getAllHttpServices } from "@typespec/http";
import {
  getAddedOnVersions,
  getRemovedOnVersions,
  getRenamedFrom,
  getVersions,
} from "@typespec/versioning";
import { dirname, join } from "node:path";
import type {
  IrModel,
  IrOperation,
  IrOperationKind,
  IrParam,
  IrProject,
  IrProp,
  IrResource,
  IrScalar,
  IrType,
  IrTypeRef,
  IrVisibility,
} from "../ir.ts";
import { classifyProviderPath, isNestedOperation } from "../providerOps.ts";

const [mainFile, outFile] = Deno.args;
if (!mainFile || !outFile) {
  console.error("usage: extract.ts <main.tsp> <out.json>");
  Deno.exit(64);
}
const projectName = mainFile.split("/specification/")[1] ?? mainFile;

function write(project: IrProject): void {
  Deno.writeTextFileSync(outFile, JSON.stringify(project));
}

function failed(message: string): never {
  write({
    schemaVersion: 1,
    project: projectName,
    namespaceVersions: [],
    resources: [],
    types: {},
    warnings: [],
    compileError: message.slice(0, 4000),
  });
  Deno.exit(0);
}

let program: Program;
try {
  // Honour the project's language features; skip its linter rule sets, which
  // are workspace packages of the specs repo.
  const [options] = await resolveCompilerOptions(NodeHost, {
    entrypoint: mainFile,
    configPath: join(dirname(mainFile), "tspconfig.yaml"),
    cwd: dirname(mainFile),
  });
  // The compiler reads language features from `configFile.features`
  // (isCompilerFeatureEnabled), a field its public CompilerOptions type omits.
  type WithConfigFile = CompilerOptions & { configFile?: unknown };
  const withConfig: WithConfigFile = {
    noEmit: true,
    configFile: (options as WithConfigFile).configFile,
  };
  program = await compile(NodeHost, mainFile, withConfig);
} catch (e) {
  failed(`compile threw: ${e instanceof Error ? e.stack ?? e.message : e}`);
}
const errors = program.diagnostics.filter((d) => d.severity === "error");
if (errors.length > 0) {
  failed(errors.slice(0, 10).map((e) => `${e.code}: ${e.message}`).join("\n"));
}

const lifecycle = getLifecycleVisibilityEnum(program);
const warnings: string[] = [];
const types: Record<IrTypeRef, IrType> = {};

// ------------------------------------------------------------------ types

const modelIds = new Map<Model, IrTypeRef>();
const usedModelIds = new Set<string>();
let anonCounter = 0;

function stdScalar(s: Scalar): string {
  let cur: Scalar = s;
  while (cur.baseScalar && cur.namespace?.name !== "TypeSpec") {
    cur = cur.baseScalar;
  }
  return cur.name;
}

function scalarKind(name: string): IrScalar {
  if (/^(u?int\d+|integer|safeint)$/.test(name)) return "integer";
  if (/^(float\d*|numeric|decimal\d*)$/.test(name)) return "number";
  if (name === "boolean") return "boolean";
  return "string";
}

function put(id: IrTypeRef, t: IrType): IrTypeRef {
  if (!(id in types)) types[id] = t;
  return id;
}

function scalarRef(s: IrScalar): IrTypeRef {
  return put(`scalar:${s}`, { kind: "scalar", scalar: s });
}

function visibility(prop: ModelProperty): IrVisibility[] {
  try {
    const members = getVisibilityForClass(program, prop, lifecycle);
    return [...members].map((m) => m.name as IrVisibility).sort();
  } catch {
    return ["Create", "Delete", "Query", "Read", "Update"];
  }
}

function allProps(model: Model): ModelProperty[] {
  const chain: Model[] = [];
  for (let m: Model | undefined = model; m; m = m.baseModel) chain.unshift(m);
  const out = new Map<string, ModelProperty>();
  for (const m of chain) for (const [n, p] of m.properties) out.set(n, p);
  return [...out.values()];
}

/** True when the model or a base spreads a record (`...Record<unknown>`). */
function hasIndexer(m: Model): boolean {
  for (let cur: Model | undefined = m; cur; cur = cur.baseModel) {
    if (cur.indexer) return true;
  }
  return false;
}

/**
 * The version a property was (last) added in and removed in. A property
 * removed and later re-added is treated as present from its first addition:
 * the runtime keeps one interval per field, and dropping a field from every
 * later version would be worse than sending it to the versions in the gap.
 */
function availability(p: ModelProperty): { added?: string; removed?: string } {
  // Only this service's versions: a property from a shared library (common
  // types) carries that library's versions (v4, v5), which are not API
  // versions and must not limit when it is sent.
  const ours = new Set(namespaceVersions);
  const added = (getAddedOnVersions(program, p) ?? []).map((v) => v.value)
    .filter((v) => ours.has(v));
  const removed = (getRemovedOnVersions(program, p) ?? []).map((v) => v.value)
    .filter((v) => ours.has(v));
  const lastAdded = added.at(-1);
  const lastRemoved = removed.at(-1);
  if (lastRemoved && lastAdded && lastAdded > lastRemoved) {
    return { added: added[0] };
  }
  return { added: added[0], removed: lastRemoved };
}

function propIr(p: ModelProperty): IrProp {
  const { added, removed } = availability(p);
  const secret = isSecret(program, p) ||
    (p.type.kind === "Scalar" && isSecret(program, p.type));
  const prop: IrProp = {
    name: p.name,
    type: typeRef(p.type),
    optional: p.optional,
    visibility: visibility(p),
    secret,
  };
  const doc = getDoc(program, p);
  if (doc) prop.doc = doc;
  // Only a key serialized as `name` is a body field; other keys
  // (vmssExtensionName) are path parameters only.
  if (p.name === "name" && isKey(program, p)) prop.key = true;
  if (added) prop.added = added;
  if (removed) prop.removed = removed;
  return prop;
}

function modelRef(m: Model): IrTypeRef {
  const known = modelIds.get(m);
  if (known) return known;
  let id: string;
  if (m.name) {
    const base = `model:${
      m.namespace ? namespaceName(m.namespace) + "." : ""
    }${m.name}`;
    id = base;
    for (let i = 2; usedModelIds.has(id); i++) id = `${base}#${i}`;
  } else {
    id = `model:anon${++anonCounter}`;
  }
  usedModelIds.add(id);
  modelIds.set(m, id);
  // Reserve the id before walking properties so recursion terminates.
  types[id] = { kind: "model", name: m.name, props: [], polymorphic: false };
  const props = mergeRenames(allProps(m));
  const disc = getDiscriminator(program, m);
  const model: IrModel = {
    kind: "model",
    name: m.name,
    props,
    polymorphic: !!disc,
    additionalProperties: hasIndexer(m),
  };
  types[id] = model;
  if (disc) {
    const subtypes: Record<string, IrTypeRef> = {};
    const walk = (base: Model) => {
      for (const sub of base.derivedModels) {
        const value = discriminatorValue(sub, disc.propertyName);
        if (value !== null && !(value in subtypes)) {
          subtypes[value] = modelRef(sub);
        }
        walk(sub);
      }
    };
    walk(m);
    if (Object.keys(subtypes).length) {
      model.discriminator = { property: disc.propertyName, subtypes };
    }
  }
  return id;
}

/**
 * Props, with TypeSpec's replace-by-rename pattern folded into one field: a
 * property removed at version V and renamed from X there (SQL's
 * legacyCreateMode, sent as createMode before V) next to a new X added at V
 * is one wire field, X, present in every version.
 */
function mergeRenames(list: ModelProperty[]): IrProp[] {
  const irs = list.map(propIr);
  const index = new Map(irs.map((p, i) => [p.name, i]));
  const drop = new Set<number>();
  list.forEach((p, i) => {
    for (const r of getRenamedFrom(program, p) ?? []) {
      const j = index.get(r.oldName);
      if (j === undefined || j === i) continue;
      const legacy = irs[i];
      const current = irs[j];
      if (legacy.removed && legacy.removed === current.added) {
        delete current.added;
        if (legacy.added) current.added = legacy.added;
        drop.add(i);
      }
    }
  });
  return irs.filter((_, i) => !drop.has(i));
}

/** A subtype's discriminator value: its literal or enum-member property type. */
function discriminatorValue(m: Model, property: string): string | null {
  for (let cur: Model | undefined = m; cur; cur = cur.baseModel) {
    const t = cur.properties.get(property)?.type;
    if (!t) continue;
    if (t.kind === "String") return t.value;
    if (t.kind === "EnumMember") return String(t.value ?? t.name);
    // A member of an extensible union (kind: RoleTypes.IOT).
    if (t.kind === "UnionVariant" && t.type.kind === "String") {
      return t.type.value;
    }
    return null;
  }
  return null;
}

interface NamespaceLike {
  name: string;
  namespace?: NamespaceLike;
}

function namespaceName(ns: NamespaceLike): string {
  const parts: string[] = [];
  for (let n: NamespaceLike | undefined = ns; n && n.name; n = n.namespace) {
    parts.unshift(n.name);
  }
  return parts.join(".");
}

/**
 * True when client generators are told to treat the type as free-form JSON
 * for every client but a named one (Data Factory's
 * `@alternateType(unknown, "!csharp")` on Dfe<T>): its modelled shape is a
 * C# convenience, not the wire format.
 */
function freeFormOnTheWire(t: Type): boolean {
  const decorators =
    (t as { decorators?: DecoratorApplication[] }).decorators ?? [];
  return decorators.some((d) => {
    if (d.definition?.name !== "@alternateType") return false;
    const target = d.args[0]?.value as Type | undefined;
    const scope = d.args[1]?.jsValue;
    return target?.kind === "Intrinsic" && target.name === "unknown" &&
      (scope === undefined ||
        (typeof scope === "string" && scope.startsWith("!")));
  });
}

function typeRef(t: Type): IrTypeRef {
  if (freeFormOnTheWire(t)) return scalarRef("unknown");
  switch (t.kind) {
    case "Scalar":
      return scalarRef(scalarKind(stdScalar(t)));
    case "Intrinsic":
      return scalarRef(t.name === "null" ? "null" : "unknown");
    case "String":
    case "Number":
    case "Boolean":
      return put(`lit:${JSON.stringify(t.value)}`, {
        kind: "literal",
        value: t.value,
      });
    case "Enum": {
      const values = [...t.members.values()].map((m) => m.value ?? m.name);
      return put(`enum:${JSON.stringify(values)}`, {
        kind: "enum",
        values,
        open: false,
      });
    }
    case "EnumMember":
      return put(`lit:${JSON.stringify(t.value ?? t.name)}`, {
        kind: "literal",
        value: t.value ?? t.name,
      });
    case "Union": {
      const variants = [...t.variants.values()].map((v) => v.type);
      const nonNull = variants.filter((v) =>
        !(v.kind === "Intrinsic" && v.name === "null")
      );
      const nullable = nonNull.length !== variants.length;
      const strLits = nonNull.filter((v) => v.kind === "String").map((v) =>
        (v as { value: string }).value
      );
      const openString = nonNull.some((v) =>
        v.kind === "Scalar" && stdScalar(v) === "string"
      );
      let ref: IrTypeRef;
      if (
        nonNull.length > 0 &&
        nonNull.every((v) =>
          v.kind === "String" ||
          (v.kind === "Scalar" && stdScalar(v) === "string")
        )
      ) {
        ref = put(
          `enum:${JSON.stringify(strLits)}${openString ? ":open" : ""}`,
          {
            kind: "enum",
            values: strLits,
            open: openString,
          },
        );
      } else if (nonNull.length === 1) {
        ref = typeRef(nonNull[0]);
      } else {
        const refs = nonNull.map(typeRef);
        ref = put(`union:${refs.join("|")}`, { kind: "union", variants: refs });
      }
      if (!nullable) return ref;
      const n = scalarRef("null");
      return put(`union:${ref}|${n}`, { kind: "union", variants: [ref, n] });
    }
    case "UnionVariant":
      return typeRef(t.type);
    case "ModelProperty":
      return typeRef(t.type);
    case "Tuple":
      return put(`array:${scalarRef("unknown")}`, {
        kind: "array",
        items: scalarRef("unknown"),
      });
    case "Model": {
      if (isArrayModelType(t)) {
        const items = typeRef(t.indexer!.value);
        return put(`array:${items}`, { kind: "array", items });
      }
      if (isRecordModelType(t) && t.properties.size === 0) {
        const values = typeRef(t.indexer!.value);
        return put(`record:${values}`, { kind: "record", values });
      }
      // A model with no properties at all (`labels?: {}`) is free-form JSON
      // on the wire (Swagger: a bare `type: object`), not an empty object.
      if (
        allProps(t).length === 0 && !hasIndexer(t) &&
        !getDiscriminator(program, t) && t.derivedModels.length === 0
      ) {
        return scalarRef("unknown");
      }
      return modelRef(t);
    }
    default:
      return scalarRef("unknown");
  }
}

// ------------------------------------------------------------------ resources

function resourceTypeOf(
  r: ResolvedResource,
): { provider: string; types: string[] } {
  if (r.resourceType.provider && r.resourceType.types.length > 0) {
    return r.resourceType;
  }
  // Some extension resources (role assignments) come back with an empty
  // provider and type list; read them from the instance path.
  const tail = r.resourceInstancePath.split("/providers/").pop()!.split("/");
  return {
    provider: tail[0],
    types: tail.slice(1).filter((_, i) => i % 2 === 0),
  };
}

function typeKey(r: ResolvedResource): string {
  const t = resourceTypeOf(r);
  return `${t.provider}/${t.types.join("/")}`.toLowerCase();
}

let all: ResolvedResource[];
try {
  all = resolveArmResources(program).resources ?? [];
} catch (e) {
  failed(`resolveArmResources: ${e instanceof Error ? e.message : e}`);
}

const namespaceVersions: string[] = (() => {
  if (all.length === 0) return [];
  const v = getVersions(program, all[0].type);
  return v.length === 2 ? v[1].getVersions().map((x) => x.value) : [];
})();

// Which versions each resource type and operation exists in.
const typeVersions = new Map<string, string[]>();
const opVersions = new Map<string, string[]>();
const push = (m: Map<string, string[]>, k: string, v: string) => {
  const list = m.get(k) ?? [];
  if (!list.includes(v)) list.push(v);
  m.set(k, list);
};
const operationsOf = (r: ResolvedResource): ArmResourceOperation[] => [
  ...Object.values(r.operations.lifecycle).flat().filter(
    Boolean,
  ) as ArmResourceOperation[],
  ...r.operations.lists,
  ...r.operations.actions,
];
for (const version of namespaceVersions) {
  let projected: ResolvedResource[] = [];
  try {
    projected = resolveArmResources(program, { version }).resources ?? [];
  } catch (e) {
    warnings.push(
      `projection at ${version} failed: ${e instanceof Error ? e.message : e}`,
    );
  }
  for (const r of projected) {
    const k = typeKey(r);
    push(typeVersions, k, version);
    for (const op of operationsOf(r)) {
      push(opVersions, opKey(k, op), version);
    }
  }
}

/**
 * Identifies an operation across version projections by verb and path:
 * same-named operations of different groups differ by path, and an
 * interface renamed between versions (GoalAssignmentsOld -> GoalAssignments)
 * keeps both.
 */
function opKey(k: string, op: ArmResourceOperation): string {
  const path = op.path.replace(/\{[^}]+\}/g, "{}").toLowerCase();
  return `${k}#${op.httpOperation.verb}#${path}`;
}

function isLro(op: ArmResourceOperation): boolean {
  try {
    return !!getLroMetadata(program, op.operation);
  } catch {
    return false;
  }
}

function operationIr(
  k: string,
  op: ArmResourceOperation,
  kind: IrOperationKind,
): IrOperation {
  const http = op.httpOperation;
  const toParam = (p: { name: string; param: ModelProperty }): IrParam => {
    const param: IrParam = {
      name: p.name,
      type: typeRef(p.param.type),
      optional: p.param.optional,
      secret: isSecret(program, p.param),
    };
    const doc = getDoc(program, p.param);
    if (doc) param.doc = doc;
    return param;
  };
  const query: IrParam[] = http.parameters.parameters
    .filter((p) => p.type === "query" && p.name !== "api-version")
    .map(toParam);
  // Caller-supplied headers (If-Match, If-None-Match, ...); the runtime sets
  // content-type and accept itself.
  const headers: IrParam[] = http.parameters.parameters
    .filter((p) =>
      p.type === "header" &&
      !["content-type", "accept"].includes(p.name.toLowerCase())
    )
    .map(toParam);
  const ir: IrOperation = {
    name: op.name,
    group: op.operationGroup,
    kind,
    verb: http.verb.toUpperCase() as IrOperation["verb"],
    path: op.path,
    lro: isLro(op),
    query,
    versions: (opVersions.get(opKey(k, op)) ?? []).slice().sort(),
  };
  if (headers.length) ir.headers = headers;
  const body = http.parameters.body;
  // `void` and `never` request bodies mean the operation takes none.
  if (body && body.type.kind !== "Intrinsic") {
    const t = body.type;
    ir.body = {
      type: typeRef(t),
      // A model with properties that also spreads a record (Data Factory's
      // Factory) is still a model; only a bare array or record isn't.
      model: t.kind === "Model" && t.name !== "" && !isArrayModelType(t) &&
        !(isRecordModelType(t) && t.properties.size === 0),
    };
  }
  for (const r of http.responses) {
    const code = typeof r.statusCodes === "number" ? r.statusCodes : 0;
    if (code < 200 || code >= 300) continue;
    const withBody = r.responses.find((x) =>
      x.body && x.body.type.kind !== "Intrinsic"
    );
    if (withBody?.body) {
      ir.response = typeRef(withBody.body.type);
      break;
    }
  }
  const doc = getDoc(program, op.operation);
  if (doc) ir.doc = doc;
  return ir;
}

// Lifecycle operations the resolver doesn't attribute to their resource (a
// PUT declared with Foundations.ArmCreateOperation, as Cosmos DB's account
// is): any PUT, PATCH or DELETE on the instance path itself.
const httpOps = (() => {
  try {
    return getAllHttpServices(program)[0].flatMap((s) => s.operations);
  } catch {
    return [];
  }
})();
const shape = (p: string) => p.replace(/\{[^}]+\}/g, "{}").toLowerCase();
const LIFECYCLE_VERB = {
  put: "createOrUpdate",
  patch: "update",
  delete: "delete",
} as const;
function unattributed(
  r: ResolvedResource,
): Partial<
  Record<"createOrUpdate" | "update" | "delete", ArmResourceOperation>
> {
  const known = new Set(operationsOf(r).map((o) => o.operation));
  const out: Partial<
    Record<"createOrUpdate" | "update" | "delete", ArmResourceOperation>
  > = {};
  for (const h of httpOps) {
    const kind = LIFECYCLE_VERB[h.verb as keyof typeof LIFECYCLE_VERB];
    if (!kind || out[kind] || r.operations.lifecycle[kind]?.length) continue;
    if (known.has(h.operation)) continue;
    if (shape(h.path) !== shape(r.resourceInstancePath)) continue;
    out[kind] = {
      name: h.operation.name,
      kind,
      operation: h.operation,
      operationGroup: h.operation.interface?.name ?? "",
      resourceModelName: r.type.name,
      path: h.path,
      httpOperation: h,
    };
  }
  return out;
}

const resources: IrResource[] = [];
for (const r of all) {
  const k = typeKey(r);
  const t = resourceTypeOf(r);
  const lc = r.operations.lifecycle;
  // Unattributed operations exist in every version their resource does,
  // from the version they were added in.
  const extra = unattributed(r);
  for (const op of Object.values(extra)) {
    const added = (getAddedOnVersions(program, op.operation) ?? [])[0]?.value;
    for (const v of typeVersions.get(k) ?? []) {
      if (!added || v >= added) push(opVersions, opKey(k, op), v);
    }
  }
  const ops: IrOperation[] = [];
  const first = (
    list: ArmResourceOperation[] | undefined,
    kind: IrOperationKind,
  ) => {
    if (list && list.length > 0) ops.push(operationIr(k, list[0], kind));
  };
  try {
    first(lc.read, "read");
    first(
      lc.createOrUpdate?.length
        ? lc.createOrUpdate
        : extra.createOrUpdate && [extra.createOrUpdate],
      "createOrUpdate",
    );
    first(
      lc.update?.length ? lc.update : extra.update && [extra.update],
      "update",
    );
    first(
      lc.delete?.length ? lc.delete : extra.delete && [extra.delete],
      "delete",
    );
    for (const op of r.operations.lists) ops.push(operationIr(k, op, "list"));
    for (const op of r.operations.actions) {
      ops.push(operationIr(k, op, "action"));
    }
    const resource: IrResource = {
      provider: t.provider,
      types: t.types,
      kind: r.kind,
      singleton: !!r.singleton,
      instancePath: r.resourceInstancePath,
      model: typeRef(r.type),
      versions: (typeVersions.get(k) ?? []).slice().sort(),
      operations: ops,
    };
    const doc = getDoc(program, r.type);
    if (doc) resource.doc = doc;
    resources.push(resource);
  } catch (e) {
    warnings.push(`${k}: ${e instanceof Error ? e.message : e}`);
  }
}

// Operations no resource claims and that have no resource behind them (name
// checks, a location's capabilities, tenant queries), for the provider model
// (codegen/designs/azure.md §16).
const claimed = new Set(
  all.flatMap((r) =>
    [...operationsOf(r), ...Object.values(unattributed(r))].map((o) =>
      o!.operation
    )
  ),
);
/** The project's versions the operation (or its interface) exists in. */
function versionsOf(h: (typeof httpOps)[number]): string[] {
  const of = (t: Parameters<typeof getAddedOnVersions>[1] | undefined) => ({
    added: t ? (getAddedOnVersions(program, t) ?? [])[0]?.value : undefined,
    removed: t
      ? (getRemovedOnVersions(program, t) ?? []).slice(-1)[0]?.value
      : undefined,
  });
  const op = of(h.operation);
  const iface = of(h.operation.interface);
  const added = [op.added, iface.added].filter(Boolean).sort().pop();
  const removed = [op.removed, iface.removed].filter(Boolean).sort()[0];
  return namespaceVersions.filter((v) =>
    (!added || v >= added) && (!removed || v < removed)
  ).sort();
}
const providerOperations: IrOperation[] = [];
const nestedOperations: IrOperation[] = [];
const seenProviderOps = new Set<string>();
/**
 * A provider-action template (ArmProviderActionSync) spells the namespace as
 * a placeholder the ARM emitter replaces; the operation's own namespace is
 * the real one (Microsoft.Education's redeemInvitationCode).
 */
const PLACEHOLDER = "Microsoft.ThisWillBeReplaced";
function realPath(h: (typeof httpOps)[number]): string {
  if (!h.path.includes(PLACEHOLDER) || !h.operation.namespace) return h.path;
  return h.path.replace(
    PLACEHOLDER,
    getNamespaceFullName(h.operation.namespace),
  );
}
for (const h0 of httpOps) {
  if (claimed.has(h0.operation)) continue;
  const h = { ...h0, path: realPath(h0) };
  if (h.path.includes(PLACEHOLDER)) continue;
  const provider = classifyProviderPath(h.path).provider;
  // Below a resource: a method of the nearest modelled resource (§17).
  const nested = !provider && isNestedOperation(h.verb, h.path);
  if (!provider && !nested) continue;
  const key = `${h.verb} ${h.path.replace(/\{[^}]+\}/g, "{}").toLowerCase()}`;
  if (seenProviderOps.has(key)) continue;
  seenProviderOps.add(key);
  try {
    // Wrapped as the resolver wraps an operation, so it is typed the same way.
    const ir = operationIr("provider", {
      name: h.operation.name,
      kind: "action",
      operation: h.operation,
      // An operation outside any interface: grouped as Swagger groups one
      // with no group in its operationId.
      operationGroup: h.operation.interface?.name ?? "Operations",
      resourceModelName: "",
      path: h.path,
      httpOperation: h,
    } as ArmResourceOperation, "action");
    ir.versions = versionsOf(h);
    (provider ? providerOperations : nestedOperations).push(ir);
  } catch (e) {
    warnings.push(
      `provider operation ${h.path}: ${e instanceof Error ? e.message : e}`,
    );
  }
}

write({
  schemaVersion: 1,
  project: projectName,
  namespaceVersions,
  resources,
  ...(providerOperations.length ? { providerOperations } : {}),
  ...(nestedOperations.length ? { nestedOperations } : {}),
  types,
  warnings,
});
