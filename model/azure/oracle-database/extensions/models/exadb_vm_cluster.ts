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

// Auto-generated extension model for @swamp/azure/oracle-database/exadb-vm-cluster
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Oracle.Database/exadbVmClusters.
 *
 * ExadbVmCluster resource definition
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Oracle.Database/exadbVmClusters/{exadbVmClusterName}",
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
      "2025-06-01-preview",
      "2025-04-01-preview",
      "2025-03-01",
      "2025-01-01-preview",
      "2024-12-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Oracle.Database/exadbVmClusters/{exadbVmClusterName}",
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
      "2025-06-01-preview",
      "2025-04-01-preview",
      "2025-03-01",
      "2025-01-01-preview",
      "2024-12-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Oracle.Database/exadbVmClusters/{exadbVmClusterName}",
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
      "2025-06-01-preview",
      "2025-04-01-preview",
      "2025-03-01",
      "2025-01-01-preview",
      "2024-12-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Oracle.Database/exadbVmClusters/{exadbVmClusterName}",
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
      "2025-06-01-preview",
      "2025-04-01-preview",
      "2025-03-01",
      "2025-01-01-preview",
      "2024-12-01-preview",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Oracle.Database/exadbVmClusters",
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
      "2025-06-01-preview",
      "2025-04-01-preview",
      "2025-03-01",
      "2025-01-01-preview",
      "2024-12-01-preview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Oracle.Database/exadbVmClusters",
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
      "2025-06-01-preview",
      "2025-04-01-preview",
      "2025-03-01",
      "2025-01-01-preview",
      "2024-12-01-preview",
    ],
  },
  "removeVms": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Oracle.Database/exadbVmClusters/{exadbVmClusterName}/removeVms",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "dbNodes",
        "wire": "dbNodes",
      },
    ],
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
      "2025-06-01-preview",
      "2025-04-01-preview",
      "2025-03-01",
      "2025-01-01-preview",
      "2024-12-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Oracle.Database",
    "resourceType": "exadbVmClusters",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Oracle.Database/exadbVmClusters/{exadbVmClusterName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "exadbVmClusterName": "name",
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
      "2025-06-01-preview",
      "2025-04-01-preview",
      "2025-03-01",
      "2025-01-01-preview",
      "2024-12-01-preview",
    ],
    "fieldVersions": [
      [
        "properties.hostname",
        null,
        "2026-06-01",
      ],
      [
        "properties.hostnameV2",
        "2026-06-01",
        null,
      ],
      [
        "properties.shapeAttribute",
        "2025-09-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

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

const PortRangeInput = z.object({
  "min": z.number().int().describe(
    "The minimum port number, which must not be greater than the maximum port number.",
  ),
  "max": z.number().int().describe(
    "The maximum port number, which must not be less than the minimum port number. To specify a single port number, set both the min and max to the same value.",
  ),
});

const NsgCidrInput = z.object({
  "source": z.string().describe(
    "Conceptually, this is the range of IP addresses that a packet coming into the instance can come from.",
  ),
  "destinationPortRange": PortRangeInput.describe(
    "Destination port range to specify particular destination ports for TCP rules.",
  ).nullish(),
});

const ExadbVmClusterStorageDetailsInput = z.object({
  "totalSizeInGbs": z.number().int().describe("Total Capacity"),
});

const ExadbVmClusterPropertiesInput = z.object({
  "clusterName": z.string().describe(
    "The cluster name for Exadata VM cluster on Exascale Infrastructure. The cluster name must begin with an alphabetic character, and may contain hyphens (-). Underscores (_) are not permitted. The cluster name can be no longer than 11 characters and is not case sensitive. Set at create; cannot change.",
  ).nullish(),
  "backupSubnetCidr": z.string().describe(
    "Client OCI backup subnet CIDR, default is 192.168.252.0/22 Set at create; cannot change.",
  ).nullish(),
  "vnetId": z.string().describe(
    "VNET for network connectivity Set at create; cannot change.",
  ),
  "subnetId": z.string().describe(
    "Client subnet Set at create; cannot change.",
  ),
  "dataCollectionOptions": DataCollectionOptionsInput.describe(
    "Indicates user preferences for the various diagnostic collection options for the VM cluster/Cloud VM cluster/VMBM DBCS. Set at create; cannot change.",
  ).nullish(),
  "displayName": z.string().describe(
    "Display Name Set at create; cannot change.",
  ),
  "domain": z.string().describe(
    "A domain name used for the Exadata VM cluster on Exascale Infrastructure Set at create; cannot change.",
  ).nullish(),
  "enabledEcpuCount": z.number().int().describe(
    "The number of ECPUs to enable for an Exadata VM cluster on Exascale Infrastructure. Set at create; cannot change.",
  ),
  "exascaleDbStorageVaultId": z.string().describe(
    "The Azure Resource ID of the Exadata Database Storage Vault. Set at create; cannot change.",
  ),
  "gridImageOcid": z.string().describe(
    "Grid Setup will be done using this Grid Image OCID. Can be obtained using giMinorVersions API Set at create; cannot change.",
  ).nullish(),
  "hostname": z.string().describe(
    "The hostname for the  Exadata VM cluster on Exascale Infrastructure. Set at create; cannot change.",
  ),
  "hostnameV2": z.string().describe(
    "The hostname for the  Exadata VM cluster on Exascale Infrastructure. Set at create; cannot change.",
  ),
  "licenseModel": z.string().describe(
    "The Oracle license model that applies to the Exadata VM cluster on Exascale Infrastructure. The default is LICENSE_INCLUDED.  Known values: LicenseIncluded, BringYourOwnLicense. Set at create; cannot change.",
  ).nullish(),
  "nodeCount": z.number().int().describe(
    "The number of nodes in the Exadata VM cluster on Exascale Infrastructure.",
  ),
  "nsgCidrs": z.array(NsgCidrInput).describe(
    "CIDR blocks for additional NSG ingress rules. The VNET CIDRs used to provision the VM Cluster will be added by default. Set at create; cannot change.",
  ).nullish(),
  "privateZoneOcid": z.string().describe(
    "The OCID of the zone the Exadata VM cluster on Exascale Infrastructure is associated with. Set at create; cannot change.",
  ).nullish(),
  "scanListenerPortTcp": z.number().int().describe(
    "The TCP Single Client Access Name (SCAN) port. The default port is 1521. Set at create; cannot change.",
  ).nullish(),
  "scanListenerPortTcpSsl": z.number().int().describe(
    "The TCPS Single Client Access Name (SCAN) port. The default port is 2484. Set at create; cannot change.",
  ).nullish(),
  "shape": z.string().describe(
    "The shape of the Exadata VM cluster on Exascale Infrastructure resource Set at create; cannot change.",
  ),
  "sshPublicKeys": z.array(z.string()).describe(
    "The public key portion of one or more key pairs used for SSH access to the Exadata VM cluster on Exascale Infrastructure. Set at create; cannot change.",
  ),
  "systemVersion": z.string().describe(
    "Operating system version of the image. Set at create; cannot change.",
  ).nullish(),
  "timeZone": z.string().describe(
    "The time zone of the Exadata VM cluster on Exascale Infrastructure. For details, see [Exadata Infrastructure Time Zones](/Content/Database/References/timezones.htm). Set at create; cannot change.",
  ).nullish(),
  "totalEcpuCount": z.number().int().describe(
    "The number of Total ECPUs for an Exadata VM cluster on Exascale Infrastructure. Set at create; cannot change.",
  ),
  "vmFileSystemStorage": ExadbVmClusterStorageDetailsInput.describe(
    "Filesystem storage details. Set at create; cannot change.",
  ),
  "shapeAttribute": z.string().describe(
    "The type of Exascale storage used for Exadata VM cluster. Known values: SMART_STORAGE, BLOCK_STORAGE. Set at create; cannot change.",
  ).nullish(),
});

const DataCollectionOptionsCreate: z.ZodType = z.object({
  "isDiagnosticsEventsEnabled": z.boolean().nullish(),
  "isHealthMonitoringEnabled": z.boolean().nullish(),
  "isIncidentLogsEnabled": z.boolean().nullish(),
});

const PortRangeCreate: z.ZodType = z.object({
  "min": z.number().int().nullish(),
  "max": z.number().int().nullish(),
});

const NsgCidrCreate: z.ZodType = z.object({
  "source": z.string().nullish(),
  "destinationPortRange": PortRangeCreate.nullish(),
});

const ExadbVmClusterStorageDetailsCreate: z.ZodType = z.object({
  "totalSizeInGbs": z.number().int().nullish(),
});

const ExadbVmClusterPropertiesCreate: z.ZodType = z.object({
  "clusterName": z.string().nullish(),
  "backupSubnetCidr": z.string().nullish(),
  "vnetId": z.string().nullish(),
  "subnetId": z.string().nullish(),
  "dataCollectionOptions": DataCollectionOptionsCreate.nullish(),
  "displayName": z.string().nullish(),
  "domain": z.string().nullish(),
  "enabledEcpuCount": z.number().int().nullish(),
  "exascaleDbStorageVaultId": z.string().nullish(),
  "gridImageOcid": z.string().nullish(),
  "hostname": z.string().nullish(),
  "hostnameV2": z.string().nullish(),
  "licenseModel": z.string().nullish(),
  "nodeCount": z.number().int().nullish(),
  "nsgCidrs": z.array(NsgCidrCreate).nullish(),
  "privateZoneOcid": z.string().nullish(),
  "scanListenerPortTcp": z.number().int().nullish(),
  "scanListenerPortTcpSsl": z.number().int().nullish(),
  "shape": z.string().nullish(),
  "sshPublicKeys": z.array(z.string()).nullish(),
  "systemVersion": z.string().nullish(),
  "timeZone": z.string().nullish(),
  "totalEcpuCount": z.number().int().nullish(),
  "vmFileSystemStorage": ExadbVmClusterStorageDetailsCreate.nullish(),
  "shapeAttribute": z.string().nullish(),
});

const ResourceUpdateModelPropertiesUpdate: z.ZodType = z.object({
  "nodeCount": z.number().int().nullish(),
});

const DbNodeDetailsInput = z.object({
  "dbNodeId": z.string().describe("Exascale DbNode Azure Resource ID"),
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

const PortRange = z.looseObject({
  "min": z.number().int().describe(
    "The minimum port number, which must not be greater than the maximum port number.",
  ).nullish(),
  "max": z.number().int().describe(
    "The maximum port number, which must not be less than the minimum port number. To specify a single port number, set both the min and max to the same value.",
  ).nullish(),
});

const NsgCidr = z.looseObject({
  "source": z.string().describe(
    "Conceptually, this is the range of IP addresses that a packet coming into the instance can come from.",
  ).nullish(),
  "destinationPortRange": PortRange.describe(
    "Destination port range to specify particular destination ports for TCP rules.",
  ).nullish(),
});

const ExadbVmClusterStorageDetails = z.looseObject({
  "totalSizeInGbs": z.number().int().describe("Total Capacity").nullish(),
});

const DbIormConfig = z.looseObject({
  "dbName": z.string().describe(
    "The database name. For the default DbPlan, the dbName is default.",
  ).nullish(),
  "flashCacheLimit": z.string().describe(
    "The flash cache limit for this database. This value is internally configured based on the share value assigned to the database.",
  ).nullish(),
  "share": z.number().int().describe("The relative priority of this database.")
    .nullish(),
});

const ExadataIormConfig = z.looseObject({
  "dbPlans": z.array(DbIormConfig).describe(
    "An array of IORM settings for all the database in the Exadata DB system.",
  ).nullish(),
  "lifecycleDetails": z.string().describe(
    "Additional information about the current lifecycleState.",
  ).nullish(),
  "lifecycleState": z.string().describe(
    "The current state of IORM configuration for the Exadata DB system.",
  ).nullish(),
  "objective": z.string().describe(
    "The current value for the IORM objective. The default is AUTO.",
  ).nullish(),
});

const ExadbVmClusterProperties = z.looseObject({
  "ocid": z.string().describe("ExadbVmCluster ocid").nullish(),
  "clusterName": z.string().describe(
    "The cluster name for Exadata VM cluster on Exascale Infrastructure. The cluster name must begin with an alphabetic character, and may contain hyphens (-). Underscores (_) are not permitted. The cluster name can be no longer than 11 characters and is not case sensitive.",
  ).nullish(),
  "backupSubnetCidr": z.string().describe(
    "Client OCI backup subnet CIDR, default is 192.168.252.0/22",
  ).nullish(),
  "nsgUrl": z.string().describe(
    "HTTPS link to OCI Network Security Group exposed to Azure Customer via the Azure Interface.",
  ).nullish(),
  "provisioningState": z.union([
    z.string(),
    z.literal("Provisioning"),
    z.string(),
  ]).describe(
    "Exadata VM cluster on Exascale Infrastructure provisioning state",
  ).nullish(),
  "lifecycleState": z.string().describe("CloudVmCluster lifecycle state")
    .nullish(),
  "vnetId": z.string().describe("VNET for network connectivity").nullish(),
  "subnetId": z.string().describe("Client subnet").nullish(),
  "dataCollectionOptions": DataCollectionOptions.describe(
    "Indicates user preferences for the various diagnostic collection options for the VM cluster/Cloud VM cluster/VMBM DBCS.",
  ).nullish(),
  "displayName": z.string().describe("Display Name").nullish(),
  "domain": z.string().describe(
    "A domain name used for the Exadata VM cluster on Exascale Infrastructure",
  ).nullish(),
  "enabledEcpuCount": z.number().int().describe(
    "The number of ECPUs to enable for an Exadata VM cluster on Exascale Infrastructure.",
  ).nullish(),
  "exascaleDbStorageVaultId": z.string().describe(
    "The Azure Resource ID of the Exadata Database Storage Vault.",
  ).nullish(),
  "gridImageOcid": z.string().describe(
    "Grid Setup will be done using this Grid Image OCID. Can be obtained using giMinorVersions API",
  ).nullish(),
  "gridImageType": z.string().describe("The type of Grid Image").nullish(),
  "giVersion": z.string().describe(
    "Oracle Grid Infrastructure (GI) software version",
  ).nullish(),
  "hostname": z.string().describe(
    "The hostname for the  Exadata VM cluster on Exascale Infrastructure.",
  ).nullish(),
  "hostnameV2": z.string().describe(
    "The hostname for the  Exadata VM cluster on Exascale Infrastructure.",
  ).nullish(),
  "licenseModel": z.string().describe(
    "The Oracle license model that applies to the Exadata VM cluster on Exascale Infrastructure. The default is LICENSE_INCLUDED. ",
  ).nullish(),
  "memorySizeInGbs": z.number().int().describe(
    "The memory that you want to be allocated in GBs. Memory is calculated based on 11 GB per VM core reserved.",
  ).nullish(),
  "nodeCount": z.number().int().describe(
    "The number of nodes in the Exadata VM cluster on Exascale Infrastructure.",
  ).nullish(),
  "nsgCidrs": z.array(NsgCidr).describe(
    "CIDR blocks for additional NSG ingress rules. The VNET CIDRs used to provision the VM Cluster will be added by default.",
  ).nullish(),
  "zoneOcid": z.string().describe(
    "The OCID of the zone the Exadata VM cluster on Exascale Infrastructure is associated with.",
  ).nullish(),
  "privateZoneOcid": z.string().describe(
    "The OCID of the zone the Exadata VM cluster on Exascale Infrastructure is associated with.",
  ).nullish(),
  "scanListenerPortTcp": z.number().int().describe(
    "The TCP Single Client Access Name (SCAN) port. The default port is 1521.",
  ).nullish(),
  "scanListenerPortTcpSsl": z.number().int().describe(
    "The TCPS Single Client Access Name (SCAN) port. The default port is 2484.",
  ).nullish(),
  "listenerPort": z.number().int().describe(
    "The port number configured for the listener on the Exadata VM cluster on Exascale Infrastructure.",
  ).nullish(),
  "shape": z.string().describe(
    "The shape of the Exadata VM cluster on Exascale Infrastructure resource",
  ).nullish(),
  "sshPublicKeys": z.array(z.string()).describe(
    "The public key portion of one or more key pairs used for SSH access to the Exadata VM cluster on Exascale Infrastructure.",
  ).nullish(),
  "systemVersion": z.string().describe("Operating system version of the image.")
    .nullish(),
  "timeZone": z.string().describe(
    "The time zone of the Exadata VM cluster on Exascale Infrastructure. For details, see [Exadata Infrastructure Time Zones](/Content/Database/References/timezones.htm).",
  ).nullish(),
  "totalEcpuCount": z.number().int().describe(
    "The number of Total ECPUs for an Exadata VM cluster on Exascale Infrastructure.",
  ).nullish(),
  "vmFileSystemStorage": ExadbVmClusterStorageDetails.describe(
    "Filesystem storage details.",
  ).nullish(),
  "lifecycleDetails": z.string().describe(
    "Additional information about the current lifecycle state.",
  ).nullish(),
  "scanDnsName": z.string().describe(
    "The FQDN of the DNS record for the SCAN IP addresses that are associated with the Exadata VM cluster on Exascale Infrastructure. ",
  ).nullish(),
  "scanDnsNameV2": z.string().describe(
    "The FQDN of the DNS record for the SCAN IP addresses that are associated with the Exadata VM cluster on Exascale Infrastructure. ",
  ).nullish(),
  "scanIpIds": z.array(z.string()).describe(
    "The Single Client Access Name (SCAN) IP addresses associated with the Exadata VM cluster on Exascale Infrastructure. SCAN IP addresses are typically used for load balancing and are not assigned to any interface. Oracle Clusterware directs the requests to the appropriate nodes in the cluster. **Note:** For a single-node DB system, this list is empty.",
  ).nullish(),
  "scanDnsRecordId": z.string().describe(
    "The OCID of the DNS record for the SCAN IP addresses that are associated with the Exadata VM cluster on Exascale Infrastructure.",
  ).nullish(),
  "snapshotFileSystemStorage": ExadbVmClusterStorageDetails.describe(
    "Snapshot filesystem storage details.",
  ).nullish(),
  "totalFileSystemStorage": ExadbVmClusterStorageDetails.describe(
    "Total file system storage details.",
  ).nullish(),
  "vipIds": z.array(z.string()).describe(
    "The virtual IP (VIP) addresses associated with the Exadata VM cluster on Exascale Infrastructure. The Cluster Ready Services (CRS) creates and maintains one VIP address for each node in the Exadata Cloud Service instance to enable failover. If one node fails, the VIP is reassigned to another active node in the cluster. **Note:** For a single-node DB system, this list is empty.",
  ).nullish(),
  "ociUrl": z.string().describe(
    "HTTPS link to OCI resources exposed to Azure Customer via Azure Interface.",
  ).nullish(),
  "iormConfigCache": ExadataIormConfig.describe(
    "iormConfigCache details for Exadata VM cluster on Exascale Infrastructure.",
  ).nullish(),
  "backupSubnetOcid": z.string().describe("Cluster backup subnet ocid")
    .nullish(),
  "subnetOcid": z.string().describe("Cluster subnet ocid").nullish(),
  "shapeAttribute": z.string().describe(
    "The type of Exascale storage used for Exadata VM cluster.",
  ).nullish(),
});

const ExadbVmCluster = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the ExadbVmCluster").nullish(),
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
  "properties": ExadbVmClusterProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
  "zones": z.array(z.string()).describe("The availability zones.").nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": ExadbVmClusterPropertiesCreate.nullish(),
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
    "Name of the exadb-vm-cluster (path parameter exadbVmClusterName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": z.object({
    "clusterName": z.string().describe(
      "The cluster name for Exadata VM cluster on Exascale Infrastructure. The cluster name must begin with an alphabetic character, and may contain hyphens (-). Underscores (_) are not permitted. The cluster name can be no longer than 11 characters and is not case sensitive. Set at create; cannot change.",
    ).nullish(),
    "backupSubnetCidr": z.string().describe(
      "Client OCI backup subnet CIDR, default is 192.168.252.0/22 Set at create; cannot change.",
    ).nullish(),
    "vnetId": z.string().describe(
      "VNET for network connectivity Set at create; cannot change.",
    ).nullish(),
    "subnetId": z.string().describe(
      "Client subnet Set at create; cannot change.",
    ).nullish(),
    "dataCollectionOptions": DataCollectionOptionsInput.describe(
      "Indicates user preferences for the various diagnostic collection options for the VM cluster/Cloud VM cluster/VMBM DBCS. Set at create; cannot change.",
    ).nullish(),
    "displayName": z.string().describe(
      "Display Name Set at create; cannot change.",
    ).nullish(),
    "domain": z.string().describe(
      "A domain name used for the Exadata VM cluster on Exascale Infrastructure Set at create; cannot change.",
    ).nullish(),
    "enabledEcpuCount": z.number().int().describe(
      "The number of ECPUs to enable for an Exadata VM cluster on Exascale Infrastructure. Set at create; cannot change.",
    ).nullish(),
    "exascaleDbStorageVaultId": z.string().describe(
      "The Azure Resource ID of the Exadata Database Storage Vault. Set at create; cannot change.",
    ).nullish(),
    "gridImageOcid": z.string().describe(
      "Grid Setup will be done using this Grid Image OCID. Can be obtained using giMinorVersions API Set at create; cannot change.",
    ).nullish(),
    "hostname": z.string().describe(
      "The hostname for the  Exadata VM cluster on Exascale Infrastructure. Set at create; cannot change.",
    ).nullish(),
    "hostnameV2": z.string().describe(
      "The hostname for the  Exadata VM cluster on Exascale Infrastructure. Set at create; cannot change.",
    ).nullish(),
    "licenseModel": z.string().describe(
      "The Oracle license model that applies to the Exadata VM cluster on Exascale Infrastructure. The default is LICENSE_INCLUDED.  Known values: LicenseIncluded, BringYourOwnLicense. Set at create; cannot change.",
    ).nullish(),
    "nodeCount": z.number().int().describe(
      "The number of nodes in the Exadata VM cluster on Exascale Infrastructure.",
    ).nullish(),
    "nsgCidrs": z.array(NsgCidrInput).describe(
      "CIDR blocks for additional NSG ingress rules. The VNET CIDRs used to provision the VM Cluster will be added by default. Set at create; cannot change.",
    ).nullish(),
    "privateZoneOcid": z.string().describe(
      "The OCID of the zone the Exadata VM cluster on Exascale Infrastructure is associated with. Set at create; cannot change.",
    ).nullish(),
    "scanListenerPortTcp": z.number().int().describe(
      "The TCP Single Client Access Name (SCAN) port. The default port is 1521. Set at create; cannot change.",
    ).nullish(),
    "scanListenerPortTcpSsl": z.number().int().describe(
      "The TCPS Single Client Access Name (SCAN) port. The default port is 2484. Set at create; cannot change.",
    ).nullish(),
    "shape": z.string().describe(
      "The shape of the Exadata VM cluster on Exascale Infrastructure resource Set at create; cannot change.",
    ).nullish(),
    "sshPublicKeys": z.array(z.string()).describe(
      "The public key portion of one or more key pairs used for SSH access to the Exadata VM cluster on Exascale Infrastructure. Set at create; cannot change.",
    ).nullish(),
    "systemVersion": z.string().describe(
      "Operating system version of the image. Set at create; cannot change.",
    ).nullish(),
    "timeZone": z.string().describe(
      "The time zone of the Exadata VM cluster on Exascale Infrastructure. For details, see [Exadata Infrastructure Time Zones](/Content/Database/References/timezones.htm). Set at create; cannot change.",
    ).nullish(),
    "totalEcpuCount": z.number().int().describe(
      "The number of Total ECPUs for an Exadata VM cluster on Exascale Infrastructure. Set at create; cannot change.",
    ).nullish(),
    "vmFileSystemStorage": ExadbVmClusterStorageDetailsInput.describe(
      "Filesystem storage details. Set at create; cannot change.",
    ).nullish(),
    "shapeAttribute": z.string().describe(
      "The type of Exascale storage used for Exadata VM cluster. Known values: SMART_STORAGE, BLOCK_STORAGE. Set at create; cannot change.",
    ).nullish(),
  }).describe("The resource-specific properties for this resource.").nullish(),
  "zones": z.array(z.string()).describe("The availability zones.").nullish(),
});

/** Swamp extension model for Oracle.Database/exadbVmClusters. Registered at `@swamp/azure/oracle-database/exadb-vm-cluster`. */
export const model = {
  type: "@swamp/azure/oracle-database/exadb-vm-cluster",
  version: "2026.12.17.1",
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description: "Oracle.Database/exadbVmClusters as last read from Azure",
      schema: ExadbVmCluster,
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
      description: "A exadb-vm-cluster found by list, named from its ARM ID",
      schema: ExadbVmCluster,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the exadb-vm-cluster, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a ExadbVmCluster",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the exadb-vm-cluster is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update a ExadbVmCluster",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete a ExadbVmCluster",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List exadb-vm-cluster resources; each is stored as an item named from its ARM ID. Operations: listBySubscription, listByResourceGroup.",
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
    "removeVms": {
      description: "Remove VMs from the VM Cluster",
      arguments: z.object({
        "dbNodes": z.array(DbNodeDetailsInput).describe(
          "The list of ExaCS DB nodes for the Exadata VM cluster on Exascale Infrastructure to be removed.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["removeVms"], "removeVms", args, true),
    },
  },
};
