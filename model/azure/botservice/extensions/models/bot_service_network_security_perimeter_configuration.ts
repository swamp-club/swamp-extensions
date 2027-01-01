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

// Auto-generated extension model for @swamp/azure/botservice/bot-service-network-security-perimeter-configuration
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.BotService/botServices/networkSecurityPerimeterConfigurations.
 *
 * Network Security Perimeter configuration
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.BotService/botServices/{resourceName}/networkSecurityPerimeterConfigurations/{networkSecurityPerimeterConfigurationName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-09-15-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.BotService/botServices/{resourceName}/networkSecurityPerimeterConfigurations",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-09-15-preview",
    ],
  },
  "reconcile": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.BotService/botServices/{resourceName}/networkSecurityPerimeterConfigurations/{networkSecurityPerimeterConfigurationName}/reconcile",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-09-15-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.BotService",
    "resourceType": "botServices/networkSecurityPerimeterConfigurations",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.BotService/botServices/{resourceName}/networkSecurityPerimeterConfigurations/{networkSecurityPerimeterConfigurationName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "resourceName": "resourceName",
      "networkSecurityPerimeterConfigurationName": "name",
    },
    "knownApiVersions": [
      "2023-09-15-preview",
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

const NspAccessRulePropertiesSubscriptionsItem = z.looseObject({
  "id": z.string().describe("Fully qualified identifier of subscription")
    .nullish(),
});

const NetworkSecurityPerimeter = z.looseObject({
  "id": z.string().describe(
    'Fully qualified resource ID for the resource. E.g. "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}"',
  ).nullish(),
  "perimeterGuid": z.string().describe("Guid of the Network Security Perimeter")
    .nullish(),
  "location": z.string().describe("Location of the Network Security Perimeter")
    .nullish(),
});

const NspAccessRuleProperties = z.looseObject({
  "direction": z.string().describe("Direction of Access Rule").nullish(),
  "addressPrefixes": z.array(z.string()).describe(
    "Address prefixes in the CIDR format for inbound rules",
  ).nullish(),
  "subscriptions": z.array(NspAccessRulePropertiesSubscriptionsItem).describe(
    "Subscriptions for inbound rules",
  ).nullish(),
  "networkSecurityPerimeters": z.array(NetworkSecurityPerimeter).describe(
    "NetworkSecurityPerimeters for inbound rules",
  ).nullish(),
  "fullyQualifiedDomainNames": z.array(z.string()).describe(
    "FQDN for outbound rules",
  ).nullish(),
  "emailAddresses": z.array(z.string()).describe(
    "Email addresses for outbound rules",
  ).nullish(),
  "phoneNumbers": z.array(z.string()).describe(
    "Phone numbers for outbound rules",
  ).nullish(),
});

const NspAccessRule = z.looseObject({
  "name": z.string().describe("Name of the access rule").nullish(),
  "properties": NspAccessRuleProperties.describe("Properties of Access Rule")
    .nullish(),
});

const ProvisioningIssueProperties = z.looseObject({
  "issueType": z.string().describe("Type of Issue").nullish(),
  "severity": z.string().describe(
    "Provisioning state of Network Security Perimeter configuration propagation",
  ).nullish(),
  "description": z.string().describe("Description of the issue").nullish(),
  "suggestedResourceIds": z.array(z.string()).describe(
    "ARM IDs of resources that can be associated to the same perimeter to remediate the issue.",
  ).nullish(),
  "suggestedAccessRules": z.array(NspAccessRule).describe(
    "Access rules that can be added to the same profile to remediate the issue.",
  ).nullish(),
});

const ProvisioningIssue = z.looseObject({
  "name": z.string().describe("Name of the issue").nullish(),
  "properties": ProvisioningIssueProperties.describe(
    "Properties of Provisioning Issue",
  ).nullish(),
});

const ResourceAssociation = z.looseObject({
  "name": z.string().describe("Name of the resource association").nullish(),
  "accessMode": z.string().describe("Access Mode of the resource association")
    .nullish(),
});

const Profile = z.looseObject({
  "name": z.string().describe("Name of the profile").nullish(),
  "accessRulesVersion": z.number().int().describe(
    "Current access rules version",
  ).nullish(),
  "accessRules": z.array(NspAccessRule).describe("List of Access Rules")
    .nullish(),
  "diagnosticSettingsVersion": z.number().int().describe(
    "Current diagnostic settings version",
  ).nullish(),
  "enabledLogCategories": z.array(z.string()).describe("List of log categories")
    .nullish(),
});

const NetworkSecurityPerimeterConfigurationProperties = z.looseObject({
  "provisioningState": z.string().nullish(),
  "provisioningIssues": z.array(ProvisioningIssue).describe(
    "List of Provisioning Issues if any",
  ).nullish(),
  "networkSecurityPerimeter": NetworkSecurityPerimeter.describe(
    "Information about Network Security Perimeter",
  ).nullish(),
  "resourceAssociation": ResourceAssociation.describe(
    "Information about resource association",
  ).nullish(),
  "profile": Profile.describe("Information about profile").nullish(),
});

const NetworkSecurityPerimeterConfiguration = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe(
    "The resource association Name. Composed of parameter guid and association name.",
  ).nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": NetworkSecurityPerimeterConfigurationProperties.describe(
    "Properties of the Network Security Perimeter configuration",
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
  "resourceName": z.string().describe("Path parameter resourceName.")
    .optional(),
  "name": z.string().describe(
    "Name of the bot-service-network-security-perimeter-configuration (path parameter networkSecurityPerimeterConfigurationName).",
  ).optional(),
});

/** Swamp extension model for Microsoft.BotService/botServices/networkSecurityPerimeterConfigurations. Registered at `@swamp/azure/botservice/bot-service-network-security-perimeter-configuration`. */
export const model = {
  type:
    "@swamp/azure/botservice/bot-service-network-security-perimeter-configuration",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, resourceName, name",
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
        "Microsoft.BotService/botServices/networkSecurityPerimeterConfigurations as last read from Azure",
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
        "A bot-service-network-security-perimeter-configuration found by list, named from its ARM ID",
      schema: NetworkSecurityPerimeterConfiguration,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description:
        "Gets the specified Network Security Perimeter configuration associated with the Bot.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the bot-service-network-security-perimeter-configuration is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List bot-service-network-security-perimeter-configuration resources; each is stored as an item named from its ARM ID. Operations: list.",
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
      description:
        "Reconcile the specified Network Security Perimeter configuration associated with the Bot.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["reconcile"], "reconcile", args, true),
    },
  },
};
