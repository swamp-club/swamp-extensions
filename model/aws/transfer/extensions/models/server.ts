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

// Auto-generated extension model for @swamp/aws/transfer/server
// Do not edit manually. Re-generate with: deno task generate:aws

// deno-lint-ignore-file no-explicit-any no-control-regex

/**
 * Swamp extension model for Transfer Server (AWS::Transfer::Server).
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

const ProxyConfigSchema = z.object({
  SftpMode: z.enum(["PROXY_PROTOCOL_V2_ENFORCED", "NONE"]).optional(),
});

const SftpPortWithOptionsSchema = z.object({
  SftpPort: z.number().int().min(1).max(65535),
  CommunicationMode: z.enum(["CLIENT_TALK_FIRST", "SERVER_TALK_FIRST"])
    .optional(),
});

const TagSchema = z.object({
  Key: z.string().min(0).max(128),
  Value: z.string().min(0).max(256),
});

const WorkflowDetailSchema = z.object({
  WorkflowId: z.string().min(19).max(19).regex(
    new RegExp("^w-([a-z0-9]{17})$"),
  ),
  ExecutionRole: z.string().min(20).max(2048).regex(
    new RegExp("^arn:.*role/\\S+$"),
  ),
});

const ProxyConfigStateSchema = z.object({
  SftpMode: z.string(),
}).partial();

const SftpPortWithOptionsStateSchema = z.object({
  SftpPort: z.number(),
  CommunicationMode: z.string(),
}).partial();

const TagStateSchema = z.object({
  Key: z.string(),
  Value: z.string(),
}).partial();

const WorkflowDetailStateSchema = z.object({
  WorkflowId: z.string(),
  ExecutionRole: z.string(),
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
  Certificate: z.string().min(0).max(1600).optional(),
  CreateWithHostKey: z.boolean().describe(
    "When this property is `true`, AWS Transfer Family will generate an initial host key for your server, making it immediately available to SFTP clients. When set to `false`, clients will not be able to establish an SFTP session until you import one or more host keys (see AWS::Transfer::HostKey). This property cannot be changed after resource creation. Default: `true`.",
  ).optional(),
  Domain: z.enum(["S3", "EFS"]).optional(),
  EndpointDetails: z.object({
    AddressAllocationIds: z.array(z.string()).optional(),
    SubnetIds: z.array(z.string()).optional(),
    VpcEndpointId: z.string().min(22).max(22).regex(
      new RegExp("^vpce-[0-9a-f]{17}$"),
    ).optional(),
    VpcId: z.string().optional(),
    SecurityGroupIds: z.array(
      z.string().min(11).max(20).regex(new RegExp("^sg-[0-9a-f]{8,17}$")),
    ).optional(),
  }).optional(),
  EndpointType: z.enum(["PUBLIC", "VPC", "VPC_ENDPOINT"]).optional(),
  IdentityProviderDetails: z.object({
    Url: z.string().min(0).max(255).optional(),
    InvocationRole: z.string().min(20).max(2048).regex(
      new RegExp("^arn:.*role/\\S+$"),
    ).optional(),
    DirectoryId: z.string().min(12).max(12).regex(
      new RegExp("^d-[0-9a-f]{10}$"),
    ).optional(),
    Function: z.string().min(1).max(170).regex(
      new RegExp("^arn:[a-z-]+:lambda:.*$"),
    ).optional(),
    SftpAuthenticationMethods: z.enum([
      "PASSWORD",
      "PUBLIC_KEY",
      "PUBLIC_KEY_OR_PASSWORD",
      "PUBLIC_KEY_AND_PASSWORD",
    ]).optional(),
  }).optional(),
  IdentityProviderType: z.enum([
    "SERVICE_MANAGED",
    "API_GATEWAY",
    "AWS_DIRECTORY_SERVICE",
    "AWS_LAMBDA",
  ]).optional(),
  IpAddressType: z.enum(["IPV4", "DUALSTACK"]).optional(),
  LoggingRole: z.string().min(0).max(2048).regex(
    new RegExp("^(|arn:.*role/\\S+)$"),
  ).optional(),
  PostAuthenticationLoginBanner: z.string().min(0).max(4096).regex(
    new RegExp("^[\\x09-\\x0D\\x20-\\x7E]*$"),
  ).optional(),
  PreAuthenticationLoginBanner: z.string().min(0).max(4096).regex(
    new RegExp("^[\\x09-\\x0D\\x20-\\x7E]*$"),
  ).optional(),
  ProtocolDetails: z.object({
    PassiveIp: z.string().min(0).max(15).optional(),
    TlsSessionResumptionMode: z.enum(["DISABLED", "ENABLED", "ENFORCED"])
      .optional(),
    SetStatOption: z.enum(["DEFAULT", "ENABLE_NO_OP"]).optional(),
    As2Transports: z.array(z.enum(["HTTP"])).optional(),
    ProxyConfig: ProxyConfigSchema.optional(),
    SftpPorts: z.array(SftpPortWithOptionsSchema).optional(),
  }).optional(),
  Protocols: z.array(z.enum(["SFTP", "FTP", "FTPS", "AS2"])).optional(),
  S3StorageOptions: z.object({
    DirectoryListingOptimization: z.enum(["ENABLED", "DISABLED"]).describe(
      "Indicates whether optimization to directory listing on S3 servers is used. Disabled by default for compatibility.",
    ).optional(),
  }).optional(),
  SecurityPolicyName: z.string().min(0).max(100).regex(
    new RegExp("^TransferSecurityPolicy-.+$"),
  ).optional(),
  StructuredLogDestinations: z.array(
    z.string().min(20).max(1600).regex(new RegExp("^arn:\\S+$")),
  ).optional(),
  Tags: z.array(TagSchema).optional(),
  WorkflowDetails: z.object({
    OnUpload: z.array(WorkflowDetailSchema).optional(),
    OnPartialUpload: z.array(WorkflowDetailSchema).optional(),
  }).optional(),
});

const StateSchema = z.object({
  Arn: z.string(),
  As2ServiceManagedEgressIpAddresses: z.array(z.string()).optional(),
  Certificate: z.string().optional(),
  CreateWithHostKey: z.boolean().optional(),
  Domain: z.string().optional(),
  EndpointDetails: z.object({
    AddressAllocationIds: z.array(z.string()),
    SubnetIds: z.array(z.string()),
    VpcEndpointId: z.string(),
    VpcId: z.string(),
    SecurityGroupIds: z.array(z.string()),
  }).partial().optional(),
  EndpointType: z.string().optional(),
  IdentityProviderDetails: z.object({
    Url: z.string(),
    InvocationRole: z.string(),
    DirectoryId: z.string(),
    Function: z.string(),
    SftpAuthenticationMethods: z.string(),
  }).partial().optional(),
  IdentityProviderType: z.string().optional(),
  IpAddressType: z.string().optional(),
  LoggingRole: z.string().optional(),
  PostAuthenticationLoginBanner: z.string().optional(),
  PreAuthenticationLoginBanner: z.string().optional(),
  ProtocolDetails: z.object({
    PassiveIp: z.string(),
    TlsSessionResumptionMode: z.string(),
    SetStatOption: z.string(),
    As2Transports: z.array(z.string()),
    ProxyConfig: ProxyConfigStateSchema,
    SftpPorts: z.array(SftpPortWithOptionsStateSchema),
  }).partial().optional(),
  Protocols: z.array(z.string()).optional(),
  S3StorageOptions: z.object({
    DirectoryListingOptimization: z.string(),
  }).partial().optional(),
  SecurityPolicyName: z.string().optional(),
  ServerId: z.string().optional(),
  State: z.string().optional(),
  StructuredLogDestinations: z.array(z.string()).optional(),
  Tags: z.array(TagStateSchema).optional(),
  WorkflowDetails: z.object({
    OnUpload: z.array(WorkflowDetailStateSchema),
    OnPartialUpload: z.array(WorkflowDetailStateSchema),
  }).partial().optional(),
}).passthrough();

type StateData = Record<string, unknown>;

const InputsSchema = z.object({
  name: z.string().optional(),
  accessKeyId: z.string().meta({ sensitive: true }).optional(),
  secretAccessKey: z.string().meta({ sensitive: true }).optional(),
  sessionToken: z.string().meta({ sensitive: true }).optional(),
  region: z.string().optional(),
  Certificate: z.string().min(0).max(1600).optional(),
  CreateWithHostKey: z.boolean().describe(
    "When this property is `true`, AWS Transfer Family will generate an initial host key for your server, making it immediately available to SFTP clients. When set to `false`, clients will not be able to establish an SFTP session until you import one or more host keys (see AWS::Transfer::HostKey). This property cannot be changed after resource creation. Default: `true`.",
  ).optional(),
  Domain: z.enum(["S3", "EFS"]).optional(),
  EndpointDetails: z.object({
    AddressAllocationIds: z.array(z.string()).optional(),
    SubnetIds: z.array(z.string()).optional(),
    VpcEndpointId: z.string().min(22).max(22).regex(
      new RegExp("^vpce-[0-9a-f]{17}$"),
    ).optional(),
    VpcId: z.string().optional(),
    SecurityGroupIds: z.array(
      z.string().min(11).max(20).regex(new RegExp("^sg-[0-9a-f]{8,17}$")),
    ).optional(),
  }).optional(),
  EndpointType: z.enum(["PUBLIC", "VPC", "VPC_ENDPOINT"]).optional(),
  IdentityProviderDetails: z.object({
    Url: z.string().min(0).max(255).optional(),
    InvocationRole: z.string().min(20).max(2048).regex(
      new RegExp("^arn:.*role/\\S+$"),
    ).optional(),
    DirectoryId: z.string().min(12).max(12).regex(
      new RegExp("^d-[0-9a-f]{10}$"),
    ).optional(),
    Function: z.string().min(1).max(170).regex(
      new RegExp("^arn:[a-z-]+:lambda:.*$"),
    ).optional(),
    SftpAuthenticationMethods: z.enum([
      "PASSWORD",
      "PUBLIC_KEY",
      "PUBLIC_KEY_OR_PASSWORD",
      "PUBLIC_KEY_AND_PASSWORD",
    ]).optional(),
  }).optional(),
  IdentityProviderType: z.enum([
    "SERVICE_MANAGED",
    "API_GATEWAY",
    "AWS_DIRECTORY_SERVICE",
    "AWS_LAMBDA",
  ]).optional(),
  IpAddressType: z.enum(["IPV4", "DUALSTACK"]).optional(),
  LoggingRole: z.string().min(0).max(2048).regex(
    new RegExp("^(|arn:.*role/\\S+)$"),
  ).optional(),
  PostAuthenticationLoginBanner: z.string().min(0).max(4096).regex(
    new RegExp("^[\\x09-\\x0D\\x20-\\x7E]*$"),
  ).optional(),
  PreAuthenticationLoginBanner: z.string().min(0).max(4096).regex(
    new RegExp("^[\\x09-\\x0D\\x20-\\x7E]*$"),
  ).optional(),
  ProtocolDetails: z.object({
    PassiveIp: z.string().min(0).max(15).optional(),
    TlsSessionResumptionMode: z.enum(["DISABLED", "ENABLED", "ENFORCED"])
      .optional(),
    SetStatOption: z.enum(["DEFAULT", "ENABLE_NO_OP"]).optional(),
    As2Transports: z.array(z.enum(["HTTP"])).optional(),
    ProxyConfig: ProxyConfigSchema.optional(),
    SftpPorts: z.array(SftpPortWithOptionsSchema).optional(),
  }).optional(),
  Protocols: z.array(z.enum(["SFTP", "FTP", "FTPS", "AS2"])).optional(),
  S3StorageOptions: z.object({
    DirectoryListingOptimization: z.enum(["ENABLED", "DISABLED"]).describe(
      "Indicates whether optimization to directory listing on S3 servers is used. Disabled by default for compatibility.",
    ).optional(),
  }).optional(),
  SecurityPolicyName: z.string().min(0).max(100).regex(
    new RegExp("^TransferSecurityPolicy-.+$"),
  ).optional(),
  StructuredLogDestinations: z.array(
    z.string().min(20).max(1600).regex(new RegExp("^arn:\\S+$")),
  ).optional(),
  Tags: z.array(TagSchema).optional(),
  WorkflowDetails: z.object({
    OnUpload: z.array(WorkflowDetailSchema).optional(),
    OnPartialUpload: z.array(WorkflowDetailSchema).optional(),
  }).optional(),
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

/** Swamp extension model for Transfer Server. Registered at `@swamp/aws/transfer/server`. */
export const model = {
  type: "@swamp/aws/transfer/server",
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
      toVersion: "2026.09.22.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.10.11.1",
      description: "Added: CreateWithHostKey",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.10.14.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.10.23.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.10.31.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.11.08.1",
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
      description: "Transfer Server resource state",
      schema: StateSchema,
      lifetime: "infinite",
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description: "Create a Transfer Server",
      arguments: z.object({}),
      execute: async (_args: Record<string, never>, context: any) => {
        const g = context.globalArgs;
        const credentials = _buildCredentials(g);
        const desiredState: Record<string, unknown> = {};
        for (const [key, value] of Object.entries(g)) {
          if (key === "name") continue;
          if (_credentialKeys.has(key)) continue;
          if (value !== undefined) desiredState[key] = value;
        }
        const result = await createResource(
          "AWS::Transfer::Server",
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
      description: "Get a Transfer Server",
      arguments: z.object({
        identifier: z.string().describe(
          "The primary identifier of the Transfer Server",
        ),
      }),
      execute: async (args: { identifier: string }, context: any) => {
        const credentials = _buildCredentials(context.globalArgs);
        const result = await readResource(
          "AWS::Transfer::Server",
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
      description: "Update a Transfer Server",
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
          "AWS::Transfer::Server",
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
          "AWS::Transfer::Server",
          identifier,
          currentState,
          desiredState,
          ["Domain"],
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
      description: "Delete a Transfer Server",
      arguments: z.object({
        identifier: z.string().describe(
          "The primary identifier of the Transfer Server",
        ),
      }),
      execute: async (args: { identifier: string }, context: any) => {
        const credentials = _buildCredentials(context.globalArgs);
        const { existed, canonical } = await deleteResource(
          "AWS::Transfer::Server",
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
          { "primary": ["Arn"], "additional": [["ServerId"]] },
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
      description: "Sync Transfer Server state from AWS",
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
            "AWS::Transfer::Server",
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
      description: "List Transfer Server resources",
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
          "AWS::Transfer::Server",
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
