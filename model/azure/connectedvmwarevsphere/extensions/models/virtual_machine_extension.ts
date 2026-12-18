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

// Auto-generated extension model for @swamp/azure/connectedvmwarevsphere/virtual-machine-extension
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.ConnectedVMwarevSphere/virtualMachines/extensions.
 *
 * The operation to get the extension.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ConnectedVMwarevSphere/virtualMachines/{virtualMachineName}/extensions/{extensionName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-03-01-preview",
      "2022-07-15-preview",
      "2022-01-10-preview",
      "2020-10-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ConnectedVMwarevSphere/virtualMachines/{virtualMachineName}/extensions/{extensionName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-03-01-preview",
      "2022-07-15-preview",
      "2022-01-10-preview",
      "2020-10-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ConnectedVMwarevSphere/virtualMachines/{virtualMachineName}/extensions/{extensionName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-03-01-preview",
      "2022-07-15-preview",
      "2022-01-10-preview",
      "2020-10-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ConnectedVMwarevSphere/virtualMachines/{virtualMachineName}/extensions/{extensionName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2023-03-01-preview",
      "2022-07-15-preview",
      "2022-01-10-preview",
      "2020-10-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ConnectedVMwarevSphere/virtualMachines/{virtualMachineName}/extensions",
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
      "2023-03-01-preview",
      "2022-07-15-preview",
      "2022-01-10-preview",
      "2020-10-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.ConnectedVMwarevSphere",
    "resourceType": "virtualMachines/extensions",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ConnectedVMwarevSphere/virtualMachines/{virtualMachineName}/extensions/{extensionName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "virtualMachineName": "virtualMachineName",
      "extensionName": "name",
    },
    "knownApiVersions": [
      "2023-03-01-preview",
      "2022-07-15-preview",
      "2022-01-10-preview",
      "2020-10-01-preview",
    ],
    "fieldVersions": [
      [
        "properties.enableAutomaticUpgrade",
        "2022-01-10-preview",
        null,
      ],
    ],
  },
  read: OPS.get,
};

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
  "settings": z.unknown().describe(
    "Json formatted public settings for the extension.",
  ).nullish(),
  "protectedSettings": z.unknown().meta({ sensitive: true }).describe(
    "The extension can contain either protectedSettings or protectedSettingsFromKeyVault or no protected settings at all.",
  ).nullish(),
  "instanceView": z.object({
    "status": z.object({}).describe("Instance view status.").nullish(),
  }).describe("The machine extension instance view.").nullish(),
});

const MachineExtensionPropertiesCreate: z.ZodType = z.object({
  "forceUpdateTag": z.string().nullish(),
  "publisher": z.string().nullish(),
  "type": z.string().nullish(),
  "typeHandlerVersion": z.string().nullish(),
  "enableAutomaticUpgrade": z.boolean().nullish(),
  "autoUpgradeMinorVersion": z.boolean().nullish(),
  "settings": z.unknown().nullish(),
  "protectedSettings": z.unknown().nullish(),
  "instanceView": z.object({
    "status": z.object({}).nullish(),
  }).nullish(),
});

const MachineExtensionUpdatePropertiesUpdate: z.ZodType = z.object({
  "forceUpdateTag": z.string().nullish(),
  "publisher": z.string().nullish(),
  "type": z.string().nullish(),
  "typeHandlerVersion": z.string().nullish(),
  "enableAutomaticUpgrade": z.boolean().nullish(),
  "autoUpgradeMinorVersion": z.boolean().nullish(),
  "settings": z.unknown().nullish(),
  "protectedSettings": z.unknown().nullish(),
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
  "settings": z.unknown().describe(
    "Json formatted public settings for the extension.",
  ).nullish(),
  "protectedSettings": z.unknown().meta({ sensitive: true }).describe(
    "The extension can contain either protectedSettings or protectedSettingsFromKeyVault or no protected settings at all.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state, which only appears in the response.",
  ).nullish(),
  "instanceView": z.looseObject({
    "name": z.string().describe("The machine extension name.").nullish(),
    "type": z.string().describe(
      'Specifies the type of the extension; an example is "CustomScriptExtension".',
    ).nullish(),
    "typeHandlerVersion": z.string().describe(
      "Specifies the version of the script handler.",
    ).nullish(),
    "status": z.looseObject({
      "code": z.string().describe("The status code.").nullish(),
      "level": z.string().describe("The level code.").nullish(),
      "displayStatus": z.string().describe(
        "The short localizable label for the status.",
      ).nullish(),
      "message": z.string().describe(
        "The detailed status message, including for alerts and error messages.",
      ).nullish(),
      "time": z.string().describe("The time of the status.").nullish(),
    }).describe("Instance view status.").nullish(),
  }).describe("The machine extension instance view.").nullish(),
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

const MachineExtension = z.looseObject({
  "properties": MachineExtensionProperties.describe(
    "Describes Machine Extension Properties.",
  ).nullish(),
  "location": z.string().describe("Gets or sets the location.").nullish(),
  "systemData": SystemData.describe("The system data.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "Gets or sets the Resource tags.",
  ).nullish(),
  "name": z.string().describe("Gets or sets the name.").nullish(),
  "id": z.string().describe("Gets or sets the Id.").nullish(),
  "type": z.string().describe("Gets or sets the type of the resource.")
    .nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": MachineExtensionPropertiesCreate.nullish(),
  "location": z.string().nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": MachineExtensionUpdatePropertiesUpdate.nullish(),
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
  "virtualMachineName": z.string().describe(
    "Path parameter virtualMachineName.",
  ).optional(),
  "name": z.string().describe(
    "Name of the virtual-machine-extension (path parameter extensionName).",
  ).optional(),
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
    "settings": z.unknown().describe(
      "Json formatted public settings for the extension.",
    ).nullish(),
    "protectedSettings": z.unknown().meta({ sensitive: true }).describe(
      "The extension can contain either protectedSettings or protectedSettingsFromKeyVault or no protected settings at all.",
    ).nullish(),
    "instanceView": z.object({
      "status": z.object({}).describe("Instance view status.").nullish(),
    }).describe("The machine extension instance view.").nullish(),
  }).describe("Describes Machine Extension Properties.").nullish(),
  "location": z.string().describe(
    "Gets or sets the location. Set at create; cannot change.",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "Gets or sets the Resource tags.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.ConnectedVMwarevSphere/virtualMachines/extensions. Registered at `@swamp/azure/connectedvmwarevsphere/virtual-machine-extension`. */
export const model = {
  type: "@swamp/azure/connectedvmwarevsphere/virtual-machine-extension",
  version: "2026.12.17.1",
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description:
        "Microsoft.ConnectedVMwarevSphere/virtualMachines/extensions as last read from Azure",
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
      description:
        "A virtual-machine-extension found by list, named from its ARM ID",
      schema: MachineExtension,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the virtual-machine-extension, or converge it to the definition (PUT is idempotent).",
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
        "Refresh stored state from Azure; records notFound when the virtual-machine-extension is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "The operation to update the extension.",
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
        "List virtual-machine-extension resources; each is stored as an item named from its ARM ID. Operations: list.",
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
