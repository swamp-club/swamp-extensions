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

// Auto-generated extension model for @swamp/azure/hybridcompute/machine-extension
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.HybridCompute/machines/extensions.
 *
 * Describes a Machine Extension.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HybridCompute/machines/{machineName}/extensions/{extensionName}",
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
      "2023-06-20-preview",
      "2023-03-15-preview",
      "2022-12-27-preview",
      "2022-12-27",
      "2022-11-10",
      "2022-08-11-preview",
      "2022-05-10-preview",
      "2022-03-10",
      "2021-12-10-preview",
      "2021-06-10-preview",
      "2021-05-20",
      "2021-05-17-preview",
      "2021-04-22-preview",
      "2021-03-25-preview",
      "2021-01-28-preview",
      "2020-08-15-preview",
      "2020-08-02",
      "2020-07-30-preview",
      "2019-12-12",
      "2019-08-02",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HybridCompute/machines/{machineName}/extensions/{extensionName}",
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
      "2023-06-20-preview",
      "2023-03-15-preview",
      "2022-12-27-preview",
      "2022-12-27",
      "2022-11-10",
      "2022-08-11-preview",
      "2022-05-10-preview",
      "2022-03-10",
      "2021-12-10-preview",
      "2021-06-10-preview",
      "2021-05-20",
      "2021-05-17-preview",
      "2021-04-22-preview",
      "2021-03-25-preview",
      "2021-01-28-preview",
      "2020-08-15-preview",
      "2020-08-02",
      "2020-07-30-preview",
      "2019-12-12",
      "2019-08-02",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HybridCompute/machines/{machineName}/extensions/{extensionName}",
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
      "2023-06-20-preview",
      "2023-03-15-preview",
      "2022-12-27-preview",
      "2022-12-27",
      "2022-11-10",
      "2022-08-11-preview",
      "2022-05-10-preview",
      "2022-03-10",
      "2021-12-10-preview",
      "2021-06-10-preview",
      "2021-05-20",
      "2021-05-17-preview",
      "2021-04-22-preview",
      "2021-03-25-preview",
      "2021-01-28-preview",
      "2020-08-15-preview",
      "2020-08-02",
      "2020-07-30-preview",
      "2019-12-12",
      "2019-08-02",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HybridCompute/machines/{machineName}/extensions/{extensionName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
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
      "2023-06-20-preview",
      "2023-03-15-preview",
      "2022-12-27-preview",
      "2022-12-27",
      "2022-11-10",
      "2022-08-11-preview",
      "2022-05-10-preview",
      "2022-03-10",
      "2021-12-10-preview",
      "2021-06-10-preview",
      "2021-05-20",
      "2021-05-17-preview",
      "2021-04-22-preview",
      "2021-03-25-preview",
      "2021-01-28-preview",
      "2020-08-15-preview",
      "2020-08-02",
      "2020-07-30-preview",
      "2019-12-12",
      "2019-08-02",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HybridCompute/machines/{machineName}/extensions",
    "lro": false,
    "query": [
      {
        "arg": "$expand",
        "wire": "$expand",
      },
    ],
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
      "2023-06-20-preview",
      "2023-03-15-preview",
      "2022-12-27-preview",
      "2022-12-27",
      "2022-11-10",
      "2022-08-11-preview",
      "2022-05-10-preview",
      "2022-03-10",
      "2021-12-10-preview",
      "2021-06-10-preview",
      "2021-05-20",
      "2021-05-17-preview",
      "2021-04-22-preview",
      "2021-03-25-preview",
      "2021-01-28-preview",
      "2020-08-15-preview",
      "2020-08-02",
      "2020-07-30-preview",
      "2019-12-12",
      "2019-08-02",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.HybridCompute",
    "resourceType": "machines/extensions",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HybridCompute/machines/{machineName}/extensions/{extensionName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "machineName": "machineName",
      "extensionName": "name",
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
      "2023-06-20-preview",
      "2023-03-15-preview",
      "2022-12-27-preview",
      "2022-12-27",
      "2022-11-10",
      "2022-08-11-preview",
      "2022-05-10-preview",
      "2022-03-10",
      "2021-12-10-preview",
      "2021-06-10-preview",
      "2021-05-20",
      "2021-05-17-preview",
      "2021-04-22-preview",
      "2021-03-25-preview",
      "2021-01-28-preview",
      "2020-08-15-preview",
      "2020-08-02",
      "2020-07-30-preview",
      "2019-12-12",
      "2019-08-02",
    ],
    "fieldVersions": [
      [
        "name",
        "2026-07-15",
        null,
      ],
      [
        "properties.enableAutomaticUpgrade",
        "2022-03-10",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const MachineExtensionInstanceViewStatusInput = z.object({
  "code": z.string().describe("The status code.").nullish(),
  "level": z.string().describe(
    "The level code. Known values: Info, Warning, Error.",
  ).nullish(),
  "displayStatus": z.string().describe(
    "The short localizable label for the status.",
  ).nullish(),
  "message": z.string().describe(
    "The detailed status message, including for alerts and error messages.",
  ).nullish(),
  "time": z.string().describe("The time of the status.").nullish(),
});

const MachineExtensionInstanceViewInput = z.object({
  "name": z.string().describe("The machine extension name.").nullish(),
  "type": z.string().describe(
    'Specifies the type of the extension; an example is "CustomScriptExtension".',
  ).nullish(),
  "typeHandlerVersion": z.string().describe(
    "Specifies the version of the script handler.",
  ).nullish(),
  "status": MachineExtensionInstanceViewStatusInput.describe(
    "Instance view status.",
  ).nullish(),
});

const MachineExtensionPropertiesInput = z.object({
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
    "Specifies the version of the script handler.",
  ).nullish(),
  "enableAutomaticUpgrade": z.boolean().describe(
    "Indicates whether the extension should be automatically upgraded by the platform if there is a newer version available.",
  ).nullish(),
  "autoUpgradeMinorVersion": z.boolean().describe(
    "Indicates whether the extension should use a newer minor version if one is available at deployment time. Once deployed, however, the extension will not upgrade minor versions unless redeployed, even with this property set to true.",
  ).nullish(),
  "settings": z.record(z.string(), z.unknown().nullable()).describe(
    "Json formatted public settings for the extension.",
  ).nullish(),
  "protectedSettings": z.record(z.string(), z.unknown().nullable()).describe(
    "The extension can contain either protectedSettings or protectedSettingsFromKeyVault or no protected settings at all.",
  ).nullish(),
  "instanceView": MachineExtensionInstanceViewInput.describe(
    "The machine extension instance view.",
  ).nullish(),
});

const MachineExtensionInstanceViewStatusCreate: z.ZodType = z.object({
  "code": z.string().nullish(),
  "level": z.string().nullish(),
  "displayStatus": z.string().nullish(),
  "message": z.string().nullish(),
  "time": z.string().nullish(),
});

const MachineExtensionInstanceViewCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "type": z.string().nullish(),
  "typeHandlerVersion": z.string().nullish(),
  "status": MachineExtensionInstanceViewStatusCreate.nullish(),
});

const MachineExtensionPropertiesCreate: z.ZodType = z.object({
  "forceUpdateTag": z.string().nullish(),
  "publisher": z.string().nullish(),
  "type": z.string().nullish(),
  "typeHandlerVersion": z.string().nullish(),
  "enableAutomaticUpgrade": z.boolean().nullish(),
  "autoUpgradeMinorVersion": z.boolean().nullish(),
  "settings": z.record(z.string(), z.unknown().nullable()).nullish(),
  "protectedSettings": z.record(z.string(), z.unknown().nullable()).nullish(),
  "instanceView": MachineExtensionInstanceViewCreate.nullish(),
});

const MachineExtensionUpdatePropertiesUpdate: z.ZodType = z.object({
  "forceUpdateTag": z.string().nullish(),
  "publisher": z.string().nullish(),
  "type": z.string().nullish(),
  "typeHandlerVersion": z.string().nullish(),
  "enableAutomaticUpgrade": z.boolean().nullish(),
  "autoUpgradeMinorVersion": z.boolean().nullish(),
  "settings": z.record(z.string(), z.unknown().nullable()).nullish(),
  "protectedSettings": z.record(z.string(), z.unknown().nullable()).nullish(),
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

const MachineExtensionInstanceViewStatus = z.looseObject({
  "code": z.string().describe("The status code.").nullish(),
  "level": z.string().describe("The level code.").nullish(),
  "displayStatus": z.string().describe(
    "The short localizable label for the status.",
  ).nullish(),
  "message": z.string().describe(
    "The detailed status message, including for alerts and error messages.",
  ).nullish(),
  "time": z.string().describe("The time of the status.").nullish(),
});

const MachineExtensionInstanceView = z.looseObject({
  "name": z.string().describe("The machine extension name.").nullish(),
  "type": z.string().describe(
    'Specifies the type of the extension; an example is "CustomScriptExtension".',
  ).nullish(),
  "typeHandlerVersion": z.string().describe(
    "Specifies the version of the script handler.",
  ).nullish(),
  "status": MachineExtensionInstanceViewStatus.describe("Instance view status.")
    .nullish(),
});

const MachineExtensionProperties = z.looseObject({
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
    "Specifies the version of the script handler.",
  ).nullish(),
  "enableAutomaticUpgrade": z.boolean().describe(
    "Indicates whether the extension should be automatically upgraded by the platform if there is a newer version available.",
  ).nullish(),
  "autoUpgradeMinorVersion": z.boolean().describe(
    "Indicates whether the extension should use a newer minor version if one is available at deployment time. Once deployed, however, the extension will not upgrade minor versions unless redeployed, even with this property set to true.",
  ).nullish(),
  "settings": z.record(z.string(), z.unknown().nullable()).describe(
    "Json formatted public settings for the extension.",
  ).nullish(),
  "protectedSettings": z.record(z.string(), z.unknown().nullable()).describe(
    "The extension can contain either protectedSettings or protectedSettingsFromKeyVault or no protected settings at all.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state, which only appears in the response.",
  ).nullish(),
  "instanceView": MachineExtensionInstanceView.describe(
    "The machine extension instance view.",
  ).nullish(),
});

const MachineExtension = z.looseObject({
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
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe("The geo-location where the resource lives")
    .nullish(),
  "properties": MachineExtensionProperties.describe(
    "Describes Machine Extension Properties.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": MachineExtensionPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": MachineExtensionUpdatePropertiesUpdate.nullish(),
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
  "machineName": z.string().describe("Path parameter machineName.").optional(),
  "name": z.string().describe(
    "Name of the machine-extension (path parameter extensionName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": z.object({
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
      "Specifies the version of the script handler.",
    ).nullish(),
    "enableAutomaticUpgrade": z.boolean().describe(
      "Indicates whether the extension should be automatically upgraded by the platform if there is a newer version available.",
    ).nullish(),
    "autoUpgradeMinorVersion": z.boolean().describe(
      "Indicates whether the extension should use a newer minor version if one is available at deployment time. Once deployed, however, the extension will not upgrade minor versions unless redeployed, even with this property set to true.",
    ).nullish(),
    "settings": z.record(z.string(), z.unknown().nullable()).describe(
      "Json formatted public settings for the extension.",
    ).nullish(),
    "protectedSettings": z.record(z.string(), z.unknown().nullable()).describe(
      "The extension can contain either protectedSettings or protectedSettingsFromKeyVault or no protected settings at all.",
    ).nullish(),
    "instanceView": MachineExtensionInstanceViewInput.describe(
      "The machine extension instance view.",
    ).nullish(),
  }).describe("Describes Machine Extension Properties.").nullish(),
});

/** Swamp extension model for Microsoft.HybridCompute/machines/extensions. Registered at `@swamp/azure/hybridcompute/machine-extension`. */
export const model = {
  type: "@swamp/azure/hybridcompute/machine-extension",
  version: "2026.12.17.1",
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description:
        "Microsoft.HybridCompute/machines/extensions as last read from Azure",
      schema: MachineExtension,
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
      description: "A machine-extension found by list, named from its ARM ID",
      schema: MachineExtension,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the machine-extension, or converge it to the definition (PUT is idempotent).",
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
      description: "The operation to get the extension.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the machine-extension is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "The operation to create or update the extension.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "The operation to delete the extension.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List machine-extension resources; each is stored as an item named from its ARM ID. Operations: list.",
      arguments: z.object({
        listOperation: z.enum(["list"]).default("list")
          .describe("Which list operation to call"),
        "$expand": z.string().describe(
          "The expand expression to apply on the operation.",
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
