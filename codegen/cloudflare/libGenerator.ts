// Generates _lib/cloudflare.ts — shared HTTP client and CRUD helpers for Cloudflare models

import { generateStoreDeletedSource } from "../shared/storeDeleted.ts";
import { generateCopyrightHeader } from "../shared/licenseGenerator.ts";

/**
 * Generates the shared helper file that all Cloudflare extension models import.
 * Contains auth, HTTP client, response envelope unwrapping, rate-limit retry,
 * pagination helpers, and CRUD operations.
 */
export function generateCloudflareLibFile(): string {
  return `${generateCopyrightHeader()}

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
    return Array.isArray(data.errors) && data.errors.some((e) => e?.code === code);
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
    const cacheKey = \`token:\${apiToken}\`;
    if (validatedCredentials.has(cacheKey)) return auth;
    const headers = { "Authorization": \`Bearer \${apiToken}\` };
    const accountId = path?.match(/^\\/accounts\\/([^/?]+)/)?.[1];
    if (!accountTokenCandidates.has(cacheKey)) {
      const resp = await fetch(\`\${API_BASE}/user/tokens/verify\`, { headers });
      const text = await resp.text();
      if (resp.ok) {
        validatedCredentials.add(cacheKey);
        return auth;
      }
      if (resp.status !== 401 || !hasErrorCode(text, 1000)) {
        throw new Error(
          \`Cloudflare API token is invalid (GET /user/tokens/verify returned \${resp.status}): \${text}\`,
        );
      }
      accountTokenCandidates.add(cacheKey);
    }
    if (!accountId) return auth;
    const accountVerify = \`/accounts/\${accountId}/tokens/verify\`;
    const accountResp = await fetch(\`\${API_BASE}\${accountVerify}\`, { headers });
    const accountText = await accountResp.text();
    if (!accountResp.ok) {
      throw new Error(
        \`Cloudflare API token is invalid (GET /user/tokens/verify returned 401, GET \${accountVerify} returned \${accountResp.status}): \${accountText}\`,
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
    const cacheKey = \`key:\${email}:\${apiKey}\`;
    if (validatedCredentials.has(cacheKey)) return auth;
    const resp = await fetch(\`\${API_BASE}/user\`, {
      headers: { "X-Auth-Key": apiKey, "X-Auth-Email": email },
    });
    if (!resp.ok) {
      const text = await resp.text();
      throw new Error(
        \`Cloudflare API key/email is invalid (GET /user returned \${resp.status}): \${text}\`,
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
    return { "Authorization": \`Bearer \${auth.token}\` };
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
  const url = \`\${API_BASE}\${path}\`;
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
        \`Cloudflare API rate limited after \${maxRetries} retries: \${method} \${path}\`,
      );
    }

    if (!resp.ok && resp.status !== 404) {
      const text = await resp.text();
      throw new ApiError(
        \`Cloudflare API error: \${method} \${path} returned \${resp.status}: \${text}\`,
        resp.status,
      );
    }

    return resp;
  }

  throw new Error(\`Unreachable: \${method} \${path}\`);
}

function assertSuccess(data: Record<string, unknown>): void {
  if (data.success === false) {
    const errors = data.errors as Array<{ code: number; message: string }> | undefined;
    const msg = errors?.map((e) => \`\${e.code}: \${e.message}\`).join("; ") ??
      "Unknown error";
    throw new Error(\`Cloudflare API error: \${msg}\`);
  }
}

function unwrap(data: Record<string, unknown>): Record<string, unknown> {
  assertSuccess(data);
  if ("result" in data && data.result !== null && typeof data.result === "object" && !Array.isArray(data.result)) {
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
  const resp = await request("GET", \`\${endpoint}/\${id}\`, undefined, auth);
  if (resp.status === 404) {
    const text = await resp.text();
    throw new Error(
      \`Resource not found: GET \${endpoint}/\${id} returned 404: \${text}\`,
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
  const resp = await request("GET", \`\${endpoint}/\${id}\`, undefined, auth);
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
  const resp = await request(method, \`\${endpoint}/\${id}\`, body, auth);
  if (resp.status === 404) {
    const text = await resp.text();
    throw new Error(
      \`Resource not found: \${method} \${endpoint}/\${id} returned 404: \${text}\`,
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
  const resp = await request("DELETE", \`\${endpoint}/\${id}\`, undefined, auth);
  if (resp.status === 404) {
    await resp.text();
    return { existed: false };
  }
  // Some DELETE responses have a body, some don't — separate JSON
  // parse errors (fine) from API errors (must surface).
  let data: Record<string, unknown> | undefined;
  try { data = await resp.json(); } catch { /* non-JSON body is fine */ }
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
    \`Cloudflare API returned no list in \${path.join(".") || "the response body"}: GET \${endpoint}\`,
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
        \`\${endpoint}?\${params.toString()}\`,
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
 * filter field under its argument name. \`fields\` maps an argument to the field
 * the list returns; the argument's own name is used for an item without it. An argument in \`unlisted\` is compared with the items that
 * do carry it and ignored for the others; an item matches only when at least
 * one argument was compared. \`applied\` holds the filters that could be compared.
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
      \`Cannot look up by \${
        filters.map(([key]) => key).join(", ")
      }: the Cloudflare list does not return it. Set another global argument to filter by, or use adopt with the ID\`,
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
${generateStoreDeletedSource()}`;
}
