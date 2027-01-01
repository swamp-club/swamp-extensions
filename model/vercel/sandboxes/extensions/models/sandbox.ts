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

// Auto-generated extension model for @swamp/vercel/sandboxes/sandbox
// Do not edit manually. Re-generate with: deno task generate:vercel

// deno-lint-ignore-file no-explicit-any

/**
 * Swamp extension model for Vercel sandboxes.
 *
 * An isolated Linux microVM that belongs to a Vercel project. Its name
 * identifies it, so every method that takes `name` can act on any sandbox
 * of the project; without it they act on the one in the global arguments.
 *
 * A sandbox runs in sessions. When a session ends, a persistent sandbox saves
 * its files, and `exec`, `upload`, `download` and `snapshot` start a new
 * session from them when they need one.
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";
import { execInSandbox } from "./_lib/command.ts";
import { downloadFile, uploadFile } from "./_lib/files.ts";
import {
  createSandbox,
  deleteSandbox,
  extendTimeout,
  forkSandbox,
  getSandbox,
  listAndStoreSandboxes,
  resumeSandbox,
  snapshotSandbox,
  stopSandbox,
  syncSandbox,
  updateSandbox,
} from "./_lib/sandbox.ts";

const GlobalArgsSchema = z.object({
  token: z.string().meta({ sensitive: true }).describe(
    "Vercel access token. Defaults to the VERCEL_TOKEN environment variable. Wire with a vault.get(...) expression.",
  ).optional(),
  teamId: z.string().describe(
    "ID of the team that owns the project. Defaults to the VERCEL_TEAM_ID or VERCEL_ORG_ID environment variable.",
  ).optional(),
  slug: z.string().describe("Slug of the team, instead of teamId.").optional(),
  projectId: z.string().describe(
    "ID or name of the project that holds the sandboxes. Defaults to the VERCEL_PROJECT_ID environment variable.",
  ).optional(),
  name: z.string().max(128).regex(/^[a-zA-Z0-9_-]+$/).describe(
    "Name of the sandbox, unique in the project. Needed by create.",
  ).optional(),
  architecture: z.enum(["amd64", "arm64"]).describe(
    "The CPU architecture of the sandbox. When omitted, the sandbox uses the architecture of its snapshot or image. An image built for both architectures defaults to `amd64`. `arm64` is in beta.",
  ).optional(),
  credentials: z.strictObject({
    aiGateway: z.boolean().describe("The sandbox can call AI Gateway models.")
      .optional(),
    npm: z.boolean().describe(
      "The sandbox can install the team's private npm packages.",
    ).optional(),
  }).describe("Managed credentials to provision for the sandbox.").optional(),
  env: z.record(z.string(), z.string()).describe(
    "Default environment variables for the sandbox. These are inherited by all commands unless overridden. Supply secret values with vault.get(...) expressions; Vercel does not return them.",
  ).optional(),
  expiryNotificationLeadTime: z.number().int().min(60000).max(3600000).describe(
    "How long before a session expires, in milliseconds, the `sandbox.session.expiring` webhook is sent. It affects only that webhook. When a deadline is closer than the lead time, the webhook is sent right away: at the start of a session whose timeout is shorter, and after each extension that leaves the deadline within the lead time. Defaults to 1 minute. Takes effect from the next session.",
  ).optional(),
  failoverRegions: z.array(
    z.enum([
      "iad1",
      "sfo1",
      "cle1",
      "cdg1",
      "fra1",
      "arn1",
      "sin1",
      "pdx1",
      "lhr1",
      "icn1",
      "bom1",
      "cpt1",
      "dub1",
      "gru1",
      "hkg1",
      "syd1",
      "yul1",
      "hnd1",
      "kix1",
    ]),
  ).max(19).describe(
    "The regions the sandbox falls back to when it cannot be created in `region`.",
  ).optional(),
  image: z.string().max(255).describe(
    'Image to use for the sandbox. Such as "vercel/sandbox/node:24", or one of your own from the Vercel Container Registry. Vercel uses its universal Ubuntu image by default.',
  ).optional(),
  keepLastSnapshots: z.strictObject({
    count: z.number().int().min(1).max(10).describe(
      "Number of most recent snapshots to keep.",
    ),
    expiration: z.number().int().min(0).describe(
      "Expiration time in milliseconds for kept snapshots. Falls back to snapshotExpiration.",
    ).optional(),
    deleteEvicted: z.boolean().describe(
      "Whether to immediately delete evicted snapshots. Defaults to true.",
    ).optional(),
  }).nullable().describe(
    "Protect the N most recent snapshots with different expiration/deletion behavior. Persistent sandboxes default to keeping only the last snapshot (evicted snapshots are deleted). Set to null to disable the limit.",
  ).optional(),
  mounts: z.record(
    z.string(),
    z.strictObject({
      drive: z.string().max(64).describe(
        "Name of the drive to mount. The drive must already exist.",
      ),
      snapshot: z.string().max(64).describe(
        "Named snapshot from the drive to mount as read-only.",
      ).optional(),
      mode: z.enum(["snapshot", "read-write"]).optional(),
    }),
  ).describe("List of drives to mount to the sandbox at the provided path.")
    .optional(),
  networkId: z.string().max(255).nullable().describe(
    "The Connect network id for the target Secure Compute private network. null removes it.",
  ).optional(),
  networkPolicy: z.strictObject({
    mode: z.enum([
      "allow-all",
      "deny-all",
      "custom",
      "default-allow",
      "default-deny",
    ]).optional(),
    allowedDomains: z.array(z.string()).describe(
      "Domains the sandbox can connect to, for mode custom. *.example.com matches every subdomain.",
    ).optional(),
    allowedCIDRs: z.array(z.string()).describe(
      "Address ranges the sandbox can connect to, for mode custom.",
    ).optional(),
    deniedCIDRs: z.array(z.string()).describe(
      "Address ranges the sandbox cannot connect to, whatever else is allowed.",
    ).optional(),
    injectionRules: z.array(z.strictObject({
      domain: z.string(),
      headers: z.record(
        z.string(),
        z.string().meta({ sensitive: true }).describe(
          "Must be one expression that reads a vault, such as ${{ 'Bearer ' + vault.get('my-vault', 'KEY') }}.",
        ),
      ),
      match: z.record(z.string(), z.unknown()).optional(),
    })).describe(
      "Headers Vercel adds to requests on their way out, so that code in the sandbox can use a service without its key.",
    ).optional(),
    allow: z.union([
      z.array(z.string()),
      z.record(
        z.string(),
        z.array(z.strictObject({
          match: z.record(z.string(), z.unknown()).optional(),
          transform: z.array(z.strictObject({
            headers: z.record(
              z.string(),
              z.string().meta({ sensitive: true }).describe(
                "Must be one expression that reads a vault, such as ${{ 'Bearer ' + vault.get('my-vault', 'KEY') }}.",
              ),
            ).optional(),
          })).optional(),
          forwardURL: z.string().optional(),
          response: z.record(z.string(), z.unknown()).optional(),
        })),
      ),
    ]).describe(
      "Without mode: domains the sandbox can connect to, or the rules for each.",
    ).optional(),
    subnets: z.strictObject({
      allow: z.array(z.string()).optional(),
      deny: z.array(z.string()).optional(),
    }).describe("With allow: address ranges to allow or deny.").optional(),
  }).refine(
    (policy) =>
      policy.mode === undefined
        ? policy.allow !== undefined || policy.subnets !== undefined
        : policy.allow === undefined && policy.subnets === undefined,
    { message: "Give either mode with its lists, or allow and subnets" },
  ).describe(
    'Network access policy for the sandbox. Controls which external hosts the sandbox can communicate with. Use "allow-all" mode to allow all traffic, "deny-all" to block all traffic or "custom" to provide specific rules.',
  ).optional(),
  persistent: z.boolean().describe(
    "Whether the sandbox persists its state across restarts via automatic snapshots. Defaults to true.",
  ).optional(),
  ports: z.array(z.number().int().min(1024).max(65535)).max(15).describe(
    "List of ports to expose from the sandbox. Each port will be accessible via a unique URL. Maximum of 15 ports can be exposed.",
  ).optional(),
  region: z.enum([
    "iad1",
    "sfo1",
    "cle1",
    "cdg1",
    "fra1",
    "arn1",
    "sin1",
    "pdx1",
    "lhr1",
    "icn1",
    "bom1",
    "cpt1",
    "dub1",
    "gru1",
    "hkg1",
    "syd1",
    "yul1",
    "hnd1",
    "kix1",
  ]).describe("The Vercel region in which to create the sandbox.").optional(),
  resources: z.strictObject({
    vcpus: z.number().int().min(1).describe(
      "The number of virtual CPUs to allocate to the sandbox. Must be 1, or an even number.",
    ).optional(),
    memory: z.number().int().min(2048).describe(
      "The amount of memory in megabytes to allocate to the sandbox. Must equal vcpus * 2048.",
    ).optional(),
  }).describe("Resources to define the VM.").optional(),
  snapshotExpiration: z.number().int().min(0).describe(
    "Default snapshot expiration time in milliseconds. Defaults to 7 days. Set to 0 to disable expiration. When set, this value is used as the default expiration for all snapshots created for this sandbox.",
  ).optional(),
  source: z.strictObject({
    type: z.enum(["git", "tarball", "snapshot"]),
    url: z.string().describe(
      "The Git repository to clone, or the gzipped tarball to extract.",
    ).optional(),
    username: z.string().describe("For a private Git repository.").optional(),
    password: z.string().meta({ sensitive: true }).describe(
      "Password or token for a private Git repository. Wire with a vault.get(...) expression.",
    ).optional(),
    depth: z.number().int().min(1).describe(
      "Number of commits to fetch, for a shallow clone.",
    ).optional(),
    revision: z.string().describe("Commit, branch or tag to check out.")
      .optional(),
    snapshotId: z.string().describe("ID of the snapshot to start from.")
      .optional(),
  }).superRefine((source, ctx) => {
    const needed = source.type === "snapshot" ? "snapshotId" : "url";
    const allowed = source.type === "git"
      ? ["type", "url", "username", "password", "depth", "revision"]
      : ["type", needed];
    if (source[needed] === undefined) {
      ctx.addIssue({
        code: "custom",
        path: [needed],
        message: "Required for type " + source.type,
      });
    }
    for (const [key, value] of Object.entries(source)) {
      if (value !== undefined && !allowed.includes(key)) {
        ctx.addIssue({
          code: "custom",
          path: [key],
          message: "Not for type " + source.type,
        });
      }
    }
  }).describe(
    "The source from which to initialize the sandbox filesystem. Can be a Git repository, a tarball URL, or an existing snapshot.",
  ).optional(),
  tags: z.record(z.string(), z.string().max(256)).describe(
    "Key-value tags to associate with the sandbox. Maximum 5 tags.",
  ).optional(),
  timeout: z.number().int().min(1000).describe(
    "Maximum duration in milliseconds that the sandbox can run before being automatically stopped. The default is 5 minutes. exec extends the session while a command runs.",
  ).optional(),
});

const RESOURCES = {
  state: {
    description:
      "A sandbox, with its routes and session unless it came from list",
    schema: z.looseObject({
      architecture: z.string().nullish(),
      createdAt: z.number().nullish(),
      credentials: z.looseObject({
        aiGateway: z.boolean().nullish(),
        npm: z.boolean().nullish(),
      }).nullish(),
      currentSessionId: z.string().nullish(),
      currentSnapshotId: z.string().nullish(),
      cwd: z.string().nullish(),
      expiresAt: z.number().nullish(),
      expiryNotificationLeadTime: z.number().nullish(),
      failoverRegions: z.array(z.string()).nullish(),
      image: z.string().nullish(),
      keepLastSnapshots: z.looseObject({
        count: z.number().nullish(),
        deleteEvicted: z.boolean().nullish(),
        expiration: z.number().nullish(),
      }).nullish(),
      memory: z.number().nullish(),
      mounts: z.record(z.string(), z.unknown()).nullish(),
      name: z.string().nullish(),
      networkId: z.string().nullish(),
      networkPolicy: z.looseObject({
        allowedCIDRs: z.array(z.string()).nullish(),
        allowedDomains: z.array(z.string()).nullish(),
        deniedCIDRs: z.array(z.string()).nullish(),
        mode: z.string().nullish(),
        s3Key: z.string().nullish(),
      }).nullish(),
      persistent: z.boolean().nullish(),
      region: z.string().nullish(),
      runtime: z.string().nullish(),
      snapshotExpiration: z.number().nullish(),
      status: z.string().nullish(),
      statusUpdatedAt: z.number().nullish(),
      tags: z.record(z.string(), z.unknown()).nullish(),
      timeout: z.number().nullish(),
      totalActiveCpuDurationMs: z.number().nullish(),
      totalDurationMs: z.number().nullish(),
      totalEgressBytes: z.number().nullish(),
      totalIngressBytes: z.number().nullish(),
      updatedAt: z.number().nullish(),
      vcpus: z.number().nullish(),
      workloadType: z.string().nullish(),
      routes: z.array(
        z.looseObject({
          port: z.number().nullish(),
          subdomain: z.string().nullish(),
          system: z.boolean().nullish(),
          url: z.string().nullish(),
        }),
      ).nullish(),
      session: z.looseObject({
        abortedAt: z.number().nullish(),
        activeCpuDurationMs: z.number().nullish(),
        architecture: z.string().nullish(),
        createdAt: z.number().nullish(),
        cwd: z.string().nullish(),
        duration: z.number().nullish(),
        id: z.string().nullish(),
        memory: z.number().nullish(),
        networkPolicy: z.looseObject({
          allowedCIDRs: z.array(z.string()).nullish(),
          allowedDomains: z.array(z.string()).nullish(),
          deniedCIDRs: z.array(z.string()).nullish(),
          forwardRules: z.array(
            z.looseObject({
              domain: z.string().nullish(),
              forwardURL: z.string().nullish(),
              matchDimensions: z.array(z.string()).nullish(),
            }),
          ).nullish(),
          injectionRules: z.array(
            z.looseObject({
              domain: z.string().nullish(),
              headerNames: z.array(z.string()).nullish(),
              matchDimensions: z.array(z.string()).nullish(),
            }),
          ).nullish(),
          mode: z.string().nullish(),
          responseRules: z.array(
            z.looseObject({
              domain: z.string().nullish(),
              matchDimensions: z.array(z.string()).nullish(),
              statusCode: z.number().nullish(),
            }),
          ).nullish(),
        }).nullish(),
        networkTransfer: z.looseObject({
          egress: z.number().nullish(),
          ingress: z.number().nullish(),
        }).nullish(),
        projectId: z.string().nullish(),
        region: z.string().nullish(),
        requestedAt: z.number().nullish(),
        requestedStopAt: z.number().nullish(),
        runtime: z.string().nullish(),
        snapshottedAt: z.number().nullish(),
        sourceSandboxName: z.string().nullish(),
        sourceSnapshotId: z.string().nullish(),
        startedAt: z.number().nullish(),
        status: z.string().nullish(),
        stoppedAt: z.number().nullish(),
        stopReason: z.string().nullish(),
        timeout: z.number().nullish(),
        updatedAt: z.number().nullish(),
        vcpus: z.number().nullish(),
        workloadType: z.string().nullish(),
      }).nullish(),
      existed: z.boolean().nullish(),
      deletedAt: z.string().nullish(),
    }),
    lifetime: "infinite",
    garbageCollection: 10,
  },
  exec: {
    description: "Output of the last command run in the sandbox",
    schema: z.looseObject({
      sandbox: z.string(),
      command_id: z.string(),
      exitCode: z.number(),
      stdout: z.string(),
      stderr: z.string(),
      truncated: z.boolean(),
      timedOut: z.boolean(),
      startedAt: z.string(),
      durationMs: z.number(),
    }),
    lifetime: "infinite",
    garbageCollection: 10,
  },
  file: {
    description: "The last file copied to or from the sandbox",
    schema: z.looseObject({
      sandbox: z.string(),
      direction: z.enum(["upload", "download"]),
      source: z.string(),
      destination: z.string(),
      size: z.number(),
      sha256: z.string(),
      copiedAt: z.string(),
    }),
    lifetime: "infinite",
    garbageCollection: 10,
  },
  snapshot: {
    description: "The last snapshot that the snapshot method took",
    schema: z.looseObject({
      sandbox: z.string(),
      architecture: z.string().nullish(),
      createdAt: z.number().nullish(),
      creationMethod: z.string().nullish(),
      expiresAt: z.number().nullish(),
      id: z.string().nullish(),
      lastUsedAt: z.number().nullish(),
      parentId: z.string().nullish(),
      region: z.string().nullish(),
      regions: z.array(z.string()).nullish(),
      sizeBytes: z.number().nullish(),
      sourceSessionId: z.string().nullish(),
      status: z.string().nullish(),
      updatedAt: z.number().nullish(),
      workloadType: z.string().nullish(),
    }),
    lifetime: "infinite",
    garbageCollection: 10,
  },
} as const;

/** Global arguments that each method sends to Vercel. */
const CREATE_SETTINGS = [
  "architecture",
  "credentials",
  "env",
  "expiryNotificationLeadTime",
  "failoverRegions",
  "image",
  "keepLastSnapshots",
  "mounts",
  "networkId",
  "networkPolicy",
  "persistent",
  "ports",
  "region",
  "resources",
  "snapshotExpiration",
  "source",
  "tags",
  "timeout",
];
const UPDATE_SETTINGS = [
  "env",
  "expiryNotificationLeadTime",
  "failoverRegions",
  "keepLastSnapshots",
  "mounts",
  "networkId",
  "networkPolicy",
  "persistent",
  "ports",
  "region",
  "resources",
  "snapshotExpiration",
  "tags",
  "timeout",
];
const FORK_SETTINGS = [
  "env",
  "expiryNotificationLeadTime",
  "failoverRegions",
  "image",
  "keepLastSnapshots",
  "mounts",
  "networkId",
  "networkPolicy",
  "persistent",
  "ports",
  "region",
  "resources",
  "snapshotExpiration",
  "tags",
  "timeout",
];

/** Swamp extension model for Vercel sandbox. Registered at `@swamp/vercel/sandboxes/sandbox`. */
export const model = {
  type: "@swamp/vercel/sandboxes/sandbox",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.28.2",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.28.3",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2027.01.01.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
  ],
  globalArguments: GlobalArgsSchema,
  resources: RESOURCES,
  methods: {
    create: {
      description:
        "Create the sandbox. Refuses a name that is already taken in the project",
      arguments: z.object({}),
      execute: (_args: any, context: any) =>
        createSandbox(context, CREATE_SETTINGS),
    },
    get: {
      description:
        "Read a sandbox and store it, without starting it; also adopts an existing one",
      arguments: z.object({
        name: z.string().describe(
          "Sandbox name; defaults to the name global argument.",
        ).optional(),
      }),
      execute: (args: any, context: any) => getSandbox(context, args),
    },
    sync: {
      description:
        "Refresh the stored sandbox, recording it as not_found when it is gone",
      arguments: z.object({}),
      execute: (_args: any, context: any) => syncSandbox(context),
    },
    list: {
      description: "Store every sandbox of the project",
      arguments: z.object({
        namePrefix: z.string().min(1).describe(
          "Only sandboxes whose name starts with this.",
        ).optional(),
        tag: z.string().regex(/^[^:]+:/).describe(
          "Only sandboxes with this tag, as key:value.",
        ).optional(),
        status: z.enum(["running", "stopping", "stopped"]).describe(
          "Only sandboxes in this state.",
        ).optional(),
      }),
      execute: (args: any, context: any) =>
        listAndStoreSandboxes(context, args),
    },
    update: {
      description:
        "Apply the settings that can change. The network policy, ports and tags take effect at once, the rest when the sandbox next starts",
      arguments: z.object({
        currentSnapshotId: z.string().max(128).describe(
          "Roll back: start next from this snapshot instead of the latest.",
        ).optional(),
      }),
      execute: (args: any, context: any) =>
        updateSandbox(context, args, UPDATE_SETTINGS),
    },
    delete: {
      description:
        "Stop and delete a sandbox. Its snapshots are kept unless asked",
      kind: "action",
      arguments: z.object({
        name: z.string().describe(
          "Sandbox name; defaults to the name global argument.",
        ).optional(),
        deleteSnapshots: z.boolean().default(false).describe(
          "Also delete its snapshots that no other sandbox uses. Vercel charges for the storage of those that stay, until they expire.",
        ),
      }),
      execute: (args: any, context: any) => deleteSandbox(context, args),
    },
    exec: {
      description:
        "Run a shell command in a sandbox and store its output, starting the sandbox if it is stopped",
      arguments: z.object({
        name: z.string().describe(
          "Sandbox name; defaults to the name global argument.",
        ).optional(),
        command: z.string().min(1).describe(
          "Command for sh. Vercel stores it, so pass secrets in commandEnv.",
        ),
        cwd: z.string().describe(
          "Directory to run in; defaults to the sandbox's working directory.",
        ).optional(),
        commandEnv: z.record(z.string(), z.string()).meta({ sensitive: true })
          .describe(
            "Environment variables for this command. Supply secret values with vault.get(...) expressions.",
          ).optional(),
        env: z.unknown().meta({ sensitive: true }).describe(
          "Renamed to commandEnv. Passing it is an error.",
        ).optional(),
        sudo: z.boolean().default(false).describe("Run as root."),
        okExitCodes: z.union([z.array(z.number().int()), z.literal("any")])
          .default([0]).describe(
            "Exit codes that do not fail the method, or any.",
          ),
        timeoutSeconds: z.number().positive().max(18000).default(600).describe(
          "When to kill the command. The session is extended while it runs, up to the longest your plan allows.",
        ),
        waitSeconds: z.number().min(0).max(3600).default(120).describe(
          "How long, in seconds, to wait for a sandbox that is starting or stopping.",
        ),
        maxOutputBytes: z.number().int().positive().max(8388608).default(
          1048576,
        ).describe("Output kept, for stdout and stderr each."),
      }),
      execute: (args: any, context: any) => execInSandbox(context, args),
    },
    upload: {
      description:
        "Copy a local file to a sandbox, replacing the destination once complete",
      arguments: z.object({
        name: z.string().describe(
          "Sandbox name; defaults to the name global argument.",
        ).optional(),
        source: z.string().min(1).describe("Local file, at most 100MB."),
        destination: z.string().min(1).describe(
          "File path in the sandbox; relative to its working directory unless absolute. The directory must exist.",
        ),
        mode: z.string().regex(/^[0-7]{3,4}$/).describe(
          "Octal file mode, e.g. 755. Without it a replaced file keeps its mode.",
        ).optional(),
        sudo: z.boolean().default(false).describe(
          "Write as root, for a path that the default user cannot write to.",
        ),
        waitSeconds: z.number().min(0).max(3600).default(120).describe(
          "How long, in seconds, to wait for a sandbox that is starting or stopping.",
        ),
      }),
      execute: (args: any, context: any) => uploadFile(context, args),
    },
    download: {
      description:
        "Copy a file from a sandbox to a local file, replacing it once complete",
      arguments: z.object({
        name: z.string().describe(
          "Sandbox name; defaults to the name global argument.",
        ).optional(),
        source: z.string().min(1).describe(
          "File path in the sandbox, at most 100MB; relative to its working directory unless absolute.",
        ),
        destination: z.string().min(1).describe(
          "Local file path; its directory must exist.",
        ),
        waitSeconds: z.number().min(0).max(3600).default(120).describe(
          "How long, in seconds, to wait for a sandbox that is starting or stopping.",
        ),
      }),
      execute: (args: any, context: any) => downloadFile(context, args),
    },
    stop: {
      description:
        "Stop a sandbox, which ends compute charges. A persistent one saves its files first",
      arguments: z.object({
        name: z.string().describe(
          "Sandbox name; defaults to the name global argument.",
        ).optional(),
        waitSeconds: z.number().min(0).max(3600).default(120).describe(
          "How long, in seconds, to wait for a sandbox that is starting or stopping.",
        ),
      }),
      execute: (args: any, context: any) => stopSandbox(context, args),
    },
    resume: {
      description: "Start a stopped sandbox from its latest snapshot",
      arguments: z.object({
        name: z.string().describe(
          "Sandbox name; defaults to the name global argument.",
        ).optional(),
        waitSeconds: z.number().min(0).max(3600).default(120).describe(
          "How long, in seconds, to wait for a sandbox that is starting or stopping.",
        ),
      }),
      execute: (args: any, context: any) => resumeSandbox(context, args),
    },
    extend_timeout: {
      description: "Give a running sandbox more time before Vercel stops it",
      arguments: z.object({
        name: z.string().describe(
          "Sandbox name; defaults to the name global argument.",
        ).optional(),
        duration: z.number().int().min(1000).describe(
          "Milliseconds to add to this session. The timeout setting stays as it is.",
        ),
      }),
      execute: (args: any, context: any) => extendTimeout(context, args),
    },
    snapshot: {
      description:
        "Save a sandbox's files as a snapshot that others can start from. Vercel stops the sandbox to do so",
      arguments: z.object({
        name: z.string().describe(
          "Sandbox name; defaults to the name global argument.",
        ).optional(),
        expiration: z.number().int().min(0).describe(
          "Milliseconds without use after which Vercel deletes the snapshot. 0 keeps it for good; the default is the setting of the sandbox, or else 7 days.",
        ).optional(),
        waitSeconds: z.number().min(0).max(3600).default(120).describe(
          "How long, in seconds, to wait for a sandbox that is starting or stopping.",
        ),
      }),
      execute: (args: any, context: any) => snapshotSandbox(context, args),
    },
    fork: {
      description:
        "Create a new sandbox from the settings and latest snapshot of another",
      arguments: z.object({
        name: z.string().describe(
          "Sandbox name; defaults to the name global argument.",
        ).optional(),
        newName: z.string().describe("Name for the new sandbox."),
        settings: z.strictObject({
          env: z.record(z.string(), z.string()).describe(
            "Default environment variables for the sandbox. These are inherited by all commands unless overridden. Supply secret values with vault.get(...) expressions; Vercel does not return them.",
          ).optional(),
          expiryNotificationLeadTime: z.number().int().min(60000).max(3600000)
            .describe(
              "How long before a session expires, in milliseconds, the `sandbox.session.expiring` webhook is sent. Defaults to the source sandbox setting.",
            ).optional(),
          failoverRegions: z.array(
            z.enum([
              "iad1",
              "sfo1",
              "cle1",
              "cdg1",
              "fra1",
              "arn1",
              "sin1",
              "pdx1",
              "lhr1",
              "icn1",
              "bom1",
              "cpt1",
              "dub1",
              "gru1",
              "hkg1",
              "syd1",
              "yul1",
              "hnd1",
              "kix1",
            ]),
          ).max(19).describe(
            "The regions the sandbox falls back to when it cannot be created in `region`.",
          ).optional(),
          image: z.string().max(255).describe(
            'Image to use for the sandbox. Such as "vercel/sandbox/node:24", or one of your own from the Vercel Container Registry. Vercel uses its universal Ubuntu image by default.',
          ).optional(),
          keepLastSnapshots: z.strictObject({
            count: z.number().int().min(1).max(10).describe(
              "Number of most recent snapshots to keep.",
            ),
            expiration: z.number().int().min(0).describe(
              "Expiration time in milliseconds for kept snapshots. Falls back to snapshotExpiration.",
            ).optional(),
            deleteEvicted: z.boolean().describe(
              "Whether to immediately delete evicted snapshots. Defaults to true.",
            ).optional(),
          }).nullable().describe(
            "Protect the N most recent snapshots with different expiration/deletion behavior. Persistent sandboxes default to keeping only the last snapshot (evicted snapshots are deleted). Set to null to disable the limit.",
          ).optional(),
          mounts: z.record(
            z.string(),
            z.strictObject({
              drive: z.string().max(64).describe(
                "Name of the drive to mount. The drive must already exist.",
              ),
              snapshot: z.string().max(64).describe(
                "Named snapshot from the drive to mount as read-only.",
              ).optional(),
              mode: z.enum(["snapshot", "read-write"]).optional(),
            }),
          ).describe(
            "List of drives to mount to the sandbox at the provided path.",
          ).optional(),
          networkId: z.string().max(255).nullable().describe(
            "The Connect network id for the target Secure Compute private network. null removes it.",
          ).optional(),
          networkPolicy: z.strictObject({
            mode: z.enum([
              "allow-all",
              "deny-all",
              "custom",
              "default-allow",
              "default-deny",
            ]).optional(),
            allowedDomains: z.array(z.string()).describe(
              "Domains the sandbox can connect to, for mode custom. *.example.com matches every subdomain.",
            ).optional(),
            allowedCIDRs: z.array(z.string()).describe(
              "Address ranges the sandbox can connect to, for mode custom.",
            ).optional(),
            deniedCIDRs: z.array(z.string()).describe(
              "Address ranges the sandbox cannot connect to, whatever else is allowed.",
            ).optional(),
            injectionRules: z.array(z.strictObject({
              domain: z.string(),
              headers: z.record(
                z.string(),
                z.string().meta({ sensitive: true }).describe(
                  "Must be one expression that reads a vault, such as ${{ 'Bearer ' + vault.get('my-vault', 'KEY') }}.",
                ),
              ),
              match: z.record(z.string(), z.unknown()).optional(),
            })).describe(
              "Headers Vercel adds to requests on their way out, so that code in the sandbox can use a service without its key.",
            ).optional(),
            allow: z.union([
              z.array(z.string()),
              z.record(
                z.string(),
                z.array(z.strictObject({
                  match: z.record(z.string(), z.unknown()).optional(),
                  transform: z.array(z.strictObject({
                    headers: z.record(
                      z.string(),
                      z.string().meta({ sensitive: true }).describe(
                        "Must be one expression that reads a vault, such as ${{ 'Bearer ' + vault.get('my-vault', 'KEY') }}.",
                      ),
                    ).optional(),
                  })).optional(),
                  forwardURL: z.string().optional(),
                  response: z.record(z.string(), z.unknown()).optional(),
                })),
              ),
            ]).describe(
              "Without mode: domains the sandbox can connect to, or the rules for each.",
            ).optional(),
            subnets: z.strictObject({
              allow: z.array(z.string()).optional(),
              deny: z.array(z.string()).optional(),
            }).describe("With allow: address ranges to allow or deny.")
              .optional(),
          }).refine(
            (policy) =>
              policy.mode === undefined
                ? policy.allow !== undefined || policy.subnets !== undefined
                : policy.allow === undefined && policy.subnets === undefined,
            {
              message: "Give either mode with its lists, or allow and subnets",
            },
          ).describe(
            'Network access policy for the sandbox. Controls which external hosts the sandbox can communicate with. Use "allow-all" mode to allow all traffic, "deny-all" to block all traffic or "custom" to provide specific rules.',
          ).optional(),
          persistent: z.boolean().describe(
            "Whether the sandbox persists its state across restarts via automatic snapshots. Defaults to the source sandbox setting.",
          ).optional(),
          ports: z.array(z.number().int().min(1024).max(65535)).max(15)
            .describe(
              "List of ports to expose from the sandbox. Each port will be accessible via a unique URL. Maximum of 15 ports can be exposed.",
            ).optional(),
          region: z.enum([
            "iad1",
            "sfo1",
            "cle1",
            "cdg1",
            "fra1",
            "arn1",
            "sin1",
            "pdx1",
            "lhr1",
            "icn1",
            "bom1",
            "cpt1",
            "dub1",
            "gru1",
            "hkg1",
            "syd1",
            "yul1",
            "hnd1",
            "kix1",
          ]).describe("The Vercel region in which to create the sandbox.")
            .optional(),
          resources: z.strictObject({
            vcpus: z.number().int().min(1).describe(
              "The number of virtual CPUs to allocate to the sandbox. Must be 1, or an even number.",
            ).optional(),
            memory: z.number().int().min(2048).describe(
              "The amount of memory in megabytes to allocate to the sandbox. Must equal vcpus * 2048.",
            ).optional(),
          }).describe("Resources to define the VM.").optional(),
          snapshotExpiration: z.number().int().min(0).describe(
            "Default snapshot expiration time in milliseconds. Defaults to 7 days. Set to 0 to disable expiration. When set, this value is used as the default expiration for all snapshots created for this sandbox.",
          ).optional(),
          tags: z.record(z.string(), z.string().max(256)).describe(
            "Key-value tags to associate with the sandbox. Maximum 5 tags.",
          ).optional(),
          timeout: z.number().int().min(1000).describe(
            "Maximum duration in milliseconds that the sandbox can run before being automatically stopped. The default is 5 minutes. exec extends the session while a command runs.",
          ).optional(),
        }).describe("Settings that differ from those of the original.")
          .optional(),
        env: z.unknown().describe(
          "Renamed to settings.env. Passing it is an error.",
        ).optional(),
        expiryNotificationLeadTime: z.unknown().describe(
          "Renamed to settings.expiryNotificationLeadTime. Passing it is an error.",
        ).optional(),
        failoverRegions: z.unknown().describe(
          "Renamed to settings.failoverRegions. Passing it is an error.",
        ).optional(),
        image: z.unknown().describe(
          "Renamed to settings.image. Passing it is an error.",
        ).optional(),
        keepLastSnapshots: z.unknown().describe(
          "Renamed to settings.keepLastSnapshots. Passing it is an error.",
        ).optional(),
        mounts: z.unknown().describe(
          "Renamed to settings.mounts. Passing it is an error.",
        ).optional(),
        networkId: z.unknown().describe(
          "Renamed to settings.networkId. Passing it is an error.",
        ).optional(),
        networkPolicy: z.unknown().meta({ sensitive: true }).describe(
          "Renamed to settings.networkPolicy. Passing it is an error.",
        ).optional(),
        persistent: z.unknown().describe(
          "Renamed to settings.persistent. Passing it is an error.",
        ).optional(),
        ports: z.unknown().describe(
          "Renamed to settings.ports. Passing it is an error.",
        ).optional(),
        region: z.unknown().describe(
          "Renamed to settings.region. Passing it is an error.",
        ).optional(),
        resources: z.unknown().describe(
          "Renamed to settings.resources. Passing it is an error.",
        ).optional(),
        snapshotExpiration: z.unknown().describe(
          "Renamed to settings.snapshotExpiration. Passing it is an error.",
        ).optional(),
        tags: z.unknown().describe(
          "Renamed to settings.tags. Passing it is an error.",
        ).optional(),
        timeout: z.unknown().describe(
          "Renamed to settings.timeout. Passing it is an error.",
        ).optional(),
      }),
      execute: (args: any, context: any) =>
        forkSandbox(context, args, FORK_SETTINGS),
    },
  },
};
