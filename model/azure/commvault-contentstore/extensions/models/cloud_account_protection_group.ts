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

// Auto-generated extension model for @swamp/azure/commvault-contentstore/cloud-account-protection-group
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Commvault.ContentStore/cloudAccounts/protectionGroups.
 *
 * Get a ProtectionGroup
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
  readState,
  type ResourceDescriptor,
  runAction,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Commvault.ContentStore/cloudAccounts/{cloudAccountName}/protectionGroups/{protectionGroupName}",
    "lro": true,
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
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Commvault.ContentStore/cloudAccounts/{cloudAccountName}/protectionGroups/{protectionGroupName}",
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
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Commvault.ContentStore/cloudAccounts/{cloudAccountName}/protectionGroups/{protectionGroupName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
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
  "list:listByCloudAccount": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Commvault.ContentStore/cloudAccounts/{cloudAccountName}/protectionGroups",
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
  "backup": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Commvault.ContentStore/cloudAccounts/{cloudAccountName}/protectionGroups/{protectionGroupName}/backup",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "vmList",
        "wire": "vmList",
      },
      {
        "arg": "backupOptions",
        "wire": "backupOptions",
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
    ],
  },
  "restore": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Commvault.ContentStore/cloudAccounts/{cloudAccountName}/protectionGroups/{protectionGroupName}/restore",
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
    ],
  },
  "resumeBackup": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Commvault.ContentStore/cloudAccounts/{cloudAccountName}/protectionGroups/{protectionGroupName}/resumeBackup",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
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
    ],
  },
  "stopBackup": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Commvault.ContentStore/cloudAccounts/{cloudAccountName}/protectionGroups/{protectionGroupName}/stopBackup",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "reason",
        "wire": "reason",
      },
      {
        "arg": "comment",
        "wire": "comment",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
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
    "resourceType": "cloudAccounts/protectionGroups",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Commvault.ContentStore/cloudAccounts/{cloudAccountName}/protectionGroups/{protectionGroupName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "cloudAccountName": "cloudAccountName",
      "protectionGroupName": "name",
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
    "fieldVersions": [
      [
        "properties",
        "2026-09-30",
        null,
      ],
      [
        "properties.dataSourceType",
        "2026-09-30",
        null,
      ],
      [
        "properties.plan",
        "2026-09-30",
        null,
      ],
      [
        "properties.resources",
        "2026-09-30",
        null,
      ],
      [
        "properties.resources.manual",
        "2026-09-30",
        null,
      ],
      [
        "properties.resources.matchRules",
        "2026-09-30",
        null,
      ],
      [
        "properties.resources.matchRules.rules",
        "2026-09-30",
        null,
      ],
      [
        "properties.resources.matchRules.rules[].property",
        "2026-09-30",
        null,
      ],
      [
        "properties.resources.matchRules.rules[].operator",
        "2026-09-30",
        null,
      ],
      [
        "properties.resources.matchRules.rules[].value",
        "2026-09-30",
        null,
      ],
      [
        "properties.resources.matchRules.matchType",
        "2026-09-30",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const RuleInput = z.object({
  "property": z.string().describe(
    "property of the rule Known values: resourceGroup, name, tagName, tagValue, region, status.",
  ),
  "operator": z.string().describe(
    "property of the rule Known values: contains, doesNotContains, doesNotEqual, startsWith, endsWith, equals.",
  ),
  "value": z.string().describe("property of the rule"),
});

const ProtectionGroupResourcesInput = z.object({
  "manual": z.array(z.string()).describe(
    "The items to be protected under Protection Group",
  ).nullish(),
  "matchRules": z.object({
    "rules": z.array(RuleInput).describe("rules to match"),
    "matchType": z.string().describe(
      "match Type all or any Known values: all, any.",
    ),
  }).describe("Rules to match resources").nullish(),
});

const ProtectionGroupPropertiesInput = z.object({
  "dataSourceType": z.enum(["AzureVM"]).describe(
    "The datasource type of Commvault Protection Group Set at create; cannot change.",
  ),
  "plan": z.string().describe(
    "The Commvault Plan to be associated with the Protection Group",
  ),
  "resources": ProtectionGroupResourcesInput.describe(
    "The resources to be protected under Protection Group",
  ),
});

const RuleCreate: z.ZodType = z.object({
  "property": z.string().nullish(),
  "operator": z.string().nullish(),
  "value": z.string().nullish(),
});

const ProtectionGroupResourcesCreate: z.ZodType = z.object({
  "manual": z.array(z.string()).nullish(),
  "matchRules": z.object({
    "rules": z.array(RuleCreate).nullish(),
    "matchType": z.string().nullish(),
  }).nullish(),
});

const ProtectionGroupPropertiesCreate: z.ZodType = z.object({
  "dataSourceType": z.string().nullish(),
  "plan": z.string().nullish(),
  "resources": ProtectionGroupResourcesCreate.nullish(),
});

const VmListItemInput = z.object({
  "vmGuid": z.string().describe(
    "The GUID of the VM to backup Set at create; cannot change.",
  ),
});

const BackupOptionsInput = z.object({
  "backupLevel": z.string().describe(
    "Indicates whether to stop backup or not for the VM Known values: FULL, INCREMENTAL, DIFFERENTIAL, SYNTHETIC_FULL. Set at create; cannot change.",
  ).nullish(),
  "jobDescription": z.string().describe(
    "The name of the backup job to be shown in Commvault Set at create; cannot change.",
  ),
  "backupCopyImmediately": z.boolean().describe(
    "Indicates whether to run backup immediately or not for the VM Set at create; cannot change.",
  ),
  "runSnapShotBackup": z.boolean().describe(
    "Indicates whether to run snapshot backup or not for the VM, if false, it will run regular backup Set at create; cannot change.",
  ),
  "notifyUserOnJobCompletion": z.boolean().describe(
    "Indicates whether to notify the user on job completion Set at create; cannot change.",
  ),
});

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

const Rule = z.looseObject({
  "property": z.string().describe("property of the rule").nullish(),
  "operator": z.string().describe("property of the rule").nullish(),
  "value": z.string().describe("property of the rule").nullish(),
});

const ProtectionGroupResources = z.looseObject({
  "manual": z.array(z.string()).describe(
    "The items to be protected under Protection Group",
  ).nullish(),
  "matchRules": z.looseObject({
    "rules": z.array(Rule).describe("rules to match").nullish(),
    "matchType": z.string().describe("match Type all or any").nullish(),
  }).describe("Rules to match resources").nullish(),
});

const ProtectionGroupProperties = z.looseObject({
  "dataSourceType": z.string().describe(
    "The datasource type of Commvault Protection Group",
  ).nullish(),
  "plan": z.string().describe(
    "The Commvault Plan to be associated with the Protection Group",
  ).nullish(),
  "resources": ProtectionGroupResources.describe(
    "The resources to be protected under Protection Group",
  ).nullish(),
  "protectionStatus": z.string().describe("The protection group schedule")
    .nullish(),
  "numberOfProtectedItems": z.number().int().describe(
    "The number of ProtectedItems under the Protection Group",
  ).nullish(),
  "lastBackUpTime": z.number().int().describe(
    "The Commvault Protection Group backup time",
  ).nullish(),
  "backupActivityStatus": z.string().describe(
    "The backup activity status indicating if backup is enabled or not on the protection group",
  ).nullish(),
  "provisioningState": z.string().describe(
    "Provisioning state of the resource.",
  ).nullish(),
});

const ProtectionGroup = z.looseObject({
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
  "properties": ProtectionGroupProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": ProtectionGroupPropertiesCreate.nullish(),
});

const REQUIRED: string[] = [];

/** The PUT body: the Create-visible fields of the global arguments. */
const CREATE_BODY: BodySpec = { schema: CreateBodySchema };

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
  "name": z.string().describe(
    "Name of the cloud-account-protection-group (path parameter protectionGroupName).",
  ).optional(),
  "properties": ProtectionGroupPropertiesInput.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

/** Swamp extension model for Commvault.ContentStore/cloudAccounts/protectionGroups. Registered at `@swamp/azure/commvault-contentstore/cloud-account-protection-group`. */
export const model = {
  type: "@swamp/azure/commvault-contentstore/cloud-account-protection-group",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description: "No schema changes",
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
        "Commvault.ContentStore/cloudAccounts/protectionGroups as last read from Azure",
      schema: ProtectionGroup,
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
        "A cloud-account-protection-group found by list, named from its ARM ID",
      schema: ProtectionGroup,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the cloud-account-protection-group, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a ProtectionGroup",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the cloud-account-protection-group is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Delete a ProtectionGroup",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List cloud-account-protection-group resources; each is stored as an item named from its ARM ID. Operations: listByCloudAccount.",
      arguments: z.object({
        listOperation: z.enum(["listByCloudAccount"]).default(
          "listByCloudAccount",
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
    "backup": {
      description:
        "Ad-hoc backup of protected items resource in given protection group.",
      arguments: z.object({
        "vmList": z.array(VmListItemInput).describe(
          "The vm list details. Set at create; cannot change.",
        ).nullish(),
        "backupOptions": BackupOptionsInput.describe(
          "The backup options for the VM backup Set at create; cannot change.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["backup"], "backup", args, true),
    },
    "restore": {
      description:
        "Restore resource for a protected items in given protection group.",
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
    "resumeBackup": {
      description: "Resume Backup for a Protection Group.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["resumeBackup"],
          "resumeBackup",
          args,
          true,
        ),
    },
    "stopBackup": {
      description: "Stop Backup for a Protection Group",
      arguments: z.object({
        "reason": z.string().describe(
          "The reason for stopping the backup Set at create; cannot change.",
        ).nullish(),
        "comment": z.string().describe(
          "Any further comments Set at create; cannot change.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["stopBackup"],
          "stopBackup",
          args,
          true,
        ),
    },
  },
};
