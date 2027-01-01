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

// Auto-generated extension model for @swamp/azure/recoveryservices/vault-replication-fabric-replication-protection-container-mapping
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.RecoveryServices/vaults/replicationFabrics/replicationProtectionContainers/replicationProtectionContainerMappings.
 *
 * Protection container mapping object.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{resourceName}/replicationFabrics/{fabricName}/replicationProtectionContainers/{protectionContainerName}/replicationProtectionContainerMappings/{mappingName}",
    "lro": true,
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
      "2018-01-10",
      "2016-08-10",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{resourceName}/replicationFabrics/{fabricName}/replicationProtectionContainers/{protectionContainerName}/replicationProtectionContainerMappings/{mappingName}",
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
      "2018-01-10",
      "2016-08-10",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{resourceName}/replicationFabrics/{fabricName}/replicationProtectionContainers/{protectionContainerName}/replicationProtectionContainerMappings/{mappingName}",
    "lro": true,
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
      "2018-01-10",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{resourceName}/replicationFabrics/{fabricName}/replicationProtectionContainers/{protectionContainerName}/replicationProtectionContainerMappings/{mappingName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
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
      "2018-01-10",
      "2016-08-10",
    ],
  },
  "list:listByReplicationProtectionContainers": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{resourceName}/replicationFabrics/{fabricName}/replicationProtectionContainers/{protectionContainerName}/replicationProtectionContainerMappings",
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
      "2018-01-10",
      "2016-08-10",
    ],
  },
  "protectionContainerMappingsDelete": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{resourceName}/replicationFabrics/{fabricName}/replicationProtectionContainers/{protectionContainerName}/replicationProtectionContainerMappings/{mappingName}/remove",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "propertiesArg",
        "wire": "properties",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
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
      "2018-01-10",
      "2016-08-10",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.RecoveryServices",
    "resourceType":
      "vaults/replicationFabrics/replicationProtectionContainers/replicationProtectionContainerMappings",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{resourceName}/replicationFabrics/{fabricName}/replicationProtectionContainers/{protectionContainerName}/replicationProtectionContainerMappings/{mappingName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "resourceName": "resourceName",
      "fabricName": "fabricName",
      "protectionContainerName": "protectionContainerName",
      "mappingName": "name",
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
      "2018-01-10",
      "2016-08-10",
    ],
    "fieldVersions": [
      [
        "properties.policyId",
        "2018-01-10",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const A2AContainerMappingInputCreate: z.ZodType = z.object({
  "instanceType": z.literal("A2A"),
  "agentAutoUpdateStatus": z.string().nullish(),
  "automationAccountArmId": z.string().nullish(),
  "automationAccountAuthenticationType": z.string().nullish(),
});

const VMwareCbtContainerMappingInputCreate: z.ZodType = z.object({
  "instanceType": z.literal("VMwareCbt"),
  "keyVaultId": z.string().nullish(),
  "keyVaultUri": z.string().nullish(),
  "storageAccountId": z.string().nullish(),
  "storageAccountSasSecretName": z.string().nullish(),
  "serviceBusConnectionStringSecretName": z.string().nullish(),
  "targetLocation": z.string().nullish(),
});

const ReplicationProviderSpecificContainerMappingInputCreate: z.ZodType = z
  .union([
    A2AContainerMappingInputCreate,
    VMwareCbtContainerMappingInputCreate,
    z.object({
      "instanceType": z.string().nullish(),
    }),
  ]);

const CreateProtectionContainerMappingInputPropertiesCreate: z.ZodType = z
  .object({
    "targetProtectionContainerId": z.string().nullish(),
    "policyId": z.string().nullish(),
    "providerSpecificInput":
      ReplicationProviderSpecificContainerMappingInputCreate.nullish(),
  });

const A2AUpdateContainerMappingInputUpdate: z.ZodType = z.object({
  "instanceType": z.literal("A2A"),
  "agentAutoUpdateStatus": z.string().nullish(),
  "automationAccountArmId": z.string().nullish(),
  "automationAccountAuthenticationType": z.string().nullish(),
});

const InMageRcmUpdateContainerMappingInputUpdate: z.ZodType = z.object({
  "instanceType": z.literal("InMageRcm"),
  "enableAgentAutoUpgrade": z.string().nullish(),
});

const ReplicationProviderSpecificUpdateContainerMappingInputUpdate: z.ZodType =
  z.union([
    A2AUpdateContainerMappingInputUpdate,
    InMageRcmUpdateContainerMappingInputUpdate,
    z.object({
      "instanceType": z.string().nullish(),
    }),
  ]);

const UpdateProtectionContainerMappingInputPropertiesUpdate: z.ZodType = z
  .object({
    "providerSpecificInput":
      ReplicationProviderSpecificUpdateContainerMappingInputUpdate.nullish(),
  });

const ReplicationProviderContainerUnmappingInputInput = z.object({
  "instanceType": z.string().describe("The class type.").nullish(),
});

const RemoveProtectionContainerMappingInputPropertiesInput = z.object({
  "providerSpecificInput": ReplicationProviderContainerUnmappingInputInput
    .describe("Provider specific input for unpairing.").nullish(),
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

const ProtectionContainerMappingProviderSpecificDetails = z.looseObject({
  "instanceType": z.string().describe(
    "Gets the class type. Overridden in derived classes.",
  ).nullish(),
});

const InnerHealthError = z.looseObject({
  "errorSource": z.string().describe("Source of error.").nullish(),
  "errorType": z.string().describe("Type of error.").nullish(),
  "errorLevel": z.string().describe("Level of error.").nullish(),
  "errorCategory": z.string().describe("Category of error.").nullish(),
  "errorCode": z.string().describe("Error code.").nullish(),
  "summaryMessage": z.string().describe("Summary message of the entity.")
    .nullish(),
  "errorMessage": z.string().describe("Error message.").nullish(),
  "possibleCauses": z.string().describe("Possible causes of error.").nullish(),
  "recommendedAction": z.string().describe(
    "Recommended action to resolve error.",
  ).nullish(),
  "creationTimeUtc": z.string().describe("Error creation time (UTC).")
    .nullish(),
  "recoveryProviderErrorMessage": z.string().describe("DRA error message.")
    .nullish(),
  "entityId": z.string().describe("ID of the entity.").nullish(),
  "errorId": z.string().describe("The health error unique id.").nullish(),
  "customerResolvability": z.string().describe(
    "Value indicating whether the health error is customer resolvable.",
  ).nullish(),
});

const HealthError = z.looseObject({
  "innerHealthErrors": z.array(InnerHealthError).describe(
    "The inner health errors. HealthError having a list of HealthError as child errors is problematic. InnerHealthError is used because this will prevent an infinite loop of structures when Hydra tries to auto-generate the contract. We are exposing the related health errors as inner health errors and all API consumers can utilize this in the same fashion as Exception -&gt; InnerException.",
  ).nullish(),
  "errorSource": z.string().describe("Source of error.").nullish(),
  "errorType": z.string().describe("Type of error.").nullish(),
  "errorLevel": z.string().describe("Level of error.").nullish(),
  "errorCategory": z.string().describe("Category of error.").nullish(),
  "errorCode": z.string().describe("Error code.").nullish(),
  "summaryMessage": z.string().describe("Summary message of the entity.")
    .nullish(),
  "errorMessage": z.string().describe("Error message.").nullish(),
  "possibleCauses": z.string().describe("Possible causes of error.").nullish(),
  "recommendedAction": z.string().describe(
    "Recommended action to resolve error.",
  ).nullish(),
  "creationTimeUtc": z.string().describe("Error creation time (UTC).")
    .nullish(),
  "recoveryProviderErrorMessage": z.string().describe("DRA error message.")
    .nullish(),
  "entityId": z.string().describe("ID of the entity.").nullish(),
  "errorId": z.string().describe("The health error unique id.").nullish(),
  "customerResolvability": z.string().describe(
    "Value indicating whether the health error is customer resolvable.",
  ).nullish(),
});

const ProtectionContainerMappingProperties = z.looseObject({
  "targetProtectionContainerId": z.string().describe(
    "Paired protection container ARM ID.",
  ).nullish(),
  "targetProtectionContainerFriendlyName": z.string().describe(
    "Friendly name of paired container.",
  ).nullish(),
  "providerSpecificDetails": ProtectionContainerMappingProviderSpecificDetails
    .describe("Provider specific provider details.").nullish(),
  "health": z.string().describe("Health of pairing.").nullish(),
  "healthErrorDetails": z.array(HealthError).describe("Health error.")
    .nullish(),
  "policyId": z.string().describe("Policy ARM Id.").nullish(),
  "state": z.string().describe("Association Status.").nullish(),
  "sourceProtectionContainerFriendlyName": z.string().describe(
    "Friendly name of source protection container.",
  ).nullish(),
  "sourceFabricFriendlyName": z.string().describe(
    "Friendly name of source fabric.",
  ).nullish(),
  "targetFabricFriendlyName": z.string().describe(
    "Friendly name of target fabric.",
  ).nullish(),
  "policyFriendlyName": z.string().describe(
    "Friendly name of replication policy.",
  ).nullish(),
});

const ProtectionContainerMapping = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Protection Container mapping name.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": ProtectionContainerMappingProperties.describe(
    "The custom data.",
  ).nullish(),
  "location": z.string().describe("Resource Location").nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": CreateProtectionContainerMappingInputPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": UpdateProtectionContainerMappingInputPropertiesUpdate.nullish(),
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
  "resourceName": z.string().describe("Path parameter resourceName.")
    .optional(),
  "fabricName": z.string().describe("Path parameter fabricName.").optional(),
  "protectionContainerName": z.string().describe(
    "Path parameter protectionContainerName.",
  ).optional(),
  "name": z.string().describe(
    "Name of the vault-replication-fabric-replication-protection-container-mapping (path parameter mappingName).",
  ).optional(),
  "properties": z.object({
    "targetProtectionContainerId": z.string().describe(
      "The target unique protection container name.",
    ).nullish(),
    "policyId": z.string().describe("Applicable policy.").nullish(),
    "providerSpecificInput": z.looseObject({
      "instanceType": z.union([
        z.string(),
        z.literal("A2A"),
        z.literal("VMwareCbt"),
        z.literal("InMageRcm"),
      ]).describe("The class type.").nullish(),
      "agentAutoUpdateStatus": z.string().describe(
        "A value indicating whether the auto update is enabled. Known values: Disabled, Enabled.",
      ).nullish(),
      "automationAccountArmId": z.string().describe(
        "The automation account arm id.",
      ).nullish(),
      "automationAccountAuthenticationType": z.string().describe(
        "A value indicating the type authentication to use for automation Account. Known values: RunAsAccount, SystemAssignedIdentity.",
      ).nullish(),
      "keyVaultId": z.string().describe("The target key vault ARM Id.")
        .nullish(),
      "keyVaultUri": z.string().describe("The target key vault URL.").nullish(),
      "storageAccountId": z.string().describe("The storage account ARM Id.")
        .nullish(),
      "storageAccountSasSecretName": z.string().describe(
        "The secret name of the storage account.",
      ).nullish(),
      "serviceBusConnectionStringSecretName": z.string().describe(
        "The secret name of the service bus connection string.",
      ).nullish(),
      "targetLocation": z.string().describe("The target location.").nullish(),
      "enableAgentAutoUpgrade": z.string().describe(
        "A value indicating whether agent auto upgrade has to be enabled.",
      ).nullish(),
    }).describe("Provider specific input for pairing.").nullish(),
  }).describe("Configure protection input properties.").nullish(),
});

/** Swamp extension model for Microsoft.RecoveryServices/vaults/replicationFabrics/replicationProtectionContainers/replicationProtectionContainerMappings. Registered at `@swamp/azure/recoveryservices/vault-replication-fabric-replication-protection-container-mapping`. */
export const model = {
  type:
    "@swamp/azure/recoveryservices/vault-replication-fabric-replication-protection-container-mapping",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, resourceName, fabricName, protectionContainerName, name, properties",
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
        "Microsoft.RecoveryServices/vaults/replicationFabrics/replicationProtectionContainers/replicationProtectionContainerMappings as last read from Azure",
      schema: ProtectionContainerMapping,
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
        "A vault-replication-fabric-replication-protection-container-mapping found by list, named from its ARM ID",
      schema: ProtectionContainerMapping,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the vault-replication-fabric-replication-protection-container-mapping, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets the details of a protection container mapping.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the vault-replication-fabric-replication-protection-container-mapping is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "The operation to update protection container mapping.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description:
        "The operation to purge(force delete) a protection container mapping.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List vault-replication-fabric-replication-protection-container-mapping resources; each is stored as an item named from its ARM ID. Operations: listByReplicationProtectionContainers.",
      arguments: z.object({
        listOperation: z.enum(["listByReplicationProtectionContainers"])
          .default("listByReplicationProtectionContainers")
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
    "protectionContainerMappingsDelete": {
      description:
        "The operation to delete or remove a protection container mapping.",
      arguments: z.object({
        "propertiesArg": RemoveProtectionContainerMappingInputPropertiesInput
          .describe("Configure protection input properties.").nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["protectionContainerMappingsDelete"],
          "protectionContainerMappingsDelete",
          args,
          true,
        ),
    },
  },
};
