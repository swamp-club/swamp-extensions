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

// Auto-generated extension model for @swamp/azure/horizondb/cluster
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.HorizonDb/clusters.
 *
 * Represents the HorizonDB cluster.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HorizonDb/clusters/{clusterName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01-preview",
      "2026-05-01-preview",
      "2026-01-20-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HorizonDb/clusters/{clusterName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01-preview",
      "2026-05-01-preview",
      "2026-01-20-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HorizonDb/clusters/{clusterName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01-preview",
      "2026-05-01-preview",
      "2026-01-20-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HorizonDb/clusters/{clusterName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-10-01-preview",
      "2026-05-01-preview",
      "2026-01-20-preview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HorizonDb/clusters",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01-preview",
      "2026-05-01-preview",
      "2026-01-20-preview",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.HorizonDb/clusters",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01-preview",
      "2026-05-01-preview",
      "2026-01-20-preview",
    ],
  },
  "failover": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HorizonDb/clusters/{clusterName}/failover",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.HorizonDb",
    "resourceType": "clusters",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HorizonDb/clusters/{clusterName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "clusterName": "name",
    },
    "knownApiVersions": [
      "2026-10-01-preview",
      "2026-05-01-preview",
      "2026-01-20-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2026-10-01-preview",
        null,
      ],
      [
        "properties.postgreSqlVersion",
        "2026-10-01-preview",
        null,
      ],
      [
        "properties.creationMode",
        "2026-10-01-preview",
        null,
      ],
      [
        "properties.pointInTimeUtc",
        "2026-10-01-preview",
        null,
      ],
      [
        "properties.creationSourceClusterResourceId",
        "2026-10-01-preview",
        null,
      ],
      [
        "properties.creationSourceClusterLocation",
        "2026-10-01-preview",
        null,
      ],
      [
        "properties.network.publicAccess",
        "2026-10-01-preview",
        null,
      ],
      [
        "properties.backup",
        "2026-10-01-preview",
        null,
      ],
      [
        "properties.backup.geoRedundancy",
        "2026-10-01-preview",
        null,
      ],
      [
        "properties.backup.retentionDays",
        "2026-10-01-preview",
        null,
      ],
      [
        "properties.dataEncryption",
        "2026-10-01-preview",
        null,
      ],
      [
        "properties.dataEncryption.type",
        "2026-10-01-preview",
        null,
      ],
      [
        "properties.dataEncryption.primaryKeyUri",
        "2026-10-01-preview",
        null,
      ],
      [
        "properties.dataEncryption.primaryUserAssignedIdentityId",
        "2026-10-01-preview",
        null,
      ],
      [
        "properties.aiModelManagement",
        "2026-10-01-preview",
        null,
      ],
      [
        "identity",
        "2026-05-01-preview",
        null,
      ],
      [
        "identity.type",
        "2026-05-01-preview",
        null,
      ],
      [
        "identity.userAssignedIdentities",
        "2026-05-01-preview",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const NetworkInput = z.object({
  "publicAccess": z.string().describe(
    "Specifies whether public access is enabled for the cluster. The service defaults to Disabled when this property is omitted. Known values: Enabled, Disabled.",
  ).nullish(),
});

const BackupPropertiesInput = z.object({
  "geoRedundancy": z.string().describe(
    "The geo-redundancy state. When creationMode is PointInTimeRestore, the service ignores the requested value during cluster creation and configures the new cluster with the same geo-redundancy setting as the source cluster, for both same-location and cross-location restores. The response reports the inherited setting. Geo-redundant backup is not supported when dataEncryption.type is AzureKeyVault. Known values: Enabled, Disabled. Set at create; cannot change.",
  ),
  "retentionDays": z.number().int().describe(
    "The number of days that automatic backups are retained. The service defaults to 7 days when this property is omitted.",
  ).nullish(),
});

const HorizonDbClusterDataEncryptionInput = z.object({
  "type": z.string().describe(
    "The type of data encryption used by the cluster. When the data encryption configuration is supplied during initial cluster creation, this property is required. For PUT updates of an existing cluster, this property may be omitted; if provided, it must match the existing encryption type. This value is selected at cluster creation and cannot later be changed from SystemManaged to AzureKeyVault or from AzureKeyVault to SystemManaged. Known values: SystemManaged, AzureKeyVault.",
  ).nullish(),
  "primaryKeyUri": z.string().describe(
    "The versionless Azure Key Vault key URI used to encrypt the cluster's primary storage. Key version paths are not supported. During initial cluster creation, this property can be provided together with primaryUserAssignedIdentityId. For updates to an existing cluster through PUT or PATCH, this property and primaryUserAssignedIdentityId cannot both change in the same request; the first update must complete before submitting a separate update for the other property.",
  ).nullish(),
  "primaryUserAssignedIdentityId": z.string().describe(
    "The Azure resource ID of the user-assigned managed identity used to access the primary encryption key. The identity must also be assigned to the Cluster through its top-level identity property. During initial cluster creation, this property can be provided together with primaryKeyUri. For updates to an existing cluster through PUT or PATCH, this property and primaryKeyUri cannot both change in the same request; the first update must complete before submitting a separate update for the other property.",
  ).nullish(),
});

const ClusterPropertiesInput = z.object({
  "postgreSqlVersion": z.string().describe(
    "The PostgreSQL major version used by the HorizonDB cluster. API version 2026-10-01-preview supports versions 17 and 18. For ordinary cluster creation, the version is supplied in the request and is immutable after creation. For point-in-time restore, the service obtains the version from the source backup metadata and the request must omit this property. This API version does not support in-place PostgreSQL major-version upgrades. Known values: 17, 18. Set at create; cannot change.",
  ).nullish(),
  "creationMode": z.string().describe(
    "The mode used to create the cluster. When this property is omitted while creating a new cluster, the service records Create. PointInTimeRestore creates a new cluster from an available backup; pointInTimeUtc and creationSourceClusterResourceId are then required, postgreSqlVersion must be omitted because it is obtained from the backup metadata, and creationSourceClusterLocation is required when the source and target cluster locations differ. During PointInTimeRestore creation, the service ignores the requested backup.geoRedundancy value and configures the new cluster with the same geo-redundancy setting as the source cluster. This property is immutable and is returned as creation provenance. On replacement, omission preserves the recorded value, resubmitting the same value is accepted, and changing it is rejected. Known values: Create, PointInTimeRestore. Set at create; cannot change.",
  ).nullish(),
  "pointInTimeUtc": z.string().describe(
    "The requested point in time, in UTC. This property is required in every PointInTimeRestore request. For a same-location restore, the service restores the latest backup available at or before this value. For a cross-location restore, the service requires but ignores this value and restores the latest available backup; cross-location responses omit this property. This property must be absent for other creation modes or when creationMode is omitted and can only be specified during resource creation. Set at create; cannot change.",
  ).nullish(),
  "creationSourceClusterResourceId": z.string().describe(
    "The Azure resource ID of the source HorizonDB cluster used by the selected creation mode. This property is required for PointInTimeRestore and other source-based creation modes, and must be absent when creationMode is Create or omitted. A source cluster does not need to have a pool to be restored, provided an available backup exists. This immutable creation-provenance value does not change after creation. Set at create; cannot change.",
  ).nullish(),
  "creationSourceClusterLocation": z.string().describe(
    "The Azure location of the source HorizonDB cluster used for point-in-time restore. This property is optional when the source and target cluster locations are the same. It is required when the source cluster location differs from the target cluster location and must identify the source cluster's location. This property must be absent for creation modes other than PointInTimeRestore or when creationMode is omitted. This immutable creation-provenance value does not change after creation. Set at create; cannot change.",
  ).nullish(),
  "network": NetworkInput.describe(
    "The network configuration for the cluster. When this object is omitted, the service defaults it to publicAccess Disabled.",
  ).nullish(),
  "backup": BackupPropertiesInput.describe(
    "The backup configuration for the cluster.",
  ).nullish(),
  "dataEncryption": HorizonDbClusterDataEncryptionInput.describe(
    "The data encryption configuration for the cluster. When omitted during initial cluster creation, the service uses SystemManaged encryption. When supplied during initial cluster creation, type is required. For PUT updates of an existing cluster, type may be omitted; if provided, it must match the existing encryption type. The encryption type is selected at cluster creation; switching between SystemManaged and AzureKeyVault after creation is not supported.",
  ).nullish(),
  "aiModelManagement": z.string().describe(
    "Specifies whether AI Model Management is enabled for the cluster. Known values: Enabled, Disabled.",
  ).nullish(),
});

const UserAssignedIdentityInput = z.object({});

const HorizonDbClusterManagedServiceIdentityInput = z.object({
  "type": z.string().describe(
    "The managed identity type assigned to the cluster. Setting this property to None clears all managed identity assignments. Known values: None, UserAssigned.",
  ),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityInput.nullable().nullable(),
  ).describe(
    "The user-assigned managed identities associated with the cluster. When supplied on PUT, this dictionary replaces the complete set of assignments. When supplied on PATCH, entries are merged with the existing set and a null value removes the corresponding identity. Each dictionary key must be the full Azure resource ID of a Microsoft.ManagedIdentity/userAssignedIdentities resource. Non-null request values can be empty objects; response values contain the service-populated clientId and principalId. Assigning an identity does not grant it access to destination resources; required role assignments must be configured separately.",
  ).nullish(),
});

const NetworkCreate: z.ZodType = z.object({
  "publicAccess": z.string().nullish(),
});

const BackupPropertiesCreate: z.ZodType = z.object({
  "geoRedundancy": z.string().nullish(),
  "retentionDays": z.number().int().nullish(),
});

const HorizonDbClusterDataEncryptionCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "primaryKeyUri": z.string().nullish(),
  "primaryUserAssignedIdentityId": z.string().nullish(),
});

const ClusterPropertiesCreate: z.ZodType = z.object({
  "postgreSqlVersion": z.string().nullish(),
  "creationMode": z.string().nullish(),
  "pointInTimeUtc": z.string().nullish(),
  "creationSourceClusterResourceId": z.string().nullish(),
  "creationSourceClusterLocation": z.string().nullish(),
  "network": NetworkCreate.nullish(),
  "backup": BackupPropertiesCreate.nullish(),
  "dataEncryption": HorizonDbClusterDataEncryptionCreate.nullish(),
  "aiModelManagement": z.string().nullish(),
});

const UserAssignedIdentityCreate: z.ZodType = z.object({});

const HorizonDbClusterManagedServiceIdentityCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityCreate.nullable().nullable(),
  ).nullish(),
});

const UserAssignedIdentityUpdate: z.ZodType = z.object({});

const HorizonDbClusterManagedServiceIdentityUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityUpdate.nullable().nullable(),
  ).nullish(),
});

const NetworkForPatchUpdateUpdate: z.ZodType = z.object({
  "publicAccess": z.string().nullish(),
});

const BackupPropertiesForPatchUpdateUpdate: z.ZodType = z.object({
  "retentionDays": z.number().int().nullish(),
});

const HorizonDbClusterDataEncryptionForPatchUpdateUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "primaryKeyUri": z.string().nullish(),
  "primaryUserAssignedIdentityId": z.string().nullish(),
});

const ClusterPropertiesForPatchUpdateUpdate: z.ZodType = z.object({
  "network": NetworkForPatchUpdateUpdate.nullish(),
  "backup": BackupPropertiesForPatchUpdateUpdate.nullish(),
  "dataEncryption": HorizonDbClusterDataEncryptionForPatchUpdateUpdate
    .nullish(),
  "aiModelManagement": z.string().nullish(),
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

const Network = z.looseObject({
  "publicAccess": z.string().describe(
    "Specifies whether public access is enabled for the cluster. The service defaults to Disabled when this property is omitted.",
  ).nullish(),
});

const BackupProperties = z.looseObject({
  "geoRedundancy": z.string().describe(
    "The geo-redundancy state. When creationMode is PointInTimeRestore, the service ignores the requested value during cluster creation and configures the new cluster with the same geo-redundancy setting as the source cluster, for both same-location and cross-location restores. The response reports the inherited setting. Geo-redundant backup is not supported when dataEncryption.type is AzureKeyVault.",
  ).nullish(),
  "retentionDays": z.number().int().describe(
    "The number of days that automatic backups are retained. The service defaults to 7 days when this property is omitted.",
  ).nullish(),
  "earliestRestorePointUtc": z.string().describe(
    "The earliest point in time, in UTC, to which the cluster can currently be restored.",
  ).nullish(),
});

const HorizonDbClusterDataEncryption = z.looseObject({
  "type": z.string().describe(
    "The type of data encryption used by the cluster. When the data encryption configuration is supplied during initial cluster creation, this property is required. For PUT updates of an existing cluster, this property may be omitted; if provided, it must match the existing encryption type. This value is selected at cluster creation and cannot later be changed from SystemManaged to AzureKeyVault or from AzureKeyVault to SystemManaged.",
  ).nullish(),
  "primaryKeyUri": z.string().describe(
    "The versionless Azure Key Vault key URI used to encrypt the cluster's primary storage. Key version paths are not supported. During initial cluster creation, this property can be provided together with primaryUserAssignedIdentityId. For updates to an existing cluster through PUT or PATCH, this property and primaryUserAssignedIdentityId cannot both change in the same request; the first update must complete before submitting a separate update for the other property.",
  ).nullish(),
  "primaryUserAssignedIdentityId": z.string().describe(
    "The Azure resource ID of the user-assigned managed identity used to access the primary encryption key. The identity must also be assigned to the Cluster through its top-level identity property. During initial cluster creation, this property can be provided together with primaryKeyUri. For updates to an existing cluster through PUT or PATCH, this property and primaryKeyUri cannot both change in the same request; the first update must complete before submitting a separate update for the other property.",
  ).nullish(),
  "primaryEncryptionKeyStatus": z.string().describe(
    "The validation status of the primary encryption key. This property is returned for AzureKeyVault encryption and is absent for SystemManaged encryption.",
  ).nullish(),
  "primaryEncryptionKeyCurrentVersion": z.string().describe(
    "The current version of the primary encryption key used by the cluster. This property is returned for AzureKeyVault encryption and is absent for SystemManaged encryption.",
  ).nullish(),
});

const ReadWritePoolProperties = z.looseObject({
  "designatedPoolResourceId": z.string().describe(
    "The Azure resource ID of the pool designated to host the cluster's read-write node. The pool is a child resource of this cluster. When a pool is created while the cluster currently has no pools, the service automatically sets this property to the new pool's resource ID, including when all pools that existed earlier in the cluster's lifetime were deleted. This property is absent when no pool is designated, such as after clearReadWritePool succeeds.",
  ).nullish(),
});

const ClusterProperties = z.looseObject({
  "postgreSqlVersion": z.string().describe(
    "The PostgreSQL major version used by the HorizonDB cluster. API version 2026-10-01-preview supports versions 17 and 18. For ordinary cluster creation, the version is supplied in the request and is immutable after creation. For point-in-time restore, the service obtains the version from the source backup metadata and the request must omit this property. This API version does not support in-place PostgreSQL major-version upgrades.",
  ).nullish(),
  "creationMode": z.string().describe(
    "The mode used to create the cluster. When this property is omitted while creating a new cluster, the service records Create. PointInTimeRestore creates a new cluster from an available backup; pointInTimeUtc and creationSourceClusterResourceId are then required, postgreSqlVersion must be omitted because it is obtained from the backup metadata, and creationSourceClusterLocation is required when the source and target cluster locations differ. During PointInTimeRestore creation, the service ignores the requested backup.geoRedundancy value and configures the new cluster with the same geo-redundancy setting as the source cluster. This property is immutable and is returned as creation provenance. On replacement, omission preserves the recorded value, resubmitting the same value is accepted, and changing it is rejected.",
  ).nullish(),
  "pointInTimeUtc": z.string().describe(
    "The requested point in time, in UTC. This property is required in every PointInTimeRestore request. For a same-location restore, the service restores the latest backup available at or before this value. For a cross-location restore, the service requires but ignores this value and restores the latest available backup; cross-location responses omit this property. This property must be absent for other creation modes or when creationMode is omitted and can only be specified during resource creation.",
  ).nullish(),
  "creationSourceClusterResourceId": z.string().describe(
    "The Azure resource ID of the source HorizonDB cluster used by the selected creation mode. This property is required for PointInTimeRestore and other source-based creation modes, and must be absent when creationMode is Create or omitted. A source cluster does not need to have a pool to be restored, provided an available backup exists. This immutable creation-provenance value does not change after creation.",
  ).nullish(),
  "creationSourceClusterLocation": z.string().describe(
    "The Azure location of the source HorizonDB cluster used for point-in-time restore. This property is optional when the source and target cluster locations are the same. It is required when the source cluster location differs from the target cluster location and must identify the source cluster's location. This property must be absent for creation modes other than PointInTimeRestore or when creationMode is omitted. This immutable creation-provenance value does not change after creation.",
  ).nullish(),
  "network": Network.describe(
    "The network configuration for the cluster. When this object is omitted, the service defaults it to publicAccess Disabled.",
  ).nullish(),
  "backup": BackupProperties.describe(
    "The backup configuration for the cluster.",
  ).nullish(),
  "dataEncryption": HorizonDbClusterDataEncryption.describe(
    "The data encryption configuration for the cluster. When omitted during initial cluster creation, the service uses SystemManaged encryption. When supplied during initial cluster creation, type is required. For PUT updates of an existing cluster, type may be omitted; if provided, it must match the existing encryption type. The encryption type is selected at cluster creation; switching between SystemManaged and AzureKeyVault after creation is not supported.",
  ).nullish(),
  "aiModelManagement": z.string().describe(
    "Specifies whether AI Model Management is enabled for the cluster.",
  ).nullish(),
  "state": z.string().describe("Current state of the cluster.").nullish(),
  "provisioningState": z.union([
    z.string(),
    z.literal("InProgress"),
    z.literal("Provisioning"),
    z.literal("Updating"),
  ]).describe("The provisioning state of the cluster.").nullish(),
  "readWritePool": ReadWritePoolProperties.describe(
    "The pool currently designated to host the cluster's read-write node.",
  ).nullish(),
});

const UserAssignedIdentity = z.looseObject({
  "principalId": z.string().describe(
    "The principal ID of the assigned identity.",
  ).nullish(),
  "clientId": z.string().describe("The client ID of the assigned identity.")
    .nullish(),
});

const HorizonDbClusterManagedServiceIdentity = z.looseObject({
  "type": z.string().describe(
    "The managed identity type assigned to the cluster. Setting this property to None clears all managed identity assignments.",
  ).nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentity.nullable().nullable(),
  ).describe(
    "The user-assigned managed identities associated with the cluster. When supplied on PUT, this dictionary replaces the complete set of assignments. When supplied on PATCH, entries are merged with the existing set and a null value removes the corresponding identity. Each dictionary key must be the full Azure resource ID of a Microsoft.ManagedIdentity/userAssignedIdentities resource. Non-null request values can be empty objects; response values contain the service-populated clientId and principalId. Assigning an identity does not grant it access to destination resources; required role assignments must be configured separately.",
  ).nullish(),
});

const Cluster = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the HorizonDB cluster.").nullish(),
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
  "properties": ClusterProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
  "identity": HorizonDbClusterManagedServiceIdentity.describe(
    "The managed service identities assigned to this resource. Omitting the entire identity property from PUT or PATCH preserves all current assignments. When provided, PUT replaces the user-assigned identity set and PATCH merges it; null PATCH dictionary entries remove individual identities. Setting type to None clears all assignments.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": ClusterPropertiesCreate.nullish(),
  "identity": HorizonDbClusterManagedServiceIdentityCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "identity": HorizonDbClusterManagedServiceIdentityUpdate.nullish(),
  "properties": ClusterPropertiesForPatchUpdateUpdate.nullish(),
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
  "name": z.string().describe(
    "Name of the cluster (path parameter clusterName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": z.object({
    "postgreSqlVersion": z.string().describe(
      "The PostgreSQL major version used by the HorizonDB cluster. API version 2026-10-01-preview supports versions 17 and 18. For ordinary cluster creation, the version is supplied in the request and is immutable after creation. For point-in-time restore, the service obtains the version from the source backup metadata and the request must omit this property. This API version does not support in-place PostgreSQL major-version upgrades. Known values: 17, 18. Set at create; cannot change.",
    ).nullish(),
    "creationMode": z.string().describe(
      "The mode used to create the cluster. When this property is omitted while creating a new cluster, the service records Create. PointInTimeRestore creates a new cluster from an available backup; pointInTimeUtc and creationSourceClusterResourceId are then required, postgreSqlVersion must be omitted because it is obtained from the backup metadata, and creationSourceClusterLocation is required when the source and target cluster locations differ. During PointInTimeRestore creation, the service ignores the requested backup.geoRedundancy value and configures the new cluster with the same geo-redundancy setting as the source cluster. This property is immutable and is returned as creation provenance. On replacement, omission preserves the recorded value, resubmitting the same value is accepted, and changing it is rejected. Known values: Create, PointInTimeRestore. Set at create; cannot change.",
    ).nullish(),
    "pointInTimeUtc": z.string().describe(
      "The requested point in time, in UTC. This property is required in every PointInTimeRestore request. For a same-location restore, the service restores the latest backup available at or before this value. For a cross-location restore, the service requires but ignores this value and restores the latest available backup; cross-location responses omit this property. This property must be absent for other creation modes or when creationMode is omitted and can only be specified during resource creation. Set at create; cannot change.",
    ).nullish(),
    "creationSourceClusterResourceId": z.string().describe(
      "The Azure resource ID of the source HorizonDB cluster used by the selected creation mode. This property is required for PointInTimeRestore and other source-based creation modes, and must be absent when creationMode is Create or omitted. A source cluster does not need to have a pool to be restored, provided an available backup exists. This immutable creation-provenance value does not change after creation. Set at create; cannot change.",
    ).nullish(),
    "creationSourceClusterLocation": z.string().describe(
      "The Azure location of the source HorizonDB cluster used for point-in-time restore. This property is optional when the source and target cluster locations are the same. It is required when the source cluster location differs from the target cluster location and must identify the source cluster's location. This property must be absent for creation modes other than PointInTimeRestore or when creationMode is omitted. This immutable creation-provenance value does not change after creation. Set at create; cannot change.",
    ).nullish(),
    "network": z.object({
      "publicAccess": z.string().describe(
        "Specifies whether public access is enabled for the cluster. The service defaults to Disabled when this property is omitted. Known values: Enabled, Disabled.",
      ).nullish(),
    }).describe(
      "The network configuration for the cluster. When this object is omitted, the service defaults it to publicAccess Disabled.",
    ).nullish(),
    "backup": z.object({
      "geoRedundancy": z.string().describe(
        "The geo-redundancy state. When creationMode is PointInTimeRestore, the service ignores the requested value during cluster creation and configures the new cluster with the same geo-redundancy setting as the source cluster, for both same-location and cross-location restores. The response reports the inherited setting. Geo-redundant backup is not supported when dataEncryption.type is AzureKeyVault. Known values: Enabled, Disabled. Set at create; cannot change.",
      ).nullish(),
      "retentionDays": z.number().int().describe(
        "The number of days that automatic backups are retained. The service defaults to 7 days when this property is omitted.",
      ).nullish(),
    }).describe("The backup configuration for the cluster.").nullish(),
    "dataEncryption": z.object({
      "type": z.string().describe(
        "The type of data encryption used by the cluster. When the data encryption configuration is supplied during initial cluster creation, this property is required. For PUT updates of an existing cluster, this property may be omitted; if provided, it must match the existing encryption type. This value is selected at cluster creation and cannot later be changed from SystemManaged to AzureKeyVault or from AzureKeyVault to SystemManaged. Known values: SystemManaged, AzureKeyVault.",
      ).nullish(),
      "primaryKeyUri": z.string().describe(
        "The versionless Azure Key Vault key URI used to encrypt the cluster's primary storage. Key version paths are not supported. During initial cluster creation, this property can be provided together with primaryUserAssignedIdentityId. For updates to an existing cluster through PUT or PATCH, this property and primaryUserAssignedIdentityId cannot both change in the same request; the first update must complete before submitting a separate update for the other property.",
      ).nullish(),
      "primaryUserAssignedIdentityId": z.string().describe(
        "The Azure resource ID of the user-assigned managed identity used to access the primary encryption key. The identity must also be assigned to the Cluster through its top-level identity property. During initial cluster creation, this property can be provided together with primaryKeyUri. For updates to an existing cluster through PUT or PATCH, this property and primaryKeyUri cannot both change in the same request; the first update must complete before submitting a separate update for the other property.",
      ).nullish(),
    }).describe(
      "The data encryption configuration for the cluster. When omitted during initial cluster creation, the service uses SystemManaged encryption. When supplied during initial cluster creation, type is required. For PUT updates of an existing cluster, type may be omitted; if provided, it must match the existing encryption type. The encryption type is selected at cluster creation; switching between SystemManaged and AzureKeyVault after creation is not supported.",
    ).nullish(),
    "aiModelManagement": z.string().describe(
      "Specifies whether AI Model Management is enabled for the cluster. Known values: Enabled, Disabled.",
    ).nullish(),
  }).describe("The resource-specific properties for this resource.").nullish(),
  "identity": HorizonDbClusterManagedServiceIdentityInput.describe(
    "The managed service identities assigned to this resource. Omitting the entire identity property from PUT or PATCH preserves all current assignments. When provided, PUT replaces the user-assigned identity set and PATCH merges it; null PATCH dictionary entries remove individual identities. Setting type to None clears all assignments.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.HorizonDb/clusters. Registered at `@swamp/azure/horizondb/cluster`. */
export const model = {
  type: "@swamp/azure/horizondb/cluster",
  version: "2026.12.17.1",
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description: "Microsoft.HorizonDb/clusters as last read from Azure",
      schema: Cluster,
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
      description: "A cluster found by list, named from its ARM ID",
      schema: Cluster,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the cluster, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets information about a HorizonDB cluster.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the cluster is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Updates an existing HorizonDB cluster.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description:
        "Deletes a HorizonDB cluster, its Cluster-scoped Endpoint, and all remaining child resources. For an accepted deletion, the long-running operation remains nonterminal until physical deletion completes and point GET returns 404 Not Found.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List cluster resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
      arguments: z.object({
        listOperation: z.enum(["listByResourceGroup", "listBySubscription"])
          .default("listByResourceGroup")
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
    "failover": {
      description:
        "Triggers failover within the cluster's designated read-write pool. HorizonDB selects the replacement node using the same eligibility and node-selection rules as automatic failover. The request fails with 409 Conflict when the designated pool is not eligible for failover or another conflicting operation is in progress.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["failover"], "failover", args, true),
    },
  },
};
