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

// Auto-generated extension model for @swamp/aws/networkfirewall/firewall
// Do not edit manually. Re-generate with: deno task generate:aws

// deno-lint-ignore-file no-explicit-any

/**
 * Swamp extension model for NetworkFirewall Firewall (AWS::NetworkFirewall::Firewall).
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

const SubnetMappingSchema = z.object({
  SubnetId: z.string().describe("A SubnetId."),
  IPAddressType: z.string().describe("A IPAddressType").optional(),
});

const AvailabilityZoneMappingSchema = z.object({
  AvailabilityZone: z.string().describe("A AvailabilityZone"),
});

const NatGatewayMappingSchema = z.object({
  NatGatewayId: z.string().describe("The unique identifier of a NAT gateway."),
});

const NatGatewayCreateMappingSchema = z.object({
  SubnetId: z.string().describe(
    "The unique identifier of the subnet that Network Firewall creates the NAT gateway in. This must be a public subnet with a route to an internet gateway.",
  ),
  AllocationIds: z.array(z.string()).describe(
    "The allocation IDs of the Elastic IP addresses to assign to the NAT gateway. At least one is required.",
  ),
  PrivateIps: z.array(z.string()).describe(
    "The private IPv4 addresses for the NAT gateway, from the NAT subnet's range. Specify one for each Elastic IP in AllocationIds.",
  ).optional(),
});

const ListenerPropertySchema = z.object({
  Port: z.number().int().describe(
    "The port the proxy listener accepts traffic on.",
  ).optional(),
  Type: z.enum(["HTTP", "HTTPS"]).describe(
    "The protocol the proxy listener uses.",
  ).optional(),
});

const TagSchema = z.object({
  Key: z.string().min(1).max(128),
  Value: z.string().min(0).max(255),
});

const SubnetMappingStateSchema = z.object({
  SubnetId: z.string(),
  IPAddressType: z.string(),
}).partial();

const AvailabilityZoneMappingStateSchema = z.object({
  AvailabilityZone: z.string(),
}).partial();

const NatGatewayMappingStateSchema = z.object({
  NatGatewayId: z.string(),
}).partial();

const NatGatewayCreateMappingStateSchema = z.object({
  SubnetId: z.string(),
  AllocationIds: z.array(z.string()),
  PrivateIps: z.array(z.string()),
}).partial();

const ListenerPropertyStateSchema = z.object({
  Port: z.number(),
  Type: z.string(),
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
  FirewallName: z.string().min(1).max(128).regex(new RegExp("^[a-zA-Z0-9-]+$"))
    .optional(),
  FirewallPolicyArn: z.string().min(1).max(256).regex(new RegExp("^arn:aws.*$"))
    .describe("A resource ARN.").optional(),
  VpcId: z.string().min(1).max(128).regex(new RegExp("^vpc-[0-9a-f]+$"))
    .optional(),
  SubnetMappings: z.array(SubnetMappingSchema).optional(),
  AvailabilityZoneMappings: z.array(AvailabilityZoneMappingSchema).optional(),
  DeleteProtection: z.boolean().optional(),
  SubnetChangeProtection: z.boolean().optional(),
  AvailabilityZoneChangeProtection: z.boolean().optional(),
  FirewallPolicyChangeProtection: z.boolean().optional(),
  TransitGatewayId: z.string().max(128).regex(new RegExp("^tgw-[0-9a-z]+$"))
    .optional(),
  Description: z.string().max(512).regex(new RegExp("^.*$")).optional(),
  EnabledAnalysisTypes: z.array(z.enum(["TLS_SNI", "HTTP_HOST"])).describe(
    "The types of analysis to enable for the firewall. Can be TLS_SNI, HTTP_HOST, or both.",
  ).optional(),
  NoSourcePreservation: z.boolean().describe(
    "Deprecated. You don't need to specify this property: a firewall that you create with VpcEndpoint and NatGatewayCreateMappings is a proxy-mode firewall. Network Firewall still accepts true, and returns true for a proxy-mode firewall. You can't change this setting after you create the firewall.",
  ).optional(),
  NatGatewayMappings: z.array(NatGatewayMappingSchema).describe(
    "Deprecated. Attaching an existing NAT gateway to a proxy-mode firewall is no longer supported; use NatGatewayCreateMappings so that Network Firewall creates the NAT gateway. A template that sets this property fails.",
  ).optional(),
  NatGatewayCreateMappings: z.array(NatGatewayCreateMappingSchema).describe(
    "NAT gateways for Network Firewall to create and manage for a proxy-mode firewall, one per Availability Zone the firewall serves. Network Firewall creates each NAT gateway in the given subnet with the given Elastic IPs. To expand the firewall into a new Availability Zone, add an endpoint subnet in that zone to VpcEndpoint.SubnetMappings and a matching entry here. This property is write-only: Network Firewall does not return it.",
  ).optional(),
  DeleteAssociatedNatGateways: z.boolean().describe(
    "Whether deleting a proxy-mode firewall also deletes the NAT gateways that Network Firewall created for it from NatGatewayCreateMappings. Defaults to true. Set to false to keep the NAT gateways; they are released from the firewall and keep working as regular NAT gateways. Elastic IP addresses are never released. NAT gateways that Network Firewall did not create are never deleted. Ignored for a firewall that preserves source IP addresses. This property is write-only.",
  ).optional(),
  TransparentFilteringNatScope: z.enum(["NAT_ALL", "NAT_NONE"]).describe(
    "For a proxy-mode firewall, how Network Firewall handles traffic that isn't sent to the proxy (transparent traffic) after inspecting it. NAT_ALL sends it out through the firewall's NAT gateway, translating its source address. NAT_NONE returns it to the network without translation. If you don't specify it for a proxy-mode firewall, Network Firewall uses NAT_ALL. You can't change this setting after you create the firewall.",
  ).optional(),
  ProxySettings: z.object({
    ListenerProperties: z.array(ListenerPropertySchema).optional(),
  }).describe(
    "The proxy listener configuration for a proxy-mode (no source preservation) firewall.",
  ).optional(),
  VpcEndpoint: z.object({
    VpcId: z.string().min(1).max(128).regex(new RegExp("^vpc-[0-9a-f]+$"))
      .describe("The unique identifier of the VPC for the firewall endpoint.")
      .optional(),
    SubnetMappings: z.array(SubnetMappingSchema).optional(),
  }).describe(
    "The VPC and endpoint subnets for a proxy-mode firewall. To create a proxy-mode firewall, provide this and NatGatewayCreateMappings instead of the top-level VpcId and SubnetMappings. VpcId can't be changed after creation. To add an Availability Zone, add an endpoint subnet in that zone here together with a matching NatGatewayCreateMappings entry; to remove an Availability Zone, remove its endpoint subnet.",
  ).optional(),
  Tags: z.array(TagSchema).optional(),
});

const StateSchema = z.object({
  FirewallName: z.string().optional(),
  FirewallArn: z.string(),
  FirewallId: z.string().optional(),
  FirewallPolicyArn: z.string().optional(),
  VpcId: z.string().optional(),
  SubnetMappings: z.array(SubnetMappingStateSchema).optional(),
  AvailabilityZoneMappings: z.array(AvailabilityZoneMappingStateSchema)
    .optional(),
  DeleteProtection: z.boolean().optional(),
  SubnetChangeProtection: z.boolean().optional(),
  AvailabilityZoneChangeProtection: z.boolean().optional(),
  FirewallPolicyChangeProtection: z.boolean().optional(),
  TransitGatewayId: z.string().optional(),
  TransitGatewayAttachmentId: z.string().optional(),
  Description: z.string().optional(),
  EndpointIds: z.array(z.string()).optional(),
  EnabledAnalysisTypes: z.array(z.string()).optional(),
  NoSourcePreservation: z.boolean().optional(),
  NatGatewayMappings: z.array(NatGatewayMappingStateSchema).optional(),
  NatGatewayCreateMappings: z.array(NatGatewayCreateMappingStateSchema)
    .optional(),
  DeleteAssociatedNatGateways: z.boolean().optional(),
  TransparentFilteringNatScope: z.string().optional(),
  ProxySettings: z.object({
    ListenerProperties: z.array(ListenerPropertyStateSchema),
  }).partial().optional(),
  VpcEndpoint: z.object({
    VpcId: z.string(),
    SubnetMappings: z.array(SubnetMappingStateSchema),
  }).partial().optional(),
  NumberOfAssociations: z.number().optional(),
  Tags: z.array(TagStateSchema).optional(),
}).passthrough();

type StateData = Record<string, unknown>;

const InputsSchema = z.object({
  name: z.string().optional(),
  accessKeyId: z.string().meta({ sensitive: true }).optional(),
  secretAccessKey: z.string().meta({ sensitive: true }).optional(),
  sessionToken: z.string().meta({ sensitive: true }).optional(),
  region: z.string().optional(),
  FirewallName: z.string().min(1).max(128).regex(new RegExp("^[a-zA-Z0-9-]+$"))
    .optional(),
  FirewallPolicyArn: z.string().min(1).max(256).regex(new RegExp("^arn:aws.*$"))
    .describe("A resource ARN.").optional(),
  VpcId: z.string().min(1).max(128).regex(new RegExp("^vpc-[0-9a-f]+$"))
    .optional(),
  SubnetMappings: z.array(SubnetMappingSchema).optional(),
  AvailabilityZoneMappings: z.array(AvailabilityZoneMappingSchema).optional(),
  DeleteProtection: z.boolean().optional(),
  SubnetChangeProtection: z.boolean().optional(),
  AvailabilityZoneChangeProtection: z.boolean().optional(),
  FirewallPolicyChangeProtection: z.boolean().optional(),
  TransitGatewayId: z.string().max(128).regex(new RegExp("^tgw-[0-9a-z]+$"))
    .optional(),
  Description: z.string().max(512).regex(new RegExp("^.*$")).optional(),
  EnabledAnalysisTypes: z.array(z.enum(["TLS_SNI", "HTTP_HOST"])).describe(
    "The types of analysis to enable for the firewall. Can be TLS_SNI, HTTP_HOST, or both.",
  ).optional(),
  NoSourcePreservation: z.boolean().describe(
    "Deprecated. You don't need to specify this property: a firewall that you create with VpcEndpoint and NatGatewayCreateMappings is a proxy-mode firewall. Network Firewall still accepts true, and returns true for a proxy-mode firewall. You can't change this setting after you create the firewall.",
  ).optional(),
  NatGatewayMappings: z.array(NatGatewayMappingSchema).describe(
    "Deprecated. Attaching an existing NAT gateway to a proxy-mode firewall is no longer supported; use NatGatewayCreateMappings so that Network Firewall creates the NAT gateway. A template that sets this property fails.",
  ).optional(),
  NatGatewayCreateMappings: z.array(NatGatewayCreateMappingSchema).describe(
    "NAT gateways for Network Firewall to create and manage for a proxy-mode firewall, one per Availability Zone the firewall serves. Network Firewall creates each NAT gateway in the given subnet with the given Elastic IPs. To expand the firewall into a new Availability Zone, add an endpoint subnet in that zone to VpcEndpoint.SubnetMappings and a matching entry here. This property is write-only: Network Firewall does not return it.",
  ).optional(),
  DeleteAssociatedNatGateways: z.boolean().describe(
    "Whether deleting a proxy-mode firewall also deletes the NAT gateways that Network Firewall created for it from NatGatewayCreateMappings. Defaults to true. Set to false to keep the NAT gateways; they are released from the firewall and keep working as regular NAT gateways. Elastic IP addresses are never released. NAT gateways that Network Firewall did not create are never deleted. Ignored for a firewall that preserves source IP addresses. This property is write-only.",
  ).optional(),
  TransparentFilteringNatScope: z.enum(["NAT_ALL", "NAT_NONE"]).describe(
    "For a proxy-mode firewall, how Network Firewall handles traffic that isn't sent to the proxy (transparent traffic) after inspecting it. NAT_ALL sends it out through the firewall's NAT gateway, translating its source address. NAT_NONE returns it to the network without translation. If you don't specify it for a proxy-mode firewall, Network Firewall uses NAT_ALL. You can't change this setting after you create the firewall.",
  ).optional(),
  ProxySettings: z.object({
    ListenerProperties: z.array(ListenerPropertySchema).optional(),
  }).describe(
    "The proxy listener configuration for a proxy-mode (no source preservation) firewall.",
  ).optional(),
  VpcEndpoint: z.object({
    VpcId: z.string().min(1).max(128).regex(new RegExp("^vpc-[0-9a-f]+$"))
      .describe("The unique identifier of the VPC for the firewall endpoint.")
      .optional(),
    SubnetMappings: z.array(SubnetMappingSchema).optional(),
  }).describe(
    "The VPC and endpoint subnets for a proxy-mode firewall. To create a proxy-mode firewall, provide this and NatGatewayCreateMappings instead of the top-level VpcId and SubnetMappings. VpcId can't be changed after creation. To add an Availability Zone, add an endpoint subnet in that zone here together with a matching NatGatewayCreateMappings entry; to remove an Availability Zone, remove its endpoint subnet.",
  ).optional(),
  Tags: z.array(TagSchema).optional(),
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

/** Swamp extension model for NetworkFirewall Firewall. Registered at `@swamp/aws/networkfirewall/firewall`. */
export const model = {
  type: "@swamp/aws/networkfirewall/firewall",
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
      toVersion: "2026.10.13.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.10.17.1",
      description:
        "Added: NoSourcePreservation, NatGatewayMappings, ProxySettings, VpcEndpoint",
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
      toVersion: "2026.12.03.1",
      description:
        "Added: NatGatewayCreateMappings, DeleteAssociatedNatGateways, TransparentFilteringNatScope",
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
      description: "NetworkFirewall Firewall resource state",
      schema: StateSchema,
      lifetime: "infinite",
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description: "Create a NetworkFirewall Firewall",
      arguments: z.object({}),
      execute: async (_args: Record<string, never>, context: any) => {
        const g = context.globalArgs;
        const missing = ["FirewallName", "FirewallPolicyArn"].filter((k) =>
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
          "AWS::NetworkFirewall::Firewall",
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
      description: "Get a NetworkFirewall Firewall",
      arguments: z.object({
        identifier: z.string().describe(
          "The primary identifier of the NetworkFirewall Firewall",
        ),
      }),
      execute: async (args: { identifier: string }, context: any) => {
        const credentials = _buildCredentials(context.globalArgs);
        const result = await readResource(
          "AWS::NetworkFirewall::Firewall",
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
      description: "Update a NetworkFirewall Firewall",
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
        const identifier = existing.FirewallArn?.toString();
        if (!identifier) {
          throw new Error("No identifier found in existing state");
        }
        const currentState = await readResource(
          "AWS::NetworkFirewall::Firewall",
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
          "AWS::NetworkFirewall::Firewall",
          identifier,
          currentState,
          desiredState,
          [
            "VpcId",
            "FirewallName",
            "NoSourcePreservation",
            "TransparentFilteringNatScope",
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
      description: "Delete a NetworkFirewall Firewall",
      arguments: z.object({
        identifier: z.string().describe(
          "The primary identifier of the NetworkFirewall Firewall",
        ),
      }),
      execute: async (args: { identifier: string }, context: any) => {
        const credentials = _buildCredentials(context.globalArgs);
        const { existed, canonical } = await deleteResource(
          "AWS::NetworkFirewall::Firewall",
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
          { "primary": ["FirewallArn"] },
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
      description: "Sync NetworkFirewall Firewall state from AWS",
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
        const identifier = existing.FirewallArn?.toString();
        if (!identifier) {
          throw new Error("No identifier found in existing state");
        }
        try {
          const result = await readResource(
            "AWS::NetworkFirewall::Firewall",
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
      description: "List NetworkFirewall Firewall resources",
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
          "AWS::NetworkFirewall::Firewall",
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
            (item.properties?.FirewallArn?.toString() ?? item.identifier)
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
