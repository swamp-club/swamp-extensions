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

// Auto-generated extension model for @swamp/exe-dev/vm
// Do not edit manually. Re-generate with: deno task generate:exe-dev

// deno-lint-ignore-file no-explicit-any

/**
 * Swamp extension model for exe.dev VM.
 *
 * A persistent Linux VM. Its name identifies it, so every method that
 * takes `name` can act on any VM the token sees; without it they act on
 * the VM named by the global arguments.
 *
 * `update` applies `cpu`, `memory`, `disk`, `egress`, `comment` and
 * `tags`. The other global arguments only matter to `create`.
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";
import type { FlagArg } from "./_lib/exe_dev.ts";
import {
  copyVm,
  createVm,
  deleteVm,
  execOnVm,
  getVm,
  installShelley,
  listAndStore,
  powerVm,
  renameVm,
  statVm,
  syncVm,
  updateVm,
} from "./_lib/vm.ts";
import { downloadFile, uploadFile } from "./_lib/files.ts";

const GlobalArgsSchema = z.object({
  comment: z.string().describe("Short note about the VM (max 200 bytes).")
    .optional(),
  cpu: z.number().positive().describe("Number of CPUs (default 2).").optional(),
  disk: z.string().describe("Disk size (e.g., 20, 20GB, 50G).").optional(),
  egress: z.enum(["integrations", "all"]).describe(
    "Egress policy: integrations or all (default all).",
  ).optional(),
  env: z.record(z.string(), z.string()).describe(
    "Environment variables. Supply secret values with vault.get(...) expressions.",
  ).optional(),
  image: z.string().describe("Container image (default: exeuntu).").optional(),
  integrations: z.array(z.string().min(1)).describe(
    "Names of the integrations to attach.",
  ).optional(),
  memory: z.string().describe("Memory allocation (e.g., 4, 4GB, 8G).")
    .optional(),
  name: z.string().describe("VM name, needed by create.").optional(),
  noEmail: z.boolean().describe("Do not send email notification.").optional(),
  noPool: z.boolean().describe(
    "Use ordinary placement (not available on plans that place new VMs in pools).",
  ).optional(),
  pool: z.string().describe(
    "Create the VM in one of your team's pools (see 'pool list').",
  ).optional(),
  prompt: z.string().describe(
    "Initial prompt to send to Shelley after VM creation (requires an image with Shelley, like exeuntu).",
  ).optional(),
  registryAuth: z.string().meta({ sensitive: true }).describe(
    "Credentials for a private container registry, as USERNAME:PASSWORD, for the registry hosting image. Wire with a vault.get(...) expression.",
  ).optional(),
  setupScript: z.string().describe("Script to run on first boot (max 10KiB).")
    .optional(),
  standalone: z.boolean().describe(
    "Create a standalone VM with its own reserved capacity (requires a plan with standalone VMs and team approval).",
  ).optional(),
  tags: z.array(z.string().min(1)).describe("Tags on the VM.").optional(),
  token: z.string().meta({ sensitive: true }).describe(
    "exe.dev API token. Overrides the EXE_TOKEN environment variable. Wire with a vault.get(...) expression.",
  ).optional(),
  baseUrl: z.string().describe(
    "exe.dev URL. Defaults to EXE_BASE_URL, then https://exe.dev.",
  ).optional(),
});

const InputsSchema = z.object({});

const CREATE_FLAGS: FlagArg[] = [
  { arg: "comment", flag: "comment", kind: "string" },
  { arg: "cpu", flag: "cpu", kind: "number" },
  { arg: "disk", flag: "disk", kind: "string" },
  { arg: "egress", flag: "egress", kind: "string" },
  { arg: "env", flag: "env", kind: "env", secret: true },
  { arg: "image", flag: "image", kind: "string" },
  { arg: "integrations", flag: "integration", kind: "repeated" },
  { arg: "memory", flag: "memory", kind: "string" },
  { arg: "name", flag: "name", kind: "string" },
  { arg: "noEmail", flag: "no-email", kind: "bool" },
  { arg: "noPool", flag: "no-pool", kind: "bool" },
  { arg: "pool", flag: "pool", kind: "string" },
  { arg: "prompt", flag: "prompt", kind: "string", secret: true },
  { arg: "registryAuth", flag: "registry-auth", kind: "string", secret: true },
  { arg: "setupScript", flag: "setup-script", kind: "string", secret: true },
  { arg: "standalone", flag: "standalone", kind: "bool" },
  { arg: "tags", flag: "tag", kind: "repeated" },
];

const COPY_FLAGS: FlagArg[] = [
  { arg: "copyTags", flag: "copy-tags", kind: "bool" },
  { arg: "cpu", flag: "cpu", kind: "number" },
  { arg: "disk", flag: "disk", kind: "string" },
  { arg: "egress", flag: "egress", kind: "string" },
  { arg: "memory", flag: "memory", kind: "string" },
  { arg: "pool", flag: "pool", kind: "string" },
  { arg: "standalone", flag: "standalone", kind: "bool" },
];

const STAT_FLAGS: FlagArg[] = [
  { arg: "range", flag: "range", kind: "string" },
];

const ExecSchema = z.object({
  vm_name: z.string(),
  exitCode: z.number(),
  stdout: z.string(),
  stderr: z.string(),
  truncated: z.boolean().describe(
    "Output went past maxOutputBytes and the rest was dropped",
  ),
  startedAt: z.string(),
  durationMs: z.number(),
});

const FileSchema = z.object({
  vm_name: z.string(),
  direction: z.enum(["upload", "download"]),
  source: z.string(),
  destination: z.string(),
  size: z.number(),
  sha256: z.string(),
  copiedAt: z.string(),
});

const StateSchema = z.object({
  "vm_name": z.string().optional(),
  "ssh_dest": z.string().optional(),
  "https_url": z.string().optional(),
  "status": z.string().optional(),
  "region": z.string().optional(),
  "region_display": z.string().optional(),
  "tags": z.array(z.string()).describe("Absent when the VM has no tags.")
    .optional(),
  "comment": z.string().describe("The VM's comment, if it has one.").optional(),
  "created_at": z.string().describe(
    "When the VM was created, in RFC 3339 format.",
  ).optional(),
  "egress_policy": z.string().describe("Absent from VMs you do not own.")
    .optional(),
  "create_error": z.string().describe(
    "A setup step that failed after the VM was created",
  ).optional(),
  "existed": z.boolean().optional(),
  "renamedTo": z.string().optional(),
  "deletedAt": z.string().optional(),
}).passthrough();

/** Swamp extension model for exe.dev VM. Registered at `@swamp/exe-dev/vm`. */
export const model = {
  type: "@swamp/exe-dev/vm",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.27.2",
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
  inputsSchema: InputsSchema,
  resources: {
    state: {
      description: "The VM",
      schema: StateSchema,
      lifetime: "infinite",
      garbageCollection: 10,
    },
    resize: {
      description:
        "What the last resize changed, and whether the VM must restart",
      schema: z.object({
        "vm_name": z.string().optional(),
        "restart_required": z.boolean().describe(
          "Whether the VM must restart to take on its new size: memory, or vCPUs that could not be added while it runs, or a grown disk, whose filesystem grows at boot. With --memory or --cpu this includes such a change from an earlier resize still waiting for a restart. False for a stopped VM, which starts with its new size.",
        ).optional(),
        "old_memory": z.number().describe("With --memory or --cpu.").optional(),
        "new_memory": z.number().optional(),
        "old_cpus": z.number().optional(),
        "new_cpus": z.number().optional(),
        "disk_old_bytes": z.number().describe(
          "With --disk within the self-serve limit: the disk has grown.",
        ).optional(),
        "disk_new_bytes": z.number().optional(),
        "disk_resize_pending_approval": z.boolean().describe(
          "With --disk above the self-serve limit: support must approve the size, and the disk stays at disk_capacity_bytes until then.",
        ).optional(),
        "disk_capacity_bytes": z.number().optional(),
        "requested_disk_bytes": z.number().optional(),
        "self_serve_max_disk_bytes": z.number().optional(),
        "approval_max_disk_bytes": z.number().optional(),
        "approval_reasons": z.array(z.string()).describe(
          'Why approval is needed: "per_vm" (the VM\'s limit) or "host".',
        ).optional(),
        "disk_resize_request": z.object({
          "status": z.string().optional(),
          "requested_disk_bytes": z.number().optional(),
          "requested_at": z.string().describe("RFC 3339.").optional(),
          "resolved_at": z.string().describe("RFC 3339; absent while pending.")
            .optional(),
        }).passthrough().optional(),
      }).passthrough(),
      lifetime: "infinite",
      garbageCollection: 10,
    },
    stat: {
      description: "Usage samples",
      schema: z.object({
        "name": z.string().optional(),
        "status": z.string().optional(),
        "range": z.string().describe('The window the points cover, e.g. "24h".')
          .optional(),
        "points": z.array(
          z.object({
            "timestamp": z.string().optional(),
            "vm_name": z.string().optional(),
            "cpu_cores": z.number().optional(),
            "cpu_nominal": z.number().optional(),
            "mem_used_bytes": z.number().optional(),
            "mem_total_bytes": z.number().optional(),
            "disk_size_gb": z.number().optional(),
            "disk_used_gb": z.number().optional(),
            "disk_logical_used_gb": z.number().optional(),
            "fs_used_gb": z.number().optional(),
            "fs_total_gb": z.number().optional(),
            "fs_free_gb": z.number().optional(),
            "fs_available_gb": z.number().optional(),
            "network_tx_mbps": z.number().optional(),
            "network_rx_mbps": z.number().optional(),
            "io_read_mbps": z.number().optional(),
            "io_write_mbps": z.number().optional(),
          }).passthrough(),
        ).nullable().describe(
          "Usage samples, or null if there are none yet (e.g. a new VM).",
        ).optional(),
      }).passthrough(),
      lifetime: "infinite",
      garbageCollection: 10,
    },
    exec: {
      description: "Output of the last exec",
      schema: ExecSchema,
      lifetime: "infinite",
      garbageCollection: 10,
    },
    file: {
      description: "The last file copied to or from the VM",
      schema: FileSchema,
      lifetime: "infinite",
      garbageCollection: 10,
    },
    shelley: {
      description: "What the last install_shelley did",
      schema: z.object({
        "vm_name": z.string().optional(),
        "status": z.string().optional(),
        "backup": z.string().describe(
          "Where any previous binary was backed up to; reported even if there was none.",
        ).optional(),
        "error": z.string().optional(),
        "message": z.string().optional(),
        "download_url": z.string().optional(),
        "arch": z.string().optional(),
      }).passthrough(),
      lifetime: "infinite",
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description: "Create the VM. Refuses a name that is already taken",
      arguments: z.object({}),
      execute: (_args: any, context: any) => createVm(context, CREATE_FLAGS),
    },
    get: {
      description: "Read a VM and store it; also adopts an existing one",
      arguments: z.object({
        name: z.string().describe(
          "VM name; defaults to the name global argument.",
        ).optional(),
      }),
      execute: (args: any, context: any) => getVm(context, args),
    },
    sync: {
      description:
        "Refresh the stored VM, recording it as not_found when it is gone",
      arguments: z.object({}),
      execute: (_args: any, context: any) => syncVm(context),
    },
    list: {
      description: "Store every VM the token sees",
      arguments: z.object({
        pattern: z.string().describe("Name or pattern, such as web-*.")
          .optional(),
      }),
      execute: (args: any, context: any) => listAndStore(context, args),
    },
    update: {
      description:
        "Apply size, egress, comment and tags. Tags not listed are removed",
      arguments: z.object({
        restart: z.boolean().describe(
          "Restart the VM when its new size needs it.",
        ).optional(),
      }),
      execute: (args: any, context: any) => updateVm(context, args),
    },
    delete: {
      description: "Delete a VM and its disk",
      kind: "action",
      arguments: z.object({
        name: z.string().describe(
          "VM name; defaults to the name global argument.",
        ).optional(),
      }),
      execute: (args: any, context: any) => deleteVm(context, args),
    },
    copy: {
      description: "Copy a VM, disk included, to a new name",
      arguments: z.object({
        name: z.string().describe(
          "VM name; defaults to the name global argument.",
        ).optional(),
        newName: z.string().describe("Name of the copy."),
        copyTags: z.boolean().describe(
          "Copy tags from source VM (default: true).",
        ).optional(),
        cpu: z.number().positive().describe("Number of CPUs (default 2).")
          .optional(),
        disk: z.string().describe("Disk size (e.g., 20, 20GB, 50G).")
          .optional(),
        egress: z.enum(["integrations", "all"]).describe(
          "Egress policy: integrations or all (default source policy).",
        ).optional(),
        memory: z.string().describe("Memory allocation (e.g., 4, 4GB, 8G).")
          .optional(),
        pool: z.string().describe(
          "Create the copy in one of your team's pools (see 'pool list').",
        ).optional(),
        standalone: z.boolean().describe(
          "Create the copy as a standalone VM with its own reserved capacity (requires a plan with standalone VMs and team approval).",
        ).optional(),
      }),
      execute: (args: any, context: any) => copyVm(context, args, COPY_FLAGS),
    },
    rename: {
      description: "Rename a VM",
      arguments: z.object({
        name: z.string().describe(
          "VM name; defaults to the name global argument.",
        ).optional(),
        newName: z.string().describe("The new name."),
      }),
      execute: (args: any, context: any) => renameVm(context, args),
    },
    pause: {
      description: "Save a VM's memory to disk and free its CPU and memory",
      arguments: z.object({
        name: z.string().describe(
          "VM name; defaults to the name global argument.",
        ).optional(),
      }),
      execute: (args: any, context: any) => powerVm(context, args, "pause"),
    },
    resume: {
      description: "Resume a paused VM",
      arguments: z.object({
        name: z.string().describe(
          "VM name; defaults to the name global argument.",
        ).optional(),
      }),
      execute: (args: any, context: any) => powerVm(context, args, "resume"),
    },
    restart: {
      description: "Restart a VM",
      arguments: z.object({
        name: z.string().describe(
          "VM name; defaults to the name global argument.",
        ).optional(),
      }),
      execute: (args: any, context: any) => powerVm(context, args, "restart"),
    },
    stat: {
      description: "Store a VM's CPU, memory, disk and network usage",
      arguments: z.object({
        name: z.string().describe(
          "VM name; defaults to the name global argument.",
        ).optional(),
        range: z.string().describe(
          "Time range: 24h, 7d, or 30d (default: 24h).",
        ).optional(),
      }),
      execute: (args: any, context: any) => statVm(context, args, STAT_FLAGS),
    },
    exec: {
      description: "Run a shell command on a VM and store its output",
      arguments: z.object({
        name: z.string().describe(
          "VM name; defaults to the name global argument.",
        ).optional(),
        command: z.string().min(1).describe("Shell command, at most 64KB."),
        okExitCodes: z.union([z.array(z.number().int()), z.literal("any")])
          .default([0]).describe(
            "Exit codes that do not fail the method, or any.",
          ),
        timeoutSeconds: z.number().positive().max(86400).default(600).describe(
          "How long to wait for the command. It may keep running on the VM afterwards; to bound it there, run it under timeout.",
        ),
        waitSeconds: z.number().min(0).max(3600).default(60).describe(
          "How long to wait for a VM that is still booting.",
        ),
        maxOutputBytes: z.number().int().positive().max(8388608).default(
          1048576,
        ).describe("Output kept, for stdout and stderr each."),
      }),
      execute: (args: any, context: any) => execOnVm(context, args),
    },
    upload: {
      description:
        "Copy a local file to a VM, replacing the destination once complete",
      arguments: z.object({
        name: z.string().describe(
          "VM name; defaults to the name global argument.",
        ).optional(),
        source: z.string().min(1).describe("Local file, at most 100MB."),
        destination: z.string().min(1).describe(
          "File path on the VM; relative to the home directory unless absolute.",
        ),
        mode: z.string().regex(/^[0-7]{3,4}$/).describe(
          "Octal file mode, e.g. 755. Without it a replaced file keeps its mode.",
        ).optional(),
        waitSeconds: z.number().min(0).max(3600).default(60).describe(
          "How long to wait for a VM that is still booting.",
        ),
      }),
      execute: (args: any, context: any) => uploadFile(context, args),
    },
    download: {
      description:
        "Copy a file from a VM to a local file, replacing it once complete",
      arguments: z.object({
        name: z.string().describe(
          "VM name; defaults to the name global argument.",
        ).optional(),
        source: z.string().min(1).describe(
          "File path on the VM, at most 100MB; relative to the home directory unless absolute.",
        ),
        destination: z.string().min(1).describe(
          "Local file path; its directory must exist.",
        ),
        waitSeconds: z.number().min(0).max(3600).default(60).describe(
          "How long to wait for a VM that is still booting.",
        ),
      }),
      execute: (args: any, context: any) => downloadFile(context, args),
    },
    install_shelley: {
      description:
        "Install or upgrade Shelley, exe.dev's coding agent, on a VM",
      arguments: z.object({
        name: z.string().describe(
          "VM name; defaults to the name global argument.",
        ).optional(),
      }),
      execute: (args: any, context: any) => installShelley(context, args),
    },
  },
};
