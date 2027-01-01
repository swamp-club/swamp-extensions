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

// Auto-generated extension model for @swamp/azure/networksecurity/policy-group
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.NetworkSecurity/policyGroups.
 *
 * PolicyGroup resource.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetworkSecurity/policyGroups/{policyGroupName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-03-preview",
      "2026-11-02-preview",
      "2026-11-01-preview",
      "2026-10-07-preview",
      "2026-07-21-preview",
      "2026-04-16-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetworkSecurity/policyGroups/{policyGroupName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-03-preview",
      "2026-11-02-preview",
      "2026-11-01-preview",
      "2026-10-07-preview",
      "2026-07-21-preview",
      "2026-04-16-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetworkSecurity/policyGroups/{policyGroupName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-03-preview",
      "2026-11-02-preview",
      "2026-11-01-preview",
      "2026-10-07-preview",
      "2026-07-21-preview",
      "2026-04-16-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetworkSecurity/policyGroups/{policyGroupName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-11-03-preview",
      "2026-11-02-preview",
      "2026-11-01-preview",
      "2026-10-07-preview",
      "2026-07-21-preview",
      "2026-04-16-preview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetworkSecurity/policyGroups",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-03-preview",
      "2026-11-02-preview",
      "2026-11-01-preview",
      "2026-10-07-preview",
      "2026-07-21-preview",
      "2026-04-16-preview",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.NetworkSecurity/policyGroups",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-03-preview",
      "2026-11-02-preview",
      "2026-11-01-preview",
      "2026-10-07-preview",
      "2026-07-21-preview",
      "2026-04-16-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.NetworkSecurity",
    "resourceType": "policyGroups",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetworkSecurity/policyGroups/{policyGroupName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "policyGroupName": "name",
    },
    "knownApiVersions": [
      "2026-11-03-preview",
      "2026-11-02-preview",
      "2026-11-01-preview",
      "2026-10-07-preview",
      "2026-07-21-preview",
      "2026-04-16-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const NetworkSecurityPolicyBaseInput = z.looseObject({
  "type": z.string().describe(
    "The network security policy type. Known values: FqdnFiltering, UrlFiltering, Mcp, TlsInspection, ContentInspection.",
  ),
});

const PolicyGroupPropertiesInput = z.object({
  "displayName": z.string().describe("The display name of the policy group.")
    .nullish(),
  "description": z.string().describe("The description of the policy group.")
    .nullish(),
  "priority": z.number().int().describe("The priority of the policy group.")
    .nullish(),
  "networkSecurityPolicies": z.array(NetworkSecurityPolicyBaseInput).describe(
    "The list of network security policies. A PUT introducing a ContentInspection\npolicy is incompatible if any associated fabric has no configured inspection connection,\nregardless of whether selectors currently match traffic. The request is rejected before\npersisting or distributing the proposed changes, preserving the previously\naccepted policies; mixed compatible and incompatible associations cannot partially apply\nchanges or silently skip inspection. An unattached group, or one attached only to compatible\nfabrics, may contain ContentInspection policies. Removing ContentInspection policies remains allowed,\nsubject to other validation.",
  ).nullish(),
});

const FqdnFilteringWorkloadIdPatternsSourceCreate: z.ZodType = z.object({
  "type": z.literal("WorkloadIdPatterns"),
  "patterns": z.array(z.string()).nullish(),
});

const FqdnFilteringAddressPrefixesSourceCreate: z.ZodType = z.object({
  "type": z.literal("AddressPrefixes"),
  "prefixes": z.array(z.string()).nullish(),
});

const FqdnFilteringSourceCreate: z.ZodType = z.union([
  FqdnFilteringWorkloadIdPatternsSourceCreate,
  FqdnFilteringAddressPrefixesSourceCreate,
  z.object({
    "type": z.string().nullish(),
  }),
]);

const FqdnFilteringFqdnsDestinationCreate: z.ZodType = z.object({
  "type": z.literal("Fqdns"),
  "fqdns": z.array(z.string()).nullish(),
});

const FqdnFilteringDestinationCreate: z.ZodType = z.union([
  FqdnFilteringFqdnsDestinationCreate,
  z.object({
    "type": z.string().nullish(),
  }),
]);

const FqdnFilteringPolicyCreate: z.ZodType = z.object({
  "type": z.literal("FqdnFiltering"),
  "name": z.string().nullish(),
  "priority": z.number().int().nullish(),
  "direction": z.string().nullish(),
  "ports": z.array(z.number().int()).nullish(),
  "source": FqdnFilteringSourceCreate.nullish(),
  "destination": FqdnFilteringDestinationCreate.nullish(),
});

const UrlFilteringWorkloadIdPatternsSourceCreate: z.ZodType = z.object({
  "type": z.literal("WorkloadIdPatterns"),
  "patterns": z.array(z.string()).nullish(),
});

const UrlFilteringAddressPrefixesSourceCreate: z.ZodType = z.object({
  "type": z.literal("AddressPrefixes"),
  "prefixes": z.array(z.string()).nullish(),
});

const UrlFilteringSourceCreate: z.ZodType = z.union([
  UrlFilteringWorkloadIdPatternsSourceCreate,
  UrlFilteringAddressPrefixesSourceCreate,
  z.object({
    "type": z.string().nullish(),
  }),
]);

const UrlFilteringWorkloadIdPatternsDestinationCreate: z.ZodType = z.object({
  "type": z.literal("WorkloadIdPatterns"),
  "patterns": z.array(z.string()).nullish(),
});

const UrlFilteringAddressPrefixesDestinationCreate: z.ZodType = z.object({
  "type": z.literal("AddressPrefixes"),
  "prefixes": z.array(z.string()).nullish(),
});

const UrlFilteringFqdnsDestinationCreate: z.ZodType = z.object({
  "type": z.literal("Fqdns"),
  "fqdns": z.array(z.string()).nullish(),
});

const UrlFilteringDestinationCreate: z.ZodType = z.union([
  UrlFilteringWorkloadIdPatternsDestinationCreate,
  UrlFilteringAddressPrefixesDestinationCreate,
  UrlFilteringFqdnsDestinationCreate,
  z.object({
    "type": z.string().nullish(),
  }),
]);

const UrlFilteringRuleCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "priority": z.number().int().nullish(),
  "hostname": z.string().nullish(),
  "method": z.string().nullish(),
  "paths": z.array(z.string()).nullish(),
  "action": z.string().nullish(),
});

const UrlFilteringPolicyCreate: z.ZodType = z.object({
  "type": z.literal("UrlFiltering"),
  "defaultAction": z.string().nullish(),
  "source": UrlFilteringSourceCreate.nullish(),
  "destination": UrlFilteringDestinationCreate.nullish(),
  "rules": z.array(UrlFilteringRuleCreate).nullish(),
});

const McpPolicyWorkloadIdPatternsSourceCreate: z.ZodType = z.object({
  "type": z.literal("WorkloadIdPatterns"),
  "patterns": z.array(z.string()).nullish(),
});

const McpPolicyAddressPrefixesSourceCreate: z.ZodType = z.object({
  "type": z.literal("AddressPrefixes"),
  "prefixes": z.array(z.string()).nullish(),
});

const McpPolicySourceCreate: z.ZodType = z.union([
  McpPolicyWorkloadIdPatternsSourceCreate,
  McpPolicyAddressPrefixesSourceCreate,
  z.object({
    "type": z.string().nullish(),
  }),
]);

const McpPolicyWorkloadIdPatternsDestinationCreate: z.ZodType = z.object({
  "type": z.literal("WorkloadIdPatterns"),
  "patterns": z.array(z.string()).nullish(),
});

const McpPolicyAddressPrefixesDestinationCreate: z.ZodType = z.object({
  "type": z.literal("AddressPrefixes"),
  "prefixes": z.array(z.string()).nullish(),
});

const McpPolicyFqdnsDestinationCreate: z.ZodType = z.object({
  "type": z.literal("Fqdns"),
  "fqdns": z.array(z.string()).nullish(),
});

const McpPolicyDestinationCreate: z.ZodType = z.union([
  McpPolicyWorkloadIdPatternsDestinationCreate,
  McpPolicyAddressPrefixesDestinationCreate,
  McpPolicyFqdnsDestinationCreate,
  z.object({
    "type": z.string().nullish(),
  }),
]);

const McpStringMatchingCreate: z.ZodType = z.object({
  "values": z.array(z.string()).nullish(),
  "matchType": z.string().nullish(),
  "matchCase": z.string().nullish(),
});

const McpArgumentMatchingCreate: z.ZodType = z.object({
  "values": z.array(z.string()).nullish(),
  "matchType": z.string().nullish(),
  "matchCase": z.string().nullish(),
  "path": z.string().nullish(),
});

const McpToolMatchingCreate: z.ZodType = z.object({
  "methods": z.array(z.string()).nullish(),
  "names": McpStringMatchingCreate.nullish(),
  "titles": McpStringMatchingCreate.nullish(),
  "descriptions": McpStringMatchingCreate.nullish(),
  "callArguments": McpArgumentMatchingCreate.nullish(),
  "responseContents": McpStringMatchingCreate.nullish(),
});

const McpPromptMatchingCreate: z.ZodType = z.object({
  "methods": z.array(z.string()).nullish(),
  "names": McpStringMatchingCreate.nullish(),
  "titles": McpStringMatchingCreate.nullish(),
  "descriptions": McpStringMatchingCreate.nullish(),
  "arguments": McpArgumentMatchingCreate.nullish(),
  "responseContents": McpStringMatchingCreate.nullish(),
});

const McpRuleDestinationMatchingCreate: z.ZodType = z.object({
  "serverFqdns": z.array(z.string()).nullish(),
  "protocolVersions": McpStringMatchingCreate.nullish(),
  "toolMatching": McpToolMatchingCreate.nullish(),
  "promptMatching": McpPromptMatchingCreate.nullish(),
});

const McpRuleMatchingConditionsCreate: z.ZodType = z.object({
  "destinations": McpRuleDestinationMatchingCreate.nullish(),
});

const McpRuleCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "priority": z.number().int().nullish(),
  "action": z.string().nullish(),
  "tools": z.array(z.string()).nullish(),
  "matchingConditions": McpRuleMatchingConditionsCreate.nullish(),
});

const McpPolicyCreate: z.ZodType = z.object({
  "type": z.literal("Mcp"),
  "defaultAction": z.string().nullish(),
  "source": McpPolicySourceCreate.nullish(),
  "destination": McpPolicyDestinationCreate.nullish(),
  "rules": z.array(McpRuleCreate).nullish(),
});

const TlsInspectionPolicyWorkloadIdPatternsSourceCreate: z.ZodType = z.object({
  "type": z.literal("WorkloadIdPatterns"),
  "patterns": z.array(z.string()).nullish(),
});

const TlsInspectionPolicySourceCreate: z.ZodType = z.union([
  TlsInspectionPolicyWorkloadIdPatternsSourceCreate,
  z.object({
    "type": z.string().nullish(),
  }),
]);

const AzureManagedCaCertificateCreate: z.ZodType = z.object({
  "mode": z.literal("AzureManagedCA"),
});

const TlsInspectionCertificateBaseCreate: z.ZodType = z.union([
  AzureManagedCaCertificateCreate,
  z.object({
    "mode": z.string().nullish(),
  }),
]);

const TlsInspectionRuleFqdnsDestinationCreate: z.ZodType = z.object({
  "type": z.literal("Fqdns"),
  "fqdns": z.array(z.string()).nullish(),
});

const TlsInspectionRuleDestinationCreate: z.ZodType = z.union([
  TlsInspectionRuleFqdnsDestinationCreate,
  z.object({
    "type": z.string().nullish(),
  }),
]);

const TlsInspectionRuleCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "priority": z.number().int().nullish(),
  "action": z.string().nullish(),
  "destinations": z.array(TlsInspectionRuleDestinationCreate).nullish(),
});

const TlsInspectionPolicyCreate: z.ZodType = z.object({
  "type": z.literal("TlsInspection"),
  "source": TlsInspectionPolicySourceCreate.nullish(),
  "certificate": TlsInspectionCertificateBaseCreate.nullish(),
  "defaultAction": z.string().nullish(),
  "rules": z.array(TlsInspectionRuleCreate).nullish(),
});

const ContentInspectionPolicyWorkloadIdPatternsSourceCreate: z.ZodType = z
  .object({
    "type": z.literal("WorkloadIdPatterns"),
    "patterns": z.array(z.string()).nullish(),
  });

const ContentInspectionPolicyAddressPrefixesSourceCreate: z.ZodType = z.object({
  "type": z.literal("AddressPrefixes"),
  "prefixes": z.array(z.string()).nullish(),
});

const ContentInspectionPolicySourceCreate: z.ZodType = z.union([
  ContentInspectionPolicyWorkloadIdPatternsSourceCreate,
  ContentInspectionPolicyAddressPrefixesSourceCreate,
  z.object({
    "type": z.string().nullish(),
  }),
]);

const PromptInjectionProtectionCreate: z.ZodType = z.object({
  "sensitivity": z.string().nullish(),
  "promptLocations": z.array(z.string()).nullish(),
  "responseLocations": z.array(z.string()).nullish(),
  "onDetection": z.string().nullish(),
});

const ContentInspectionPolicyCreate: z.ZodType = z.object({
  "type": z.literal("ContentInspection"),
  "source": ContentInspectionPolicySourceCreate.nullish(),
  "promptInjectionProtection": PromptInjectionProtectionCreate.nullish(),
});

const NetworkSecurityPolicyBaseCreate: z.ZodType = z.union([
  FqdnFilteringPolicyCreate,
  UrlFilteringPolicyCreate,
  McpPolicyCreate,
  TlsInspectionPolicyCreate,
  ContentInspectionPolicyCreate,
  z.object({
    "type": z.string().nullish(),
  }),
]);

const PolicyGroupPropertiesCreate: z.ZodType = z.object({
  "displayName": z.string().nullish(),
  "description": z.string().nullish(),
  "priority": z.number().int().nullish(),
  "networkSecurityPolicies": z.array(NetworkSecurityPolicyBaseCreate).nullish(),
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

const NetworkSecurityPolicyBase = z.looseObject({
  "type": z.string().describe("The network security policy type.").nullish(),
});

const PolicyGroupProperties = z.looseObject({
  "displayName": z.string().describe("The display name of the policy group.")
    .nullish(),
  "description": z.string().describe("The description of the policy group.")
    .nullish(),
  "priority": z.number().int().describe("The priority of the policy group.")
    .nullish(),
  "networkSecurityPolicies": z.array(NetworkSecurityPolicyBase).describe(
    "The list of network security policies. A PUT introducing a ContentInspection\npolicy is incompatible if any associated fabric has no configured inspection connection,\nregardless of whether selectors currently match traffic. The request is rejected before\npersisting or distributing the proposed changes, preserving the previously\naccepted policies; mixed compatible and incompatible associations cannot partially apply\nchanges or silently skip inspection. An unattached group, or one attached only to compatible\nfabrics, may contain ContentInspection policies. Removing ContentInspection policies remains allowed,\nsubject to other validation.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the resource.",
  ).nullish(),
});

const PolicyGroup = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the PolicyGroup").nullish(),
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
  "properties": PolicyGroupProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": PolicyGroupPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
});

const REQUIRED: string[] = ["location"];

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
  "name": z.string().describe(
    "Name of the policy-group (path parameter policyGroupName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": PolicyGroupPropertiesInput.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.NetworkSecurity/policyGroups. Registered at `@swamp/azure/networksecurity/policy-group`. */
export const model = {
  type: "@swamp/azure/networksecurity/policy-group",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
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
        "Microsoft.NetworkSecurity/policyGroups as last read from Azure",
      schema: PolicyGroup,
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
      description: "A policy-group found by list, named from its ARM ID",
      schema: PolicyGroup,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the policy-group, or converge it to the definition (PUT is idempotent).",
      arguments: z.object({}),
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
      description: "Get a PolicyGroup",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the policy-group is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update a PolicyGroup",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete a PolicyGroup",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List policy-group resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
      arguments: z.object({
        listOperation: z.enum(["listByResourceGroup", "listBySubscription"])
          .default("listByResourceGroup")
          .describe("Which list operation to call"),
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
