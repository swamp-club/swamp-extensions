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

// Auto-generated extension model for @swamp/aws/networkfirewall/container-association
// Do not edit manually. Re-generate with: deno task generate:aws

// deno-lint-ignore-file no-explicit-any

/**
 * Swamp extension model for NetworkFirewall ContainerAssociation (AWS::NetworkFirewall::ContainerAssociation).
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

const ContainerAttributeSchema = z.object({
  Key: z.string().min(1).max(256).regex(new RegExp("^\\S+$")).describe(
    "The attribute key to filter on. For Amazon EKS, specify namespace to filter by namespace, or specify a Kubernetes label key. The key namespace isn't case sensitive, and label keys are case sensitive. For Amazon ECS, specify a container instance attribute name. Keys don't support wildcards. The key can be 1-256 characters. Valid characters are letters (A-Z, a-z), numbers, hyphens (-), underscores (_), periods (.), and forward slashes (/).",
  ),
  Value: z.string().min(1).max(256).regex(new RegExp("^\\S+$")).describe(
    "The attribute value to match. You can specify an exact value, such as payments-api, or a wildcard pattern, such as payments-*. The value can be 1-256 characters. Valid characters are letters (A-Z, a-z), numbers, hyphens (-), underscores (_), periods (.), forward slashes (/), colons (:), asterisks (*), and backslashes (\\). An asterisk matches zero or more characters, and the pattern must match the entire value. Matching is case sensitive. To match a literal asterisk, use \\*. To match a literal backslash, use \\\\. A value can contain at most 10 unescaped asterisks and can't end with a single unescaped backslash.",
  ),
});

const ContainerAttributePredicateSchema = z.object({
  Key: z.string().min(1).max(256).regex(new RegExp("^\\S+$")).describe(
    "The attribute key to filter on. For Amazon EKS, specify namespace to filter by namespace, or specify a Kubernetes label key. The key namespace isn't case sensitive, and label keys are case sensitive. For Amazon ECS, specify a container instance attribute name. Keys don't support wildcards. The key can be 1-256 characters. Valid characters are letters (A-Z, a-z), numbers, hyphens (-), underscores (_), periods (.), and forward slashes (/).",
  ),
  Value: z.string().min(1).max(256).regex(new RegExp("^\\S+$")).describe(
    "The attribute value to match. You can specify an exact value, such as payments-api, or a wildcard pattern, such as payments-*. The value can be 1-256 characters. Valid characters are letters (A-Z, a-z), numbers, hyphens (-), underscores (_), periods (.), forward slashes (/), colons (:), asterisks (*), and backslashes (\\). An asterisk matches zero or more characters, and the pattern must match the entire value. Matching is case sensitive. To match a literal asterisk, use \\*. To match a literal backslash, use \\\\. A value can contain at most 10 unescaped asterisks and can't end with a single unescaped backslash.",
  ),
  Negated: z.boolean().describe(
    "Specifies whether to exclude containers that match the filter. If true, a container matches when it has the attribute key and its value doesn't match Value. The default is false. A container that doesn't have the attribute key never matches the filter, whether or not it is negated.",
  ).optional(),
});

const ContainerAttributeFilterGroupSchema = z.object({
  AttributeFilters: z.array(ContainerAttributePredicateSchema).describe(
    "The filters in this group. A container matches the group only if it matches every filter in the list. You can specify 1 to 10 filters.",
  ).optional(),
});

const ContainerMonitoringConfigurationSchema = z.object({
  ClusterArn: z.string().min(1).max(256).regex(new RegExp("^arn:aws")).describe(
    "The ARN of the Amazon ECS or Amazon EKS cluster to monitor. The cluster must be in the same Region and account as the container association.",
  ),
  AttributeFilters: z.array(ContainerAttributeSchema).describe(
    "Key-value pairs that filter which containers are tracked. A container is tracked only if it matches every filter in the list. You can specify either AttributeFilters or AttributeFilterGroups, but not both. For Amazon EKS, you can filter by namespace and Kubernetes labels. For Amazon ECS, you can filter by container instance attributes (EC2 launch type only).",
  ).optional(),
  AttributeFilterGroups: z.array(ContainerAttributeFilterGroupSchema).describe(
    "Groups of key-value filters that select which containers are tracked. A container is tracked if it matches every filter in at least one group. You can specify up to 10 groups. You can specify either AttributeFilters or AttributeFilterGroups, but not both. For Amazon EKS, you can filter by namespace and Kubernetes labels. For Amazon ECS, you can filter by container instance attributes (EC2 launch type only).",
  ).optional(),
});

const TagSchema = z.object({
  Key: z.string().min(1).max(128).regex(new RegExp("^.*$")).describe(
    "The part of the key:value pair that defines a tag. Tag keys are case-sensitive.",
  ),
  Value: z.string().min(0).max(256).regex(new RegExp("^.*$")).describe(
    "The part of the key:value pair that defines a tag. Tag values are case-sensitive.",
  ),
});

const ContainerAttributeStateSchema = z.object({
  Key: z.string(),
  Value: z.string(),
}).partial();

const ContainerAttributePredicateStateSchema = z.object({
  Key: z.string(),
  Value: z.string(),
  Negated: z.boolean(),
}).partial();

const ContainerAttributeFilterGroupStateSchema = z.object({
  AttributeFilters: z.array(ContainerAttributePredicateStateSchema),
}).partial();

const ContainerMonitoringConfigurationStateSchema = z.object({
  ClusterArn: z.string(),
  AttributeFilters: z.array(ContainerAttributeStateSchema),
  AttributeFilterGroups: z.array(ContainerAttributeFilterGroupStateSchema),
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
  ContainerAssociationName: z.string().min(1).max(128).regex(
    new RegExp("^[a-zA-Z0-9-]+$"),
  ).describe(
    "The descriptive name of the container association. You can't change the name of a container association after you create it.",
  ).optional(),
  Description: z.string().min(0).max(512).regex(new RegExp("^.*$")).describe(
    "A description of the container association.",
  ).optional(),
  Type: z.enum(["ECS", "EKS"]).describe(
    "The type of containers to monitor. You can't change the container type after creation.",
  ).optional(),
  ContainerMonitoringConfigurations: z.array(
    ContainerMonitoringConfigurationSchema,
  ).describe(
    "The monitoring configurations for the container association. Each configuration specifies an Amazon ECS or Amazon EKS cluster to monitor and optional attribute filters or attribute filter groups to narrow which containers are tracked.",
  ).optional(),
  Tags: z.array(TagSchema).describe(
    "An array of key-value pairs to apply to this resource.",
  ).optional(),
});

const StateSchema = z.object({
  ContainerAssociationName: z.string().optional(),
  ContainerAssociationArn: z.string(),
  Description: z.string().optional(),
  Type: z.string().optional(),
  ContainerMonitoringConfigurations: z.array(
    ContainerMonitoringConfigurationStateSchema,
  ).optional(),
  Status: z.string().optional(),
  ResolvedCidrCount: z.number().optional(),
  Tags: z.array(TagStateSchema).optional(),
}).passthrough();

type StateData = Record<string, unknown>;

const InputsSchema = z.object({
  name: z.string().optional(),
  accessKeyId: z.string().meta({ sensitive: true }).optional(),
  secretAccessKey: z.string().meta({ sensitive: true }).optional(),
  sessionToken: z.string().meta({ sensitive: true }).optional(),
  region: z.string().optional(),
  ContainerAssociationName: z.string().min(1).max(128).regex(
    new RegExp("^[a-zA-Z0-9-]+$"),
  ).describe(
    "The descriptive name of the container association. You can't change the name of a container association after you create it.",
  ).optional(),
  Description: z.string().min(0).max(512).regex(new RegExp("^.*$")).describe(
    "A description of the container association.",
  ).optional(),
  Type: z.enum(["ECS", "EKS"]).describe(
    "The type of containers to monitor. You can't change the container type after creation.",
  ).optional(),
  ContainerMonitoringConfigurations: z.array(
    ContainerMonitoringConfigurationSchema,
  ).describe(
    "The monitoring configurations for the container association. Each configuration specifies an Amazon ECS or Amazon EKS cluster to monitor and optional attribute filters or attribute filter groups to narrow which containers are tracked.",
  ).optional(),
  Tags: z.array(TagSchema).describe(
    "An array of key-value pairs to apply to this resource.",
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

/** Swamp extension model for NetworkFirewall ContainerAssociation. Registered at `@swamp/aws/networkfirewall/container-association`. */
export const model = {
  type: "@swamp/aws/networkfirewall/container-association",
  version: "2027.01.01.1",
  upgrades: [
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
      toVersion: "2026.12.18.1",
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
      description: "NetworkFirewall ContainerAssociation resource state",
      schema: StateSchema,
      lifetime: "infinite",
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description: "Create a NetworkFirewall ContainerAssociation",
      arguments: z.object({}),
      execute: async (_args: Record<string, never>, context: any) => {
        const g = context.globalArgs;
        const missing = [
          "ContainerAssociationName",
          "ContainerMonitoringConfigurations",
          "Type",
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
          "AWS::NetworkFirewall::ContainerAssociation",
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
      description: "Get a NetworkFirewall ContainerAssociation",
      arguments: z.object({
        identifier: z.string().describe(
          "The primary identifier of the NetworkFirewall ContainerAssociation",
        ),
      }),
      execute: async (args: { identifier: string }, context: any) => {
        const credentials = _buildCredentials(context.globalArgs);
        const result = await readResource(
          "AWS::NetworkFirewall::ContainerAssociation",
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
      description: "Update a NetworkFirewall ContainerAssociation",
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
        const identifier = existing.ContainerAssociationArn?.toString();
        if (!identifier) {
          throw new Error("No identifier found in existing state");
        }
        const currentState = await readResource(
          "AWS::NetworkFirewall::ContainerAssociation",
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
          "AWS::NetworkFirewall::ContainerAssociation",
          identifier,
          currentState,
          desiredState,
          ["ContainerAssociationName", "Type"],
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
      description: "Delete a NetworkFirewall ContainerAssociation",
      arguments: z.object({
        identifier: z.string().describe(
          "The primary identifier of the NetworkFirewall ContainerAssociation",
        ),
      }),
      execute: async (args: { identifier: string }, context: any) => {
        const credentials = _buildCredentials(context.globalArgs);
        const { existed, canonical } = await deleteResource(
          "AWS::NetworkFirewall::ContainerAssociation",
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
            "primary": ["ContainerAssociationArn"],
            "additional": [["ContainerAssociationName"]],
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
      description: "Sync NetworkFirewall ContainerAssociation state from AWS",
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
        const identifier = existing.ContainerAssociationArn?.toString();
        if (!identifier) {
          throw new Error("No identifier found in existing state");
        }
        try {
          const result = await readResource(
            "AWS::NetworkFirewall::ContainerAssociation",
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
      description: "List NetworkFirewall ContainerAssociation resources",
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
          "AWS::NetworkFirewall::ContainerAssociation",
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
            (item.properties?.ContainerAssociationArn?.toString() ??
              item.identifier).replace(/[\/\\]/g, "_").replace(/\.\./g, "_")
              .replace(/\0/g, "");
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
