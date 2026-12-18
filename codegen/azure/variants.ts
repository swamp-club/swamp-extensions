// One ARM resource type can be addressed at several scopes (deployments in a
// resource group, a subscription, a management group, the tenant) or under
// several fixed names at one scope (sites/config/web, sites/config/egress).
// Each such instance path becomes its own model (codegen/designs/azure.md
// §4): this decides the name suffix of each, before any model is built.

import { kebab, singular } from "./naming.ts";

export type ScopeKind =
  | "extension"
  | "resource"
  | "resourceGroup"
  | "subscription"
  | "managementGroup"
  | "tenant"
  | "other";

const shape = (p: string) =>
  p.replace(/\{[^}]+\}/g, "{}").toLowerCase().replace(/\/+$/, "");

/** Where an instance path lives. */
export function scopeKind(path: string): ScopeKind {
  const p = shape(path);
  if (p.startsWith("/{}/")) return "extension";
  if (p.startsWith("/providers/microsoft.management/managementgroups/{}/")) {
    return "managementGroup";
  }
  if (p.startsWith("/subscriptions/{}/resourcegroups/{}/providers/")) {
    // A second /providers/ below a resource group addresses a resource
    // (locks on a VM: .../providers/{ns}/{parentPath}/{type}/{name}/providers/...).
    return p.split("/providers/").length > 2 ? "resource" : "resourceGroup";
  }
  if (p.startsWith("/subscriptions/{}/")) return "subscription";
  if (p.startsWith("/providers/")) return "tenant";
  return "other";
}

/** Plain name first: the scope whose variant keeps the type's own name. */
const BASE_ORDER: ScopeKind[] = [
  "resourceGroup",
  "subscription",
  "managementGroup",
  "tenant",
  "resource",
  "extension",
  "other",
];

const SCOPE_SUFFIX: Record<ScopeKind, string> = {
  extension: "-by-scope",
  resource: "-at-resource",
  resourceGroup: "-at-resource-group",
  subscription: "-at-subscription",
  managementGroup: "-at-management-group",
  tenant: "-at-tenant",
  other: "-at-other",
};

export interface VariantInput {
  /** ARM resource type, e.g. Microsoft.Resources/deployments. */
  key: string;
  instancePath: string;
  /** API versions the source declares, to prefer the main variant. */
  versions: number;
}

/**
 * Name suffix for each entry ("" for the type's own name), or null for an
 * entry left out because another variant covers it: an extension-scoped one
 * (`/{scope}/...`, which takes a resource ID at any level), a parameterised
 * name, or a generic parent.
 */
export function assignVariants(entries: VariantInput[]): (string | null)[] {
  const out: (string | null)[] = entries.map(() => "");
  const byKey = new Map<string, number[]>();
  entries.forEach((e, i) => {
    const k = e.key.toLowerCase();
    byKey.set(k, [...(byKey.get(k) ?? []), i]);
  });
  for (const indexes of byKey.values()) {
    if (new Set(indexes.map((i) => shape(entries[i].instancePath))).size < 2) {
      continue;
    }
    let live = indexes;
    if (live.some((i) => scopeKind(entries[i].instancePath) === "extension")) {
      for (const i of live) {
        if (scopeKind(entries[i].instancePath) !== "extension") out[i] = null;
      }
      live = live.filter((i) => out[i] !== null);
    }
    const scopes = new Set(live.map((i) => scopeKind(entries[i].instancePath)));
    const base = BASE_ORDER.find((s) => scopes.has(s))!;
    for (const scope of scopes) {
      const group = live.filter((i) =>
        scopeKind(entries[i].instancePath) === scope
      );
      const scopeSuffix = scope === base ? "" : SCOPE_SUFFIX[scope];
      const names = nameSuffixes(group.map((i) => entries[i]));
      group.forEach((i, n) =>
        out[i] = names[n] === null ? null : scopeSuffix + names[n]
      );
    }
  }
  return out;
}

/**
 * Suffixes for the paths of one scope (null: left out as a duplicate).
 *
 * - A generic path (a parameter where another has a literal: Security
 *   Insights' `{operationalInsightsResourceProvider}`) is left out, and so is
 *   a fixed `default` beside the same path with a parameterised name
 *   (blobServices/default beside blobServices/{name}).
 * - Fixed names (sites/config/web, config/egress): each is named by its name,
 *   unless one is `default` or a parameterised path exists, which keeps the
 *   plain name.
 * - Different parents (billing role assignments under an account or a
 *   profile): the shortest path keeps the plain name, the others are
 *   `-by-<their parent type>`.
 */
function nameSuffixes(group: VariantInput[]): (string | null)[] {
  const spelled = new Map(
    group.map((
      e,
    ) => [shape(e.instancePath), e.instancePath.replace(/\/+$/, "")]),
  );
  let paths = [...spelled.keys()];
  if (paths.length < 2) return group.map(() => "");
  const segs = (p: string) => p.split("/");
  const isParam = (seg: string) => seg === "{}";
  const last = (p: string) => segs(p).at(-1)!;
  const parent = (p: string) => segs(p).slice(0, -1).join("/");
  // Generalisations of another path, and `default` beside {name}: dropped.
  const generalises = (a: string, b: string) => {
    const [x, y] = [segs(a), segs(b)];
    // In the parents only: a parameterised name beside fixed ones is the
    // name dimension, not a generalisation.
    return a !== b && x.length === y.length && x.at(-1) === y.at(-1) &&
      x.every((s, i) => s === y[i] || (isParam(s) && !isParam(y[i])));
  };
  const dropped = new Set(
    paths.filter((p) =>
      paths.some((q) => generalises(p, q)) ||
      (last(p) === "default" &&
        paths.some((q) => isParam(last(q)) && parent(q) === parent(p)))
    ),
  );
  paths = paths.filter((p) => !dropped.has(p));
  const versionsOf = (p: string) =>
    Math.max(
      ...group.filter((e) => shape(e.instancePath) === p).map((e) =>
        e.versions
      ),
    );
  const lasts = new Set(paths.map(last));
  const fixedNamesOnly = lasts.size === paths.length && paths.length > 1 &&
    ![...lasts].some((l) => isParam(l) || l === "default");
  const main = fixedNamesOnly ? null : [...paths].sort((a, b) => {
    const rank = (p: string) =>
      isParam(last(p)) ? 0 : last(p) === "default" ? 1 : 2;
    return rank(a) - rank(b) || segs(a).length - segs(b).length ||
      versionsOf(b) - versionsOf(a) || a.localeCompare(b);
  })[0];
  const suffixOf = new Map<string, string>();
  const used = new Set<string>();
  if (main) {
    suffixOf.set(main, "");
    used.add("");
  }
  for (const p of [...paths].sort()) {
    if (p === main) continue;
    const words = spelled.get(p)!.split("/");
    let word: string;
    if (!isParam(last(p)) && (!main || last(p) !== last(main))) {
      word = kebab(words.at(-1)!);
    } else {
      // Its parent: the first type segment above its own where it differs
      // from the main path (machines vs virtualMachines), not counting
      // provider namespaces or the literal "providers".
      const typesOf = (path: string) =>
        path.split("/").slice(0, -2).filter((w) =>
          !/^\{.*\}$/.test(w) && !w.includes(".") && w !== "providers"
        );
      const mine = typesOf(words.join("/"));
      const theirs = main
        ? typesOf(spelled.get(main)!).map((w) => w.toLowerCase())
        : [];
      const at = mine.findIndex((w, i) => w.toLowerCase() !== theirs[i]);
      const near = at >= 0 ? mine[at] : mine.at(-1);
      word = near ? `by-${singular(kebab(near))}` : "at-root";
      if (used.has(`-${word}`)) {
        const ns = words.slice(0, -2).filter((w) => w.includes(".")).at(-1);
        if (ns) word = `${word}-${kebab(ns.replace(/^Microsoft\./, ""))}`;
      }
    }
    let suffix = `-${word}`;
    for (let n = 2; used.has(suffix); n++) suffix = `-${word}-${n}`;
    used.add(suffix);
    suffixOf.set(p, suffix);
  }
  return group.map((e) => {
    const p = shape(e.instancePath);
    return dropped.has(p) ? null : suffixOf.get(p)!;
  });
}
