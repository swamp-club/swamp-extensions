/**
 * The `probe` method's work: probe each root that exists, check and cap each
 * report, then write one `agent-sessions-probe-<agent>` data item and one
 * Markdown file per root into the workspace root. A Markdown file already
 * there may hold the user's edits, so it is never replaced unless asked.
 *
 * @module
 */

import { join } from "jsr:@std/path@1.1.4";
import type { DataHandle, ImportContext } from "../importer.ts";
import { probeRoot } from "./probe.ts";
import { assertProbeSafe, capProbe } from "./render.ts";
import type { ProbeRoot } from "./roots.ts";
import { PROBE_DATA_PREFIX, PROBE_TYPE_TAG } from "./schema.ts";
import type { Identity } from "./shape.ts";
import { rootKind } from "./walk.ts";

/** What the method resolved. */
export interface ProbeRun {
  readonly roots: readonly ProbeRoot[];
  readonly identity: Identity;
  /** The workspace root, where the Markdown files go. */
  readonly repoDir: string;
  readonly replace: boolean;
  readonly now: Date;
  readonly probeVersion: string;
}

/** The Markdown file a root's report goes to. */
export function probeFileName(agent: string): string {
  return `${PROBE_DATA_PREFIX}-${agent}.md`;
}

/** Thrown when a Markdown file is already there and `replace` was not given. */
export class ProbeFileExistsError extends Error {
  constructor(readonly files: readonly string[]) {
    super(
      `${files.join(", ")} already ${
        files.length === 1 ? "exists" : "exist"
      } in the workspace and may hold your edits. Move ${
        files.length === 1 ? "it" : "them"
      } away, or run probe again with --input replace=true to overwrite.`,
    );
    this.name = "ProbeFileExistsError";
  }
}

async function exists(path: string): Promise<boolean> {
  try {
    await Deno.lstat(path);
    return true;
  } catch {
    return false;
  }
}

/** Probes every root that exists and writes its item and Markdown. */
export async function runProbe(
  ctx: Pick<ImportContext, "logger" | "writeResource">,
  run: ProbeRun,
): Promise<{ dataHandles: DataHandle[]; files: string[] }> {
  const found: ProbeRoot[] = [];
  for (const root of run.roots) {
    if (await rootKind(root.path) !== "missing") found.push(root);
  }
  if (found.length === 0) {
    ctx.logger.info(
      `No history found under ${
        run.roots.map((r) => r.display).join(", ")
      }. Pass root=<path> if the agent keeps it elsewhere.`,
    );
    return { dataHandles: [], files: [] };
  }
  const taken: string[] = [];
  for (const root of found) {
    const name = probeFileName(root.agent);
    if (!run.replace && await exists(join(run.repoDir, name))) taken.push(name);
  }
  if (taken.length > 0) throw new ProbeFileExistsError(taken);

  // Every root is probed, capped and checked before anything is written, so
  // a root that fails the check leaves no other root's files behind.
  const reports = [];
  for (const root of found) {
    const report = await probeRoot(root, {
      identity: run.identity,
      probeVersion: run.probeVersion,
      now: run.now,
    });
    const capped = capProbe(report);
    assertProbeSafe(capped.probe);
    reports.push({ root, ...capped });
  }
  // Items first, then the Markdown files; a failure removes the Markdown
  // files this run wrote (the items stay, and a re-run replaces them), so a
  // re-run is not refused over its own half-finished output.
  const dataHandles: DataHandle[] = [];
  for (const { root, probe } of reports) {
    dataHandles.push(
      await ctx.writeResource(
        "probe",
        `${PROBE_DATA_PREFIX}-${root.agent}`,
        probe,
        { tags: { type: PROBE_TYPE_TAG, agent: root.agent } },
      ),
    );
  }
  const files: string[] = [];
  try {
    for (const { root, markdown } of reports) {
      const name = probeFileName(root.agent);
      // Without replace, a file that appeared while the probe ran is not
      // overwritten either.
      await Deno.writeTextFile(join(run.repoDir, name), markdown, {
        createNew: !run.replace,
      });
      files.push(name);
    }
  } catch (error) {
    for (const name of files) {
      await Deno.remove(join(run.repoDir, name)).catch(() => {});
    }
    throw error;
  }
  for (const { root, probe } of reports) {
    ctx.logger.info(
      `${root.label}: ${probe.layout.files} files under ${root.display}; wrote ${
        probeFileName(root.agent)
      } (${probe.samples.length} samples).`,
    );
  }
  ctx.logger.info(
    `Read ${
      files.join(", ")
    } with the agent-sessions skill before sharing. Share privately and directly with the swamp team; don't attach it to a Lab issue or a public thread, and don't commit it.`,
  );
  return { dataHandles, files };
}
