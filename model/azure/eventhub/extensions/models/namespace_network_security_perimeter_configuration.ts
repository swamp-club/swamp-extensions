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

// Auto-generated extension model for @swamp/azure/eventhub/namespace-network-security-perimeter-configuration
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.EventHub/namespaces/networkSecurityPerimeterConfigurations.
 *
 * Network Security Perimeter related configurations of a given namespace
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.EventHub/namespaces/{namespaceName}/networkSecurityPerimeterConfigurations/{resourceAssociationName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01-preview",
      "2026-01-01",
      "2025-05-01-preview",
      "2024-01-01",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.EventHub/namespaces/{namespaceName}/networkSecurityPerimeterConfigurations",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01-preview",
      "2026-01-01",
      "2025-05-01-preview",
      "2024-05-01-preview",
      "2024-01-01",
      "2023-01-01-preview",
      "2022-10-01-preview",
      "2022-01-01-preview",
    ],
  },
  "createOrUpdate": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.EventHub/namespaces/{namespaceName}/networkSecurityPerimeterConfigurations/{resourceAssociationName}/reconcile",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2024-05-01-preview",
      "2024-01-01",
      "2023-01-01-preview",
      "2022-10-01-preview",
      "2022-01-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.EventHub",
    "resourceType": "namespaces/networkSecurityPerimeterConfigurations",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.EventHub/namespaces/{namespaceName}/networkSecurityPerimeterConfigurations/{resourceAssociationName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "namespaceName": "namespaceName",
      "resourceAssociationName": "name",
    },
    "knownApiVersions": [
      "2026-07-01-preview",
      "2026-01-01",
      "2025-05-01-preview",
      "2024-01-01",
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

const ProvisioningIssueProperties = z.looseObject({
  "issueType": z.string().describe("Type of Issue").nullish(),
  "description": z.string().describe("Description of the issue").nullish(),
});

const ProvisioningIssue = z.looseObject({
  "name": z.string().describe("Name of the issue").nullish(),
  "properties": ProvisioningIssueProperties.describe(
    "Properties of Provisioning Issue",
  ).nullish(),
});

const NetworkSecurityPerimeter = z.looseObject({
  "id": z.string().describe("Fully qualified identifier of the resource")
    .nullish(),
  "perimeterGuid": z.string().describe("Guid of the resource").nullish(),
  "location": z.string().describe("Location of the resource").nullish(),
});

const NetworkSecurityPerimeterConfigurationPropertiesResourceAssociation = z
  .looseObject({
    "name": z.string().describe("Name of the resource association").nullish(),
    "accessMode": z.string().describe("Access Mode of the resource association")
      .nullish(),
  });

const NspAccessRulePropertiesSubscriptionsItem = z.looseObject({
  "id": z.string().describe("Fully qualified identifier of subscription")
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
});

const NspAccessRule = z.looseObject({
  "id": z.string().describe("Fully qualified identifier of the resource")
    .nullish(),
  "name": z.string().describe("Name of the resource").nullish(),
  "type": z.string().describe("Type of the resource").nullish(),
  "properties": NspAccessRuleProperties.describe("Properties of Access Rule")
    .nullish(),
});

const NetworkSecurityPerimeterConfigurationPropertiesProfile = z.looseObject({
  "name": z.string().describe("Name of the resource").nullish(),
  "accessRulesVersion": z.string().describe("Current access rules version")
    .nullish(),
  "accessRules": z.array(NspAccessRule).describe("List of Access Rules")
    .nullish(),
});

const NetworkSecurityPerimeterConfigurationProperties = z.looseObject({
  "provisioningState": z.string().describe(
    "Provisioning state of NetworkSecurityPerimeter configuration propagation",
  ).nullish(),
  "provisioningIssues": z.array(ProvisioningIssue).describe(
    "List of Provisioning Issues if any",
  ).nullish(),
  "networkSecurityPerimeter": NetworkSecurityPerimeter.describe(
    "NetworkSecurityPerimeter related information",
  ).nullish(),
  "resourceAssociation":
    NetworkSecurityPerimeterConfigurationPropertiesResourceAssociation.describe(
      "Information about resource association",
    ).nullish(),
  "profile": NetworkSecurityPerimeterConfigurationPropertiesProfile.describe(
    "Information about current network profile",
  ).nullish(),
  "isBackingResource": z.boolean().describe(
    "True if the EventHub namespace is backed by another Azure resource and not visible to end users.",
  ).nullish(),
  "applicableFeatures": z.array(z.string()).describe(
    "Indicates that the NSP controls related to backing association are only applicable to a specific feature in backing resource's data plane.",
  ).nullish(),
  "parentAssociationName": z.string().describe(
    "Source Resource Association name",
  ).nullish(),
  "sourceResourceId": z.string().describe("ARM Id of source resource")
    .nullish(),
});

const NetworkSecurityPerimeterConfiguration = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The ResourceAssociation Name").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": NetworkSecurityPerimeterConfigurationProperties.describe(
    "Properties of the Network Security Perimeter Configuration",
  ).nullish(),
  "location": z.string().describe("The geo-location where the resource lives")
    .nullish(),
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
  "namespaceName": z.string().describe("Path parameter namespaceName.")
    .optional(),
  "name": z.string().describe(
    "Name of the namespace-network-security-perimeter-configuration (path parameter resourceAssociationName).",
  ).optional(),
});

/** Swamp extension model for Microsoft.EventHub/namespaces/networkSecurityPerimeterConfigurations. Registered at `@swamp/azure/eventhub/namespace-network-security-perimeter-configuration`. */
export const model = {
  type:
    "@swamp/azure/eventhub/namespace-network-security-perimeter-configuration",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, namespaceName, name",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.19.1",
      description: "Methods added: createOrUpdate",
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
        "Microsoft.EventHub/namespaces/networkSecurityPerimeterConfigurations as last read from Azure",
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
        "A namespace-network-security-perimeter-configuration found by list, named from its ARM ID",
      schema: NetworkSecurityPerimeterConfiguration,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description:
        "Return a NetworkSecurityPerimeterConfigurations resourceAssociationName",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the namespace-network-security-perimeter-configuration is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List namespace-network-security-perimeter-configuration resources; each is stored as an item named from its ARM ID. Operations: list.",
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
    "createOrUpdate": {
      description: "Refreshes any information about the association.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["createOrUpdate"],
          "createOrUpdate",
          args,
          true,
        ),
    },
  },
};
