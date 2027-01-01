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

// Auto-generated extension model for @swamp/exe-dev/backup
// Do not edit manually. Re-generate with: deno task generate:exe-dev

// deno-lint-ignore-file no-explicit-any

/**
 * Swamp extension model for backups of an exe.dev VM.
 *
 * Copies of a VM's disk in an S3 bucket of yours, and new VMs made from
 * them. exe.dev reaches the bucket through an integration, so this model
 * never sees its keys.
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";
import {
  createBackup,
  getJob,
  listAndStoreBackups,
  restoreBackup,
  vacuumBackups,
} from "./_lib/backup.ts";

const GlobalArgsSchema = z.object({
  vm: z.string().describe("Name of the VM to back up.").optional(),
  bucket: z.string().describe(
    "S3 bucket to keep backups in, optionally with a prefix: bucket/prefix.",
  ).optional(),
  integration: z.string().describe(
    "Name of the exe.dev integration, of type s3 or wif, that can use the bucket.",
  ).optional(),
  freeze: z.boolean().describe(
    "Pause writes in the VM while its disk is snapshotted, for a cleaner backup.",
  ).optional(),
  token: z.string().meta({ sensitive: true }).describe(
    "exe.dev API token. Overrides the EXE_TOKEN environment variable. Wire with a vault.get(...) expression.",
  ).optional(),
  baseUrl: z.string().describe(
    "exe.dev URL. Defaults to EXE_BASE_URL, then https://exe.dev.",
  ).optional(),
});

const InputsSchema = z.object({});

/** Swamp extension model for backups of an exe.dev VM. Registered at `@swamp/exe-dev/backup`. */
export const model = {
  type: "@swamp/exe-dev/backup",
  version: "2027.01.01.1",
  upgrades: [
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
      description: "A backup",
      schema: z.object({
        "backup_id": z.string().optional(),
        "name": z.string().optional(),
        "vm_name": z.string().optional(),
        "location": z.string().optional(),
        "endpoint": z.string().optional(),
        "region": z.string().optional(),
        "disk_bytes": z.number().optional(),
        "bytes_read": z.number().optional(),
        "chunks_total": z.number().optional(),
        "chunks_uploaded": z.number().optional(),
        "bytes_uploaded": z.number().optional(),
        "index": z.string().optional(),
        "chunk_store": z.string().optional(),
        "status": z.string().describe("active or deleted").optional(),
        "deletedAt": z.string().optional(),
        "state": z.string().describe("started, running, done or failed")
          .optional(),
        "error": z.string().optional(),
        "started_at": z.string().optional(),
        "finished_at": z.string().optional(),
        "duration_seconds": z.number().optional(),
      }).passthrough(),
      lifetime: "infinite",
      garbageCollection: 10,
    },
    restore: {
      description: "The last restore to a VM name",
      schema: z.object({
        "restore_id": z.string().optional(),
        "backup": z.string().optional(),
        "backup_id": z.string().optional(),
        "vm_name": z.string().optional(),
        "progress": z.string().optional(),
        "state": z.string().describe("started, running, done or failed")
          .optional(),
        "error": z.string().optional(),
        "started_at": z.string().optional(),
        "finished_at": z.string().optional(),
        "duration_seconds": z.number().optional(),
      }).passthrough(),
      lifetime: "infinite",
      garbageCollection: 10,
    },
    vacuum: {
      description: "The last vacuum",
      schema: z.object({
        "vacuum_id": z.string().optional(),
        "location": z.string().optional(),
        "keep_days": z.number().optional(),
        "dry_run": z.boolean().optional(),
        "backups_deleted": z.number().optional(),
        "backups_kept": z.number().optional(),
        "chunks_deleted": z.number().optional(),
        "chunks_kept": z.number().optional(),
        "bytes_deleted": z.number().optional(),
        "state": z.string().describe("started, running, done or failed")
          .optional(),
        "error": z.string().optional(),
        "started_at": z.string().optional(),
        "finished_at": z.string().optional(),
        "duration_seconds": z.number().optional(),
      }).passthrough(),
      lifetime: "infinite",
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description: "Back up the VM and wait for it to finish",
      arguments: z.object({
        vm: z.string().describe(
          "VM to back up; defaults to the vm global argument.",
        ).optional(),
        waitSeconds: z.number().min(0).max(86400).default(3600).describe(
          "How long to wait for the backup to end; 0 returns at once.",
        ),
      }),
      execute: (args: any, context: any) => createBackup(context, args),
    },
    get: {
      description:
        "Read a backup, restore or vacuum and store it, waiting for it to end if asked",
      arguments: z.object({
        name: z.string().describe(
          "Backup name, name of a restored VM, or vacuum ID; defaults to the VM's newest backup.",
        ).optional(),
        waitSeconds: z.number().min(0).max(86400).default(0).describe(
          "How long to wait for the job to end; 0 returns at once.",
        ),
      }),
      execute: (args: any, context: any) => getJob(context, args),
    },
    sync: {
      description:
        "Store every backup of the VM, marking those a vacuum deleted",
      arguments: z.object({}),
      execute: (_args: any, context: any) => listAndStoreBackups(context, "vm"),
    },
    list: {
      description: "Store every backup you have, of any VM",
      arguments: z.object({}),
      execute: (_args: any, context: any) =>
        listAndStoreBackups(context, "account"),
    },
    restore: {
      description: "Create a new VM from a backup and wait for it to finish",
      arguments: z.object({
        name: z.string().describe(
          "Backup name; defaults to the VM's newest complete backup.",
        ).optional(),
        newName: z.string().describe("Name of the VM to create."),
        readWith: z.string().describe(
          "Integration to read the backup with, if not the one it was made with.",
        ).optional(),
        waitSeconds: z.number().min(0).max(86400).default(3600).describe(
          "How long to wait for the restore to end; 0 returns at once.",
        ),
      }),
      execute: (args: any, context: any) => restoreBackup(context, args),
    },
    vacuum: {
      description:
        "Delete old backups from the bucket, of every VM, except each VM's newest",
      kind: "action",
      arguments: z.object({
        keepDays: z.number().int().min(7).describe(
          "Keep backups younger than this many days.",
        ),
        dryRun: z.boolean().default(false).describe(
          "Only report what would be deleted.",
        ),
        waitSeconds: z.number().min(0).max(86400).default(3600).describe(
          "How long to wait for the vacuum to end; 0 returns at once.",
        ),
      }),
      execute: (args: any, context: any) => vacuumBackups(context, args),
    },
  },
};
