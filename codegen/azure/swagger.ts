// Reads the dated Swagger (OpenAPI 2.0) folders of an ARM namespace so the
// pipeline knows, for API versions older than the TypeSpec range, which
// resource types, operations and request-body fields each version has.
//
// A service's stable/ folder mixes the versions of several APIs (Compute's
// holds VM, disk and gallery versions), so presence is decided by path and
// verb, never by a folder existing. TypeSpec stays the source of the schema;
// this only supplies history.

import { dirname, join, resolve } from "@std/path";

const MAX_DEPTH = 8;

type Json = Record<string, unknown>;

interface Located {
  node: Json | null;
  file: string;
}

export interface PathEntry {
  /** The path template as this version spells it (parameter names kept). */
  path: string;
  verbs: Record<string, { op: Json; file: string }>;
  /** Path-level parameters shared by every verb. */
  parameters: Json[];
}

/** version -> normalized path -> verbs defined there. */
export type SwaggerVersions = Map<string, Map<string, PathEntry>>;

export class SwaggerHistory {
  readonly versions: SwaggerVersions = new Map();
  /** References that could not be resolved, for reporting. */
  readonly unresolved = new Set<string>();
  private readonly files = new Map<string, Json | null>();

  /** Loads every version folder under the given stable/ directories. */
  static load(stableDirs: string[]): SwaggerHistory {
    const h = new SwaggerHistory();
    for (const dir of stableDirs) h.loadDir(dir);
    return h;
  }

  private loadDir(dir: string): void {
    let entries: Deno.DirEntry[];
    try {
      entries = [...Deno.readDirSync(dir)];
    } catch {
      return;
    }
    for (
      const version of entries.filter((e) => e.isDirectory).map((e) => e.name)
        .sort()
    ) {
      const vdir = join(dir, version);
      const paths = this.versions.get(version) ?? new Map<string, PathEntry>();
      for (const f of [...Deno.readDirSync(vdir)].map((e) => e.name).sort()) {
        if (!f.endsWith(".json")) continue;
        const file = join(vdir, f);
        const doc = this.read(file);
        if (!doc) continue;
        const all = {
          ...(doc.paths as Json | undefined ?? {}),
          ...(doc["x-ms-paths"] as Json | undefined ?? {}),
        };
        for (const [p, verbs] of Object.entries(all)) {
          if (!verbs || typeof verbs !== "object") continue;
          const key = normalizePath(p.split("?")[0]);
          const entry = paths.get(key) ??
            { path: p.split("?")[0], verbs: {}, parameters: [] };
          const shared = (verbs as Json).parameters;
          if (Array.isArray(shared)) entry.parameters = shared as Json[];
          for (const [verb, op] of Object.entries(verbs as Json)) {
            if (verb !== "parameters" && op && typeof op === "object") {
              entry.verbs[verb.toLowerCase()] = { op: op as Json, file };
            }
          }
          paths.set(key, entry);
        }
      }
      if (paths.size > 0) this.versions.set(version, paths);
    }
  }

  private read(file: string): Json | null {
    if (this.files.has(file)) return this.files.get(file)!;
    let doc: Json | null = null;
    try {
      doc = JSON.parse(Deno.readTextFileSync(file)) as Json;
    } catch {
      this.unresolved.add(`unreadable ${relative(file)}`);
    }
    this.files.set(file, doc);
    return doc;
  }

  private resolveRef(ref: string, fromFile: string): Located {
    const [filePart, pointer = ""] = ref.split("#");
    const file = filePart ? resolve(dirname(fromFile), filePart) : fromFile;
    let node: unknown = this.read(file);
    // An unreadable file is already reported by read().
    if (node === null) return { node: null, file };
    for (const seg of pointer.split("/").filter(Boolean)) {
      const key = seg.replace(/~1/g, "/").replace(/~0/g, "~");
      node = node && typeof node === "object" ? (node as Json)[key] : undefined;
    }
    if (!node || typeof node !== "object") {
      this.unresolved.add(`${ref} (from ${relative(fromFile)})`);
      return { node: null, file };
    }
    return { node: node as Json, file };
  }

  /** Follows $refs (across files) to the node they point at. */
  deref(node: Json | null, file: string): Located {
    let cur: Located = { node, file };
    for (
      let i = 0;
      cur.node && typeof cur.node.$ref === "string" && i < 50;
      i++
    ) {
      cur = this.resolveRef(cur.node.$ref as string, cur.file);
    }
    return cur;
  }

  private subtypeIndex:
    | Map<Json, { node: Json; file: string; name: string }[]>
    | null = null;

  /**
   * Definitions that list this one in their allOf (its direct subtypes), in
   * any file read so far. Swagger declares a polymorphic model's subtypes
   * only this way.
   */
  subtypesOf(base: Json): { node: Json; file: string; name: string }[] {
    if (!this.subtypeIndex) {
      this.subtypeIndex = new Map();
      for (
        const [file, doc] of [...this.files].sort(([a], [b]) =>
          a.localeCompare(b)
        )
      ) {
        const defs = (doc?.definitions as Json | undefined) ?? {};
        for (const [name, def] of Object.entries(defs)) {
          if (!def || typeof def !== "object") continue;
          for (
            const parent of ((def as Json).allOf as Json[] | undefined) ?? []
          ) {
            const p = this.deref(parent, file).node;
            if (!p) continue;
            const list = this.subtypeIndex.get(p) ?? [];
            list.push({ node: def as Json, file, name });
            this.subtypeIndex.set(p, list);
          }
        }
      }
    }
    return this.subtypeIndex.get(base) ?? [];
  }

  /** Properties of a schema including allOf parents. */
  private properties(
    node: Json | null,
    file: string,
    out = new Map<string, Located>(),
    guard = new Set<Json>(),
  ): Map<string, Located> {
    const d = this.deref(node, file);
    if (!d.node || guard.has(d.node)) return out;
    guard.add(d.node);
    for (const parent of (d.node.allOf as Json[] | undefined) ?? []) {
      this.properties(parent, d.file, out, guard);
    }
    for (
      const [n, p] of Object.entries(
        (d.node.properties as Json | undefined) ?? {},
      )
    ) {
      out.set(n, { node: p as Json, file: d.file });
    }
    return out;
  }

  /** Every writable field path in a request body; arrays are marked with []. */
  private writablePaths(
    node: Json | null,
    file: string,
    prefix: string,
    stack: Set<Json>,
    out: Set<string>,
  ): Set<string> {
    const d = this.deref(node, file);
    if (!d.node || stack.has(d.node) || prefix.split(".").length > MAX_DEPTH) {
      return out;
    }
    const nextStack = new Set(stack).add(d.node);
    for (const [n, raw] of this.properties(d.node, d.file)) {
      const target = this.deref(raw.node, raw.file);
      if (isReadOnly(raw.node) || isReadOnly(target.node)) continue;
      const path = prefix ? `${prefix}.${n}` : n;
      out.add(path);
      let t = target;
      let arr = "";
      if (t.node?.type === "array" && t.node.items) {
        t = this.deref(t.node.items as Json, t.file);
        arr = "[]";
      }
      if (t.node && (t.node.properties || t.node.allOf)) {
        this.writablePaths(t.node, t.file, path + arr, nextStack, out);
      }
    }
    return out;
  }

  /**
   * For a path parameter with an enum ({recordType}), the versions whose
   * GET on that path lists each value: a value added later (DNS's TLSA)
   * exists only from then on.
   */
  segmentValueVersions(
    pathTemplate: string,
    param: string,
  ): Map<string, string[]> {
    const key = normalizePath(pathTemplate);
    const out = new Map<string, string[]>();
    for (const [version, paths] of this.versions) {
      const entry = paths.get(key);
      const get = entry?.verbs.get;
      if (!entry || !get) continue;
      const params = [
        ...entry.parameters,
        ...((get.op.parameters as Json[] | undefined) ?? []),
      ];
      for (const raw of params) {
        const p = this.deref(raw, get.file).node;
        if (p?.in !== "path" || p.name !== param || !Array.isArray(p.enum)) {
          continue;
        }
        for (const v of p.enum as unknown[]) {
          const seen = out.get(String(v)) ?? [];
          if (!seen.includes(version)) out.set(String(v), [...seen, version]);
        }
      }
    }
    return out;
  }

  /** Versions (ascending) in which `verb pathTemplate` is defined. */
  opVersions(verb: string, pathTemplate: string): string[] {
    const key = normalizePath(pathTemplate);
    const v = verb.toLowerCase();
    return [...this.versions].filter(([, paths]) => paths.get(key)?.verbs[v])
      .map(([version]) => version).sort();
  }

  /** Writable request-body field paths of an operation at one version. */
  bodyPaths(
    version: string,
    verb: string,
    pathTemplate: string,
  ): Set<string> | null {
    const hit = this.versions.get(version)?.get(normalizePath(pathTemplate))
      ?.verbs[verb.toLowerCase()];
    if (!hit) return null;
    for (const raw of (hit.op.parameters as Json[] | undefined) ?? []) {
      const p = this.deref(raw, hit.file);
      if (p.node?.in === "body" && p.node.schema) {
        return this.writablePaths(
          p.node.schema as Json,
          p.file,
          "",
          new Set(),
          new Set(),
        );
      }
    }
    return new Set();
  }
}

function isReadOnly(n: Json | null): boolean {
  if (!n) return false;
  if (n.readOnly === true) return true;
  const m = n["x-ms-mutability"];
  return Array.isArray(m) && !m.some((x) => x === "create" || x === "update");
}

/** Path template with parameter names erased, lower-cased (ARM paths are case-insensitive). */
export function normalizePath(p: string): string {
  return p.replace(/\{[^}]+\}/g, "{}").toLowerCase();
}

function relative(file: string): string {
  return file.split("/specification/")[1] ?? file;
}
