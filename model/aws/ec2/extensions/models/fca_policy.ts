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

// Auto-generated extension model for @swamp/aws/ec2/fca-policy
// Do not edit manually. Re-generate with: deno task generate:aws

// deno-lint-ignore-file no-explicit-any

/**
 * Swamp extension model for EC2 FcaPolicy (AWS::EC2::FcaPolicy).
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

const CidrMappingSchema = z.object({
  CidrRange: z.string().min(1).max(43).describe("The CIDR range."),
  CidrLabel: z.string().regex(new RegExp("^[a-zA-Z0-9][a-zA-Z0-9_\\-]{0,63}$"))
    .describe("The label for the CIDR range."),
});

const CidrRangeSpecificationsSchema = z.object({
  PrefixesType: z.string().min(1).max(64).describe(
    "The type of prefixes the mappings apply to.",
  ),
  Prefixes: z.array(CidrMappingSchema).describe(
    "The CIDR range to label mappings.",
  ),
});

const TagSchema = z.object({
  Key: z.string().min(1).max(128),
  Value: z.string().min(0).max(256),
});

const CidrMappingStateSchema = z.object({
  CidrRange: z.string(),
  CidrLabel: z.string(),
}).partial();

const CidrRangeSpecificationsStateSchema = z.object({
  PrefixesType: z.string(),
  Prefixes: z.array(CidrMappingStateSchema),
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
  NetworkResourceType: z.enum(["natgw", "pcx", "ec2"]).describe(
    "The type of network resource the FCA policy applies to.",
  ).optional(),
  NatFcaPolicyDocument: z.object({
    ReportingGranularity: z.array(
      z.enum(["eni", "ec2", "subnet", "vpc", "account", "peering-id", "cidr"]),
    ).describe(
      "The granularity at which costs are reported. Contains exactly one value.",
    ),
    Dimensions: z.array(z.enum(["data-transfer", "data-processing"])).describe(
      "The cost dimensions to allocate.",
    ),
    CidrRangeSpecifications: CidrRangeSpecificationsSchema.describe(
      "CIDR range specifications, used when the reporting granularity is 'cidr'.",
    ).optional(),
  }).describe("The FCA policy document for NAT gateway cost allocation.")
    .optional(),
  InstanceFcaPolicyDocument: z.object({
    ReportingGranularity: z.array(
      z.enum(["eni", "ec2", "subnet", "vpc", "account", "peering-id", "cidr"]),
    ).describe(
      "The granularity at which costs are reported. Contains exactly one value.",
    ),
    Dimensions: z.array(z.enum(["data-transfer", "data-processing"])).describe(
      "The cost dimensions to allocate.",
    ),
    CidrRangeSpecifications: CidrRangeSpecificationsSchema.describe(
      "CIDR range specifications, used when the reporting granularity is 'cidr'.",
    ).optional(),
  }).describe("The FCA policy document for EC2 instance cost allocation.")
    .optional(),
  PcxFcaPolicyDocument: z.object({
    ReportingGranularity: z.array(
      z.enum(["eni", "ec2", "subnet", "vpc", "account", "peering-id", "cidr"]),
    ).describe(
      "The granularity at which costs are reported. Contains exactly one value.",
    ),
    Dimensions: z.array(z.enum(["data-transfer", "data-processing"])).describe(
      "The cost dimensions to allocate.",
    ),
    CidrRangeSpecifications: CidrRangeSpecificationsSchema.describe(
      "CIDR range specifications, used when the reporting granularity is 'cidr'.",
    ).optional(),
  }).describe(
    "The FCA policy document for VPC peering connection cost allocation.",
  ).optional(),
  ShowBackEnabled: z.boolean().describe(
    "Indicates whether show-back reporting is enabled for the FCA policy.",
  ).optional(),
  Description: z.string().describe("The description of the FCA policy.")
    .optional(),
  Tags: z.array(TagSchema).describe("The tags for the FCA policy.").optional(),
});

const StateSchema = z.object({
  FcaPolicyId: z.string().optional(),
  Arn: z.string(),
  NetworkResourceType: z.string().optional(),
  NatFcaPolicyDocument: z.object({
    ReportingGranularity: z.array(z.string()),
    Dimensions: z.array(z.string()),
    CidrRangeSpecifications: CidrRangeSpecificationsStateSchema,
  }).partial().optional(),
  InstanceFcaPolicyDocument: z.object({
    ReportingGranularity: z.array(z.string()),
    Dimensions: z.array(z.string()),
    CidrRangeSpecifications: CidrRangeSpecificationsStateSchema,
  }).partial().optional(),
  PcxFcaPolicyDocument: z.object({
    ReportingGranularity: z.array(z.string()),
    Dimensions: z.array(z.string()),
    CidrRangeSpecifications: CidrRangeSpecificationsStateSchema,
  }).partial().optional(),
  ShowBackEnabled: z.boolean().optional(),
  Description: z.string().optional(),
  OwnerAccount: z.string().optional(),
  LatestVersion: z.number().optional(),
  VersionExpectedEffectiveAt: z.string().optional(),
  PolicyCreatedAt: z.string().optional(),
  Tags: z.array(TagStateSchema).optional(),
}).passthrough();

type StateData = Record<string, unknown>;

const InputsSchema = z.object({
  name: z.string().optional(),
  accessKeyId: z.string().meta({ sensitive: true }).optional(),
  secretAccessKey: z.string().meta({ sensitive: true }).optional(),
  sessionToken: z.string().meta({ sensitive: true }).optional(),
  region: z.string().optional(),
  NetworkResourceType: z.enum(["natgw", "pcx", "ec2"]).describe(
    "The type of network resource the FCA policy applies to.",
  ).optional(),
  NatFcaPolicyDocument: z.object({
    ReportingGranularity: z.array(
      z.enum(["eni", "ec2", "subnet", "vpc", "account", "peering-id", "cidr"]),
    ).describe(
      "The granularity at which costs are reported. Contains exactly one value.",
    ).optional(),
    Dimensions: z.array(z.enum(["data-transfer", "data-processing"])).describe(
      "The cost dimensions to allocate.",
    ).optional(),
    CidrRangeSpecifications: CidrRangeSpecificationsSchema.describe(
      "CIDR range specifications, used when the reporting granularity is 'cidr'.",
    ).optional(),
  }).describe("The FCA policy document for NAT gateway cost allocation.")
    .optional(),
  InstanceFcaPolicyDocument: z.object({
    ReportingGranularity: z.array(
      z.enum(["eni", "ec2", "subnet", "vpc", "account", "peering-id", "cidr"]),
    ).describe(
      "The granularity at which costs are reported. Contains exactly one value.",
    ).optional(),
    Dimensions: z.array(z.enum(["data-transfer", "data-processing"])).describe(
      "The cost dimensions to allocate.",
    ).optional(),
    CidrRangeSpecifications: CidrRangeSpecificationsSchema.describe(
      "CIDR range specifications, used when the reporting granularity is 'cidr'.",
    ).optional(),
  }).describe("The FCA policy document for EC2 instance cost allocation.")
    .optional(),
  PcxFcaPolicyDocument: z.object({
    ReportingGranularity: z.array(
      z.enum(["eni", "ec2", "subnet", "vpc", "account", "peering-id", "cidr"]),
    ).describe(
      "The granularity at which costs are reported. Contains exactly one value.",
    ).optional(),
    Dimensions: z.array(z.enum(["data-transfer", "data-processing"])).describe(
      "The cost dimensions to allocate.",
    ).optional(),
    CidrRangeSpecifications: CidrRangeSpecificationsSchema.describe(
      "CIDR range specifications, used when the reporting granularity is 'cidr'.",
    ).optional(),
  }).describe(
    "The FCA policy document for VPC peering connection cost allocation.",
  ).optional(),
  ShowBackEnabled: z.boolean().describe(
    "Indicates whether show-back reporting is enabled for the FCA policy.",
  ).optional(),
  Description: z.string().describe("The description of the FCA policy.")
    .optional(),
  Tags: z.array(TagSchema).describe("The tags for the FCA policy.").optional(),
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

/** Swamp extension model for EC2 FcaPolicy. Registered at `@swamp/aws/ec2/fca-policy`. */
export const model = {
  type: "@swamp/aws/ec2/fca-policy",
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
      description: "EC2 FcaPolicy resource state",
      schema: StateSchema,
      lifetime: "infinite",
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description: "Create a EC2 FcaPolicy",
      arguments: z.object({}),
      execute: async (_args: Record<string, never>, context: any) => {
        const g = context.globalArgs;
        const missing = ["NetworkResourceType"].filter((k) =>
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
          "AWS::EC2::FcaPolicy",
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
      description: "Get a EC2 FcaPolicy",
      arguments: z.object({
        identifier: z.string().describe(
          "The primary identifier of the EC2 FcaPolicy",
        ),
      }),
      execute: async (args: { identifier: string }, context: any) => {
        const credentials = _buildCredentials(context.globalArgs);
        const result = await readResource(
          "AWS::EC2::FcaPolicy",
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
      description: "Update a EC2 FcaPolicy",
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
          "AWS::EC2::FcaPolicy",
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
          "AWS::EC2::FcaPolicy",
          identifier,
          currentState,
          desiredState,
          ["NetworkResourceType"],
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
      description: "Delete a EC2 FcaPolicy",
      arguments: z.object({
        identifier: z.string().describe(
          "The primary identifier of the EC2 FcaPolicy",
        ),
      }),
      execute: async (args: { identifier: string }, context: any) => {
        const credentials = _buildCredentials(context.globalArgs);
        const { existed, canonical } = await deleteResource(
          "AWS::EC2::FcaPolicy",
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
          { "primary": ["Arn"], "additional": [["FcaPolicyId"]] },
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
      description: "Sync EC2 FcaPolicy state from AWS",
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
            "AWS::EC2::FcaPolicy",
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
      description: "List EC2 FcaPolicy resources",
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
          "AWS::EC2::FcaPolicy",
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
