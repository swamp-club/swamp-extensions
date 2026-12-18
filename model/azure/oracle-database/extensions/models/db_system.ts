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

// Auto-generated extension model for @swamp/azure/oracle-database/db-system
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Oracle.Database/dbSystems.
 *
 * DbSystem resource definition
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Oracle.Database/dbSystems/{dbSystemName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-01",
      "2026-05-01-preview",
      "2026-04-01-preview",
      "2026-03-01-preview",
      "2026-02-01-preview",
      "2026-01-01-preview",
      "2025-12-01-preview",
      "2025-11-15-preview",
      "2025-11-01-preview",
      "2025-09-01",
      "2025-08-15-preview",
      "2025-08-01-preview",
      "2025-07-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Oracle.Database/dbSystems/{dbSystemName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-01",
      "2026-05-01-preview",
      "2026-04-01-preview",
      "2026-03-01-preview",
      "2026-02-01-preview",
      "2026-01-01-preview",
      "2025-12-01-preview",
      "2025-11-15-preview",
      "2025-11-01-preview",
      "2025-09-01",
      "2025-08-15-preview",
      "2025-08-01-preview",
      "2025-07-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Oracle.Database/dbSystems/{dbSystemName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-01",
      "2026-05-01-preview",
      "2026-04-01-preview",
      "2026-03-01-preview",
      "2026-02-01-preview",
      "2026-01-01-preview",
      "2025-12-01-preview",
      "2025-11-15-preview",
      "2025-11-01-preview",
      "2025-09-01",
      "2025-08-15-preview",
      "2025-08-01-preview",
      "2025-07-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Oracle.Database/dbSystems/{dbSystemName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-06-01",
      "2026-05-01-preview",
      "2026-04-01-preview",
      "2026-03-01-preview",
      "2026-02-01-preview",
      "2026-01-01-preview",
      "2025-12-01-preview",
      "2025-11-15-preview",
      "2025-11-01-preview",
      "2025-09-01",
      "2025-08-15-preview",
      "2025-08-01-preview",
      "2025-07-01-preview",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Oracle.Database/dbSystems",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-01",
      "2026-05-01-preview",
      "2026-04-01-preview",
      "2026-03-01-preview",
      "2026-02-01-preview",
      "2026-01-01-preview",
      "2025-12-01-preview",
      "2025-11-15-preview",
      "2025-11-01-preview",
      "2025-09-01",
      "2025-08-15-preview",
      "2025-08-01-preview",
      "2025-07-01-preview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Oracle.Database/dbSystems",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-01",
      "2026-05-01-preview",
      "2026-04-01-preview",
      "2026-03-01-preview",
      "2026-02-01-preview",
      "2026-01-01-preview",
      "2025-12-01-preview",
      "2025-11-15-preview",
      "2025-11-01-preview",
      "2025-09-01",
      "2025-08-15-preview",
      "2025-08-01-preview",
      "2025-07-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Oracle.Database",
    "resourceType": "dbSystems",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Oracle.Database/dbSystems/{dbSystemName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "dbSystemName": "name",
    },
    "knownApiVersions": [
      "2026-06-01",
      "2026-05-01-preview",
      "2026-04-01-preview",
      "2026-03-01-preview",
      "2026-02-01-preview",
      "2026-01-01-preview",
      "2025-12-01-preview",
      "2025-11-15-preview",
      "2025-11-01-preview",
      "2025-09-01",
      "2025-08-15-preview",
      "2025-08-01-preview",
      "2025-07-01-preview",
    ],
    "fieldVersions": [
      [
        "properties.cpuCoreCount",
        null,
        "2025-09-01",
      ],
      [
        "properties.domainV2",
        "2025-09-01",
        null,
      ],
      [
        "properties.licenseModelV2",
        "2025-09-01",
        null,
      ],
      [
        "properties.dataCollectionOptions",
        "2026-06-01",
        null,
      ],
      [
        "properties.characterSet",
        "2026-06-01",
        null,
      ],
      [
        "properties.ncharacterSet",
        "2026-06-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const DbSystemOptionsInput = z.object({
  "storageManagement": z.string().describe(
    "The storage option used in DB system. ASM - Automatic storage management, LVM - Logical Volume management. Known values: LVM.",
  ).nullish(),
});

const DataCollectionOptionsInput = z.object({
  "isDiagnosticsEventsEnabled": z.boolean().describe(
    "Indicates whether diagnostic collection is enabled for the VM cluster/Cloud VM cluster/VMBM DBCS.",
  ).nullish(),
  "isHealthMonitoringEnabled": z.boolean().describe(
    "Indicates whether health monitoring is enabled for the VM cluster / Cloud VM cluster / VMBM DBCS.",
  ).nullish(),
  "isIncidentLogsEnabled": z.boolean().describe(
    "Indicates whether incident logs and trace collection are enabled for the VM cluster / Cloud VM cluster / VMBM DBCS.",
  ).nullish(),
});

const DbSystemPropertiesInput = z.object({
  "source": z.literal("None").describe(
    "The source of the database for creating a new database.",
  ),
  "resourceAnchorId": z.string().describe(
    "Azure Resource Anchor ID Set at create; cannot change.",
  ),
  "networkAnchorId": z.string().describe(
    "Azure Network Anchor ID Set at create; cannot change.",
  ),
  "clusterName": z.string().describe(
    "The cluster name for Exadata and 2-node RAC virtual machine DB systems. The cluster name must begin with an alphabetic character, and may contain hyphens (-). Underscores (_) are not permitted. The cluster name can be no longer than 11 characters and is not case sensitive. Set at create; cannot change.",
  ).nullish(),
  "cpuCoreCount": z.number().int().describe(
    "The number of CPU cores enabled on the DB system. Set at create; cannot change.",
  ),
  "displayName": z.string().describe(
    "The user-friendly name for the DB system. The name does not have to be unique. Set at create; cannot change.",
  ).nullish(),
  "initialDataStorageSizeInGb": z.number().int().describe(
    "Size in GB of the initial data volume that will be created and attached to a virtual machine DB system. You can scale up storage after provisioning, as needed. Note that the total storage size attached will be more than the amount you specify to allow for REDO/RECO space and software volume. Set at create; cannot change.",
  ).nullish(),
  "dbSystemOptions": DbSystemOptionsInput.describe(
    "The DB system options. Set at create; cannot change.",
  ).nullish(),
  "diskRedundancy": z.string().describe(
    "The type of redundancy configured for the DB system. NORMAL is 2-way redundancy. HIGH is 3-way redundancy. Known values: High, Normal. Set at create; cannot change.",
  ).nullish(),
  "domainV2": z.string().describe(
    "The domain name for the DB system. Set at create; cannot change.",
  ).nullish(),
  "hostname": z.string().describe(
    "The hostname for the DB system. Set at create; cannot change.",
  ),
  "licenseModelV2": z.string().describe(
    "The Oracle license model that applies to all the databases on the DB system. The default is LicenseIncluded. Known values: LicenseIncluded, BringYourOwnLicense. Set at create; cannot change.",
  ).nullish(),
  "nodeCount": z.number().int().describe(
    "The number of nodes in the DB system. For RAC DB systems, the value is greater than 1. Set at create; cannot change.",
  ).nullish(),
  "shape": z.string().describe(
    "The shape of the DB system. The shape determines resources to allocate to the DB system. For virtual machine shapes, the number of CPU cores and memory. For bare metal and Exadata shapes, the number of CPU cores, storage, and memory. Set at create; cannot change.",
  ),
  "sshPublicKeys": z.array(z.string()).describe(
    "The public key portion of one or more key pairs used for SSH access to the DB system. Set at create; cannot change.",
  ),
  "storageVolumePerformanceMode": z.string().describe(
    "The block storage volume performance level. Valid values are Balanced and HighPerformance. See [Block Volume Performance](/Content/Block/Concepts/blockvolumeperformance.htm) for more information. Known values: Balanced, HighPerformance. Set at create; cannot change.",
  ).nullish(),
  "timeZone": z.string().describe(
    "The time zone of the DB system, e.g., UTC, to set the timeZone as UTC. Set at create; cannot change.",
  ).nullish(),
  "computeModel": z.string().describe(
    "The compute model for Base Database Service. This is required if using the `computeCount` parameter. If using `cpuCoreCount` then it is an error to specify `computeModel` to a non-null value. The ECPU compute model is the recommended model, and the OCPU compute model is legacy. Known values: ECPU, OCPU. Set at create; cannot change.",
  ).nullish(),
  "computeCount": z.number().int().describe(
    "The number of compute servers for the DB system. Set at create; cannot change.",
  ).nullish(),
  "dataCollectionOptions": DataCollectionOptionsInput.describe(
    "Indicates user preferences for the various diagnostic collection options for the Base DB. Set at create; cannot change.",
  ).nullish(),
  "characterSet": z.string().describe(
    "The character set for the DB system. The default is AL32UTF8 Set at create; cannot change.",
  ).nullish(),
  "ncharacterSet": z.string().describe(
    "The national character set for the DB system. The default is AL16UTF16 Set at create; cannot change.",
  ).nullish(),
  "databaseEdition": z.string().describe(
    "The Oracle Database Edition that applies to all the databases on the DB system. Exadata DB systems and 2-node RAC DB systems require EnterpriseEditionExtremePerformance. Known values: StandardEdition, EnterpriseEdition, EnterpriseEditionHighPerformance, EnterpriseEditionExtreme, EnterpriseEditionDeveloper. Set at create; cannot change.",
  ),
  "adminPassword": z.string().meta({ sensitive: true }).describe(
    "A strong password for SYS, SYSTEM, and PDB Admin. The password must be at least nine characters and contain at least two uppercase, two lowercase, two numbers, and two special characters. The special characters must be _, #, or -. Set at create; cannot change.",
  ).nullish(),
  "dbVersion": z.string().describe(
    "A valid Oracle Database version. For a list of supported versions, use the ListDbVersions operation. Set at create; cannot change.",
  ),
  "pdbName": z.string().describe(
    "The name of the pluggable database. The name must begin with an alphabetic character and can contain a maximum of thirty alphanumeric characters. Special characters are not permitted. Pluggable database should not be same as database name. Set at create; cannot change.",
  ).nullish(),
});

const DbSystemOptionsCreate: z.ZodType = z.object({
  "storageManagement": z.string().nullish(),
});

const DataCollectionOptionsCreate: z.ZodType = z.object({
  "isDiagnosticsEventsEnabled": z.boolean().nullish(),
  "isHealthMonitoringEnabled": z.boolean().nullish(),
  "isIncidentLogsEnabled": z.boolean().nullish(),
});

const DbSystemPropertiesCreate: z.ZodType = z.object({
  "source": z.literal("None").nullish(),
  "resourceAnchorId": z.string().nullish(),
  "networkAnchorId": z.string().nullish(),
  "clusterName": z.string().nullish(),
  "cpuCoreCount": z.number().int().nullish(),
  "displayName": z.string().nullish(),
  "initialDataStorageSizeInGb": z.number().int().nullish(),
  "dbSystemOptions": DbSystemOptionsCreate.nullish(),
  "diskRedundancy": z.string().nullish(),
  "domainV2": z.string().nullish(),
  "hostname": z.string().nullish(),
  "licenseModelV2": z.string().nullish(),
  "nodeCount": z.number().int().nullish(),
  "shape": z.string().nullish(),
  "sshPublicKeys": z.array(z.string()).nullish(),
  "storageVolumePerformanceMode": z.string().nullish(),
  "timeZone": z.string().nullish(),
  "computeModel": z.string().nullish(),
  "computeCount": z.number().int().nullish(),
  "dataCollectionOptions": DataCollectionOptionsCreate.nullish(),
  "characterSet": z.string().nullish(),
  "ncharacterSet": z.string().nullish(),
  "databaseEdition": z.string().nullish(),
  "adminPassword": z.string().nullish(),
  "dbVersion": z.string().nullish(),
  "pdbName": z.string().nullish(),
});

const ResourceUpdateModelPropertiesUpdate: z.ZodType = z.object({
  "source": z.literal("None").nullish(),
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

const DbSystemOptions = z.looseObject({
  "storageManagement": z.string().describe(
    "The storage option used in DB system. ASM - Automatic storage management, LVM - Logical Volume management.",
  ).nullish(),
});

const DataCollectionOptions = z.looseObject({
  "isDiagnosticsEventsEnabled": z.boolean().describe(
    "Indicates whether diagnostic collection is enabled for the VM cluster/Cloud VM cluster/VMBM DBCS.",
  ).nullish(),
  "isHealthMonitoringEnabled": z.boolean().describe(
    "Indicates whether health monitoring is enabled for the VM cluster / Cloud VM cluster / VMBM DBCS.",
  ).nullish(),
  "isIncidentLogsEnabled": z.boolean().describe(
    "Indicates whether incident logs and trace collection are enabled for the VM cluster / Cloud VM cluster / VMBM DBCS.",
  ).nullish(),
});

const DbSystemProperties = z.looseObject({
  "source": z.literal("None").describe(
    "The source of the database for creating a new database.",
  ).nullish(),
  "provisioningState": z.union([
    z.string(),
    z.literal("Provisioning"),
    z.string(),
  ]).describe("dbSystem provisioning state").nullish(),
  "ociUrl": z.string().describe(
    "HTTPS link to OCI resources exposed to Azure Customer via Azure Interface.",
  ).nullish(),
  "resourceAnchorId": z.string().describe("Azure Resource Anchor ID").nullish(),
  "networkAnchorId": z.string().describe("Azure Network Anchor ID").nullish(),
  "clusterName": z.string().describe(
    "The cluster name for Exadata and 2-node RAC virtual machine DB systems. The cluster name must begin with an alphabetic character, and may contain hyphens (-). Underscores (_) are not permitted. The cluster name can be no longer than 11 characters and is not case sensitive.",
  ).nullish(),
  "cpuCoreCount": z.number().int().describe(
    "The number of CPU cores enabled on the DB system.",
  ).nullish(),
  "displayName": z.string().describe(
    "The user-friendly name for the DB system. The name does not have to be unique.",
  ).nullish(),
  "initialDataStorageSizeInGb": z.number().int().describe(
    "Size in GB of the initial data volume that will be created and attached to a virtual machine DB system. You can scale up storage after provisioning, as needed. Note that the total storage size attached will be more than the amount you specify to allow for REDO/RECO space and software volume.",
  ).nullish(),
  "dataStorageSizeInGbs": z.number().int().describe(
    "The data storage size, in gigabytes, that is currently available to the DB system. Applies only for virtual machine DB systems.",
  ).nullish(),
  "dbSystemOptions": DbSystemOptions.describe("The DB system options.")
    .nullish(),
  "diskRedundancy": z.string().describe(
    "The type of redundancy configured for the DB system. NORMAL is 2-way redundancy. HIGH is 3-way redundancy.",
  ).nullish(),
  "domain": z.string().describe("The domain name for the DB system.").nullish(),
  "domainV2": z.string().describe("The domain name for the DB system.")
    .nullish(),
  "gridImageOcid": z.string().describe(
    "The OCID of a grid infrastructure software image. This is a database software image of the type GRID_IMAGE.",
  ).nullish(),
  "hostname": z.string().describe("The hostname for the DB system.").nullish(),
  "ocid": z.string().describe("The OCID of the DB system.").nullish(),
  "licenseModel": z.string().describe(
    "The Oracle license model that applies to all the databases on the DB system. The default is LicenseIncluded.",
  ).nullish(),
  "licenseModelV2": z.string().describe(
    "The Oracle license model that applies to all the databases on the DB system. The default is LicenseIncluded.",
  ).nullish(),
  "lifecycleDetails": z.string().describe(
    "Additional information about the current lifecycle state.",
  ).nullish(),
  "lifecycleState": z.string().describe("The current state of the DB system.")
    .nullish(),
  "listenerPort": z.number().int().describe(
    "The port number configured for the listener on the DB system.",
  ).nullish(),
  "memorySizeInGbs": z.number().int().describe(
    "Memory allocated to the DB system, in gigabytes.",
  ).nullish(),
  "nodeCount": z.number().int().describe(
    "The number of nodes in the DB system. For RAC DB systems, the value is greater than 1.",
  ).nullish(),
  "scanDnsName": z.string().describe(
    "The FQDN of the DNS record for the SCAN IP addresses that are associated with the DB system.",
  ).nullish(),
  "scanIps": z.array(z.string()).describe(
    "The list of Single Client Access Name (SCAN) IP addresses associated with the DB system. SCAN IP addresses are typically used for load balancing and are not assigned to any interface. Oracle Clusterware directs the requests to the appropriate nodes in the cluster. Note: For a single-node DB system, this list is empty.",
  ).nullish(),
  "shape": z.string().describe(
    "The shape of the DB system. The shape determines resources to allocate to the DB system. For virtual machine shapes, the number of CPU cores and memory. For bare metal and Exadata shapes, the number of CPU cores, storage, and memory.",
  ).nullish(),
  "sshPublicKeys": z.array(z.string()).describe(
    "The public key portion of one or more key pairs used for SSH access to the DB system.",
  ).nullish(),
  "storageVolumePerformanceMode": z.string().describe(
    "The block storage volume performance level. Valid values are Balanced and HighPerformance. See [Block Volume Performance](/Content/Block/Concepts/blockvolumeperformance.htm) for more information.",
  ).nullish(),
  "timeZone": z.string().describe(
    "The time zone of the DB system, e.g., UTC, to set the timeZone as UTC.",
  ).nullish(),
  "version": z.string().describe(
    "The Oracle Database version of the DB system.",
  ).nullish(),
  "computeModel": z.string().describe(
    "The compute model for Base Database Service. This is required if using the `computeCount` parameter. If using `cpuCoreCount` then it is an error to specify `computeModel` to a non-null value. The ECPU compute model is the recommended model, and the OCPU compute model is legacy.",
  ).nullish(),
  "computeCount": z.number().int().describe(
    "The number of compute servers for the DB system.",
  ).nullish(),
  "dataCollectionOptions": DataCollectionOptions.describe(
    "Indicates user preferences for the various diagnostic collection options for the Base DB.",
  ).nullish(),
  "characterSet": z.string().describe(
    "The character set for the DB system. The default is AL32UTF8",
  ).nullish(),
  "ncharacterSet": z.string().describe(
    "The national character set for the DB system. The default is AL16UTF16",
  ).nullish(),
  "databaseEdition": z.string().describe(
    "The Oracle Database Edition that applies to all the databases on the DB system. Exadata DB systems and 2-node RAC DB systems require EnterpriseEditionExtremePerformance.",
  ).nullish(),
  "adminPassword": z.string().meta({ sensitive: true }).describe(
    "A strong password for SYS, SYSTEM, and PDB Admin. The password must be at least nine characters and contain at least two uppercase, two lowercase, two numbers, and two special characters. The special characters must be _, #, or -.",
  ).nullish(),
  "dbVersion": z.string().describe(
    "A valid Oracle Database version. For a list of supported versions, use the ListDbVersions operation.",
  ).nullish(),
  "pdbName": z.string().describe(
    "The name of the pluggable database. The name must begin with an alphabetic character and can contain a maximum of thirty alphanumeric characters. Special characters are not permitted. Pluggable database should not be same as database name.",
  ).nullish(),
});

const DbSystem = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the DbSystem").nullish(),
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
  "properties": DbSystemProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
  "zones": z.array(z.string()).describe("The availability zones.").nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": DbSystemPropertiesCreate.nullish(),
  "zones": z.array(z.string()).nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "zones": z.array(z.string()).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": ResourceUpdateModelPropertiesUpdate.nullish(),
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
    "Name of the db-system (path parameter dbSystemName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": z.object({
    "source": z.literal("None").describe(
      "The source of the database for creating a new database.",
    ).nullish(),
    "resourceAnchorId": z.string().describe(
      "Azure Resource Anchor ID Set at create; cannot change.",
    ).nullish(),
    "networkAnchorId": z.string().describe(
      "Azure Network Anchor ID Set at create; cannot change.",
    ).nullish(),
    "clusterName": z.string().describe(
      "The cluster name for Exadata and 2-node RAC virtual machine DB systems. The cluster name must begin with an alphabetic character, and may contain hyphens (-). Underscores (_) are not permitted. The cluster name can be no longer than 11 characters and is not case sensitive. Set at create; cannot change.",
    ).nullish(),
    "cpuCoreCount": z.number().int().describe(
      "The number of CPU cores enabled on the DB system. Set at create; cannot change.",
    ).nullish(),
    "displayName": z.string().describe(
      "The user-friendly name for the DB system. The name does not have to be unique. Set at create; cannot change.",
    ).nullish(),
    "initialDataStorageSizeInGb": z.number().int().describe(
      "Size in GB of the initial data volume that will be created and attached to a virtual machine DB system. You can scale up storage after provisioning, as needed. Note that the total storage size attached will be more than the amount you specify to allow for REDO/RECO space and software volume. Set at create; cannot change.",
    ).nullish(),
    "dbSystemOptions": DbSystemOptionsInput.describe(
      "The DB system options. Set at create; cannot change.",
    ).nullish(),
    "diskRedundancy": z.string().describe(
      "The type of redundancy configured for the DB system. NORMAL is 2-way redundancy. HIGH is 3-way redundancy. Known values: High, Normal. Set at create; cannot change.",
    ).nullish(),
    "domainV2": z.string().describe(
      "The domain name for the DB system. Set at create; cannot change.",
    ).nullish(),
    "hostname": z.string().describe(
      "The hostname for the DB system. Set at create; cannot change.",
    ).nullish(),
    "licenseModelV2": z.string().describe(
      "The Oracle license model that applies to all the databases on the DB system. The default is LicenseIncluded. Known values: LicenseIncluded, BringYourOwnLicense. Set at create; cannot change.",
    ).nullish(),
    "nodeCount": z.number().int().describe(
      "The number of nodes in the DB system. For RAC DB systems, the value is greater than 1. Set at create; cannot change.",
    ).nullish(),
    "shape": z.string().describe(
      "The shape of the DB system. The shape determines resources to allocate to the DB system. For virtual machine shapes, the number of CPU cores and memory. For bare metal and Exadata shapes, the number of CPU cores, storage, and memory. Set at create; cannot change.",
    ).nullish(),
    "sshPublicKeys": z.array(z.string()).describe(
      "The public key portion of one or more key pairs used for SSH access to the DB system. Set at create; cannot change.",
    ).nullish(),
    "storageVolumePerformanceMode": z.string().describe(
      "The block storage volume performance level. Valid values are Balanced and HighPerformance. See [Block Volume Performance](/Content/Block/Concepts/blockvolumeperformance.htm) for more information. Known values: Balanced, HighPerformance. Set at create; cannot change.",
    ).nullish(),
    "timeZone": z.string().describe(
      "The time zone of the DB system, e.g., UTC, to set the timeZone as UTC. Set at create; cannot change.",
    ).nullish(),
    "computeModel": z.string().describe(
      "The compute model for Base Database Service. This is required if using the `computeCount` parameter. If using `cpuCoreCount` then it is an error to specify `computeModel` to a non-null value. The ECPU compute model is the recommended model, and the OCPU compute model is legacy. Known values: ECPU, OCPU. Set at create; cannot change.",
    ).nullish(),
    "computeCount": z.number().int().describe(
      "The number of compute servers for the DB system. Set at create; cannot change.",
    ).nullish(),
    "dataCollectionOptions": DataCollectionOptionsInput.describe(
      "Indicates user preferences for the various diagnostic collection options for the Base DB. Set at create; cannot change.",
    ).nullish(),
    "characterSet": z.string().describe(
      "The character set for the DB system. The default is AL32UTF8 Set at create; cannot change.",
    ).nullish(),
    "ncharacterSet": z.string().describe(
      "The national character set for the DB system. The default is AL16UTF16 Set at create; cannot change.",
    ).nullish(),
    "databaseEdition": z.string().describe(
      "The Oracle Database Edition that applies to all the databases on the DB system. Exadata DB systems and 2-node RAC DB systems require EnterpriseEditionExtremePerformance. Known values: StandardEdition, EnterpriseEdition, EnterpriseEditionHighPerformance, EnterpriseEditionExtreme, EnterpriseEditionDeveloper. Set at create; cannot change.",
    ).nullish(),
    "adminPassword": z.string().meta({ sensitive: true }).describe(
      "A strong password for SYS, SYSTEM, and PDB Admin. The password must be at least nine characters and contain at least two uppercase, two lowercase, two numbers, and two special characters. The special characters must be _, #, or -. Set at create; cannot change.",
    ).nullish(),
    "dbVersion": z.string().describe(
      "A valid Oracle Database version. For a list of supported versions, use the ListDbVersions operation. Set at create; cannot change.",
    ).nullish(),
    "pdbName": z.string().describe(
      "The name of the pluggable database. The name must begin with an alphabetic character and can contain a maximum of thirty alphanumeric characters. Special characters are not permitted. Pluggable database should not be same as database name. Set at create; cannot change.",
    ).nullish(),
  }).describe("The resource-specific properties for this resource.").nullish(),
  "zones": z.array(z.string()).describe("The availability zones.").nullish(),
});

/** Swamp extension model for Oracle.Database/dbSystems. Registered at `@swamp/azure/oracle-database/db-system`. */
export const model = {
  type: "@swamp/azure/oracle-database/db-system",
  version: "2026.12.17.1",
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description: "Oracle.Database/dbSystems as last read from Azure",
      schema: DbSystem,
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
      description: "A db-system found by list, named from its ARM ID",
      schema: DbSystem,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the db-system, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a DbSystem",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the db-system is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update a DbSystem",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete a DbSystem",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List db-system resources; each is stored as an item named from its ARM ID. Operations: listBySubscription, listByResourceGroup.",
      arguments: z.object({
        listOperation: z.enum(["listBySubscription", "listByResourceGroup"])
          .default("listBySubscription")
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
  },
};
