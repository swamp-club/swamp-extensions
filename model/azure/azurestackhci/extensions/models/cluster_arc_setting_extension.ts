// Copyright (C) 2026 Elder Swamp Club, Inc.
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

// Auto-generated extension model for @swamp/azure/azurestackhci/cluster-arc-setting-extension
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.AzureStackHCI/clusters/arcSettings/extensions.
 *
 * Details of a particular extension in HCI Cluster.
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
  runAction,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureStackHCI/clusters/{clusterName}/arcSettings/{arcSettingName}/extensions/{extensionName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2027-01-15-preview",
      "2027-01-01",
      "2026-11-01-preview",
      "2026-10-15-preview",
      "2026-10-01",
      "2026-05-01-preview",
      "2026-04-30",
      "2026-04-01-preview",
      "2026-03-01-preview",
      "2026-02-15-preview",
      "2026-02-01",
      "2025-12-01-preview",
      "2025-11-01-preview",
      "2025-10-01",
      "2025-09-15-preview",
      "2025-02-01-preview",
      "2024-12-01-preview",
      "2024-09-01-preview",
      "2024-04-01",
      "2024-02-15-preview",
      "2024-01-01",
      "2023-11-01-preview",
      "2023-08-01-preview",
      "2023-08-01",
      "2023-06-01",
      "2023-03-01",
      "2023-02-01",
      "2022-12-15-preview",
      "2022-12-01",
      "2022-10-01",
      "2022-09-01",
      "2022-05-01",
      "2022-03-01",
      "2022-01-01",
      "2021-09-01-preview",
      "2021-09-01",
      "2021-01-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureStackHCI/clusters/{clusterName}/arcSettings/{arcSettingName}/extensions/{extensionName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2027-01-15-preview",
      "2027-01-01",
      "2026-11-01-preview",
      "2026-10-15-preview",
      "2026-10-01",
      "2026-05-01-preview",
      "2026-04-30",
      "2026-04-01-preview",
      "2026-03-01-preview",
      "2026-02-15-preview",
      "2026-02-01",
      "2025-12-01-preview",
      "2025-11-01-preview",
      "2025-10-01",
      "2025-09-15-preview",
      "2025-02-01-preview",
      "2024-12-01-preview",
      "2024-09-01-preview",
      "2024-04-01",
      "2024-02-15-preview",
      "2024-01-01",
      "2023-11-01-preview",
      "2023-08-01-preview",
      "2023-08-01",
      "2023-06-01",
      "2023-03-01",
      "2023-02-01",
      "2022-12-15-preview",
      "2022-12-01",
      "2022-10-01",
      "2022-09-01",
      "2022-05-01",
      "2022-03-01",
      "2022-01-01",
      "2021-09-01-preview",
      "2021-09-01",
      "2021-01-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureStackHCI/clusters/{clusterName}/arcSettings/{arcSettingName}/extensions/{extensionName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2027-01-15-preview",
      "2027-01-01",
      "2026-11-01-preview",
      "2026-10-15-preview",
      "2026-10-01",
      "2026-05-01-preview",
      "2026-04-30",
      "2026-04-01-preview",
      "2026-03-01-preview",
      "2026-02-15-preview",
      "2026-02-01",
      "2025-12-01-preview",
      "2025-11-01-preview",
      "2025-10-01",
      "2025-09-15-preview",
      "2025-02-01-preview",
      "2024-12-01-preview",
      "2024-09-01-preview",
      "2024-04-01",
      "2024-02-15-preview",
      "2024-01-01",
      "2023-11-01-preview",
      "2023-08-01-preview",
      "2023-08-01",
      "2023-06-01",
      "2023-03-01",
      "2023-02-01",
      "2022-12-15-preview",
      "2022-12-01",
      "2022-10-01",
      "2022-09-01",
      "2022-05-01",
      "2022-03-01",
      "2022-01-01",
      "2021-09-01-preview",
      "2021-09-01",
      "2021-01-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureStackHCI/clusters/{clusterName}/arcSettings/{arcSettingName}/extensions/{extensionName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2027-01-15-preview",
      "2027-01-01",
      "2026-11-01-preview",
      "2026-10-15-preview",
      "2026-10-01",
      "2026-05-01-preview",
      "2026-04-30",
      "2026-04-01-preview",
      "2026-03-01-preview",
      "2026-02-15-preview",
      "2026-02-01",
      "2025-12-01-preview",
      "2025-11-01-preview",
      "2025-10-01",
      "2025-09-15-preview",
      "2025-02-01-preview",
      "2024-12-01-preview",
      "2024-09-01-preview",
      "2024-04-01",
      "2024-02-15-preview",
      "2024-01-01",
      "2023-11-01-preview",
      "2023-08-01-preview",
      "2023-08-01",
      "2023-06-01",
      "2023-03-01",
      "2023-02-01",
      "2022-12-15-preview",
      "2022-12-01",
      "2022-10-01",
      "2022-09-01",
      "2022-05-01",
      "2022-03-01",
      "2022-01-01",
      "2021-09-01-preview",
      "2021-09-01",
      "2021-01-01-preview",
    ],
  },
  "list:listByArcSetting": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureStackHCI/clusters/{clusterName}/arcSettings/{arcSettingName}/extensions",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2027-01-15-preview",
      "2027-01-01",
      "2026-11-01-preview",
      "2026-10-15-preview",
      "2026-10-01",
      "2026-05-01-preview",
      "2026-04-30",
      "2026-04-01-preview",
      "2026-03-01-preview",
      "2026-02-15-preview",
      "2026-02-01",
      "2025-12-01-preview",
      "2025-11-01-preview",
      "2025-10-01",
      "2025-09-15-preview",
      "2025-02-01-preview",
      "2024-12-01-preview",
      "2024-09-01-preview",
      "2024-04-01",
      "2024-02-15-preview",
      "2024-01-01",
      "2023-11-01-preview",
      "2023-08-01-preview",
      "2023-08-01",
      "2023-06-01",
      "2023-03-01",
      "2023-02-01",
      "2022-12-15-preview",
      "2022-12-01",
      "2022-10-01",
      "2022-09-01",
      "2022-05-01",
      "2022-03-01",
      "2022-01-01",
      "2021-09-01-preview",
      "2021-09-01",
      "2021-01-01-preview",
    ],
  },
  "upgrade": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureStackHCI/clusters/{clusterName}/arcSettings/{arcSettingName}/extensions/{extensionName}/upgrade",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "targetVersion",
        "wire": "targetVersion",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2027-01-15-preview",
      "2027-01-01",
      "2026-11-01-preview",
      "2026-10-15-preview",
      "2026-10-01",
      "2026-05-01-preview",
      "2026-04-30",
      "2026-04-01-preview",
      "2026-03-01-preview",
      "2026-02-15-preview",
      "2026-02-01",
      "2025-12-01-preview",
      "2025-11-01-preview",
      "2025-10-01",
      "2025-09-15-preview",
      "2025-02-01-preview",
      "2024-12-01-preview",
      "2024-09-01-preview",
      "2024-04-01",
      "2024-02-15-preview",
      "2024-01-01",
      "2023-11-01-preview",
      "2023-08-01-preview",
      "2023-08-01",
      "2023-06-01",
      "2023-03-01",
      "2023-02-01",
      "2022-12-15-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.AzureStackHCI",
    "resourceType": "clusters/arcSettings/extensions",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureStackHCI/clusters/{clusterName}/arcSettings/{arcSettingName}/extensions/{extensionName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "clusterName": "clusterName",
      "arcSettingName": "arcSettingName",
      "extensionName": "name",
    },
    "knownApiVersions": [
      "2027-01-15-preview",
      "2027-01-01",
      "2026-11-01-preview",
      "2026-10-15-preview",
      "2026-10-01",
      "2026-05-01-preview",
      "2026-04-30",
      "2026-04-01-preview",
      "2026-03-01-preview",
      "2026-02-15-preview",
      "2026-02-01",
      "2025-12-01-preview",
      "2025-11-01-preview",
      "2025-10-01",
      "2025-09-15-preview",
      "2025-02-01-preview",
      "2024-12-01-preview",
      "2024-09-01-preview",
      "2024-04-01",
      "2024-02-15-preview",
      "2024-01-01",
      "2023-11-01-preview",
      "2023-08-01-preview",
      "2023-08-01",
      "2023-06-01",
      "2023-03-01",
      "2023-02-01",
      "2022-12-15-preview",
      "2022-12-01",
      "2022-10-01",
      "2022-09-01",
      "2022-05-01",
      "2022-03-01",
      "2022-01-01",
      "2021-09-01-preview",
      "2021-09-01",
      "2021-01-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2026-02-01",
        null,
      ],
      [
        "properties",
        "2021-09-01",
        null,
      ],
      [
        "properties.extensionParameters",
        "2021-09-01",
        null,
      ],
      [
        "properties.extensionParameters.forceUpdateTag",
        "2021-09-01",
        null,
      ],
      [
        "properties.extensionParameters.publisher",
        "2021-09-01",
        null,
      ],
      [
        "properties.extensionParameters.type",
        "2021-09-01",
        null,
      ],
      [
        "properties.extensionParameters.typeHandlerVersion",
        "2021-09-01",
        null,
      ],
      [
        "properties.extensionParameters.autoUpgradeMinorVersion",
        "2021-09-01",
        null,
      ],
      [
        "properties.extensionParameters.settings",
        "2021-09-01",
        null,
      ],
      [
        "properties.extensionParameters.protectedSettings",
        "2021-09-01",
        null,
      ],
      [
        "properties.extensionParameters.enableAutomaticUpgrade",
        "2022-12-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const ExtensionParametersInput = z.object({
  "forceUpdateTag": z.string().describe(
    "How the extension handler should be forced to update even if the extension configuration has not changed.",
  ).nullish(),
  "publisher": z.string().describe(
    "The name of the extension handler publisher.",
  ).nullish(),
  "type": z.string().describe(
    'Specifies the type of the extension; an example is "CustomScriptExtension".',
  ).nullish(),
  "typeHandlerVersion": z.string().describe(
    "Specifies the version of the script handler. Latest version would be used if not specified.",
  ).nullish(),
  "autoUpgradeMinorVersion": z.boolean().describe(
    "Indicates whether the extension should use a newer minor version if one is available at deployment time. Once deployed, however, the extension will not upgrade minor versions unless redeployed, even with this property set to true.",
  ).nullish(),
  "settings": z.unknown().describe(
    "Json formatted public settings for the extension.",
  ).nullish(),
  "protectedSettings": z.unknown().meta({ sensitive: true }).describe(
    "Protected settings (may contain secrets).",
  ).nullish(),
  "enableAutomaticUpgrade": z.boolean().describe(
    "Indicates whether the extension should be automatically upgraded by the platform if there is a newer version available.",
  ).nullish(),
});

const ExtensionPropertiesInput = z.object({
  "extensionParameters": ExtensionParametersInput.describe(
    "Parameters specific to this extension type.",
  ).nullish(),
});

const ExtensionParametersCreate: z.ZodType = z.object({
  "forceUpdateTag": z.string().nullish(),
  "publisher": z.string().nullish(),
  "type": z.string().nullish(),
  "typeHandlerVersion": z.string().nullish(),
  "autoUpgradeMinorVersion": z.boolean().nullish(),
  "settings": z.unknown().nullish(),
  "protectedSettings": z.unknown().nullish(),
  "enableAutomaticUpgrade": z.boolean().nullish(),
});

const ExtensionPropertiesCreate: z.ZodType = z.object({
  "extensionParameters": ExtensionParametersCreate.nullish(),
});

const ExtensionPatchParametersUpdate: z.ZodType = z.object({
  "typeHandlerVersion": z.string().nullish(),
  "enableAutomaticUpgrade": z.boolean().nullish(),
  "settings": z.unknown().nullish(),
  "protectedSettings": z.unknown().nullish(),
});

const ExtensionPatchPropertiesUpdate: z.ZodType = z.object({
  "extensionParameters": ExtensionPatchParametersUpdate.nullish(),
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

const ExtensionParameters = z.looseObject({
  "forceUpdateTag": z.string().describe(
    "How the extension handler should be forced to update even if the extension configuration has not changed.",
  ).nullish(),
  "publisher": z.string().describe(
    "The name of the extension handler publisher.",
  ).nullish(),
  "type": z.string().describe(
    'Specifies the type of the extension; an example is "CustomScriptExtension".',
  ).nullish(),
  "typeHandlerVersion": z.string().describe(
    "Specifies the version of the script handler. Latest version would be used if not specified.",
  ).nullish(),
  "autoUpgradeMinorVersion": z.boolean().describe(
    "Indicates whether the extension should use a newer minor version if one is available at deployment time. Once deployed, however, the extension will not upgrade minor versions unless redeployed, even with this property set to true.",
  ).nullish(),
  "settings": z.unknown().describe(
    "Json formatted public settings for the extension.",
  ).nullish(),
  "protectedSettings": z.unknown().meta({ sensitive: true }).describe(
    "Protected settings (may contain secrets).",
  ).nullish(),
  "enableAutomaticUpgrade": z.boolean().describe(
    "Indicates whether the extension should be automatically upgraded by the platform if there is a newer version available.",
  ).nullish(),
});

const ExtensionInstanceViewStatus = z.looseObject({
  "code": z.string().describe("The status code.").nullish(),
  "level": z.string().describe(
    "The level code. Indicates the severity or importance of the status message.",
  ).nullish(),
  "displayStatus": z.string().describe(
    "The short localizable label for the status.",
  ).nullish(),
  "message": z.string().describe(
    "The detailed status message, including for alerts and error messages.",
  ).nullish(),
  "time": z.string().describe("The time of the status.").nullish(),
});

const ExtensionInstanceView = z.looseObject({
  "name": z.string().describe("The extension name.").nullish(),
  "type": z.string().describe(
    'Specifies the type of the extension; an example is "MicrosoftMonitoringAgent".',
  ).nullish(),
  "typeHandlerVersion": z.string().describe(
    "Specifies the version of the script handler.",
  ).nullish(),
  "status": ExtensionInstanceViewStatus.describe("Instance view status.")
    .nullish(),
});

const PerNodeExtensionState = z.looseObject({
  "name": z.string().describe("Name of the node in HCI Cluster.").nullish(),
  "extension": z.string().describe(
    "Fully qualified resource ID for the particular Arc Extension on this node.",
  ).nullish(),
  "typeHandlerVersion": z.string().describe(
    "Specifies the version of the script handler.",
  ).nullish(),
  "state": z.string().describe(
    "State of Arc Extension in this node. Reflects the current lifecycle status of the extension on the individual node, such as whether it's being created, updated, deleted, or has encountered an error.",
  ).nullish(),
  "instanceView": ExtensionInstanceView.describe("The extension instance view.")
    .nullish(),
});

const ExtensionProperties = z.looseObject({
  "provisioningState": z.string().describe(
    "Provisioning state of the Extension proxy resource. Indicates the current lifecycle status of the resource, such as whether it's being created, updated, deleted, or has encountered an error.",
  ).nullish(),
  "extensionParameters": ExtensionParameters.describe(
    "Parameters specific to this extension type.",
  ).nullish(),
  "aggregateState": z.string().describe(
    "Aggregate state of Arc Extensions across the nodes in this HCI cluster. This reflects the overall status of the extension deployment and operation across all nodes.",
  ).nullish(),
  "perNodeExtensionDetails": z.array(PerNodeExtensionState).describe(
    "State of Arc Extension in each of the nodes.",
  ).nullish(),
  "managedBy": z.string().describe(
    "Indicates if the extension is managed by Azure or the user. This determines who controls the deployment and lifecycle of the extension.",
  ).nullish(),
});

const Extension = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the machine extension.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": ExtensionProperties.describe(
    "Describes Machine Extension Properties.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": ExtensionPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": ExtensionPatchPropertiesUpdate.nullish(),
});

const REQUIRED: string[] = [];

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
  "clusterName": z.string().describe("Path parameter clusterName.").optional(),
  "arcSettingName": z.string().describe("Path parameter arcSettingName.")
    .optional(),
  "name": z.string().describe(
    "Name of the cluster-arc-setting-extension (path parameter extensionName).",
  ).optional(),
  "properties": z.object({
    "extensionParameters": z.object({
      "forceUpdateTag": z.string().describe(
        "How the extension handler should be forced to update even if the extension configuration has not changed.",
      ).nullish(),
      "publisher": z.string().describe(
        "The name of the extension handler publisher.",
      ).nullish(),
      "type": z.string().describe(
        'Specifies the type of the extension; an example is "CustomScriptExtension".',
      ).nullish(),
      "typeHandlerVersion": z.string().describe(
        "Specifies the version of the script handler. Latest version would be used if not specified.",
      ).nullish(),
      "autoUpgradeMinorVersion": z.boolean().describe(
        "Indicates whether the extension should use a newer minor version if one is available at deployment time. Once deployed, however, the extension will not upgrade minor versions unless redeployed, even with this property set to true.",
      ).nullish(),
      "settings": z.unknown().describe(
        "Json formatted public settings for the extension.",
      ).nullish(),
      "protectedSettings": z.unknown().meta({ sensitive: true }).describe(
        "Protected settings (may contain secrets).",
      ).nullish(),
      "enableAutomaticUpgrade": z.boolean().describe(
        "Indicates whether the extension should be automatically upgraded by the platform if there is a newer version available.",
      ).nullish(),
    }).describe("Parameters specific to this extension type.").nullish(),
  }).describe("Describes Machine Extension Properties.").nullish(),
});

/** Swamp extension model for Microsoft.AzureStackHCI/clusters/arcSettings/extensions. Registered at `@swamp/azure/azurestackhci/cluster-arc-setting-extension`. */
export const model = {
  type: "@swamp/azure/azurestackhci/cluster-arc-setting-extension",
  version: "2026.12.17.1",
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description:
        "Microsoft.AzureStackHCI/clusters/arcSettings/extensions as last read from Azure",
      schema: Extension,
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
        "A cluster-arc-setting-extension found by list, named from its ARM ID",
      schema: Extension,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the cluster-arc-setting-extension, or converge it to the definition (PUT is idempotent).",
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
      description: "Get particular Arc Extension of HCI Cluster.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the cluster-arc-setting-extension is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update Extension for HCI cluster.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete particular Arc Extension of HCI Cluster.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List cluster-arc-setting-extension resources; each is stored as an item named from its ARM ID. Operations: listByArcSetting.",
      arguments: z.object({
        listOperation: z.enum(["listByArcSetting"]).default("listByArcSetting")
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
    "upgrade": {
      description: "Upgrade a particular Arc Extension of HCI Cluster.",
      arguments: z.object({
        "targetVersion": z.string().describe(
          "Extension Upgrade Target Version.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["upgrade"], "upgrade", args, true),
    },
  },
};
