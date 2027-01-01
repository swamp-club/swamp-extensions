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

// Auto-generated extension model for @swamp/e2b/sandbox
// Do not edit manually. Re-generate with: deno task generate:e2b

// deno-lint-ignore-file no-explicit-any

/**
 * Swamp extension model for E2B sandboxes.
 *
 * An isolated Linux microVM. E2B knows sandboxes only by an ID, so the name
 * given here is kept in the sandbox's metadata. Every method that takes
 * `name` can act on any sandbox; without it they act on the one in the global
 * arguments.
 *
 * When its timeout is up, or after `pause`, a sandbox is saved. `exec`,
 * `upload`, `download`, `snapshot` and `fork` resume it when they need it.
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";
import { execInSandbox } from "./_lib/command.ts";
import { downloadFile, uploadFile } from "./_lib/files.ts";
import {
  createSandbox,
  deleteSandbox,
  forkSandbox,
  getSandbox,
  listAndStoreSandboxes,
  pauseSandbox,
  resumeSandbox,
  setRetention,
  setTimeoutOf,
  snapshotSandbox,
  syncSandbox,
  updateNetwork,
} from "./_lib/sandbox.ts";

const GlobalArgsSchema = z.object({
  apiKey: z.string().meta({ sensitive: true }).describe(
    "E2B API key. Defaults to the E2B_API_KEY environment variable. Wire with a vault.get(...) expression.",
  ).optional(),
  domain: z.string().regex(/^[A-Za-z0-9.-]+(:[0-9]+)?$/).describe(
    "Domain of a self-hosted E2B. Defaults to the E2B_DOMAIN environment variable, or else e2b.app.",
  ).optional(),
  name: z.string().max(128).regex(/^[a-zA-Z0-9_-]+$/).describe(
    "Name of the sandbox, unique among those of the API key. Kept in its metadata, since E2B gives sandboxes only an ID. Needed by create.",
  ).optional(),
  allow_internet_access: z.boolean().describe(
    "Allow sandbox to access the internet. When set to false, it behaves the same as specifying denyOut to 0.0.0.0/0 in the network config.",
  ).optional(),
  autoPause: z.boolean().describe(
    "Automatically pauses the sandbox after the timeout. On by default here, so that files outlive the timeout. false deletes the sandbox instead.",
  ).default(true),
  autoPauseMemory: z.boolean().describe(
    "Controls the snapshot kind taken when the sandbox auto-pauses on timeout (only relevant when autoPause is true). When false, the auto-pause drops the in-memory state and persists only the filesystem (a filesystem-only snapshot); resuming it cold-boots (reboots) the sandbox from disk. Such a snapshot cannot be auto-resumed by traffic and must be resumed explicitly, so it cannot be combined with autoResume. Defaults to true (full memory snapshot).",
  ).optional(),
  autoResume: z.strictObject({
    enabled: z.boolean().describe(
      "Auto-resume enabled flag for paused sandboxes. Default false.",
    ),
  }).describe("Auto-resume configuration for paused sandboxes.").optional(),
  cpuCount: z.number().int().min(1).describe(
    "Online vCPU target for the sandbox. Defaults to the template's cpuCount; at most its maxCpuCount (fixed-size templates accept only their cpuCount).",
  ).optional(),
  envVars: z.record(z.string(), z.string()).describe(
    "The sandbox's envVars. Supply secret values with vault.get(...) expressions; they are not stored in swamp's records.",
  ).optional(),
  iam: z.strictObject({
    tokens: z.record(
      z.string(),
      z.strictObject({
        audience: z.string().describe(
          "Audience of the workload token, stored exactly as provided.",
        ),
        tokenType: z.string().describe("Workload token type."),
      }),
    ).describe(
      "Named workload-token definitions, keyed by a caller-chosen token name.",
    ).optional(),
  }).describe(
    "Sandbox workload identity configuration. A non-empty, valid tokens map enables workload identity for the sandbox.",
  ).optional(),
  mcp: z.record(z.string(), z.unknown()).nullable().describe(
    "MCP configuration for the sandbox. Supply secret values with vault.get(...) expressions; they are not stored in swamp's records.",
  ).optional(),
  memoryMB: z.number().int().min(128).describe(
    "Memory for the sandbox in MiB. Defaults to the template's memoryMB; at most its maxMemoryMB, in steps of 128 MiB above memoryMB (templates without a maxMemoryMB accept only their memoryMB).",
  ).optional(),
  metadata: z.record(z.string(), z.string()).describe(
    "The sandbox's metadata. Labels to find the sandbox by. The key swamp-name is taken: it holds the name.",
  ).optional(),
  network: z.strictObject({
    allowPublicTraffic: z.boolean().nullable().describe(
      "Whether sandbox URLs accept traffic without the sandbox's traffic access token. When omitted or null on create, the project's default applies, which is true unless the project changed it.",
    ).optional(),
    exposeLocalhostPorts: z.boolean().nullable().describe(
      "Whether services listening only on loopback (127.0.0.1, localhost, ::1) inside the sandbox are reachable through sandbox URLs. Services listening on all interfaces are reachable either way. When omitted or null on create, the project's default applies, which is true unless the project changed it. A sandbox keeps the value it was created with through pause and resume. Setting it to false needs a template built with a recent envd: for an older template the create is refused until the template is rebuilt, and a project default of false does not apply, so its sandboxes keep exposing them.",
    ).optional(),
    allowOut: z.array(z.string()).describe(
      'List of allowed destinations for egress traffic. Each entry can be a CIDR block (e.g. "8.8.8.8/32"), a bare IP address (e.g. "8.8.8.8"), or a domain name (e.g. "example.com", "*.example.com"). Allowed entries always take precedence over denied entries. When allowOut contains a domain, the servers in dnsServers (8.8.8.8 by default) are also allowed.',
    ).optional(),
    denyOut: z.array(z.string()).describe(
      "List of denied CIDR blocks or IP addresses for egress traffic. Domain names are not supported for deny rules.",
    ).optional(),
    dnsServers: z.array(z.string()).max(10).describe(
      "DNS servers the sandbox can reach when allowOut contains a domain. Each entry must be an IPv4 address, and all traffic to it is allowed. Omit it to allow the default nameserver 8.8.8.8, or pass an empty list to allow none. This does not change the sandbox's /etc/resolv.conf.",
    ).optional(),
    egressProxy: z.strictObject({
      address: z.string().describe(
        'SOCKS5 proxy address in host:port format (e.g. "proxy.example.com:1080").',
      ),
      username: z.string().max(255).describe(
        "Optional SOCKS5 username (RFC 1929), max 255 bytes.",
      ).optional(),
      password: z.string().meta({ sensitive: true }).max(255).describe(
        "Wire with a vault.get(...) expression.",
      ).optional(),
      tls: z.strictObject({
        enabled: z.boolean().describe(
          "Connect to the proxy over TLS. When false, no other field in this object may be set.",
        ),
        serverName: z.string().max(253).describe(
          "Name to verify the proxy certificate against, and to send as SNI. Defaults to the host part of address. Set this only when the certificate does not match the address the proxy is reached at.",
        ).optional(),
        caCert: z.string().max(8192).describe(
          "One or more PEM-encoded certificates to verify the proxy against, for a proxy fronted by a private CA. These replace the system trust store, which is what is used when this is omitted. The system trust store depends on the host the orchestrator runs on, so set this to get the same verification everywhere.",
        ).optional(),
      }).nullable().describe(
        "TLS for the connection to the SOCKS5 proxy. The SOCKS5 negotiation and the tunneled traffic both run inside the TLS session, so the proxy credentials are not sent in the clear. This secures only the hop to the proxy; what the proxy does onward is its own concern. A half-close from the sandbox reaches the proxy as a TLS close_notify, not a TCP FIN, and a proxy that treats close_notify as a full close cuts the reply short.",
      ).optional(),
    }).nullable().describe(
      "SOCKS5 proxy for sandbox egress. Outbound TCP is tunneled through the proxy after allow/deny filtering; the sandbox is unaware. Domain-matched flows use remote DNS (ATYP=domain).",
    ).optional(),
    maskRequestHost: z.string().describe(
      "Specify host mask which will be used for all sandbox requests",
    ).optional(),
    httpsPorts: z.array(z.number().int().min(1).max(65535)).max(128).describe(
      "Sandbox ports that serve HTTPS rather than plaintext HTTP. Affects how the proxy reaches the service inside the sandbox; the public URL is HTTPS either way. Certificates are not verified, so self-signed ones work. The envd port (49983) cannot be listed.",
    ).optional(),
    rules: z.record(
      z.string(),
      z.array(z.strictObject({
        transform: z.strictObject({
          headers: z.record(
            z.string(),
            z.string().meta({ sensitive: true }).describe(
              "Must be one expression that reads a vault, such as ${{ 'Bearer ' + vault.get('my-vault', 'KEY') }}.",
            ),
          ).optional(),
        }).describe(
          "Transformations applied to matching egress requests before forwarding.",
        ).optional(),
      })),
    ).describe(
      'Per-domain transform rules applied to matching outbound HTTPS requests. Keys may be exact DNS names (for example, "api.example.com") or a leading wildcard (for example, "*.example.com"), and are normalized to lowercase on write. Wildcards match subdomains at any depth but not the apex domain; a bare "*" is invalid. Exact rules take precedence, followed by the longest matching wildcard suffix, and matching rule sets are not merged. Broad wildcards such as "*.com" are allowed and may expose transformed credentials to every matching destination the sandbox contacts. Rules do not grant network access; configure allowOut separately to permit the destination.',
    ).optional(),
  }).describe(
    "The sandbox's network. Rules are not part of a snapshot, so a sandbox made from one needs them again.",
  ).optional(),
  pausedRetentionSeconds: z.number().int().min(3600).max(3153600000).nullable()
    .describe(
      "Seconds a paused sandbox may stay unused before it is deleted, from 1 hour to 100 years. The clock restarts every time a run of the sandbox ends, by pause or by kill. Null means the sandbox is never deleted automatically. The default here is 7 days.",
    ).default(604800),
  templateID: z.string().describe(
    'Identifier of the required template. Name or ID of a template, with a tag if you like ("my-template:v2"), or the ID of a snapshot such as "abc123:default".',
  ).default("base"),
  timeout: z.number().int().min(1).describe(
    "Time to live for the sandbox in seconds. The default here is 300. exec gives the sandbox more time while a command runs.",
  ).default(300),
  volumeMounts: z.array(
    z.strictObject({
      name: z.string().describe("Name of the volume"),
      path: z.string().describe("Path of the volume"),
    }),
  ).describe(
    "The sandbox's volumeMounts. Volumes to mount, each by its name and the directory for it. Fixed once the sandbox exists, and not part of a snapshot.",
  ).optional(),
});

const RESOURCES = {
  state: {
    description: "A sandbox",
    schema: z.looseObject({
      name: z.string(),
      templateID: z.string().nullish(),
      alias: z.string().nullish(),
      sandboxID: z.string().nullish(),
      startedAt: z.string().nullish(),
      endAt: z.string().nullish(),
      envdVersion: z.string().nullish(),
      envdUnresponsiveAtPause: z.boolean().nullish(),
      allowInternetAccess: z.boolean().nullish(),
      domain: z.string().nullish(),
      cpuCount: z.number().nullish(),
      maxCpuCount: z.number().nullish(),
      memoryMB: z.number().nullish(),
      maxMemoryMB: z.number().nullish(),
      diskSizeMB: z.number().nullish(),
      metadata: z.record(z.string(), z.unknown()).nullish(),
      state: z.string().nullish(),
      network: z.looseObject({
        allowPublicTraffic: z.boolean().nullish(),
        exposeLocalhostPorts: z.boolean().nullish(),
        allowOut: z.array(z.string()).nullish(),
        denyOut: z.array(z.string()).nullish(),
        dnsServers: z.array(z.string()).nullish(),
        egressProxy: z.looseObject({
          address: z.string().nullish(),
          username: z.string().nullish(),
          password: z.string().nullish(),
          tls: z.looseObject({
            enabled: z.boolean().nullish(),
            serverName: z.string().nullish(),
            caCert: z.string().nullish(),
          }).nullish(),
        }).nullish(),
        maskRequestHost: z.string().nullish(),
        httpsPorts: z.array(z.number()).nullish(),
        rules: z.record(z.string(), z.unknown()).nullish(),
      }).nullish(),
      lifecycle: z.looseObject({
        autoResume: z.boolean().nullish(),
        onTimeout: z.string().nullish(),
      }).nullish(),
      pauseMode: z.string().nullish(),
      pausedRetentionSeconds: z.number().nullish(),
      expiresAt: z.string().nullish(),
      volumeMounts: z.array(
        z.looseObject({
          name: z.string().nullish(),
          path: z.string().nullish(),
        }),
      ).nullish(),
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
      sandboxID: z.string(),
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
      sandboxID: z.string(),
      snapshotID: z.string().nullish(),
      names: z.array(z.string()).nullish(),
    }),
    lifetime: "infinite",
    garbageCollection: 10,
  },
} as const;

/** Global arguments that are sent to E2B. */
const CREATE_SETTINGS = [
  "allow_internet_access",
  "autoPause",
  "autoPauseMemory",
  "autoResume",
  "cpuCount",
  "envVars",
  "iam",
  "mcp",
  "memoryMB",
  "metadata",
  "network",
  "pausedRetentionSeconds",
  "templateID",
  "timeout",
  "volumeMounts",
];
const NETWORK_SETTINGS = [
  "allowOut",
  "allow_internet_access",
  "denyOut",
  "dnsServers",
  "egressProxy",
  "rules",
];

/** Swamp extension model for E2B sandbox. Registered at `@swamp/e2b/sandbox`. */
export const model = {
  type: "@swamp/e2b/sandbox",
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
      toVersion: "2026.12.28.4",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.28.5",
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
      description: "Create the sandbox. Refuses a name that is already taken",
      arguments: z.object({}),
      execute: (_args: any, context: any) =>
        createSandbox(context, CREATE_SETTINGS),
    },
    get: {
      description:
        "Read a sandbox and store it, without resuming it; also adopts an existing one",
      arguments: z.object({
        name: z.string().describe(
          "Sandbox name, or the E2B ID of a sandbox without one; defaults to the name global argument.",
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
      description:
        "Store every sandbox that the API key can see, running or paused",
      arguments: z.object({
        state: z.enum(["running", "paused"]).describe(
          "Only sandboxes in this state.",
        ).optional(),
        withMetadata: z.record(z.string(), z.string()).describe(
          "Only sandboxes with all of these metadata values.",
        ).optional(),
        metadata: z.unknown().describe(
          "Renamed to withMetadata. Passing it is an error.",
        ).optional(),
      }),
      execute: (args: any, context: any) =>
        listAndStoreSandboxes(context, args),
    },
    delete: {
      description:
        "Delete a sandbox, running or paused. Snapshots taken of it are kept unless asked",
      kind: "action",
      arguments: z.object({
        name: z.string().describe(
          "Sandbox name, or the E2B ID of a sandbox without one; defaults to the name global argument.",
        ).optional(),
        deleteSnapshots: z.boolean().default(false).describe(
          "Also delete the snapshots taken of it. Fails for one that another sandbox was made from.",
        ),
      }),
      execute: (args: any, context: any) => deleteSandbox(context, args),
    },
    exec: {
      description:
        "Run a shell command in a sandbox and store its output, resuming the sandbox if it is paused",
      arguments: z.object({
        name: z.string().describe(
          "Sandbox name, or the E2B ID of a sandbox without one; defaults to the name global argument.",
        ).optional(),
        command: z.string().min(1).describe(
          "Command for sh. Pass secrets in env.",
        ),
        cwd: z.string().describe(
          "Directory to run in; defaults to the user's home directory.",
        ).optional(),
        env: z.record(z.string(), z.string()).meta({ sensitive: true })
          .describe(
            "Environment variables for this command. Supply secret values with vault.get(...) expressions.",
          ).optional(),
        sudo: z.boolean().default(false).describe("Run as root."),
        okExitCodes: z.union([z.array(z.number().int()), z.literal("any")])
          .default([0]).describe(
            "Exit codes that do not fail the method, or any.",
          ),
        timeoutSeconds: z.number().positive().max(86400).default(600).describe(
          "When to kill the command. The sandbox gets more time while it runs, up to the longest your plan allows.",
        ),
        waitSeconds: z.number().min(0).max(3600).default(120).describe(
          "How long, in seconds, to wait for a sandbox that is pausing or resuming.",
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
          "Sandbox name, or the E2B ID of a sandbox without one; defaults to the name global argument.",
        ).optional(),
        source: z.string().min(1).describe("Local file, at most 100MB."),
        destination: z.string().min(1).describe(
          "File path in the sandbox; relative to the user's home directory unless absolute. The directory must exist.",
        ),
        mode: z.string().regex(/^[0-7]{3,4}$/).describe(
          "Octal file mode, e.g. 755. Without it a replaced file keeps its mode.",
        ).optional(),
        sudo: z.boolean().default(false).describe(
          "Write as root, for a path that the default user cannot write to.",
        ),
        waitSeconds: z.number().min(0).max(3600).default(120).describe(
          "How long, in seconds, to wait for a sandbox that is pausing or resuming.",
        ),
      }),
      execute: (args: any, context: any) => uploadFile(context, args),
    },
    download: {
      description:
        "Copy a file from a sandbox to a local file, replacing it once complete",
      arguments: z.object({
        name: z.string().describe(
          "Sandbox name, or the E2B ID of a sandbox without one; defaults to the name global argument.",
        ).optional(),
        source: z.string().min(1).describe(
          "File path in the sandbox, at most 100MB; relative to the user's home directory unless absolute.",
        ),
        destination: z.string().min(1).describe(
          "Local file path; its directory must exist.",
        ),
        sudo: z.boolean().default(false).describe(
          "Read as root, for a file that the default user cannot read.",
        ),
        waitSeconds: z.number().min(0).max(3600).default(120).describe(
          "How long, in seconds, to wait for a sandbox that is pausing or resuming.",
        ),
      }),
      execute: (args: any, context: any) => downloadFile(context, args),
    },
    pause: {
      description:
        "Save a sandbox and stop it, which ends compute charges. It can be resumed until its retention is up",
      arguments: z.object({
        name: z.string().describe(
          "Sandbox name, or the E2B ID of a sandbox without one; defaults to the name global argument.",
        ).optional(),
        memory: z.boolean().default(true).describe(
          "Also save the memory, so that programs go on where they were. false saves only the files, and the sandbox starts afresh from them.",
        ),
        waitSeconds: z.number().min(0).max(3600).default(120).describe(
          "How long, in seconds, to wait for a sandbox that is pausing or resuming.",
        ),
      }),
      execute: (args: any, context: any) => pauseSandbox(context, args),
    },
    resume: {
      description: "Resume a paused sandbox, for as long as its timeout says",
      arguments: z.object({
        name: z.string().describe(
          "Sandbox name, or the E2B ID of a sandbox without one; defaults to the name global argument.",
        ).optional(),
        waitSeconds: z.number().min(0).max(3600).default(120).describe(
          "How long, in seconds, to wait for a sandbox that is pausing or resuming.",
        ),
      }),
      execute: (args: any, context: any) => resumeSandbox(context, args),
    },
    set_timeout: {
      description:
        "Set how long a running sandbox still runs, longer or shorter than now",
      arguments: z.object({
        name: z.string().describe(
          "Sandbox name, or the E2B ID of a sandbox without one; defaults to the name global argument.",
        ).optional(),
        timeout: z.number().int().min(1).describe(
          "Seconds from now until it is paused or deleted. Defaults to the timeout global argument, which stays as it is.",
        ),
      }),
      execute: (args: any, context: any) => setTimeoutOf(context, args),
    },
    set_retention: {
      description:
        "Set how long E2B keeps a paused sandbox that nothing uses. For one that is paused, the time starts again",
      arguments: z.object({
        name: z.string().describe(
          "Sandbox name, or the E2B ID of a sandbox without one; defaults to the name global argument.",
        ).optional(),
        pausedRetentionSeconds: z.number().int().min(3600).max(3153600000)
          .nullable().describe(
            "Seconds, from 1 hour. null keeps it until it is deleted. Defaults to the pausedRetentionSeconds global argument.",
          ),
      }),
      execute: (args: any, context: any) => setRetention(context, args),
    },
    update_network: {
      description:
        "Replace the network rules of the running sandbox with those in the global arguments, at once",
      arguments: z.object({}),
      execute: (_args: any, context: any) =>
        updateNetwork(context, NETWORK_SETTINGS),
    },
    snapshot: {
      description:
        "Save a sandbox as a snapshot that others can start from. The sandbox goes on running, and is resumed first if it is paused",
      arguments: z.object({
        name: z.string().describe(
          "Sandbox name, or the E2B ID of a sandbox without one; defaults to the name global argument.",
        ).optional(),
        snapshotName: z.string().min(1).describe(
          "Name for the snapshot. One with this name that exists is replaced.",
        ).optional(),
        memory: z.boolean().default(true).describe(
          "Also save the memory and running programs. false saves only the files, which is smaller.",
        ),
        waitSeconds: z.number().min(0).max(3600).default(120).describe(
          "How long, in seconds, to wait for a sandbox that is pausing or resuming.",
        ),
      }),
      execute: (args: any, context: any) => snapshotSandbox(context, args),
    },
    fork: {
      description:
        "Start a copy of a sandbox, with its files, programs and network rules. The snapshot made for it is deleted with the copy",
      arguments: z.object({
        name: z.string().describe(
          "Sandbox name, or the E2B ID of a sandbox without one; defaults to the name global argument.",
        ).optional(),
        newName: z.string().describe("Name for the new sandbox."),
        memory: z.boolean().default(true).describe(
          "Also copy the memory and running programs. false copies only the files.",
        ),
        waitSeconds: z.number().min(0).max(3600).default(120).describe(
          "How long, in seconds, to wait for a sandbox that is pausing or resuming.",
        ),
      }),
      execute: (args: any, context: any) =>
        forkSandbox(context, args, CREATE_SETTINGS),
    },
  },
};
