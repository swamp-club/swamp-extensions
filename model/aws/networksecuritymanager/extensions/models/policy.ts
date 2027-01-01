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

// Auto-generated extension model for @swamp/aws/networksecuritymanager/policy
// Do not edit manually. Re-generate with: deno task generate:aws

// deno-lint-ignore-file no-explicit-any

/**
 * Swamp extension model for NetworkSecurityManager Policy (AWS::NetworkSecurityManager::Policy).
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

const AssociatedTemplateAndRuleSchema = z.object({
  TemplateArn: z.string().describe("ARN of the associated template.")
    .optional(),
  RuleArn: z.string().describe("ARN of the associated rule.").optional(),
});

const WafConfigSchema = z.object({
  ExistingCustomerWebACLResolution: z.enum([
    "RETROFIT",
    "OVERRIDE_ASSOCIATION",
    "NO_REMEDIATION",
  ]).describe(
    "Controls how Network Security Manager handles remediation when a resource already has a customer-created WebACL.",
  ),
  ConflictResolution: z.enum(["MERGE_WHERE_APPLICABLE"]).describe(
    "Conflict-resolution strategy applied to AWS WAF policies.",
  ),
});

const SubnetConnectivityOverrideSchema = z.object({
  ConnectivityType: z.enum([
    "flexible",
    "bidirectional",
    "outbound-only",
    "exclude",
  ]).describe(
    "The connectivity treatment applied to the subnets that the referenced scope selects.",
  ),
  Scopes: z.array(
    z.string().min(20).max(1010).regex(
      new RegExp(
        "^arn(:[a-z0-9]+([.-][a-z0-9]+)*){2}(:([a-z0-9]+([.-][a-z0-9]+)*)?){2}:(.+)$",
      ),
    ),
  ).describe(
    "The ARN of the IGW_FIREWALL_SUBNET_CONNECTIVITY_OVERRIDE scope whose selected subnets receive ConnectivityType.",
  ),
});

const IgwFirewallConfigSchema = z.object({
  DefaultSubnetConnectivity: z.enum([
    "flexible",
    "bidirectional",
    "outbound-only",
  ]).describe(
    "The default internet connectivity treatment applied to subnets in scope unless a subnet connectivity override applies. Required for IGW_FIREWALL policies.",
  ).optional(),
  SubnetConnectivityOverrides: z.array(SubnetConnectivityOverrideSchema)
    .describe(
      "An ordered list of subnet connectivity overrides. When a subnet matches more than one override, the first match applies. At most one override per connectivity type.",
    ).optional(),
});

const TagSchema = z.object({
  Key: z.string().min(1).max(128),
  Value: z.string().min(0).max(256),
});

const AssociatedTemplateAndRuleStateSchema = z.object({
  TemplateArn: z.string(),
  RuleArn: z.string(),
}).partial();

const WafConfigStateSchema = z.object({
  ExistingCustomerWebACLResolution: z.string(),
  ConflictResolution: z.string(),
}).partial();

const SubnetConnectivityOverrideStateSchema = z.object({
  ConnectivityType: z.string(),
  Scopes: z.array(z.string()),
}).partial();

const IgwFirewallConfigStateSchema = z.object({
  DefaultSubnetConnectivity: z.string(),
  SubnetConnectivityOverrides: z.array(SubnetConnectivityOverrideStateSchema),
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
  PolicyName: z.string().min(1).max(128).regex(
    new RegExp("^[a-zA-Z0-9][a-zA-Z0-9 _.:/=+\\-@]*$"),
  ).describe("The name of the policy.").optional(),
  PolicyDescription: z.string().max(256).regex(
    new RegExp("^[a-zA-Z0-9 _.:/=+\\-@]*$"),
  ).describe("A description of the policy.").optional(),
  Priority: z.number().int().min(1).describe("The priority of the policy.")
    .optional(),
  AssociatedTemplateAndRuleList: z.array(AssociatedTemplateAndRuleSchema)
    .describe("List of templates and rules associated with this policy.")
    .optional(),
  FirewallType: z.enum(["WAF", "SHIELD_ADVANCED", "IGW_FIREWALL"]).describe(
    "The type of firewall.",
  ).optional(),
  PolicyConfiguration: z.object({
    RemediationEnabled: z.boolean().describe(
      "Controls automatic remediation of non-compliant resources.",
    ).optional(),
    ResourcesCleanUp: z.boolean().describe(
      "Controls automatic cleanup of unused resources.",
    ).optional(),
    WafConfig: WafConfigSchema.describe(
      "WAF-specific policy settings. Populated only for WAF firewall type policies.",
    ).optional(),
    IgwFirewallConfig: IgwFirewallConfigSchema.describe(
      "Internet gateway firewall policy settings. Populated only for IGW_FIREWALL firewall type policies.",
    ).optional(),
  }).describe("Configuration settings for policy behavior.").optional(),
  Tags: z.array(TagSchema).describe("The tags associated with the policy.")
    .optional(),
});

const StateSchema = z.object({
  PolicyId: z.string().optional(),
  PolicyArn: z.string(),
  PolicyName: z.string().optional(),
  PolicyDescription: z.string().optional(),
  Status: z.string().optional(),
  Version: z.string().optional(),
  Priority: z.number().optional(),
  AssociatedTemplateAndRuleList: z.array(AssociatedTemplateAndRuleStateSchema)
    .optional(),
  FirewallType: z.string().optional(),
  PolicyConfiguration: z.object({
    RemediationEnabled: z.boolean(),
    ResourcesCleanUp: z.boolean(),
    WafConfig: WafConfigStateSchema,
    IgwFirewallConfig: IgwFirewallConfigStateSchema,
  }).partial().optional(),
  UpdatedAt: z.string().optional(),
  Tags: z.array(TagStateSchema).optional(),
}).passthrough();

type StateData = Record<string, unknown>;

const InputsSchema = z.object({
  name: z.string().optional(),
  accessKeyId: z.string().meta({ sensitive: true }).optional(),
  secretAccessKey: z.string().meta({ sensitive: true }).optional(),
  sessionToken: z.string().meta({ sensitive: true }).optional(),
  region: z.string().optional(),
  PolicyName: z.string().min(1).max(128).regex(
    new RegExp("^[a-zA-Z0-9][a-zA-Z0-9 _.:/=+\\-@]*$"),
  ).describe("The name of the policy.").optional(),
  PolicyDescription: z.string().max(256).regex(
    new RegExp("^[a-zA-Z0-9 _.:/=+\\-@]*$"),
  ).describe("A description of the policy.").optional(),
  Priority: z.number().int().min(1).describe("The priority of the policy.")
    .optional(),
  AssociatedTemplateAndRuleList: z.array(AssociatedTemplateAndRuleSchema)
    .describe("List of templates and rules associated with this policy.")
    .optional(),
  FirewallType: z.enum(["WAF", "SHIELD_ADVANCED", "IGW_FIREWALL"]).describe(
    "The type of firewall.",
  ).optional(),
  PolicyConfiguration: z.object({
    RemediationEnabled: z.boolean().describe(
      "Controls automatic remediation of non-compliant resources.",
    ).optional(),
    ResourcesCleanUp: z.boolean().describe(
      "Controls automatic cleanup of unused resources.",
    ).optional(),
    WafConfig: WafConfigSchema.describe(
      "WAF-specific policy settings. Populated only for WAF firewall type policies.",
    ).optional(),
    IgwFirewallConfig: IgwFirewallConfigSchema.describe(
      "Internet gateway firewall policy settings. Populated only for IGW_FIREWALL firewall type policies.",
    ).optional(),
  }).describe("Configuration settings for policy behavior.").optional(),
  Tags: z.array(TagSchema).describe("The tags associated with the policy.")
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

/** Swamp extension model for NetworkSecurityManager Policy. Registered at `@swamp/aws/networksecuritymanager/policy`. */
export const model = {
  type: "@swamp/aws/networksecuritymanager/policy",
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
      toVersion: "2026.11.20.1",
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
      description: "NetworkSecurityManager Policy resource state",
      schema: StateSchema,
      lifetime: "infinite",
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description: "Create a NetworkSecurityManager Policy",
      arguments: z.object({}),
      execute: async (_args: Record<string, never>, context: any) => {
        const g = context.globalArgs;
        const missing = [
          "FirewallType",
          "PolicyConfiguration",
          "PolicyName",
          "Priority",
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
          "AWS::NetworkSecurityManager::Policy",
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
      description: "Get a NetworkSecurityManager Policy",
      arguments: z.object({
        identifier: z.string().describe(
          "The primary identifier of the NetworkSecurityManager Policy",
        ),
      }),
      execute: async (args: { identifier: string }, context: any) => {
        const credentials = _buildCredentials(context.globalArgs);
        const result = await readResource(
          "AWS::NetworkSecurityManager::Policy",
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
      description: "Update a NetworkSecurityManager Policy",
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
        const identifier = existing.PolicyArn?.toString();
        if (!identifier) {
          throw new Error("No identifier found in existing state");
        }
        const currentState = await readResource(
          "AWS::NetworkSecurityManager::Policy",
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
          "AWS::NetworkSecurityManager::Policy",
          identifier,
          currentState,
          desiredState,
          ["PolicyName", "FirewallType"],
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
      description: "Delete a NetworkSecurityManager Policy",
      arguments: z.object({
        identifier: z.string().describe(
          "The primary identifier of the NetworkSecurityManager Policy",
        ),
      }),
      execute: async (args: { identifier: string }, context: any) => {
        const credentials = _buildCredentials(context.globalArgs);
        const { existed, canonical } = await deleteResource(
          "AWS::NetworkSecurityManager::Policy",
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
          { "primary": ["PolicyArn"], "additional": [["PolicyId"]] },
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
      description: "Sync NetworkSecurityManager Policy state from AWS",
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
        const identifier = existing.PolicyArn?.toString();
        if (!identifier) {
          throw new Error("No identifier found in existing state");
        }
        try {
          const result = await readResource(
            "AWS::NetworkSecurityManager::Policy",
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
      description: "List NetworkSecurityManager Policy resources",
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
          "AWS::NetworkSecurityManager::Policy",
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
            (item.properties?.PolicyArn?.toString() ?? item.identifier).replace(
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
