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

// Auto-generated extension model for @swamp/aws/appstream/image-builder
// Do not edit manually. Re-generate with: deno task generate:aws

// deno-lint-ignore-file no-explicit-any

/**
 * Swamp extension model for AppStream ImageBuilder (AWS::AppStream::ImageBuilder).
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

const AccessEndpointSchema = z.object({
  EndpointType: z.string(),
  VpceId: z.string(),
});

const TagSchema = z.object({
  Value: z.string(),
  Key: z.string(),
});

const AgentAccessSettingSchema = z.object({
  AgentAction: z.string().describe(
    "The agent action to configure. Valid values are COMPUTER_VISION, COMPUTER_INPUT, and FORWARD_MCP_TOOLS. COMPUTER_VISION allows agents to take screenshots of the desktop. COMPUTER_INPUT allows agents to click, type, and scroll on the desktop and requires COMPUTER_VISION to also be enabled. FORWARD_MCP_TOOLS allows agents to interact with applications and the desktop operating system through direct MCP calls rather than using computer use tools.",
  ),
  Permission: z.string().describe(
    "Whether the agent action is enabled or disabled.",
  ),
});

const AccessEndpointStateSchema = z.object({
  EndpointType: z.string(),
  VpceId: z.string(),
}).partial();

const TagStateSchema = z.object({
  Value: z.string(),
  Key: z.string(),
}).partial();

const AgentAccessSettingStateSchema = z.object({
  AgentAction: z.string(),
  Permission: z.string(),
}).partial();

const GlobalArgsSchema = z.object({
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
  Name: z.string(),
  InstanceType: z.string().optional(),
  Description: z.string().optional(),
  DisplayName: z.string().optional(),
  ImageArn: z.string().optional(),
  ImageName: z.string().optional(),
  IamRoleArn: z.string().optional(),
  EnableDefaultInternetAccess: z.boolean().optional(),
  AppstreamAgentVersion: z.string().optional(),
  VpcConfig: z.object({
    SubnetIds: z.array(z.string()).optional(),
    SecurityGroupIds: z.array(z.string()).optional(),
  }).optional(),
  DomainJoinInfo: z.object({
    DirectoryName: z.string().optional(),
    OrganizationalUnitDistinguishedName: z.string().optional(),
  }).optional(),
  AccessEndpoints: z.array(AccessEndpointSchema).optional(),
  Tags: z.array(TagSchema).optional(),
  SoftwaresToInstall: z.array(z.string()).optional(),
  SoftwaresToUninstall: z.array(z.string()).optional(),
  RootVolumeConfig: z.object({
    VolumeSizeInGb: z.number().int().optional(),
  }).optional(),
  DisableIMDSV1: z.boolean().optional(),
  AgentAccessConfig: z.object({
    Settings: z.array(AgentAccessSettingSchema).describe(
      "The list of agent access settings that define permissions for each agent action. You must specify at least one setting. Agent actions that aren't listed are disabled, so list only the actions that you enable.",
    ),
    ScreenResolution: z.string().describe(
      "The screen resolution for the agent streaming environment.",
    ),
    ScreenImageFormat: z.string().describe(
      "The image format for agent screen captures.",
    ),
    S3BucketArn: z.string().describe(
      "The Amazon Resource Name (ARN) of the Amazon S3 bucket where agent screenshots are stored. Required when ScreenshotsUploadEnabled is true.",
    ).optional(),
    ScreenshotsUploadEnabled: z.boolean().describe(
      "Indicates whether screenshot uploads to Amazon S3 are enabled for agent sessions.",
    ).optional(),
    UserControlMode: z.string().describe(
      "The user control mode for agent sessions. This setting determines how users can interact with agent sessions. Valid values are VIEW_ONLY, VIEW_STOP, and DISABLED.",
    ).optional(),
  }).describe(
    "The configuration for agent access on the image builder. If specified, agent access is enabled for the image builder.",
  ).optional(),
});

const StateSchema = z.object({
  Name: z.string(),
  InstanceType: z.string().optional(),
  Description: z.string().optional(),
  DisplayName: z.string().optional(),
  ImageArn: z.string().optional(),
  ImageName: z.string().optional(),
  IamRoleArn: z.string().optional(),
  EnableDefaultInternetAccess: z.boolean().optional(),
  AppstreamAgentVersion: z.string().optional(),
  VpcConfig: z.object({
    SubnetIds: z.array(z.string()),
    SecurityGroupIds: z.array(z.string()),
  }).partial().optional(),
  DomainJoinInfo: z.object({
    DirectoryName: z.string(),
    OrganizationalUnitDistinguishedName: z.string(),
  }).partial().optional(),
  AccessEndpoints: z.array(AccessEndpointStateSchema).optional(),
  Tags: z.array(TagStateSchema).optional(),
  StreamingUrl: z.string().optional(),
  SoftwaresToInstall: z.array(z.string()).optional(),
  SoftwaresToUninstall: z.array(z.string()).optional(),
  RootVolumeConfig: z.object({
    VolumeSizeInGb: z.number(),
  }).partial().optional(),
  DisableIMDSV1: z.boolean().optional(),
  AgentAccessConfig: z.object({
    Settings: z.array(AgentAccessSettingStateSchema),
    ScreenResolution: z.string(),
    ScreenImageFormat: z.string(),
    S3BucketArn: z.string(),
    ScreenshotsUploadEnabled: z.boolean(),
    UserControlMode: z.string(),
  }).partial().optional(),
}).passthrough();

type StateData = Record<string, unknown>;

const InputsSchema = z.object({
  accessKeyId: z.string().meta({ sensitive: true }).optional(),
  secretAccessKey: z.string().meta({ sensitive: true }).optional(),
  sessionToken: z.string().meta({ sensitive: true }).optional(),
  region: z.string().optional(),
  Name: z.string().optional(),
  InstanceType: z.string().optional(),
  Description: z.string().optional(),
  DisplayName: z.string().optional(),
  ImageArn: z.string().optional(),
  ImageName: z.string().optional(),
  IamRoleArn: z.string().optional(),
  EnableDefaultInternetAccess: z.boolean().optional(),
  AppstreamAgentVersion: z.string().optional(),
  VpcConfig: z.object({
    SubnetIds: z.array(z.string()).optional(),
    SecurityGroupIds: z.array(z.string()).optional(),
  }).optional(),
  DomainJoinInfo: z.object({
    DirectoryName: z.string().optional(),
    OrganizationalUnitDistinguishedName: z.string().optional(),
  }).optional(),
  AccessEndpoints: z.array(AccessEndpointSchema).optional(),
  Tags: z.array(TagSchema).optional(),
  SoftwaresToInstall: z.array(z.string()).optional(),
  SoftwaresToUninstall: z.array(z.string()).optional(),
  RootVolumeConfig: z.object({
    VolumeSizeInGb: z.number().int().optional(),
  }).optional(),
  DisableIMDSV1: z.boolean().optional(),
  AgentAccessConfig: z.object({
    Settings: z.array(AgentAccessSettingSchema).describe(
      "The list of agent access settings that define permissions for each agent action. You must specify at least one setting. Agent actions that aren't listed are disabled, so list only the actions that you enable.",
    ).optional(),
    ScreenResolution: z.string().describe(
      "The screen resolution for the agent streaming environment.",
    ).optional(),
    ScreenImageFormat: z.string().describe(
      "The image format for agent screen captures.",
    ).optional(),
    S3BucketArn: z.string().describe(
      "The Amazon Resource Name (ARN) of the Amazon S3 bucket where agent screenshots are stored. Required when ScreenshotsUploadEnabled is true.",
    ).optional(),
    ScreenshotsUploadEnabled: z.boolean().describe(
      "Indicates whether screenshot uploads to Amazon S3 are enabled for agent sessions.",
    ).optional(),
    UserControlMode: z.string().describe(
      "The user control mode for agent sessions. This setting determines how users can interact with agent sessions. Valid values are VIEW_ONLY, VIEW_STOP, and DISABLED.",
    ).optional(),
  }).describe(
    "The configuration for agent access on the image builder. If specified, agent access is enabled for the image builder.",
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

/** Swamp extension model for AppStream ImageBuilder. Registered at `@swamp/aws/appstream/image-builder`. */
export const model = {
  type: "@swamp/aws/appstream/image-builder",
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
      toVersion: "2026.09.16.1",
      description: "Added: DisableIMDSV1",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.10.11.1",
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
      toVersion: "2026.11.20.1",
      description: "Added: AgentAccessConfig",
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
      description: "AppStream ImageBuilder resource state",
      schema: StateSchema,
      lifetime: "infinite",
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description: "Create a AppStream ImageBuilder",
      arguments: z.object({}),
      execute: async (_args: Record<string, never>, context: any) => {
        const g = context.globalArgs;
        const missing = ["InstanceType", "Name"].filter((k) =>
          g[k] === undefined
        );
        if (missing.length > 0) {
          throw new Error(
            "create requires global arguments: " + missing.join(", "),
          );
        }
        const credentials = _buildCredentials(g);
        const desiredState: Record<string, unknown> = {};
        for (const [key, value] of Object.entries(g)) {
          if (_credentialKeys.has(key)) continue;
          if (value !== undefined) desiredState[key] = value;
        }
        const result = await createResource(
          "AWS::AppStream::ImageBuilder",
          desiredState,
          credentials,
        ) as StateData;
        const instanceName = ((result.Name ?? g.Name)?.toString() ?? "current")
          .replace(/[\/\\]/g, "_").replace(/\.\./g, "_").replace(/\0/g, "");
        const handle = await context.writeResource(
          "state",
          instanceName,
          result,
        );
        return { dataHandles: [handle] };
      },
    },
    get: {
      description: "Get a AppStream ImageBuilder",
      arguments: z.object({
        identifier: z.string().describe(
          "The primary identifier of the AppStream ImageBuilder",
        ),
      }),
      execute: async (args: { identifier: string }, context: any) => {
        const credentials = _buildCredentials(context.globalArgs);
        const result = await readResource(
          "AWS::AppStream::ImageBuilder",
          args.identifier,
          credentials,
        ) as StateData;
        const instanceName =
          ((result.Name ?? context.globalArgs.Name)?.toString() ??
            args.identifier).replace(/[\/\\]/g, "_").replace(/\.\./g, "_")
            .replace(/\0/g, "");
        const handle = await context.writeResource(
          "state",
          instanceName,
          result,
        );
        return { dataHandles: [handle] };
      },
    },
    update: {
      description: "Update a AppStream ImageBuilder",
      arguments: z.object({}),
      execute: async (_args: Record<string, never>, context: any) => {
        const g = context.globalArgs;
        const credentials = _buildCredentials(g);
        const instanceName = (g.Name?.toString() ?? "current").replace(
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
        const identifier = existing.Name?.toString();
        if (!identifier) {
          throw new Error("No identifier found in existing state");
        }
        const currentState = await readResource(
          "AWS::AppStream::ImageBuilder",
          identifier,
          credentials,
        ) as StateData;
        const desiredState: Record<string, unknown> = { ...currentState };
        for (const [key, value] of Object.entries(g)) {
          if (_credentialKeys.has(key)) continue;
          if (value !== undefined) desiredState[key] = value;
        }
        const result = await updateResource(
          "AWS::AppStream::ImageBuilder",
          identifier,
          currentState,
          desiredState,
          [
            "Name",
            "InstanceType",
            "ImageArn",
            "ImageName",
            "IamRoleArn",
            "EnableDefaultInternetAccess",
            "AppstreamAgentVersion",
            "VpcConfig",
            "DomainJoinInfo",
            "AccessEndpoints",
            "SoftwaresToInstall",
            "SoftwaresToUninstall",
            "RootVolumeConfig",
            "DisableIMDSV1",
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
      description: "Delete a AppStream ImageBuilder",
      arguments: z.object({
        identifier: z.string().describe(
          "The primary identifier of the AppStream ImageBuilder",
        ),
      }),
      execute: async (args: { identifier: string }, context: any) => {
        const credentials = _buildCredentials(context.globalArgs);
        const { existed, canonical } = await deleteResource(
          "AWS::AppStream::ImageBuilder",
          args.identifier,
          credentials,
        );
        const instanceName =
          (context.globalArgs.Name?.toString() ?? args.identifier).replace(
            /[\/\\]/g,
            "_",
          ).replace(/\.\./g, "_").replace(/\0/g, "");
        return await storeDeleted(
          context,
          { "primary": ["Name"] },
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
      description: "Sync AppStream ImageBuilder state from AWS",
      arguments: z.object({}),
      execute: async (_args: Record<string, never>, context: any) => {
        const g = context.globalArgs;
        const credentials = _buildCredentials(g);
        const instanceName = (g.Name?.toString() ?? "current").replace(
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
        const identifier = existing.Name?.toString();
        if (!identifier) {
          throw new Error("No identifier found in existing state");
        }
        try {
          const result = await readResource(
            "AWS::AppStream::ImageBuilder",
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
      description: "List AppStream ImageBuilder resources",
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
          "AWS::AppStream::ImageBuilder",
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
            (item.properties?.Name?.toString() ?? item.identifier).replace(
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
