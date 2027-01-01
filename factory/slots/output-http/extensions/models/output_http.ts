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

import { z } from "npm:zod@4.6.7";
import { attributionFrom } from "./_lib/factory/by.ts";
import type { CelContext, LedgerContext } from "./_lib/factory/context.ts";
import { FactoryError } from "./_lib/factory/errors.ts";
import { kept } from "./_lib/factory/ledger.ts";
import {
  effectiveSettings,
  openSettings,
  parseSettings,
  PinnedSettingsSchema,
  repinSettings,
  reportsKept,
  requireSavableSettings,
  SETTINGS_NAME,
  settingsCheck,
} from "./_lib/factory/settings.ts";
import {
  type Expression,
  Expressions,
} from "./_lib/factory_slot/expressions.ts";
import {
  type Answer,
  DeliverArguments,
  type Desired,
  LONGEST_REQUEST_SECONDS,
  outputResources,
  runDeliver,
  runReconcile,
  type Seen,
  type Target,
} from "./_lib/factory_slot/output.ts";

const MOST_REPLY_BYTES = 1_000_000;
const MOST_BODY_CHARACTERS = 1_000_000;
const SECRETS = "secrets-main";

const Cel = z.string().min(1);

const RequestSchema = z.object({
  method: z.enum(["GET", "POST", "PUT", "PATCH"]),
  url: Cel.describe("CEL over content, id, marker and secrets"),
  headers: z.record(z.string().regex(/^[A-Za-z0-9-]+$/), Cel).default({})
    .describe("The same, by header"),
  body: Cel.optional().describe(
    "CEL over content, id and marker: data, which is sent as JSON",
  ),
}).strict();
type Request = z.infer<typeof RequestSchema>;

const PublicSchema = z.object({
  hosts: z.array(
    z.string().regex(
      /^[a-z0-9.-]+(:\d+)?$/,
      "a host in lowercase, with its port if it has one",
    ),
  ).min(1).describe("The only hosts it sends to"),
  create: RequestSchema,
  update: RequestSchema,
  find: RequestSchema.extend({
    found: Cel.describe(
      "CEL over status, headers, body and marker: the id of the object that has the marker, or null",
    ),
  }).strict().optional().describe(
    "How to look for an object by its marker, where the target can",
  ),
  read: RequestSchema.omit({ body: true }).extend({
    method: z.literal("GET"),
    same: Cel.describe(
      "CEL over status, headers, body, content, id and marker: whether the object shows the content. True or false; anything else is unknown",
    ),
  }).strict().optional().describe(
    "How to look at the object by its id, for reconcile. Changes nothing",
  ),
  reconcile: z.object({
    restore: z.boolean().default(false).describe(
      "Put the content back, once, when somebody changed the object. Otherwise that is only reported",
    ),
  }).strict().optional(),
  id: Cel.describe("CEL over status, headers and body: the new object's id"),
  gone: Cel.describe(
    "CEL over the same: whether a refused update means that the object is gone",
  ),
  replyStatus: Cel.optional().describe(
    "CEL over the same: the status that a reply of 2xx really means, for a target that says 200 when it refuses",
  ),
  retryAfter: Cel.optional().describe(
    "CEL over the same: the seconds a 429 says to wait, when it has no Retry-After header",
  ),
  reason: Cel.optional().describe(
    "CEL over the same: the target's own word for what went wrong. Saved",
  ),
  whenUnsure: z.enum(["resend", "person"]).optional().describe(
    "Without find: what to do when an attempt was cut off and may have made an object",
  ),
  text: z.object({
    escape: z.string().regex(/^[!-/:-@[-`{-~]*$/, "ASCII punctuation"),
    longest: z.number().int().min(10).max(100_000),
  }).strict().describe(
    "Characters that get a backslash in every text of the content, and the longest such a text can be",
  ),
  allowHttp: z.boolean().default(false).describe(
    "Allow http, and only to this machine",
  ),
  timeoutSeconds: z.number().positive().max(LONGEST_REQUEST_SECONDS).default(
    LONGEST_REQUEST_SECONDS,
  ).describe("For each request"),
}).strict().meta({
  secrets: "Put it in secrets, and use secrets.name in a url or a header",
});
type Public = z.infer<typeof PublicSchema>;

/** Apart from the others: only digests of these are ever saved. */
const SecretsSchema = z.record(
  z.string().regex(/^[A-Za-z][A-Za-z0-9_]*$/),
  z.string().min(1),
).meta({ sensitive: true });
const SettingsSchema = PublicSchema.extend({
  secrets: SecretsSchema.default({}).meta({ sensitive: true }).describe(
    "Vault references that urls and headers can use, by name",
  ),
}).strict();

const SENDING = ["content", "id", "marker"];
const REPLY = ["status", "headers", "body"];

function compile(context: CelContext, settings: Public): Expressions {
  const { create, update, find, read } = settings;
  const { id, gone, replyStatus, retryAfter, reason } = settings;
  if (settings.reconcile?.restore && !read) {
    throw new FactoryError(
      "settings_invalid",
      "Settings are refused: reconcile.restore needs read, to see what was changed",
    );
  }
  if (!find && !settings.whenUnsure) {
    throw new FactoryError(
      "settings_invalid",
      "Settings are refused: without find, whenUnsure must say what to do when an attempt was cut off: resend, which can make a second object, or person",
    );
  }
  const all: Record<string, Expression> = {};
  for (
    const [name, request] of Object.entries({ create, update, find, read })
  ) {
    if (!request) continue;
    const known = SENDING.filter((variable) =>
      variable !== "id" || ["update", "read"].includes(name)
    );
    all[`${name}.url`] = {
      cel: request.url,
      variables: [...known, "secrets"],
    };
    for (const [header, cel] of Object.entries(request.headers)) {
      all[`${name}.headers.${header}`] = {
        cel,
        variables: [...known, "secrets"],
      };
    }
    if ("body" in request && request.body !== undefined) {
      all[`${name}.body`] = { cel: request.body, variables: known };
    }
  }
  if (find) {
    all["find.found"] = { cel: find.found, variables: [...REPLY, "marker"] };
  }
  if (read) {
    all["read.same"] = { cel: read.same, variables: [...REPLY, ...SENDING] };
  }
  const overReply = { id, gone, replyStatus, retryAfter, reason };
  for (const [name, cel] of Object.entries(overReply)) {
    if (cel !== undefined) all[name] = { cel, variables: REPLY };
  }
  return Expressions.compile(context, all);
}

/** Text direction marks and control characters, which can disguise a text. */
const DISGUISE =
  // deno-lint-ignore no-control-regex
  /[\u0000-\u0008\u000b-\u001f\u007f-\u009f\u200e\u200f\u202a-\u202e\u2066-\u2069]/g;

/** One text, never longer than allowed and never cut inside an escape. */
function escaped(text: string, { escape, longest }: Public["text"]): string {
  let out = "";
  let length = 0;
  for (const character of text.replace(DISGUISE, "")) {
    // A backslash in the text would undo the one put after it.
    const isEscaped = escape.includes(character) ||
      (escape !== "" && character === "\\");
    const piece = isEscaped ? `\\${character}` : character;
    // One is kept for the mark that says it was cut.
    if (length + piece.length > longest - 1) return `${out}…`;
    out += piece;
    length += piece.length;
  }
  return out;
}

/**
 * The content with every text in it made harmless. Its own names are the
 * settings', but those further in can come from outside, and an expression can
 * read them too.
 */
function harmless(value: unknown, text: Public["text"]): unknown {
  if (typeof value === "string") return escaped(value, text);
  if (Array.isArray(value)) return value.map((inner) => harmless(inner, text));
  if (value === null || typeof value !== "object") return value;
  return Object.fromEntries(
    Object.entries(value).map(([key, inner]) => [
      key.replace(/[^A-Za-z0-9_]/g, "_").slice(0, 100),
      harmless(inner, text),
    ]),
  );
}

/** The same shape with each text encoded, for a part of a URL. */
function encoded(value: unknown): unknown {
  if (typeof value === "string") {
    return encodeURIComponent(value.toWellFormed());
  }
  if (Array.isArray(value)) return value.map(encoded);
  if (value === null || typeof value !== "object") return value;
  return Object.fromEntries(
    Object.entries(value).map(([key, inner]) => [key, encoded(inner)]),
  );
}

/** Statuses a gateway gives when it cannot tell what the target did. */
const FROM_A_GATEWAY = [502, 504, 520, 524];

/** Refuses entries of `hosts` that no URL could ever lead to. */
function requirePossible(hosts: readonly string[]): void {
  for (const entry of hosts) {
    // Naming a protocol's usual port is fine; a URL leaves it out.
    const host = entry.replace(/:(443|80)$/, "");
    const url = `https://${host}`;
    const written = URL.canParse(url) && !/^\.|\.\./.test(host)
      ? new URL(url).host
      : undefined;
    if (written === host) continue;
    throw new FactoryError(
      "settings_invalid",
      `Settings are refused: "${entry}" in hosts can never match, since ${
        written ? `a URL has it as "${written}"` : "no URL can have it"
      }`,
    );
  }
}

/** Why a URL may not be asked, for its host; undefined when it may. */
function hostRefusal(
  name: string,
  url: URL,
  { hosts }: Public,
  secrets: Readonly<Record<string, string>>,
): string | undefined {
  // A URL leaves its protocol's usual port out, so leave it out here too.
  // Settings from before `open` looked at them can have an impossible one.
  const allowed = hosts.map((host) => `${url.protocol}//${host}`)
    .filter((text) => URL.canParse(text)).map((text) => new URL(text).host);
  if (allowed.includes(url.host)) return undefined;
  const isSecret = Object.values(secrets).some((secret) =>
    url.host.includes(secret.toLowerCase())
  );
  return `${name}.url leads to ${
    isSecret ? "a host" : `"${url.host}"`
  }, which is not in hosts`;
}

/**
 * Refuses settings whose URLs lead elsewhere than `hosts`, where that shows
 * before there is any content. The first delivery finds the others.
 */
function requireOwnHosts(
  context: CelContext,
  settings: Public,
  secrets: Readonly<Record<string, string>>,
): void {
  requirePossible(settings.hosts);
  const expressions = compile(context, settings);
  for (const name of ["create", "update", "find", "read"] as const) {
    if (!settings[name]) continue;
    let url: URL;
    try {
      const some = {
        marker: "0",
        ...(["update", "read"].includes(name) ? { id: "0" } : {}),
      };
      url = new URL(
        String(expressions.value(`${name}.url`, { ...some, secrets })),
      );
    } catch {
      continue;
    }
    // A delivery says what is wrong with any other kind of URL.
    if (!["https:", "http:"].includes(url.protocol)) continue;
    const refusal = hostRefusal(name, url, settings, secrets);
    if (refusal) {
      throw new FactoryError(
        "settings_invalid",
        `Settings are refused: ${refusal}`,
      );
    }
  }
}

const isLocal = (hostname: string) =>
  ["localhost", "127.0.0.1", "[::1]"].includes(hostname);

interface Reply {
  status: number;
  headers: Record<string, string>;
  body: unknown;
}

/** Reads a reply up to a limit, as JSON if it is that. */
async function replyFrom(response: Response): Promise<Reply> {
  const chunks: Uint8Array[] = [];
  let size = 0;
  for await (const chunk of response.body ?? []) {
    size += chunk.length;
    if (size > MOST_REPLY_BYTES) throw new Error("the reply is too large");
    chunks.push(chunk);
  }
  const text = await new Blob(chunks as BlobPart[]).text();
  let body: unknown = text;
  try {
    body = JSON.parse(text);
  } catch {
    // It stays text.
  }
  return {
    status: response.status,
    headers: Object.fromEntries(response.headers),
    body,
  };
}

const isDone = (status: number) => status >= 200 && status < 300;

type Name = "create" | "update" | "find" | "read";

/** Makes the requests the settings describe. */
class HttpTarget implements Target {
  readonly requestSeconds: number;
  readonly whenUnsure?: "resend" | "person";
  readonly find?: (desired: Desired) => Promise<Answer>;
  readonly read?: (desired: Desired, id: string) => Promise<Seen>;

  constructor(
    private readonly settings: Public,
    private readonly expressions: Expressions,
    private readonly secrets: Readonly<Record<string, string>>,
    private readonly signal?: AbortSignal,
  ) {
    this.requestSeconds = settings.timeoutSeconds;
    this.whenUnsure = settings.whenUnsure;
    if (settings.find) this.find = (desired) => this.#find(desired);
    if (settings.read) this.read = (desired, id) => this.#read(desired, id);
  }

  create(desired: Desired): Promise<Answer> {
    return this.#send("create", desired, undefined, (reply) => {
      const id = this.#id("id", reply);
      return id === undefined ? { is: "done" } : { is: "done", id };
    });
  }

  update(desired: Desired, id: string): Promise<Answer> {
    return this.#send("update", desired, id, () => ({ is: "done" }));
  }

  #find(desired: Desired): Promise<Answer> {
    return this.#send("find", desired, undefined, (reply) => {
      const variables = { ...reply, marker: desired.marker };
      let found;
      try {
        found = this.expressions.value("find.found", variables);
      } catch {
        return { is: "refused", reason: "the reply to find cannot be read" };
      }
      if (found === null) return { is: "none" };
      const id = this.#id("find.found", variables);
      return id === undefined
        ? { is: "refused", reason: "find.found gives neither an id nor null" }
        : { is: "done", id };
    });
  }

  async #read(desired: Desired, id: string): Promise<Seen> {
    let same: unknown;
    const answer = await this.#send("read", desired, id, (reply) => {
      same = this.#try("read.same", {
        ...reply,
        content: harmless(desired.content, this.settings.text),
        id,
        marker: desired.marker,
      });
      return { is: "done" };
    });
    switch (answer.is) {
      case "gone":
        return { is: "gone" };
      case "later":
        return {
          is: "unknown",
          reason: answer.reason,
          seconds: answer.seconds,
        };
      case "refused":
        return { is: "unknown", reason: answer.reason };
    }
    if (typeof same === "boolean") return { is: same ? "same" : "different" };
    return { is: "unknown", reason: "read.same gives neither true nor false" };
  }

  #id(name: string, variables: object): string | undefined {
    const id = this.#try(name, variables);
    const text = typeof id === "number" ? String(id) : id;
    return typeof text === "string" && /^\S{1,500}$/.test(text)
      ? text
      : undefined;
  }

  /** What an optional expression gives, or undefined when it gives nothing. */
  #try(name: string, variables: object): unknown {
    try {
      return this.expressions.value(name, { ...variables });
    } catch {
      return undefined;
    }
  }

  /** The request, or why there can be none. No reason quotes a secret. */
  #request(
    name: Name,
    request: Omit<Request, "body"> & { body?: string },
    { content, marker }: Desired,
    id: string | undefined,
  ): { url: URL; init: RequestInit } | { reason: string } {
    const { settings, secrets } = this;
    const safe = harmless(content, settings.text);
    const own = { content: safe, marker, ...(id === undefined ? {} : { id }) };
    let url: URL;
    const headers = new Headers();
    try {
      const text = this.expressions.value(`${name}.url`, {
        ...encoded(own) as Record<string, unknown>,
        secrets,
      });
      url = new URL(String(text));
    } catch {
      return { reason: `${name}.url gives no URL` };
    }
    const isAllowed = url.protocol === "https:" ||
      (url.protocol === "http:" && settings.allowHttp && isLocal(url.hostname));
    if (!isAllowed) return { reason: `${name}.url must be https` };
    if (url.username || url.password) {
      return { reason: `${name}.url must not hold a login` };
    }
    const refusal = hostRefusal(name, url, settings, secrets);
    if (refusal) return { reason: refusal };
    let body: string | undefined;
    if (request.body !== undefined) {
      try {
        body = JSON.stringify(this.expressions.value(`${name}.body`, own));
      } catch {
        return { reason: `${name}.body gives no value for this content` };
      }
      if (body === undefined || body.length > MOST_BODY_CHARACTERS) {
        return { reason: `${name}.body is empty or too large` };
      }
      headers.set("content-type", "application/json");
    }
    for (const header of Object.keys(request.headers)) {
      try {
        const value = this.expressions.value(`${name}.headers.${header}`, {
          ...own,
          secrets,
        });
        if (typeof value !== "string") throw new Error("no text");
        headers.set(header, value);
      } catch {
        return { reason: `${name}.headers.${header} gives no header` };
      }
    }
    return { url, init: { method: request.method, headers, body } };
  }

  async #send(
    name: Name,
    desired: Desired,
    id: string | undefined,
    done: (reply: Reply) => Answer,
  ): Promise<Answer> {
    const { settings } = this;
    const made = this.#request(name, settings[name]!, desired, id);
    if ("reason" in made) return { is: "refused", reason: made.reason };
    const timeout = AbortSignal.timeout(settings.timeoutSeconds * 1000);
    let reply: Reply;
    try {
      reply = await replyFrom(
        await fetch(made.url, {
          ...made.init,
          // A secret in the URL or a header must not follow one elsewhere.
          redirect: "manual",
          signal: this.signal
            ? AbortSignal.any([this.signal, timeout])
            : timeout,
        }),
      );
    } catch (error) {
      // Its message can quote the URL, so it is only looked at.
      const isUnreachable = error instanceof Error &&
        /client error \(Connect\)/.test(`${error.message} ${error.cause}`);
      return {
        is: "later",
        reason: isUnreachable
          ? `${name}: the target cannot be reached`
          : timeout.aborted
          ? `${name}: no reply within ${settings.timeoutSeconds} seconds`
          : `${name}: the reply was cut off`,
        mayHaveLanded: !isUnreachable,
      };
    }
    const status = this.#statusOf(reply);
    if (status === undefined) {
      const reason = `${name}: replyStatus gives no status for this reply`;
      // After a create the object may be there, and another could make a second
      // one each time, so a person looks, whatever whenUnsure or find says. The
      // others make nothing, so for them only trying again matters.
      return name === "create"
        ? { is: "done", reason: `${reason}, so there may be an object` }
        : { is: "later", reason, mayHaveLanded: true };
    }
    if (isDone(status)) return done(reply);
    const own = settings.reason === undefined
      ? undefined
      : this.#try("reason", reply);
    const taken = status === reply.status ? "" : `, taken as ${status}`;
    const reason = `${name}: status ${reply.status}${taken}${
      typeof own === "string" && own
        ? `, ${
          escaped(own, {
            escape: "",
            longest: 200,
          })
        }`
        : ""
    }`;
    if (
      ["update", "read"].includes(name) && this.#try("gone", reply) === true
    ) {
      return { is: "gone" };
    }
    if (status === 429) {
      const seconds = this.#wait(reply);
      return { is: "later", reason, seconds, mayHaveLanded: false };
    }
    if (status === 408 || status >= 500) {
      // Looking or sending again settles it where the settings allow that. A
      // person is asked only when nobody can know: not after the target's own
      // answer.
      const isAnswered = this.whenUnsure === "person" && !this.find &&
        !FROM_A_GATEWAY.includes(status);
      return { is: "later", reason, mayHaveLanded: !isAnswered };
    }
    return { is: "refused", reason };
  }

  /** The status to act on, or undefined when the settings give none. */
  #statusOf(reply: Reply): number | undefined {
    if (!isDone(reply.status) || this.settings.replyStatus === undefined) {
      return reply.status;
    }
    const status = this.#try("replyStatus", reply);
    return typeof status === "number" && Number.isInteger(status) &&
        status >= 200 && status <= 599
      ? status
      : undefined;
  }

  /** How long a 429 says to wait, in its header or where the settings look. */
  #wait(reply: Reply): number | undefined {
    const header = reply.headers["retry-after"];
    const date = header === undefined ? NaN : Date.parse(header);
    const waits = [
      header === undefined ? NaN : Number(header),
      this.settings.retryAfter === undefined
        ? NaN
        : Number(this.#try("retryAfter", reply) ?? NaN),
      /^\d/.test(header ?? "") ? NaN : (date - Date.now()) / 1000,
    ].filter((wait) => Number.isFinite(wait) && wait > 0);
    return waits.length > 0 ? Math.max(...waits) : undefined;
  }
}

const PinnedSecrets = z.object({
  salt: z.string(),
  digests: z.record(z.string(), z.string()),
});

async function digestsOf(
  secrets: Readonly<Record<string, string>>,
  salt: string,
): Promise<Record<string, string>> {
  const digests: Record<string, string> = {};
  for (const [name, value] of Object.entries(secrets)) {
    const bytes = new TextEncoder().encode(JSON.stringify([salt, name, value]));
    const hash = new Uint8Array(await crypto.subtle.digest("SHA-256", bytes));
    digests[name] = [...hash].map((b) => b.toString(16).padStart(2, "0"))
      .join("");
  }
  return digests;
}

/** The settings without the secrets, and the secrets, as this run has them. */
function split(context: LedgerContext) {
  const { secrets, ...settings } = context.globalArgs;
  return {
    secrets: parseSettings(SecretsSchema, secrets ?? {}),
    // The shared helpers save and compare what they find here.
    own: { ...context, globalArgs: settings } as LedgerContext,
  };
}

async function saveSecrets(
  context: LedgerContext,
  secrets: Readonly<Record<string, string>>,
): Promise<void> {
  const salt = crypto.randomUUID();
  await context.writeResource("secrets", SECRETS, {
    salt,
    digests: await digestsOf(secrets, salt),
  });
}

/** Whether these are the secrets `open` or `repin` saw; undefined before. */
async function areSame(
  context: LedgerContext,
  secrets: Readonly<Record<string, string>>,
): Promise<boolean | undefined> {
  const stored = await context.readResource(SECRETS);
  if (!stored) return undefined;
  const pinned = PinnedSecrets.safeParse(stored);
  if (!pinned.success) return false;
  const { salt, digests } = pinned.data;
  const now = await digestsOf(secrets, salt);
  const names = Object.keys(digests);
  return names.length === Object.keys(now).length &&
    names.every((name) =>
      Object.hasOwn(now, name) && now[name] === digests[name]
    );
}

/** The target as `open` or `repin` saved it, and why it may not be asked. */
async function opened(context: LedgerContext & { signal?: AbortSignal }) {
  const { secrets, own } = split(context);
  const same = await areSame(context, secrets);
  if (same === undefined || !await context.readResource(SETTINGS_NAME)) {
    throw new FactoryError(
      "settings_invalid",
      `Open "${context.definition.name}" first: an output goes only by the settings "open" saved`,
    );
  }
  const { settings } = await effectiveSettings(own, PublicSchema);
  const target = new HttpTarget(
    settings,
    compile(context, settings),
    secrets,
    context.signal,
  );
  const refusal = same
    ? undefined
    : "its secrets are not the ones it was opened with, so nothing was sent. If they were changed on purpose, its owner runs repin, then retry";
  return { settings, target, refusal };
}

/** Shows what the factory wants shown, through any HTTP API. */
export const model = {
  type: "@swamp/factory/output-http",
  version: "2027.01.01.1",
  upgrades: [{
    toVersion: "2026.12.24.2",
    description: "deliver works on a remote worker; settings stay as they are",
    upgradeAttributes: (old: Record<string, unknown>) => old,
  }, {
    toVersion: "2026.12.24.3",
    description:
      "open refuses hosts that cannot match, and with whenUnsure person an answered failure is tried again; settings stay as they are",
    upgradeAttributes: (old: Record<string, unknown>) => old,
  }, {
    toVersion: "2026.12.24.4",
    description:
      "deliver sends nothing after its time, and reconcile reports what an object shows, with the new optional settings read and reconcile; settings stay as they are",
    upgradeAttributes: (old: Record<string, unknown>) => old,
  }, {
    toVersion: "2026.12.24.5",
    description:
      "Settings that swamp would save with *** in place of a secret are refused, and so are ones saved like that before, until a repin. Settings stay as they are",
    upgradeAttributes: (old: Record<string, unknown>) => old,
  }, {
    toVersion: "2026.12.24.6",
    description: "Only the description and the README change",
    upgradeAttributes: (old: Record<string, unknown>) => old,
  }, {
    toVersion: "2026.12.24.7",
    description:
      "Nothing changes here; published again so that the registry lists every argument",
    upgradeAttributes: (old: Record<string, unknown>) => old,
  }, {
    toVersion: "2026.12.24.8",
    description:
      "Only the description and the README change: settings to copy for a pull request at GitHub and Forgejo",
    upgradeAttributes: (old: Record<string, unknown>) => old,
  }, {
    toVersion: "2026.12.28.1",
    description:
      "With find, and an outputs ledger of 2026.12.28.1 or later, deliver looks for the object before it makes the first one too, so a find that is refused stops it; settings stay as they are",
    upgradeAttributes: (old: Record<string, unknown>) => old,
  }, {
    toVersion: "2026.12.30.1",
    description:
      "Settings with a value from a vault are refused before anything is saved; others stay as they are",
    upgradeAttributes: (old: Record<string, unknown>) => old,
  }, {
    toVersion: "2026.12.30.4",
    description:
      "The refusal of settings that hold the text of a vault value says what to do when it is no secret; settings stay as they are",
    upgradeAttributes: (old: Record<string, unknown>) => old,
  }, {
    toVersion: "2026.12.31.1",
    description:
      "The new optional setting replyStatus reads replies that say 200 and mean no; settings stay as they are",
    upgradeAttributes: (old: Record<string, unknown>) => old,
  }, {
    toVersion: "2026.12.31.2",
    description:
      "The README says how a question in Slack is asked by itself; settings stay as they are",
    upgradeAttributes: (old: Record<string, unknown>) => old,
  }, {
    toVersion: "2027.01.01.1",
    description:
      "The README's workflows go on by themselves after serve was stopped; settings stay as they are",
    upgradeAttributes: (old: Record<string, unknown>) => old,
  }],
  globalArguments: SettingsSchema,
  resources: {
    ...outputResources,
    settings: kept(
      "The settings in force, without the secrets",
      PinnedSettingsSchema,
    ),
    secrets: kept("A digest of each secret, to know it by", PinnedSecrets),
  },
  checks: {
    settings: settingsCheck(
      SettingsSchema,
      (context, { secrets: _, ...settings }) => compile(context, settings),
    ),
  },
  methods: {
    open: {
      description: "Save the settings, sending nothing",
      arguments: z.object({}),
      execute: reportsKept(async (_args: unknown, context: LedgerContext) => {
        const { secrets, own } = split(context);
        requireOwnHosts(
          context,
          parseSettings(PublicSchema, own.globalArgs),
          secrets,
        );
        const same = await areSame(context, secrets);
        if (same === false) {
          throw new FactoryError(
            "already_open",
            `"${context.definition.name}" already has other secrets. Find out who set them; only repin changes them`,
          );
        }
        const attribution = attributionFrom(context);
        if (same === undefined) {
          await requireSavableSettings(
            context,
            PublicSchema,
            own.globalArgs,
            attribution,
          );
          // Before the settings, without which nothing is delivered: a kill in
          // between must not leave an opening for other secrets.
          await saveSecrets(context, secrets);
        }
        await openSettings(
          own,
          PublicSchema,
          compile,
          own.globalArgs,
          attribution,
          false,
        );
        return { dataHandles: [] };
      }),
    },
    deliver: {
      description:
        "Make the object outside show what the item's outputs ledger wants shown, if it does not",
      arguments: DeliverArguments,
      execute: async (
        args: DeliverArguments,
        context: LedgerContext & { signal?: AbortSignal },
      ) => {
        const { target, refusal } = await opened(context);
        return await runDeliver(context, args, target, refusal);
      },
    },
    reconcile: {
      description:
        "Look at what a delivered object shows, and report whether it is what the item's outputs ledger wants. Never makes one",
      arguments: DeliverArguments,
      execute: async (
        args: DeliverArguments,
        context: LedgerContext & { signal?: AbortSignal },
      ) => {
        const { target, refusal, settings } = await opened(context);
        return await runReconcile(context, args, target, {
          restore: settings.reconcile?.restore ?? false,
          refusal,
        });
      },
    },
    repin: {
      description:
        "Change the settings, and take the secrets as they are now. For its owner only: this decides where it sends",
      arguments: z.object({ settings: z.record(z.string(), z.unknown()) }),
      execute: reportsKept(async (
        args: { settings: Record<string, unknown> },
        context: LedgerContext,
      ) => {
        const { secrets, own } = split(context);
        requireOwnHosts(
          context,
          parseSettings(PublicSchema, args.settings),
          secrets,
        );
        const attribution = attributionFrom(context);
        await requireSavableSettings(
          context,
          PublicSchema,
          args.settings,
          attribution,
        );
        // A kill in between must not send with one side old and the other new,
        // such as a new token to the last host. No secret has an empty name, so
        // until the end none match, and nothing is sent.
        await context.writeResource("secrets", SECRETS, {
          salt: "",
          digests: { "": "repin was cut off" },
        });
        await repinSettings(
          own,
          PublicSchema,
          compile,
          args.settings,
          attribution,
        );
        await saveSecrets(context, secrets);
        return { dataHandles: [] };
      }),
    },
  },
};
