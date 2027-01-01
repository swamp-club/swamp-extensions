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

// Auto-generated extension model for @swamp/azure/insights/data-collection-endpoint-network-security-perimeter-configuration
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Insights/dataCollectionEndpoints/networkSecurityPerimeterConfigurations.
 *
 * Gets the specified NSP configuration for the specified data collection endpoint.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/dataCollectionEndpoints/{dataCollectionEndpointName}/networkSecurityPerimeterConfigurations/{networkSecurityPerimeterConfigurationName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-10-01",
    ],
  },
  "list:listNSP": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/dataCollectionEndpoints/{dataCollectionEndpointName}/networkSecurityPerimeterConfigurations",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-10-01",
    ],
  },
  "reconcileNSP": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/dataCollectionEndpoints/{dataCollectionEndpointName}/networkSecurityPerimeterConfigurations/{networkSecurityPerimeterConfigurationName}/reconcile",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2021-10-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Insights",
    "resourceType":
      "dataCollectionEndpoints/networkSecurityPerimeterConfigurations",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Insights/dataCollectionEndpoints/{dataCollectionEndpointName}/networkSecurityPerimeterConfigurations/{networkSecurityPerimeterConfigurationName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "dataCollectionEndpointName": "dataCollectionEndpointName",
      "networkSecurityPerimeterConfigurationName": "name",
    },
    "knownApiVersions": [
      "2021-10-01",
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

const NetworkSecurityPerimeter = z.looseObject({
  "id": z.string().describe(
    "Fully qualified Azure resource ID of the NSP resource",
  ).nullish(),
  "perimeterGuid": z.string().describe(
    "Universal unique ID (UUID) of the network security perimeter",
  ).nullish(),
  "location": z.string().describe("Location of the network security perimeter")
    .nullish(),
});

const AccessRuleProperties = z.looseObject({
  "direction": z.string().describe("Direction of Access Rule").nullish(),
  "addressPrefixes": z.array(z.string()).describe(
    "Address prefixes in the CIDR format for inbound rules",
  ).nullish(),
  "subscriptions": z.array(z.looseObject({
    "id": z.string().describe(
      "The fully qualified Azure resource ID of the subscription e.g. ('/subscriptions/00000000-0000-0000-0000-000000000000') ",
    ).nullish(),
  })).describe("Subscriptions for inbound rules").nullish(),
  "networkSecurityPerimeters": z.array(NetworkSecurityPerimeter).describe(
    "Network security perimeters for inbound rules",
  ).nullish(),
  "fullyQualifiedDomainNames": z.array(z.string()).describe(
    "Fully qualified domain names (FQDN) for outbound rules",
  ).nullish(),
  "emailAddresses": z.array(z.string()).describe(
    "Email addresses for outbound rules",
  ).nullish(),
  "phoneNumbers": z.array(z.string()).describe(
    "Phone numbers for outbound rules",
  ).nullish(),
});

const AccessRule = z.looseObject({
  "name": z.string().describe("Name of the access rule").nullish(),
  "properties": AccessRuleProperties.describe("Properties of Access Rule")
    .nullish(),
});

const ProvisioningIssueProperties = z.looseObject({
  "issueType": z.string().describe("Type of issue").nullish(),
  "severity": z.string().describe("Severity of the issue.").nullish(),
  "description": z.string().describe("Description of the issue").nullish(),
  "suggestedResourceIds": z.array(z.string()).describe(
    "Fully qualified resource IDs of suggested resources that can be associated to the network security perimeter (NSP) to remediate the issue.",
  ).nullish(),
  "suggestedAccessRules": z.array(AccessRule).describe(
    "Access rules that can be added to the network security profile (NSP) to remediate the issue.",
  ).nullish(),
});

const ProvisioningIssue = z.looseObject({
  "name": z.string().describe("Name of the issue").nullish(),
  "properties": ProvisioningIssueProperties.describe(
    "Details of a provisioning issue for a network security perimeter (NSP) configuration. Resource providers should generate separate provisioning issue elements for each separate issue detected, and include a meaningful and distinctive description, as well as any appropriate suggestedResourceIds and suggestedAccessRules",
  ).nullish(),
});

const ResourceAssociation = z.looseObject({
  "name": z.string().describe("Name of the resource association").nullish(),
  "accessMode": z.string().describe("Access mode of the resource association")
    .nullish(),
});

const NetworkSecurityProfile = z.looseObject({
  "name": z.string().describe("Name of the profile").nullish(),
  "accessRulesVersion": z.number().int().describe(
    "Current access rules version",
  ).nullish(),
  "accessRules": z.array(AccessRule).describe("List of Access Rules").nullish(),
  "diagnosticSettingsVersion": z.number().int().describe(
    "Current diagnostic settings version",
  ).nullish(),
  "enabledLogCategories": z.array(z.string()).describe(
    "List of log categories that are enabled",
  ).nullish(),
});

const NetworkSecurityPerimeterConfigurationProperties = z.looseObject({
  "provisioningState": z.string().describe(
    "Provisioning state of a network security perimeter configuration that is being created or updated.",
  ).nullish(),
  "provisioningIssues": z.array(ProvisioningIssue).describe(
    "List of provisioning issues, if any",
  ).nullish(),
  "networkSecurityPerimeter": NetworkSecurityPerimeter.describe(
    "Information about a network security perimeter (NSP)",
  ).nullish(),
  "resourceAssociation": ResourceAssociation.describe(
    "Information about resource association",
  ).nullish(),
  "profile": NetworkSecurityProfile.describe(
    "Network security perimeter configuration profile",
  ).nullish(),
});

const NetworkSecurityPerimeterConfiguration = z.looseObject({
  "id": z.string().describe(
    'Fully qualified resource ID for the resource. E.g. "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}"',
  ).nullish(),
  "name": z.string().describe("The name of the resource").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": NetworkSecurityPerimeterConfigurationProperties.describe(
    "Network security configuration properties.",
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
  "dataCollectionEndpointName": z.string().describe(
    "Path parameter dataCollectionEndpointName.",
  ).optional(),
  "name": z.string().describe(
    "Name of the data-collection-endpoint-network-security-perimeter-configuration (path parameter networkSecurityPerimeterConfigurationName).",
  ).optional(),
});

/** Swamp extension model for Microsoft.Insights/dataCollectionEndpoints/networkSecurityPerimeterConfigurations. Registered at `@swamp/azure/insights/data-collection-endpoint-network-security-perimeter-configuration`. */
export const model = {
  type:
    "@swamp/azure/insights/data-collection-endpoint-network-security-perimeter-configuration",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, dataCollectionEndpointName, name",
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
        "Microsoft.Insights/dataCollectionEndpoints/networkSecurityPerimeterConfigurations as last read from Azure",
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
        "A data-collection-endpoint-network-security-perimeter-configuration found by list, named from its ARM ID",
      schema: NetworkSecurityPerimeterConfiguration,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description:
        "Gets the specified NSP configuration for the specified data collection endpoint.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the data-collection-endpoint-network-security-perimeter-configuration is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List data-collection-endpoint-network-security-perimeter-configuration resources; each is stored as an item named from its ARM ID. Operations: listNSP.",
      arguments: z.object({
        listOperation: z.enum(["listNSP"]).default("listNSP")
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
    "reconcileNSP": {
      description:
        "Reconciles the specified NSP configuration for the specified data collection endpoint.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["reconcileNSP"],
          "reconcileNSP",
          args,
          true,
        ),
    },
  },
};
