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

// Auto-generated extension model for @swamp/aws/securityagent/private-connection
// Do not edit manually. Re-generate with: deno task generate:aws

// deno-lint-ignore-file no-explicit-any

/**
 * Swamp extension model for SecurityAgent PrivateConnection (AWS::SecurityAgent::PrivateConnection).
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

const ServiceManagedSchema = z.object({
  HostAddress: z.string().describe(
    "The IP address or DNS name of the target resource.",
  ),
  VpcId: z.string().describe(
    "The VPC to create the service-managed resource gateway in.",
  ),
  SubnetIds: z.array(z.string()).describe(
    "The subnets that the service-managed resource gateway spans.",
  ),
  SecurityGroupIds: z.array(z.string()).describe(
    "The security groups to attach to the service-managed resource gateway.",
  ).optional(),
  IpAddressType: z.enum(["IPV4", "IPV6", "DUAL_STACK"]).describe(
    "The IP address type of the service-managed resource gateway.",
  ).optional(),
  Ipv4AddressesPerEni: z.number().int().describe(
    "The number of IPv4 addresses in each elastic network interface for the service-managed resource gateway.",
  ).optional(),
  PortRanges: z.array(z.string()).describe(
    "The TCP port ranges that a consumer can use to access the resource.",
  ).optional(),
  DnsResolution: z.enum(["PUBLIC", "IN_VPC"]).describe(
    "The DNS resolution mode for the resource gateway.",
  ).optional(),
});

const SelfManagedSchema = z.object({
  ResourceConfigurationId: z.string().describe(
    "The identifier or ARN of the resource configuration.",
  ),
});

const TagSchema = z.object({
  Key: z.string().describe("The key name of the tag."),
  Value: z.string().describe("The value for the tag."),
});

const ServiceManagedStateSchema = z.object({
  HostAddress: z.string(),
  VpcId: z.string(),
  SubnetIds: z.array(z.string()),
  SecurityGroupIds: z.array(z.string()),
  IpAddressType: z.string(),
  Ipv4AddressesPerEni: z.number(),
  PortRanges: z.array(z.string()),
  DnsResolution: z.string(),
}).partial();

const SelfManagedStateSchema = z.object({
  ResourceConfigurationId: z.string(),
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
  PrivateConnectionName: z.string().describe(
    "A unique name for the private connection within your account.",
  ).optional(),
  Mode: z.object({
    ServiceManaged: ServiceManagedSchema.describe(
      "The configuration for a service-managed private connection, where the service manages the resource gateway lifecycle.",
    ).optional(),
    SelfManaged: SelfManagedSchema.describe(
      "The configuration for a self-managed private connection, where you manage your own resource configuration.",
    ).optional(),
  }).describe(
    "The configuration for the private connection. Specify either a service-managed or a self-managed mode.",
  ).optional(),
  Certificate: z.string().describe(
    "The PEM-encoded certificate chain for the private connection.",
  ).optional(),
  Tags: z.array(TagSchema).describe(
    "The tags attached to the private connection.",
  ).optional(),
});

const StateSchema = z.object({
  Arn: z.string(),
  PrivateConnectionName: z.string().optional(),
  Mode: z.object({
    ServiceManaged: ServiceManagedStateSchema,
    SelfManaged: SelfManagedStateSchema,
  }).partial().optional(),
  Certificate: z.string().optional(),
  Type: z.string().optional(),
  Status: z.string().optional(),
  ResourceGatewayId: z.string().optional(),
  HostAddress: z.string().optional(),
  VpcId: z.string().optional(),
  ResourceConfigurationId: z.string().optional(),
  CertificateExpiryTime: z.string().optional(),
  DnsResolution: z.string().optional(),
  Tags: z.array(TagStateSchema).optional(),
}).passthrough();

type StateData = Record<string, unknown>;

const InputsSchema = z.object({
  name: z.string().optional(),
  accessKeyId: z.string().meta({ sensitive: true }).optional(),
  secretAccessKey: z.string().meta({ sensitive: true }).optional(),
  sessionToken: z.string().meta({ sensitive: true }).optional(),
  region: z.string().optional(),
  PrivateConnectionName: z.string().describe(
    "A unique name for the private connection within your account.",
  ).optional(),
  Mode: z.object({
    ServiceManaged: ServiceManagedSchema.describe(
      "The configuration for a service-managed private connection, where the service manages the resource gateway lifecycle.",
    ).optional(),
    SelfManaged: SelfManagedSchema.describe(
      "The configuration for a self-managed private connection, where you manage your own resource configuration.",
    ).optional(),
  }).describe(
    "The configuration for the private connection. Specify either a service-managed or a self-managed mode.",
  ).optional(),
  Certificate: z.string().describe(
    "The PEM-encoded certificate chain for the private connection.",
  ).optional(),
  Tags: z.array(TagSchema).describe(
    "The tags attached to the private connection.",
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

/** Swamp extension model for SecurityAgent PrivateConnection. Registered at `@swamp/aws/securityagent/private-connection`. */
export const model = {
  type: "@swamp/aws/securityagent/private-connection",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.10.25.1",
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
      description: "SecurityAgent PrivateConnection resource state",
      schema: StateSchema,
      lifetime: "infinite",
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description: "Create a SecurityAgent PrivateConnection",
      arguments: z.object({}),
      execute: async (_args: Record<string, never>, context: any) => {
        const g = context.globalArgs;
        const missing = ["PrivateConnectionName"].filter((k) =>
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
          if (key === "name") continue;
          if (_credentialKeys.has(key)) continue;
          if (value !== undefined) desiredState[key] = value;
        }
        const result = await createResource(
          "AWS::SecurityAgent::PrivateConnection",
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
      description: "Get a SecurityAgent PrivateConnection",
      arguments: z.object({
        identifier: z.string().describe(
          "The primary identifier of the SecurityAgent PrivateConnection",
        ),
      }),
      execute: async (args: { identifier: string }, context: any) => {
        const credentials = _buildCredentials(context.globalArgs);
        const result = await readResource(
          "AWS::SecurityAgent::PrivateConnection",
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
      description: "Update a SecurityAgent PrivateConnection",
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
          "AWS::SecurityAgent::PrivateConnection",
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
          "AWS::SecurityAgent::PrivateConnection",
          identifier,
          currentState,
          desiredState,
          ["PrivateConnectionName", "Mode"],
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
      description: "Delete a SecurityAgent PrivateConnection",
      arguments: z.object({
        identifier: z.string().describe(
          "The primary identifier of the SecurityAgent PrivateConnection",
        ),
      }),
      execute: async (args: { identifier: string }, context: any) => {
        const credentials = _buildCredentials(context.globalArgs);
        const { existed, canonical } = await deleteResource(
          "AWS::SecurityAgent::PrivateConnection",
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
          { "primary": ["Arn"], "additional": [["PrivateConnectionName"]] },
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
      description: "Sync SecurityAgent PrivateConnection state from AWS",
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
            "AWS::SecurityAgent::PrivateConnection",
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
      description: "List SecurityAgent PrivateConnection resources",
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
          "AWS::SecurityAgent::PrivateConnection",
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
