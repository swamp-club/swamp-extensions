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

// Auto-generated extension model for @swamp/aws/backupexternal/appliance
// Do not edit manually. Re-generate with: deno task generate:aws

// deno-lint-ignore-file no-explicit-any

/**
 * Swamp extension model for BackupExternal Appliance (AWS::BackupExternal::Appliance).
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

const TagSchema = z.object({
  Key: z.string().min(1).max(128).describe("The key of the tag."),
  Value: z.string().min(0).max(256).describe("The value of the tag."),
});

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
  ApplianceName: z.string().describe("The name of the appliance.").optional(),
  EnvironmentType: z.enum(["EC2", "VMWARE"]).describe(
    "The environment the appliance runs in.",
  ).optional(),
  ApplianceIamRoleArn: z.string().max(256).regex(
    new RegExp(
      "^arn:aws[a-z0-9-]{0,30}:iam::[0-9]{12}:role/[a-zA-Z0-9+=,.@_/-]+$",
    ),
  ).describe(
    "The ARN of the IAM role the appliance assumes. Unlike NetworkConfiguration, a role change is applied synchronously and needs no stabilization.",
  ).optional(),
  NodeFaultTolerance: z.number().int().min(1).max(2).describe(
    "The number of node failures the appliance can tolerate. Changing this value requires replacement, because the matching EC2 node instances are provisioned by separate stack resources.",
  ).optional(),
  NetworkConfiguration: z.object({
    SubnetGateway: z.string().describe(
      "The gateway of the subnet the appliance nodes are attached to. Set at create time and immutable.",
    ),
    SubnetMask: z.string().describe(
      "The subnet mask of the subnet the appliance nodes are attached to. Set at create time and immutable.",
    ),
    DomainName: z.string().describe("The DNS domain name for the appliance.")
      .optional(),
    SearchDomains: z.array(z.string()).describe(
      "The DNS search domains for the appliance.",
    ).optional(),
    DnsServers: z.array(z.string()).describe(
      "The DNS servers for the appliance.",
    ).optional(),
    NtpServers: z.array(z.string()).describe(
      "The NTP servers for the appliance.",
    ).optional(),
  }).describe(
    "Network configuration for the appliance. Subnet-level settings are fixed at create time; DNS, NTP, and domain settings can be updated.",
  ).optional(),
  Tags: z.array(TagSchema).describe(
    "The tags to associate with the appliance. Applied at create time and reconciled on update.",
  ).optional(),
});

const StateSchema = z.object({
  ApplianceArn: z.string(),
  ApplianceId: z.string().optional(),
  ApplianceName: z.string().optional(),
  EnvironmentType: z.string().optional(),
  ApplianceIamRoleArn: z.string().optional(),
  NodeFaultTolerance: z.number().optional(),
  NetworkConfiguration: z.object({
    SubnetGateway: z.string(),
    SubnetMask: z.string(),
    DomainName: z.string(),
    SearchDomains: z.array(z.string()),
    DnsServers: z.array(z.string()),
    NtpServers: z.array(z.string()),
  }).partial().optional(),
  Tags: z.array(TagStateSchema).optional(),
  ApplianceManagementStatus: z.string().optional(),
  ApplianceOperationMode: z.string().optional(),
  HealthStatus: z.string().optional(),
  CreatedAt: z.string().optional(),
  PatchedAt: z.string().optional(),
  SoftwareVersion: z.string().optional(),
}).passthrough();

type StateData = Record<string, unknown>;

const InputsSchema = z.object({
  name: z.string().optional(),
  accessKeyId: z.string().meta({ sensitive: true }).optional(),
  secretAccessKey: z.string().meta({ sensitive: true }).optional(),
  sessionToken: z.string().meta({ sensitive: true }).optional(),
  region: z.string().optional(),
  ApplianceName: z.string().describe("The name of the appliance.").optional(),
  EnvironmentType: z.enum(["EC2", "VMWARE"]).describe(
    "The environment the appliance runs in.",
  ).optional(),
  ApplianceIamRoleArn: z.string().max(256).regex(
    new RegExp(
      "^arn:aws[a-z0-9-]{0,30}:iam::[0-9]{12}:role/[a-zA-Z0-9+=,.@_/-]+$",
    ),
  ).describe(
    "The ARN of the IAM role the appliance assumes. Unlike NetworkConfiguration, a role change is applied synchronously and needs no stabilization.",
  ).optional(),
  NodeFaultTolerance: z.number().int().min(1).max(2).describe(
    "The number of node failures the appliance can tolerate. Changing this value requires replacement, because the matching EC2 node instances are provisioned by separate stack resources.",
  ).optional(),
  NetworkConfiguration: z.object({
    SubnetGateway: z.string().describe(
      "The gateway of the subnet the appliance nodes are attached to. Set at create time and immutable.",
    ).optional(),
    SubnetMask: z.string().describe(
      "The subnet mask of the subnet the appliance nodes are attached to. Set at create time and immutable.",
    ).optional(),
    DomainName: z.string().describe("The DNS domain name for the appliance.")
      .optional(),
    SearchDomains: z.array(z.string()).describe(
      "The DNS search domains for the appliance.",
    ).optional(),
    DnsServers: z.array(z.string()).describe(
      "The DNS servers for the appliance.",
    ).optional(),
    NtpServers: z.array(z.string()).describe(
      "The NTP servers for the appliance.",
    ).optional(),
  }).describe(
    "Network configuration for the appliance. Subnet-level settings are fixed at create time; DNS, NTP, and domain settings can be updated.",
  ).optional(),
  Tags: z.array(TagSchema).describe(
    "The tags to associate with the appliance. Applied at create time and reconciled on update.",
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

/** Swamp extension model for BackupExternal Appliance. Registered at `@swamp/aws/backupexternal/appliance`. */
export const model = {
  type: "@swamp/aws/backupexternal/appliance",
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
      description: "BackupExternal Appliance resource state",
      schema: StateSchema,
      lifetime: "infinite",
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description: "Create a BackupExternal Appliance",
      arguments: z.object({}),
      execute: async (_args: Record<string, never>, context: any) => {
        const g = context.globalArgs;
        const missing = [
          "ApplianceIamRoleArn",
          "ApplianceName",
          "EnvironmentType",
          "NetworkConfiguration",
          "NodeFaultTolerance",
        ].filter((k) => g[k] === undefined);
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
          "AWS::BackupExternal::Appliance",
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
      description: "Get a BackupExternal Appliance",
      arguments: z.object({
        identifier: z.string().describe(
          "The primary identifier of the BackupExternal Appliance",
        ),
      }),
      execute: async (args: { identifier: string }, context: any) => {
        const credentials = _buildCredentials(context.globalArgs);
        const result = await readResource(
          "AWS::BackupExternal::Appliance",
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
      description: "Update a BackupExternal Appliance",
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
        const identifier = existing.ApplianceArn?.toString();
        if (!identifier) {
          throw new Error("No identifier found in existing state");
        }
        const currentState = await readResource(
          "AWS::BackupExternal::Appliance",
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
          "AWS::BackupExternal::Appliance",
          identifier,
          currentState,
          desiredState,
          [
            "ApplianceName",
            "EnvironmentType",
            "NodeFaultTolerance",
            "NetworkConfiguration/SubnetGateway",
            "NetworkConfiguration/SubnetMask",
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
      description: "Delete a BackupExternal Appliance",
      arguments: z.object({
        identifier: z.string().describe(
          "The primary identifier of the BackupExternal Appliance",
        ),
      }),
      execute: async (args: { identifier: string }, context: any) => {
        const credentials = _buildCredentials(context.globalArgs);
        const { existed, canonical } = await deleteResource(
          "AWS::BackupExternal::Appliance",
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
          { "primary": ["ApplianceArn"], "additional": [["ApplianceId"]] },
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
      description: "Sync BackupExternal Appliance state from AWS",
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
        const identifier = existing.ApplianceArn?.toString();
        if (!identifier) {
          throw new Error("No identifier found in existing state");
        }
        try {
          const result = await readResource(
            "AWS::BackupExternal::Appliance",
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
      description: "List BackupExternal Appliance resources",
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
          "AWS::BackupExternal::Appliance",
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
            (item.properties?.ApplianceArn?.toString() ?? item.identifier)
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
