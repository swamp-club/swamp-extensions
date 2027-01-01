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

// Auto-generated extension model for @swamp/azure/hybridcompute/private-link-scope-network-security-perimeter-configuration
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.HybridCompute/privateLinkScopes/networkSecurityPerimeterConfigurations.
 *
 * Properties that define a Network Security Perimeter resource.
 *
 * One definition manages one resource; identity and desired state are global
 * arguments. The API version is chosen at run time from the target cloud.
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";
import {
  listResources,
  type ModelContext,
  type OpDescriptor,
  readState,
  type ResourceDescriptor,
  runAction,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HybridCompute/privateLinkScopes/{scopeName}/networkSecurityPerimeterConfigurations/{perimeterName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2026-07-15",
      "2026-06-16-preview",
      "2026-06-04-preview",
      "2026-02-12-preview",
      "2025-09-16-preview",
      "2025-08-21-preview",
      "2025-06-01",
      "2025-02-19-preview",
      "2025-01-13",
      "2024-11-10-preview",
      "2024-09-10-preview",
      "2024-07-31-preview",
      "2024-07-10",
      "2024-05-20-preview",
      "2024-03-31-preview",
      "2023-10-03-preview",
    ],
  },
  "list:listByPrivateLinkScope": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HybridCompute/privateLinkScopes/{scopeName}/networkSecurityPerimeterConfigurations",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2026-07-15",
      "2026-06-16-preview",
      "2026-06-04-preview",
      "2026-02-12-preview",
      "2025-09-16-preview",
      "2025-08-21-preview",
      "2025-06-01",
      "2025-02-19-preview",
      "2025-01-13",
      "2024-11-10-preview",
      "2024-09-10-preview",
      "2024-07-31-preview",
      "2024-07-10",
      "2024-05-20-preview",
      "2024-03-31-preview",
      "2023-10-03-preview",
    ],
  },
  "reconcileForPrivateLinkScope": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HybridCompute/privateLinkScopes/{scopeName}/networkSecurityPerimeterConfigurations/{perimeterName}/reconcile",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2026-07-15",
      "2026-06-16-preview",
      "2026-06-04-preview",
      "2026-02-12-preview",
      "2025-09-16-preview",
      "2025-08-21-preview",
      "2025-06-01",
      "2025-02-19-preview",
      "2025-01-13",
      "2024-11-10-preview",
      "2024-09-10-preview",
      "2024-07-31-preview",
      "2024-07-10",
      "2024-05-20-preview",
      "2024-03-31-preview",
      "2023-10-03-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.HybridCompute",
    "resourceType": "privateLinkScopes/networkSecurityPerimeterConfigurations",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HybridCompute/privateLinkScopes/{scopeName}/networkSecurityPerimeterConfigurations/{perimeterName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "scopeName": "scopeName",
      "perimeterName": "name",
    },
    "knownApiVersions": [
      "2026-09-01",
      "2026-07-15",
      "2026-06-16-preview",
      "2026-06-04-preview",
      "2026-02-12-preview",
      "2025-09-16-preview",
      "2025-08-21-preview",
      "2025-06-01",
      "2025-02-19-preview",
      "2025-01-13",
      "2024-11-10-preview",
      "2024-09-10-preview",
      "2024-07-31-preview",
      "2024-07-10",
      "2024-05-20-preview",
      "2024-03-31-preview",
      "2023-10-03-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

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

const AccessRuleProperties = z.looseObject({
  "direction": z.string().describe("Direction of the access rule.").nullish(),
  "addressPrefixes": z.array(z.string()).describe(
    "Address prefixes that are allowed access.",
  ).nullish(),
});

const AccessRule = z.looseObject({
  "name": z.string().describe("Name of the access rule.").nullish(),
  "properties": AccessRuleProperties.describe("Access rule properties")
    .nullish(),
});

const ProvisioningIssueProperties = z.looseObject({
  "issueType": z.string().describe("Issue type").nullish(),
  "severity": z.string().describe("Severity of the provisioning issue.")
    .nullish(),
  "description": z.string().describe("Description of the provisioning issue.")
    .nullish(),
  "suggestedResourceIds": z.array(z.string()).describe(
    "ARM Ids of the resources that can be associated to the same perimeter to remediate the issue",
  ).nullish(),
  "suggestedAccessRules": z.array(AccessRule).describe(
    "Access rules that can be added to the perimeter to remediate the issue",
  ).nullish(),
});

const ProvisioningIssue = z.looseObject({
  "name": z.string().describe("Name of the provisioning issue.").nullish(),
  "properties": ProvisioningIssueProperties.describe(
    "Provisioning issue properties",
  ).nullish(),
});

const NetworkSecurityPerimeter = z.looseObject({
  "id": z.string().describe("Azure resource Id").nullish(),
  "perimeterGuid": z.string().describe("Guid of the Network Security Perimeter")
    .nullish(),
  "location": z.string().describe("Regional location of the perimeter")
    .nullish(),
});

const ResourceAssociation = z.looseObject({
  "name": z.string().describe("Name of the Resource Association").nullish(),
  "accessMode": z.string().describe("The access mode").nullish(),
});

const NetworkSecurityPerimeterProfile = z.looseObject({
  "name": z.string().describe("Name of the resource").nullish(),
  "accessRulesVersion": z.number().int().describe("Access rules version number")
    .nullish(),
  "accessRules": z.array(AccessRule).describe(
    "Collection of access rules for the profile",
  ).nullish(),
  "diagnosticSettingsVersion": z.number().int().describe(
    "Diagnostic settings version number",
  ).nullish(),
  "enabledLogCategories": z.array(z.string()).describe(
    "Collection of enabled log categories for the profile",
  ).nullish(),
});

const NetworkSecurityPerimeterConfigurationProperties = z.looseObject({
  "provisioningState": z.string().describe(
    "Current state of this NetworkSecurityPerimeter: whether or not is has been provisioned within the resource group it is defined. Users cannot change this value but are able to read from it. Values will include Provisioning ,Succeeded, Canceled and Failed.",
  ).nullish(),
  "provisioningIssues": z.array(ProvisioningIssue).describe(
    "Provisioning issues.",
  ).nullish(),
  "networkSecurityPerimeter": NetworkSecurityPerimeter.describe(
    "The Network Security Perimeter associated with this configuration.",
  ).nullish(),
  "resourceAssociation": ResourceAssociation.describe(
    "The Resource Association.",
  ).nullish(),
  "profile": NetworkSecurityPerimeterProfile.describe(
    "Network Security Perimeter profile",
  ).nullish(),
});

const NetworkSecurityPerimeterConfiguration = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe(
    "The name, in the format {perimeterGuid}.{associationName}, of the Network Security Perimeter resource.",
  ).nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": NetworkSecurityPerimeterConfigurationProperties.describe(
    "Properties that define a Network Security Perimeter resource.",
  ).nullish(),
});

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
  "scopeName": z.string().describe("Path parameter scopeName.").optional(),
  "name": z.string().describe(
    "Name of the private-link-scope-network-security-perimeter-configuration (path parameter perimeterName).",
  ).optional(),
});

/** Swamp extension model for Microsoft.HybridCompute/privateLinkScopes/networkSecurityPerimeterConfigurations. Registered at `@swamp/azure/hybridcompute/private-link-scope-network-security-perimeter-configuration`. */
export const model = {
  type:
    "@swamp/azure/hybridcompute/private-link-scope-network-security-perimeter-configuration",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description: "Added: subscriptionId, resourceGroupName, scopeName, name",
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
        "Microsoft.HybridCompute/privateLinkScopes/networkSecurityPerimeterConfigurations as last read from Azure",
      schema: NetworkSecurityPerimeterConfiguration,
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
        "A private-link-scope-network-security-perimeter-configuration found by list, named from its ARM ID",
      schema: NetworkSecurityPerimeterConfiguration,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description:
        "Gets the network security perimeter configuration for a private link scope.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the private-link-scope-network-security-perimeter-configuration is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List private-link-scope-network-security-perimeter-configuration resources; each is stored as an item named from its ARM ID. Operations: listByPrivateLinkScope.",
      arguments: z.object({
        listOperation: z.enum(["listByPrivateLinkScope"]).default(
          "listByPrivateLinkScope",
        )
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
    "reconcileForPrivateLinkScope": {
      description:
        "Forces the network security perimeter configuration to refresh for a private link scope.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["reconcileForPrivateLinkScope"],
          "reconcileForPrivateLinkScope",
          args,
          true,
        ),
    },
  },
};
