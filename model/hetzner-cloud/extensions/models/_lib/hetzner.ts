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

// Auto-generated shared helper for Hetzner Cloud extension models.
// Do not edit manually. Re-generate with: deno task generate:hetzner

const API_BASE = "https://api.hetzner.cloud/v1";

// Tokens validated against GET /locations are cached here so each distinct
// token (env var or per-model `token` global arg) is validated exactly once.
const validatedTokens = new Set<string>();

/**
 * Resolves the Hetzner API token. An explicit token (e.g. from a model's
 * 'token' global argument, which may be wired with a vault.get(...) expression)
 * takes precedence over the HETZNER_API_TOKEN environment variable.
 */
async function getToken(explicitToken?: string): Promise<string> {
  const token = explicitToken ?? Deno.env.get("HETZNER_API_TOKEN");
  if (!token) {
    throw new Error(
      "No Hetzner API token found. Provide one via the model's 'token' global " +
        "argument (wired with a vault.get(...) expression) or set the " +
        "HETZNER_API_TOKEN environment variable.",
    );
  }

  if (validatedTokens.has(token)) return token;

  // Validate the token by hitting a lightweight endpoint
  const resp = await fetch(`${API_BASE}/locations`, {
    headers: { "Authorization": `Bearer ${token}` },
  });
  if (!resp.ok) {
    const text = await resp.text();
    throw new Error(
      `Hetzner API token is invalid (GET /locations returned ${resp.status}): ${text}`,
    );
  }
  // Drain the response body
  await resp.text();

  validatedTokens.add(token);
  return token;
}

async function request(
  method: string,
  path: string,
  body?: Record<string, unknown>,
  options?: {
    allowStatus?: number[];
    queryParams?: Record<string, string | string[]>;
    token?: string;
  },
): Promise<Response> {
  const token = await getToken(options?.token);
  let url = `${API_BASE}${path}`;
  if (options?.queryParams) {
    const u = new URL(url);
    for (const [key, value] of Object.entries(options.queryParams)) {
      if (Array.isArray(value)) {
        for (const v of value) u.searchParams.append(key, v);
      } else {
        u.searchParams.set(key, value);
      }
    }
    url = u.toString();
  }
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
    // Allow-listed statuses bubble up to the caller for bespoke handling
    // (e.g. remove() retries on 422 resource_in_use).
    if (options?.allowStatus?.includes(resp.status)) {
      return resp;
    }
    const text = await resp.text();
    throw new Error(
      `Hetzner API error: ${method} ${path} returned ${resp.status}: ${text}`,
    );
  }

  return resp;
}

function unwrap(data: Record<string, unknown>): Record<string, unknown> {
  const keys = Object.keys(data).filter((k) =>
    k !== "meta" && k !== "links" && k !== "actions" && k !== "action"
  );
  if (keys.length === 0) return data;
  const value = data[keys[0]];
  if (value && typeof value === "object" && !Array.isArray(value)) {
    return value as Record<string, unknown>;
  }
  return data;
}

/**
 * Unwraps a Hetzner list envelope (e.g. `{ servers: [...], meta: {...} }`) to the
 * inner array. Returns the first non-meta/links/action value that is an array.
 */
function unwrapList(data: Record<string, unknown>): Record<string, unknown>[] {
  const keys = Object.keys(data).filter((k) =>
    k !== "meta" && k !== "links" && k !== "actions" && k !== "action"
  );
  for (const key of keys) {
    const value = data[key];
    if (Array.isArray(value)) {
      return value as Record<string, unknown>[];
    }
  }
  return [];
}

export async function create(
  endpoint: string,
  body: Record<string, unknown>,
  token?: string,
): Promise<Record<string, unknown>> {
  const resp = await request("POST", endpoint, body, { token });
  const data = await resp.json();
  return unwrap(data);
}

export async function read(
  endpoint: string,
  id: number | string,
  token?: string,
): Promise<Record<string, unknown>> {
  const resp = await request("GET", `${endpoint}/${id}`, undefined, { token });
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
  token?: string,
): Promise<Record<string, unknown> | null> {
  const resp = await request("GET", `${endpoint}/${id}`, undefined, { token });
  if (resp.status === 404) {
    await resp.text();
    return null;
  }
  const data = await resp.json();
  return unwrap(data);
}

/**
 * Lists every resource at a collection endpoint, following Hetzner's
 * `meta.pagination.next_page` cursor until exhausted (per_page=50, the API max).
 * `queryParams` (e.g. `{ label_selector: "env=prod" }`) are sent on every page;
 * an array value is sent as a repeated parameter (`type=snapshot&type=backup`).
 *
 * A bounded page guard prevents an infinite loop on a malformed `next_page`; if
 * it trips, the partial result is returned and a warning is logged rather than
 * silently truncating.
 */
export async function listAll(
  endpoint: string,
  queryParams?: Record<string, string | string[]>,
  token?: string,
): Promise<Record<string, unknown>[]> {
  const perPage = 50;
  const maxPages = 1000;
  const items: Record<string, unknown>[] = [];
  let page = 1;

  for (let fetched = 0; fetched < maxPages; fetched++) {
    const params: Record<string, string | string[]> = {
      ...queryParams,
      page: String(page),
      per_page: String(perPage),
    };
    const resp = await request("GET", endpoint, undefined, {
      queryParams: params,
      token,
    });
    const data = await resp.json() as Record<string, unknown>;
    for (const item of unwrapList(data)) {
      items.push(item);
    }

    const meta = data.meta as
      | { pagination?: { next_page?: number | null } }
      | undefined;
    const nextPage = meta?.pagination?.next_page;
    if (nextPage === null || nextPage === undefined) {
      return items;
    }
    page = nextPage;
  }

  console.warn(
    `Hetzner listAll(${endpoint}): stopped after ${maxPages} pages ` +
      `(${items.length} items); more may exist. Narrow with a label_selector.`,
  );
  return items;
}

export async function update(
  endpoint: string,
  id: number | string,
  body: Record<string, unknown>,
  token?: string,
): Promise<Record<string, unknown>> {
  const resp = await request("PUT", `${endpoint}/${id}`, body, { token });
  if (resp.status === 404) {
    const text = await resp.text();
    throw new Error(
      `Resource not found: PUT ${endpoint}/${id} returned 404: ${text}`,
    );
  }
  const data = await resp.json();
  return unwrap(data);
}

function safeName(value: string): string {
  return value.replace(/[\/\\]/g, "_").replace(/\.\./g, "_").replace(/\0/g, "");
}

interface StoredRecord {
  name: string;
  specName: string;
  lifecycle?: string;
  attributes: Record<string, unknown>;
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

/**
 * Stores the final state of a deleted resource and marks every record of it as
 * deleted: its state, whatever name each is stored under, and the lookup result
 * and metrics that go with them. The definition's other records stay as they
 * are. When its records cannot be told apart, nothing is marked here, and swamp
 * marks all of the definition's.
 */
export async function storeDeleted(
  context: DeleteContext,
  /** The name to store it under when no record of it exists */
  instanceName: string,
  state: { id: number } & Record<string, unknown>,
): Promise<{ dataHandles: unknown[] }> {
  const unmarked = async () => ({
    dataHandles: [await context.writeResource("state", instanceName, state)],
  });
  let records: StoredRecord[];
  try {
    if (!context.queryData) return await unmarked();
    records = await context.queryData(
      `modelId == ${JSON.stringify(context.modelId)} && attributes != null`,
    ) as StoredRecord[];
  } catch (error) {
    // The resource is already gone, so a failed lookup must not fail the method.
    console.warn(`[DELETE] Could not read the stored records: ${error}`);
    return await unmarked();
  }

  // Swamp adds a workflow's vary suffix to every name written.
  const suffixOf = (spec: string): string => {
    const suffix = context.dataOutputOverrides
      ?.find((override) => override.specName === spec)
      ?.resolvedVarySuffix;
    return suffix ? `-${suffix}` : "";
  };
  const stateSuffix = suffixOf("state");
  const states = records.filter((record) => record.specName === "state");
  const names: string[] = [];
  for (const { name, attributes } of states) {
    if (attributes.id !== state.id) continue;
    if (stateSuffix) {
      const base = name.slice(0, -stateSuffix.length);
      // "web-prod-eu" also ends in "-eu", but belongs to another variation.
      const own = name === base + stateSuffix && [
        instanceName,
        attributes.name,
        state.id,
        `${attributes.name}-${state.id}`,
        `id-${state.id}`,
      ].some((value) => value != null && safeName(String(value)) === base);
      if (!own) return await unmarked();
      names.push(base);
    } else {
      names.push(name);
    }
  }
  if (names.length === 0) {
    // Never stored. The definition's name may hold another resource by now.
    const free = [instanceName, String(state.id), `id-${state.id}`].find((
      name,
    ) => !states.some((record) => record.name === name + stateSuffix));
    if (free === undefined) return await unmarked();
    names.push(free);
  }

  const gone = { lifecycle: "deleted" } as const;
  const dataHandles = [];
  for (const name of names) {
    dataHandles.push(await context.writeResource("state", name, state, gone));
    for (
      const [spec, base] of [
        ["lookupResult", `lookup-${name}`],
        ["metrics", `metrics-${name}`],
      ]
    ) {
      const record = records.find((record) =>
        record.specName === spec && record.name === base + suffixOf(spec) &&
        record.lifecycle !== "deleted" &&
        // A later lookup may have found another resource, or none.
        (spec !== "lookupResult" || record.attributes.id === String(state.id))
      );
      if (record) {
        dataHandles.push(
          await context.writeResource(spec, base, record.attributes, gone),
        );
      }
    }
  }
  return { dataHandles };
}

/**
 * Delete a Hetzner resource. Retries on 422 `resource_in_use` because Hetzner
 * processes detach propagation asynchronously — an immediate firewall DELETE
 * after a server DELETE can return 422 until the firewall-from-server detach
 * has propagated. Other 422 error codes (protected, invalid_input, etc.) are
 * surfaced unchanged, as is every non-422 non-404 status.
 *
 * Loop shape mirrors the polling helpers in `codegen/digitalocean/libGenerator.ts`
 * (pollAction, pollResourceReady) for provider-to-provider consistency.
 */
export async function remove(
  endpoint: string,
  id: number | string,
  token?: string,
): Promise<{ existed: boolean }> {
  const maxAttempts = 3;
  const pollDelay = 3000;
  let lastBody = "";

  for (let attempt = 0; attempt < maxAttempts; attempt++) {
    const resp = await request(
      "DELETE",
      `${endpoint}/${id}`,
      undefined,
      { allowStatus: [422], token },
    );
    if (resp.status !== 422) {
      return { existed: resp.status !== 404 };
    }

    lastBody = await resp.text();
    let errorCode: string | undefined;
    try {
      const parsed = JSON.parse(lastBody) as { error?: { code?: string } };
      errorCode = parsed?.error?.code;
    } catch {
      // Body isn't JSON — we can't confirm it's a transient resource_in_use,
      // so surface the 422 verbatim rather than retrying blindly.
      throw new Error(
        `Hetzner API error: DELETE ${endpoint}/${id} returned 422: ${lastBody}`,
      );
    }
    if (errorCode !== "resource_in_use") {
      throw new Error(
        `Hetzner API error: DELETE ${endpoint}/${id} returned 422: ${lastBody}`,
      );
    }

    if (attempt < maxAttempts - 1) {
      await new Promise((resolve) => setTimeout(resolve, pollDelay));
    }
  }

  throw new Error(
    `Hetzner API error: DELETE ${endpoint}/${id} timed out after ${maxAttempts} attempts (422 resource_in_use): ${lastBody}`,
  );
}

export async function postAction(
  endpoint: string,
  id: number | string,
  action: string,
  body: Record<string, unknown>,
  token?: string,
): Promise<Record<string, unknown>> {
  const resp = await request(
    "POST",
    `${endpoint}/${id}/actions/${action}`,
    body,
    { token },
  );
  if (resp.status === 404) {
    const text = await resp.text();
    throw new Error(
      `Resource not found: POST ${endpoint}/${id}/actions/${action} returned 404: ${text}`,
    );
  }
  const data = await resp.json();
  return unwrap(data);
}

/** Query for GET {endpoint}/{id}/metrics. */
export interface MetricsQuery {
  /** Metric types, sent as a repeated `type` query parameter */
  type: string[];
  /** Start of the period (RFC3339) */
  start: string;
  /** End of the period (RFC3339) */
  end: string;
  /** Resolution in seconds; Hetzner may coarsen it for long periods */
  step?: number;
}

/**
 * Reads metrics for a resource (GET {endpoint}/{id}/metrics) and returns the
 * `metrics` object: `start`, `end`, `step` and `time_series`. Throws on
 * 404, and on a reply without a `metrics` object or `time_series`, so a
 * malformed reply is never stored as if it held data.
 */
export async function getMetrics(
  endpoint: string,
  id: number | string,
  query: MetricsQuery,
  token?: string,
): Promise<Record<string, unknown>> {
  const path = `${endpoint}/${id}/metrics`;
  const queryParams: Record<string, string | string[]> = {
    type: query.type,
    start: query.start,
    end: query.end,
  };
  if (query.step !== undefined) queryParams.step = String(query.step);
  const resp = await request("GET", path, undefined, { queryParams, token });
  if (resp.status === 404) {
    const text = await resp.text();
    throw new Error(`Resource not found: GET ${path} returned 404: ${text}`);
  }
  const data = await resp.json() as Record<string, unknown>;
  const metrics = data?.metrics;
  if (!metrics || typeof metrics !== "object" || Array.isArray(metrics)) {
    throw new Error(
      `Hetzner API error: GET ${path} returned no metrics object: ${
        JSON.stringify(data).slice(0, 500)
      }`,
    );
  }
  const series = (metrics as Record<string, unknown>).time_series;
  if (!series || typeof series !== "object" || Array.isArray(series)) {
    throw new Error(
      `Hetzner API error: GET ${path} returned metrics without time_series: ${
        JSON.stringify(metrics).slice(0, 500)
      }`,
    );
  }
  return metrics as Record<string, unknown>;
}

/** Peak, time of the peak, mean and sample count of one metrics series. */
export interface SeriesSummary {
  max: number | null;
  /** ISO-8601 time of the first sample that reached max */
  maxAt: string | null;
  avg: number | null;
  /** Number of numeric samples the summary is based on */
  samples: number;
}

/**
 * Summarizes each series of a Hetzner `time_series` object. Values arrive as
 * strings and are converted with Number; non-numeric values, timestamps outside
 * the Date range and malformed samples are skipped. A series with no numeric
 * samples (or no `values` array) gets null max, maxAt and avg.
 */
export function summarizeTimeSeries(
  timeSeries: Record<string, unknown>,
): Record<string, SeriesSummary> {
  const out: Record<string, SeriesSummary> = {};
  for (const name of Object.keys(timeSeries).sort()) {
    const entry = timeSeries[name] as { values?: unknown } | null | undefined;
    const values = Array.isArray(entry?.values) ? entry.values : [];
    let max: number | null = null;
    let maxTs = 0;
    let sum = 0;
    let samples = 0;
    for (const sample of values) {
      if (!Array.isArray(sample) || sample.length < 2) continue;
      const ts = Number(sample[0]);
      const raw = sample[1];
      // Only strings (as Hetzner sends) and numbers count: Number([]) is 0.
      if (typeof raw !== "string" && typeof raw !== "number") continue;
      if (typeof raw === "string" && raw.trim() === "") continue;
      const value = Number(raw);
      // A timestamp outside the Date range would make maxAt throw.
      if (!Number.isFinite(ts) || Math.abs(ts * 1000) > 8.64e15) continue;
      if (!Number.isFinite(value)) continue;
      sum += value;
      samples++;
      if (max === null || value > max) {
        max = value;
        maxTs = ts;
      }
    }
    out[name] = {
      max,
      maxAt: max === null ? null : new Date(maxTs * 1000).toISOString(),
      avg: samples === 0 ? null : sum / samples,
      samples,
    };
  }
  return out;
}

/**
 * Sleeps for the poll interval, capped at the time left before the deadline.
 */
async function sleepUntil(
  deadline: number,
  pollIntervalMs: number,
): Promise<void> {
  const delay = Math.min(pollIntervalMs, Math.max(0, deadline - Date.now()));
  if (delay > 0) await new Promise((resolve) => setTimeout(resolve, delay));
}

// Statuses a poll treats as "not yet": rate limiting and transient server
// errors. The action may still complete on Hetzner's side, so polling keeps
// going until the deadline instead of failing on the first one.
const TRANSIENT_STATUSES = [429, 500, 502, 503, 504];

/**
 * GETs `path` for a poll loop, retrying transient statuses until the deadline
 * (epoch milliseconds). Returns an OK or 404 response.
 */
async function pollGet(
  path: string,
  deadline: number,
  token: string | undefined,
  pollIntervalMs: number,
): Promise<Response> {
  for (;;) {
    const resp = await request("GET", path, undefined, {
      allowStatus: TRANSIENT_STATUSES,
      token,
    });
    if (!TRANSIENT_STATUSES.includes(resp.status)) return resp;
    const text = await resp.text();
    if (Date.now() >= deadline) {
      throw new Error(
        `Hetzner API error: GET ${path} still returned ${resp.status} at the deadline: ${text}`,
      );
    }
    await sleepUntil(deadline, pollIntervalMs);
  }
}

/**
 * Polls GET /actions/{id} until the action succeeds, errors, or the deadline
 * (epoch milliseconds) passes. Throws on an `error` status, a 404, a reply
 * without an action, or timeout. Rate limiting and 5xx are retried.
 */
export async function waitForAction(
  actionId: number,
  deadline: number,
  token?: string,
  pollIntervalMs = 2000,
): Promise<Record<string, unknown>> {
  let action: Record<string, unknown> = {};
  for (;;) {
    const path = `/actions/${actionId}`;
    const resp = await pollGet(path, deadline, token, pollIntervalMs);
    if (resp.status === 404) {
      const text = await resp.text();
      throw new Error(
        `Action not found: GET ${path} returned 404: ${text}`,
      );
    }
    const data = await resp.json() as { action?: Record<string, unknown> };
    if (!data.action) {
      throw new Error(
        `GET ${path} returned no action: ${JSON.stringify(data)}`,
      );
    }
    action = data.action;
    if (action.status === "success") return action;
    if (action.status === "error") {
      const err = action.error as
        | { code?: string; message?: string }
        | undefined;
      throw new Error(
        `Action ${actionId} (${action.command}) failed: ${
          err?.code ?? "unknown"
        }: ${err?.message ?? "no message"}`,
      );
    }
    if (Date.now() >= deadline) break;
    await sleepUntil(deadline, pollIntervalMs);
  }
  throw new Error(
    `Action ${actionId} (${action.command}) timed out with status ${action.status}`,
  );
}

/**
 * Re-reads a resource until its `status` equals `target` or the deadline
 * (epoch milliseconds) passes. Returns the resource; throws on timeout with
 * the last status seen, or on 404. Rate limiting and 5xx are retried.
 */
export async function waitForStatus(
  endpoint: string,
  id: number | string,
  target: string,
  deadline: number,
  token?: string,
  pollIntervalMs = 2000,
): Promise<Record<string, unknown>> {
  let resource: Record<string, unknown> = {};
  for (;;) {
    const resp = await pollGet(
      `${endpoint}/${id}`,
      deadline,
      token,
      pollIntervalMs,
    );
    if (resp.status === 404) {
      const text = await resp.text();
      throw new Error(
        `Resource not found: GET ${endpoint}/${id} returned 404: ${text}`,
      );
    }
    resource = unwrap(await resp.json());
    if (resource.status === target) return resource;
    if (Date.now() >= deadline) break;
    await sleepUntil(deadline, pollIntervalMs);
  }
  throw new Error(
    `Timed out waiting for ${endpoint}/${id} to reach status ${target}; last status: ${resource.status}`,
  );
}
