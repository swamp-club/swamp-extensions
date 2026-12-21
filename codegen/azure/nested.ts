// Operations below a resource that no resource claims (codegen/designs/
// azure.md §17): read-only lists (privateLinkResources), deeper actions
// (draft/publish), nested singletons (apis/{id}/policy) and actions below a
// parameter that is not a resource (backupFabrics/{fabric}/refreshContainers).
// Each becomes an action of the nearest modelled resource, so the existing
// action machinery builds it: instance-path parameters fill from the model's
// global arguments, any other parameter is a method argument.

import { importOperationTypes } from "./carry.ts";
import {
  classifyProviderPath,
  hasSpanningParameter,
  isNestedOperation,
} from "./providerOps.ts";
import type { IrOperation, IrProject } from "./ir.ts";
import type { SwaggerHistory } from "./swagger.ts";

type Resource = IrProject["resources"][number];

/** What attaching needs of a pipeline candidate. */
export interface NestedTarget {
  resource: Resource;
  ir: IrProject;
}

/** Where nested operations come from: one project or Swagger folder. */
export interface NestedSource {
  ir: IrProject;
  history: SwaggerHistory;
}

const shape = (p: string) =>
  p.replace(/\{[^}]+\}/g, "{}").toLowerCase().replace(/\/+$/, "");
/** An operation's identity: its query (?softDeleteActionKind=...) included. */
const opKey = (o: { verb: string; path: string }) =>
  `${o.verb.toUpperCase()} ${shape(o.path)}`;
/** Where it is addressed: the path without a query a route spells. */
const pathOf = (p: string) => shape(p.split("?")[0]);

/** The namespace an operation belongs to: the one after its last /providers/. */
function namespaceOf(path: string): string {
  const at = path.toLowerCase().lastIndexOf("/providers/");
  return at < 0 ? "" : path.slice(at + 11).split("/")[0].toLowerCase();
}

/** A candidate that becomes a model: it has a read, and a literal type. */
const modelled = (r: Resource) =>
  r.operations.some((o) => o.kind === "read") &&
  !r.types.some((t) => /[{}]/.test(t));

/**
 * Attaches each source's nested operations to the deepest modelled candidate
 * whose instance path contains them, in the candidate's own namespace. Left
 * out: an operation a candidate already has; one whose path reaches, below
 * that candidate, a child instance something reads with GET (a resource the
 * rules skip, phase 2); one in another provider's namespace. Mutates the
 * candidates (resource operations, IR types); returns how many operations
 * were attached, and how many left out by reason.
 */
export function attachNestedOperations(
  targets: NestedTarget[],
  sources: NestedSource[],
): {
  attached: number;
  skipped: Record<string, number>;
  /** A few operations per reason left out, for the log. */
  samples: Record<string, string[]>;
  /**
   * Operations with no modelled resource of their namespace above them, for
   * that namespace's provider model, their path parameters as arguments
   * (§19).
   */
  forProvider: Set<IrOperation>;
} {
  const claimed = new Set(
    targets.flatMap((t) => t.resource.operations.map(opKey)),
  );
  // Claimed by a resource that becomes a model, or only by one the rules skip.
  const claimedByModel = new Set(
    targets.filter((t) => modelled(t.resource)).flatMap((t) =>
      t.resource.operations.map(opKey)
    ),
  );
  // Instance paths something reads: a child instance with a GET is a
  // resource, attached or skipped by the resource rules, never as a method.
  const readable = new Set<string>();
  for (const t of targets) {
    for (const o of t.resource.operations) {
      if (o.verb === "GET") readable.add(pathOf(o.path));
    }
  }
  for (const s of sources) {
    for (const o of s.ir.nestedOperations ?? []) {
      if (o.verb === "GET") readable.add(pathOf(o.path));
    }
  }
  const byInstance = new Map<string, NestedTarget[]>();
  for (const t of targets) {
    if (!modelled(t.resource)) continue;
    const k = shape(t.resource.instancePath);
    byInstance.set(k, [...(byInstance.get(k) ?? []), t]);
  }
  const instances = [...byInstance.keys()].sort((a, b) => b.length - a.length);
  const skipped: Record<string, number> = {};
  const samples: Record<string, string[]> = {};
  let current = "";
  const skip = (why: string) => {
    skipped[why] = (skipped[why] ?? 0) + 1;
    const list = samples[why] ??= [];
    if (list.length < 5 && !list.includes(current)) list.push(current);
  };
  const copied = new Set<NestedTarget>();
  const attachedKeys = new Set<string>();
  const forProvider = new Set<IrOperation>();
  // No model of its namespace above it: its provider model's, unless a
  // parameter spans segments (the runtime fills one segment per parameter).
  const toProvider = (op: IrOperation, why: string) => {
    if (hasSpanningParameter(op.path)) {
      skip("a parameter spans path segments");
    } else {
      forProvider.add(op);
      skip(why);
    }
  };
  let attached = 0;
  let n = 0;
  for (const s of sources) {
    const tsVersions = new Set(s.ir.namespaceVersions);
    for (const op of s.ir.nestedOperations ?? []) {
      const key = opKey(op);
      current = `${op.verb} ${op.path}`;
      if (attachedKeys.has(key)) continue; // the same operation, another source
      if (claimed.has(key)) {
        skip(
          claimedByModel.has(key)
            ? "a modelled resource already has it"
            : "a resource type the rules skip has it",
        );
        continue;
      }
      // On a model's own path (a DELETE variant with ?softDeleteActionKind=),
      // or below it.
      const path = pathOf(op.path);
      const parent = instances.find((i) =>
        path === i || path.startsWith(i + "/")
      );
      if (!parent) {
        toProvider(op, "provider method: no modelled resource above it");
        continue;
      }
      const rest = path === parent
        ? []
        : path.slice(parent.length + 1).split("/");
      // Through a child instance something reads, at any depth below the
      // model: that child is a resource.
      const throughChild = rest.some((seg, i) =>
        seg === "{}" &&
        readable.has(`${parent}/${rest.slice(0, i + 1).join("/")}`)
      );
      if (throughChild) {
        skip("below a child resource the rules skip");
        continue;
      }
      const targetsHere = byInstance.get(parent)!.filter((t) =>
        t.resource.provider.toLowerCase() === namespaceOf(op.path)
      );
      if (!targetsHere.length) {
        toProvider(
          op,
          "provider method: the nearest model is another provider's",
        );
        continue;
      }
      const older = s.history.opVersions(op.verb, op.path)
        .filter((v) => !tsVersions.has(v));
      const versions = [...new Set([...op.versions, ...older])].sort()
        .reverse();
      if (!versions.length) {
        skip("no API version");
        continue;
      }
      claimed.add(key);
      attachedKeys.add(key);
      attached++;
      const prefix = `nested${n++}:`;
      for (const t of targetsHere) {
        if (!copied.has(t)) {
          t.ir = { ...t.ir, types: { ...t.ir.types } };
          copied.add(t);
        }
        const [imported] = importOperationTypes(
          [{ ...op, kind: "action", versions } as IrOperation],
          s.ir.types,
          t.ir.types,
          prefix,
        );
        t.resource = {
          ...t.resource,
          operations: [...t.resource.operations, imported],
        };
      }
    }
  }
  return { attached, skipped, samples, forProvider };
}

/**
 * Candidates that can't be models for want of a read (§20): a type with no
 * GET by name, such as a link between two resources (API Management's
 * products/{productId}/apis/{apiId}). Its operations become a nested source
 * of their own, as actions, so they take the nested route: methods of the
 * nearest modelled parent, else of the provider model. Only operations below
 * a resource or at provider level are kept; status endpoints and the
 * provider's operations list stay out.
 */
export function releaseUnreadable<
  C extends NestedTarget & NestedSource & { source: "typespec" | "swagger" },
>(
  candidates: C[],
): {
  released: Set<C>;
  sources: (NestedSource & { source: "typespec" | "swagger" })[];
} {
  const released = new Set<C>();
  const sources: (NestedSource & { source: "typespec" | "swagger" })[] = [];
  for (const c of candidates) {
    const r = c.resource;
    if (
      r.operations.some((o) => o.kind === "read") ||
      r.types.some((t) => /[{}]/.test(t))
    ) {
      continue;
    }
    released.add(c);
    const ops = r.operations
      .filter((o) =>
        isNestedOperation(o.verb, o.path) ||
        classifyProviderPath(o.path).provider
      )
      .map((o) => ({ ...o, kind: "action" as const }));
    if (!ops.length) continue;
    sources.push({
      ir: { ...c.ir, providerOperations: [], nestedOperations: ops },
      history: c.history,
      source: c.source,
    });
  }
  return { released, sources };
}
