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

// Auto-generated shared helper for DigitalOcean extension models.
// Do not edit manually. Re-generate with: deno task generate:digitalocean

const API_BASE = "https://api.digitalocean.com";

// Tokens validated against GET /v2/account are cached here so each distinct
// token (env var or per-model `token` global arg) is validated exactly once.
const validatedTokens = new Set<string>();

/**
 * Resolves the DigitalOcean API token. An explicit token (e.g. from a model's
 * 'token' global argument, which may be wired with a vault.get(...) expression)
 * takes precedence over the DO_API_TOKEN environment variable.
 */
async function getToken(explicitToken?: string): Promise<string> {
  const token = explicitToken ?? Deno.env.get("DO_API_TOKEN");
  if (!token) {
    throw new Error(
      "No DigitalOcean API token found. Provide one via the model's 'token' " +
        "global argument (wired with a vault.get(...) expression) or set the " +
        "DO_API_TOKEN environment variable.",
    );
  }

  if (validatedTokens.has(token)) return token;

  // Validate the token by hitting /v2/account
  const resp = await fetch(`${API_BASE}/v2/account`, {
    headers: { "Authorization": `Bearer ${token}` },
  });
  if (!resp.ok) {
    const text = await resp.text();
    throw new Error(
      `DigitalOcean API token is invalid (GET /v2/account returned ${resp.status}): ${text}`,
    );
  }
  // Drain the response body
  await resp.text();

  validatedTokens.add(token);
  return token;
}

function buildUrl(
  path: string,
  queryParams?: Record<string, string>,
): string {
  const url = new URL(`${API_BASE}${path}`);
  if (queryParams) {
    for (const [key, value] of Object.entries(queryParams)) {
      url.searchParams.set(key, value);
    }
  }
  return url.toString();
}

async function request(
  method: string,
  path: string,
  body?: Record<string, unknown>,
  queryParams?: Record<string, string>,
  explicitToken?: string,
): Promise<Response> {
  const token = await getToken(explicitToken);
  const url = buildUrl(path, queryParams);
  const headers: Record<string, string> = {
    "Authorization": `Bearer ${token}`,
    "Content-Type": "application/json",
  };

  const resp = await fetch(url, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });

  if (!resp.ok) {
    // 404 is handled by callers — not an exception
    if (resp.status === 404) {
      return resp;
    }
    const text = await resp.text();
    throw new Error(
      `DigitalOcean API error: ${method} ${path} returned ${resp.status}: ${text}`,
    );
  }

  return resp;
}

function unwrap(data: Record<string, unknown>): Record<string, unknown> {
  const keys = Object.keys(data).filter((k) => k !== "meta" && k !== "links");
  if (keys.length === 0) return data;
  const value = data[keys[0]];
  if (value && typeof value === "object" && !Array.isArray(value)) {
    return value as Record<string, unknown>;
  }
  // Handle array responses (e.g. multi-create): unwrap the first element
  if (
    Array.isArray(value) && value.length > 0 && typeof value[0] === "object"
  ) {
    return value[0] as Record<string, unknown>;
  }
  return data;
}

export async function create(
  endpoint: string,
  body: Record<string, unknown>,
  queryParams?: Record<string, string>,
  token?: string,
): Promise<Record<string, unknown>> {
  const resp = await request("POST", endpoint, body, queryParams, token);
  const text = await resp.text();
  if (!text) return {};
  const data = JSON.parse(text);
  return unwrap(data);
}

/**
 * Create a resource whose response wraps it next to other keys, e.g.
 * `{ session, mcpUrl, tools }`. Returns the object under `key` with the
 * `siblings` copied onto it, without overwriting the resource's own fields.
 */
export async function createEnveloped(
  endpoint: string,
  body: Record<string, unknown>,
  key: string,
  siblings: string[],
  token?: string,
): Promise<Record<string, unknown>> {
  const resp = await request("POST", endpoint, body, undefined, token);
  const text = await resp.text();
  if (!text) return {};
  const data = JSON.parse(text) as Record<string, unknown>;
  const inner = data[key];
  if (!inner || typeof inner !== "object" || Array.isArray(inner)) {
    return unwrap(data);
  }
  const result = { ...(inner as Record<string, unknown>) };
  for (const s of siblings) {
    if (data[s] !== undefined && result[s] === undefined) result[s] = data[s];
  }
  return result;
}

export async function read(
  endpoint: string,
  id: number | string,
  queryParams?: Record<string, string>,
  token?: string,
): Promise<Record<string, unknown>> {
  const resp = await request(
    "GET",
    `${endpoint}/${id}`,
    undefined,
    queryParams,
    token,
  );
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
  id: number | string,
  queryParams?: Record<string, string>,
  token?: string,
): Promise<Record<string, unknown> | null> {
  const resp = await request(
    "GET",
    `${endpoint}/${id}`,
    undefined,
    queryParams,
    token,
  );
  if (resp.status === 404) {
    await resp.text();
    return null;
  }
  const data = await resp.json();
  return unwrap(data);
}

export async function update(
  endpoint: string,
  id: number | string,
  body: Record<string, unknown>,
  method: "PATCH" | "PUT" = "PUT",
  queryParams?: Record<string, string>,
  token?: string,
): Promise<Record<string, unknown>> {
  const resp = await request(
    method,
    `${endpoint}/${id}`,
    body,
    queryParams,
    token,
  );
  if (resp.status === 404) {
    const text = await resp.text();
    throw new Error(
      `Resource not found: ${method} ${endpoint}/${id} returned 404: ${text}`,
    );
  }
  const text = await resp.text();
  if (!text) return {};
  const data = JSON.parse(text);
  return unwrap(data);
}

export async function remove(
  endpoint: string,
  id: number | string,
  queryParams?: Record<string, string>,
  token?: string,
): Promise<{ existed: boolean }> {
  const resp = await request(
    "DELETE",
    `${endpoint}/${id}`,
    undefined,
    queryParams,
    token,
  );
  return { existed: resp.status !== 404 };
}

export async function subResourceUpdate(
  endpoint: string,
  id: number | string,
  subPath: string,
  body: Record<string, unknown>,
  method: "PATCH" | "PUT" = "PUT",
  token?: string,
): Promise<void> {
  const resp = await request(
    method,
    `${endpoint}/${id}/${subPath}`,
    body,
    undefined,
    token,
  );
  // Most sub-resource endpoints return 202/204 with no body — drain the response
  await resp.text();
}

export async function discover(
  endpoint: string,
  token?: string,
): Promise<Record<string, unknown>> {
  const resp = await request("GET", endpoint, undefined, undefined, token);
  const data = await resp.json();
  return unwrap(data);
}

/**
 * List resources and find one matching a field value.
 * Paginates through all results. Returns null if not found.
 */
export async function tryFindByField(
  endpoint: string,
  field: string,
  value: string,
  token?: string,
): Promise<Record<string, unknown> | null> {
  let page = 1;
  const perPage = 200;

  while (true) {
    const resp = await request("GET", endpoint, undefined, {
      page: String(page),
      per_page: String(perPage),
    }, token);
    const data = await resp.json() as Record<string, unknown>;

    // Find the array in the response (skip meta/links)
    for (const [key, val] of Object.entries(data)) {
      if (key === "meta" || key === "links") continue;
      if (Array.isArray(val)) {
        const match = val.find(
          (item: Record<string, unknown>) =>
            item && String(item[field]) === value,
        );
        if (match) return match;
      }
    }

    // Check for more pages
    const meta = data.meta as { total?: number } | undefined;
    if (!meta?.total || page * perPage >= meta.total) break;
    page++;
  }

  return null;
}

/**
 * Polls a DigitalOcean action until it reaches a terminal state.
 * Actions are polled via GET /v2/actions/{actionId}.
 */
export async function pollAction(
  actionId: number | string,
  token?: string,
): Promise<Record<string, unknown>> {
  const maxAttempts = 60;
  const pollDelay = 5000; // 5 seconds

  for (let attempt = 0; attempt < maxAttempts; attempt++) {
    const resp = await request(
      "GET",
      `/v2/actions/${actionId}`,
      undefined,
      undefined,
      token,
    );
    if (resp.status === 404) {
      const text = await resp.text();
      throw new Error(
        `Action not found: GET /v2/actions/${actionId} returned 404: ${text}`,
      );
    }
    const data = await resp.json();
    const action = unwrap(data);

    if (action.status === "completed") {
      return action;
    }
    if (action.status === "errored") {
      throw new Error(`Action ${actionId} failed with status: errored`);
    }

    await new Promise((resolve) => setTimeout(resolve, pollDelay));
  }

  throw new Error(
    `Action ${actionId} timed out after ${maxAttempts} attempts`,
  );
}

/**
 * Posts an action to a resource, optionally polls for completion,
 * and re-reads the parent resource for updated state.
 */
export async function createAndPollAction(
  endpoint: string,
  resourceId: number | string,
  body: Record<string, unknown>,
  waitForCompletion = true,
  token?: string,
): Promise<{
  action: Record<string, unknown>;
  resource?: Record<string, unknown>;
}> {
  const resp = await request(
    "POST",
    `${endpoint}/${resourceId}/actions`,
    body,
    undefined,
    token,
  );
  const text = await resp.text();
  if (!text) return { action: {} };
  const data = JSON.parse(text);
  const action = unwrap(data);

  if (!waitForCompletion || action.status === "completed") {
    return { action };
  }
  if (action.status === "errored") {
    throw new Error("Action failed immediately with status: errored");
  }

  // Poll the action until completion
  const actionId = action.id;
  if (!actionId) {
    // No action ID to poll — return what we have
    return { action };
  }

  const completedAction = await pollAction(actionId as number | string, token);

  // Re-read the parent resource to get updated state
  const resource = await tryRead(endpoint, resourceId, undefined, token);

  return {
    action: completedAction,
    resource: resource ?? undefined,
  };
}

/**
 * Readiness polling configuration.
 * statusField supports dot-notation for nested fields (e.g. "status.state").
 */
interface ReadinessConfig {
  statusField: string;
  readyValues: string[];
  failedValues?: string[];
}

/**
 * Polls a resource until its status field reaches a ready or failed value.
 * Used after create/update to wait for provisioning to complete.
 */
export async function pollResourceReady(
  endpoint: string,
  resourceId: number | string,
  config: ReadinessConfig,
  token?: string,
): Promise<Record<string, unknown>> {
  const maxAttempts = 60;
  const pollDelay = 10000; // 10 seconds

  const fieldParts = config.statusField.split(".");

  for (let attempt = 0; attempt < maxAttempts; attempt++) {
    const resource = await read(endpoint, resourceId, undefined, token);

    // Traverse dot-path to get the status value
    let currentStatus: unknown = resource;
    for (const part of fieldParts) {
      if (currentStatus && typeof currentStatus === "object") {
        currentStatus = (currentStatus as Record<string, unknown>)[part];
      } else {
        currentStatus = undefined;
        break;
      }
    }

    if (typeof currentStatus === "string") {
      if (config.readyValues.includes(currentStatus)) {
        return resource;
      }
      if (config.failedValues?.includes(currentStatus)) {
        throw new Error(
          `Resource entered failed state: ${config.statusField}=${currentStatus}`,
        );
      }
    }

    await new Promise((resolve) => setTimeout(resolve, pollDelay));
  }

  throw new Error(
    `Resource readiness timed out after ${maxAttempts} attempts polling ${config.statusField}`,
  );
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
