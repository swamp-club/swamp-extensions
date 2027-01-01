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

// Auto-generated extension model for @swamp/aws/route53resolver/firewall-rule-group
// Do not edit manually. Re-generate with: deno task generate:aws

// deno-lint-ignore-file no-explicit-any

/**
 * Swamp extension model for Route53Resolver FirewallRuleGroup (AWS::Route53Resolver::FirewallRuleGroup).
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

const PartnerThreatProtectionConfigSchema = z.object({
  Partner: z.string().min(1).max(128).describe("The partner identifier value."),
});

const FirewallAdvancedContentCategoryConfigSchema = z.object({
  Category: z.string().min(1).max(128).describe("The content category value."),
});

const FirewallAdvancedThreatCategoryConfigSchema = z.object({
  Category: z.string().min(1).max(128).describe("The threat category value."),
});

const AutoAllowlistConfigSchema = z.object({
  InitialDataTimeframeHours: z.number().int().min(1).max(168).describe(
    "The look-back window, in hours (1 to 168), of DNS traffic that DNS Firewall uses for the initial set of observed domains, from the VPCs associated with the rule group when the rule is created. It does not add domains to the rule's domain list. A rule created together with its rule group has no associated VPCs yet; the stack does not wait for the analysis, so associations created in the same stack are usually included. When the stack creates the rule with ImportFromFirewallDomainListId, it first waits for the copy, so those associations can miss the initial suggestions when the copy takes more than about two minutes, for example for a large list. To be certain, add the rule in a stack update after the rule group is associated. Cannot be changed after creation: because this is not a create-only property, CloudFormation accepts a changed value in a change set and the stack update then fails while it runs.",
  ),
  ImportFromFirewallDomainListId: z.string().min(1).max(64).describe(
    "Optional ID of a domain list in this account whose domains DNS Firewall copies onto the rule's domain list after it creates the rule. It must be a standard, regional list that you own. When the stack creates the rule, it waits while the source is importing or updating, and fails if the source is in a terminal state other than COMPLETE. If the stack operation that creates the rule group also creates the source list with Domains, add a DependsOn on the list: with a Ref alone, CloudFormation can start the rule group before the list's domains are added, and the stack can then fail or the rule can copy none of them. DNS Firewall uses it only for that copy: changing or removing it later does not modify the rule, which keeps reporting the ID it was created with. Drift detection reports a changed or added ID until the template matches the rule again; it does not report a removed ID. When the stack creates the rule, it also waits for the copy, which needs the route53resolver:GetFirewallDomainList permission. In CloudFormation's standard mode, an update that adds the rule, and a create of a rule group that has a DependsOn on every resource in the same stack that it references, stay in progress until GetFirewallDomainList on AutoAllowlistFirewallDomainListId reports COMPLETE, for up to 6 hours counted from the start of that create or update, and fail if the copy ends in COMPLETE_IMPORT_FAILED or does not finish in time; the stack then rolls the change back unless rollback is turned off. Without those DependsOn entries, CloudFormation can start the create before the resources the rule group references finish, and the create can then complete even if the copy fails. In CloudFormation express mode, the stack can complete while the copy continues. In both cases the stack does not report how the copy ends: check that GetFirewallDomainList on AutoAllowlistFirewallDomainListId reports a Status of COMPLETE. While the copy runs, the rule allows only the domains copied so far, so when you replace a rule that allows the source list, keep that rule in the same update and remove it in a later stack update. If the rule group already has an AutoAllowlist rule, for example one created with the console, the stack takes that rule over instead: it changes at most its Priority, reads no source, copies nothing and does not wait, and the rule keeps its own domain list; a template whose ImportFromFirewallDomainListId differs from the one that rule was created with is rejected. Before you remove a rule that allows the source list, add those domains to the AutoAllowlistFirewallDomainListId list with UpdateFirewallDomains.",
  ).optional(),
  AutoAllowlistFirewallDomainListId: z.string().min(1).max(64).describe(
    "The ID of the managed domain list that DNS Firewall creates for the rule; the rule allows the domains on this list. Read-only.",
  ).optional(),
});

const FirewallRuleTypeSchema = z.object({
  PartnerThreatProtection: PartnerThreatProtectionConfigSchema.describe(
    "Configuration for a partner threat protection rule type.",
  ).optional(),
  FirewallAdvancedContentCategory: FirewallAdvancedContentCategoryConfigSchema
    .describe("Configuration for an advanced content category rule type.")
    .optional(),
  FirewallAdvancedThreatCategory: FirewallAdvancedThreatCategoryConfigSchema
    .describe("Configuration for an advanced threat category rule type.")
    .optional(),
  AutoAllowlist: AutoAllowlistConfigSchema.describe(
    "Configuration for an AutoAllowlist rule, which observes the domains resolved in the DNS traffic of the VPCs associated with the rule group. To review the observed domains, call ListFirewallRuleDomains. The rule allows only the domains on its managed domain list: the domains copied from ImportFromFirewallDomainListId when the rule is created and the domains that you add with UpdateFirewallDomains, such as suggestions that you approve. The rule is ALLOW-only, takes no Qtype or block settings, and uses INSPECT_REDIRECTION_DOMAIN. If CloudFormation replaces the rule group, for example when you change Name, or you remove this rule, DNS Firewall deletes the rule's domain list and the domains you added to it, and a new rule starts without the old rule's suggestions or denied domains; set UpdateReplacePolicy to Retain to keep the old rule group and its list. An AutoAllowlist rule that this stack did not create, for example one in an imported rule group, is left in place with its domain list when you remove it from the template; delete it with DeleteFirewallRule. If an update that removes the rule later rolls back, CloudFormation can recreate the rule but cannot restore the removed managed list or its domains.",
  ).optional(),
});

const FirewallRuleSchema = z.object({
  FirewallDomainListId: z.string().min(1).max(64).describe("ResourceId")
    .optional(),
  FirewallThreatProtectionId: z.string().min(1).max(64).describe("ResourceId")
    .optional(),
  Priority: z.number().int().describe("Rule Priority"),
  Action: z.enum(["ALLOW", "BLOCK", "ALERT"]).describe("Rule Action"),
  BlockResponse: z.enum(["NODATA", "NXDOMAIN", "OVERRIDE"]).describe(
    "BlockResponse",
  ).optional(),
  BlockOverrideDomain: z.string().min(1).max(255).describe(
    "BlockOverrideDomain",
  ).optional(),
  BlockOverrideDnsType: z.enum(["CNAME"]).describe("BlockOverrideDnsType")
    .optional(),
  BlockOverrideTtl: z.number().int().min(0).max(604800).describe(
    "BlockOverrideTtl",
  ).optional(),
  Qtype: z.string().min(1).max(16).describe("Qtype").optional(),
  ConfidenceThreshold: z.enum(["LOW", "MEDIUM", "HIGH"]).describe(
    "ConfidenceThreshold",
  ).optional(),
  DnsThreatProtection: z.enum(["DGA", "DNS_TUNNELING", "DICTIONARY_DGA"])
    .describe("DnsThreatProtection").optional(),
  FirewallDomainRedirectionAction: z.enum([
    "INSPECT_REDIRECTION_DOMAIN",
    "TRUST_REDIRECTION_DOMAIN",
  ]).describe("FirewallDomainRedirectionAction").optional(),
  FirewallRuleType: FirewallRuleTypeSchema.describe(
    "Advanced firewall rule type. Mutually exclusive with FirewallDomainListId and DnsThreatProtection/ConfidenceThreshold.",
  ).optional(),
  Status: z.enum(["COMPLETE", "CREATING", "CREATION_FAILED"]).describe(
    "The status of the firewall rule.",
  ).optional(),
});

const TagSchema = z.object({
  Key: z.string().min(1).max(127).describe(
    "The key name of the tag. You can specify a value that is 1 to 127 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _,., /, =, +, and -.",
  ),
  Value: z.string().min(0).max(255).describe(
    "The value for the tag. You can specify a value that is 1 to 255 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _,., /, =, +, and -.",
  ),
});

const PartnerThreatProtectionConfigStateSchema = z.object({
  Partner: z.string(),
}).partial();

const FirewallAdvancedContentCategoryConfigStateSchema = z.object({
  Category: z.string(),
}).partial();

const FirewallAdvancedThreatCategoryConfigStateSchema = z.object({
  Category: z.string(),
}).partial();

const AutoAllowlistConfigStateSchema = z.object({
  InitialDataTimeframeHours: z.number(),
  ImportFromFirewallDomainListId: z.string(),
  AutoAllowlistFirewallDomainListId: z.string(),
}).partial();

const FirewallRuleTypeStateSchema = z.object({
  PartnerThreatProtection: PartnerThreatProtectionConfigStateSchema,
  FirewallAdvancedContentCategory:
    FirewallAdvancedContentCategoryConfigStateSchema,
  FirewallAdvancedThreatCategory:
    FirewallAdvancedThreatCategoryConfigStateSchema,
  AutoAllowlist: AutoAllowlistConfigStateSchema,
}).partial();

const FirewallRuleStateSchema = z.object({
  FirewallDomainListId: z.string(),
  FirewallThreatProtectionId: z.string(),
  Priority: z.number(),
  Action: z.string(),
  BlockResponse: z.string(),
  BlockOverrideDomain: z.string(),
  BlockOverrideDnsType: z.string(),
  BlockOverrideTtl: z.number(),
  Qtype: z.string(),
  ConfidenceThreshold: z.string(),
  DnsThreatProtection: z.string(),
  FirewallDomainRedirectionAction: z.string(),
  FirewallRuleType: FirewallRuleTypeStateSchema,
  Status: z.string(),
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
    new RegExp("(?!^[0-9]+$)([a-zA-Z0-9\\-_' ']+)"),
  ).describe("FirewallRuleGroupName").optional(),
  FirewallRules: z.array(FirewallRuleSchema).describe("FirewallRules")
    .optional(),
  Tags: z.array(TagSchema).describe("Tags").optional(),
});

const StateSchema = z.object({
  Id: z.string(),
  Arn: z.string().optional(),
  Name: z.string().optional(),
  RuleCount: z.number().optional(),
  Status: z.string().optional(),
  StatusMessage: z.string().optional(),
  OwnerId: z.string().optional(),
  ShareStatus: z.string().optional(),
  CreatorRequestId: z.string().optional(),
  CreationTime: z.string().optional(),
  ModificationTime: z.string().optional(),
  FirewallRules: z.array(FirewallRuleStateSchema).optional(),
  Tags: z.array(TagStateSchema).optional(),
}).passthrough();

type StateData = Record<string, unknown>;

const InputsSchema = z.object({
  name: z.string().optional(),
  accessKeyId: z.string().meta({ sensitive: true }).optional(),
  secretAccessKey: z.string().meta({ sensitive: true }).optional(),
  sessionToken: z.string().meta({ sensitive: true }).optional(),
  region: z.string().optional(),
  Name: z.string().min(1).max(64).regex(
    new RegExp("(?!^[0-9]+$)([a-zA-Z0-9\\-_' ']+)"),
  ).describe("FirewallRuleGroupName").optional(),
  FirewallRules: z.array(FirewallRuleSchema).describe("FirewallRules")
    .optional(),
  Tags: z.array(TagSchema).describe("Tags").optional(),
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

/** Swamp extension model for Route53Resolver FirewallRuleGroup. Registered at `@swamp/aws/route53resolver/firewall-rule-group`. */
export const model = {
  type: "@swamp/aws/route53resolver/firewall-rule-group",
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
      toVersion: "2026.05.12.1",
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
      toVersion: "2026.07.02.1",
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
      toVersion: "2026.12.12.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.17.1",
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
      description: "Route53Resolver FirewallRuleGroup resource state",
      schema: StateSchema,
      lifetime: "infinite",
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description: "Create a Route53Resolver FirewallRuleGroup",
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
          "AWS::Route53Resolver::FirewallRuleGroup",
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
      description: "Get a Route53Resolver FirewallRuleGroup",
      arguments: z.object({
        identifier: z.string().describe(
          "The primary identifier of the Route53Resolver FirewallRuleGroup",
        ),
      }),
      execute: async (args: { identifier: string }, context: any) => {
        const credentials = _buildCredentials(context.globalArgs);
        const result = await readResource(
          "AWS::Route53Resolver::FirewallRuleGroup",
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
      description: "Update a Route53Resolver FirewallRuleGroup",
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
        const identifier = existing.Id?.toString();
        if (!identifier) {
          throw new Error("No identifier found in existing state");
        }
        const currentState = await readResource(
          "AWS::Route53Resolver::FirewallRuleGroup",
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
          "AWS::Route53Resolver::FirewallRuleGroup",
          identifier,
          currentState,
          desiredState,
          ["Name"],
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
      description: "Delete a Route53Resolver FirewallRuleGroup",
      arguments: z.object({
        identifier: z.string().describe(
          "The primary identifier of the Route53Resolver FirewallRuleGroup",
        ),
      }),
      execute: async (args: { identifier: string }, context: any) => {
        const credentials = _buildCredentials(context.globalArgs);
        const { existed, canonical } = await deleteResource(
          "AWS::Route53Resolver::FirewallRuleGroup",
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
          { "primary": ["Id"] },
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
      description: "Sync Route53Resolver FirewallRuleGroup state from AWS",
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
        const identifier = existing.Id?.toString();
        if (!identifier) {
          throw new Error("No identifier found in existing state");
        }
        try {
          const result = await readResource(
            "AWS::Route53Resolver::FirewallRuleGroup",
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
      description: "List Route53Resolver FirewallRuleGroup resources",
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
          "AWS::Route53Resolver::FirewallRuleGroup",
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
            (item.properties?.Id?.toString() ?? item.identifier).replace(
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
