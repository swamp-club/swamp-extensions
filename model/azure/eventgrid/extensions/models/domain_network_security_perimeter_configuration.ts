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

// Auto-generated extension model for @swamp/azure/eventgrid/domain-network-security-perimeter-configuration
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.EventGrid/domains/networkSecurityPerimeterConfigurations.
 *
 * Get a specific network security perimeter configuration with a topic or domain.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.EventGrid/domains/{resourceName}/networkSecurityPerimeterConfigurations/{perimeterGuid}.{associationName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-15-preview",
      "2025-11-15-preview",
      "2025-07-15-preview",
      "2025-04-01-preview",
      "2024-12-15-preview",
      "2024-06-01-preview",
      "2023-12-15-preview",
    ],
    "pathArgs": {
      "perimeterGuid}.{associationName": "perimeterGuid}.{associationName",
    },
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.EventGrid/domains/{resourceName}/networkSecurityPerimeterConfigurations",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-15-preview",
      "2025-11-15-preview",
      "2025-07-15-preview",
      "2025-04-01-preview",
      "2024-12-15-preview",
      "2024-06-01-preview",
      "2023-12-15-preview",
    ],
  },
  "reconcile": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.EventGrid/domains/{resourceName}/networkSecurityPerimeterConfigurations/{perimeterGuid}.{associationName}/reconcile",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-15-preview",
      "2025-11-15-preview",
      "2025-07-15-preview",
      "2025-04-01-preview",
      "2024-12-15-preview",
      "2024-06-01-preview",
      "2023-12-15-preview",
    ],
    "pathArgs": {
      "perimeterGuid}.{associationName": "perimeterGuid}.{associationName",
    },
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.EventGrid",
    "resourceType": "domains/networkSecurityPerimeterConfigurations",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.EventGrid/domains/{resourceName}/networkSecurityPerimeterConfigurations/{perimeterGuid}.{associationName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "resourceName": "resourceName",
      "perimeterGuid": "perimeterGuid",
      "associationName": "name",
    },
    "knownApiVersions": [
      "2026-06-15-preview",
      "2025-11-15-preview",
      "2025-07-15-preview",
      "2025-04-01-preview",
      "2024-12-15-preview",
      "2024-06-01-preview",
      "2023-12-15-preview",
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

const NetworkSecurityPerimeterConfigurationIssuesProperties = z.looseObject({
  "issueType": z.string().describe("Provisioning issue type.").nullish(),
  "severity": z.string().describe("Provisioning issue severity.").nullish(),
  "description": z.string().describe("Provisioning issue description.")
    .nullish(),
  "suggestedResourceIds": z.array(z.string()).describe(
    "ARM IDs of resources that can be associated to the same perimeter to remediate the issue.",
  ).nullish(),
  "suggestedAccessRules": z.array(z.string()).describe(
    "Access rules that can be added to the same profile to remediate the issue.",
  ).nullish(),
});

const NetworkSecurityPerimeterConfigurationIssues = z.looseObject({
  "name": z.string().describe("Provisioning issue name.").nullish(),
  "properties": NetworkSecurityPerimeterConfigurationIssuesProperties.describe(
    "Provisioning issue properties.",
  ).nullish(),
});

const NetworkSecurityPerimeterInfo = z.looseObject({
  "id": z.string().describe("Arm id for network security perimeter.").nullish(),
  "perimeterGuid": z.string().describe("Network security perimeter guid.")
    .nullish(),
  "location": z.string().describe("Network security perimeter location.")
    .nullish(),
});

const ResourceAssociation = z.looseObject({
  "name": z.string().describe("Association name").nullish(),
  "accessMode": z.string().describe("Network security perimeter access mode.")
    .nullish(),
});

const NetworkSecurityPerimeterSubscription = z.looseObject({
  "id": z.string().describe("Subscription id.").nullish(),
});

const NetworkSecurityPerimeterProfileAccessRuleProperties = z.looseObject({
  "direction": z.string().describe("NSP access rule direction.").nullish(),
  "addressPrefixes": z.array(z.string()).describe("Address prefixes.")
    .nullish(),
  "subscriptions": z.array(NetworkSecurityPerimeterSubscription).describe(
    "List of subscriptions.",
  ).nullish(),
  "networkSecurityPerimeters": z.array(NetworkSecurityPerimeterInfo).describe(
    "Network security perimeters.",
  ).nullish(),
  "fullyQualifiedDomainNames": z.array(z.string()).describe(
    "Fully qualified domain names.",
  ).nullish(),
  "emailAddresses": z.array(z.string()).describe("List of email addresses.")
    .nullish(),
  "phoneNumbers": z.array(z.string()).describe("List of phone numbers.")
    .nullish(),
});

const NetworkSecurityPerimeterProfileAccessRule = z.looseObject({
  "fullyQualifiedArmId": z.string().describe(
    "Fully Qualified Arm id for network security perimeter profile access rule.",
  ).nullish(),
  "name": z.string().describe("Name for nsp access rule.").nullish(),
  "type": z.string().describe("nsp access rule type.").nullish(),
  "properties": NetworkSecurityPerimeterProfileAccessRuleProperties.describe(
    "NSP access rule properties.",
  ).nullish(),
});

const NetworkSecurityPerimeterConfigurationProfile = z.looseObject({
  "name": z.string().describe("Nsp configuration profile name.").nullish(),
  "accessRulesVersion": z.string().describe(
    "Access rules version number for nsp profile.",
  ).nullish(),
  "accessRules": z.array(NetworkSecurityPerimeterProfileAccessRule).describe(
    "List of inbound or outbound access rule setup on the nsp profile.",
  ).nullish(),
  "diagnosticSettingsVersion": z.string().describe(
    "Diagnostic settings version number for nsp profile.",
  ).nullish(),
  "enabledLogCategories": z.array(z.string()).describe(
    "Enabled log categories for nsp profile.",
  ).nullish(),
});

const NetworkSecurityPerimeterConfigurationProperties = z.looseObject({
  "provisioningState": z.string().describe(
    "Provisioning state to reflect configuration state and indicate status of nsp profile configuration retrieval.",
  ).nullish(),
  "provisioningIssues": z.array(NetworkSecurityPerimeterConfigurationIssues)
    .describe(
      "Provisioning issues to reflect status when attempting to retrieve nsp profile configuration.",
    ).nullish(),
  "networkSecurityPerimeter": NetworkSecurityPerimeterInfo.describe(
    "Perimeter info for nsp association.",
  ).nullish(),
  "resourceAssociation": ResourceAssociation.describe(
    "Nsp association name and access mode of association.",
  ).nullish(),
  "profile": NetworkSecurityPerimeterConfigurationProfile.describe(
    "Nsp profile configuration, access rules and diagnostic settings.",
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
    "Properties of the network security perimeter configuration.",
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
  "perimeterGuid": z.string().describe("Path parameter perimeterGuid.")
    .optional(),
  "name": z.string().describe(
    "Name of the domain-network-security-perimeter-configuration (path parameter associationName).",
  ).optional(),
});

/** Swamp extension model for Microsoft.EventGrid/domains/networkSecurityPerimeterConfigurations. Registered at `@swamp/azure/eventgrid/domain-network-security-perimeter-configuration`. */
export const model = {
  type:
    "@swamp/azure/eventgrid/domain-network-security-perimeter-configuration",
  version: "2027.01.01.1",
  upgrades: [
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
        "Microsoft.EventGrid/domains/networkSecurityPerimeterConfigurations as last read from Azure",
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
        "A domain-network-security-perimeter-configuration found by list, named from its ARM ID",
      schema: NetworkSecurityPerimeterConfiguration,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description:
        "Get a specific network security perimeter configuration with a topic or domain.",
      arguments: z.object({
        "perimeterGuid}.{associationName": z.string().describe(
          "Path parameter perimeterGuid}.{associationName.",
        ),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the domain-network-security-perimeter-configuration is gone.",
      arguments: z.object({
        "perimeterGuid}.{associationName": z.string().describe(
          "Path parameter perimeterGuid}.{associationName.",
        ),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List domain-network-security-perimeter-configuration resources; each is stored as an item named from its ARM ID. Operations: list.",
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
        "Reconcile a specific network security perimeter configuration for a given network security perimeter association with a topic or domain.",
      arguments: z.object({
        "perimeterGuid}.{associationName": z.string().describe(
          "Path parameter perimeterGuid}.{associationName.",
        ),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["reconcile"], "reconcile", args, true),
    },
  },
};
