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

// Auto-generated extension model for @swamp/aws/inspectorv2/filter
// Do not edit manually. Re-generate with: deno task generate:aws

// deno-lint-ignore-file no-explicit-any

/**
 * Swamp extension model for InspectorV2 Filter (AWS::InspectorV2::Filter).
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

const StringFilterSchema = z.object({
  Comparison: z.enum(["EQUALS", "PREFIX", "NOT_EQUALS"]),
  Value: z.string().min(1).max(1024),
});

const NumberFilterSchema = z.object({
  LowerInclusive: z.number().optional(),
  UpperInclusive: z.number().optional(),
});

const DateFilterSchema = z.object({
  EndInclusive: z.number().int().optional(),
  StartInclusive: z.number().int().optional(),
});

const PortRangeFilterSchema = z.object({
  BeginInclusive: z.number().int().min(0).max(65535).optional(),
  EndInclusive: z.number().int().min(0).max(65535).optional(),
});

const MapFilterSchema = z.object({
  Comparison: z.enum(["EQUALS"]),
  Key: z.string().min(1).max(128).optional(),
  Value: z.string().min(0).max(256).optional(),
});

const PurlQualifierFilterSchema = z.object({
  Comparison: z.enum(["EQUALS"]),
  Key: z.enum([
    "arch",
    "collector",
    "dev_dependency",
    "distro",
    "epoch",
    "go_toolchain",
    "hardened",
    "private",
    "rust_toolchain",
    "scope",
    "skip_chromium_download",
    "source",
    "stream",
    "transitive_dependency",
    "unresolved",
    "vendor",
  ]),
  Value: z.string().min(0).max(256).optional(),
});

const RuntimeReachabilityFilterSchema = z.object({
  Comparison: z.enum(["EQUALS", "NOT_EQUALS"]),
  Value: z.enum(["REACHABLE", "NOT_REACHABLE", "UNKNOWN"]),
});

const RuntimeReachabilityReasonFilterSchema = z.object({
  Comparison: z.enum(["EQUALS", "NOT_EQUALS"]),
  Value: z.enum([
    "PACKAGE_IN_DOCKERFILE_WORKLOAD_PATH",
    "PACKAGE_NOT_IN_DOCKERFILE_WORKLOAD_PATH",
    "PROCESS_OBSERVED_IN_EC2_RUNTIME",
    "PROCESS_NOT_OBSERVED_IN_EC2_RUNTIME",
  ]),
});

const PackageFilterSchema = z.object({
  Architecture: StringFilterSchema.optional(),
  Epoch: NumberFilterSchema.optional(),
  FilePath: StringFilterSchema.optional(),
  Name: StringFilterSchema.optional(),
  PurlQualifier: PurlQualifierFilterSchema.optional(),
  Release: StringFilterSchema.optional(),
  RuntimeReachability: RuntimeReachabilityFilterSchema.optional(),
  RuntimeReachabilityReason: RuntimeReachabilityReasonFilterSchema.optional(),
  SourceLambdaLayerArn: StringFilterSchema.optional(),
  SourceLayerHash: StringFilterSchema.optional(),
  Version: StringFilterSchema.optional(),
});

const StringFilterStateSchema = z.object({
  Comparison: z.string(),
  Value: z.string(),
}).partial();

const NumberFilterStateSchema = z.object({
  LowerInclusive: z.number(),
  UpperInclusive: z.number(),
}).partial();

const DateFilterStateSchema = z.object({
  EndInclusive: z.number(),
  StartInclusive: z.number(),
}).partial();

const PortRangeFilterStateSchema = z.object({
  BeginInclusive: z.number(),
  EndInclusive: z.number(),
}).partial();

const MapFilterStateSchema = z.object({
  Comparison: z.string(),
  Key: z.string(),
  Value: z.string(),
}).partial();

const PurlQualifierFilterStateSchema = z.object({
  Comparison: z.string(),
  Key: z.string(),
  Value: z.string(),
}).partial();

const RuntimeReachabilityFilterStateSchema = z.object({
  Comparison: z.string(),
  Value: z.string(),
}).partial();

const RuntimeReachabilityReasonFilterStateSchema = z.object({
  Comparison: z.string(),
  Value: z.string(),
}).partial();

const PackageFilterStateSchema = z.object({
  Architecture: StringFilterStateSchema,
  Epoch: NumberFilterStateSchema,
  FilePath: StringFilterStateSchema,
  Name: StringFilterStateSchema,
  PurlQualifier: PurlQualifierFilterStateSchema,
  Release: StringFilterStateSchema,
  RuntimeReachability: RuntimeReachabilityFilterStateSchema,
  RuntimeReachabilityReason: RuntimeReachabilityReasonFilterStateSchema,
  SourceLambdaLayerArn: StringFilterStateSchema,
  SourceLayerHash: StringFilterStateSchema,
  Version: StringFilterStateSchema,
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
  Name: z.string().min(1).max(128).describe("Findings filter name.").optional(),
  Description: z.string().min(1).max(512).describe(
    "Findings filter description.",
  ).optional(),
  FilterCriteria: z.object({
    AwsAccountId: z.array(StringFilterSchema).optional(),
    CodeVulnerabilityDetectorName: z.array(StringFilterSchema).optional(),
    CodeVulnerabilityDetectorTags: z.array(StringFilterSchema).optional(),
    CodeVulnerabilityFilePath: z.array(StringFilterSchema).optional(),
    ComponentId: z.array(StringFilterSchema).optional(),
    ComponentType: z.array(StringFilterSchema).optional(),
    Ec2InstanceImageId: z.array(StringFilterSchema).optional(),
    Ec2InstanceSubnetId: z.array(StringFilterSchema).optional(),
    Ec2InstanceVpcId: z.array(StringFilterSchema).optional(),
    EcrImageArchitecture: z.array(StringFilterSchema).optional(),
    EcrImageHash: z.array(StringFilterSchema).optional(),
    EcrImageInUseCount: z.array(NumberFilterSchema).optional(),
    EcrImagePushedAt: z.array(DateFilterSchema).optional(),
    EcrImageRegistry: z.array(StringFilterSchema).optional(),
    EcrImageRepositoryName: z.array(StringFilterSchema).optional(),
    EcrImageTags: z.array(StringFilterSchema).optional(),
    EpssScore: z.array(NumberFilterSchema).optional(),
    ExploitAvailable: z.array(StringFilterSchema).optional(),
    FindingArn: z.array(StringFilterSchema).optional(),
    FindingStatus: z.array(StringFilterSchema).optional(),
    FindingType: z.array(StringFilterSchema).optional(),
    FirstObservedAt: z.array(DateFilterSchema).optional(),
    FixAvailable: z.array(StringFilterSchema).optional(),
    InspectorScore: z.array(NumberFilterSchema).optional(),
    LambdaFunctionExecutionRoleArn: z.array(StringFilterSchema).optional(),
    LambdaFunctionLastModifiedAt: z.array(DateFilterSchema).optional(),
    LambdaFunctionLayers: z.array(StringFilterSchema).optional(),
    LambdaFunctionName: z.array(StringFilterSchema).optional(),
    LambdaFunctionRuntime: z.array(StringFilterSchema).optional(),
    LastObservedAt: z.array(DateFilterSchema).optional(),
    NetworkProtocol: z.array(StringFilterSchema).optional(),
    PortRange: z.array(PortRangeFilterSchema).optional(),
    RelatedVulnerabilities: z.array(StringFilterSchema).optional(),
    ResourceId: z.array(StringFilterSchema).optional(),
    ResourceTags: z.array(MapFilterSchema).optional(),
    ResourceType: z.array(StringFilterSchema).optional(),
    Severity: z.array(StringFilterSchema).optional(),
    Title: z.array(StringFilterSchema).optional(),
    UpdatedAt: z.array(DateFilterSchema).optional(),
    VendorSeverity: z.array(StringFilterSchema).optional(),
    VulnerabilityId: z.array(StringFilterSchema).optional(),
    VulnerabilitySource: z.array(StringFilterSchema).optional(),
    VulnerablePackages: z.array(PackageFilterSchema).optional(),
  }).describe("Findings filter criteria.").optional(),
  FilterAction: z.enum(["NONE", "SUPPRESS"]).describe("Findings filter action.")
    .optional(),
  Tags: z.record(z.string(), z.string().regex(new RegExp("^.{1,255}$")))
    .optional(),
});

const StateSchema = z.object({
  Name: z.string().optional(),
  Description: z.string().optional(),
  FilterCriteria: z.object({
    AwsAccountId: z.array(StringFilterStateSchema),
    CodeVulnerabilityDetectorName: z.array(StringFilterStateSchema),
    CodeVulnerabilityDetectorTags: z.array(StringFilterStateSchema),
    CodeVulnerabilityFilePath: z.array(StringFilterStateSchema),
    ComponentId: z.array(StringFilterStateSchema),
    ComponentType: z.array(StringFilterStateSchema),
    Ec2InstanceImageId: z.array(StringFilterStateSchema),
    Ec2InstanceSubnetId: z.array(StringFilterStateSchema),
    Ec2InstanceVpcId: z.array(StringFilterStateSchema),
    EcrImageArchitecture: z.array(StringFilterStateSchema),
    EcrImageHash: z.array(StringFilterStateSchema),
    EcrImageInUseCount: z.array(NumberFilterStateSchema),
    EcrImagePushedAt: z.array(DateFilterStateSchema),
    EcrImageRegistry: z.array(StringFilterStateSchema),
    EcrImageRepositoryName: z.array(StringFilterStateSchema),
    EcrImageTags: z.array(StringFilterStateSchema),
    EpssScore: z.array(NumberFilterStateSchema),
    ExploitAvailable: z.array(StringFilterStateSchema),
    FindingArn: z.array(StringFilterStateSchema),
    FindingStatus: z.array(StringFilterStateSchema),
    FindingType: z.array(StringFilterStateSchema),
    FirstObservedAt: z.array(DateFilterStateSchema),
    FixAvailable: z.array(StringFilterStateSchema),
    InspectorScore: z.array(NumberFilterStateSchema),
    LambdaFunctionExecutionRoleArn: z.array(StringFilterStateSchema),
    LambdaFunctionLastModifiedAt: z.array(DateFilterStateSchema),
    LambdaFunctionLayers: z.array(StringFilterStateSchema),
    LambdaFunctionName: z.array(StringFilterStateSchema),
    LambdaFunctionRuntime: z.array(StringFilterStateSchema),
    LastObservedAt: z.array(DateFilterStateSchema),
    NetworkProtocol: z.array(StringFilterStateSchema),
    PortRange: z.array(PortRangeFilterStateSchema),
    RelatedVulnerabilities: z.array(StringFilterStateSchema),
    ResourceId: z.array(StringFilterStateSchema),
    ResourceTags: z.array(MapFilterStateSchema),
    ResourceType: z.array(StringFilterStateSchema),
    Severity: z.array(StringFilterStateSchema),
    Title: z.array(StringFilterStateSchema),
    UpdatedAt: z.array(DateFilterStateSchema),
    VendorSeverity: z.array(StringFilterStateSchema),
    VulnerabilityId: z.array(StringFilterStateSchema),
    VulnerabilitySource: z.array(StringFilterStateSchema),
    VulnerablePackages: z.array(PackageFilterStateSchema),
  }).partial().optional(),
  FilterAction: z.string().optional(),
  Arn: z.string(),
  Tags: z.record(z.string(), z.unknown()).optional(),
}).passthrough();

type StateData = Record<string, unknown>;

const InputsSchema = z.object({
  name: z.string().optional(),
  accessKeyId: z.string().meta({ sensitive: true }).optional(),
  secretAccessKey: z.string().meta({ sensitive: true }).optional(),
  sessionToken: z.string().meta({ sensitive: true }).optional(),
  region: z.string().optional(),
  Name: z.string().min(1).max(128).describe("Findings filter name.").optional(),
  Description: z.string().min(1).max(512).describe(
    "Findings filter description.",
  ).optional(),
  FilterCriteria: z.object({
    AwsAccountId: z.array(StringFilterSchema).optional(),
    CodeVulnerabilityDetectorName: z.array(StringFilterSchema).optional(),
    CodeVulnerabilityDetectorTags: z.array(StringFilterSchema).optional(),
    CodeVulnerabilityFilePath: z.array(StringFilterSchema).optional(),
    ComponentId: z.array(StringFilterSchema).optional(),
    ComponentType: z.array(StringFilterSchema).optional(),
    Ec2InstanceImageId: z.array(StringFilterSchema).optional(),
    Ec2InstanceSubnetId: z.array(StringFilterSchema).optional(),
    Ec2InstanceVpcId: z.array(StringFilterSchema).optional(),
    EcrImageArchitecture: z.array(StringFilterSchema).optional(),
    EcrImageHash: z.array(StringFilterSchema).optional(),
    EcrImageInUseCount: z.array(NumberFilterSchema).optional(),
    EcrImagePushedAt: z.array(DateFilterSchema).optional(),
    EcrImageRegistry: z.array(StringFilterSchema).optional(),
    EcrImageRepositoryName: z.array(StringFilterSchema).optional(),
    EcrImageTags: z.array(StringFilterSchema).optional(),
    EpssScore: z.array(NumberFilterSchema).optional(),
    ExploitAvailable: z.array(StringFilterSchema).optional(),
    FindingArn: z.array(StringFilterSchema).optional(),
    FindingStatus: z.array(StringFilterSchema).optional(),
    FindingType: z.array(StringFilterSchema).optional(),
    FirstObservedAt: z.array(DateFilterSchema).optional(),
    FixAvailable: z.array(StringFilterSchema).optional(),
    InspectorScore: z.array(NumberFilterSchema).optional(),
    LambdaFunctionExecutionRoleArn: z.array(StringFilterSchema).optional(),
    LambdaFunctionLastModifiedAt: z.array(DateFilterSchema).optional(),
    LambdaFunctionLayers: z.array(StringFilterSchema).optional(),
    LambdaFunctionName: z.array(StringFilterSchema).optional(),
    LambdaFunctionRuntime: z.array(StringFilterSchema).optional(),
    LastObservedAt: z.array(DateFilterSchema).optional(),
    NetworkProtocol: z.array(StringFilterSchema).optional(),
    PortRange: z.array(PortRangeFilterSchema).optional(),
    RelatedVulnerabilities: z.array(StringFilterSchema).optional(),
    ResourceId: z.array(StringFilterSchema).optional(),
    ResourceTags: z.array(MapFilterSchema).optional(),
    ResourceType: z.array(StringFilterSchema).optional(),
    Severity: z.array(StringFilterSchema).optional(),
    Title: z.array(StringFilterSchema).optional(),
    UpdatedAt: z.array(DateFilterSchema).optional(),
    VendorSeverity: z.array(StringFilterSchema).optional(),
    VulnerabilityId: z.array(StringFilterSchema).optional(),
    VulnerabilitySource: z.array(StringFilterSchema).optional(),
    VulnerablePackages: z.array(PackageFilterSchema).optional(),
  }).describe("Findings filter criteria.").optional(),
  FilterAction: z.enum(["NONE", "SUPPRESS"]).describe("Findings filter action.")
    .optional(),
  Tags: z.record(z.string(), z.string().regex(new RegExp("^.{1,255}$")))
    .optional(),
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

/** Swamp extension model for InspectorV2 Filter. Registered at `@swamp/aws/inspectorv2/filter`. */
export const model = {
  type: "@swamp/aws/inspectorv2/filter",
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
      toVersion: "2026.10.15.1",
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
      toVersion: "2026.12.09.1",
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
      description: "InspectorV2 Filter resource state",
      schema: StateSchema,
      lifetime: "infinite",
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description: "Create a InspectorV2 Filter",
      arguments: z.object({}),
      execute: async (_args: Record<string, never>, context: any) => {
        const g = context.globalArgs;
        const missing = ["FilterAction", "FilterCriteria", "Name"].filter((k) =>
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
          "AWS::InspectorV2::Filter",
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
      description: "Get a InspectorV2 Filter",
      arguments: z.object({
        identifier: z.string().describe(
          "The primary identifier of the InspectorV2 Filter",
        ),
      }),
      execute: async (args: { identifier: string }, context: any) => {
        const credentials = _buildCredentials(context.globalArgs);
        const result = await readResource(
          "AWS::InspectorV2::Filter",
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
      description: "Update a InspectorV2 Filter",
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
          "AWS::InspectorV2::Filter",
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
          "AWS::InspectorV2::Filter",
          identifier,
          currentState,
          desiredState,
          undefined,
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
      description: "Delete a InspectorV2 Filter",
      arguments: z.object({
        identifier: z.string().describe(
          "The primary identifier of the InspectorV2 Filter",
        ),
      }),
      execute: async (args: { identifier: string }, context: any) => {
        const credentials = _buildCredentials(context.globalArgs);
        const { existed, canonical } = await deleteResource(
          "AWS::InspectorV2::Filter",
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
          { "primary": ["Arn"] },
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
      description: "Sync InspectorV2 Filter state from AWS",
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
            "AWS::InspectorV2::Filter",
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
      description: "List InspectorV2 Filter resources",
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
          "AWS::InspectorV2::Filter",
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
