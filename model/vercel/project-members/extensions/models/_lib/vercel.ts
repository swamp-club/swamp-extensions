// Copyright (C) 2027 Elder Swamp Club, Inc.
//
// This program is free software: you can redistribute it and/or modify
// it under the terms of the GNU Affero General Public License as published by
// the Free Software Foundation, either version 3 of the License, or
// (at your option) any later version.
//
// This program is distributed in the hope that it will be useful,
// but WITHOUT ANY WARRANTY; without even the implied warranty of
// MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
// GNU Affero General Public License for more details.
//
// You should have received a copy of the GNU Affero General Public License
// along with this program.  If not, see <https://www.gnu.org/licenses/>.

// Auto-generated shared helper for Vercel extension models.
// Do not edit manually. Re-generate with: deno task generate:vercel

const API_BASE = Deno.env.get("VERCEL_API_BASE") ?? "https://api.vercel.com";

/**
 * Auth overrides sourced from a model's global arguments. The token field, when
 * set, takes precedence over the VERCEL_TOKEN environment variable and may be
 * wired with a vault.get(...) expression so the credential is sourced from a
 * vault rather than the environment.
 */
export interface AuthOverrides {
  token?: string;
}

/**
 * Team context sourced from a model's global arguments. Nearly every Vercel
 * endpoint accepts teamId or slug as query parameters for team scoping.
 */
export interface TeamContext {
  teamId?: string;
  slug?: string;
}

function getAuth(overrides?: AuthOverrides): string {
  const token = overrides?.token ?? Deno.env.get("VERCEL_TOKEN");
  if (!token) {
    throw new Error(
      "Vercel credentials not set. Provide a token global argument " +
        "(wireable with a vault.get(...) expression), or set the VERCEL_TOKEN " +
        "environment variable.",
    );
  }
  return token;
}

function buildUrl(
  path: string,
  queryParams?: Record<string, string>,
  team?: TeamContext,
): string {
  const params = new URLSearchParams(queryParams);
  if (team?.teamId) params.set("teamId", team.teamId);
  if (team?.slug) params.set("slug", team.slug);
  const qs = params.toString();
  return `${API_BASE}${path}${qs ? "?" + qs : ""}`;
}

async function request(
  method: string,
  path: string,
  body?: Record<string, unknown>,
  auth?: AuthOverrides,
  team?: TeamContext,
  queryParams?: Record<string, string>,
): Promise<Response> {
  const token = getAuth(auth);
  const url = buildUrl(path, queryParams, team);
  const headers: Record<string, string> = {
    "Authorization": `Bearer ${token}`,
    ...(body ? { "Content-Type": "application/json" } : {}),
  };

  const maxRetries = 3;
  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    const resp = await fetch(url, {
      method,
      headers,
      body: body ? JSON.stringify(body) : undefined,
    });

    if (resp.status === 429) {
      const retryAfter = resp.headers.get("Retry-After");
      const parsed = retryAfter ? Number(retryAfter) : NaN;
      const delay = Number.isFinite(parsed)
        ? parsed * 1000
        : 1000 * (attempt + 1);
      await resp.text();
      if (attempt < maxRetries) {
        await new Promise((r) => setTimeout(r, delay));
        continue;
      }
      throw new Error(
        `Vercel API rate limited after ${maxRetries} retries: ${method} ${path}`,
      );
    }

    if (!resp.ok && resp.status !== 404) {
      const text = await resp.text();
      let msg =
        `Vercel API error: ${method} ${path} returned ${resp.status}: ${text}`;
      try {
        const parsed = JSON.parse(text);
        if (parsed?.error?.message) {
          msg =
            `Vercel API error: ${method} ${path} returned ${resp.status}: ${parsed.error.code}: ${parsed.error.message}`;
        }
      } catch { /* not JSON — use raw text */ }
      throw new Error(msg);
    }

    return resp;
  }

  throw new Error(`Unreachable: ${method} ${path}`);
}

export async function create(
  endpoint: string,
  body: Record<string, unknown>,
  auth?: AuthOverrides,
  team?: TeamContext,
  method: "POST" | "PUT" | "PATCH" = "POST",
): Promise<Record<string, unknown>> {
  const resp = await request(method, endpoint, body, auth, team);
  return await resp.json();
}

export async function read(
  endpoint: string,
  id: string,
  auth?: AuthOverrides,
  team?: TeamContext,
): Promise<Record<string, unknown>> {
  const resp = await request(
    "GET",
    `${endpoint}/${encodeURIComponent(id)}`,
    undefined,
    auth,
    team,
  );
  if (resp.status === 404) {
    const text = await resp.text();
    throw new Error(
      `Resource not found: GET ${endpoint}/${id} returned 404: ${text}`,
    );
  }
  return await resp.json();
}

export async function tryRead(
  endpoint: string,
  id: string,
  auth?: AuthOverrides,
  team?: TeamContext,
): Promise<Record<string, unknown> | null> {
  const resp = await request(
    "GET",
    `${endpoint}/${encodeURIComponent(id)}`,
    undefined,
    auth,
    team,
  );
  if (resp.status === 404) {
    await resp.text();
    return null;
  }
  return await resp.json();
}

export async function update(
  endpoint: string,
  id: string,
  body: Record<string, unknown>,
  method: "PATCH" | "PUT" = "PATCH",
  auth?: AuthOverrides,
  team?: TeamContext,
): Promise<Record<string, unknown>> {
  const resp = await request(
    method,
    `${endpoint}/${encodeURIComponent(id)}`,
    body,
    auth,
    team,
  );
  if (resp.status === 404) {
    const text = await resp.text();
    throw new Error(
      `Resource not found: ${method} ${endpoint}/${id} returned 404: ${text}`,
    );
  }
  return await resp.json();
}

export async function remove(
  endpoint: string,
  id: string,
  auth?: AuthOverrides,
  team?: TeamContext,
): Promise<{ existed: boolean }> {
  const resp = await request(
    "DELETE",
    `${endpoint}/${encodeURIComponent(id)}`,
    undefined,
    auth,
    team,
  );
  if (resp.status === 404) {
    await resp.text();
    return { existed: false };
  }
  let data: Record<string, unknown> | undefined;
  try {
    data = await resp.json();
  } catch { /* non-JSON body is fine */ }
  void data;
  return { existed: true };
}

export async function listAll(
  endpoint: string,
  style: "cursor" | "none",
  auth?: AuthOverrides,
  team?: TeamContext,
  queryParams?: Record<string, string>,
  cursorParam: "until" | "next" = "until",
): Promise<Record<string, unknown>[]> {
  const results: Record<string, unknown>[] = [];

  if (style === "cursor") {
    const params: Record<string, string> = {
      ...(queryParams ?? {}),
      limit: "100",
    };
    let cursor: string | undefined;
    const maxPages = 1000;
    let page = 0;
    while (page < maxPages) {
      page++;
      if (cursor) params[cursorParam] = cursor;
      const resp = await request(
        "GET",
        endpoint,
        undefined,
        auth,
        team,
        params,
      );
      const data = await resp.json() as Record<string, unknown>;

      const items = extractArrayFromResponse(data, endpoint);
      if (!items || items.length === 0) break;
      for (const item of items) {
        results.push(item);
      }

      // Check for pagination cursor in the response
      const pagination = (data as Record<string, unknown>).pagination as
        | { next?: number | string; count?: number }
        | undefined;
      if (pagination?.next) {
        cursor = String(pagination.next);
      } else {
        break;
      }
    }
    if (page >= maxPages) {
      throw new Error(
        `Pagination limit exceeded (${maxPages} pages) for ${endpoint} — possible API bug`,
      );
    }
  } else {
    const resp = await request(
      "GET",
      endpoint,
      undefined,
      auth,
      team,
      queryParams,
    );
    const data = await resp.json() as Record<string, unknown>;
    const items = extractArrayFromResponse(data, endpoint);
    if (items) {
      for (const item of items) {
        results.push(item);
      }
    }
  }

  return results;
}

function extractArrayFromResponse(
  data: unknown,
  endpoint: string,
): Record<string, unknown>[] | undefined {
  if (Array.isArray(data)) {
    return data as Record<string, unknown>[];
  }
  if (typeof data !== "object" || data === null) return undefined;
  const obj = data as Record<string, unknown>;

  // Derive expected key from the last path segment (e.g., /v10/projects → "projects")
  const segments = endpoint.split("/").filter(Boolean);
  const lastSegment = segments[segments.length - 1];
  if (
    lastSegment && !lastSegment.startsWith("{") &&
    Array.isArray(obj[lastSegment])
  ) {
    return obj[lastSegment] as Record<string, unknown>[];
  }

  // Fallback: first non-pagination array
  for (const val of Object.values(obj)) {
    if (Array.isArray(val)) {
      return val as Record<string, unknown>[];
    }
  }

  return undefined;
}

export async function tryFindByField(
  endpoint: string,
  field: string,
  value: string,
  style: "cursor" | "none",
  auth?: AuthOverrides,
  team?: TeamContext,
): Promise<Record<string, unknown> | null> {
  const items = await listAll(endpoint, style, auth, team);
  for (const item of items) {
    if (String(item[field]) === value) return item;
  }
  return null;
}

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

/** How a resource is known in its stored records. */
export interface DeletedResource {
  /** The identifier given to delete */
  id: string | number;
  /** The field of a record that holds the identifier */
  idField: string;
  /** The field that holds its name, which some APIs accept as well */
  nameField: string;
  /** The name to store it under when no record of it exists */
  instanceName: string;
}

interface StoredRecord {
  name: string;
  specName: string;
  lifecycle?: string;
  attributes: Record<string, unknown>;
}

/** The fields that can hold a record's identifier, the first one set counts. */
function identifierFields(resource: DeletedResource): string[] {
  // The state of an earlier delete or sync may hold it under id only, and that
  // of a lookup under uid.
  return [resource.idField, "id", "uid"];
}

function identifierOf(
  { attributes }: StoredRecord,
  resource: DeletedResource,
): string {
  const field = identifierFields(resource).find((field) =>
    (attributes[field] ?? "") !== ""
  );
  return field === undefined ? "" : String(attributes[field]);
}

/**
 * The state records of a deleted resource, or undefined when they cannot be
 * told apart from those of others.
 */
function recordsOf(
  states: StoredRecord[],
  resource: DeletedResource,
  existed: boolean,
): StoredRecord[] | undefined {
  const id = String(resource.id);
  const withIdentifier = (id: string) =>
    states.filter((record) => identifierOf(record, resource) === id);
  const matched = withIdentifier(id);
  // If nothing was deleted, there is no resource to find under another name.
  if (matched.length > 0 || !existed) return matched;
  const live = states.filter((record) => record.lifecycle !== "deleted");
  const named = live.filter((record) =>
    String(record.attributes[resource.nameField] ?? "") === id
  );
  if (named.length === 1) {
    // Its other records, if any, hold the same identifier.
    const own = identifierOf(named[0], resource);
    return own === "" ? named : withIdentifier(own);
  }
  // The API may have accepted something else that a record holds, such as an
  // alias, or the identifier in another case.
  const unclear = live.some((record) =>
    identifierOf(record, resource) === "" ||
    Object.values(record.attributes).some((value) =>
      typeof value === "string" && value.toLowerCase() === id.toLowerCase()
    )
  );
  return unclear ? undefined : [];
}

/**
 * Stores the final state of a deleted resource and marks every record of it as
 * deleted: its state, whatever name each is stored under, and the results of
 * lookups that found it. The definition's other records stay as they are. When
 * its records cannot be told apart, nothing is marked here, and swamp marks all
 * of the definition's.
 */
export async function storeDeleted(
  context: DeleteContext,
  resource: DeletedResource,
  state: { existed: boolean } & Record<string, unknown>,
): Promise<{ dataHandles: unknown[] }> {
  let records: StoredRecord[] = [];
  let matched: StoredRecord[] | undefined;
  try {
    if (context.queryData) {
      records = await context.queryData(
        `modelId == ${JSON.stringify(context.modelId)} && attributes != null`,
      ) as StoredRecord[];
      matched = recordsOf(
        records.filter((record) => record.specName === "state"),
        resource,
        state.existed,
      );
    }
  } catch (error) {
    // The resource is already gone, so a failed lookup must not fail the method.
    console.warn(`[DELETE] Could not read the stored records: ${error}`);
  }

  // Swamp adds a workflow's vary suffix to every name written, so a record is
  // written by its name without it, and one that lacks it cannot be.
  const suffixOf = (spec: string): string => {
    const suffix = context.dataOutputOverrides
      ?.find((override) => override.specName === spec)?.resolvedVarySuffix;
    return suffix ? `-${suffix}` : "";
  };
  const writable = (record: StoredRecord) =>
    record.name.endsWith(suffixOf(record.specName));
  const baseName = (record: StoredRecord) =>
    record.name.slice(0, record.name.length - suffixOf(record.specName).length);

  const id = String(resource.id);
  const free = [resource.instanceName, id, `id-${id}`]
    .map((name) =>
      name.replace(/[\/\\]/g, "_").replace(/\.\./g, "_").replace(/\0/g, "")
    )
    .find((name) =>
      !records.some((record) =>
        record.specName === "state" && record.name === name + suffixOf("state")
      )
    );
  if (
    matched === undefined || !matched.every(writable) ||
    (matched.length === 0 && free === undefined)
  ) {
    return {
      dataHandles: [
        await context.writeResource("state", resource.instanceName, state),
      ],
    };
  }

  const gone = { lifecycle: "deleted" } as const;
  const dataHandles: unknown[] = [];
  if (matched.length === 0) {
    // Never stored. The definition's name may hold another resource by now.
    dataHandles.push(await context.writeResource("state", free!, state, gone));
  }
  const ids = new Set([id]);
  for (const record of matched) {
    // Deleted by name, it still has the identifier it was stored with.
    const own: Record<string, unknown> = {};
    for (const field of identifierFields(resource)) {
      const value = record.attributes[field];
      if (value === undefined || value === null) continue;
      own[field] = value;
      ids.add(String(value));
    }
    dataHandles.push(
      await context.writeResource("state", baseName(record), {
        ...state,
        ...own,
      }, gone),
    );
  }
  for (const record of records) {
    const { specName, attributes, lifecycle } = record;
    if (
      specName === "lookupResult" && ids.has(String(attributes.id)) &&
      lifecycle !== "deleted" && writable(record)
    ) {
      dataHandles.push(
        await context.writeResource(
          specName,
          baseName(record),
          attributes,
          gone,
        ),
      );
    }
  }
  return { dataHandles };
}
