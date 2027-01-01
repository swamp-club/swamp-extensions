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

// Auto-generated extension model for @swamp/azure/cognitiveservices/account-network-security-perimeter-configuration
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.CognitiveServices/accounts/networkSecurityPerimeterConfigurations.
 *
 * NSP Configuration for an Cognitive Services account.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.CognitiveServices/accounts/{accountName}/networkSecurityPerimeterConfigurations/{nspConfigurationName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-15-preview",
      "2026-11-01",
      "2026-09-15-preview",
      "2026-09-01",
      "2026-07-15-preview",
      "2026-07-01",
      "2026-05-15-preview",
      "2026-05-01",
      "2026-03-15-preview",
      "2026-03-01",
      "2026-01-15-preview",
      "2025-12-01",
      "2025-10-01-preview",
      "2025-09-01",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-04-01-preview",
      "2024-10-01",
      "2024-06-01-preview",
      "2024-04-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.CognitiveServices/accounts/{accountName}/networkSecurityPerimeterConfigurations",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-15-preview",
      "2026-11-01",
      "2026-09-15-preview",
      "2026-09-01",
      "2026-07-15-preview",
      "2026-07-01",
      "2026-05-15-preview",
      "2026-05-01",
      "2026-03-15-preview",
      "2026-03-01",
      "2026-01-15-preview",
      "2025-12-01",
      "2025-10-01-preview",
      "2025-09-01",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-04-01-preview",
      "2024-10-01",
      "2024-06-01-preview",
      "2024-04-01-preview",
    ],
  },
  "reconcile": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.CognitiveServices/accounts/{accountName}/networkSecurityPerimeterConfigurations/{nspConfigurationName}/reconcile",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-15-preview",
      "2026-11-01",
      "2026-09-15-preview",
      "2026-09-01",
      "2026-07-15-preview",
      "2026-07-01",
      "2026-05-15-preview",
      "2026-05-01",
      "2026-03-15-preview",
      "2026-03-01",
      "2026-01-15-preview",
      "2025-12-01",
      "2025-10-01-preview",
      "2025-09-01",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-04-01-preview",
      "2024-10-01",
      "2024-06-01-preview",
      "2024-04-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.CognitiveServices",
    "resourceType": "accounts/networkSecurityPerimeterConfigurations",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.CognitiveServices/accounts/{accountName}/networkSecurityPerimeterConfigurations/{nspConfigurationName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "accountName": "accountName",
      "nspConfigurationName": "name",
    },
    "knownApiVersions": [
      "2026-11-15-preview",
      "2026-11-01",
      "2026-09-15-preview",
      "2026-09-01",
      "2026-07-15-preview",
      "2026-07-01",
      "2026-05-15-preview",
      "2026-05-01",
      "2026-03-15-preview",
      "2026-03-01",
      "2026-01-15-preview",
      "2025-12-01",
      "2025-10-01-preview",
      "2025-09-01",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-04-01-preview",
      "2024-10-01",
      "2024-06-01-preview",
      "2024-04-01-preview",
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

const NetworkSecurityPerimeterAccessRulePropertiesSubscriptionsItem = z
  .looseObject({
    "id": z.string().describe("Fully qualified identifier of subscription")
      .nullish(),
  });

const NetworkSecurityPerimeter = z.looseObject({
  "id": z.string().describe("Fully qualified identifier of the resource")
    .nullish(),
  "perimeterGuid": z.string().describe("Guid of the resource").nullish(),
  "location": z.string().describe("Location of the resource").nullish(),
});

const NetworkSecurityPerimeterAccessRuleProperties = z.looseObject({
  "direction": z.string().describe("Direction of Access Rule").nullish(),
  "addressPrefixes": z.array(z.string()).describe(
    "Address prefixes for inbound rules",
  ).nullish(),
  "subscriptions": z.array(
    NetworkSecurityPerimeterAccessRulePropertiesSubscriptionsItem,
  ).describe("Subscriptions for inbound rules").nullish(),
  "networkSecurityPerimeters": z.array(NetworkSecurityPerimeter).describe(
    "NetworkSecurityPerimeters for inbound rules",
  ).nullish(),
  "fullyQualifiedDomainNames": z.array(z.string()).describe(
    "Fully qualified domain name for outbound rules",
  ).nullish(),
});

const NetworkSecurityPerimeterAccessRule = z.looseObject({
  "name": z.string().describe("Network Security Perimeter Access Rule Name")
    .nullish(),
  "properties": NetworkSecurityPerimeterAccessRuleProperties.describe(
    "Properties of Network Security Perimeter Access Rule",
  ).nullish(),
});

const ProvisioningIssueProperties = z.looseObject({
  "issueType": z.string().describe("Type of Issue").nullish(),
  "severity": z.string().describe("Severity of the issue").nullish(),
  "description": z.string().describe("Description of the issue").nullish(),
  "suggestedResourceIds": z.array(z.string()).describe(
    "IDs of resources that can be associated to the same perimeter to remediate the issue.",
  ).nullish(),
  "suggestedAccessRules": z.array(NetworkSecurityPerimeterAccessRule).describe(
    "Optional array, suggested access rules",
  ).nullish(),
});

const ProvisioningIssue = z.looseObject({
  "name": z.string().describe("Name of the NSP provisioning issue").nullish(),
  "properties": ProvisioningIssueProperties.describe(
    "Properties of Provisioning Issue",
  ).nullish(),
});

const NetworkSecurityPerimeterConfigurationAssociationInfo = z.looseObject({
  "name": z.string().describe("Name of the resource association").nullish(),
  "accessMode": z.string().describe("Access Mode of the resource association")
    .nullish(),
});

const NetworkSecurityPerimeterProfileInfo = z.looseObject({
  "name": z.string().describe("Name of the resource profile").nullish(),
  "accessRulesVersion": z.number().int().describe(
    "Access rules version of the resource profile",
  ).nullish(),
  "accessRules": z.array(NetworkSecurityPerimeterAccessRule).nullish(),
  "diagnosticSettingsVersion": z.number().int().describe(
    "Current diagnostic settings version",
  ).nullish(),
  "enabledLogCategories": z.array(z.string()).describe(
    "List of enabled log categories",
  ).nullish(),
});

const NetworkSecurityPerimeterConfigurationProperties = z.looseObject({
  "provisioningState": z.string().describe(
    "Provisioning state of NetworkSecurityPerimeter configuration",
  ).nullish(),
  "provisioningIssues": z.array(ProvisioningIssue).describe(
    "List of Provisioning Issues",
  ).nullish(),
  "networkSecurityPerimeter": NetworkSecurityPerimeter.describe(
    "Information about a linked Network Security Perimeter",
  ).nullish(),
  "resourceAssociation": NetworkSecurityPerimeterConfigurationAssociationInfo
    .describe(
      "Network Security Perimeter Configuration Association Information",
    ).nullish(),
  "profile": NetworkSecurityPerimeterProfileInfo.describe(
    "Network Security Perimeter Profile Information",
  ).nullish(),
});

const NetworkSecurityPerimeterConfiguration = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the NSP Configuration.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": NetworkSecurityPerimeterConfigurationProperties.describe(
    "NSP Configuration properties.",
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
  "accountName": z.string().describe("Path parameter accountName.").optional(),
  "name": z.string().describe(
    "Name of the account-network-security-perimeter-configuration (path parameter nspConfigurationName).",
  ).optional(),
});

/** Swamp extension model for Microsoft.CognitiveServices/accounts/networkSecurityPerimeterConfigurations. Registered at `@swamp/azure/cognitiveservices/account-network-security-perimeter-configuration`. */
export const model = {
  type:
    "@swamp/azure/cognitiveservices/account-network-security-perimeter-configuration",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, accountName, name",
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
        "Microsoft.CognitiveServices/accounts/networkSecurityPerimeterConfigurations as last read from Azure",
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
        "A account-network-security-perimeter-configuration found by list, named from its ARM ID",
      schema: NetworkSecurityPerimeterConfiguration,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description: "Gets the specified NSP configurations for an account.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the account-network-security-perimeter-configuration is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List account-network-security-perimeter-configuration resources; each is stored as an item named from its ARM ID. Operations: list.",
      arguments: z.object({
        listOperation: z.enum(["list"]).default("list")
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
    "reconcile": {
      description: "Reconcile the NSP configuration for an account.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["reconcile"], "reconcile", args, true),
    },
  },
};
