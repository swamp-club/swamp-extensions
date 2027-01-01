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

// Auto-generated extension model for @swamp/aws/networkmanager/vpc-attachment
// Do not edit manually. Re-generate with: deno task generate:aws

// deno-lint-ignore-file no-explicit-any

/**
 * Swamp extension model for NetworkManager VpcAttachment (AWS::NetworkManager::VpcAttachment).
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
  Key: z.string().describe(
    "The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _,., /, =, +, and -.",
  ),
  Value: z.string().describe(
    "The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _,., /, =, +, and -.",
  ),
});

const NatRuleSchema = z.object({
  RuleNumber: z.number().int().min(1).max(32766).describe(
    "The rule number that uniquely identifies the NAT rule on the attachment.",
  ),
  MatchSourceCidr: z.string().min(9).max(18).regex(
    new RegExp(
      "^((25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\\.){3}(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)/([0-9]|[1-2][0-9]|3[0-2])$",
    ),
  ).describe(
    "The IPv4 CIDR that source traffic is matched against for translation.",
  ),
  NatCidr: z.string().min(9).max(18).regex(
    new RegExp(
      "^((25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\\.){3}(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)/([0-9]|[1-2][0-9]|3[0-2])$",
    ),
  ).describe(
    "The IPv4 CIDR that matched source traffic is translated into. Must have the same prefix length as MatchSourceCidr.",
  ),
});

const TagStateSchema = z.object({
  Key: z.string(),
  Value: z.string(),
}).partial();

const NatRuleStateSchema = z.object({
  RuleNumber: z.number(),
  MatchSourceCidr: z.string(),
  NatCidr: z.string(),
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
  CoreNetworkId: z.string().describe(
    "The ID of a core network for the VPC attachment.",
  ).optional(),
  VpcArn: z.string().describe("The ARN of the VPC.").optional(),
  ProposedSegmentChange: z.object({
    Tags: z.array(TagSchema).describe(
      "The key-value tags that changed for the segment.",
    ).optional(),
    AttachmentPolicyRuleNumber: z.number().int().describe(
      "The rule number in the policy document that applies to this change.",
    ).optional(),
    SegmentName: z.string().describe("The name of the segment to change.")
      .optional(),
  }).describe("The attachment to move from one segment to another.").optional(),
  ProposedNetworkFunctionGroupChange: z.object({
    Tags: z.array(TagSchema).describe(
      "The key-value tags that changed for the network function group.",
    ).optional(),
    AttachmentPolicyRuleNumber: z.number().int().describe(
      "The rule number in the policy document that applies to this change.",
    ).optional(),
    NetworkFunctionGroupName: z.string().describe(
      "The name of the network function group to change.",
    ).optional(),
  }).describe(
    "The attachment to move from one network function group to another.",
  ).optional(),
  RoutingPolicyLabel: z.string().describe("Routing policy label").optional(),
  Tags: z.array(TagSchema).describe("Tags for the attachment.").optional(),
  SubnetArns: z.array(z.string()).describe("Subnet Arn list").optional(),
  Options: z.object({
    Ipv6Support: z.boolean().describe(
      "Indicates whether to enable Ipv6 Support for Vpc Attachment. Valid Values: enable | disable",
    ).optional(),
    ApplianceModeSupport: z.boolean().describe(
      "Indicates whether to enable ApplianceModeSupport Support for Vpc Attachment. Valid Values: true | false",
    ).optional(),
    DnsSupport: z.boolean().describe(
      "Indicates whether to enable private DNS Support for Vpc Attachment. Valid Values: true | false",
    ).optional(),
    SecurityGroupReferencingSupport: z.boolean().describe(
      "Indicates whether to enable Security Group Referencing Support for Vpc Attachment. Valid Values: true | false",
    ).optional(),
  }).describe("Vpc options of the attachment.").optional(),
  NatGatewaySupport: z.enum(["ENABLE", "DISABLE"]).describe(
    "Whether NAT gateway support is enabled on the attachment. Required when NatGatewayRules lists rules. Set to DISABLE with NatGatewayRules to keep the rules on the attachment without translating traffic, and set it to ENABLE to activate them again. An attachment that is pending acceptance applies this setting once it is accepted. Only the core network owner can configure or read NAT gateway settings. Not available in AWS GovCloud (US).",
  ).optional(),
  NatGatewayRules: z.array(NatRuleSchema).describe(
    "The complete set of NAT gateway rules on the attachment. Updating this property replaces the entire rule set, and rules left out of the new value are removed. To remove all rules, specify an empty list or remove this property. NAT gateway support can't be enabled without rules, so it is then disabled unless NatGatewaySupport is specified. Only the core network owner can configure NAT gateway rules. The rules aren't returned when the attachment is read, so drift detection doesn't check them. Not available in AWS GovCloud (US).",
  ).optional(),
});

const StateSchema = z.object({
  CoreNetworkId: z.string().optional(),
  CoreNetworkArn: z.string().optional(),
  AttachmentId: z.string(),
  OwnerAccountId: z.string().optional(),
  AttachmentType: z.string().optional(),
  State: z.string().optional(),
  EdgeLocation: z.string().optional(),
  VpcArn: z.string().optional(),
  ResourceArn: z.string().optional(),
  AttachmentPolicyRuleNumber: z.number().optional(),
  SegmentName: z.string().optional(),
  ProposedSegmentChange: z.object({
    Tags: z.array(TagStateSchema),
    AttachmentPolicyRuleNumber: z.number(),
    SegmentName: z.string(),
  }).partial().optional(),
  NetworkFunctionGroupName: z.string().optional(),
  ProposedNetworkFunctionGroupChange: z.object({
    Tags: z.array(TagStateSchema),
    AttachmentPolicyRuleNumber: z.number(),
    NetworkFunctionGroupName: z.string(),
  }).partial().optional(),
  RoutingPolicyLabel: z.string().optional(),
  Tags: z.array(TagStateSchema).optional(),
  CreatedAt: z.string().optional(),
  UpdatedAt: z.string().optional(),
  SubnetArns: z.array(z.string()).optional(),
  Options: z.object({
    Ipv6Support: z.boolean(),
    ApplianceModeSupport: z.boolean(),
    DnsSupport: z.boolean(),
    SecurityGroupReferencingSupport: z.boolean(),
  }).partial().optional(),
  NatGatewaySupport: z.string().optional(),
  NatSystemRouteSupport: z.boolean().optional(),
  NatGatewayRules: z.array(NatRuleStateSchema).optional(),
  LastModificationErrors: z.array(z.string()).optional(),
}).passthrough();

type StateData = Record<string, unknown>;

const InputsSchema = z.object({
  name: z.string().optional(),
  accessKeyId: z.string().meta({ sensitive: true }).optional(),
  secretAccessKey: z.string().meta({ sensitive: true }).optional(),
  sessionToken: z.string().meta({ sensitive: true }).optional(),
  region: z.string().optional(),
  CoreNetworkId: z.string().describe(
    "The ID of a core network for the VPC attachment.",
  ).optional(),
  VpcArn: z.string().describe("The ARN of the VPC.").optional(),
  ProposedSegmentChange: z.object({
    Tags: z.array(TagSchema).describe(
      "The key-value tags that changed for the segment.",
    ).optional(),
    AttachmentPolicyRuleNumber: z.number().int().describe(
      "The rule number in the policy document that applies to this change.",
    ).optional(),
    SegmentName: z.string().describe("The name of the segment to change.")
      .optional(),
  }).describe("The attachment to move from one segment to another.").optional(),
  ProposedNetworkFunctionGroupChange: z.object({
    Tags: z.array(TagSchema).describe(
      "The key-value tags that changed for the network function group.",
    ).optional(),
    AttachmentPolicyRuleNumber: z.number().int().describe(
      "The rule number in the policy document that applies to this change.",
    ).optional(),
    NetworkFunctionGroupName: z.string().describe(
      "The name of the network function group to change.",
    ).optional(),
  }).describe(
    "The attachment to move from one network function group to another.",
  ).optional(),
  RoutingPolicyLabel: z.string().describe("Routing policy label").optional(),
  Tags: z.array(TagSchema).describe("Tags for the attachment.").optional(),
  SubnetArns: z.array(z.string()).describe("Subnet Arn list").optional(),
  Options: z.object({
    Ipv6Support: z.boolean().describe(
      "Indicates whether to enable Ipv6 Support for Vpc Attachment. Valid Values: enable | disable",
    ).optional(),
    ApplianceModeSupport: z.boolean().describe(
      "Indicates whether to enable ApplianceModeSupport Support for Vpc Attachment. Valid Values: true | false",
    ).optional(),
    DnsSupport: z.boolean().describe(
      "Indicates whether to enable private DNS Support for Vpc Attachment. Valid Values: true | false",
    ).optional(),
    SecurityGroupReferencingSupport: z.boolean().describe(
      "Indicates whether to enable Security Group Referencing Support for Vpc Attachment. Valid Values: true | false",
    ).optional(),
  }).describe("Vpc options of the attachment.").optional(),
  NatGatewaySupport: z.enum(["ENABLE", "DISABLE"]).describe(
    "Whether NAT gateway support is enabled on the attachment. Required when NatGatewayRules lists rules. Set to DISABLE with NatGatewayRules to keep the rules on the attachment without translating traffic, and set it to ENABLE to activate them again. An attachment that is pending acceptance applies this setting once it is accepted. Only the core network owner can configure or read NAT gateway settings. Not available in AWS GovCloud (US).",
  ).optional(),
  NatGatewayRules: z.array(NatRuleSchema).describe(
    "The complete set of NAT gateway rules on the attachment. Updating this property replaces the entire rule set, and rules left out of the new value are removed. To remove all rules, specify an empty list or remove this property. NAT gateway support can't be enabled without rules, so it is then disabled unless NatGatewaySupport is specified. Only the core network owner can configure NAT gateway rules. The rules aren't returned when the attachment is read, so drift detection doesn't check them. Not available in AWS GovCloud (US).",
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

/** Swamp extension model for NetworkManager VpcAttachment. Registered at `@swamp/aws/networkmanager/vpc-attachment`. */
export const model = {
  type: "@swamp/aws/networkmanager/vpc-attachment",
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
      toVersion: "2026.09.10.1",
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
      toVersion: "2026.11.10.1",
      description: "Added: NatGatewaySupport, NatGatewayRules",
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
      description: "NetworkManager VpcAttachment resource state",
      schema: StateSchema,
      lifetime: "infinite",
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description: "Create a NetworkManager VpcAttachment",
      arguments: z.object({}),
      execute: async (_args: Record<string, never>, context: any) => {
        const g = context.globalArgs;
        const missing = ["CoreNetworkId", "SubnetArns", "VpcArn"].filter((k) =>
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
          "AWS::NetworkManager::VpcAttachment",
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
      description: "Get a NetworkManager VpcAttachment",
      arguments: z.object({
        identifier: z.string().describe(
          "The primary identifier of the NetworkManager VpcAttachment",
        ),
      }),
      execute: async (args: { identifier: string }, context: any) => {
        const credentials = _buildCredentials(context.globalArgs);
        const result = await readResource(
          "AWS::NetworkManager::VpcAttachment",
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
      description: "Update a NetworkManager VpcAttachment",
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
        const identifier = existing.AttachmentId?.toString();
        if (!identifier) {
          throw new Error("No identifier found in existing state");
        }
        const currentState = await readResource(
          "AWS::NetworkManager::VpcAttachment",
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
          "AWS::NetworkManager::VpcAttachment",
          identifier,
          currentState,
          desiredState,
          ["CoreNetworkId", "VpcArn"],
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
      description: "Delete a NetworkManager VpcAttachment",
      arguments: z.object({
        identifier: z.string().describe(
          "The primary identifier of the NetworkManager VpcAttachment",
        ),
      }),
      execute: async (args: { identifier: string }, context: any) => {
        const credentials = _buildCredentials(context.globalArgs);
        const { existed, canonical } = await deleteResource(
          "AWS::NetworkManager::VpcAttachment",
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
            "primary": ["AttachmentId"],
            "additional": [["CoreNetworkId", "VpcArn"]],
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
      description: "Sync NetworkManager VpcAttachment state from AWS",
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
        const identifier = existing.AttachmentId?.toString();
        if (!identifier) {
          throw new Error("No identifier found in existing state");
        }
        try {
          const result = await readResource(
            "AWS::NetworkManager::VpcAttachment",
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
      description: "List NetworkManager VpcAttachment resources",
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
          "AWS::NetworkManager::VpcAttachment",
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
            (item.properties?.AttachmentId?.toString() ?? item.identifier)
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
