// The published names of Azure models, kept stable across regenerations
// (codegen/designs/azure.md §4, "Published names").
//
// A model's type (@swamp/azure/<extension>/<model>) is a public contract, but
// the naming rules derive it from the whole set of a type's paths in the
// specs (variants.ts) and from how big a namespace is (extensionSlug). An
// upstream change, such as a new scope or a covering /{scope} path, would
// rename or drop a model users already depend on. So every name, once given,
// is recorded here, keyed by the model's identity, and generation reuses it:
//
// - a recorded identity keeps its recorded type and file, whatever the rules
//   would now say, and is generated even where the rules would leave it out;
// - a new identity is named by the rules, and fails generation if that name
//   is already recorded for another identity, rather than invent a public
//   name nobody chose;
// - a recorded identity that is gone from the specs is retired: its file is
//   kept as published and reported, not deleted from under its users.

import { kebab, singular } from "./naming.ts";

/** One published model: its type and its file in the extension. */
export interface NameEntry {
  type: string;
  file: string;
  /**
   * Its published method names, by operation (operationKey): action methods
   * and list operations, which are public too. A new operation is named so
   * as not to take one of these, even one whose operation is gone.
   */
  methods?: Record<string, string>;
  /** Gone from the specs (kept as published); set the run that retires it. */
  retired?: boolean;
  /**
   * Removed in favour of another published model type that manages the same
   * resource; set by hand. It is no longer generated (its file is pruned), and
   * the entry keeps the name from being given to anything else.
   */
  replacedBy?: string;
}

/** The key for the default list operation in NameEntry.methods. */
export const DEFAULT_LIST = "list default";

/**
 * What makes an operation the same across generations: an action's verb and
 * path, or a list operation's path, with parameter names collapsed.
 */
export function operationKey(
  kind: "action" | "list",
  verb: string,
  path: string,
): string {
  return `${kind === "list" ? "list" : verb.toUpperCase()} ${shape(path)}`;
}

/**
 * Keys for a model's operations, and the names each was published under.
 *
 * A spec can declare one route twice (listWithSecretsByAgent and ...V1, or
 * the same action in two operation groups). Such operations are keyed by
 * route, operation group and name, never by their order, so removing or
 * reordering one can't give another its name. Names recorded under the
 * earlier, numbered keys (route, route#2, ...) still apply, matched by the
 * name the rules give an operation; never by position, which is what made
 * those keys unsafe (generation has recorded every repeated route's
 * operations under their own keys since).
 */
export function operationNames(
  ops: {
    kind: "action" | "list";
    verb: string;
    path: string;
    group: string;
    name: string;
  }[],
  published: Record<string, string>,
): { keys: string[]; names: (string | undefined)[] } {
  const bases = ops.map((o) => operationKey(o.kind, o.verb, o.path));
  const count = new Map<string, number>();
  for (const b of bases) count.set(b, (count.get(b) ?? 0) + 1);
  const own = ops.map((o, i) => `${bases[i]} ${o.group}.${o.name}`);
  // Two operations with one route, group and name: numbered after all.
  const seen = new Map<string, number>();
  const keys = ops.map((_, i) => {
    if (count.get(bases[i])! === 1) return bases[i];
    const n = (seen.get(own[i]) ?? 0) + 1;
    seen.set(own[i], n);
    return n === 1 ? own[i] : `${own[i]}#${n}`;
  });
  // A route declared once takes its own key's name if it has one (it was
  // repeated once), else the route's, unless the route was recorded repeated:
  // then the name is matched below, as that key may be another operation's.
  const names: (string | undefined)[] = keys.map((k, i) =>
    count.get(bases[i])! > 1 ? published[k] : published[own[i]] ??
      (published[`${bases[i]}#2`] ? undefined : published[k])
  );
  // The earlier, numbered keys, per route.
  for (const base of count.keys()) {
    const legacy: string[] = [];
    for (let k = 1; published[k === 1 ? base : `${base}#${k}`]; k++) {
      legacy.push(published[k === 1 ? base : `${base}#${k}`]);
    }
    if (!legacy.length) continue;
    const idx = bases.flatMap((b, i) => b === base ? [i] : []);
    const free = new Set(legacy.filter((l) => !names.includes(l)));
    // By the name the rules give it: with its group as a prefix first (two
    // operations of one name differ only by group), then alone.
    const prefixed = (o: (typeof ops)[number]) =>
      o.group.charAt(0).toLowerCase() + o.group.slice(1) +
      o.name.charAt(0).toUpperCase() + o.name.slice(1);
    for (const natural of [prefixed, (o: (typeof ops)[number]) => o.name]) {
      for (const i of idx) {
        const x = natural(ops[i]);
        if (names[i] === undefined && free.has(x)) {
          names[i] = x;
          free.delete(x);
        }
      }
    }
  }
  return { keys, names };
}

/**
 * The earlier keys, by position: operationKey, numbered from the second
 * operation with the same key (#2, #3). Seeding (seedMethods) reads published
 * files, which don't say an operation's group, so it records these;
 * operationNames still finds names recorded under them.
 */
export function operationKeys(
  ops: { kind: "action" | "list"; verb: string; path: string }[],
): string[] {
  const seen = new Map<string, number>();
  return ops.map((o) => {
    const base = operationKey(o.kind, o.verb, o.path);
    const n = (seen.get(base) ?? 0) + 1;
    seen.set(base, n);
    return n === 1 ? base : `${base}#${n}`;
  });
}

/** identity -> published name. */
export type NameRecord = Record<string, NameEntry>;

const shape = (p: string) =>
  p.replace(/\{[^}]+\}/g, "{}").toLowerCase().replace(/\/+$/, "");

/**
 * What makes two generations the same model: its ARM type, as the specs spell
 * it, and its instance path with parameter names collapsed ({vmName} and
 * {virtualMachineName} are one path) and case ignored. The type keeps its
 * case: the specs spell some types two ways (policyDefinitions,
 * policydefinitions), each was published under its own name, and both must
 * keep it.
 */
export function identity(armType: string, instancePath: string): string {
  return `${armType} ${shape(instancePath)}`;
}

/**
 * True when two identities are one resource spelled two ways in the specs:
 * ARM types and paths equal but for case, hyphens and plural (iotHubs/IotHubs,
 * api-version-sets/apiVersionSets, labelHistory/labelHistories, in the path
 * as in the type). Generation has always merged such spellings into one
 * model; the published name carries on whichever spelling a run sees.
 */
export function sameResource(a: string, b: string): boolean {
  const [ta, pa] = splitIdentity(a);
  const [tb, pb] = splitIdentity(b);
  return spelling(pa) === spelling(pb) && spelling(ta) === spelling(tb);
}

function splitIdentity(id: string): [string, string] {
  const at = id.indexOf(" ");
  return [id.slice(0, at), id.slice(at + 1)];
}

/** Each segment lowercased, without hyphens, singular; {} stays as it is. */
const spelling = (path: string) =>
  path.split("/").map((s) =>
    s === "{}" ? s : singular(kebab(s)).replace(/-/g, "").toLowerCase()
  ).join("/");

/** The extension slug of a model type (@swamp/azure/<extension>/<model>). */
export function extensionOf(type: string): string {
  return type.split("/")[2];
}

export interface Candidate {
  identity: string;
  /** The type and file the naming rules give it; null when they leave it out. */
  proposed: NameEntry | null;
}

export interface NamePlan {
  /** The name each candidate is generated under; null: not generated. */
  names: (NameEntry | null)[];
  /** New names that would take a recorded model's name. */
  errors: string[];
  /** Recorded identities no candidate has any more. */
  retired: string[];
  /** The record after this run: recorded names plus every new one. */
  record: NameRecord;
}

/** Applies the record to this run's candidates. */
export function planNames(
  candidates: Candidate[],
  record: NameRecord,
): NamePlan {
  const byType = new Map(
    Object.entries(record).map(([id, e]) => [e.type, id]),
  );
  const next: NameRecord = { ...record };
  const errors: string[] = [];
  // Recorded identities whose name another spelling of them carries on.
  const carried = new Set<string>();
  const names = candidates.map((c) => {
    const recorded = record[c.identity];
    if (recorded) return recorded;
    if (!c.proposed) return null;
    const owner = byType.get(c.proposed.type);
    if (owner !== undefined && owner !== c.identity) {
      if (sameResource(owner, c.identity)) {
        // The same resource spelled another way: it keeps the published name.
        carried.add(owner);
        return record[owner] ?? c.proposed;
      }
      errors.push(
        `${c.identity} would be named ${c.proposed.type}, which is published for ${owner}; give it a name in codegen/azure/model-names.json`,
      );
      return null;
    }
    next[c.identity] = c.proposed;
    byType.set(c.proposed.type, c.identity);
    return c.proposed;
  });
  const seen = new Set(candidates.map((c) => c.identity));
  const retired = Object.keys(record).filter((id) =>
    !seen.has(id) && !carried.has(id)
  ).sort();
  return { names, errors, retired, record: next };
}

/**
 * Problems with the record's removals: a replacement must be another
 * published model that is itself current (not retired, not removed).
 */
export function replacementErrors(record: NameRecord): string[] {
  const byType = new Map(Object.values(record).map((e) => [e.type, e]));
  const errors: string[] = [];
  for (const e of Object.values(record)) {
    if (!e.replacedBy) continue;
    const to = byType.get(e.replacedBy);
    if (e.replacedBy === e.type) {
      errors.push(`${e.type} names itself as its replacement`);
    } else if (!to) {
      errors.push(
        `${e.type} is replaced by ${e.replacedBy}, which isn't published`,
      );
    } else if (to.retired || to.replacedBy) {
      errors.push(
        `${e.type} is replaced by ${e.replacedBy}, which is ${
          to.retired ? "retired" : "removed"
        } itself`,
      );
    }
  }
  return errors;
}

/** The record as committed: sorted by identity, one entry per line. */
export function renderNames(record: NameRecord): string {
  const ids = Object.keys(record).sort();
  const lines = ids.map((id) => {
    const { type, file, methods, retired, replacedBy } = record[id];
    const sorted = methods && Object.keys(methods).length
      ? Object.fromEntries(
        Object.keys(methods).sort().map((k) => [k, methods[k]]),
      )
      : undefined;
    return `  ${JSON.stringify(id)}: ${
      JSON.stringify({
        type,
        file,
        ...(sorted ? { methods: sorted } : {}),
        ...(retired ? { retired } : {}),
        ...(replacedBy ? { replacedBy } : {}),
      })
    }`;
  });
  return `{\n${lines.join(",\n")}\n}\n`;
}

/**
 * The record of what is published, read from the generated models themselves
 * (each carries its type, ARM type and instance path): the starting record
 * when there is none yet.
 */
export async function seedNames(azureModelDir: string): Promise<NameRecord> {
  const record: NameRecord = {};
  let extensions: Deno.DirEntry[];
  try {
    extensions = [...Deno.readDirSync(azureModelDir)];
  } catch {
    return record;
  }
  for (const ext of extensions.filter((e) => e.isDirectory)) {
    const dir = `${azureModelDir}/${ext.name}/extensions/models`;
    let files: Deno.DirEntry[];
    try {
      files = [...Deno.readDirSync(dir)];
    } catch {
      continue;
    }
    for (const f of files) {
      if (!f.isFile || !f.name.endsWith(".ts") || f.name.startsWith("_")) {
        continue;
      }
      const file = await Deno.readTextFile(`${dir}/${f.name}`);
      // The resource descriptor only: operations can have a path parameter
      // named resourceType too.
      const src = file.slice(Math.max(0, file.indexOf("const RESOURCE")));
      // The formatter wraps a long type onto the next line.
      const type = /^\s+type:\s*"(@swamp\/azure\/[^"]+)"/m.exec(file)?.[1];
      const provider = /"provider":\s*"([^"]+)"/.exec(src)?.[1];
      const resourceType = /"resourceType":\s*"([^"]+)"/.exec(src)?.[1];
      const instancePath = /"instancePath":\s*"([^"]+)"/.exec(src)?.[1];
      // A provider model (§16): one descriptor per method, no resource.
      const providerNs = /^const RES: Record<string, ResourceDescriptor>/m
          .test(file)
        ? /"provider": "([^"]+)"/.exec(file)?.[1]
        : undefined;
      if (type && providerNs) {
        const methods = seedMethods(file);
        record[`${providerNs.toLowerCase()} provider ${type.split("/")[2]}`] = {
          type,
          file: f.name,
          ...(Object.keys(methods).length ? { methods } : {}),
        };
        continue;
      }
      if (!type || !provider || !resourceType || !instancePath) continue;
      const methods = seedMethods(file);
      record[identity(`${provider}/${resourceType}`, instancePath)] = {
        type,
        file: f.name,
        ...(Object.keys(methods).length ? { methods } : {}),
      };
    }
  }
  return record;
}

/** Lifecycle methods: fixed names, never renamed, so not recorded. */
const LIFECYCLE = new Set(["create", "get", "update", "delete"]);

/**
 * A generated model's action and list-operation names, from its OPS table
 * (`"start": { "verb": "POST", "path": "..." }`, `"list:listAll": ...`), and
 * its default list operation.
 */
export function seedMethods(src: string): Record<string, string> {
  const start = src.indexOf("const OPS");
  // A resource model's RESOURCE, or a provider model's RES.
  const resource = src.indexOf("const RESOURCE", start);
  const end = resource >= 0 ? resource : src.indexOf("const RES:", start);
  if (start < 0 || end < 0) return {};
  const ops = src.slice(start, end);
  const methods: Record<string, string> = {};
  const found: {
    kind: "action" | "list";
    verb: string;
    path: string;
    name: string;
  }[] = [];
  for (
    const m of ops.matchAll(
      /^ {2}"([^"]+)": \{\s*"verb": "([A-Z]+)",\s*"path":\s*"([^"]+)"/gm,
    )
  ) {
    const [, name, verb, path] = m;
    if (name.startsWith("list:")) {
      found.push({ kind: "list", verb, path, name: name.slice(5) });
    } else if (!LIFECYCLE.has(name)) {
      found.push({ kind: "action", verb, path, name });
    }
  }
  // Numbered in table order, as the generator numbers them (lists, then
  // actions, each in operation order).
  for (const kind of ["list", "action"] as const) {
    const of = found.filter((f) => f.kind === kind);
    operationKeys(of).forEach((k, i) => methods[k] = of[i].name);
  }
  const def = /listOperation: z\.enum\([^)]*\)\s*\.default\("([^"]+)"\)/.exec(
    src,
  )?.[1];
  if (def) methods[DEFAULT_LIST] = def;
  return methods;
}
