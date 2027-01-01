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

// Auto-generated extension model for @swamp/aws/emrcontainers/endpoint
// Do not edit manually. Re-generate with: deno task generate:aws

// deno-lint-ignore-file no-explicit-any

/**
 * Swamp extension model for EMRContainers Endpoint (AWS::EMRContainers::Endpoint).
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

const EMREKSConfigurationSchema = z.object({
  Classification: z.string(),
  Properties: z.record(z.string(), z.string()).optional(),
  Configurations: z.array(z.record(z.string(), z.unknown())).optional(),
});

const ContainerLogRotationConfigurationSchema = z.object({
  RotationSize: z.string(),
  MaxFilesToKeep: z.number().int(),
});

const CloudWatchMonitoringConfigurationSchema = z.object({
  LogGroupName: z.string(),
  LogStreamNamePrefix: z.string().optional(),
});

const S3MonitoringConfigurationSchema = z.object({
  LogUri: z.string(),
});

const MonitoringConfigurationSchema = z.object({
  PersistentAppUI: z.enum(["ENABLED", "DISABLED"]).optional(),
  ContainerLogRotationConfiguration: ContainerLogRotationConfigurationSchema
    .optional(),
  CloudWatchMonitoringConfiguration: CloudWatchMonitoringConfigurationSchema
    .optional(),
  S3MonitoringConfiguration: S3MonitoringConfigurationSchema.optional(),
});

const TagSchema = z.object({
  Key: z.string().min(1).max(128).describe(
    "A user-defined key, which is the minimum required information for a valid tag.",
  ),
  Value: z.string().min(0).max(256).describe(
    "A user-defined value, which is optional in a tag.",
  ),
});

const EMREKSConfigurationStateSchema = z.object({
  Classification: z.string(),
  Properties: z.record(z.string(), z.unknown()),
  Configurations: z.array(z.record(z.string(), z.unknown())),
}).partial();

const ContainerLogRotationConfigurationStateSchema = z.object({
  RotationSize: z.string(),
  MaxFilesToKeep: z.number(),
}).partial();

const CloudWatchMonitoringConfigurationStateSchema = z.object({
  LogGroupName: z.string(),
  LogStreamNamePrefix: z.string(),
}).partial();

const S3MonitoringConfigurationStateSchema = z.object({
  LogUri: z.string(),
}).partial();

const MonitoringConfigurationStateSchema = z.object({
  PersistentAppUI: z.string(),
  ContainerLogRotationConfiguration:
    ContainerLogRotationConfigurationStateSchema,
  CloudWatchMonitoringConfiguration:
    CloudWatchMonitoringConfigurationStateSchema,
  S3MonitoringConfiguration: S3MonitoringConfigurationStateSchema,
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
  Name: z.string().min(1).max(64).regex(
    new RegExp("[0-9A-Za-z][A-Za-z0-9\\-_]*"),
  ).describe("The name of the managed endpoint.").optional(),
  VirtualClusterId: z.string().describe(
    "The ID of the virtual cluster for which the managed endpoint is created.",
  ).optional(),
  Type: z.string().describe("The type of the managed endpoint.").optional(),
  ReleaseLabel: z.string().min(1).max(64).regex(new RegExp("[A-Za-z0-9._/-]+"))
    .describe("The Amazon EMR release label.").optional(),
  ExecutionRoleArn: z.string().describe(
    "The execution role ARN for the managed endpoint.",
  ).optional(),
  ConfigurationOverrides: z.object({
    ApplicationConfiguration: z.array(EMREKSConfigurationSchema).optional(),
    MonitoringConfiguration: MonitoringConfigurationSchema.optional(),
  }).describe("The configuration overrides for the managed endpoint.")
    .optional(),
  CertificateAuthority: z.object({
    CertificateArn: z.string().optional(),
    CertificateData: z.string().optional(),
  }).describe("The certificate authority for the managed endpoint.").optional(),
  Tags: z.array(TagSchema).describe(
    "An array of key-value pairs to apply to this managed endpoint.",
  ).optional(),
  SessionIdleTimeoutInMinutes: z.number().int().min(1).max(1440).describe(
    "The idle timeout in minutes for sessions on the managed endpoint.",
  ).optional(),
});

const StateSchema = z.object({
  Arn: z.string(),
  Id: z.string().optional(),
  Name: z.string().optional(),
  VirtualClusterId: z.string().optional(),
  Type: z.string().optional(),
  ReleaseLabel: z.string().optional(),
  ExecutionRoleArn: z.string().optional(),
  ConfigurationOverrides: z.object({
    ApplicationConfiguration: z.array(EMREKSConfigurationStateSchema),
    MonitoringConfiguration: MonitoringConfigurationStateSchema,
  }).partial().optional(),
  ServerUrl: z.string().optional(),
  State: z.string().optional(),
  StateDetails: z.string().optional(),
  FailureReason: z.string().optional(),
  CreatedAt: z.string().optional(),
  SecurityGroup: z.string().optional(),
  CertificateAuthority: z.object({
    CertificateArn: z.string(),
    CertificateData: z.string(),
  }).partial().optional(),
  Tags: z.array(TagStateSchema).optional(),
  SessionIdleTimeoutInMinutes: z.number().optional(),
  AuthProxyUrl: z.string().optional(),
}).passthrough();

type StateData = Record<string, unknown>;

const InputsSchema = z.object({
  name: z.string().optional(),
  accessKeyId: z.string().meta({ sensitive: true }).optional(),
  secretAccessKey: z.string().meta({ sensitive: true }).optional(),
  sessionToken: z.string().meta({ sensitive: true }).optional(),
  region: z.string().optional(),
  Name: z.string().min(1).max(64).regex(
    new RegExp("[0-9A-Za-z][A-Za-z0-9\\-_]*"),
  ).describe("The name of the managed endpoint.").optional(),
  VirtualClusterId: z.string().describe(
    "The ID of the virtual cluster for which the managed endpoint is created.",
  ).optional(),
  Type: z.string().describe("The type of the managed endpoint.").optional(),
  ReleaseLabel: z.string().min(1).max(64).regex(new RegExp("[A-Za-z0-9._/-]+"))
    .describe("The Amazon EMR release label.").optional(),
  ExecutionRoleArn: z.string().describe(
    "The execution role ARN for the managed endpoint.",
  ).optional(),
  ConfigurationOverrides: z.object({
    ApplicationConfiguration: z.array(EMREKSConfigurationSchema).optional(),
    MonitoringConfiguration: MonitoringConfigurationSchema.optional(),
  }).describe("The configuration overrides for the managed endpoint.")
    .optional(),
  CertificateAuthority: z.object({
    CertificateArn: z.string().optional(),
    CertificateData: z.string().optional(),
  }).describe("The certificate authority for the managed endpoint.").optional(),
  Tags: z.array(TagSchema).describe(
    "An array of key-value pairs to apply to this managed endpoint.",
  ).optional(),
  SessionIdleTimeoutInMinutes: z.number().int().min(1).max(1440).describe(
    "The idle timeout in minutes for sessions on the managed endpoint.",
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

/** Swamp extension model for EMRContainers Endpoint. Registered at `@swamp/aws/emrcontainers/endpoint`. */
export const model = {
  type: "@swamp/aws/emrcontainers/endpoint",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.04.01.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.04.03.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.04.03.2",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.04.23.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.04.23.2",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.06.06.1",
      description: "Added: accessKeyId, secretAccessKey, sessionToken, region",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.06.08.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.06.15.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.07.08.1",
      description: "Added: SessionIdleTimeoutInMinutes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.08.17.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.08.17.2",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.10.13.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.10.23.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.10.25.1",
      description: "Added: ConfigurationOverrides",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.11.08.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.11.08.2",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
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
      description: "EMRContainers Endpoint resource state",
      schema: StateSchema,
      lifetime: "infinite",
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description: "Create a EMRContainers Endpoint",
      arguments: z.object({}),
      execute: async (_args: Record<string, never>, context: any) => {
        const g = context.globalArgs;
        const missing = [
          "ExecutionRoleArn",
          "ReleaseLabel",
          "Type",
          "VirtualClusterId",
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
          "AWS::EMRContainers::Endpoint",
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
      description: "Get a EMRContainers Endpoint",
      arguments: z.object({
        identifier: z.string().describe(
          "The primary identifier of the EMRContainers Endpoint",
        ),
      }),
      execute: async (args: { identifier: string }, context: any) => {
        const credentials = _buildCredentials(context.globalArgs);
        const result = await readResource(
          "AWS::EMRContainers::Endpoint",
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
      description: "Update a EMRContainers Endpoint",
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
        const identifier = existing.Arn?.toString();
        if (!identifier) {
          throw new Error("No identifier found in existing state");
        }
        const currentState = await readResource(
          "AWS::EMRContainers::Endpoint",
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
          "AWS::EMRContainers::Endpoint",
          identifier,
          currentState,
          desiredState,
          [
            "Name",
            "VirtualClusterId",
            "Type",
            "ReleaseLabel",
            "ExecutionRoleArn",
            "ConfigurationOverrides",
            "SessionIdleTimeoutInMinutes",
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
      description: "Delete a EMRContainers Endpoint",
      arguments: z.object({
        identifier: z.string().describe(
          "The primary identifier of the EMRContainers Endpoint",
        ),
      }),
      execute: async (args: { identifier: string }, context: any) => {
        const credentials = _buildCredentials(context.globalArgs);
        const { existed, canonical } = await deleteResource(
          "AWS::EMRContainers::Endpoint",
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
          { "primary": ["Arn"], "additional": [["VirtualClusterId", "Id"]] },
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
      description: "Sync EMRContainers Endpoint state from AWS",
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
        const identifier = existing.Arn?.toString();
        if (!identifier) {
          throw new Error("No identifier found in existing state");
        }
        try {
          const result = await readResource(
            "AWS::EMRContainers::Endpoint",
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
      description: "List EMRContainers Endpoint resources",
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
          "AWS::EMRContainers::Endpoint",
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
            (item.properties?.Arn?.toString() ?? item.identifier).replace(
              /[\/\\]/g,
              "_",
            ).replace(/\.\./g, "_").replace(/\0/g, "");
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
