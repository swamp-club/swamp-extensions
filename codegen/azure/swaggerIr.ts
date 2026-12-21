// Swagger (OpenAPI 2.0) ARM definitions -> the same IR the TypeSpec extractor
// writes (ir.ts), for services Azure only describes in Swagger.
//
// Resource types are found by ARM path shape: an instance path under
// /providers/<Namespace>/ with a GET, and either a PUT or a trailing
// {name} parameter. Each path's schema comes from the newest version (stable
// or preview) that defines it; versions are left empty here because the
// generator reads them, per operation, from the same SwaggerHistory.

import { classifyProviderPath, isNestedOperation } from "./providerOps.ts";
import type {
  IrModel,
  IrOperation,
  IrOperationKind,
  IrParam,
  IrProject,
  IrProp,
  IrResource,
  IrType,
  IrTypeRef,
  IrVisibility,
} from "./ir.ts";
import type { PathEntry, SwaggerHistory } from "./swagger.ts";

type Json = Record<string, unknown>;

const NAMESPACE = /^[A-Za-z][A-Za-z0-9]*\.[A-Za-z0-9.]+$/;
const ALL_VISIBLE: IrVisibility[] = ["Create", "Read", "Update"];

interface Located {
  version: string;
  entry: PathEntry;
}

/** One operation as the newest version defining it spells it. */
interface VerbAt {
  verb: string;
  path: string;
  op: Json;
  file: string;
  shared: Json[];
}

function isStable(v: string): boolean {
  return !/preview/i.test(v);
}

/** Newest first, stable and preview mixed, by date then stable before preview. */
function newestFirst(versions: string[]): string[] {
  return [...versions].sort((a, b) =>
    a.slice(0, 10) === b.slice(0, 10)
      ? (isStable(a) ? -1 : 1)
      : (a < b ? 1 : -1)
  );
}

export function swaggerToIr(
  history: SwaggerHistory,
  project: string,
): IrProject {
  const types: Record<IrTypeRef, IrType> = {};
  const modelIds = new Map<Json, IrTypeRef>();
  let anon = 0;
  const warnings: string[] = [];

  // Newest version defining each normalized path.
  const latest = new Map<string, Located>();
  for (const version of newestFirst([...history.versions.keys()])) {
    for (const [key, entry] of history.versions.get(version)!) {
      if (!latest.has(key)) latest.set(key, { version, entry });
    }
  }
  /** Newest definition of one verb on a path, across all versions. */
  const verbAt = (key: string, verb: string): VerbAt | null => {
    for (const version of newestFirst([...history.versions.keys()])) {
      const entry = history.versions.get(version)!.get(key);
      const hit = entry?.verbs[verb];
      if (entry && hit) {
        return {
          verb,
          path: entry.path,
          op: hit.op,
          file: hit.file,
          shared: entry.parameters,
        };
      }
    }
    return null;
  };

  // ------------------------------------------------------------ types

  const put = (id: IrTypeRef, t: IrType): IrTypeRef => {
    if (!(id in types)) types[id] = t;
    return id;
  };
  const scalar = (s: "string" | "integer" | "number" | "boolean" | "unknown") =>
    put(`scalar:${s}`, { kind: "scalar", scalar: s });

  const rel = (file: string) => file.split("/specification/")[1] ?? file;

  function visibility(p: Json, target: Json | null): IrVisibility[] {
    if (p.readOnly === true || target?.readOnly === true) return ["Read"];
    const m = p["x-ms-mutability"];
    if (!Array.isArray(m)) return ALL_VISIBLE;
    const out: IrVisibility[] = [];
    if (m.includes("create")) out.push("Create");
    if (m.includes("read")) out.push("Read");
    if (m.includes("update")) out.push("Update");
    return out;
  }

  /** Properties including allOf parents; required names collected too. */
  function collect(
    node: Json,
    file: string,
    props: Map<string, { node: Json; file: string }>,
    required: Set<string>,
    guard: Set<Json>,
  ): boolean {
    if (guard.has(node)) return false;
    guard.add(node);
    let polymorphic = typeof node.discriminator === "string";
    for (const parent of (node.allOf as Json[] | undefined) ?? []) {
      const d = history.deref(parent, file);
      if (d.node) {
        polymorphic = collect(d.node, d.file, props, required, guard) ||
          polymorphic;
      }
    }
    for (const r of (node.required as string[] | undefined) ?? []) {
      required.add(r);
    }
    for (
      const [n, p] of Object.entries(
        (node.properties as Json | undefined) ?? {},
      )
    ) {
      props.set(n, { node: p as Json, file });
    }
    return polymorphic;
  }

  function modelRef(node: Json, file: string, name: string): IrTypeRef {
    const known = modelIds.get(node);
    if (known) return known;
    const id = name ? `model:${rel(file)}#${name}` : `model:anon${++anon}`;
    modelIds.set(node, id);
    types[id] = { kind: "model", name, props: [], polymorphic: false };
    const props = new Map<string, { node: Json; file: string }>();
    const required = new Set<string>();
    const polymorphic = collect(node, file, props, required, new Set());
    const irProps: IrProp[] = [];
    for (const [n, { node: raw, file: pf }] of props) {
      const target = history.deref(raw, pf);
      const prop: IrProp = {
        name: n,
        type: typeRef(raw, pf),
        optional: !required.has(n),
        visibility: visibility(raw, target.node),
        secret: raw["x-ms-secret"] === true ||
          target.node?.["x-ms-secret"] === true,
      };
      const doc = (raw.description ?? target.node?.description) as
        | string
        | undefined;
      if (doc) prop.doc = doc;
      irProps.push(prop);
    }
    const additionalProperties = !!node.additionalProperties ||
      (node.allOf as Json[] | undefined ?? []).some((a) =>
        !!history.deref(a, file).node?.additionalProperties
      );
    const model: IrModel = {
      kind: "model",
      name,
      props: irProps,
      polymorphic,
      additionalProperties,
    };
    types[id] = model;
    // The model declaring the discriminator lists every subtype, at any
    // depth, by x-ms-discriminator-value (default: the definition name).
    if (typeof node.discriminator === "string") {
      const subtypes: Record<string, IrTypeRef> = {};
      const seen = new Set<Json>([node]);
      const walk = (base: Json) => {
        for (const sub of history.subtypesOf(base)) {
          if (seen.has(sub.node)) continue;
          seen.add(sub.node);
          const value = typeof sub.node["x-ms-discriminator-value"] === "string"
            ? sub.node["x-ms-discriminator-value"] as string
            : sub.name;
          if (!(value in subtypes)) {
            subtypes[value] = modelRef(sub.node, sub.file, sub.name);
          }
          walk(sub.node);
        }
      };
      walk(node);
      if (Object.keys(subtypes).length) {
        model.discriminator = { property: node.discriminator, subtypes };
      }
    }
    return id;
  }

  function typeRef(raw: Json, file: string): IrTypeRef {
    const refName = typeof raw.$ref === "string"
      ? raw.$ref.split("/").pop() ?? ""
      : "";
    const d = history.deref(raw, file);
    const node = d.node;
    if (!node) return scalar("unknown");
    if (Array.isArray(node.enum)) {
      // null marks a nullable enum; it is not one of the values.
      const values = (node.enum as unknown[]).filter((v) => v !== null);
      const ext = node["x-ms-enum"] as Json | undefined;
      const open = ext?.modelAsString !== false;
      if (
        node.type === "boolean" || values.every((v) => typeof v === "boolean")
      ) {
        return scalar("boolean");
      }
      if (values.length && values.every((v) => typeof v === "string")) {
        return put(`enum:${JSON.stringify(values)}${open ? ":open" : ""}`, {
          kind: "enum",
          values: values as string[],
          open,
        });
      }
      if (values.every((v) => typeof v === "number")) {
        return scalar(node.type === "integer" ? "integer" : "number");
      }
      return scalar("string");
    }
    switch (node.type) {
      case "string":
        return scalar("string");
      case "integer":
        return scalar("integer");
      case "number":
        return scalar("number");
      case "boolean":
        return scalar("boolean");
      case "array": {
        const items = node.items
          ? typeRef(node.items as Json, d.file)
          : scalar("unknown");
        return put(`array:${items}`, { kind: "array", items });
      }
    }
    const hasProps = node.allOf ||
      Object.keys((node.properties as Json | undefined) ?? {}).length > 0;
    if (!hasProps) {
      const ap = node.additionalProperties;
      // A schema with no properties and no additionalProperties ({}, or a
      // bare `type: object`) is free-form JSON: services send strings there
      // too (cloud service extension settings).
      if (!ap) return scalar("unknown");
      const values = typeof ap === "object"
        ? typeRef(ap as Json, d.file)
        : scalar("unknown");
      return put(`record:${values}`, { kind: "record", values });
    }
    return modelRef(node, d.file, refName);
  }

  // ------------------------------------------------------------ operations

  function opName(op: Json, fallback: string): { name: string; group: string } {
    const id = typeof op.operationId === "string" ? op.operationId : "";
    const [group, name] = id.includes("_") ? id.split(/_(.*)/s) : ["", id];
    const base = name || fallback;
    return {
      name: base ? base[0].toLowerCase() + base.slice(1) : fallback,
      group: group || "Operations",
    };
  }

  function operation(
    at: VerbAt,
    kind: IrOperationKind,
    fallback: string,
  ): IrOperation {
    const { name, group } = opName(at.op, fallback);
    const query: IrParam[] = [];
    let body: IrOperation["body"];
    const headers: IrParam[] = [];
    const params = [
      ...at.shared,
      ...((at.op.parameters as Json[] | undefined) ?? []),
    ];
    for (const raw of params) {
      const p = history.deref(raw, at.file);
      if (!p.node) continue;
      const location = p.node.in;
      const name = String(p.node.name ?? "");
      if (
        location === "header" &&
        !["content-type", "accept"].includes(name.toLowerCase())
      ) {
        const header: IrParam = {
          name,
          type: typeRef(p.node.schema ? p.node.schema as Json : p.node, p.file),
          optional: p.node.required !== true,
          secret: p.node["x-ms-secret"] === true,
        };
        if (p.node.description) header.doc = p.node.description as string;
        headers.push(header);
      } else if (p.node.in === "query" && p.node.name !== "api-version") {
        const param: IrParam = {
          name: p.node.name as string,
          type: typeRef(p.node.schema ? p.node.schema as Json : p.node, p.file),
          optional: p.node.required !== true,
          secret: p.node["x-ms-secret"] === true,
        };
        if (p.node.description) param.doc = p.node.description as string;
        query.push(param);
      } else if (p.node.in === "body" && p.node.schema) {
        const t = typeRef(p.node.schema as Json, p.file);
        body = {
          type: t,
          model: types[t]?.kind === "model" &&
            (types[t] as IrModel).name !== "",
        };
      }
    }
    let response: IrTypeRef | undefined;
    const responses = (at.op.responses as Json | undefined) ?? {};
    for (const code of ["200", "201", "202"]) {
      const r = responses[code] as Json | undefined;
      const resolved = r ? history.deref(r, at.file) : null;
      if (resolved?.node?.schema) {
        response = typeRef(resolved.node.schema as Json, resolved.file);
        break;
      }
    }
    const ir: IrOperation = {
      name,
      group,
      kind,
      verb: at.verb.toUpperCase() as IrOperation["verb"],
      path: at.path,
      lro: at.op["x-ms-long-running-operation"] === true,
      query,
      versions: [],
    };
    if (body) ir.body = body;
    if (headers.length) ir.headers = headers;
    if (response) ir.response = response;
    const doc = (at.op.description ?? at.op.summary) as string | undefined;
    if (doc) ir.doc = doc;
    return ir;
  }

  // ------------------------------------------------------------ resources

  const keys = [...latest.keys()].sort();
  const instanceKeys = keys.filter((key) => {
    const { entry } = latest.get(key)!;
    const tail = entry.path.split("/providers/");
    if (tail.length < 2) return false;
    const segs = tail[tail.length - 1].split("/");
    if (!NAMESPACE.test(segs[0])) return false;
    const rest = segs.slice(1);
    if (rest.length < 2 || rest.length % 2 !== 0) return false;
    if (!verbAt(key, "get")) return false;
    return !!verbAt(key, "put") || /^\{.+\}$/.test(rest[rest.length - 1]);
  });
  const instanceSet = new Set(instanceKeys);

  const resources: IrResource[] = [];
  for (const key of instanceKeys) {
    const read = verbAt(key, "get")!;
    const path = read.path;
    const tail = path.split("/providers/").pop()!.split("/");
    const provider = tail[0];
    const typePath = tail.slice(1).filter((_, i) => i % 2 === 0);
    const lastSeg = tail[tail.length - 1];
    const ops: IrOperation[] = [operation(read, "read", "get")];
    const p = verbAt(key, "put");
    if (p) ops.push(operation(p, "createOrUpdate", "createOrUpdate"));
    const patch = verbAt(key, "patch");
    if (patch) ops.push(operation(patch, "update", "update"));
    const del = verbAt(key, "delete");
    if (del) ops.push(operation(del, "delete", "delete"));

    // Lists: the collection path, and for resource-group types the
    // subscription-wide collection.
    const collection = key.slice(0, key.lastIndexOf("/"));
    const listKeys = [collection];
    const rg = "/subscriptions/{}/resourcegroups/{}/providers/";
    if (collection.startsWith(rg) && typePath.length === 1) {
      listKeys.push(collection.replace(rg, "/subscriptions/{}/providers/"));
    }
    for (const lk of listKeys) {
      const l = verbAt(lk, "get");
      if (l && l.op["x-ms-pageable"] !== undefined) {
        ops.push(operation(l, "list", lk === collection ? "list" : "listAll"));
      }
    }

    // Actions: one literal segment below the instance path, not the
    // collection of a child resource type.
    const prefix = key + "/";
    for (const ak of keys) {
      if (!ak.startsWith(prefix)) continue;
      const extra = ak.slice(prefix.length);
      if (extra.includes("/") || extra === "{}") continue;
      const childInstance = instanceKeys.some((k) => k.startsWith(ak + "/"));
      for (const verb of ["post", "get"] as const) {
        const a = verbAt(ak, verb);
        if (!a) continue;
        if (verb === "get" && (childInstance || instanceSet.has(ak))) continue;
        ops.push(operation(a, "action", extra));
      }
    }

    const model = read.op.responses
      ? (() => {
        const r = (read.op.responses as Json)["200"] as Json | undefined;
        const d = r ? history.deref(r, read.file) : null;
        return d?.node?.schema ? typeRef(d.node.schema as Json, d.file) : null;
      })()
      : null;
    if (!model) {
      warnings.push(`${provider}/${typePath.join("/")}: GET has no 200 schema`);
      continue;
    }
    const resource: IrResource = {
      provider,
      types: typePath,
      kind: "Swagger",
      singleton: !/^\{.+\}$/.test(lastSeg),
      instancePath: path,
      model,
      versions: [],
      operations: ops,
    };
    // A type segment that is a parameter with an enum ({recordType}): its
    // values, for one resource each (expand.ts).
    const segmentValues: Record<string, string[]> = {};
    for (const seg of typePath) {
      const name = /^\{(.+)\}$/.exec(seg)?.[1];
      if (!name) continue;
      for (
        const raw of [
          ...read.shared,
          ...((read.op.parameters as Json[] | undefined) ?? []),
        ]
      ) {
        const p = history.deref(raw, read.file).node;
        if (
          p?.in === "path" && p.name === name && Array.isArray(p.enum) &&
          p.enum.length
        ) {
          segmentValues[name] = (p.enum as unknown[]).map(String);
        }
      }
    }
    if (Object.keys(segmentValues).length) {
      resource.segmentValues = segmentValues;
    }
    const doc = (read.op.description ?? read.op.summary) as string | undefined;
    if (doc) resource.doc = doc;
    resources.push(resource);
  }

  // ------------------------------------------------------------ provider

  // Operations no resource claims and that have no resource behind them (name
  // checks, a location's capabilities, tenant queries): the provider model
  // (codegen/designs/azure.md §16). Versions come from the history later.
  const claimed = new Set(
    resources.flatMap((r) => r.operations.map((o) => opShape(o.verb, o.path))),
  );
  const providerOperations: IrOperation[] = [];
  // Below a resource and claimed by none: a method of the nearest modelled
  // resource (§17).
  const nestedOperations: IrOperation[] = [];
  for (const key of keys) {
    const { entry } = latest.get(key)!;
    const provider = classifyProviderPath(entry.path).provider;
    for (const verb of Object.keys(entry.verbs).sort()) {
      const into = provider
        ? providerOperations
        : isNestedOperation(verb, entry.path)
        ? nestedOperations
        : null;
      if (!into) continue;
      const at = verbAt(key, verb);
      if (!at || claimed.has(opShape(verb, at.path))) continue;
      try {
        into.push(operation(at, "action", verb.toLowerCase()));
      } catch (e) {
        warnings.push(`${at.path}: ${e instanceof Error ? e.message : e}`);
      }
    }
  }

  return {
    schemaVersion: 1,
    project,
    namespaceVersions: [],
    resources,
    ...(providerOperations.length ? { providerOperations } : {}),
    ...(nestedOperations.length ? { nestedOperations } : {}),
    types,
    warnings,
  };
}

/** An operation's identity: verb and path shape. */
function opShape(verb: string, path: string): string {
  return `${verb.toUpperCase()} ${
    path.replace(/\{[^}]+\}/g, "{}").toLowerCase()
  }`;
}
