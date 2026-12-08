// Copyright (C) 2026 System Initiative, Inc.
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

import {
  AppFileError,
  type AppFs,
  denoAppFs,
  listAppFiles,
  readAppFile,
  STUDIO_APP_FILES,
} from "./studio_app_files.ts";
import { parse as parseCel } from "npm:@marcbachmann/cel-js@7.6.1";
import { fileReference, PROMPT_FIELDS } from "./file_refs.ts";
import { includeRefs } from "./includes.ts";
import type { FactoryLister, FactorySource } from "./studio_server.ts";
import type { QueryData } from "./work_item_reads.ts";
import { FACTORY_TYPE, factoryArguments, typeNameOf } from "./work_item_ops.ts";

// ---------------------------------------------------------------------------
// studio serve's answers to the page's swamp app requests (POST /request).
// The studio page is a swamp app; studio serve hosts the same page, and
// answers the requests it would send the dashboard, with the same reply
// shapes, from the method context:
//
// - data.query from swamp's data query;
// - model.search and model.get from the definition repository;
// - file.read and file.list under the app's file rules (studio_app_files.ts).
//
// Reading a remote serve (studio_remote.ts), the models and data are the
// remote's, and only this repo's theme files (.css, .woff2) are read here.
// Nothing else is answered: the page is read-only.
// ---------------------------------------------------------------------------

/** The model types studio serve answers for: stagecraft's own. */
export const STAGECRAFT_TYPES = "@swamp/stagecraft/";

/**
 * The file patterns a local studio serve answers: the factory definitions,
 * skills, and theme files. A prompt file is answered by its exact path when
 * a factory names it (servedPatterns). The dashboard app's wider patterns
 * (STUDIO_APP_FILES) are the person's grant there; studio serve answers
 * anyone who can reach it, so it answers what the old routes did.
 */
export const SERVE_FILE_PATTERNS: readonly string[] = STUDIO_APP_FILES.filter(
  (p) => p !== "**/*.md",
);

/** The file patterns studio serve answers when it reads a remote serve. */
export const REMOTE_FILE_PATTERNS: readonly string[] = [
  "**/*.css",
  "**/*.woff2",
];

export interface AppRequestDeps {
  repoDir: string;
  /** The repo's files; the disk unless a test gives an in-memory one. */
  fs?: AppFs;
  factories: FactoryLister;
  remote?: FactorySource;
  query?: QueryData;
}

/** A reply: the payload, or an error with a code and message. */
export type AppReply =
  | { ok: true; payload: unknown }
  | { ok: false; code: string; message: string };

const message = (e: unknown) => e instanceof Error ? e.message : String(e);

interface ModelRow {
  id: string;
  name: string;
  type: string;
  globalArguments: Record<string, unknown>;
}

/** Every model the page may ask for, from the repo or the remote serve. */
async function models(
  deps: AppRequestDeps,
): Promise<{ list: ModelRow[]; get(name: string): Promise<ModelRow | null> }> {
  if (deps.remote !== undefined) {
    const remote = deps.remote;
    const entries = await remote.list();
    const get = async (name: string) => {
      const found = await remote.model(name);
      return found === null ? null : {
        id: name,
        name,
        type: found.type,
        globalArguments: found.globalArguments,
      };
    };
    return {
      list: entries.map((e) => ({
        id: e.name,
        name: e.name,
        type: FACTORY_TYPE,
        globalArguments: {},
      })),
      get,
    };
  }
  const every: ModelRow[] = [];
  for (const found of await deps.factories.findAllGlobal()) {
    const def = found.definition as { id?: unknown; name?: unknown };
    if (typeof def.name !== "string") continue;
    every.push({
      id: typeof def.id === "string" ? def.id : def.name,
      name: def.name,
      type: typeNameOf(found.type),
      globalArguments: factoryArguments(found.definition),
    });
  }
  // stagecraft's models, and the trackers its factories name (a tracker may
  // be another extension's model); no other model.
  const ours = (m: ModelRow) =>
    m.type.toLowerCase().startsWith(STAGECRAFT_TYPES);
  const trackers = new Set(
    every.flatMap((m) =>
      m.type.toLowerCase() === FACTORY_TYPE &&
        typeof m.globalArguments.tracker === "string"
        ? [m.globalArguments.tracker]
        : []
    ),
  );
  // Another extension's tracker is answered by name and type only: the page
  // reads a tracker's arguments only for stagecraft's built-in one, and
  // studio serve has no sign-in.
  const list = every.flatMap((m) =>
    ours(m) ? [m] : trackers.has(m.name) ? [{ ...m, globalArguments: {} }] : []
  );
  return {
    list,
    get: (name) =>
      Promise.resolve(
        list.find((m) => m.name === name || m.id === name) ?? null,
      ),
  };
}

/**
 * How long the tracker names a query is limited to are kept. They are kept
 * by the source the models come from (the remote serve, or the repo's
 * lister), which outlives the per-request deps.
 */
const TRACKERS_FOR_MS = 5_000;
const trackersSeen = new WeakMap<
  object,
  { at: number; names: Promise<string[]> }
>();

/**
 * The trackers the factories name that are not stagecraft's own models (a
 * tracker may be another extension's): their records are the page's too.
 */
function otherTrackers(deps: AppRequestDeps): Promise<string[]> {
  const key: object = deps.remote ?? deps.factories;
  const seen = trackersSeen.get(key);
  if (seen !== undefined && Date.now() - seen.at < TRACKERS_FOR_MS) {
    return seen.names;
  }
  const names = (async () => {
    const local = deps.remote === undefined ? (await models(deps)).list : [];
    const factories: { globalArguments: Record<string, unknown> }[] =
      deps.remote === undefined ? local : await Promise.all(
        (await deps.remote.list()).map(async (e) =>
          (await deps.remote!.model(e.name)) ??
            { globalArguments: {} as Record<string, unknown> }
        ),
      );
    const named = new Set<string>();
    for (const m of factories) {
      const tracker = m.globalArguments.tracker;
      if (typeof tracker === "string") named.add(tracker);
    }
    const ours = deps.remote === undefined
      ? new Set(
        local
          .filter((m) => m.type.toLowerCase().startsWith(STAGECRAFT_TYPES))
          .map((m) => m.name),
      )
      : new Set<string>();
    return [...named].filter((n) => !ours.has(n)).sort();
  })();
  const entry = { at: Date.now(), names };
  trackersSeen.set(key, entry);
  names.catch(() => {
    if (trackersSeen.get(key) === entry) trackersSeen.delete(key);
  });
  return names;
}

/**
 * The page's predicate, limited to stagecraft's records and those of the
 * trackers its factories name. It must parse as one CEL expression on its
 * own, so that wrapped in parentheses it cannot reach past them.
 */
export function ownRecords(predicate: string, trackers: string[] = []): string {
  try {
    parseCel(predicate);
  } catch (e) {
    throw new AppFileError(
      "invalid_request",
      `the predicate is not one CEL expression: ${message(e)}`,
    );
  }
  const ours = `modelType.startsWith("${STAGECRAFT_TYPES}")`;
  const scope = trackers.length === 0
    ? ours
    : `(${ours} || modelName in [${
      trackers.map((t) => JSON.stringify(t)).join(", ")
    }])`;
  return `${scope} && (${predicate})`;
}

/**
 * The files a local studio serve answers: SERVE_FILE_PATTERNS, and each
 * file a factory's prompt fields name, by its exact path.
 */
async function servedPatterns(deps: AppRequestDeps): Promise<string[]> {
  const named = new Set<string>();
  for (const m of (await models(deps)).list) {
    if (m.type.toLowerCase() !== FACTORY_TYPE) continue;
    for (const path of promptFiles(m.globalArguments.definition)) {
      // Exact paths only: one with a pattern character is left out.
      if (!/[*?[\]{}]/.test(path)) named.add(path);
    }
  }
  return [...SERVE_FILE_PATTERNS, ...named];
}

/** The repo files a factory definition's prompt fields name. */
export function promptFiles(definition: unknown): string[] {
  const paths = includeRefs(definition).map((r) => r.path);
  const stages = typeof definition === "object" && definition !== null
    ? (definition as { stages?: unknown }).stages
    : undefined;
  if (!Array.isArray(stages)) return paths;
  for (const stage of stages) {
    const work = typeof stage === "object" && stage !== null
      ? (stage as { work?: unknown }).work
      : undefined;
    if (typeof work !== "object" || work === null) continue;
    for (const field of PROMPT_FIELDS) {
      const value = (work as Record<string, unknown>)[field];
      const path = typeof value === "string" ? fileReference(value) : null;
      if (path !== null) paths.push(path);
    }
  }
  return paths;
}

type Payload = Record<string, unknown>;

/** Answers one app request the page sent. */
export async function answerAppRequest(
  deps: AppRequestDeps,
  type: string,
  payload: Payload,
): Promise<AppReply> {
  try {
    if (type === "data.query") {
      if (deps.query === undefined) {
        return {
          ok: false,
          code: "not_available",
          message: "this studio cannot read swamp data",
        };
      }
      if (typeof payload.predicate !== "string") {
        return {
          ok: false,
          code: "invalid_request",
          message: "data.query needs a predicate",
        };
      }
      const select = typeof payload.select === "string"
        ? payload.select
        : undefined;
      const rows = await deps.query(
        ownRecords(payload.predicate, await otherTrackers(deps)),
        select,
      );
      return {
        ok: true,
        payload: {
          data: select === undefined
            ? { results: rows, limited: false }
            : { projected: { shape: "list", rows }, limited: false },
        },
      };
    }
    if (type === "model.search") {
      const { list } = await models(deps);
      return {
        ok: true,
        payload: {
          data: {
            results: list.map(({ id, name, type }) => ({ id, name, type })),
          },
        },
      };
    }
    if (type === "model.get") {
      const name = payload.modelIdOrName;
      if (typeof name !== "string") {
        return {
          ok: false,
          code: "invalid_request",
          message: "model.get needs modelIdOrName",
        };
      }
      const found = await (await models(deps)).get(name);
      if (found === null) {
        return { ok: false, code: "not_found", message: `no model '${name}'` };
      }
      return { ok: true, payload: { data: found } };
    }
    const patterns = deps.remote === undefined
      ? await servedPatterns(deps)
      : REMOTE_FILE_PATTERNS;
    if (type === "file.read") {
      return {
        ok: true,
        payload: {
          data: await readAppFile(
            deps.fs ?? denoAppFs,
            deps.repoDir,
            payload,
            patterns,
          ),
        },
      };
    }
    if (type === "file.list") {
      return {
        ok: true,
        payload: {
          data: await listAppFiles(
            deps.fs ?? denoAppFs,
            deps.repoDir,
            payload,
            patterns,
          ),
        },
      };
    }
    return {
      ok: false,
      code: "app_capability_denied",
      message: `the studio does not answer ${type}`,
    };
  } catch (e) {
    if (e instanceof AppFileError) {
      return { ok: false, code: e.code, message: e.message };
    }
    return { ok: false, code: "failed", message: message(e) };
  }
}
