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

// Auto-generated shared helper for E2B extension models.
// Do not edit manually. Re-generate with: deno task generate:e2b

import { type Archive, pack } from "./archive.ts";
import {
  asRecord,
  call,
  cleanText,
  type Doc,
  type E2bArgs,
  E2bError,
  GONE,
  isMissing,
  listAll,
  type MethodContext,
  type MethodResult,
  recordName,
  redact,
  sleep,
  timing,
  uploadTo,
} from "./e2b.ts";

/** One step of a build, as written in a definition. */
export type Step =
  | { run: string; user?: string }
  | {
    copy: string;
    to: string;
    user?: string;
    mode?: string;
    exclude?: string[];
  }
  | { env: Record<string, string> }
  | { workdir: string }
  | { user: string };

const NAME = /^[a-z0-9][a-z0-9_-]{0,127}$/;
/** What E2B puts before the output of a step */
const OUTPUT = /^\[[^\]]*\] \[std(?:out|err)\]: /;
const MAX_LOG_CHARS = 200_000;

function templateName(context: MethodContext, args: { name?: string }): string {
  const name = args.name ?? context.globalArgs.name;
  if (typeof name !== "string" || !NAME.test(name)) {
    throw new Error(
      "Set name to the name of a template: at most 128 lower-case letters, " +
        "digits, hyphens and underscores, without a tag",
    );
  }
  return name;
}

const pathOf = (id: unknown) => encodeURIComponent(String(id));

/** The name without the project it belongs to, or else the ID. */
const nameOf = (live: Doc): string => {
  const [first] = Array.isArray(live.names) ? live.names : [];
  return typeof first === "string"
    ? first.split("/").at(-1)!
    : String(live.templateID);
};

const missingTemplate = (name: string) =>
  new Error(`Template "${name}" not found`);

async function findTemplate(g: E2bArgs, name: string): Promise<Doc | null> {
  try {
    return await call(g, {
      method: "GET",
      path: `/v2/templates/${pathOf(name)}`,
    });
  } catch (error) {
    if (isMissing(error)) return null;
    throw error;
  }
}

async function requireTemplate(g: E2bArgs, name: string): Promise<Doc> {
  const live = await findTemplate(g, name);
  if (!live) throw missingTemplate(name);
  return live;
}

/** What is stored of a template. Who made it is personal, so that is not. */
function stateOf({ createdBy: _, ...live }: Doc): Doc {
  return { ...live, name: nameOf(live) };
}

async function store(context: MethodContext, live: Doc): Promise<MethodResult> {
  const tags = await listAll(
    context.globalArgs,
    `/templates/${pathOf(live.templateID)}/tags`,
    {},
  );
  const handle = await context.writeResource("state", nameOf(live), {
    ...stateOf(live),
    tags,
  });
  return { dataHandles: [handle] };
}

async function writeGone(
  context: MethodContext,
  name: string,
  live: Doc | null,
): Promise<MethodResult> {
  const record = live ? nameOf(live) : name;
  const handle = await context.writeResource("state", record, {
    ...(live ? stateOf(live) : {}),
    name: record,
    existed: live !== null,
    status: live ? "deleted" : "not_found",
    deletedAt: new Date().toISOString(),
  }, GONE);
  return { dataHandles: [handle] };
}

// --- Building ---

/** Turns the steps into E2B's form, and packs the files they copy. */
async function prepare(
  steps: Step[],
): Promise<{ steps: Doc[]; archives: Archive[] }> {
  const archives: Archive[] = [];
  const ready: Doc[] = [];
  for (const step of steps) {
    if ("run" in step) {
      const args = [step.run, ...(step.user ? [step.user] : [])];
      ready.push({ type: "RUN", args });
    } else if ("copy" in step) {
      const archive = await pack(step.copy, step.exclude ?? []);
      archives.push(archive);
      ready.push({
        type: "COPY",
        args: [
          archive.name,
          step.to,
          step.user ?? "",
          step.mode?.padStart(4, "0") ?? "",
        ],
        filesHash: archive.hash,
      });
    } else if ("env" in step) {
      ready.push({ type: "ENV", args: Object.entries(step.env).flat() });
    } else if ("workdir" in step) {
      ready.push({ type: "WORKDIR", args: [step.workdir] });
    } else {
      ready.push({ type: "USER", args: [step.user] });
    }
  }
  return { steps: ready, archives };
}

async function uploadFiles(
  g: E2bArgs,
  templateID: string,
  { hash, name, content }: Archive,
): Promise<void> {
  const file = await call(g, {
    method: "GET",
    path: `/templates/${pathOf(templateID)}/files/${hash}`,
  });
  // E2B keeps the files of earlier builds.
  if (file.present === true) return;
  if (typeof file.url !== "string") {
    throw new Error(`E2B gave no address to upload "${name}" to`);
  }
  await uploadTo(
    file.url,
    (asRecord(file.headers) ?? {}) as Record<string, string>,
    content,
    `the files of "${name}"`,
  );
}

interface Line {
  step: unknown;
  text: string;
}

/** Follows a build until it ends or the time is up, adding to its log. */
async function follow(
  g: E2bArgs,
  build: Doc,
  timeoutMs: number,
  secrets: string[],
  lines: Line[],
): Promise<{ status: string; reason?: string }> {
  const giveUpAt = Date.now() + timeoutMs;
  const path = `/templates/${pathOf(build.templateID)}/builds/${
    pathOf(build.buildID)
  }/status`;
  while (true) {
    const now = await call(g, {
      method: "GET",
      path,
      query: { logsOffset: String(lines.length) },
    });
    const entries = Array.isArray(now.logEntries) ? now.logEntries : [];
    for (const { step, message } of entries) {
      lines.push({ step, text: redact(String(message), secrets).trimEnd() });
    }
    const status = String(now.status);
    const ended = status === "ready" || status === "error";
    const timeUp = Date.now() >= giveUpAt;
    // The end of the log can come after the end of the build.
    if ((ended && !entries.length) || timeUp) {
      const reason = asRecord(now.reason);
      const why = reason && [
        redact(String(reason.message), secrets),
        // What the step that failed last said.
        ...lines.filter(({ step, text }) =>
          step !== undefined && step === reason.step && OUTPUT.test(text)
        ).slice(-5).map(({ text }) => text.replace(OUTPUT, "")),
      ].join("\n");
      return { status, reason: why };
    }
    if (!ended) await sleep(Math.min(timing.pollMs * 2, giveUpAt - Date.now()));
  }
}

/** Builds the template, or builds it again. */
export async function buildTemplate(
  context: MethodContext,
  args: { timeoutSeconds: number; skipCache: boolean },
  /** The settings that go with the request for a build */
  requestFields: string[],
  /** Those that go with its start */
  startFields: string[],
): Promise<MethodResult> {
  const g = context.globalArgs;
  const name = templateName(context, {});
  if (!g.fromImage === !g.fromTemplate) {
    throw new Error("Set either fromImage or fromTemplate, and not both");
  }
  if (g.fromImageRegistry && !g.fromImage) {
    throw new Error("fromImageRegistry needs fromImage");
  }
  const pick = (fields: string[]) =>
    Object.fromEntries(fields.map((field) => [field, g[field]]));
  // Before anything is made, so that a missing file leaves nothing behind.
  const { steps, archives } = await prepare((g.steps ?? []) as Step[]);
  const { type: _, ...login } = asRecord(g.fromImageRegistry) ?? {};
  const secrets = Object.values(login).map(String);

  const startedAt = new Date();
  const build = await call(g, {
    method: "POST",
    path: "/v3/templates",
    body: { ...pick(requestFields), name },
    once: true,
  });
  const record = recordName(name, "build");
  const lines: Line[] = [];
  const write = (status: string, reason?: string) =>
    context.writeResource("build", record, {
      template: name,
      templateID: build.templateID,
      buildID: build.buildID,
      status,
      tags: build.tags,
      reason,
      log: lines.map(({ text }) => text).join("\n").slice(-MAX_LOG_CHARS),
      startedAt: startedAt.toISOString(),
      durationMs: Date.now() - startedAt.getTime(),
    });
  // Now, because E2B goes on building if swamp is stopped.
  await write("waiting");
  let ended: { status: string; reason?: string };
  let started: boolean | "perhaps" = false;
  try {
    for (const archive of archives) {
      await uploadFiles(g, String(build.templateID), archive);
    }
    started = "perhaps";
    await call(g, {
      method: "POST",
      path: `/v2/templates/${pathOf(build.templateID)}/builds/${
        pathOf(build.buildID)
      }`,
      body: { ...pick(startFields), steps, force: args.skipCache },
      secrets,
      once: true,
    });
    started = true;
    ended = await follow(g, build, args.timeoutSeconds * 1000, secrets, lines);
  } catch (error) {
    // A refusal is certain; a lost answer is not.
    if (started === "perhaps") {
      started = !(error instanceof E2bError) || error.outcomeUnknown;
    }
    await write(started ? "unknown" : "not_started").catch(() => {});
    const message = error instanceof Error ? error.message : String(error);
    throw new Error(
      `${message}. ${
        started
          ? `E2B may still be building "${name}"; run sync to see how it ends`
          : `The build of "${name}" did not start. If the template is new, ` +
            "it is in E2B without a build; delete removes it"
      }`,
    );
  }
  const { status, reason } = ended;
  const handle = await write(status, reason);
  const { dataHandles } = await store(context, await requireTemplate(g, name));
  if (status === "error") {
    throw new Error(
      `The build of "${name}" failed: ${
        cleanText(reason ?? "E2B gave no reason")
      }. Its log is in the "${record}" record`,
    );
  }
  if (status !== "ready") {
    throw new Error(
      `The build of "${name}" is not done after ${args.timeoutSeconds} ` +
        "seconds. E2B goes on with it; run sync to see how it ends",
    );
  }
  return { dataHandles: [...dataHandles, handle] };
}

// --- Everything else ---

export async function getTemplate(
  context: MethodContext,
  args: { name?: string },
): Promise<MethodResult> {
  const name = templateName(context, args);
  return await store(context, await requireTemplate(context.globalArgs, name));
}

/** Like get, but records a missing template instead of failing. */
export async function syncTemplate(
  context: MethodContext,
): Promise<MethodResult> {
  const name = templateName(context, {});
  const live = await findTemplate(context.globalArgs, name);
  return live
    ? await store(context, live)
    : await writeGone(context, name, null);
}

export async function listAndStoreTemplates(
  context: MethodContext,
): Promise<MethodResult> {
  const g = context.globalArgs;
  const dataHandles: unknown[] = [];
  for (const { templateID } of await listAll(g, "/v2/templates", {})) {
    const live = await findTemplate(g, String(templateID));
    // Deleted since it was listed.
    if (!live) continue;
    dataHandles.push(...(await store(context, live)).dataHandles);
  }
  return { dataHandles };
}

/**
 * Deletes a template, but only something that E2B lists as one: the call for
 * it deletes snapshots as well.
 */
export async function deleteTemplate(
  context: MethodContext,
  args: { name?: string },
): Promise<MethodResult> {
  const g = context.globalArgs;
  const name = templateName(context, args);
  const live = await findTemplate(g, name);
  if (live) {
    const listed = await listAll(g, "/v2/templates", {});
    if (!listed.some(({ templateID }) => templateID === live.templateID)) {
      throw new Error(
        `"${name}" is not one of the project's templates. For a snapshot, ` +
          "use the snapshot model",
      );
    }
    try {
      await call(g, {
        method: "DELETE",
        path: `/templates/${pathOf(live.templateID)}`,
      });
    } catch (error) {
      if (!isMissing(error)) throw error;
    }
  }
  return await writeGone(context, name, live);
}

/** Gives the build that has one tag more of them. */
export async function addTags(
  context: MethodContext,
  args: { name?: string; from: string; tags: string[] },
): Promise<MethodResult> {
  const g = context.globalArgs;
  const name = templateName(context, args);
  await call(g, {
    method: "POST",
    path: "/templates/tags",
    body: { target: `${name}:${args.from}`, tags: args.tags },
  });
  return await getTemplate(context, { name });
}

export async function removeTags(
  context: MethodContext,
  args: { name?: string; tags: string[] },
): Promise<MethodResult> {
  const g = context.globalArgs;
  const name = templateName(context, args);
  await call(g, {
    method: "DELETE",
    path: "/templates/tags",
    body: { name, tags: args.tags },
  });
  return await getTemplate(context, { name });
}

/** Lets every E2B user start sandboxes from the template, or stops that. */
export async function setPublic(
  context: MethodContext,
  args: { name?: string; public: boolean },
): Promise<MethodResult> {
  const g = context.globalArgs;
  const name = templateName(context, args);
  const live = await requireTemplate(g, name);
  await call(g, {
    method: "PATCH",
    path: `/v2/templates/${pathOf(live.templateID)}`,
    body: { public: args.public },
  });
  return await getTemplate(context, { name });
}
