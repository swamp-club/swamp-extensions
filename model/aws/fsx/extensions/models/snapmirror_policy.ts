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

// Auto-generated extension model for @swamp/aws/fsx/snapmirror-policy
// Do not edit manually. Re-generate with: deno task generate:aws

// deno-lint-ignore-file no-explicit-any

/**
 * Swamp extension model for FSx SnapmirrorPolicy (AWS::FSx::SnapmirrorPolicy).
 *
 * Wraps the CloudFormation resource type as a swamp model so create,
 * get, update, delete, sync, and list can be driven through `swamp model`.
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";
import {
  createResource,
  deleteResource,
  isResourceNotFoundError,
  listResources,
  readResource,
  storeDeleted,
  updateResource,
} from "./_lib/aws.ts";
import type { AwsCredentials } from "./_lib/aws.ts";

const RetentionRuleSchema = z.object({
  Label: z.string().min(0).max(31).describe(
    "The SnapMirror label of the snapshots this rule retains.",
  ),
  Count: z.number().int().min(1).max(1019).describe(
    "The number of snapshots with this label to retain on the destination.",
  ),
  CreationSchedule: z.string().min(1).max(256).regex(
    new RegExp("^[a-zA-Z0-9_:.-]{1,256}$"),
  ).describe(
    "The name of an ONTAP job schedule that creates snapshots with this label on the destination.",
  ).optional(),
});

const TagSchema = z.object({
  Key: z.string().min(1).max(128).regex(
    new RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u"),
  ).describe("The tag key."),
  Value: z.string().min(0).max(256).regex(
    new RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u"),
  ).describe("The tag value."),
});

const RetentionRuleStateSchema = z.object({
  Label: z.string(),
  Count: z.number(),
  CreationSchedule: z.string(),
}).partial();

const TagStateSchema = z.object({
  Key: z.string(),
  Value: z.string(),
}).partial();

const GlobalArgsSchema = z.object({
  name: z.string().describe(
    "Instance name for this resource (used as the unique identifier in the factory pattern)",
  ),
  accessKeyId: z.string().meta({ sensitive: true }).describe(
    "AWS access key ID; overrides AWS_ACCESS_KEY_ID environment variable. Wire with a vault.get(...) expression to source it from a vault.",
  ).optional(),
  secretAccessKey: z.string().meta({ sensitive: true }).describe(
    "AWS secret access key; overrides AWS_SECRET_ACCESS_KEY environment variable. Wire with a vault.get(...) expression to source it from a vault.",
  ).optional(),
  sessionToken: z.string().meta({ sensitive: true }).describe(
    "AWS session token for temporary credentials; overrides AWS_SESSION_TOKEN environment variable. Wire with a vault.get(...) expression to source it from a vault.",
  ).optional(),
  region: z.string().describe(
    "AWS region; overrides AWS_REGION / AWS_DEFAULT_REGION environment variables and ~/.aws/config profile region. Defaults to us-east-1.",
  ).optional(),
  FileSystemId: z.string().min(11).max(21).regex(
    new RegExp("^(fs-[0-9a-f]{8,})$"),
  ).describe(
    "The ID of the file system the SnapMirror policy is scoped to. Specify either FileSystemId or StorageVirtualMachineId.",
  ).optional(),
  StorageVirtualMachineId: z.string().min(21).max(21).regex(
    new RegExp("^(svm-[0-9a-f]{17,})$"),
  ).describe(
    "The ID of the storage virtual machine (SVM) the SnapMirror policy is scoped to. Specify either FileSystemId or StorageVirtualMachineId.",
  ).optional(),
  Name: z.string().min(1).max(256).describe(
    "The name of the SnapMirror policy. Names must be unique within the policy scope.",
  ).optional(),
  SnapshotCopyMode: z.enum([
    "COPY_ALL_SOURCE_SNAPSHOTS",
    "COPY_LATEST_SOURCE_SNAPSHOT",
    "NO_CREATE_SNAPSHOT_ON_SOURCE",
  ]).describe(
    "Which snapshots SnapMirror copies. COPY_ALL_SOURCE_SNAPSHOTS and COPY_LATEST_SOURCE_SNAPSHOT create mirror policies and do not allow RetentionRules. NO_CREATE_SNAPSHOT_ON_SOURCE creates a vault policy and requires RetentionRules. Omit for a mirror-vault policy.",
  ).optional(),
  RetentionRules: z.array(RetentionRuleSchema).describe(
    "Rules that retain labeled snapshots on the destination, up to 10. After they are set, they can be changed but not removed; removing them from the template, or setting an empty list, leaves the current rules.",
  ).optional(),
  TransferSchedule: z.string().min(0).max(256).regex(
    new RegExp("^[a-zA-Z0-9_:.-]{0,256}$"),
  ).describe(
    "The name of the ONTAP job schedule for SnapMirror transfers. Omit for no schedule.",
  ).optional(),
  NetworkCompressionEnabled: z.boolean().describe(
    "Whether SnapMirror compresses data sent over the network. After it is set, it can be changed but not removed; removing it from the template leaves the current setting.",
  ).optional(),
  ThrottleInKbps: z.number().int().min(0).describe(
    "The maximum transfer throughput in kilobytes per second. 0 means unlimited. After it is set, it can be changed but not removed; removing it from the template leaves the current throttle.",
  ).optional(),
  Tags: z.array(TagSchema).describe(
    "A list of tags to apply to the SnapMirror policy, with a maximum of 50 tags.",
  ).optional(),
});

const StateSchema = z.object({
  SnapmirrorPolicyId: z.string().optional(),
  ResourceARN: z.string(),
  FileSystemId: z.string().optional(),
  StorageVirtualMachineId: z.string().optional(),
  Name: z.string().optional(),
  SnapshotCopyMode: z.string().optional(),
  RetentionRules: z.array(RetentionRuleStateSchema).optional(),
  TransferSchedule: z.string().optional(),
  NetworkCompressionEnabled: z.boolean().optional(),
  ThrottleInKbps: z.number().optional(),
  Scope: z.string().optional(),
  UUID: z.string().optional(),
  Lifecycle: z.string().optional(),
  Tags: z.array(TagStateSchema).optional(),
}).passthrough();

type StateData = Record<string, unknown>;

const InputsSchema = z.object({
  name: z.string().optional(),
  accessKeyId: z.string().meta({ sensitive: true }).optional(),
  secretAccessKey: z.string().meta({ sensitive: true }).optional(),
  sessionToken: z.string().meta({ sensitive: true }).optional(),
  region: z.string().optional(),
  FileSystemId: z.string().min(11).max(21).regex(
    new RegExp("^(fs-[0-9a-f]{8,})$"),
  ).describe(
    "The ID of the file system the SnapMirror policy is scoped to. Specify either FileSystemId or StorageVirtualMachineId.",
  ).optional(),
  StorageVirtualMachineId: z.string().min(21).max(21).regex(
    new RegExp("^(svm-[0-9a-f]{17,})$"),
  ).describe(
    "The ID of the storage virtual machine (SVM) the SnapMirror policy is scoped to. Specify either FileSystemId or StorageVirtualMachineId.",
  ).optional(),
  Name: z.string().min(1).max(256).describe(
    "The name of the SnapMirror policy. Names must be unique within the policy scope.",
  ).optional(),
  SnapshotCopyMode: z.enum([
    "COPY_ALL_SOURCE_SNAPSHOTS",
    "COPY_LATEST_SOURCE_SNAPSHOT",
    "NO_CREATE_SNAPSHOT_ON_SOURCE",
  ]).describe(
    "Which snapshots SnapMirror copies. COPY_ALL_SOURCE_SNAPSHOTS and COPY_LATEST_SOURCE_SNAPSHOT create mirror policies and do not allow RetentionRules. NO_CREATE_SNAPSHOT_ON_SOURCE creates a vault policy and requires RetentionRules. Omit for a mirror-vault policy.",
  ).optional(),
  RetentionRules: z.array(RetentionRuleSchema).describe(
    "Rules that retain labeled snapshots on the destination, up to 10. After they are set, they can be changed but not removed; removing them from the template, or setting an empty list, leaves the current rules.",
  ).optional(),
  TransferSchedule: z.string().min(0).max(256).regex(
    new RegExp("^[a-zA-Z0-9_:.-]{0,256}$"),
  ).describe(
    "The name of the ONTAP job schedule for SnapMirror transfers. Omit for no schedule.",
  ).optional(),
  NetworkCompressionEnabled: z.boolean().describe(
    "Whether SnapMirror compresses data sent over the network. After it is set, it can be changed but not removed; removing it from the template leaves the current setting.",
  ).optional(),
  ThrottleInKbps: z.number().int().min(0).describe(
    "The maximum transfer throughput in kilobytes per second. 0 means unlimited. After it is set, it can be changed but not removed; removing it from the template leaves the current throttle.",
  ).optional(),
  Tags: z.array(TagSchema).describe(
    "A list of tags to apply to the SnapMirror policy, with a maximum of 50 tags.",
  ).optional(),
});

const _credentialKeys = new Set([
  "accessKeyId",
  "secretAccessKey",
  "sessionToken",
  "region",
]);

function _buildCredentials(g: Record<string, unknown>): AwsCredentials {
  return {
    accessKeyId: g.accessKeyId as string | undefined,
    secretAccessKey: g.secretAccessKey as string | undefined,
    sessionToken: g.sessionToken as string | undefined,
    region: g.region as string | undefined,
  };
}

/** Swamp extension model for FSx SnapmirrorPolicy. Registered at `@swamp/aws/fsx/snapmirror-policy`. */
export const model = {
  type: "@swamp/aws/fsx/snapmirror-policy",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.28.1",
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
      description: "FSx SnapmirrorPolicy resource state",
      schema: StateSchema,
      lifetime: "infinite",
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description: "Create a FSx SnapmirrorPolicy",
      arguments: z.object({}),
      execute: async (_args: Record<string, never>, context: any) => {
        const g = context.globalArgs;
        const missing = ["Name"].filter((k) => g[k] === undefined);
        if (missing.length > 0) {
          throw new Error(
            "create requires global arguments: " + missing.join(", "),
          );
        }
        const credentials = _buildCredentials(g);
        const desiredState: Record<string, unknown> = {};
        for (const [key, value] of Object.entries(g)) {
          if (key === "name") continue;
          if (_credentialKeys.has(key)) continue;
          if (value !== undefined) desiredState[key] = value;
        }
        const result = await createResource(
          "AWS::FSx::SnapmirrorPolicy",
          desiredState,
          credentials,
        ) as StateData;
        const instanceName = (g.name?.toString() ?? "current").replace(
          /[\/\\]/g,
          "_",
        ).replace(/\.\./g, "_").replace(/\0/g, "");
        const handle = await context.writeResource(
          "state",
          instanceName,
          result,
        );
        return { dataHandles: [handle] };
      },
    },
    get: {
      description: "Get a FSx SnapmirrorPolicy",
      arguments: z.object({
        identifier: z.string().describe(
          "The primary identifier of the FSx SnapmirrorPolicy",
        ),
      }),
      execute: async (args: { identifier: string }, context: any) => {
        const credentials = _buildCredentials(context.globalArgs);
        const result = await readResource(
          "AWS::FSx::SnapmirrorPolicy",
          args.identifier,
          credentials,
        ) as StateData;
        const instanceName =
          (context.globalArgs.name?.toString() ?? args.identifier).replace(
            /[\/\\]/g,
            "_",
          ).replace(/\.\./g, "_").replace(/\0/g, "");
        const handle = await context.writeResource(
          "state",
          instanceName,
          result,
        );
        return { dataHandles: [handle] };
      },
    },
    update: {
      description: "Update a FSx SnapmirrorPolicy",
      arguments: z.object({}),
      execute: async (_args: Record<string, never>, context: any) => {
        const g = context.globalArgs;
        const credentials = _buildCredentials(g);
        const instanceName = (g.name?.toString() ?? "current").replace(
          /[\/\\]/g,
          "_",
        ).replace(/\.\./g, "_").replace(/\0/g, "");
        const content = await context.dataRepository.getContent(
          context.modelType,
          context.modelId,
          instanceName,
        );
        if (!content) {
          throw new Error("No existing state found - run create or get first");
        }
        const existing = JSON.parse(new TextDecoder().decode(content));
        const identifier = existing.ResourceARN?.toString();
        if (!identifier) {
          throw new Error("No identifier found in existing state");
        }
        const currentState = await readResource(
          "AWS::FSx::SnapmirrorPolicy",
          identifier,
          credentials,
        ) as StateData;
        const desiredState: Record<string, unknown> = { ...currentState };
        for (const [key, value] of Object.entries(g)) {
          if (key === "name") continue;
          if (_credentialKeys.has(key)) continue;
          if (value !== undefined) desiredState[key] = value;
        }
        const result = await updateResource(
          "AWS::FSx::SnapmirrorPolicy",
          identifier,
          currentState,
          desiredState,
          [
            "FileSystemId",
            "StorageVirtualMachineId",
            "Name",
            "SnapshotCopyMode",
          ],
          credentials,
        );
        const handle = await context.writeResource(
          "state",
          instanceName,
          result,
        );
        return { dataHandles: [handle] };
      },
    },
    delete: {
      description: "Delete a FSx SnapmirrorPolicy",
      arguments: z.object({
        identifier: z.string().describe(
          "The primary identifier of the FSx SnapmirrorPolicy",
        ),
      }),
      execute: async (args: { identifier: string }, context: any) => {
        const credentials = _buildCredentials(context.globalArgs);
        const { existed, canonical } = await deleteResource(
          "AWS::FSx::SnapmirrorPolicy",
          args.identifier,
          credentials,
        );
        const instanceName =
          (context.globalArgs.name?.toString() ?? args.identifier).replace(
            /[\/\\]/g,
            "_",
          ).replace(/\.\./g, "_").replace(/\0/g, "");
        return await storeDeleted(
          context,
          {
            "primary": ["ResourceARN"],
            "additional": [["SnapmirrorPolicyId"]],
          },
          instanceName,
          canonical,
          {
            identifier: args.identifier,
            existed,
            status: existed ? "deleted" : "not_found",
            deletedAt: new Date().toISOString(),
          },
        );
      },
    },
    sync: {
      description: "Sync FSx SnapmirrorPolicy state from AWS",
      arguments: z.object({}),
      execute: async (_args: Record<string, never>, context: any) => {
        const g = context.globalArgs;
        const credentials = _buildCredentials(g);
        const instanceName = (g.name?.toString() ?? "current").replace(
          /[\/\\]/g,
          "_",
        ).replace(/\.\./g, "_").replace(/\0/g, "");
        const content = await context.dataRepository.getContent(
          context.modelType,
          context.modelId,
          instanceName,
        );
        if (!content) {
          throw new Error("No existing state found - run create or get first");
        }
        const existing = JSON.parse(new TextDecoder().decode(content));
        const identifier = existing.ResourceARN?.toString();
        if (!identifier) {
          throw new Error("No identifier found in existing state");
        }
        try {
          const result = await readResource(
            "AWS::FSx::SnapmirrorPolicy",
            identifier,
            credentials,
          ) as StateData;
          const handle = await context.writeResource(
            "state",
            instanceName,
            result,
          );
          return { dataHandles: [handle] };
        } catch (error: unknown) {
          if (isResourceNotFoundError(error)) {
            const handle = await context.writeResource("state", instanceName, {
              identifier,
              status: "not_found",
              syncedAt: new Date().toISOString(),
            });
            return { dataHandles: [handle] };
          }
          throw error;
        }
      },
    },
    list: {
      description: "List FSx SnapmirrorPolicy resources",
      arguments: z.object({
        maxPages: z.number().describe(
          "Maximum number of pages to fetch (default: 10)",
        ).optional(),
        resourceModel: z.string().describe(
          "JSON resource model for parent-scoped listing (e.g. parent identifier)",
        ).optional(),
      }),
      execute: async (
        args: { maxPages?: number; resourceModel?: string },
        context: any,
      ) => {
        const credentials = _buildCredentials(context.globalArgs);
        const { items, nextToken } = await listResources(
          "AWS::FSx::SnapmirrorPolicy",
          {
            resourceModel: args.resourceModel,
            maxPages: args.maxPages,
            credentials,
          },
        );
        const dataHandles = [];
        for (let i = 0; i < items.length; i++) {
          const item = items[i];
          const instanceName =
            (item.properties?.ResourceARN?.toString() ?? item.identifier)
              .replace(/[\/\\]/g, "_").replace(/\.\./g, "_").replace(/\0/g, "");
          const handle = await context.writeResource("state", instanceName, {
            ...item.properties,
            _identifier: item.identifier,
          });
          dataHandles.push(handle);
        }
        return {
          dataHandles,
          result: { count: items.length, nextPageToken: nextToken },
        };
      },
    },
  },
};
