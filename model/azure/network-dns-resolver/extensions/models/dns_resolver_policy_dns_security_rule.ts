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

// Auto-generated extension model for @swamp/azure/network-dns-resolver/dns-resolver-policy-dns-security-rule
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Network/dnsResolverPolicies/dnsSecurityRules.
 *
 * Describes a DNS security rule.
 *
 * One definition manages one resource; identity and desired state are global
 * arguments. The API version is chosen at run time from the target cloud.
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";
import {
  type BodySpec,
  createOrReplace,
  deleteResource,
  listResources,
  type ModelContext,
  type OpDescriptor,
  patchResource,
  readState,
  type ResourceDescriptor,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/dnsResolverPolicies/{dnsResolverPolicyName}/dnsSecurityRules/{dnsSecurityRuleName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-10-01-preview",
      "2025-05-01",
      "2023-07-01-preview",
    ],
    "headers": [
      {
        "arg": "if-match",
        "wire": "if-match",
      },
      {
        "arg": "if-none-match",
        "wire": "if-none-match",
      },
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/dnsResolverPolicies/{dnsResolverPolicyName}/dnsSecurityRules/{dnsSecurityRuleName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-10-01-preview",
      "2025-05-01",
      "2023-07-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/dnsResolverPolicies/{dnsResolverPolicyName}/dnsSecurityRules/{dnsSecurityRuleName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-10-01-preview",
      "2025-05-01",
      "2023-07-01-preview",
    ],
    "headers": [
      {
        "arg": "if-match",
        "wire": "if-match",
      },
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/dnsResolverPolicies/{dnsResolverPolicyName}/dnsSecurityRules/{dnsSecurityRuleName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2025-10-01-preview",
      "2025-05-01",
      "2023-07-01-preview",
    ],
    "headers": [
      {
        "arg": "if-match",
        "wire": "if-match",
      },
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/dnsResolverPolicies/{dnsResolverPolicyName}/dnsSecurityRules",
    "lro": false,
    "query": [
      {
        "arg": "$top",
        "wire": "$top",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-10-01-preview",
      "2025-05-01",
      "2023-07-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Network",
    "resourceType": "dnsResolverPolicies/dnsSecurityRules",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/dnsResolverPolicies/{dnsResolverPolicyName}/dnsSecurityRules/{dnsSecurityRuleName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "dnsResolverPolicyName": "dnsResolverPolicyName",
      "dnsSecurityRuleName": "name",
    },
    "knownApiVersions": [
      "2025-10-01-preview",
      "2025-05-01",
      "2023-07-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-05-01",
        null,
      ],
      [
        "tags",
        "2025-05-01",
        null,
      ],
      [
        "location",
        "2025-05-01",
        null,
      ],
      [
        "properties",
        "2025-05-01",
        null,
      ],
      [
        "properties.priority",
        "2025-05-01",
        null,
      ],
      [
        "properties.action",
        "2025-05-01",
        null,
      ],
      [
        "properties.action.actionType",
        "2025-05-01",
        null,
      ],
      [
        "properties.dnsResolverDomainLists",
        "2025-05-01",
        null,
      ],
      [
        "properties.dnsResolverDomainLists[].id",
        "2025-05-01",
        null,
      ],
      [
        "properties.managedDomainLists",
        "2025-10-01-preview",
        null,
      ],
      [
        "properties.dnsSecurityRuleState",
        "2025-05-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const DnsSecurityRuleActionInput = z.object({
  "actionType": z.string().describe(
    "The type of action to take. Known values: Allow, Alert, Block.",
  ).nullish(),
});

const SubResourceInput = z.object({
  "id": z.string().describe("Resource ID."),
});

const DnsSecurityRuleActionCreate: z.ZodType = z.object({
  "actionType": z.string().nullish(),
});

const SubResourceCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const DnsSecurityRulePropertiesCreate: z.ZodType = z.object({
  "priority": z.number().int().nullish(),
  "action": DnsSecurityRuleActionCreate.nullish(),
  "dnsResolverDomainLists": z.array(SubResourceCreate).nullish(),
  "managedDomainLists": z.array(z.string()).nullish(),
  "dnsSecurityRuleState": z.string().nullish(),
});

const DnsSecurityRuleActionUpdate: z.ZodType = z.object({
  "actionType": z.string().nullish(),
});

const SubResourceUpdate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const DnsSecurityRulePatchPropertiesUpdate: z.ZodType = z.object({
  "action": DnsSecurityRuleActionUpdate.nullish(),
  "dnsResolverDomainLists": z.array(SubResourceUpdate).nullish(),
  "managedDomainLists": z.array(z.string()).nullish(),
  "dnsSecurityRuleState": z.string().nullish(),
  "priority": z.number().int().nullish(),
});

const SystemData = z.looseObject({
  "createdBy": z.string().describe("The identity that created the resource.")
    .nullish(),
  "createdByType": z.string().describe(
    "The type of identity that created the resource.",
  ).nullish(),
  "createdAt": z.string().describe("The timestamp of resource creation (UTC).")
    .nullish(),
  "lastModifiedBy": z.string().describe(
    "The identity that last modified the resource.",
  ).nullish(),
  "lastModifiedByType": z.string().describe(
    "The type of identity that last modified the resource.",
  ).nullish(),
  "lastModifiedAt": z.string().describe(
    "The timestamp of resource last modification (UTC)",
  ).nullish(),
});

const DnsSecurityRuleAction = z.looseObject({
  "actionType": z.string().describe("The type of action to take.").nullish(),
});

const SubResource = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
});

const DnsSecurityRuleProperties = z.looseObject({
  "priority": z.number().int().describe(
    "The priority of the DNS security rule.",
  ).nullish(),
  "action": DnsSecurityRuleAction.describe(
    "The action to take on DNS requests that match the DNS security rule.",
  ).nullish(),
  "dnsResolverDomainLists": z.array(SubResource).describe(
    "DNS resolver policy domains lists that the DNS security rule applies to.",
  ).nullish(),
  "managedDomainLists": z.array(z.string()).describe(
    "Managed domain lists that the DNS security rule applies to.",
  ).nullish(),
  "dnsSecurityRuleState": z.string().describe("The state of DNS security rule.")
    .nullish(),
  "provisioningState": z.string().describe(
    "The current provisioning state of the DNS security rule. This is a read-only property and any attempt to set this value will be ignored.",
  ).nullish(),
});

const DnsSecurityRule = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the DNS security rule.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe("The geo-location where the resource lives")
    .nullish(),
  "properties": DnsSecurityRuleProperties.describe(
    "Properties of the DNS security rule.",
  ).nullish(),
  "etag": z.string().describe(
    '"If etag is provided in the response body, it may also be provided as a header per the normal etag convention.  Entity tags are used for comparing two or more entities from the same requested resource. HTTP/1.1 uses entity tags in the etag (section 14.19), If-Match (section 14.24), If-None-Match (section 14.26), and If-Range (section 14.27) header fields.")',
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": DnsSecurityRulePropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": DnsSecurityRulePatchPropertiesUpdate.nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
});

const REQUIRED: string[] = ["location", "properties"];

/** The PUT body: the Create-visible fields of the global arguments. */
const CREATE_BODY: BodySpec = { schema: CreateBodySchema };

/** The PATCH body: the Update-visible fields of the global arguments. */
const UPDATE_BODY: BodySpec = { schema: UpdateBodySchema };

const GlobalArgsSchema = z.object({
  accessToken: z.string().meta({ sensitive: true }).describe(
    "ARM bearer token; overrides AZURE_ACCESS_TOKEN. Wire with a vault.get(...) expression.",
  ).optional(),
  endpoint: z.string().describe(
    "ARM endpoint; selects the cloud and so the API version. Defaults to AZURE_ARM_ENDPOINT, AZURE_RESOURCE_MANAGER_ENDPOINT, then https://management.azure.com.",
  ).optional(),
  "subscriptionId": z.string().describe(
    "Subscription ID; defaults to AZURE_SUBSCRIPTION_ID.",
  ).optional(),
  "resourceGroupName": z.string().describe("Path parameter resourceGroupName.")
    .optional(),
  "dnsResolverPolicyName": z.string().describe(
    "Path parameter dnsResolverPolicyName.",
  ).optional(),
  "name": z.string().describe(
    "Name of the dns-resolver-policy-dns-security-rule (path parameter dnsSecurityRuleName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": z.object({
    "priority": z.number().int().describe(
      "The priority of the DNS security rule.",
    ).nullish(),
    "action": DnsSecurityRuleActionInput.describe(
      "The action to take on DNS requests that match the DNS security rule.",
    ).nullish(),
    "dnsResolverDomainLists": z.array(SubResourceInput).describe(
      "DNS resolver policy domains lists that the DNS security rule applies to.",
    ).nullish(),
    "managedDomainLists": z.array(z.string()).describe(
      "Managed domain lists that the DNS security rule applies to.",
    ).nullish(),
    "dnsSecurityRuleState": z.string().describe(
      "The state of DNS security rule. Known values: Enabled, Disabled.",
    ).nullish(),
  }).describe("Properties of the DNS security rule.").nullish(),
});

/** Swamp extension model for Microsoft.Network/dnsResolverPolicies/dnsSecurityRules. Registered at `@swamp/azure/network-dns-resolver/dns-resolver-policy-dns-security-rule`. */
export const model = {
  type:
    "@swamp/azure/network-dns-resolver/dns-resolver-policy-dns-security-rule",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.21.1",
      description: "The shared library changed; the model itself is unchanged",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.21.2",
      description: "The shared library changed; the model itself is unchanged",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.28.1",
      description: "The shared library changed; the model itself is unchanged",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2027.01.01.1",
      description:
        "Descriptions or types updated from the specs; stored attributes need no change",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
  ],
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description:
        "Microsoft.Network/dnsResolverPolicies/dnsSecurityRules as last read from Azure",
      schema: DnsSecurityRule,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
    result: {
      description: "Response body of an action",
      schema: z.looseObject({}),
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
    item: {
      description:
        "A dns-resolver-policy-dns-security-rule found by list, named from its ARM ID",
      schema: DnsSecurityRule,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the dns-resolver-policy-dns-security-rule, or converge it to the definition (PUT is idempotent).",
      arguments: z.object({
        "if-match": z.string().describe(
          "ETag of the resource. Omit this value to always overwrite the current resource. Specify the last-seen ETag value to prevent accidentally overwriting any concurrent changes.",
        ).optional(),
        "if-none-match": z.string().describe(
          "Set to '*' to allow a new resource to be created, but to prevent updating an existing resource. Other values will be ignored.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        createOrReplace(
          context,
          RESOURCE,
          OPS.create,
          CREATE_BODY,
          REQUIRED,
          args,
        ),
    },
    get: {
      description:
        "Gets properties of a DNS security rule for a DNS resolver policy.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the dns-resolver-policy-dns-security-rule is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Updates a DNS security rule.",
      arguments: z.object({
        "if-match": z.string().describe(
          "ETag of the resource. Omit this value to always overwrite the current resource. Specify the last-seen ETag value to prevent accidentally overwriting any concurrent changes.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description:
        "Deletes a DNS security rule for a DNS resolver policy. WARNING: This operation cannot be undone.",
      arguments: z.object({
        "if-match": z.string().describe(
          "ETag of the resource. Omit this value to always overwrite the current resource. Specify the last-seen ETag value to prevent accidentally overwriting any concurrent changes.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List dns-resolver-policy-dns-security-rule resources; each is stored as an item named from its ARM ID. Operations: list.",
      arguments: z.object({
        listOperation: z.enum(["list"]).default("list")
          .describe("Which list operation to call"),
        "$top": z.number().int().describe(
          "The maximum number of results to return. If not specified, returns up to 100 results.",
        ).optional(),
      }),
      execute: (
        args: Record<string, unknown> & { listOperation: string },
        context: ModelContext,
      ) =>
        listResources(
          context,
          RESOURCE,
          OPS["list:" + args.listOperation],
          args,
        ),
    },
  },
};
