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
  applyIncludes,
  type IncludeOrigin,
  includeRefs,
  type IncludeSource,
} from "./includes.ts";
import { readIncludeTexts } from "./include_files.ts";
import {
  failureReason,
  type PublishSeams,
  realSeams,
  type RepoKind,
  type RunModel,
} from "./publish_after_write.ts";
import {
  asSnapshot,
  sameSnapshot,
  type Snapshot,
  SNAPSHOT_NAME,
  SNAPSHOT_SPEC,
  snapshotTexts,
  type StoredSnapshot,
  takeSnapshot,
  writtenDigest,
} from "./snapshot.ts";

// ---------------------------------------------------------------------------
// Reading a factory definition's included files where the method runs
// (swamp-club #4937; DESIGN.md, "Included files"). In a repository the files
// are read there, and the factory's snapshot is brought level with them. On an
// enrolled worker, whose directory is an empty dispatch directory, the texts
// come from the snapshot:
//
// - a step before the start, run on the serve, took it and passed its
//   version (snapshotVersion): verified when it is still the latest and was
//   taken for this definition;
// - else the start asks the serve SWAMP_SERVE_URL names to bring it level
//   first (a child swamp, as a write's publish does): verified when that ran;
// - else the latest snapshot taken for this definition, marked unverified,
//   with why.
//
// A snapshot taken for another definition, or none, is refused: the worker
// cannot tell what the files say.
// ---------------------------------------------------------------------------

export type { IncludeOrigin };

/** The shipped workflow that refreshes a factory's snapshot on the serve. */
export const SNAPSHOT_WORKFLOW = "@swamp/stagecraft/snapshot";

/** The parts of a method context reading includes needs. */
export interface IncludeContext {
  repoDir?: unknown;
  logger: { info(message: string, props?: Record<string, unknown>): void };
  readResource?(
    name: string,
    version?: number,
  ): Promise<Record<string, unknown> | null>;
  writeResource?(
    spec: string,
    name: string,
    data: Record<string, unknown>,
  ): Promise<{ version: number }>;
  readModelData?(
    modelName: string,
    specName?: string,
  ): Promise<{ name?: string; version: number }[]>;
  runModel?: RunModel;
}

export interface IncludeOptions {
  /**
   * How the snapshot is brought level when the files are read: `self` (a
   * factory method writes its own record), `runModel` (a work-item method
   * runs the factory's snapshot method), or `none` (claim, which only
   * checks).
   */
  refresh: "self" | "runModel" | "none";
  /** On a worker: the snapshot version a step before took on the serve. */
  snapshotVersion?: number;
  /** On a worker: ask the serve to refresh the snapshot first. */
  callback?: boolean;
  /** Overrides, for tests. */
  seams?: Pick<PublishSeams, "execPath" | "env" | "repoKind" | "spawn">;
  readFiles?: typeof readIncludeTexts;
  /** Where a factory method's own snapshot write puts its data handle. */
  handles?: unknown[];
  now?: () => string;
}

/** A definition with its includes read: the texts in place, where they came
 * from, and each problem (naming the stage, field and path). */
export interface Included {
  definition: unknown;
  sources: IncludeSource[];
  problems: string[];
  origin: IncludeOrigin;
}

/** How long a refresh through the serve may take. */
export const CALLBACK_TIMEOUT_MS = 60_000;

/**
 * Read the files `definition` (as written, upgraded) includes, for factory
 * `factory`, where the method runs. A definition with no includes comes back
 * unchanged. Throws only when a worker has no snapshot it can use.
 */
export async function readIncludes(
  ctx: IncludeContext,
  factory: string,
  definition: unknown,
  options: IncludeOptions,
): Promise<Included> {
  const refs = includeRefs(definition);
  if (refs.length === 0) {
    const applied = applyIncludes(definition, new Map());
    return { ...applied, origin: { from: "none" } };
  }
  const seams = options.seams ?? realSeams;
  const repoDir = typeof ctx.repoDir === "string" && ctx.repoDir !== ""
    ? ctx.repoDir
    : undefined;
  const kind: RepoKind = repoDir === undefined
    ? "none"
    : await seams.repoKind(repoDir);
  const digest = await writtenDigest(definition);
  if (repoDir !== undefined && kind !== "none") {
    const texts = await (options.readFiles ?? readIncludeTexts)(refs, repoDir);
    const applied = applyIncludes(definition, texts);
    let snapshotVersion: number | undefined;
    if (applied.problems.length === 0 && options.refresh !== "none") {
      const next = takeSnapshot(
        digest,
        refs,
        texts,
        (options.now ?? (() => new Date().toISOString()))(),
      );
      if (next !== null) {
        snapshotVersion = await refresh(
          ctx,
          factory,
          next,
          options.refresh,
          options.handles,
        );
      }
    }
    return {
      ...applied,
      origin: snapshotVersion === undefined
        ? { from: "files" }
        : { from: "files", snapshotVersion },
    };
  }
  // On a worker: the snapshot.
  let reason: string | undefined;
  let verifiedVersion: number | undefined;
  if (options.snapshotVersion !== undefined) {
    verifiedVersion = options.snapshotVersion;
  } else if (options.callback === true) {
    reason = await refreshThroughServe(factory, seams);
  } else {
    reason = "no snapshot step ran before this start";
  }
  const latest = await latestSnapshot(ctx, factory);
  if (latest === null) {
    throw new Error(
      `factory '${factory}' includes files, which this method cannot read ` +
        `(it runs on an enrolled worker, with no repository), and has no ` +
        `snapshot of them: run validate, or @swamp/stagecraft/snapshot, ` +
        `where the repository is` +
        (reason === undefined ? "" : ` (${reason})`),
    );
  }
  if (latest.snapshot.definitionDigest !== digest) {
    throw new Error(
      `factory '${factory}' includes files, which this method cannot read ` +
        `(it runs on an enrolled worker), and its snapshot (version ` +
        `${latest.version}, ${latest.snapshot.takenAt}) was taken for ` +
        `another version of its definition: run validate, or ` +
        `@swamp/stagecraft/snapshot, where the repository is` +
        (reason === undefined ? "" : ` (${reason})`),
    );
  }
  if (verifiedVersion !== undefined && verifiedVersion !== latest.version) {
    throw new Error(
      `snapshotVersion ${verifiedVersion} is not factory '${factory}''s ` +
        `latest snapshot (version ${latest.version}): pass the version the ` +
        `snapshot step returned, or ${latest.version}`,
    );
  }
  const applied = applyIncludes(definition, snapshotTexts(latest.snapshot));
  const verified = reason === undefined;
  return {
    ...applied,
    origin: {
      from: "snapshot",
      version: latest.version,
      takenAt: latest.snapshot.takenAt,
      verified,
      ...(verified ? {} : { reason }),
    },
  };
}

/** The factory's latest snapshot, read as data (a worker can), or null. */
export async function latestSnapshot(
  ctx: IncludeContext,
  factory: string,
): Promise<StoredSnapshot | null> {
  if (ctx.readModelData === undefined) return null;
  const records = (await ctx.readModelData(factory, SNAPSHOT_SPEC))
    .filter((r) => r.name === undefined || r.name === SNAPSHOT_NAME)
    .sort((a, b) => b.version - a.version);
  for (const record of records) {
    const snapshot = asSnapshot(contentOf(record));
    if (snapshot !== null) return { version: record.version, snapshot };
  }
  return null;
}

function contentOf(record: unknown): unknown {
  const r = record !== null && typeof record === "object"
    ? record as { content?: unknown; attributes?: unknown }
    : {};
  const content = r.content ?? r.attributes;
  if (typeof content !== "string") return content;
  try {
    return JSON.parse(content);
  } catch {
    return null;
  }
}

/**
 * Bring the factory's snapshot level with `next`, writing only when it
 * differs. Returns the version that matches, when known. A work item's
 * refresh that fails is logged, never thrown: the work item still pins the
 * files it read.
 */
async function refresh(
  ctx: IncludeContext,
  factory: string,
  next: Snapshot,
  how: "self" | "runModel",
  handles?: unknown[],
): Promise<number | undefined> {
  if (how === "self") {
    return await writeSnapshot(ctx, next, handles);
  }
  const latest = await latestSnapshot(ctx, factory).catch(() => null);
  if (latest !== null && sameSnapshot(latest.snapshot, next)) {
    return latest.version;
  }
  const warn = (why: string) =>
    ctx.logger.info("{warning}", {
      warning: `factory '${factory}''s snapshot of its included files was ` +
        `not brought up to date (${why}); a work item started on an ` +
        `enrolled worker reads the files from it. Run validate to update it.`,
    });
  if (ctx.runModel === undefined) {
    warn("this method cannot run the factory's snapshot method");
    return undefined;
  }
  try {
    const result = await ctx.runModel({
      definition: factory,
      method: "snapshot",
      arguments: { quiet: true },
    });
    if (!result.ok) warn(result.error?.message ?? "the snapshot method failed");
  } catch (e) {
    warn(e instanceof Error ? e.message : String(e));
  }
  return undefined;
}

/**
 * A factory method's own snapshot write: `next` if it differs from the
 * factory's latest record, else nothing. Returns the version that matches.
 */
export async function writeSnapshot(
  ctx: IncludeContext,
  next: Snapshot,
  handles?: unknown[],
): Promise<number | undefined> {
  if (ctx.readResource === undefined || ctx.writeResource === undefined) {
    return undefined;
  }
  // The latest record, with its version; readResource gives no version, so
  // it is compared, and the write's own version kept.
  const current = asSnapshot(await ctx.readResource(SNAPSHOT_NAME));
  if (current !== null && sameSnapshot(current, next)) return undefined;
  const handle = await ctx.writeResource(
    SNAPSHOT_SPEC,
    SNAPSHOT_NAME,
    next as unknown as Record<string, unknown>,
  );
  handles?.push(handle);
  return handle.version;
}

/**
 * From a worker: run the shipped snapshot workflow on the serve
 * SWAMP_SERVE_URL names (set on the worker host), which reads the files in
 * the served repository. Returns why it did not run or failed, or undefined
 * when the snapshot is now level with the files.
 */
async function refreshThroughServe(
  factory: string,
  seams: Pick<PublishSeams, "execPath" | "env" | "spawn">,
): Promise<string | undefined> {
  let env: Record<string, string>;
  try {
    env = seams.env();
  } catch (e) {
    return `the environment cannot be read (${
      e instanceof Error ? e.message : String(e)
    })`;
  }
  const server = env.SWAMP_SERVE_URL;
  if (server === undefined || server === "") {
    return "no SWAMP_SERVE_URL on the worker host to refresh it through";
  }
  const binary = seams.execPath();
  if (/^deno(\.exe)?$/i.test(binary.split(/[\\/]/).at(-1) ?? "")) {
    return "this method is not running under swamp";
  }
  const childEnv = Object.fromEntries(
    Object.entries(env).filter(([k]) =>
      k !== "SWAMP_REPO_DIR" && k !== "SWAMP_WORKFLOWS_DIR"
    ),
  );
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), CALLBACK_TIMEOUT_MS);
  try {
    const out = await seams.spawn(
      binary,
      [
        "workflow",
        "run",
        SNAPSHOT_WORKFLOW,
        "--server",
        server,
        "--input",
        `factory=${factory}`,
        "--json",
      ],
      childEnv,
      controller.signal,
    );
    if (controller.signal.aborted) {
      return "refreshing it through the serve timed out";
    }
    return out.code === 0
      ? undefined
      : `refreshing it through the serve failed: ${
        failureReason(out.stdout, out.stderr)
      }`;
  } catch (e) {
    return controller.signal.aborted
      ? "refreshing it through the serve timed out"
      : `refreshing it through the serve failed: ${
        e instanceof Error ? e.message : String(e)
      }`;
  } finally {
    clearTimeout(timer);
  }
}
