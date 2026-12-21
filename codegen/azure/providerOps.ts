// Which ARM operations belong to a provider model (codegen/designs/azure.md
// §16): those with no resource behind them, such as name checks, a location's
// capabilities or usages, subscription and tenant queries, metrics on any
// resource. One classifier for TypeSpec and Swagger, so both sources agree.

/** Where a provider operation is addressed. */
export type ProviderScope =
  | "tenant"
  | "managementGroup"
  | "subscription"
  | "resourceGroup"
  | "scope";

export type ProviderPath =
  | {
    provider: true;
    /** The namespace as the path spells it (Microsoft.Storage). */
    namespace: string;
    scope: ProviderScope;
    /**
     * The type the path names, for the provider registration: its literal
     * segments after the namespace (checkNameAvailability,
     * locations/capabilities).
     */
    resourceType: string;
  }
  | { provider: false; reason: string };

const NAMESPACE = /^[A-Za-z][\w]*\.[\w.]+$/;

/** Scopes a provider operation can be addressed at: what precedes /providers/<Namespace>. */
const SCOPES: [RegExp, ProviderScope][] = [
  [/^$/, "tenant"],
  [
    /^\/providers\/microsoft\.management\/managementgroups\/\{[^}]+\}$/i,
    "managementGroup",
  ],
  [/^\/subscriptions\/\{[^}]+\}$/i, "subscription"],
  [/^\/subscriptions\/\{[^}]+\}\/resourcegroups\/\{[^}]+\}$/i, "resourceGroup"],
  [/^\/\{[^}]+\}$/, "scope"],
];

/** A literal segment that names an operation's status or result. */
const STATUS = /operationresult|operationstatus|^asyncoperations?$/i;

const isParam = (s: string) => /^\{.+\}$/.test(s);

/**
 * Whether an operation on this path belongs to a provider model, and if so
 * where it is addressed and the type it names. Paths below a resource
 * (mongoClusters/{name}/replicas), the provider's own operations list and
 * operation status endpoints are not provider operations.
 */
export function classifyProviderPath(path: string): ProviderPath {
  const p = path.replace(/\/+$/, "");
  const at = p.toLowerCase().lastIndexOf("/providers/");
  if (at < 0) return { provider: false, reason: "no provider namespace" };
  const prefix = p.slice(0, at);
  const [namespace, ...rest] = p.slice(at + "/providers/".length).split("/");
  if (!NAMESPACE.test(namespace)) {
    return { provider: false, reason: "namespace is a parameter" };
  }
  const scope = SCOPES.find(([re]) => re.test(prefix))?.[1];
  if (!scope) {
    return { provider: false, reason: "below a resource of another type" };
  }
  if (!rest.length) return { provider: false, reason: "the provider itself" };
  if (rest.length === 1 && rest[0].toLowerCase() === "operations") {
    return { provider: false, reason: "the provider's operations list" };
  }
  // A status segment, or an operations collection addressed by ID
  // (locations/{location}/operations/{operationId}).
  if (
    rest.some((s, i) =>
      !isParam(s) &&
      (STATUS.test(s) ||
        (s.toLowerCase() === "operations" && isParam(rest[i + 1] ?? "")))
    )
  ) {
    return { provider: false, reason: "operation status" };
  }
  // A parameter after the namespace may only name a location; any other is a
  // resource's name, and the operation is below that resource.
  for (let i = 0; i < rest.length; i++) {
    if (!isParam(rest[i])) continue;
    if (i === 0 || rest[i - 1].toLowerCase() !== "locations") {
      return { provider: false, reason: "below a resource" };
    }
  }
  if (isParam(rest[rest.length - 1])) {
    return {
      provider: false,
      reason: "addresses a location, not an operation",
    };
  }
  if (
    rest.length >= 2 && rest[rest.length - 1].toLowerCase() === "operations"
  ) {
    return { provider: false, reason: "operation status" };
  }
  return {
    provider: true,
    namespace,
    scope,
    resourceType: rest.filter((s) => !isParam(s)).join("/"),
  };
}

/**
 * Whether an operation no resource claims belongs below a resource
 * (codegen/designs/azure.md §17): a list, action or nested singleton under a
 * resource's instance path, which becomes a method of the nearest modelled
 * resource. HEAD (existence and ETag checks) is left out: get already reads
 * the resource, and HEAD returns no body.
 */
export function isNestedOperation(verb: string, path: string): boolean {
  if (verb.toUpperCase() === "HEAD") return false;
  const c = classifyProviderPath(path);
  return !c.provider &&
    (c.reason === "below a resource" ||
      c.reason === "below a resource of another type");
}

/**
 * The namespace an operation belongs to (the one after its last
 * /providers/) and the type its path names there (the literal segments after
 * it), for any path: an operation with no modelled resource of its namespace
 * above it is a method of that namespace's provider model (§19). Null when
 * the namespace is a parameter.
 */
export function providerTarget(
  path: string,
): { namespace: string; resourceType: string } | null {
  const p = path.split("?")[0].replace(/\/+$/, "");
  const at = p.toLowerCase().lastIndexOf("/providers/");
  if (at < 0) return null;
  const [namespace, ...rest] = p.slice(at + "/providers/".length).split("/");
  if (!NAMESPACE.test(namespace)) return null;
  return {
    namespace,
    resourceType: rest.filter((s) => !isParam(s)).join("/"),
  };
}

/**
 * The parameters after the path's start whose value may span segments:
 * {parentResourcePath} (servers/myserver, or empty for a top-level resource),
 * and a {resourceType}, mid-path {scope}, {scopePath}, {resourceId} or
 * {...Uri} that follows another parameter (Azure's generic any-resource
 * paths, which Swagger marks x-ms-skip-url-encoding; servers/databases in
 * their newer form). After a literal segment such a parameter names one
 * thing, and a namespace is always one segment. The runtime fills them segment by
 * segment (§21).
 */
export function spanningParameters(path: string): string[] {
  const segs = path.split("/");
  const out: string[] = [];
  segs.forEach((seg, i) => {
    const m = /^\{([^}]+)\}$/.exec(seg);
    // A leading scope (/{resourceUri}/...) is filled whole already.
    if (!m || i === 1) return;
    const p = m[1];
    // After a literal segment a parameter names one thing
    // (privateLinkResources/{resourceId}); in the generic shape it follows
    // another parameter.
    const spans = /^parentResourcePath$/i.test(p) ||
      (/^(scopePath|resourceUri|scope|resourceId|resourceType|[a-zA-Z]*Uri)$/i
        .test(p) && /^\{[^}]+\}$/.test(segs[i - 1]));
    if (spans && !out.includes(p)) out.push(p);
  });
  return out;
}
