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

// Auto-generated extension model for @swamp/azure/commvault-contentstore/cloud-account-protection-group-protected-item
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Commvault.ContentStore/cloudAccounts/protectionGroups/protectedItems.
 *
 * Get a ProtectedItem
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Commvault.ContentStore/cloudAccounts/{cloudAccountName}/protectionGroups/{protectionGroupName}/protectedItems/{protectedItemName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-03",
      "2026-10-15-preview",
      "2026-09-30",
      "2026-08-01-preview",
      "2026-07-03-preview",
      "2026-07-01-preview",
      "2026-06-02-preview",
      "2026-06-01-preview",
      "2026-05-01-preview",
      "2026-03-01-preview",
      "2025-01-01-preview",
      "2024-10-01-preview",
    ],
  },
  "list:listByProtectionGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Commvault.ContentStore/cloudAccounts/{cloudAccountName}/protectionGroups/{protectionGroupName}/protectedItems",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-03",
      "2026-10-15-preview",
      "2026-09-30",
      "2026-08-01-preview",
      "2026-07-03-preview",
      "2026-07-01-preview",
      "2026-06-02-preview",
      "2026-06-01-preview",
      "2026-05-01-preview",
      "2026-03-01-preview",
      "2025-01-01-preview",
      "2024-10-01-preview",
    ],
  },
  "getRestorePoints": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Commvault.ContentStore/cloudAccounts/{cloudAccountName}/protectionGroups/{protectionGroupName}/protectedItems/{protectedItemName}/getRestorePoints",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-03",
      "2026-10-15-preview",
      "2026-09-30",
      "2026-08-01-preview",
      "2026-07-03-preview",
      "2026-07-01-preview",
      "2026-06-02-preview",
      "2026-06-01-preview",
      "2026-05-01-preview",
      "2026-03-01-preview",
      "2025-01-01-preview",
      "2024-10-01-preview",
    ],
  },
  "restore": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Commvault.ContentStore/cloudAccounts/{cloudAccountName}/protectionGroups/{protectionGroupName}/protectedItems/{protectedItemName}/restore",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "inPlaceRestore",
        "wire": "inPlaceRestore",
      },
      {
        "arg": "restoreType",
        "wire": "restoreType",
      },
      {
        "arg": "toTime",
        "wire": "toTime",
      },
      {
        "arg": "vmDestinationInfo",
        "wire": "vmDestinationInfo",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-03",
      "2026-10-15-preview",
      "2026-09-30",
      "2026-08-01-preview",
      "2026-07-03-preview",
      "2026-07-01-preview",
      "2026-06-02-preview",
      "2026-06-01-preview",
      "2026-05-01-preview",
      "2026-03-01-preview",
      "2025-01-01-preview",
      "2024-10-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Commvault.ContentStore",
    "resourceType": "cloudAccounts/protectionGroups/protectedItems",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Commvault.ContentStore/cloudAccounts/{cloudAccountName}/protectionGroups/{protectionGroupName}/protectedItems/{protectedItemName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "cloudAccountName": "cloudAccountName",
      "protectionGroupName": "protectionGroupName",
      "protectedItemName": "name",
    },
    "knownApiVersions": [
      "2026-11-03",
      "2026-10-15-preview",
      "2026-09-30",
      "2026-08-01-preview",
      "2026-07-03-preview",
      "2026-07-01-preview",
      "2026-06-02-preview",
      "2026-06-01-preview",
      "2026-05-01-preview",
      "2026-03-01-preview",
      "2025-01-01-preview",
      "2024-10-01-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const VmTagInput = z.object({
  "name": z.string().describe("The name of VM tag."),
  "value": z.string().describe("The value of VM tag."),
});

const VmInfoInput = z.object({
  "sourceVmGuid": z.string().describe(
    "The GUID of VM to be restored. Set at create; cannot change.",
  ),
  "storageAccountId": z.string().describe(
    "The storage account to be used for restore. Set at create; cannot change.",
  ),
  "powerOnVmAfterRestore": z.boolean().describe(
    "The identifier to check if VM needs to be powered on. Set at create; cannot change.",
  ).nullish(),
  "name": z.string().describe(
    "The name of the VM. Set at create; cannot change.",
  ).nullish(),
  "resourceGroup": z.string().describe(
    "The resource group of the VM. Set at create; cannot change.",
  ).nullish(),
  "region": z.string().describe(
    "The region of the VM. Set at create; cannot change.",
  ).nullish(),
  "networkId": z.string().describe(
    "The network Id of the VM. Set at create; cannot change.",
  ).nullish(),
  "subnetId": z.string().describe(
    "The subnet Id of the VM. Set at create; cannot change.",
  ).nullish(),
  "attachAndSwapOsDisk": z.boolean().describe(
    "The identifier to check if to attach and swap disk of the VM. Set at create; cannot change.",
  ).nullish(),
  "targetVmGuid": z.string().describe(
    "The GUID of target VM used in DISK ATTACH. Set at create; cannot change.",
  ).nullish(),
  "vmtags": z.array(VmTagInput).describe(
    "The vmTag of the VM. Set at create; cannot change.",
  ).nullish(),
});

const VmDestinationInfoInput = z.object({
  "vmInfoList": z.array(VmInfoInput).describe(
    "List of information on VMs Set at create; cannot change.",
  ),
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

const ProtectedItemProperties = z.looseObject({
  "resourceName": z.string().describe(
    "The Name of the commvault protected item",
  ).nullish(),
  "lastBackUpTime": z.number().int().describe(
    "The Commvault Protected Item backup time",
  ).nullish(),
  "resourceGroup": z.string().describe(
    "The resource group of the protected item",
  ).nullish(),
  "location": z.string().describe("The location of the protected item")
    .nullish(),
  "vmGuid": z.string().describe("The GUID of VM").nullish(),
});

const ProtectedItem = z.looseObject({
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
  "properties": ProtectedItemProperties.describe(
    "The resource-specific properties for this resource.",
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
  "cloudAccountName": z.string().describe("Path parameter cloudAccountName.")
    .optional(),
  "protectionGroupName": z.string().describe(
    "Path parameter protectionGroupName.",
  ).optional(),
  "name": z.string().describe(
    "Name of the cloud-account-protection-group-protected-item (path parameter protectedItemName).",
  ).optional(),
});

/** Swamp extension model for Commvault.ContentStore/cloudAccounts/protectionGroups/protectedItems. Registered at `@swamp/azure/commvault-contentstore/cloud-account-protection-group-protected-item`. */
export const model = {
  type:
    "@swamp/azure/commvault-contentstore/cloud-account-protection-group-protected-item",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, cloudAccountName, protectionGroupName, name",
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
        "Commvault.ContentStore/cloudAccounts/protectionGroups/protectedItems as last read from Azure",
      schema: ProtectedItem,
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
        "A cloud-account-protection-group-protected-item found by list, named from its ARM ID",
      schema: ProtectedItem,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description: "Get a ProtectedItem",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the cloud-account-protection-group-protected-item is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List cloud-account-protection-group-protected-item resources; each is stored as an item named from its ARM ID. Operations: listByProtectionGroup.",
      arguments: z.object({
        listOperation: z.enum(["listByProtectionGroup"]).default(
          "listByProtectionGroup",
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
    "getRestorePoints": {
      description: "Limits used for creation of resources.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getRestorePoints"],
          "getRestorePoints",
          args,
          false,
        ),
    },
    "restore": {
      description: "Restore resource for a protected item.",
      arguments: z.object({
        "inPlaceRestore": z.boolean().describe(
          "Check whether inplace or out of place restore. Set at create; cannot change.",
        ).nullish(),
        "restoreType": z.string().describe(
          "Type of Restore Known values: NONE, VIRTUAL_MACHINE, DISK_ATTACH. Set at create; cannot change.",
        ).nullish(),
        "toTime": z.string().describe(
          "Time to restore Set at create; cannot change.",
        ).nullish(),
        "vmDestinationInfo": VmDestinationInfoInput.describe(
          "The vm destination details of the VM. Set at create; cannot change.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["restore"], "restore", args, true),
    },
  },
};
