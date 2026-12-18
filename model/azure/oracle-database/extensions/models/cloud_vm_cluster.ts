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

// Auto-generated extension model for @swamp/azure/oracle-database/cloud-vm-cluster
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Oracle.Database/cloudVmClusters.
 *
 * CloudVmCluster resource definition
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Oracle.Database/cloudVmClusters/{cloudvmclustername}",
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
      "2024-10-01-preview",
      "2024-08-01-preview",
      "2024-06-01-preview",
      "2024-06-01",
      "2023-09-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Oracle.Database/cloudVmClusters/{cloudvmclustername}",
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
      "2024-10-01-preview",
      "2024-08-01-preview",
      "2024-06-01-preview",
      "2024-06-01",
      "2023-09-01",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Oracle.Database/cloudVmClusters/{cloudvmclustername}",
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
      "2024-10-01-preview",
      "2024-08-01-preview",
      "2024-06-01-preview",
      "2024-06-01",
      "2023-09-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Oracle.Database/cloudVmClusters/{cloudvmclustername}",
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
      "2024-10-01-preview",
      "2024-08-01-preview",
      "2024-06-01-preview",
      "2024-06-01",
      "2023-09-01",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Oracle.Database/cloudVmClusters",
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
      "2024-10-01-preview",
      "2024-08-01-preview",
      "2024-06-01-preview",
      "2024-06-01",
      "2023-09-01",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Oracle.Database/cloudVmClusters",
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
      "2024-10-01-preview",
      "2024-08-01-preview",
      "2024-06-01-preview",
      "2024-06-01",
      "2023-09-01",
    ],
  },
  "addVms": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Oracle.Database/cloudVmClusters/{cloudvmclustername}/addVms",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "dbServers",
        "wire": "dbServers",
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
      "2024-10-01-preview",
      "2024-08-01-preview",
      "2024-06-01-preview",
      "2024-06-01",
      "2023-09-01",
    ],
  },
  "removeVms": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Oracle.Database/cloudVmClusters/{cloudvmclustername}/removeVms",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "dbServers",
        "wire": "dbServers",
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
      "2024-10-01-preview",
      "2024-08-01-preview",
      "2024-06-01-preview",
      "2024-06-01",
      "2023-09-01",
    ],
  },
  "listPrivateIpAddresses": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Oracle.Database/cloudVmClusters/{cloudvmclustername}/listPrivateIpAddresses",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "subnetId",
        "wire": "subnetId",
      },
      {
        "arg": "vnicId",
        "wire": "vnicId",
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
      "2024-10-01-preview",
      "2024-08-01-preview",
      "2024-06-01-preview",
      "2024-06-01",
      "2023-09-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Oracle.Database",
    "resourceType": "cloudVmClusters",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Oracle.Database/cloudVmClusters/{cloudvmclustername}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "cloudvmclustername": "name",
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
      "2024-10-01-preview",
      "2024-08-01-preview",
      "2024-06-01-preview",
      "2024-06-01",
      "2023-09-01",
    ],
    "fieldVersions": [
      [
        "properties.resourceAnchorId",
        "2026-06-01",
        null,
      ],
      [
        "properties.networkAnchorId",
        "2026-06-01",
        null,
      ],
      [
        "properties.fileSystemConfigurationDetails",
        "2025-03-01",
        null,
      ],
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
        "properties.recoStoragePercentage",
        "2026-06-01",
        null,
      ],
      [
        "properties.sparseStoragePercentage",
        "2026-06-01",
        null,
      ],
      [
        "properties.proximityPlacementGroup",
        "2026-06-01",
        null,
      ],
      [
        "properties.exascaleDbStorageVaultId",
        "2025-09-01",
        null,
      ],
      [
        "properties.isAcceleratedNetworkEnabled",
        "2026-06-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const FileSystemConfigurationDetailsInput = z.object({
  "mountPoint": z.string().describe("Mount path").nullish(),
  "fileSystemSizeGb": z.number().int().describe("Size of the VM").nullish(),
});

const ProximityPlacementGroupInput = z.object({
  "proximityPlacementGroupId": z.string().describe(
    "Proximity placement group ID Set at create; cannot change.",
  ),
  "proximityAnchorId": z.string().describe(
    "Proximity Anchor ID Set at create; cannot change.",
  ).nullish(),
  "entityTypeIntendedToUse": z.string().describe(
    "Entity type intended to use the proximity placement group Known values: CloudExadataInfrastructure, OtherProducts. Set at create; cannot change.",
  ),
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

const CloudVmClusterPropertiesInput = z.object({
  "resourceAnchorId": z.string().describe(
    "Azure Resource Anchor ID Set at create; cannot change.",
  ).nullish(),
  "networkAnchorId": z.string().describe(
    "Azure Network Anchor ID Set at create; cannot change.",
  ).nullish(),
  "storageSizeInGbs": z.number().int().describe(
    "The data disk group size to be allocated in GBs per VM.",
  ).nullish(),
  "fileSystemConfigurationDetails": z.array(FileSystemConfigurationDetailsInput)
    .describe("Array of mount path and size.").nullish(),
  "dataStorageSizeInTbs": z.number().describe(
    "The data disk group size to be allocated in TBs.",
  ).nullish(),
  "dbNodeStorageSizeInGbs": z.number().int().describe(
    "The local node storage to be allocated in GBs.",
  ).nullish(),
  "memorySizeInGbs": z.number().int().describe(
    "The memory to be allocated in GBs.",
  ).nullish(),
  "timeZone": z.string().describe(
    "The time zone of the cloud VM cluster. For details, see [Exadata Infrastructure Time Zones](/Content/Database/References/timezones.htm). Set at create; cannot change.",
  ).nullish(),
  "zoneId": z.string().describe(
    "The OCID of the zone the cloud VM cluster is associated with. Set at create; cannot change.",
  ).nullish(),
  "hostname": z.string().describe(
    "The hostname for the cloud VM cluster. Hostname and domain combined length cannot exceed 112 characters. Set at create; cannot change.",
  ),
  "hostnameV2": z.string().describe(
    "The hostname for the cloud VM cluster. Set at create; cannot change.",
  ),
  "domain": z.string().describe(
    "The domain name for the cloud VM cluster. Set at create; cannot change.",
  ).nullish(),
  "cpuCoreCount": z.number().int().describe(
    "The number of CPU cores enabled on the cloud VM cluster.",
  ),
  "ocpuCount": z.number().describe(
    "The number of OCPU cores to enable on the cloud VM cluster. Only 1 decimal place is allowed for the fractional part.",
  ).nullish(),
  "clusterName": z.string().describe(
    "The cluster name for cloud VM cluster. The cluster name must begin with an alphabetic character, and may contain hyphens (-). Underscores (_) are not permitted. The cluster name can be no longer than 11 characters and is not case sensitive.  Set at create; cannot change.",
  ).nullish(),
  "dataStoragePercentage": z.number().int().describe(
    "The percentage assigned to DATA storage (user data and database files). The remaining percentage is assigned to RECO storage (database redo logs, archive logs, and recovery manager backups). Accepted values are 35, 40, 60 and 80. The default is 80 percent assigned to DATA storage. See [Storage Configuration](/Content/Database/Concepts/exaoverview.htm#Exadata) in the Exadata documentation for details on the impact of the configuration settings on storage.  Set at create; cannot change.",
  ).nullish(),
  "recoStoragePercentage": z.number().int().describe(
    "The percentage assigned to RECO storage (database redo logs, archive logs, and recovery manager backups). See [Storage Configuration](/Content/Database/Concepts/exaoverview.htm#Exadata) in the Exadata documentation for details on the impact of the configuration settings on storage. Set at create; cannot change.",
  ).nullish(),
  "sparseStoragePercentage": z.number().int().describe(
    "The percentage assigned to SPARSE storage (Exadata snapshots). See [Storage Configuration](/Content/Database/Concepts/exaoverview.htm#Exadata) in the Exadata documentation for details on the impact of the configuration settings on storage. Set at create; cannot change.",
  ).nullish(),
  "isLocalBackupEnabled": z.boolean().describe(
    "If true, database backup on local Exadata storage is configured for the cloud VM cluster. If false, database backup on local Exadata storage is not available in the cloud VM cluster.  Set at create; cannot change.",
  ).nullish(),
  "cloudExadataInfrastructureId": z.string().describe(
    "Cloud Exadata Infrastructure ID Set at create; cannot change.",
  ),
  "proximityPlacementGroup": ProximityPlacementGroupInput.describe(
    "Proximity placement group settings Set at create; cannot change.",
  ).nullish(),
  "isSparseDiskgroupEnabled": z.boolean().describe(
    "If true, sparse disk group is configured for the cloud VM cluster. If false, sparse disk group is not created.  Set at create; cannot change.",
  ).nullish(),
  "systemVersion": z.string().describe(
    "Operating system version of the image. Set at create; cannot change.",
  ).nullish(),
  "sshPublicKeys": z.array(z.string()).describe(
    "The public key portion of one or more key pairs used for SSH access to the cloud VM cluster.",
  ),
  "licenseModel": z.string().describe(
    "The Oracle license model that applies to the cloud VM cluster. The default is LICENSE_INCLUDED.  Known values: LicenseIncluded, BringYourOwnLicense.",
  ).nullish(),
  "scanListenerPortTcp": z.number().int().describe(
    "The TCP Single Client Access Name (SCAN) port. The default port is 1521. Set at create; cannot change.",
  ).nullish(),
  "scanListenerPortTcpSsl": z.number().int().describe(
    "The TCPS Single Client Access Name (SCAN) port. The default port is 2484. Set at create; cannot change.",
  ).nullish(),
  "vnetId": z.string().describe(
    "VNET for network connectivity Set at create; cannot change.",
  ),
  "giVersion": z.string().describe(
    "Oracle Grid Infrastructure (GI) software version Set at create; cannot change.",
  ),
  "subnetId": z.string().describe(
    "Client subnet Set at create; cannot change.",
  ),
  "backupSubnetCidr": z.string().describe(
    "Client OCI backup subnet CIDR, default is 192.168.252.0/22 Set at create; cannot change.",
  ).nullish(),
  "nsgCidrs": z.array(NsgCidrInput).describe(
    "CIDR blocks for additional NSG ingress rules. The VNET CIDRs used to provision the VM Cluster will be added by default. Set at create; cannot change.",
  ).nullish(),
  "dataCollectionOptions": DataCollectionOptionsInput.describe(
    "Indicates user preferences for the various diagnostic collection options for the VM cluster/Cloud VM cluster/VMBM DBCS.",
  ).nullish(),
  "displayName": z.string().describe("Display Name"),
  "computeNodes": z.array(z.string()).describe(
    "The list of compute servers to be added to the cloud VM cluster.",
  ).nullish(),
  "dbServers": z.array(z.string()).describe(
    "The list of DB servers. Set at create; cannot change.",
  ).nullish(),
  "exascaleDbStorageVaultId": z.string().describe(
    "Exadata Database Storage Vault ID Set at create; cannot change.",
  ).nullish(),
  "isAcceleratedNetworkEnabled": z.boolean().describe(
    "Indicates if the Accelerated Networking feature is enabled or disabled for provisioning an Exadata VM cluster. The default value is: false.",
  ).nullish(),
});

const FileSystemConfigurationDetailsCreate: z.ZodType = z.object({
  "mountPoint": z.string().nullish(),
  "fileSystemSizeGb": z.number().int().nullish(),
});

const ProximityPlacementGroupCreate: z.ZodType = z.object({
  "proximityPlacementGroupId": z.string().nullish(),
  "proximityAnchorId": z.string().nullish(),
  "entityTypeIntendedToUse": z.string().nullish(),
});

const PortRangeCreate: z.ZodType = z.object({
  "min": z.number().int().nullish(),
  "max": z.number().int().nullish(),
});

const NsgCidrCreate: z.ZodType = z.object({
  "source": z.string().nullish(),
  "destinationPortRange": PortRangeCreate.nullish(),
});

const DataCollectionOptionsCreate: z.ZodType = z.object({
  "isDiagnosticsEventsEnabled": z.boolean().nullish(),
  "isHealthMonitoringEnabled": z.boolean().nullish(),
  "isIncidentLogsEnabled": z.boolean().nullish(),
});

const CloudVmClusterPropertiesCreate: z.ZodType = z.object({
  "resourceAnchorId": z.string().nullish(),
  "networkAnchorId": z.string().nullish(),
  "storageSizeInGbs": z.number().int().nullish(),
  "fileSystemConfigurationDetails": z.array(
    FileSystemConfigurationDetailsCreate,
  ).nullish(),
  "dataStorageSizeInTbs": z.number().nullish(),
  "dbNodeStorageSizeInGbs": z.number().int().nullish(),
  "memorySizeInGbs": z.number().int().nullish(),
  "timeZone": z.string().nullish(),
  "zoneId": z.string().nullish(),
  "hostname": z.string().nullish(),
  "hostnameV2": z.string().nullish(),
  "domain": z.string().nullish(),
  "cpuCoreCount": z.number().int().nullish(),
  "ocpuCount": z.number().nullish(),
  "clusterName": z.string().nullish(),
  "dataStoragePercentage": z.number().int().nullish(),
  "recoStoragePercentage": z.number().int().nullish(),
  "sparseStoragePercentage": z.number().int().nullish(),
  "isLocalBackupEnabled": z.boolean().nullish(),
  "cloudExadataInfrastructureId": z.string().nullish(),
  "proximityPlacementGroup": ProximityPlacementGroupCreate.nullish(),
  "isSparseDiskgroupEnabled": z.boolean().nullish(),
  "systemVersion": z.string().nullish(),
  "sshPublicKeys": z.array(z.string()).nullish(),
  "licenseModel": z.string().nullish(),
  "scanListenerPortTcp": z.number().int().nullish(),
  "scanListenerPortTcpSsl": z.number().int().nullish(),
  "vnetId": z.string().nullish(),
  "giVersion": z.string().nullish(),
  "subnetId": z.string().nullish(),
  "backupSubnetCidr": z.string().nullish(),
  "nsgCidrs": z.array(NsgCidrCreate).nullish(),
  "dataCollectionOptions": DataCollectionOptionsCreate.nullish(),
  "displayName": z.string().nullish(),
  "computeNodes": z.array(z.string()).nullish(),
  "dbServers": z.array(z.string()).nullish(),
  "exascaleDbStorageVaultId": z.string().nullish(),
  "isAcceleratedNetworkEnabled": z.boolean().nullish(),
});

const FileSystemConfigurationDetailsUpdate: z.ZodType = z.object({
  "mountPoint": z.string().nullish(),
  "fileSystemSizeGb": z.number().int().nullish(),
});

const DataCollectionOptionsUpdate: z.ZodType = z.object({
  "isDiagnosticsEventsEnabled": z.boolean().nullish(),
  "isHealthMonitoringEnabled": z.boolean().nullish(),
  "isIncidentLogsEnabled": z.boolean().nullish(),
});

const ResourceUpdateModelPropertiesUpdate: z.ZodType = z.object({
  "storageSizeInGbs": z.number().int().nullish(),
  "fileSystemConfigurationDetails": z.array(
    FileSystemConfigurationDetailsUpdate,
  ).nullish(),
  "dataStorageSizeInTbs": z.number().nullish(),
  "dbNodeStorageSizeInGbs": z.number().int().nullish(),
  "memorySizeInGbs": z.number().int().nullish(),
  "cpuCoreCount": z.number().int().nullish(),
  "ocpuCount": z.number().nullish(),
  "sshPublicKeys": z.array(z.string()).nullish(),
  "licenseModel": z.string().nullish(),
  "dataCollectionOptions": DataCollectionOptionsUpdate.nullish(),
  "displayName": z.string().nullish(),
  "computeNodes": z.array(z.string()).nullish(),
  "isAcceleratedNetworkEnabled": z.boolean().nullish(),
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

const FileSystemConfigurationDetails = z.looseObject({
  "mountPoint": z.string().describe("Mount path").nullish(),
  "fileSystemSizeGb": z.number().int().describe("Size of the VM").nullish(),
});

const ProximityPlacementGroup = z.looseObject({
  "proximityPlacementGroupId": z.string().describe(
    "Proximity placement group ID",
  ).nullish(),
  "proximityAnchorId": z.string().describe("Proximity Anchor ID").nullish(),
  "entityTypeIntendedToUse": z.string().describe(
    "Entity type intended to use the proximity placement group",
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

const CloudVmClusterProperties = z.looseObject({
  "ocid": z.string().describe("Cloud VM Cluster ocid").nullish(),
  "resourceAnchorId": z.string().describe("Azure Resource Anchor ID").nullish(),
  "networkAnchorId": z.string().describe("Azure Network Anchor ID").nullish(),
  "listenerPort": z.number().int().describe(
    "The port number configured for the listener on the cloud VM cluster.",
  ).nullish(),
  "nodeCount": z.number().int().describe(
    "The number of nodes in the cloud VM cluster. ",
  ).nullish(),
  "storageSizeInGbs": z.number().int().describe(
    "The data disk group size to be allocated in GBs per VM.",
  ).nullish(),
  "fileSystemConfigurationDetails": z.array(FileSystemConfigurationDetails)
    .describe("Array of mount path and size.").nullish(),
  "dataStorageSizeInTbs": z.number().describe(
    "The data disk group size to be allocated in TBs.",
  ).nullish(),
  "dbNodeStorageSizeInGbs": z.number().int().describe(
    "The local node storage to be allocated in GBs.",
  ).nullish(),
  "memorySizeInGbs": z.number().int().describe(
    "The memory to be allocated in GBs.",
  ).nullish(),
  "timeCreated": z.string().describe(
    "The date and time that the cloud VM cluster was created.",
  ).nullish(),
  "lifecycleDetails": z.string().describe(
    "Additional information about the current lifecycle state.",
  ).nullish(),
  "timeZone": z.string().describe(
    "The time zone of the cloud VM cluster. For details, see [Exadata Infrastructure Time Zones](/Content/Database/References/timezones.htm).",
  ).nullish(),
  "zoneId": z.string().describe(
    "The OCID of the zone the cloud VM cluster is associated with.",
  ).nullish(),
  "hostname": z.string().describe(
    "The hostname for the cloud VM cluster. Hostname and domain combined length cannot exceed 112 characters.",
  ).nullish(),
  "hostnameV2": z.string().describe("The hostname for the cloud VM cluster.")
    .nullish(),
  "domain": z.string().describe("The domain name for the cloud VM cluster.")
    .nullish(),
  "cpuCoreCount": z.number().int().describe(
    "The number of CPU cores enabled on the cloud VM cluster.",
  ).nullish(),
  "ocpuCount": z.number().describe(
    "The number of OCPU cores to enable on the cloud VM cluster. Only 1 decimal place is allowed for the fractional part.",
  ).nullish(),
  "clusterName": z.string().describe(
    "The cluster name for cloud VM cluster. The cluster name must begin with an alphabetic character, and may contain hyphens (-). Underscores (_) are not permitted. The cluster name can be no longer than 11 characters and is not case sensitive. ",
  ).nullish(),
  "dataStoragePercentage": z.number().int().describe(
    "The percentage assigned to DATA storage (user data and database files). The remaining percentage is assigned to RECO storage (database redo logs, archive logs, and recovery manager backups). Accepted values are 35, 40, 60 and 80. The default is 80 percent assigned to DATA storage. See [Storage Configuration](/Content/Database/Concepts/exaoverview.htm#Exadata) in the Exadata documentation for details on the impact of the configuration settings on storage. ",
  ).nullish(),
  "recoStoragePercentage": z.number().int().describe(
    "The percentage assigned to RECO storage (database redo logs, archive logs, and recovery manager backups). See [Storage Configuration](/Content/Database/Concepts/exaoverview.htm#Exadata) in the Exadata documentation for details on the impact of the configuration settings on storage.",
  ).nullish(),
  "sparseStoragePercentage": z.number().int().describe(
    "The percentage assigned to SPARSE storage (Exadata snapshots). See [Storage Configuration](/Content/Database/Concepts/exaoverview.htm#Exadata) in the Exadata documentation for details on the impact of the configuration settings on storage.",
  ).nullish(),
  "isLocalBackupEnabled": z.boolean().describe(
    "If true, database backup on local Exadata storage is configured for the cloud VM cluster. If false, database backup on local Exadata storage is not available in the cloud VM cluster. ",
  ).nullish(),
  "cloudExadataInfrastructureId": z.string().describe(
    "Cloud Exadata Infrastructure ID",
  ).nullish(),
  "proximityPlacementGroup": ProximityPlacementGroup.describe(
    "Proximity placement group settings",
  ).nullish(),
  "isSparseDiskgroupEnabled": z.boolean().describe(
    "If true, sparse disk group is configured for the cloud VM cluster. If false, sparse disk group is not created. ",
  ).nullish(),
  "systemVersion": z.string().describe("Operating system version of the image.")
    .nullish(),
  "sshPublicKeys": z.array(z.string()).describe(
    "The public key portion of one or more key pairs used for SSH access to the cloud VM cluster.",
  ).nullish(),
  "licenseModel": z.string().describe(
    "The Oracle license model that applies to the cloud VM cluster. The default is LICENSE_INCLUDED. ",
  ).nullish(),
  "diskRedundancy": z.string().describe(
    "The type of redundancy configured for the cloud Vm cluster. NORMAL is 2-way redundancy. HIGH is 3-way redundancy. ",
  ).nullish(),
  "scanIpIds": z.array(z.string()).describe(
    "The Single Client Access Name (SCAN) IP addresses associated with the cloud VM cluster. SCAN IP addresses are typically used for load balancing and are not assigned to any interface. Oracle Clusterware directs the requests to the appropriate nodes in the cluster. **Note:** For a single-node DB system, this list is empty.",
  ).nullish(),
  "vipIds": z.array(z.string()).describe(
    "The virtual IP (VIP) addresses associated with the cloud VM cluster. The Cluster Ready Services (CRS) creates and maintains one VIP address for each node in the Exadata Cloud Service instance to enable failover. If one node fails, the VIP is reassigned to another active node in the cluster. **Note:** For a single-node DB system, this list is empty.",
  ).nullish(),
  "scanDnsName": z.string().describe(
    "The FQDN of the DNS record for the SCAN IP addresses that are associated with the cloud VM cluster. ",
  ).nullish(),
  "scanDnsNameV2": z.string().describe(
    "The FQDN of the DNS record for the SCAN IP addresses that are associated with the cloud VM cluster. ",
  ).nullish(),
  "scanListenerPortTcp": z.number().int().describe(
    "The TCP Single Client Access Name (SCAN) port. The default port is 1521.",
  ).nullish(),
  "scanListenerPortTcpSsl": z.number().int().describe(
    "The TCPS Single Client Access Name (SCAN) port. The default port is 2484.",
  ).nullish(),
  "scanDnsRecordId": z.string().describe(
    "The OCID of the DNS record for the SCAN IP addresses that are associated with the cloud VM cluster.",
  ).nullish(),
  "shape": z.string().describe(
    "The model name of the Exadata hardware running the cloud VM cluster.",
  ).nullish(),
  "provisioningState": z.union([
    z.string(),
    z.literal("Provisioning"),
    z.string(),
  ]).describe("CloudVmCluster provisioning state").nullish(),
  "lifecycleState": z.string().describe("CloudVmCluster lifecycle state")
    .nullish(),
  "vnetId": z.string().describe("VNET for network connectivity").nullish(),
  "giVersion": z.string().describe(
    "Oracle Grid Infrastructure (GI) software version",
  ).nullish(),
  "ociUrl": z.string().describe(
    "HTTPS link to OCI resources exposed to Azure Customer via Azure Interface.",
  ).nullish(),
  "nsgUrl": z.string().describe(
    "HTTPS link to OCI Network Security Group exposed to Azure Customer via the Azure Interface.",
  ).nullish(),
  "subnetId": z.string().describe("Client subnet").nullish(),
  "backupSubnetCidr": z.string().describe(
    "Client OCI backup subnet CIDR, default is 192.168.252.0/22",
  ).nullish(),
  "nsgCidrs": z.array(NsgCidr).describe(
    "CIDR blocks for additional NSG ingress rules. The VNET CIDRs used to provision the VM Cluster will be added by default.",
  ).nullish(),
  "dataCollectionOptions": DataCollectionOptions.describe(
    "Indicates user preferences for the various diagnostic collection options for the VM cluster/Cloud VM cluster/VMBM DBCS.",
  ).nullish(),
  "displayName": z.string().describe("Display Name").nullish(),
  "computeNodes": z.array(z.string()).describe(
    "The list of compute servers to be added to the cloud VM cluster.",
  ).nullish(),
  "iormConfigCache": ExadataIormConfig.describe(
    "iormConfigCache details for cloud VM cluster.",
  ).nullish(),
  "lastUpdateHistoryEntryId": z.string().describe(
    "The OCID of the last maintenance update history entry.",
  ).nullish(),
  "dbServers": z.array(z.string()).describe("The list of DB servers.")
    .nullish(),
  "compartmentId": z.string().describe("Cluster compartmentId").nullish(),
  "subnetOcid": z.string().describe("Cluster subnet ocid").nullish(),
  "computeModel": z.string().describe("The compute model of the VM Cluster.")
    .nullish(),
  "exascaleDbStorageVaultId": z.string().describe(
    "Exadata Database Storage Vault ID",
  ).nullish(),
  "storageManagementType": z.string().describe(
    "Specifies whether the type of storage management for the VM cluster is ASM or Exascale.",
  ).nullish(),
  "isAcceleratedNetworkEnabled": z.boolean().describe(
    "Indicates if the Accelerated Networking feature is enabled or disabled for provisioning an Exadata VM cluster. The default value is: false.",
  ).nullish(),
});

const CloudVmCluster = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("CloudVmCluster name").nullish(),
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
  "properties": CloudVmClusterProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": CloudVmClusterPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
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
    "Name of the cloud-vm-cluster (path parameter cloudvmclustername).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": z.object({
    "resourceAnchorId": z.string().describe(
      "Azure Resource Anchor ID Set at create; cannot change.",
    ).nullish(),
    "networkAnchorId": z.string().describe(
      "Azure Network Anchor ID Set at create; cannot change.",
    ).nullish(),
    "storageSizeInGbs": z.number().int().describe(
      "The data disk group size to be allocated in GBs per VM.",
    ).nullish(),
    "fileSystemConfigurationDetails": z.array(
      FileSystemConfigurationDetailsInput,
    ).describe("Array of mount path and size.").nullish(),
    "dataStorageSizeInTbs": z.number().describe(
      "The data disk group size to be allocated in TBs.",
    ).nullish(),
    "dbNodeStorageSizeInGbs": z.number().int().describe(
      "The local node storage to be allocated in GBs.",
    ).nullish(),
    "memorySizeInGbs": z.number().int().describe(
      "The memory to be allocated in GBs.",
    ).nullish(),
    "timeZone": z.string().describe(
      "The time zone of the cloud VM cluster. For details, see [Exadata Infrastructure Time Zones](/Content/Database/References/timezones.htm). Set at create; cannot change.",
    ).nullish(),
    "zoneId": z.string().describe(
      "The OCID of the zone the cloud VM cluster is associated with. Set at create; cannot change.",
    ).nullish(),
    "hostname": z.string().describe(
      "The hostname for the cloud VM cluster. Hostname and domain combined length cannot exceed 112 characters. Set at create; cannot change.",
    ).nullish(),
    "hostnameV2": z.string().describe(
      "The hostname for the cloud VM cluster. Set at create; cannot change.",
    ).nullish(),
    "domain": z.string().describe(
      "The domain name for the cloud VM cluster. Set at create; cannot change.",
    ).nullish(),
    "cpuCoreCount": z.number().int().describe(
      "The number of CPU cores enabled on the cloud VM cluster.",
    ).nullish(),
    "ocpuCount": z.number().describe(
      "The number of OCPU cores to enable on the cloud VM cluster. Only 1 decimal place is allowed for the fractional part.",
    ).nullish(),
    "clusterName": z.string().describe(
      "The cluster name for cloud VM cluster. The cluster name must begin with an alphabetic character, and may contain hyphens (-). Underscores (_) are not permitted. The cluster name can be no longer than 11 characters and is not case sensitive.  Set at create; cannot change.",
    ).nullish(),
    "dataStoragePercentage": z.number().int().describe(
      "The percentage assigned to DATA storage (user data and database files). The remaining percentage is assigned to RECO storage (database redo logs, archive logs, and recovery manager backups). Accepted values are 35, 40, 60 and 80. The default is 80 percent assigned to DATA storage. See [Storage Configuration](/Content/Database/Concepts/exaoverview.htm#Exadata) in the Exadata documentation for details on the impact of the configuration settings on storage.  Set at create; cannot change.",
    ).nullish(),
    "recoStoragePercentage": z.number().int().describe(
      "The percentage assigned to RECO storage (database redo logs, archive logs, and recovery manager backups). See [Storage Configuration](/Content/Database/Concepts/exaoverview.htm#Exadata) in the Exadata documentation for details on the impact of the configuration settings on storage. Set at create; cannot change.",
    ).nullish(),
    "sparseStoragePercentage": z.number().int().describe(
      "The percentage assigned to SPARSE storage (Exadata snapshots). See [Storage Configuration](/Content/Database/Concepts/exaoverview.htm#Exadata) in the Exadata documentation for details on the impact of the configuration settings on storage. Set at create; cannot change.",
    ).nullish(),
    "isLocalBackupEnabled": z.boolean().describe(
      "If true, database backup on local Exadata storage is configured for the cloud VM cluster. If false, database backup on local Exadata storage is not available in the cloud VM cluster.  Set at create; cannot change.",
    ).nullish(),
    "cloudExadataInfrastructureId": z.string().describe(
      "Cloud Exadata Infrastructure ID Set at create; cannot change.",
    ).nullish(),
    "proximityPlacementGroup": ProximityPlacementGroupInput.describe(
      "Proximity placement group settings Set at create; cannot change.",
    ).nullish(),
    "isSparseDiskgroupEnabled": z.boolean().describe(
      "If true, sparse disk group is configured for the cloud VM cluster. If false, sparse disk group is not created.  Set at create; cannot change.",
    ).nullish(),
    "systemVersion": z.string().describe(
      "Operating system version of the image. Set at create; cannot change.",
    ).nullish(),
    "sshPublicKeys": z.array(z.string()).describe(
      "The public key portion of one or more key pairs used for SSH access to the cloud VM cluster.",
    ).nullish(),
    "licenseModel": z.string().describe(
      "The Oracle license model that applies to the cloud VM cluster. The default is LICENSE_INCLUDED.  Known values: LicenseIncluded, BringYourOwnLicense.",
    ).nullish(),
    "scanListenerPortTcp": z.number().int().describe(
      "The TCP Single Client Access Name (SCAN) port. The default port is 1521. Set at create; cannot change.",
    ).nullish(),
    "scanListenerPortTcpSsl": z.number().int().describe(
      "The TCPS Single Client Access Name (SCAN) port. The default port is 2484. Set at create; cannot change.",
    ).nullish(),
    "vnetId": z.string().describe(
      "VNET for network connectivity Set at create; cannot change.",
    ).nullish(),
    "giVersion": z.string().describe(
      "Oracle Grid Infrastructure (GI) software version Set at create; cannot change.",
    ).nullish(),
    "subnetId": z.string().describe(
      "Client subnet Set at create; cannot change.",
    ).nullish(),
    "backupSubnetCidr": z.string().describe(
      "Client OCI backup subnet CIDR, default is 192.168.252.0/22 Set at create; cannot change.",
    ).nullish(),
    "nsgCidrs": z.array(NsgCidrInput).describe(
      "CIDR blocks for additional NSG ingress rules. The VNET CIDRs used to provision the VM Cluster will be added by default. Set at create; cannot change.",
    ).nullish(),
    "dataCollectionOptions": DataCollectionOptionsInput.describe(
      "Indicates user preferences for the various diagnostic collection options for the VM cluster/Cloud VM cluster/VMBM DBCS.",
    ).nullish(),
    "displayName": z.string().describe("Display Name").nullish(),
    "computeNodes": z.array(z.string()).describe(
      "The list of compute servers to be added to the cloud VM cluster.",
    ).nullish(),
    "dbServers": z.array(z.string()).describe(
      "The list of DB servers. Set at create; cannot change.",
    ).nullish(),
    "exascaleDbStorageVaultId": z.string().describe(
      "Exadata Database Storage Vault ID Set at create; cannot change.",
    ).nullish(),
    "isAcceleratedNetworkEnabled": z.boolean().describe(
      "Indicates if the Accelerated Networking feature is enabled or disabled for provisioning an Exadata VM cluster. The default value is: false.",
    ).nullish(),
  }).describe("The resource-specific properties for this resource.").nullish(),
});

/** Swamp extension model for Oracle.Database/cloudVmClusters. Registered at `@swamp/azure/oracle-database/cloud-vm-cluster`. */
export const model = {
  type: "@swamp/azure/oracle-database/cloud-vm-cluster",
  version: "2026.12.17.1",
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description: "Oracle.Database/cloudVmClusters as last read from Azure",
      schema: CloudVmCluster,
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
      description: "A cloud-vm-cluster found by list, named from its ARM ID",
      schema: CloudVmCluster,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the cloud-vm-cluster, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a CloudVmCluster",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the cloud-vm-cluster is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update a CloudVmCluster",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete a CloudVmCluster",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List cloud-vm-cluster resources; each is stored as an item named from its ARM ID. Operations: listBySubscription, listByResourceGroup.",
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
    "addVms": {
      description: "Add VMs to the VM Cluster",
      arguments: z.object({
        "dbServers": z.array(z.string()).describe("Db servers ocids").nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["addVms"], "addVms", args, true),
    },
    "removeVms": {
      description: "Remove VMs from the VM Cluster",
      arguments: z.object({
        "dbServers": z.array(z.string()).describe("Db servers ocids").nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["removeVms"], "removeVms", args, true),
    },
    "listPrivateIpAddresses": {
      description: "List Private IP Addresses by the provided filter",
      arguments: z.object({
        "subnetId": z.string().describe("Subnet OCID").nullish(),
        "vnicId": z.string().describe("VCN OCID").nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listPrivateIpAddresses"],
          "listPrivateIpAddresses",
          args,
          false,
        ),
    },
  },
};
