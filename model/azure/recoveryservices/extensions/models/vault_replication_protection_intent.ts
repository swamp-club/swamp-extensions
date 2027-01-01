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

// Auto-generated extension model for @swamp/azure/recoveryservices/vault-replication-protection-intent
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.RecoveryServices/vaults/replicationProtectionIntents.
 *
 * Replication protection intent.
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
  listResources,
  type ModelContext,
  type OpDescriptor,
  readState,
  type ResourceDescriptor,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{resourceName}/replicationProtectionIntents/{intentObjectName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
      "2026-10-31-preview",
      "2026-08-31-preview",
      "2026-07-01",
      "2026-05-31-preview",
      "2026-05-01",
      "2026-03-31-preview",
      "2026-02-01",
      "2026-01-01",
      "2025-08-01",
      "2025-02-01",
      "2025-01-01",
      "2024-10-01",
      "2024-04-01",
      "2024-02-01",
      "2024-01-01",
      "2023-08-01",
      "2023-06-01",
      "2023-04-01",
      "2023-02-01",
      "2023-01-01",
      "2022-10-01",
      "2022-09-10",
      "2022-08-01",
      "2022-05-01",
      "2022-04-01",
      "2022-03-01",
      "2022-02-01",
      "2022-01-01",
      "2021-12-01",
      "2021-11-01",
      "2021-10-01",
      "2021-08-01",
      "2021-07-01",
      "2021-06-01",
      "2021-04-01",
      "2021-03-01",
      "2021-02-10",
      "2018-07-10",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{resourceName}/replicationProtectionIntents/{intentObjectName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
      "2026-10-31-preview",
      "2026-08-31-preview",
      "2026-07-01",
      "2026-05-31-preview",
      "2026-05-01",
      "2026-03-31-preview",
      "2026-02-01",
      "2026-01-01",
      "2025-08-01",
      "2025-02-01",
      "2025-01-01",
      "2024-10-01",
      "2024-04-01",
      "2024-02-01",
      "2024-01-01",
      "2023-08-01",
      "2023-06-01",
      "2023-04-01",
      "2023-02-01",
      "2023-01-01",
      "2022-10-01",
      "2022-09-10",
      "2022-08-01",
      "2022-05-01",
      "2022-04-01",
      "2022-03-01",
      "2022-02-01",
      "2022-01-01",
      "2021-12-01",
      "2021-11-01",
      "2021-10-01",
      "2021-08-01",
      "2021-07-01",
      "2021-06-01",
      "2021-04-01",
      "2021-03-01",
      "2021-02-10",
      "2018-07-10",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{resourceName}/replicationProtectionIntents",
    "lro": false,
    "query": [
      {
        "arg": "skipToken",
        "wire": "skipToken",
      },
      {
        "arg": "takeToken",
        "wire": "takeToken",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
      "2026-10-31-preview",
      "2026-08-31-preview",
      "2026-07-01",
      "2026-05-31-preview",
      "2026-05-01",
      "2026-03-31-preview",
      "2026-02-01",
      "2026-01-01",
      "2025-08-01",
      "2025-02-01",
      "2025-01-01",
      "2024-10-01",
      "2024-04-01",
      "2024-02-01",
      "2024-01-01",
      "2023-08-01",
      "2023-06-01",
      "2023-04-01",
      "2023-02-01",
      "2023-01-01",
      "2022-10-01",
      "2022-09-10",
      "2022-08-01",
      "2022-05-01",
      "2022-04-01",
      "2022-03-01",
      "2022-02-01",
      "2022-01-01",
      "2021-12-01",
      "2021-11-01",
      "2021-10-01",
      "2021-08-01",
      "2021-07-01",
      "2021-06-01",
      "2021-04-01",
      "2021-03-01",
      "2021-02-10",
      "2018-07-10",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.RecoveryServices",
    "resourceType": "vaults/replicationProtectionIntents",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{resourceName}/replicationProtectionIntents/{intentObjectName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "resourceName": "resourceName",
      "intentObjectName": "name",
    },
    "knownApiVersions": [
      "2026-11-01",
      "2026-10-31-preview",
      "2026-08-31-preview",
      "2026-07-01",
      "2026-05-31-preview",
      "2026-05-01",
      "2026-03-31-preview",
      "2026-02-01",
      "2026-01-01",
      "2025-08-01",
      "2025-02-01",
      "2025-01-01",
      "2024-10-01",
      "2024-04-01",
      "2024-02-01",
      "2024-01-01",
      "2023-08-01",
      "2023-06-01",
      "2023-04-01",
      "2023-02-01",
      "2023-01-01",
      "2022-10-01",
      "2022-09-10",
      "2022-08-01",
      "2022-05-01",
      "2022-04-01",
      "2022-03-01",
      "2022-02-01",
      "2022-01-01",
      "2021-12-01",
      "2021-11-01",
      "2021-10-01",
      "2021-08-01",
      "2021-07-01",
      "2021-06-01",
      "2021-04-01",
      "2021-03-01",
      "2021-02-10",
      "2018-07-10",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const CreateProtectionIntentProviderSpecificDetailsInput = z.looseObject({
  "instanceType": z.string().describe("The class type."),
});

const CreateProtectionIntentPropertiesInput = z.object({
  "providerSpecificDetails": CreateProtectionIntentProviderSpecificDetailsInput
    .describe(
      "The ReplicationProviderInput. For A2A provider, it will be A2ACreateProtectionIntentInput object.",
    ).nullish(),
});

const ExistingProtectionProfileCreate: z.ZodType = z.object({
  "resourceType": z.literal("Existing"),
  "protectionProfileId": z.string().nullish(),
});

const NewProtectionProfileCreate: z.ZodType = z.object({
  "resourceType": z.literal("New"),
  "policyName": z.string().nullish(),
  "recoveryPointHistory": z.number().int().nullish(),
  "crashConsistentFrequencyInMinutes": z.number().int().nullish(),
  "appConsistentFrequencyInMinutes": z.number().int().nullish(),
  "multiVmSyncStatus": z.string().nullish(),
});

const ProtectionProfileCustomDetailsCreate: z.ZodType = z.union([
  ExistingProtectionProfileCreate,
  NewProtectionProfileCreate,
  z.object({
    "resourceType": z.string().nullish(),
  }),
]);

const ExistingStorageAccountCreate: z.ZodType = z.object({
  "resourceType": z.literal("Existing"),
  "azureStorageAccountId": z.string().nullish(),
});

const StorageAccountCustomDetailsCreate: z.ZodType = z.union([
  ExistingStorageAccountCreate,
  z.object({
    "resourceType": z.string().nullish(),
  }),
]);

const ExistingRecoveryAvailabilitySetCreate: z.ZodType = z.object({
  "resourceType": z.literal("Existing"),
  "recoveryAvailabilitySetId": z.string().nullish(),
});

const RecoveryAvailabilitySetCustomDetailsCreate: z.ZodType = z.union([
  ExistingRecoveryAvailabilitySetCreate,
  z.object({
    "resourceType": z.string().nullish(),
  }),
]);

const ExistingRecoveryVirtualNetworkCreate: z.ZodType = z.object({
  "resourceType": z.literal("Existing"),
  "recoveryVirtualNetworkId": z.string().nullish(),
  "recoverySubnetName": z.string().nullish(),
});

const NewRecoveryVirtualNetworkCreate: z.ZodType = z.object({
  "resourceType": z.literal("New"),
  "recoveryVirtualNetworkResourceGroupName": z.string().nullish(),
  "recoveryVirtualNetworkName": z.string().nullish(),
});

const RecoveryVirtualNetworkCustomDetailsCreate: z.ZodType = z.union([
  ExistingRecoveryVirtualNetworkCreate,
  NewRecoveryVirtualNetworkCreate,
  z.object({
    "resourceType": z.string().nullish(),
  }),
]);

const ExistingRecoveryProximityPlacementGroupCreate: z.ZodType = z.object({
  "resourceType": z.literal("Existing"),
  "recoveryProximityPlacementGroupId": z.string().nullish(),
});

const RecoveryProximityPlacementGroupCustomDetailsCreate: z.ZodType = z.union([
  ExistingRecoveryProximityPlacementGroupCreate,
  z.object({
    "resourceType": z.string().nullish(),
  }),
]);

const A2AProtectionIntentDiskInputDetailsCreate: z.ZodType = z.object({
  "diskUri": z.string().nullish(),
  "recoveryAzureStorageAccountCustomInput": StorageAccountCustomDetailsCreate
    .nullish(),
  "primaryStagingStorageAccountCustomInput": StorageAccountCustomDetailsCreate
    .nullish(),
});

const ExistingRecoveryRecoveryResourceGroupCreate: z.ZodType = z.object({
  "resourceType": z.literal("Existing"),
  "recoveryResourceGroupId": z.string().nullish(),
});

const RecoveryResourceGroupCustomDetailsCreate: z.ZodType = z.union([
  ExistingRecoveryRecoveryResourceGroupCreate,
  z.object({
    "resourceType": z.string().nullish(),
  }),
]);

const DiskEncryptionKeyInfoCreate: z.ZodType = z.object({
  "secretIdentifier": z.string().nullish(),
  "keyVaultResourceArmId": z.string().nullish(),
});

const KeyEncryptionKeyInfoCreate: z.ZodType = z.object({
  "keyIdentifier": z.string().nullish(),
  "keyVaultResourceArmId": z.string().nullish(),
});

const DiskEncryptionInfoCreate: z.ZodType = z.object({
  "diskEncryptionKeyInfo": DiskEncryptionKeyInfoCreate.nullish(),
  "keyEncryptionKeyInfo": KeyEncryptionKeyInfoCreate.nullish(),
});

const A2AProtectionIntentManagedDiskInputDetailsCreate: z.ZodType = z.object({
  "diskId": z.string().nullish(),
  "primaryStagingStorageAccountCustomInput": StorageAccountCustomDetailsCreate
    .nullish(),
  "recoveryResourceGroupCustomInput": RecoveryResourceGroupCustomDetailsCreate
    .nullish(),
  "recoveryReplicaDiskAccountType": z.string().nullish(),
  "recoveryTargetDiskAccountType": z.string().nullish(),
  "recoveryDiskEncryptionSetId": z.string().nullish(),
  "diskEncryptionInfo": DiskEncryptionInfoCreate.nullish(),
});

const A2ACreateProtectionIntentInputCreate: z.ZodType = z.object({
  "instanceType": z.literal("A2A"),
  "fabricObjectId": z.string().nullish(),
  "primaryLocation": z.string().nullish(),
  "recoveryLocation": z.string().nullish(),
  "recoverySubscriptionId": z.string().nullish(),
  "recoveryAvailabilityType": z.string().nullish(),
  "protectionProfileCustomInput": ProtectionProfileCustomDetailsCreate
    .nullish(),
  "recoveryResourceGroupId": z.string().nullish(),
  "primaryStagingStorageAccountCustomInput": StorageAccountCustomDetailsCreate
    .nullish(),
  "recoveryAvailabilitySetCustomInput":
    RecoveryAvailabilitySetCustomDetailsCreate.nullish(),
  "recoveryVirtualNetworkCustomInput": RecoveryVirtualNetworkCustomDetailsCreate
    .nullish(),
  "recoveryProximityPlacementGroupCustomInput":
    RecoveryProximityPlacementGroupCustomDetailsCreate.nullish(),
  "autoProtectionOfDataDisk": z.string().nullish(),
  "vmDisks": z.array(A2AProtectionIntentDiskInputDetailsCreate).nullish(),
  "vmManagedDisks": z.array(A2AProtectionIntentManagedDiskInputDetailsCreate)
    .nullish(),
  "multiVmGroupName": z.string().nullish(),
  "multiVmGroupId": z.string().nullish(),
  "recoveryBootDiagStorageAccount": StorageAccountCustomDetailsCreate.nullish(),
  "diskEncryptionInfo": DiskEncryptionInfoCreate.nullish(),
  "recoveryAvailabilityZone": z.string().nullish(),
  "agentAutoUpdateStatus": z.string().nullish(),
  "automationAccountAuthenticationType": z.string().nullish(),
  "automationAccountArmId": z.string().nullish(),
});

const CreateProtectionIntentProviderSpecificDetailsCreate: z.ZodType = z.union([
  A2ACreateProtectionIntentInputCreate,
  z.object({
    "instanceType": z.string().nullish(),
  }),
]);

const CreateProtectionIntentPropertiesCreate: z.ZodType = z.object({
  "providerSpecificDetails": CreateProtectionIntentProviderSpecificDetailsCreate
    .nullish(),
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

const ReplicationProtectionIntentProviderSpecificSettings = z.looseObject({
  "instanceType": z.string().describe("Gets the Instance type.").nullish(),
});

const ReplicationProtectionIntentProperties = z.looseObject({
  "friendlyName": z.string().describe("The name.").nullish(),
  "jobId": z.string().describe("The job Id.").nullish(),
  "jobState": z.string().describe("The job state.").nullish(),
  "isActive": z.boolean().describe(
    "A value indicating whether the intent object is active.",
  ).nullish(),
  "creationTimeUTC": z.string().describe("The creation time in UTC.").nullish(),
  "providerSpecificDetails": ReplicationProtectionIntentProviderSpecificSettings
    .describe("The Replication provider custom settings.").nullish(),
});

const ReplicationProtectionIntent = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Replication protection intent name.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": ReplicationProtectionIntentProperties.describe(
    "The custom data.",
  ).nullish(),
  "location": z.string().describe("Resource Location").nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": CreateProtectionIntentPropertiesCreate.nullish(),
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
  "resourceName": z.string().describe("Path parameter resourceName.")
    .optional(),
  "name": z.string().describe(
    "Name of the vault-replication-protection-intent (path parameter intentObjectName).",
  ).optional(),
  "properties": CreateProtectionIntentPropertiesInput.describe(
    "Create protection intent input properties.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.RecoveryServices/vaults/replicationProtectionIntents. Registered at `@swamp/azure/recoveryservices/vault-replication-protection-intent`. */
export const model = {
  type: "@swamp/azure/recoveryservices/vault-replication-protection-intent",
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
        "Microsoft.RecoveryServices/vaults/replicationProtectionIntents as last read from Azure",
      schema: ReplicationProtectionIntent,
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
        "A vault-replication-protection-intent found by list, named from its ARM ID",
      schema: ReplicationProtectionIntent,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the vault-replication-protection-intent, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets the details of an ASR replication protection intent.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the vault-replication-protection-intent is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List vault-replication-protection-intent resources; each is stored as an item named from its ARM ID. Operations: list.",
      arguments: z.object({
        listOperation: z.enum(["list"]).default("list")
          .describe("Which list operation to call"),
        "skipToken": z.string().describe("The pagination token.").optional(),
        "takeToken": z.string().describe("The page size.").optional(),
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
