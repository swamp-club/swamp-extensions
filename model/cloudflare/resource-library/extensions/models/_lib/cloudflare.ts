// Copyright (C) 2026 Elder Swamp Club, Inc.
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

// Auto-generated shared helper for Cloudflare extension models.
// Do not edit manually. Re-generate with: deno task generate:cloudflare

const API_BASE = "https://api.cloudflare.com/client/v4";

type ResolvedAuth =
  | { style: "token"; token: string }
  | { style: "key"; key: string; email: string };

/**
 * Auth overrides sourced from a model's global arguments. Each field, when set,
 * takes precedence over the matching CLOUDFLARE_* environment variable and may
 * be wired with a vault.get(...) expression so the credential is sourced from a
 * vault rather than the environment.
 */
export interface AuthOverrides {
  apiToken?: string;
  apiKey?: string;
  email?: string;
}

// Credentials validated against the API are cached here so each distinct
// credential (an env var OR a per-model apiToken / apiKey+email global arg) is
// validated exactly once.
const validatedCredentials = new Set<string>();

// Tokens that failed GET /user/tokens/verify with code 1000 and have not yet
// been verified at an account endpoint. Requests on non-account paths go
// ahead without re-checking; the next account-scoped request verifies them.
const accountTokenCandidates = new Set<string>();

/** Reports whether a Cloudflare error envelope carries the given error code. */
function hasErrorCode(text: string, code: number): boolean {
  try {
    const data = JSON.parse(text) as { errors?: Array<{ code?: number }> };
    return Array.isArray(data.errors) &&
      data.errors.some((e) => e?.code === code);
  } catch {
    return false;
  }
}

/**
 * Resolves Cloudflare credentials. Explicit overrides (e.g. from a model's
 * apiToken / apiKey / email global arguments, which may be wired with a
 * vault.get(...) expression) take precedence over the CLOUDFLARE_API_TOKEN /
 * CLOUDFLARE_API_KEY / CLOUDFLARE_EMAIL environment variables. An API token is
 * preferred over the legacy API key + email pair. Each distinct credential is
 * validated exactly once.
 *
 * Account-owned API tokens always fail GET /user/tokens/verify with 401 and
 * error code 1000. When that happens, the token is verified at
 * GET /accounts/{account_id}/tokens/verify if the request path is
 * account-scoped; otherwise the up-front check is skipped and the request
 * itself reports any auth error. A skipped token is not marked validated, so
 * the next account-scoped request still verifies it.
 */
async function getAuth(
  overrides?: AuthOverrides,
  path?: string,
): Promise<ResolvedAuth> {
  const apiToken = overrides?.apiToken ?? Deno.env.get("CLOUDFLARE_API_TOKEN");
  if (apiToken) {
    const auth: ResolvedAuth = { style: "token", token: apiToken };
    const cacheKey = `token:${apiToken}`;
    if (validatedCredentials.has(cacheKey)) return auth;
    const headers = { "Authorization": `Bearer ${apiToken}` };
    const accountId = path?.match(/^\/accounts\/([^/?]+)/)?.[1];
    if (!accountTokenCandidates.has(cacheKey)) {
      const resp = await fetch(`${API_BASE}/user/tokens/verify`, { headers });
      const text = await resp.text();
      if (resp.ok) {
        validatedCredentials.add(cacheKey);
        return auth;
      }
      if (resp.status !== 401 || !hasErrorCode(text, 1000)) {
        throw new Error(
          `Cloudflare API token is invalid (GET /user/tokens/verify returned ${resp.status}): ${text}`,
        );
      }
      accountTokenCandidates.add(cacheKey);
    }
    if (!accountId) return auth;
    const accountVerify = `/accounts/${accountId}/tokens/verify`;
    const accountResp = await fetch(`${API_BASE}${accountVerify}`, { headers });
    const accountText = await accountResp.text();
    if (!accountResp.ok) {
      throw new Error(
        `Cloudflare API token is invalid (GET /user/tokens/verify returned 401, GET ${accountVerify} returned ${accountResp.status}): ${accountText}`,
      );
    }
    accountTokenCandidates.delete(cacheKey);
    validatedCredentials.add(cacheKey);
    return auth;
  }

  const apiKey = overrides?.apiKey ?? Deno.env.get("CLOUDFLARE_API_KEY");
  const email = overrides?.email ?? Deno.env.get("CLOUDFLARE_EMAIL");
  if (apiKey && email) {
    const auth: ResolvedAuth = { style: "key", key: apiKey, email };
    const cacheKey = `key:${email}:${apiKey}`;
    if (validatedCredentials.has(cacheKey)) return auth;
    const resp = await fetch(`${API_BASE}/user`, {
      headers: { "X-Auth-Key": apiKey, "X-Auth-Email": email },
    });
    if (!resp.ok) {
      const text = await resp.text();
      throw new Error(
        `Cloudflare API key/email is invalid (GET /user returned ${resp.status}): ${text}`,
      );
    }
    await resp.text();
    validatedCredentials.add(cacheKey);
    return auth;
  }

  throw new Error(
    "Cloudflare credentials not set. Provide an apiToken (recommended) or " +
      "apiKey + email global argument (each wireable with a vault.get(...) " +
      "expression), or set the CLOUDFLARE_API_TOKEN environment variable " +
      "(recommended) or CLOUDFLARE_API_KEY + CLOUDFLARE_EMAIL.",
  );
}

function authHeaders(auth: ResolvedAuth): Record<string, string> {
  if (auth.style === "token") {
    return { "Authorization": `Bearer ${auth.token}` };
  }
  return { "X-Auth-Key": auth.key, "X-Auth-Email": auth.email };
}

/** An error response from the API, with its HTTP status. */
class ApiError extends Error {
  constructor(message: string, readonly status: number) {
    super(message);
  }
}

async function request(
  method: string,
  path: string,
  body?: Record<string, unknown>,
  auth?: AuthOverrides,
): Promise<Response> {
  const resolved = await getAuth(auth, path);
  const url = `${API_BASE}${path}`;
  const headers: Record<string, string> = {
    ...authHeaders(resolved),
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
        `Cloudflare API rate limited after ${maxRetries} retries: ${method} ${path}`,
      );
    }

    if (!resp.ok && resp.status !== 404) {
      const text = await resp.text();
      throw new ApiError(
        `Cloudflare API error: ${method} ${path} returned ${resp.status}: ${text}`,
        resp.status,
      );
    }

    return resp;
  }

  throw new Error(`Unreachable: ${method} ${path}`);
}

function assertSuccess(data: Record<string, unknown>): void {
  if (data.success === false) {
    const errors = data.errors as
      | Array<{ code: number; message: string }>
      | undefined;
    const msg = errors?.map((e) => `${e.code}: ${e.message}`).join("; ") ??
      "Unknown error";
    throw new Error(`Cloudflare API error: ${msg}`);
  }
}

function unwrap(data: Record<string, unknown>): Record<string, unknown> {
  assertSuccess(data);
  if (
    "result" in data && data.result !== null &&
    typeof data.result === "object" && !Array.isArray(data.result)
  ) {
    return data.result as Record<string, unknown>;
  }
  return data;
}

export async function create(
  endpoint: string,
  body: Record<string, unknown>,
  auth?: AuthOverrides,
): Promise<Record<string, unknown>> {
  const resp = await request("POST", endpoint, body, auth);
  const data = await resp.json();
  return unwrap(data);
}

export async function read(
  endpoint: string,
  id: string,
  auth?: AuthOverrides,
): Promise<Record<string, unknown>> {
  const resp = await request("GET", `${endpoint}/${id}`, undefined, auth);
  if (resp.status === 404) {
    const text = await resp.text();
    throw new Error(
      `Resource not found: GET ${endpoint}/${id} returned 404: ${text}`,
    );
  }
  const data = await resp.json();
  return unwrap(data);
}

export async function tryRead(
  endpoint: string,
  id: string,
  auth?: AuthOverrides,
): Promise<Record<string, unknown> | null> {
  const resp = await request("GET", `${endpoint}/${id}`, undefined, auth);
  if (resp.status === 404) {
    await resp.text();
    return null;
  }
  const data = await resp.json();
  return unwrap(data);
}

export async function update(
  endpoint: string,
  id: string,
  body: Record<string, unknown>,
  method: "PATCH" | "PUT" = "PATCH",
  auth?: AuthOverrides,
): Promise<Record<string, unknown>> {
  const resp = await request(method, `${endpoint}/${id}`, body, auth);
  if (resp.status === 404) {
    const text = await resp.text();
    throw new Error(
      `Resource not found: ${method} ${endpoint}/${id} returned 404: ${text}`,
    );
  }
  const data = await resp.json();
  return unwrap(data);
}

export async function remove(
  endpoint: string,
  id: string,
  auth?: AuthOverrides,
): Promise<{ existed: boolean }> {
  const resp = await request("DELETE", `${endpoint}/${id}`, undefined, auth);
  if (resp.status === 404) {
    await resp.text();
    return { existed: false };
  }
  // Some DELETE responses have a body, some don't — separate JSON
  // parse errors (fine) from API errors (must surface).
  let data: Record<string, unknown> | undefined;
  try {
    data = await resp.json();
  } catch { /* non-JSON body is fine */ }
  if (data) assertSuccess(data);
  return { existed: true };
}

/** How a list is paged: page numbers, a next token, an offset, or not at all. */
export type ListStyle = "page" | "cursor" | "offset" | "none";

/** Where a list operation differs from the usual Cloudflare list. */
export interface ListOptions {
  /** Keys leading to the item array, [] for the body itself (default: result). */
  itemsPath?: string[];
  /** Page-size query parameter (default: per_page=100), null to send none. */
  pageSize?: { param: string; size: number } | null;
  /** Query parameter that takes the next token (default: cursor). */
  cursorParam?: string;
  /** Keys leading to the next token (default: result_info.cursor). */
  nextPath?: string[];
}

/** The value at a path of keys: null once a parent is null, else undefined when absent. */
function valueAt(data: unknown, path: string[]): unknown {
  let value = data;
  for (const key of path) {
    if (value === null) return null;
    if (typeof value !== "object") return undefined;
    value = (value as Record<string, unknown>)[key];
  }
  return value;
}

/**
 * The items of a list response. A list that is not where it is expected is an
 * error: reading it as empty would report existing resources as missing.
 */
function listItems(
  data: unknown,
  path: string[],
  endpoint: string,
): Record<string, unknown>[] {
  const result = valueAt(data, ["result"]);
  if (Array.isArray(result)) return result;
  const items = valueAt(data, path);
  if (Array.isArray(items)) return items;
  if (items === null || result === null) return [];
  throw new Error(
    `Cloudflare API returned no list in ${
      path.join(".") || "the response body"
    }: GET ${endpoint}`,
  );
}

/** Statuses that can mean a requested page is past the end of the list. */
const PAST_END = [400, 404, 416, 422];

export async function listAll(
  endpoint: string,
  style: ListStyle,
  queryParams?: Record<string, string>,
  auth?: AuthOverrides,
  options: ListOptions = {},
): Promise<Record<string, unknown>[]> {
  const {
    itemsPath = ["result"],
    pageSize = { param: "per_page", size: 100 },
    cursorParam = "cursor",
    nextPath = ["result_info", "cursor"],
  } = options;
  const results: Record<string, unknown>[] = [];
  const params = new URLSearchParams(queryParams);
  if (style !== "none" && pageSize) {
    params.set(pageSize.param, String(pageSize.size));
  }

  let previous: string | undefined;
  // Set when the last page was full and nothing said whether another follows.
  let guessing = false;
  for (let page = 1;; page++) {
    if (style === "page") params.set("page", String(page));
    if (style === "offset") params.set("offset", String(results.length));
    let resp: Response;
    try {
      resp = await request(
        "GET",
        `${endpoint}?${params.toString()}`,
        undefined,
        auth,
      );
    } catch (err) {
      if (
        guessing && err instanceof ApiError && PAST_END.includes(err.status)
      ) break;
      throw err;
    }
    if (guessing && resp.status === 404) {
      await resp.text();
      break;
    }
    guessing = false;
    const data = await resp.json() as Record<string, unknown>;
    assertSuccess(data);
    const items = listItems(data, itemsPath, endpoint);
    if (items.length === 0) break;
    // An endpoint that ignores the paging parameters repeats its first page.
    const current = JSON.stringify(items);
    if (current === previous) break;
    previous = current;
    for (const item of items) results.push(item);
    if (style === "none") break;

    if (style === "cursor") {
      const next = valueAt(data, nextPath);
      if (next === undefined || next === null || next === "") break;
      params.set(cursorParam, String(next));
      continue;
    }
    const totalPages = valueAt(data, ["result_info", "total_pages"]);
    const totalCount = valueAt(data, ["result_info", "total_count"]);
    if (style === "page" && typeof totalPages === "number" && totalPages > 0) {
      if (page >= totalPages) break;
    } else if (typeof totalCount === "number" && totalCount > 0) {
      if (results.length >= totalCount) break;
    } else if (pageSize && items.length < pageSize.size) {
      break;
    } else {
      guessing = true;
    }
  }

  return results;
}

/**
 * Match list items against lookup filters when the list does not return every
 * filter field under its argument name. `fields` maps an argument to the field
 * the list returns; the argument's own name is used for an item without it. An argument in `unlisted` is compared with the items that
 * do carry it and ignored for the others; an item matches only when at least
 * one argument was compared. `applied` holds the filters that could be compared.
 */
export function matchListed(
  items: Record<string, unknown>[],
  filters: [string, string][],
  fields: Record<string, string>,
  unlisted: string[],
): { applied: [string, string][]; matches: Record<string, unknown>[] } {
  if (items.length === 0) return { applied: filters, matches: [] };
  const valueOf = (item: Record<string, unknown>, key: string) =>
    (Object.hasOwn(fields, key) ? item[fields[key]] : undefined) ?? item[key];
  const applied = filters.filter(([key]) =>
    !unlisted.includes(key) ||
    items.some((item) => valueOf(item, key) !== undefined)
  );
  if (applied.length === 0) {
    throw new Error(
      `Cannot look up by ${
        filters.map(([key]) => key).join(", ")
      }: the Cloudflare list does not return it. Set another global argument to filter by, or use adopt with the ID`,
    );
  }
  const matches = items.filter((item) => {
    let compared = 0;
    for (const [key, val] of applied) {
      const value = valueOf(item, key);
      if (value === undefined && unlisted.includes(key)) continue;
      if (String(value) !== val) return false;
      compared++;
    }
    return compared > 0;
  });
  return { applied, matches };
}

export async function tryFindByField(
  endpoint: string,
  field: string,
  value: string,
  style: ListStyle,
  auth?: AuthOverrides,
): Promise<Record<string, unknown> | null> {
  const items = await listAll(endpoint, style, undefined, auth);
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
