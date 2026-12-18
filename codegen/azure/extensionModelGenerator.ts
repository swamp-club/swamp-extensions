// One IR resource -> one swamp extension model file (codegen/designs/azure.md).
//
// A model manages exactly one ARM resource: its identity (subscription,
// resource group, parents, name) and desired state are global arguments, and
// no method takes an identifier.

import { generateCopyrightHeader } from "../shared/licenseGenerator.ts";
import type {
  IrOperation,
  IrProp,
  IrResource,
  IrType,
  IrTypeRef,
} from "./ir.ts";
import {
  extensionSlug,
  lowerFirst,
  modelFileName,
  resourceSlug,
  singular,
  upperFirst,
} from "./naming.ts";
import type { SwaggerHistory } from "./swagger.ts";
import { DEFAULT_LIST, identity, operationKeys } from "./modelNames.ts";
import { isWritable, writableFieldPaths, ZodEmitter } from "./zodEmitter.ts";

/** Lifecycle method names; an action with one of these names is renamed. */
const RESERVED = new Set(["create", "get", "update", "delete", "list", "sync"]);

/**
 * Actions whose response is stored in the vault-backed `secretResult`
 * resource even when no field is marked @secret (e.g. storage listKeys).
 */
const SECRET_ACTION =
  /keys?$|secrets?$|credentials?$|connectionstrings?$|sas$|sas(uri|url)s?$|callbackurls?$|token$|tokens$|password$|^regenerate|^grantaccess|applicationsettings|appsettings|publishingcredentials|accessprofile|kubeconfigs?$|bootdiagnosticsdata$|vpnclientpackage|vpnprofile/i;

const q = (s: string) => JSON.stringify(s);

export interface AzureModelInput {
  resource: IrResource;
  types: Record<IrTypeRef, IrType>;
  /** API versions declared by the TypeSpec project (its Versions enum). */
  namespaceVersions: string[];
  /** Older Swagger versions of the namespace; null when there are none. */
  history: SwaggerHistory | null;
  /** Name suffix of this instance path among the type's variants. */
  variantSuffix?: string;
  /** Spec folder the type comes from (splits Microsoft.Network). */
  folder?: string;
  /** Its published name, which overrides the naming rules (modelNames.ts). */
  name?: { extension: string; slug: string; fileName: string };
  /** Its published method names by operation (modelNames.ts operationKey). */
  publishedMethods?: Record<string, string>;
}

/** A method argument and the name it has on the wire. */
interface ArgMapping {
  arg: string;
  wire: string;
}

interface OpDescriptor {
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
}

export interface AzureModelReport {
  key: string;
  modelType: string;
  knownVersions: number;
  swaggerOnlyVersions: number;
  actions: number;
  secretResultActions: string[];
  secretFields: number;
  polymorphicModels: number;
  scope: "resourceGroup" | "subscription" | "tenant" | "extension" | "other";
  /** Where the schema came from. */
  source: "typespec" | "swagger";
}

export interface AzureModel {
  /** ARM resource type, e.g. Microsoft.Compute/virtualMachines */
  key: string;
  /** Its identity in the published-name record (modelNames.ts). */
  identity: string;
  /** Its method names by operation, for the published-name record. */
  methodNames: Record<string, string>;
  namespace: string;
  slug: string;
  modelType: string;
  fileName: string;
  /** Global argument names, for upgrade diffs. */
  globalArgNames: string[];
  /** Number of API versions the model covers (used to pick between duplicates). */
  knownVersions: number;
  /** True when at least one known API version is stable. */
  hasStable: boolean;
  /** Newest known API version (stable or preview). */
  newestVersion: string;
  report: AzureModelReport;
  render(version: string, upgradesBlock?: string): string;
}

export type BuildResult = AzureModel | { skipped: string; key: string };

function scopeOf(path: string): AzureModelReport["scope"] {
  if (
    path.startsWith(
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/",
    )
  ) {
    return "resourceGroup";
  }
  if (path.startsWith("/subscriptions/{subscriptionId}/")) {
    return "subscription";
  }
  if (path.startsWith("/providers/")) return "tenant";
  if (/^\/\{[^}]+\}/.test(path)) return "extension";
  return "other";
}

/**
 * True for a GA API version. Preview versions are generated too (§2, "Stable
 * and preview"); the runtime calls one only when no stable version is shared.
 */
export function isStable(version: string): boolean {
  return !/preview/i.test(version);
}

/** All versions, newest first, without duplicates. */
function newestFirst(versions: Iterable<string>): string[] {
  return [...new Set(versions)].sort().reverse();
}

export function buildAzureModel(input: AzureModelInput): BuildResult {
  const { resource: r, types, history } = input;
  const key = `${r.provider}/${r.types.join("/")}`;
  // The pipeline names each model from the published-name record
  // (modelNames.ts); without one, the naming rules apply directly: a type at
  // several scopes or fixed names is one model per instance path (variants.ts).
  const ns = input.name?.extension ??
    extensionSlug(r.provider, r.types, input.folder);
  const slug = input.name?.slug ??
    resourceSlug(r.types) + (input.variantSuffix ?? "");
  const fileName = input.name?.fileName ?? modelFileName(slug);
  const modelType = `@swamp/azure/${ns}/${slug}`;
  const em = new ZodEmitter(types);
  const tsVersions = new Set(input.namespaceVersions);
  const swaggerVersions = (verb: string, p: string) =>
    history
      ? history.opVersions(verb, p).filter((v) => !tsVersions.has(v))
      : [];
  /** API versions (stable and preview) an operation exists in: TypeSpec plus Swagger. */
  const opVersions = (op: IrOperation) =>
    newestFirst([...op.versions, ...swaggerVersions(op.verb, op.path)]);

  // An operation no API version declares (an unversioned leftover) is left out.
  const versionedOps = r.operations.filter((o) => opVersions(o).length > 0);
  const byKind = (k: IrOperation["kind"]) =>
    versionedOps.filter((o) => o.kind === k);
  const read = byKind("read")[0];
  const put = byKind("createOrUpdate")[0];
  const patch = byKind("update")[0];
  const del = byKind("delete")[0];
  const lists = byKind("list");
  const actions = byKind("action");
  if (!r.operations.some((o) => o.kind === "read")) {
    return { skipped: "no read operation", key };
  }
  if (!read) return { skipped: "no API version", key };
  // Generic paths whose resource type is itself a parameter
  // (/{parentType}/{parentName}/privateEndpointConnections/{name}).
  if (r.types.some((t) => /[{}]/.test(t))) {
    return { skipped: "resource type is a path parameter", key };
  }
  // Operation groups addressed only by a full resource ID (`/{roleAssignmentId}`)
  // duplicate a properly scoped type and have no namespace of their own. Their
  // provider isn't a namespace; the path alone can't tell them apart, since
  // resource groups (/subscriptions/{id}/resourcegroups/{name}) have no
  // /providers/ segment either.
  if (!/^[A-Za-z][\w]*\.[\w.]+$/.test(r.provider)) {
    return { skipped: "addressed only by a full resource ID", key };
  }

  // ---------------------------------------------------------- identity
  const path = r.instancePath;
  // Unique: a few specs repeat a parameter name in one path (Relay's
  // .../privateEndpointConnections/{x}/operationStatus/{x}).
  const params = [
    ...new Set([...path.matchAll(/\{([^}]+)\}/g)].map((m) => m[1])),
  ];
  const segs = path.split("/");
  const lastSeg = segs[segs.length - 1];
  const nameParam = r.singleton || !/^\{.+\}$/.test(lastSeg)
    ? null
    : params[params.length - 1];
  const scopeParam = /^\/\{([^}]+)\}/.exec(path)?.[1] ?? null;
  // A parent parameter literally called {name} would clash with our `name`;
  // name it after its type instead (hostingEnvironments/{name} -> hostingEnvironmentName).
  const globalFor = (p: string): string => {
    if (p === nameParam) return "name";
    if (p !== "name") return p;
    const typeSeg = segs[segs.indexOf("{name}") - 1] ?? "parent";
    return `${lowerFirst(singular(typeSeg))}Name`;
  };
  const pathParams: Record<string, string> = Object.fromEntries(
    params.map((p) => [p, globalFor(p)]),
  );
  const identNames = new Set(Object.values(pathParams));

  const identLines: string[] = [];
  for (const p of params) {
    const g = pathParams[p];
    let desc: string;
    if (g === "subscriptionId") {
      desc = "Subscription ID; defaults to AZURE_SUBSCRIPTION_ID.";
    } else if (g === "name") {
      desc = `Name of the ${slug} (path parameter ${p}).`;
    } else if (p === scopeParam) {
      desc = `Resource ID this ${slug} applies to (path parameter ${p}).`;
    } else desc = `Path parameter ${p}.`;
    identLines.push(`  ${q(g)}: z.string().describe(${q(desc)}).optional(),`);
  }

  // ---------------------------------------------------------- desired state
  // Global arguments accept every field create or update can send; each
  // request body is then parsed out of them by its own schema (§6), so the
  // PUT carries Create-visible fields and the PATCH Update-visible ones, at
  // every depth, with polymorphic models narrowed to their subtype.
  const globals = new Map<string, string>();
  const globalTypes = new Map<string, IrProp[]>();
  const required: string[] = [];
  const bodyModelOf = (op?: IrOperation) =>
    op?.body && types[op.body.type]?.kind === "model"
      ? em.model(op.body.type)
      : null;
  const putModel = bodyModelOf(put);
  const patchModel = bodyModelOf(patch);
  // accessToken and endpoint are the models' own plumbing arguments.
  const plumbing = (n: string) => {
    if (n === "accessToken" || n === "endpoint") {
      throw new Error(
        `${key}: body field '${n}' would shadow a plumbing argument`,
      );
    }
  };
  /** A body model's own fields, then its subtypes' (polymorphic root bodies). */
  const fieldsOf = (m: NonNullable<typeof putModel>): IrProp[] => [
    ...m.props,
    ...Object.values(m.discriminator?.subtypes ?? {}).flatMap((s) =>
      em.model(s)?.props ?? []
    ),
  ];
  const addGlobal = (p: IrProp) => {
    if (identNames.has(p.name) || p.name === "name") return;
    plumbing(p.name);
    const seen = globalTypes.get(p.name) ?? [];
    if (seen.some((x) => x.type === p.type)) return;
    seen.push(p);
    globalTypes.set(p.name, seen);
    // Its place in the argument order; the schema is emitted once every
    // model it can have is known (emitting early left orphaned schemas).
    if (!globals.has(p.name)) globals.set(p.name, "");
  };
  for (const p of putModel ? fieldsOf(putModel) : []) {
    if (!isWritable(p)) continue;
    if (
      !p.optional && putModel!.props.includes(p) && !required.includes(p.name)
    ) {
      if (!identNames.has(p.name) && p.name !== "name") required.push(p.name);
    }
    addGlobal(p);
  }
  for (const p of patchModel ? fieldsOf(patchModel) : []) {
    if (p.visibility.includes("Update")) addGlobal(p);
  }
  // Bodies or subtypes that carry a field with different models (storage
  // account `properties`, each Kusto data connection's) accept them all.
  for (const [name, seen] of globalTypes) {
    const kinds = [...new Set(seen.map((x) => x.type))];
    globals.set(
      name,
      kinds.length === 1
        ? em.prop(seen[0], "in", true)
        : em.decorate(seen[0], em.merged(kinds), "in", true),
    );
  }
  // A body that isn't an object model (a list, a map, plain text) is one
  // global argument sent as is.
  const RAW_BODY = "requestBody";
  const rawBody = [put, patch].find((o) => o?.body && !bodyModelOf(o));
  if (rawBody?.body) {
    globals.set(
      RAW_BODY,
      `${em.type(rawBody.body.type, "in")}.describe(${
        q("Request body, sent as is.")
      }).optional()`,
    );
  }
  // The root body never carries identity or plumbing, except its own `name`
  // when the body model has one to send (an extension, a connection, a
  // TypeSpec resource key): that is the identity name.
  const omit = new Set(
    [...identNames, "accessToken", "endpoint"].filter((n) => n !== "name"),
  );
  // Each body schema is its own const typed z.ZodType: assigning a large
  // union straight into a BodySpec makes the compiler expand it (TS2589).
  const bodySchemas: string[] = [];
  const bodySpec = (
    op: IrOperation | undefined,
    variant: "create" | "update",
  ) => {
    if (!op?.body) return "{}";
    if (!bodyModelOf(op)) return `{ raw: ${q(RAW_BODY)} }`;
    const name = variant === "create" ? "CreateBodySchema" : "UpdateBodySchema";
    bodySchemas.push(
      `const ${name}: z.ZodType = ${em.body(op.body.type, variant, omit)};`,
    );
    return `{ schema: ${name} }`;
  };
  const createBody = put ? bodySpec(put, "create") : null;
  const updateBody = patch ? bodySpec(patch, "update") : null;

  // ---------------------------------------------------------- versions
  const oldVersions = swaggerVersions("GET", path);
  const known = newestFirst([...r.versions, ...oldVersions]);
  const oldest = known[known.length - 1];

  // Body field history: TypeSpec records additions inside its range; older
  // additions come from the earliest Swagger version whose PUT body has them.
  const fieldVersions: [string, string | null, string | null][] = [];
  if (put?.body?.model) {
    const allPaths = writableFieldPaths(types, put.body.type);
    const oldSets = history
      // Field history follows stable versions (some stable/ folders hold
      // preview-named versions).
      ? oldVersions.filter(isStable)
        .map((v) => [v, history.bodyPaths(v, "PUT", path)] as const)
        .filter((e): e is readonly [string, Set<string>] => e[1] !== null)
      : [];
    // Preview versions, oldest first, for fields no stable version has yet.
    const previewSets = history
      ? oldVersions.filter((v) => !isStable(v)).sort()
        .map((v) => [v, history.bodyPaths(v, "PUT", path)] as const)
        .filter((e): e is readonly [string, Set<string>] => e[1] !== null)
      : [];
    // A field added or removed in a preview version takes effect, for stable
    // callers, at the first stable version on or after that preview. With no
    // such stable version the preview date stays, so stable callers never send
    // the field and preview callers compare against the preview itself.
    const ascending = [...known].reverse().filter(isStable);
    const toStable = (v: string | null): string | null =>
      v === null || isStable(v)
        ? v
        : ascending.find((s) => s >= v.slice(0, 10)) ?? v;
    for (const [fieldPath, tsAddedRaw, removedRaw] of allPaths) {
      const removed = toStable(removedRaw);
      let added = toStable(tsAddedRaw);
      if (!added) {
        const hit = oldSets.find(([, s]) => s.has(fieldPath));
        const tsStable = input.namespaceVersions.filter(isStable)[0];
        if (hit) {
          // The earliest older stable version that has it.
          added = hit[0];
        } else if (tsStable) {
          // Present throughout a TypeSpec range with a stable version: from
          // its first stable version (if there are older versions at all).
          added = oldSets.length || previewSets.length ? tsStable : null;
        } else {
          // No stable version has it: the earliest preview that does. The
          // runtime never sends a preview-dated field to a stable version.
          const previewHit = previewSets.find(([, s]) => s.has(fieldPath));
          added = previewHit
            ? previewHit[0]
            : input.namespaceVersions[0] ?? null;
        }
      }
      // Present since the oldest version: no limit, unless that version is a
      // preview and stable versions exist (stable callers must not send it).
      if (added === oldest && (isStable(oldest) || !known.some(isStable))) {
        added = null;
      }
      if (added || removed) fieldVersions.push([fieldPath, added, removed]);
    }
  }

  // ---------------------------------------------------------- operations
  // swamp fills method arguments from same-named global arguments, so an
  // argument whose wire name is a global argument's name is renamed
  // (location -> locationArg) and mapped back when the request is built.
  const globalNames = new Set([
    "accessToken",
    "endpoint",
    ...identNames,
    ...globals.keys(),
  ]);
  const argName = (wire: string, taken: Set<string>): string => {
    let arg = globalNames.has(wire) || taken.has(wire) ? `${wire}Arg` : wire;
    for (let i = 2; globalNames.has(arg) || taken.has(arg); i++) {
      arg = `${wire}Arg${i}`;
    }
    taken.add(arg);
    return arg;
  };
  const ops: Record<string, OpDescriptor> = {};
  // Path parameters are matched to the instance path by the type segment
  // before them, and how often that segment has appeared (ProviderHub nests
  // resourcetypeRegistrations twice), so an operation that spells one
  // differently (virtualHubs/{hubName} vs {virtualHubName}) still fills it
  // from the same global argument.
  const segmentKeys = (p: string): (string | null)[] => {
    const segs = p.split("/");
    const seen = new Map<string, number>();
    return segs.map((seg, i) => {
      if (!/^\{.+\}$/.test(seg)) return null;
      const type = (segs[i - 1] ?? "").toLowerCase();
      const n = seen.get(type) ?? 0;
      seen.set(type, n + 1);
      return `${type}#${n}`;
    });
  };
  const instanceByType = new Map<string, string>();
  const instanceSegs = path.split("/");
  segmentKeys(path).forEach((k, i) => {
    if (k) instanceByType.set(k, pathParams[instanceSegs[i].slice(1, -1)]);
  });

  interface Field {
    arg: string;
    field: string;
  }
  /** Builds an operation's descriptor and its method-argument fields. */
  const describe = (
    op: IrOperation,
    withBody: boolean,
    taken = new Set<string>(),
  ): { desc: OpDescriptor; fields: Field[] } => {
    const fields: Field[] = [];
    const pathArgs: Record<string, string> = {};
    const segs = op.path.split("/");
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
      const arg = argName(param, taken);
      pathArgs[param] = arg;
      fields.push({
        arg,
        field: `    ${q(arg)}: z.string().describe(${
          q(`Path parameter ${param}.`)
        }),`,
      });
    });
    const headers: ArgMapping[] = [];
    for (const p of op.headers ?? []) {
      const arg = argName(p.name, taken);
      headers.push({ arg, wire: p.name });
      fields.push({ arg, field: `    ${q(arg)}: ${em.param(p, p.optional)},` });
    }
    const query: ArgMapping[] = [];
    for (const p of op.query) {
      const arg = argName(p.name, taken);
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
        const byName = new Map<string, IrProp[]>();
        for (const p of fieldsOf(m)) {
          if (!isWritable(p) || op.query.some((x) => x.name === p.name)) {
            continue;
          }
          const seen = byName.get(p.name) ?? [];
          if (!seen.some((x) => x.type === p.type)) seen.push(p);
          byName.set(p.name, seen);
        }
        for (const [name, ps] of byName) {
          const arg = argName(name, taken);
          bodyFields.push({ arg, wire: name });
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
        bodyArg = argName("body", taken);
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
      versions: opVersions(op),
    };
    if (Object.keys(pathArgs).length) desc.pathArgs = pathArgs;
    if (headers.length) desc.headers = headers;
    return { desc, fields };
  };
  // The read's required arguments (path, header and query), which every
  // method that re-reads the resource afterwards also needs.
  const readDescribed = describe(read, false);
  const readOptional = new Set([
    ...read.query.filter((p) => p.optional).map((p) => p.name),
    ...(read.headers ?? []).filter((p) => p.optional).map((p) => p.name),
  ]);
  const readRequired = readDescribed.fields.filter((f) =>
    !readOptional.has(
      [...readDescribed.desc.query, ...(readDescribed.desc.headers ?? [])]
        .find((m) => m.arg === f.arg)?.wire ?? "",
    )
  );
  const withReadArgs = (d: { desc: OpDescriptor; fields: Field[] }) => {
    const have = new Set(d.fields.map((f) => f.arg));
    return [
      ...d.fields.map((f) => f.field),
      ...readRequired.filter((r) => !have.has(r.arg)).map((r) => r.field),
    ];
  };
  const schemaOf = (fields: string[]) =>
    fields.length ? `z.object({\n${fields.join("\n")}\n  })` : "z.object({})";

  const methods: string[] = [];
  const used = new Set(["readState"]);
  const firstLine = (op: IrOperation, fallback: string) =>
    (op.doc ?? fallback).split("\n")[0].trim();

  if (put) {
    const described = describe(put, false);
    const { desc } = described;
    const fields = withReadArgs(described);
    ops.create = desc;
    used.add("createOrReplace");
    methods.push(`    create: {
      description: ${
      q(`Create the ${slug}, or converge it to the definition (PUT is idempotent).`)
    },
      arguments: ${schemaOf(fields)},
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        createOrReplace(context, RESOURCE, OPS.create, CREATE_BODY, REQUIRED, args),
    },`);
  }
  {
    const { desc } = readDescribed;
    const fields = readDescribed.fields.map((f) => f.field);
    ops.get = desc;
    methods.push(`    get: {
      description: ${q(firstLine(read, `Read the ${slug}.`))},
      arguments: ${schemaOf(fields)},
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },`);
    methods.push(`    sync: {
      description: ${
      q(`Refresh stored state from Azure; records notFound when the ${slug} is gone.`)
    },
      arguments: ${schemaOf(fields)},
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },`);
  }
  if (patch) {
    const described = describe(patch, false);
    const { desc } = described;
    const fields = withReadArgs(described);
    ops.update = desc;
    used.add("patchResource");
    methods.push(`    update: {
      description: ${q(firstLine(patch, `Update the ${slug}.`))},
      arguments: ${schemaOf(fields)},
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },`);
  }
  if (del) {
    const described = describe(del, true);
    const { desc } = described;
    const fields = described.fields.map((f) => f.field);
    ops.delete = desc;
    used.add("deleteResource");
    methods.push(`    delete: {
      description: ${q(firstLine(del, `Delete the ${slug}.`))},
      arguments: ${schemaOf(fields)},
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },`);
  }
  // Published method names win (modelNames.ts): an operation keeps the name
  // it was published under, and a new operation is named by the rules below
  // without taking any published name, even one whose operation is gone.
  const published = input.publishedMethods ?? {};
  const methodNames: Record<string, string> = {};
  const publishedNames = (kind: "action" | "list") =>
    new Set(
      Object.entries(published).filter(([k]) =>
        k !== DEFAULT_LIST && (k.startsWith("list ") === (kind === "list"))
      ).map(([, v]) => v),
    );
  if (lists.length) {
    // One list method; its query arguments are the union across operations.
    const taken = new Set(["listOperation"]);
    const reserved = publishedNames("list");
    const listKeys = operationKeys(
      lists.map((o) => ({ kind: "list" as const, verb: o.verb, path: o.path })),
    );
    const fixed = new Map(lists.map((o, i) => [o, published[listKeys[i]]]));
    const names: string[] = [];
    const fields: string[] = [];
    const seenArgs = new Set<string>();
    const clashes = (n: string) => names.includes(n) || reserved.has(n);
    for (const o of lists) {
      let name = fixed.get(o) ?? o.name;
      if (!fixed.get(o)) {
        if (clashes(name)) name = `${lowerFirst(o.group)}${upperFirst(name)}`;
        for (let i = 2; clashes(name); i++) {
          name = `${name.replace(/\d+$/, "")}${i}`;
        }
      }
      names.push(name);
      methodNames[listKeys[lists.indexOf(o)]] = name;
      const d = describe(o, false, new Set(taken));
      ops[`list:${name}`] = d.desc;
      for (const f of d.fields) {
        if (seenArgs.has(f.arg)) continue;
        seenArgs.add(f.arg);
        // Shared by several list operations, so never required here; a list
        // operation missing one it needs fails with a clear message.
        fields.push(
          f.field.replace(/\.optional\(\),$/, ",").replace(
            /,$/,
            ".optional(),",
          ),
        );
      }
    }
    // The default list operation is public behaviour too: the published
    // default while it exists, else the first.
    const defaultList = names.includes(published[DEFAULT_LIST] ?? "")
      ? published[DEFAULT_LIST]
      : names[0];
    methodNames[DEFAULT_LIST] = defaultList;
    used.add("listResources");
    methods.push(`    list: {
      description: ${
      q(`List ${slug} resources; each is stored as an item named from its ARM ID. Operations: ${
        names.join(", ")
      }.`)
    },
      arguments: z.object({
        listOperation: z.enum(${JSON.stringify(names)}).default(${
      q(defaultList)
    })
          .describe("Which list operation to call"),
${fields.join("\n")}
      }),
      execute: (args: Record<string, unknown> & { listOperation: string }, context: ModelContext) =>
        listResources(context, RESOURCE, OPS["list:" + args.listOperation], args),
    },`);
  }

  const secretResultActions: string[] = [];
  const reservedActions = publishedNames("action");
  const actionClashes = (n: string) =>
    RESERVED.has(n) || !!ops[n] || reservedActions.has(n);
  // Published names first, so a rule-named operation never takes one.
  const actionKeys = operationKeys(
    actions.map((op) => ({
      kind: "action" as const,
      verb: op.verb,
      path: op.path,
    })),
  );
  const fixedAction = new Map(
    actions.map((op, i) => [op, published[actionKeys[i]]]),
  );
  for (const op of actions) {
    // Reserved names, and names another operation group already used on this
    // resource, get their operation group as a prefix.
    let name = fixedAction.get(op) ?? op.name;
    if (!fixedAction.get(op)) {
      if (actionClashes(name)) {
        name = `${lowerFirst(op.group)}${upperFirst(name)}`;
      }
      for (let i = 2; actionClashes(name); i++) {
        name = `${name.replace(/\d+$/, "")}${i}`;
      }
    }
    methodNames[actionKeys[actions.indexOf(op)]] = name;
    const described = describe(op, true);
    const { desc } = described;
    const fields = withReadArgs(described);
    ops[name] = desc;
    used.add("runAction");
    const isRead = op.verb === "GET" || /^(list|get|retrieve)/.test(op.name);
    const secret = op.response !== undefined &&
      (em.hasSecretField(op.response) || SECRET_ACTION.test(op.name));
    if (secret) secretResultActions.push(name);
    methods.push(`    ${q(name)}: {
      description: ${q(firstLine(op, name))},
      arguments: ${schemaOf(fields)},
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS[${q(name)}], ${
      q(name)
    }, args, ${!isRead}${secret ? `, "secretResult"` : ""}),
    },`);
  }

  const stateName = em.type(r.model, "out");
  const globalArgNames = [
    "accessToken",
    "endpoint",
    ...identNames,
    ...globals.keys(),
  ];

  const report: AzureModelReport = {
    key,
    modelType,
    knownVersions: known.length,
    swaggerOnlyVersions: oldVersions.length,
    actions: actions.length,
    secretResultActions,
    secretFields: em.secretFields,
    polymorphicModels: em.polymorphicModels,
    scope: scopeOf(path),
    source: r.kind === "Swagger" ? "swagger" : "typespec",
  };

  const render = (version: string, upgradesBlock?: string): string => {
    const descriptor = {
      provider: r.provider,
      resourceType: r.types.join("/"),
      instancePath: path,
      pathParams,
      knownApiVersions: known,
      fieldVersions,
    };
    if (em.usesDropKeys) used.add("dropKeys");
    const imports = [...used].sort();
    // Upstream text inside a block comment: `*/` would end the comment.
    const doc = (r.doc ?? `${key} resource.`).split("\n")[0].trim()
      .replace(/\*\//g, "*\\/");
    return `${generateCopyrightHeader()}

// Auto-generated extension model for ${modelType}
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for ${key}.
 *
 * ${doc}
 *
 * One definition manages one resource; identity and desired state are global
 * arguments. The API version is chosen at run time from the target cloud.
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";
import {
${imports.map((i) => `  ${i},`).join("\n")}
${createBody || updateBody ? "  type BodySpec,\n" : ""}  type ModelContext,
  type OpDescriptor,
  type ResourceDescriptor,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = ${JSON.stringify(ops, null, 2)};

const RESOURCE: ResourceDescriptor = {
  ...${JSON.stringify(descriptor, null, 2)},
  read: OPS.get,
};

${em.render()}
${bodySchemas.length ? "\n" + bodySchemas.join("\n\n") + "\n" : ""}${
      createBody
        ? `
const REQUIRED: string[] = ${JSON.stringify(required)};

/** The PUT body: the Create-visible fields of the global arguments. */
const CREATE_BODY: BodySpec = ${createBody};`
        : ""
    }${
      updateBody
        ? `

/** The PATCH body: the Update-visible fields of the global arguments. */
const UPDATE_BODY: BodySpec = ${updateBody};`
        : ""
    }

const GlobalArgsSchema = z.object({
  accessToken: z.string().meta({ sensitive: true }).describe(
    "ARM bearer token; overrides AZURE_ACCESS_TOKEN. Wire with a vault.get(...) expression.",
  ).optional(),
  endpoint: z.string().describe(
    "ARM endpoint; selects the cloud and so the API version. Defaults to AZURE_ARM_ENDPOINT, AZURE_RESOURCE_MANAGER_ENDPOINT, then https://management.azure.com.",
  ).optional(),
${identLines.join("\n")}
${[...globals].map(([n, z]) => `  ${q(n)}: ${z},`).join("\n")}
});

/** Swamp extension model for ${key}. Registered at \`${modelType}\`. */
export const model = {
  type: ${q(modelType)},
  version: ${q(version)},
${upgradesBlock ? upgradesBlock + "\n" : ""}  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description: ${q(`${key} as last read from Azure`)},
      schema: ${stateName},
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
    result: {
      description: "Response body of an action",
      schema: z.looseObject({}),
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },${
      lists.length
        ? `
    item: {
      description: ${q(`A ${slug} found by list, named from its ARM ID`)},
      schema: ${stateName},
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },`
        : ""
    }${
      secretResultActions.length
        ? `
    secretResult: {
      description: "Response body of an action that can return secrets; stored in a vault",
      schema: z.looseObject({}),
      sensitiveOutput: true,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },`
        : ""
    }
  },
  methods: {
${methods.join("\n")}
  },
};
`;
  };

  return {
    key,
    namespace: ns,
    slug,
    modelType,
    fileName,
    identity: identity(key, r.instancePath),
    methodNames,
    globalArgNames,
    knownVersions: known.length,
    hasStable: known.some(isStable),
    newestVersion: known[0] ?? "",
    report,
    render,
  };
}
