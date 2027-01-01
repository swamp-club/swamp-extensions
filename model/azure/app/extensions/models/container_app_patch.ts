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

// Auto-generated extension model for @swamp/azure/app/container-app-patch
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.App/containerApps/patches.
 *
 * Container App Patch
 *
 * One definition manages one resource; identity and desired state are global
 * arguments. The API version is chosen at run time from the target cloud.
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";
import {
  deleteResource,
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.App/containerApps/{containerAppName}/patches/{patchName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-02-preview",
      "2025-10-02-preview",
      "2025-02-02-preview",
      "2024-10-02-preview",
      "2024-08-02-preview",
      "2024-02-02-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.App/containerApps/{containerAppName}/patches/{patchName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-03-02-preview",
      "2025-10-02-preview",
      "2025-02-02-preview",
      "2024-10-02-preview",
      "2024-08-02-preview",
      "2024-02-02-preview",
    ],
  },
  "list:listByContainerApp": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.App/containerApps/{containerAppName}/patches",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-02-preview",
      "2025-10-02-preview",
      "2025-02-02-preview",
      "2024-10-02-preview",
      "2024-08-02-preview",
      "2024-02-02-preview",
    ],
  },
  "skipConfigure": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.App/containerApps/{containerAppName}/patches/{patchName}/skipConfig",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "skip",
        "wire": "skip",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-03-02-preview",
      "2025-10-02-preview",
      "2025-02-02-preview",
      "2024-10-02-preview",
      "2024-08-02-preview",
      "2024-02-02-preview",
    ],
  },
  "apply": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.App/containerApps/{containerAppName}/patches/{patchName}/apply",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-02-preview",
      "2025-10-02-preview",
      "2025-02-02-preview",
      "2024-10-02-preview",
      "2024-08-02-preview",
      "2024-02-02-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.App",
    "resourceType": "containerApps/patches",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.App/containerApps/{containerAppName}/patches/{patchName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "containerAppName": "containerAppName",
      "patchName": "name",
    },
    "knownApiVersions": [
      "2026-03-02-preview",
      "2025-10-02-preview",
      "2025-02-02-preview",
      "2024-10-02-preview",
      "2024-08-02-preview",
      "2024-02-02-preview",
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

const PatchDetailsNewLayer = z.looseObject({
  "name": z.string().describe(
    "The details of the new layer for the target image.",
  ).nullish(),
  "frameworkAndVersion": z.string().describe(
    "The framework and its version in the new run image for the target image.",
  ).nullish(),
  "osAndVersion": z.string().describe(
    "The OS name and its version in the new run image for the target image.",
  ).nullish(),
});

const PatchDetailsOldLayer = z.looseObject({
  "name": z.string().describe(
    "The details of the old layer for the target image.",
  ).nullish(),
  "frameworkAndVersion": z.string().describe(
    "The framework and its version in the old run image for the target image.",
  ).nullish(),
  "osAndVersion": z.string().describe(
    "The OS name and its version in the old run image for the target image.",
  ).nullish(),
});

const PatchDetails = z.looseObject({
  "targetContainerName": z.string().describe(
    "The name of the target container for the patch.",
  ).nullish(),
  "targetImage": z.string().describe(
    "The name of the target image for the patch.",
  ).nullish(),
  "lastDetectionTime": z.string().describe(
    "The UTC timestamp that describes the latest detection was done.",
  ).nullish(),
  "detectionStatus": z.string().describe("The status of the patch detection.")
    .nullish(),
  "newImageName": z.string().describe(
    "The name of the new image created by the patch.",
  ).nullish(),
  "newLayer": PatchDetailsNewLayer.describe(
    "New layer update details in the target image.",
  ).nullish(),
  "oldLayer": PatchDetailsOldLayer.describe(
    "The old layer details in the target image.",
  ).nullish(),
  "patchType": z.string().describe("The type for the patch.").nullish(),
});

const PatchProperties = z.looseObject({
  "targetEnvironmentId": z.string().describe(
    "The Azure resource id of the target environment for the patch.",
  ).nullish(),
  "targetContainerAppId": z.string().describe(
    "The Azure resource id of the target container app for the patch.",
  ).nullish(),
  "targetRevisionId": z.string().describe(
    "The Azure resource id of the target revision for the patch.",
  ).nullish(),
  "patchApplyStatus": z.string().describe("The status of the patch operation.")
    .nullish(),
  "createdAt": z.string().describe(
    "The UTC timestamp that describes when the patch object was created.",
  ).nullish(),
  "lastModifiedAt": z.string().describe(
    "The UTC timestamp that describes when the patch object was last updated.",
  ).nullish(),
  "patchDetails": z.array(PatchDetails).describe(
    "Detailed info describes the patch operation for the target container app.",
  ).nullish(),
});

const ContainerAppsPatchResource = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the patch").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": PatchProperties.describe(
    "Properties that describes current states of the patch resource.",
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
  "containerAppName": z.string().describe("Path parameter containerAppName.")
    .optional(),
  "name": z.string().describe(
    "Name of the container-app-patch (path parameter patchName).",
  ).optional(),
});

/** Swamp extension model for Microsoft.App/containerApps/patches. Registered at `@swamp/azure/app/container-app-patch`. */
export const model = {
  type: "@swamp/azure/app/container-app-patch",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, containerAppName, name",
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
        "Microsoft.App/containerApps/patches as last read from Azure",
      schema: ContainerAppsPatchResource,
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
      description: "A container-app-patch found by list, named from its ARM ID",
      schema: ContainerAppsPatchResource,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description:
        "Get details for specific Container Apps Patch by patch name.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the container-app-patch is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Delete specific Container Apps Patch by patch name.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List container-app-patch resources; each is stored as an item named from its ARM ID. Operations: listByContainerApp.",
      arguments: z.object({
        listOperation: z.enum(["listByContainerApp"]).default(
          "listByContainerApp",
        )
          .describe("Which list operation to call"),
        "$filter": z.string().describe(
          "The filter to apply on the operation. For example, $filter=properties/patchApplyStatus eq 'Succeeded'",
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
    "skipConfigure": {
      description:
        "Configure the Container Apps Patch skip option by patch name.",
      arguments: z.object({
        "skip": z.boolean().describe(
          "The flag to indicate whether to skip the patch or not.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["skipConfigure"],
          "skipConfigure",
          args,
          true,
        ),
    },
    "apply": {
      description: "Apply a Container Apps Patch resource with patch name.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["apply"], "apply", args, true),
    },
  },
};
