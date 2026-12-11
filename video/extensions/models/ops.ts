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

/**
 * `@swamp/video/ops`: the calls a workflow makes to ops around a stage, from
 * the caller's side, so sign → stage → publish runs without a hand copy. Each
 * call is swamp's own command with `--server`, carrying the stored login:
 * `sign` runs ops' upload-URL workflow and records the version it signed (never
 * a URL); `publish` starts ops' publish workflow detached and waits until it
 * stops for its approval. Approving stays with a person, on ops.
 *
 * @module
 */

import { z } from "zod";
import type { VideoContext } from "./_lib/context.ts";
import { checkSlug, parseUploadUrls } from "./_lib/staged.ts";
import { swampBinary, swampJson } from "./_lib/swamp_cli.ts";

const GlobalArgs = z.object({
  server: z.string().default("https://ops.swamp-club.com").describe(
    "The ops serve",
  ),
  swamp: z.string().default("").describe(
    "The swamp binary to call (empty: the one running this method)",
  ),
});

/** A swamp instance or workflow name: never a flag. */
const Name = z.string().regex(
  /^@?[A-Za-z0-9][A-Za-z0-9._/-]*$/,
  "must be a swamp instance or workflow name",
);

const SignArgs = z.object({
  slug: z.string().describe("The video's slug ([a-z0-9-])"),
  workflow: Name.default("@swamp/staff/youtube-upload-urls"),
  signer: Name.default("marketing-youtube-signer").describe(
    "The ops instance whose uploadUrls.<slug> the workflow writes",
  ),
});

const PublishArgs = z.object({
  slug: z.string(),
  version: z.string().default("").describe(
    "The staged version to publish (empty: the stage instance's latest for the slug)",
  ),
  stage: z.string().default("video-stage").describe(
    "The @swamp/video/stage instance, for the version",
  ),
  workflow: Name.default("@swamp/staff/youtube-publish"),
  wait: z.boolean().default(true).describe(
    "Wait until the ops run stops for its approval (or ends)",
  ),
  pollSeconds: z.number().min(10).default(10).describe(
    "Seconds between status reads (at least 10: ops limits connections a minute)",
  ),
  timeoutSeconds: z.number().positive().default(1800),
});

export const SignedSchema = z.object({
  slug: z.string(),
  version: z.string(),
  bucket: z.string(),
  expiresAt: z.string(),
  server: z.string(),
  signedAt: z.string(),
});

export const PublishRunSchema = z.object({
  slug: z.string(),
  version: z.string(),
  server: z.string(),
  workflow: z.string(),
  runId: z.string(),
  status: z.string(),
  startedAt: z.string(),
  checkedAt: z.string(),
});

type Sleep = (ms: number, signal: AbortSignal) => Promise<void>;

const realSleep: Sleep = (ms, signal) =>
  new Promise((resolve, reject) => {
    if (signal.aborted) return reject(signal.reason);
    const timer = setTimeout(() => {
      signal.removeEventListener("abort", onAbort);
      resolve();
    }, ms);
    const onAbort = () => {
      clearTimeout(timer);
      reject(signal.reason);
    };
    signal.addEventListener("abort", onAbort, { once: true });
  });

let sleep: Sleep = realSleep;

/** Tests replace the wait between status reads. */
export function setSleep(fn: Sleep): void {
  sleep = fn;
}

export function resetSleep(): void {
  sleep = realSleep;
}

/** Statuses at which waiting is over and the run is fine. */
const READY = new Set(["suspended", "succeeded"]);
/** Statuses at which the run has stopped without publishing. */
const ENDED = new Set(["failed", "cancelled", "interrupted"]);
/** Statuses still on the way. */
const MOVING = new Set(["pending", "running"]);

async function sign(args: z.infer<typeof SignArgs>, ctx: VideoContext) {
  const g = GlobalArgs.parse(ctx.globalArgs);
  const swamp = swampBinary(g.swamp);
  const slug = checkSlug(args.slug);
  ctx.logger.info(`signing upload URLs for ${slug} on ${g.server}`);
  // The run's output can hold the URLs: only its status is read.
  const runResult = await swampJson({
    swamp,
    server: g.server,
    args: ["workflow", "run", args.workflow, "--input", `slug=${slug}`],
    what: `running ${args.workflow}`,
    signal: ctx.signal,
  });
  const status = String(runResult.status ?? "");
  if (status !== "succeeded") {
    throw new Error(
      `${args.workflow} on ${g.server} ended ${status || "with no status"}` +
        (runResult.id ? ` (run ${runResult.id})` : "") +
        `: read swamp report get @swamp/workflow-summary --workflow ${args.workflow} --server ${g.server}`,
    );
  }
  const record = await swampJson({
    swamp,
    server: g.server,
    args: ["data", "get", args.signer, `uploadUrls.${slug}`],
    what: `reading ${args.signer} uploadUrls.${slug}`,
    signal: ctx.signal,
  });
  const urls = parseUploadUrls(JSON.stringify(record));
  if (urls.slug !== slug) {
    throw new Error(
      `${args.signer} uploadUrls.${slug} holds URLs for ${urls.slug}`,
    );
  }
  const handle = await ctx.writeResource("signed", slug, {
    slug,
    version: urls.version,
    bucket: urls.bucket,
    expiresAt: urls.expiresAt,
    server: g.server,
    signedAt: new Date().toISOString(),
  });
  ctx.logger.info(
    `signed ${slug} ${urls.version} on ${g.server}, until ${urls.expiresAt}`,
  );
  return { dataHandles: [handle] };
}

async function stagedVersion(
  ctx: VideoContext,
  stage: string,
  slug: string,
): Promise<string> {
  const records = await ctx.readModelData(stage, "staged");
  const version = records.find((r) => r.name === slug)?.attributes?.version;
  if (typeof version !== "string" || !version) {
    throw new Error(
      `${stage} has staged nothing for ${slug}: stage it first, or pass version`,
    );
  }
  return version;
}

async function publish(args: z.infer<typeof PublishArgs>, ctx: VideoContext) {
  const g = GlobalArgs.parse(ctx.globalArgs);
  const swamp = swampBinary(g.swamp);
  const slug = checkSlug(args.slug);
  const version = args.version || await stagedVersion(ctx, args.stage, slug);
  ctx.logger.info(`starting ${args.workflow} for ${slug} ${version}`);
  const accepted = await swampJson({
    swamp,
    server: g.server,
    args: [
      "workflow",
      "run",
      args.workflow,
      "--detach",
      "--input",
      `slug=${slug}`,
      "--input",
      `version=${version}`,
    ],
    what: `starting ${args.workflow}`,
    signal: ctx.signal,
  });
  const runId = accepted.runId;
  if (typeof runId !== "string" || !runId) {
    throw new Error(
      `${args.workflow} on ${g.server} started without a run id in its answer`,
    );
  }
  const startedAt = new Date().toISOString();
  const write = (status: string) =>
    ctx.writeResource("publishRun", slug, {
      slug,
      version,
      server: g.server,
      workflow: args.workflow,
      runId,
      status,
      startedAt,
      checkedAt: new Date().toISOString(),
    });
  const follow = `swamp workflow history get ${runId} --server ${g.server}`;
  // Recorded at once, so the run id survives a failed status read or an abort.
  const started = await write("running");
  ctx.logger.info(`started run ${runId}; follow it with ${follow}`);
  if (!args.wait) return { dataHandles: [started] };
  const polls = Math.max(1, Math.ceil(args.timeoutSeconds / args.pollSeconds));
  let status = "running";
  for (let i = 0; i < polls; i++) {
    await sleep(args.pollSeconds * 1000, ctx.signal);
    const run = await swampJson({
      swamp,
      server: g.server,
      args: ["workflow", "history", "get", runId],
      what: `reading run ${runId}`,
      signal: ctx.signal,
    });
    status = String(run.status ?? "");
    if (READY.has(status)) {
      const handle = await write(status);
      ctx.logger.info(
        status === "suspended"
          ? `run ${runId} is waiting for its approval on ${g.server}`
          : `run ${runId} finished`,
      );
      return { dataHandles: [handle] };
    }
    if (ENDED.has(status)) {
      await write(status);
      throw new Error(
        `run ${runId} of ${args.workflow} ${status}: read swamp report get ` +
          `@swamp/workflow-summary --workflow ${args.workflow} --server ${g.server}`,
      );
    }
    if (!MOVING.has(status)) {
      await write(status || "unknown");
      throw new Error(
        `run ${runId} reports status "${status}", which this method doesn't know; follow it with ${follow}`,
      );
    }
  }
  await write(status);
  throw new Error(
    `run ${runId} was still ${status} after ${args.timeoutSeconds}s; it goes on on ${g.server}: follow it with ${follow}`,
  );
}

export const model = {
  type: "@swamp/video/ops",
  version: "2026.12.11.1",
  globalArguments: GlobalArgs,
  resources: {
    signed: {
      description:
        "The version ops last signed upload URLs for, per slug (never the URLs)",
      schema: SignedSchema,
      lifetime: "infinite" as const,
      garbageCollection: 20,
    },
    publishRun: {
      description: "The ops publish run started for a slug, and its status",
      schema: PublishRunSchema,
      lifetime: "infinite" as const,
      garbageCollection: 20,
    },
  },
  methods: {
    sign: {
      description:
        "Run ops' upload-URL workflow for a slug and record the version it signed; the URLs stay on ops",
      arguments: SignArgs,
      execute: sign,
    },
    publish: {
      description:
        "Start ops' publish workflow for the staged version, detached, and wait until it stops for its approval",
      arguments: PublishArgs,
      execute: publish,
    },
  },
};
