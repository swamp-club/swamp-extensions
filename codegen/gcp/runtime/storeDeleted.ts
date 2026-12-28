// Marks the records of a deleted resource, and no others, as deleted in swamp.
// Appended to every generated _lib/gcp.ts.

/** What storeDeleted needs from swamp's execution context. */
export interface DeleteContext {
  modelId: string;
  dataOutputOverrides?: { specName: string; resolvedVarySuffix?: string }[];
  /** Missing on older versions of swamp */
  queryData?(predicate: string): Promise<unknown[]>;
  writeResource(
    spec: string,
    name: string,
    data: unknown,
    options?: { lifecycle: "deleted" },
  ): Promise<unknown>;
}

/** The resource a delete request was for. */
export interface DeletedResource {
  /** The delete method, whose last path parameter identifies the resource */
  config: { path: string; parameterOrder: readonly string[] };
  params: Record<string, string>;
  /** Where a stored record holds the value of a path parameter, if it does */
  idPaths: Record<string, readonly string[]>;
  /** The name to store it under when no record of it exists */
  instanceName: string;
}

interface StoredRecord {
  name: string;
  specName: string;
  lifecycle?: string;
  attributes: Record<string, unknown>;
}

/** Whether a record is of the deleted resource */
type Match = "yes" | "no" | "maybe";

function decoded(value: string): string {
  try {
    return decodeURIComponent(value);
  } catch {
    return value;
  }
}

/** The segments of a resource name, or of a URL below its API version. */
function segmentsOf(path: string): string[] {
  const isUrl = /^[a-z]+:\/\//i.test(path);
  const segments = path.replace(/^([a-z]+:)?\/\/[^/]+/i, "")
    .split("/").filter((segment) => segment !== "").map(decoded);
  if (!isUrl) return segments;
  const version = segments.slice(0, 3)
    .findIndex((segment) => /^(v\d\w*|alpha|beta)$/.test(segment));
  return segments.slice(version + 1);
}

/** Zonal and regional resources are also addressed by location. */
function collectionOf(segment: string | undefined): string {
  return segment === "zones" || segment === "regions"
    ? "locations"
    : segment ?? "";
}

/**
 * Compares the path of a record with that of the deleted resource. Undefined
 * when they are of different forms, or name different resources: the request may
 * have used another identifier than the record's path does.
 */
function comparePaths(path: string, deleted: string[]): Match | undefined {
  const segments = segmentsOf(path);
  if (
    segments.length !== deleted.length || segments.at(-1) !== deleted.at(-1)
  ) return undefined;
  let result: Match = "yes";
  for (const [i, own] of segments.entries()) {
    const other = deleted[i];
    if (own === other || collectionOf(own) === collectionOf(other)) continue;
    const collection = collectionOf(segments[i - 1]);
    const isNumber = (value: string) => /^\d+$/.test(value);
    // Google answers with a project's number where its ID was given.
    if (collection === "projects" && isNumber(own) !== isNumber(other)) {
      continue;
    }
    if (
      (collection === "projects" || collection === "locations") &&
      own.toLowerCase() !== other.toLowerCase() && other !== "-"
    ) return "no";
    result = "maybe";
  }
  return result;
}

function valueAt(
  attributes: Record<string, unknown>,
  path: readonly string[] | undefined,
): string | undefined {
  let value: unknown = path ? attributes : undefined;
  for (const key of path ?? []) {
    value = (value as Record<string, unknown> | null | undefined)?.[key];
  }
  return typeof value === "string" || typeof value === "number"
    ? String(value)
    : undefined;
}

function matchRecord(
  { attributes }: StoredRecord,
  { config, params, idPaths }: DeletedResource,
  identifier: string,
): Match {
  const parameters = config.parameterOrder;
  const idParam = parameters[parameters.length - 1];
  const target = params[idParam] ?? identifier;
  const deleted = segmentsOf(
    target.includes("/") ? target : config.path
      .replace(/^(.*\/)?(v\d\w*|alpha|beta)\//, "")
      .replace(
        /\{\+?([^}]+)\}/g,
        (_, name) => encodeURIComponent(params[name] ?? ""),
      ),
  );
  const own = valueAt(attributes, idPaths[idParam]);
  const paths = [attributes.selfLink, own, attributes.name].filter((path) =>
    typeof path === "string" && path.includes("/")
  ) as string[];
  // "Remove a volume from a shelf" has the path of the shelf, for one.
  if (config.path.includes(`${idParam}}`)) {
    for (const path of paths) {
      const match = comparePaths(path, deleted);
      if (match) return match;
    }
  }

  const id = valueAt(attributes, ["id"]);
  // Some records hold only the last part of the name the request was for.
  const short = target.split("/").pop();
  if (
    own === target || id === target ||
    (paths.length === 0 && (own === short || id === short))
  ) {
    const elsewhere = parameters.slice(0, -1).some((name) => {
      const value = valueAt(attributes, idPaths[name]);
      return value !== undefined && params[name] !== undefined &&
        value !== params[name] && value.split("/").pop() !== params[name];
    });
    return elsewhere ? "maybe" : "yes";
  }
  // The state of an earlier delete may hold nothing but the identifier.
  if (attributes.identifier === identifier) return "yes";
  // The API may have accepted something else that the record holds, such as an
  // alias, or the identifier in another case.
  const given = [identifier, target, short!]
    .map((value) => value.toLowerCase());
  const known = (own ?? id ?? valueAt(attributes, ["name"])) !== undefined;
  return !known ||
      Object.values(attributes).some((value) =>
        (typeof value === "string" || typeof value === "number") &&
        (given.includes(String(value).toLowerCase()) ||
          given.includes(String(value).split("/").pop()!.toLowerCase()))
      )
    ? "maybe"
    : "no";
}

/**
 * Stores the final state of a deleted resource and marks every record of it as
 * deleted, whatever name each is stored under. The definition's other records
 * stay as they are. When its records cannot be told apart, nothing is marked
 * here, and swamp marks all of the definition's.
 */
export async function storeDeleted(
  context: DeleteContext,
  resource: DeletedResource,
  state: { identifier: string; existed: boolean } & Record<string, unknown>,
): Promise<{ dataHandles: unknown[] }> {
  let records: StoredRecord[] = [];
  let matched: StoredRecord[] | undefined;
  try {
    if (context.queryData) {
      records = (await context.queryData(
        `modelId == ${JSON.stringify(context.modelId)} && attributes != null`,
      ) as StoredRecord[]).filter((record) => record.specName === "state");
      const matches = (match: Match) =>
        records.filter((record) =>
          matchRecord(record, resource, state.identifier) === match
        );
      matched = matches("yes");
      if (
        matched.length === 0 && state.existed &&
        matches("maybe").some((record) => record.lifecycle !== "deleted")
      ) matched = undefined;
    }
  } catch (error) {
    // The resource is already gone, so a failed lookup must not fail the method.
    console.warn(`[DELETE] Could not read the stored records: ${error}`);
  }

  // Swamp adds a workflow's vary suffix to every name written, so a record is
  // written by its name without it, and one that lacks it cannot be.
  const vary = context.dataOutputOverrides
    ?.find((override) => override.specName === "state")?.resolvedVarySuffix;
  const suffix = vary ? `-${vary}` : "";
  const names = matched?.map((record) => record.name) ?? [];
  if (matched?.length === 0) {
    // Never stored. The definition's name may hold another resource by now.
    const id = state.identifier.replace(/[\/\\]/g, "_").replace(/\.\./g, "_")
      .replace(/\0/g, "");
    const free = [resource.instanceName, id, `id-${id}`]
      .map((name) => name + suffix)
      .find((name) => !records.some((record) => record.name === name));
    if (free) names.push(free);
  }
  if (names.length === 0 || !names.every((name) => name.endsWith(suffix))) {
    return {
      dataHandles: [
        await context.writeResource("state", resource.instanceName, state),
      ],
    };
  }
  const dataHandles: unknown[] = [];
  for (const name of names) {
    dataHandles.push(
      await context.writeResource(
        "state",
        name.slice(0, name.length - suffix.length),
        state,
        { lifecycle: "deleted" },
      ),
    );
  }
  return { dataHandles };
}
