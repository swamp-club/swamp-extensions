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

// Auto-generated extension model for @swamp/azure/gcpconnector/sql-admin-instance
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.GcpConnector/sqlAdminInstances.
 *
 * A Microsoft.GcpConnector resource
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.GcpConnector/sqlAdminInstances/{name}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2027-01-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.GcpConnector/sqlAdminInstances/{name}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2027-01-01",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.GcpConnector/sqlAdminInstances/{name}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2027-01-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.GcpConnector/sqlAdminInstances/{name}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2027-01-01",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.GcpConnector/sqlAdminInstances",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2027-01-01",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.GcpConnector/sqlAdminInstances",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2027-01-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.GcpConnector",
    "resourceType": "sqlAdminInstances",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.GcpConnector/sqlAdminInstances/{name}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "name": "name",
    },
    "knownApiVersions": [
      "2027-01-01",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const DiskEncryptionConfigurationInput = z.object({
  "kmsKeyName": z.string().describe("KMS key resource name.").nullish(),
  "kind": z.string().describe("This is always sql#diskEncryptionConfiguration.")
    .nullish(),
});

const DiskEncryptionStatusInput = z.object({
  "kmsKeyVersionName": z.string().describe(
    "KMS key version used to encrypt the Cloud SQL instance.",
  ).nullish(),
  "kind": z.string().describe("This is always sql#diskEncryptionStatus.")
    .nullish(),
});

const IpMappingInput = z.object({
  "ipAddress": z.string().describe("The IP address assigned.").nullish(),
  "timeToRetire": z.string().describe(
    "The due time for this IP to be retired in RFC 3339 format.",
  ).nullish(),
  "type": z.string().describe(
    "The type of this IP address. Known values: SQL_IP_ADDRESS_TYPE_UNSPECIFIED, PRIMARY, OUTGOING, PRIVATE, MIGRATED_1ST_GEN.",
  ).nullish(),
});

const OnPremisesConfigurationInput = z.object({
  "caCertificate": z.string().describe(
    "PEM representation of the trusted CA's x509 certificate.",
  ).nullish(),
  "clientCertificate": z.string().describe(
    "PEM representation of the replica's x509 certificate.",
  ).nullish(),
  "clientKey": z.string().meta({ sensitive: true }).describe(
    "PEM representation of the replica's private key.",
  ).nullish(),
  "dumpFilePath": z.string().describe(
    "The dump file to create the Cloud SQL replica.",
  ).nullish(),
  "hostPort": z.string().describe(
    "The host and port of the on-premises instance in host:port format.",
  ).nullish(),
  "kind": z.string().describe("This is always sql#onPremisesConfiguration.")
    .nullish(),
  "password": z.string().meta({ sensitive: true }).describe(
    "The password for connecting to on-premises instance.",
  ).nullish(),
  "username": z.string().describe(
    "The username for connecting to on-premises instance.",
  ).nullish(),
});

const MySqlReplicaConfigurationInput = z.object({
  "caCertificate": z.string().describe(
    "PEM representation of the trusted CA's x509 certificate.",
  ).nullish(),
  "clientCertificate": z.string().describe(
    "PEM representation of the replica's x509 certificate.",
  ).nullish(),
  "clientKey": z.string().meta({ sensitive: true }).describe(
    "PEM representation of the replica's private key.",
  ).nullish(),
  "connectRetryInterval": z.number().int().describe(
    "Seconds to wait between connect retries.",
  ).nullish(),
  "dumpFilePath": z.string().describe(
    "Path to a SQL dump file in Google Cloud Storage.",
  ).nullish(),
  "kind": z.string().describe("This is always sql#mysqlReplicaConfiguration.")
    .nullish(),
  "masterHeartbeatPeriod": z.string().describe(
    "Interval in milliseconds between replication heartbeats.",
  ).nullish(),
  "password": z.string().meta({ sensitive: true }).describe(
    "The password for the replication connection.",
  ).nullish(),
  "sslCipher": z.string().describe(
    "A list of permissible ciphers to use for SSL encryption.",
  ).nullish(),
  "username": z.string().describe(
    "The username for the replication connection.",
  ).nullish(),
  "verifyServerCertificate": z.boolean().describe(
    "Whether or not to check the primary instance's Common Name value.",
  ).nullish(),
});

const ReplicaConfigurationInput = z.object({
  "failoverTarget": z.boolean().describe(
    "Whether this replica can be used as a failover target.",
  ).nullish(),
  "kind": z.string().describe("This is always sql#replicaConfiguration.")
    .nullish(),
  "mysqlReplicaConfiguration": MySqlReplicaConfigurationInput.describe(
    "MySQL specific configuration when replicating from a MySQL primary instance.",
  ).nullish(),
});

const SqlScheduledMaintenanceInput = z.object({
  "canDefer": z.boolean().describe(
    "If the scheduled maintenance can be deferred.",
  ).nullish(),
  "canReschedule": z.boolean().describe(
    "If the scheduled maintenance can be rescheduled.",
  ).nullish(),
  "startTime": z.string().describe(
    "The start time of any upcoming scheduled maintenance for this instance.",
  ).nullish(),
});

const SslCertInput = z.object({
  "cert": z.string().describe("PEM representation of the X.509 certificate.")
    .nullish(),
  "certSerialNumber": z.string().describe(
    "Serial number, as extracted from the certificate.",
  ).nullish(),
  "commonName": z.string().describe(
    "User supplied name. Constrained to [a-zA-Z.-_ ]+.",
  ).nullish(),
  "createTime": z.string().describe(
    "The time when the certificate was created in RFC 3339 format.",
  ).nullish(),
  "expirationTime": z.string().describe(
    "The time when the certificate expires in RFC 3339 format.",
  ).nullish(),
  "instance": z.string().describe("Name of the database instance.").nullish(),
  "kind": z.string().describe("This is always sql#sslCert.").nullish(),
  "selfLink": z.string().describe("The URI of this resource.").nullish(),
  "sha1Fingerprint": z.string().describe(
    "SHA-1 fingerprint of the certificate.",
  ).nullish(),
});

const SqlActiveDirectoryConfigInput = z.object({
  "domain": z.string().describe("The name of the domain directory.").nullish(),
  "kind": z.string().describe("This is always sql#activeDirectoryConfig.")
    .nullish(),
});

const BackupRetentionSettingsInput = z.object({
  "retainedBackups": z.number().int().describe(
    "Number of backup runs to retain.",
  ).nullish(),
  "retentionUnit": z.string().describe(
    "The unit that 'retainedBackups' represents. Known values: RETENTION_UNIT_UNSPECIFIED, COUNT.",
  ).nullish(),
});

const BackupConfigurationInput = z.object({
  "backupRetentionSettings": BackupRetentionSettingsInput.describe(
    "Backup retention settings.",
  ).nullish(),
  "enabled": z.boolean().describe("Whether backup configuration is enabled.")
    .nullish(),
  "kind": z.string().describe("This is always sql#backupConfiguration.")
    .nullish(),
  "location": z.string().describe("Location of the backup.").nullish(),
  "pointInTimeRecoveryEnabled": z.boolean().describe(
    "True if Point-in-time recovery is enabled.",
  ).nullish(),
  "replicationLogArchivingEnabled": z.boolean().describe(
    "Reserved for future use.",
  ).nullish(),
  "startTime": z.string().describe(
    "Start time for the daily backup configuration in UTC timezone.",
  ).nullish(),
  "transactionLogRetentionDays": z.number().int().describe(
    "The number of days of transaction logs we retain for point in time restore.",
  ).nullish(),
});

const DatabaseFlagsInput = z.object({
  "name": z.string().describe("The name of the flag.").nullish(),
  "value": z.string().describe("The value of the flag.").nullish(),
});

const AclEntryInput = z.object({
  "expirationTime": z.string().describe(
    "The time when this access control entry expires in RFC 3339 format.",
  ).nullish(),
  "kind": z.string().describe("This is always sql#aclEntry.").nullish(),
  "name": z.string().describe("A label to identify this entry.").nullish(),
  "value": z.string().describe(
    "The allowlisted value for the access control list.",
  ).nullish(),
});

const IpConfigurationInput = z.object({
  "allocatedIpRange": z.string().describe(
    "The name of the allocated IP range for the private IP Cloud SQL instance.",
  ).nullish(),
  "authorizedNetworks": z.array(AclEntryInput).describe(
    "The list of external networks that are allowed to connect to the instance using the IP.",
  ).nullish(),
  "ipv4Enabled": z.boolean().describe(
    "Whether the instance is assigned a public IP address or not.",
  ).nullish(),
  "privateNetwork": z.string().describe(
    "The resource link for the VPC network from which the Cloud SQL instance is accessible for private IP.",
  ).nullish(),
  "requireSsl": z.boolean().describe(
    "Whether SSL connections over IP are enforced or not.",
  ).nullish(),
});

const LocationPreferenceInput = z.object({
  "followGaeApplication": z.string().describe(
    "The App Engine application to follow.",
  ).nullish(),
  "kind": z.string().describe("This is always sql#locationPreference.")
    .nullish(),
  "secondaryZone": z.string().describe(
    "The preferred Compute Engine zone for the secondary/failover.",
  ).nullish(),
  "zone": z.string().describe(
    "The preferred Compute Engine zone for the instance.",
  ).nullish(),
});

const MaintenanceWindowInput = z.object({
  "day": z.number().int().describe("Day of week (1-7), starting on Monday.")
    .nullish(),
  "hour": z.number().int().describe("Hour of day (0-23).").nullish(),
  "kind": z.string().describe("This is always sql#maintenanceWindow.")
    .nullish(),
  "updateTrack": z.string().describe(
    "Maintenance timing setting. Known values: SQL_UPDATE_TRACK_UNSPECIFIED, canary, stable, week5.",
  ).nullish(),
});

const SettingsInput = z.object({
  "activationPolicy": z.string().describe(
    "The activation policy specifies when the instance is activated. Known values: SQL_ACTIVATION_POLICY_UNSPECIFIED, ALWAYS, NEVER, ON_DEMAND.",
  ).nullish(),
  "activeDirectoryConfig": SqlActiveDirectoryConfigInput.describe(
    "Active Directory configuration.",
  ).nullish(),
  "authorizedGaeApplications": z.array(z.string()).describe(
    "The App Engine app IDs that can access this instance.",
  ).nullish(),
  "availabilityType": z.string().describe(
    "Availability type. Known values: SQL_AVAILABILITY_TYPE_UNSPECIFIED, ZONAL, REGIONAL.",
  ).nullish(),
  "backupConfiguration": BackupConfigurationInput.describe(
    "Database instance backup configuration.",
  ).nullish(),
  "collation": z.string().describe("The name of server Instance collation.")
    .nullish(),
  "crashSafeReplicationEnabled": z.boolean().describe(
    "Configuration specific to read replicas replication.",
  ).nullish(),
  "dataDiskSizeGb": z.string().describe("The size of data disk, in GB.")
    .nullish(),
  "dataDiskType": z.string().describe(
    "The type of data disk. Known values: SQL_DATA_DISK_TYPE_UNSPECIFIED, PD_SSD, PD_HDD, OBSOLETE_LOCAL_SSD, HYPERDISK_BALANCED.",
  ).nullish(),
  "databaseFlags": z.array(DatabaseFlagsInput).describe(
    "The database flags passed to the instance at startup.",
  ).nullish(),
  "ipConfiguration": IpConfigurationInput.describe(
    "The default IAM policy for new databases created in the instance.",
  ).nullish(),
  "kind": z.string().describe("This is always sql#settings.").nullish(),
  "locationPreference": LocationPreferenceInput.describe(
    "The location preference for the instance.",
  ).nullish(),
  "maintenanceWindow": MaintenanceWindowInput.describe(
    "Maintenance window for the instance.",
  ).nullish(),
  "pricingPlan": z.string().describe(
    "The pricing plan for this instance. Known values: SQL_PRICING_PLAN_UNSPECIFIED, PACKAGE, PER_USE.",
  ).nullish(),
  "replicationType": z.string().describe(
    "The type of replication this instance uses. Known values: SQL_REPLICATION_TYPE_UNSPECIFIED, SYNCHRONOUS, ASYNCHRONOUS.",
  ).nullish(),
  "settingsVersion": z.string().describe("The version of instance settings.")
    .nullish(),
  "storageAutoResize": z.boolean().describe(
    "Configuration to increase storage size automatically.",
  ).nullish(),
  "storageAutoResizeLimit": z.string().describe(
    "The maximum size to which storage capacity can be automatically increased.",
  ).nullish(),
  "tier": z.string().describe("The tier of service for this instance.")
    .nullish(),
  "userLabels": z.record(z.string(), z.string().nullable()).describe(
    "User-provided labels, represented as a dictionary.",
  ).nullish(),
  "version": z.number().int().describe("The version of instance settings.")
    .nullish(),
});

const AvailableDatabaseVersionInput = z.object({
  "version": z.string().describe("The database engine version.").nullish(),
  "supportedEditions": z.array(z.string()).describe(
    "List of database editions supported.",
  ).nullish(),
});

const PoolNodeConfigInput = z.object({
  "id": z.string().describe("The ID of the node.").nullish(),
  "name": z.string().describe("The name of the node.").nullish(),
  "zone": z.string().describe("The zone where the node is located.").nullish(),
  "state": z.string().describe(
    "Current state of the node. Known values: SQL_INSTANCE_STATE_UNSPECIFIED, RUNNABLE, SUSPENDED, PENDING_DELETE, PENDING_CREATE, MAINTENANCE, FAILED, ONLINE_MAINTENANCE, REPAIRING.",
  ).nullish(),
  "ipAddress": z.string().describe("IP address of the node.").nullish(),
});

const DnsNameMappingInput = z.object({
  "name": z.string().describe("The DNS record name.").nullish(),
  "type": z.string().describe("The type of DNS record.").nullish(),
  "value": z.string().describe("The value of the DNS record.").nullish(),
});

const SqlOutOfDiskReportInput = z.object({
  "sqlMinRecommendedIncreaseSizeGb": z.number().int().describe(
    "Minimum recommended increase size in GB.",
  ).nullish(),
  "sqlOutOfDiskState": z.string().describe(
    "Current out of disk state. Known values: SQL_OUT_OF_DISK_STATE_UNSPECIFIED, NORMAL, SOFT_SHUTDOWN.",
  ).nullish(),
});

const ReplicationClusterInput = z.object({
  "clusterId": z.string().describe("ID of the replication cluster.").nullish(),
  "status": z.string().describe("Status of the replication cluster.").nullish(),
  "leaderInstanceName": z.string().describe("Name of the leader instance.")
    .nullish(),
});

const GeminiInstanceConfigInput = z.object({
  "tier": z.string().describe("The tier of the Gemini instance.").nullish(),
  "configVersion": z.string().describe("Version of the configuration.")
    .nullish(),
});

const GcpSqlAdminInstancePropertiesInput = z.object({
  "backendType": z.string().describe(
    "FIRST_GEN: First Generation instance. V1 is a legacy version and should not be used for new instances.",
  ).nullish(),
  "connectionName": z.string().describe(
    "Connection name of the Cloud SQL instance used in connection strings.",
  ).nullish(),
  "createTime": z.string().describe(
    "The time when the instance was created in RFC 3339 format.",
  ).nullish(),
  "databaseVersion": z.string().describe(
    "The database engine type and version.",
  ).nullish(),
  "diskEncryptionConfiguration": DiskEncryptionConfigurationInput.describe(
    "Disk encryption configuration specific to an instance.",
  ).nullish(),
  "diskEncryptionStatus": DiskEncryptionStatusInput.describe(
    "Disk encryption status specific to an instance.",
  ).nullish(),
  "etag": z.string().describe(
    "This field is deprecated and will be removed from a future version of the API.",
  ).nullish(),
  "failoverReplica": z.object({
    "available": z.boolean().describe(
      "The availability status of the failover replica. A false status indicates that the failover replica is out of sync. The primary instance can only failover to the failover replica when the status is true.",
    ).nullish(),
    "name": z.string().describe(
      "The name of the failover replica. This property is applicable only if the instance has a failover replica.",
    ).nullish(),
  }).describe("The name and status of the failover replica.").nullish(),
  "gceZone": z.string().describe(
    "The Compute Engine zone that the instance is serving from.",
  ).nullish(),
  "instanceType": z.string().describe("The instance type.").nullish(),
  "ipAddresses": z.array(IpMappingInput).describe(
    "The assigned IP addresses for the instance.",
  ).nullish(),
  "ipv6Address": z.string().describe(
    "The IPv6 address assigned to the instance.",
  ).nullish(),
  "kind": z.string().describe("This is always sql#instance.").nullish(),
  "masterInstanceName": z.string().describe(
    "The name of the instance which will act as primary in the replication setup.",
  ).nullish(),
  "maxDiskSize": z.string().describe("The maximum disk size in bytes.")
    .nullish(),
  "name": z.string().describe("Name of the Cloud SQL instance.").nullish(),
  "onPremisesConfiguration": OnPremisesConfigurationInput.describe(
    "The on-premises instance configuration.",
  ).nullish(),
  "project": z.string().describe(
    "The project ID of the project containing the Cloud SQL instance.",
  ).nullish(),
  "region": z.string().describe("The geographical region.").nullish(),
  "replicaConfiguration": ReplicaConfigurationInput.describe(
    "The replica configuration.",
  ).nullish(),
  "replicaNames": z.array(z.string()).describe("The replicas of the instance.")
    .nullish(),
  "rootPassword": z.string().meta({ sensitive: true }).describe(
    "Initial root password.",
  ).nullish(),
  "satisfiesPzs": z.boolean().describe(
    "The status indicating if instance satisfies physical zone separation.",
  ).nullish(),
  "scheduledMaintenance": SqlScheduledMaintenanceInput.describe(
    "The scheduled maintenance for the instance.",
  ).nullish(),
  "secondaryGceZone": z.string().describe(
    "The Compute Engine zone that the failover instance is currently serving from.",
  ).nullish(),
  "selfLink": z.string().describe("The URI of this resource.").nullish(),
  "serverCaCert": SslCertInput.describe(
    "The server CA certificate used to connect to the instance via SSL.",
  ).nullish(),
  "serviceAccountEmailAddress": z.string().describe(
    "The service account email address assigned to the instance.",
  ).nullish(),
  "settings": SettingsInput.describe("The settings for the instance.")
    .nullish(),
  "state": z.string().describe(
    "The current serving state of the Cloud SQL instance.",
  ).nullish(),
  "suspensionReason": z.array(z.string()).describe(
    "If the instance state is SUSPENDED, the reason for the suspension.",
  ).nullish(),
  "databaseInstalledVersion": z.string().describe(
    "The database engine version currently installed on the instance.",
  ).nullish(),
  "currentDiskSize": z.string().describe(
    "The current disk size of the instance in bytes.",
  ).nullish(),
  "availableMaintenanceVersions": z.array(z.string()).describe(
    "List of maintenance versions available for this instance.",
  ).nullish(),
  "maintenanceVersion": z.string().describe(
    "The current software version on the instance.",
  ).nullish(),
  "upgradableDatabaseVersions": z.array(AvailableDatabaseVersionInput).describe(
    "List of database versions to which this instance could be upgraded.",
  ).nullish(),
  "nodes": z.array(PoolNodeConfigInput).describe(
    "List of nodes in the instance.",
  ).nullish(),
  "dnsNames": z.array(DnsNameMappingInput).describe(
    "List of DNS mappings configured for the instance.",
  ).nullish(),
  "outOfDiskReport": SqlOutOfDiskReportInput.describe(
    "Report for out of disk conditions.",
  ).nullish(),
  "sqlNetworkArchitecture": z.string().describe(
    "The network architecture of the instance.",
  ).nullish(),
  "pscServiceAttachmentLink": z.string().describe(
    "PSC service attachment link.",
  ).nullish(),
  "dnsName": z.string().describe("DNS name of the instance.").nullish(),
  "primaryDnsName": z.string().describe("Primary DNS name of the instance.")
    .nullish(),
  "writeEndpoint": z.string().describe("Write endpoint for the instance.")
    .nullish(),
  "replicationCluster": ReplicationClusterInput.describe(
    "Replication cluster configuration.",
  ).nullish(),
  "geminiConfig": GeminiInstanceConfigInput.describe(
    "Gemini instance configuration.",
  ).nullish(),
  "switchTransactionLogsToCloudStorageEnabled": z.boolean().describe(
    "Whether transaction logs switch to cloud storage is enabled.",
  ).nullish(),
  "nodeCount": z.number().int().describe("Number of nodes in the instance.")
    .nullish(),
});

const SQLAdminInstancePropertiesInput = z.object({
  "gcpProperties": GcpSqlAdminInstancePropertiesInput.describe("GCP Properties")
    .nullish(),
  "publicCloudConnectorsResourceId": z.string().describe(
    "Public Cloud Connectors Resource ID",
  ).nullish(),
  "gcpProjectNumber": z.string().describe("GCP Project Number").nullish(),
  "gcpProjectId": z.string().describe("GCP Project Id").nullish(),
  "resourceName": z.string().describe(
    "Fully qualified resource name of the GCP resource",
  ).nullish(),
  "publicCloudResourceName": z.string().describe("Public Cloud Resource Name")
    .nullish(),
  "gcpSourceSchema": z.string().describe("GCP Source Schema").nullish(),
  "gcpRegion": z.string().describe("GCP Region").nullish(),
  "gcpTags": z.record(z.string(), z.string().nullable()).describe("GCP Tags")
    .nullish(),
});

const DiskEncryptionConfigurationCreate: z.ZodType = z.object({
  "kmsKeyName": z.string().nullish(),
  "kind": z.string().nullish(),
});

const DiskEncryptionStatusCreate: z.ZodType = z.object({
  "kmsKeyVersionName": z.string().nullish(),
  "kind": z.string().nullish(),
});

const IpMappingCreate: z.ZodType = z.object({
  "ipAddress": z.string().nullish(),
  "timeToRetire": z.string().nullish(),
  "type": z.string().nullish(),
});

const OnPremisesConfigurationCreate: z.ZodType = z.object({
  "caCertificate": z.string().nullish(),
  "clientCertificate": z.string().nullish(),
  "clientKey": z.string().nullish(),
  "dumpFilePath": z.string().nullish(),
  "hostPort": z.string().nullish(),
  "kind": z.string().nullish(),
  "password": z.string().nullish(),
  "username": z.string().nullish(),
});

const MySqlReplicaConfigurationCreate: z.ZodType = z.object({
  "caCertificate": z.string().nullish(),
  "clientCertificate": z.string().nullish(),
  "clientKey": z.string().nullish(),
  "connectRetryInterval": z.number().int().nullish(),
  "dumpFilePath": z.string().nullish(),
  "kind": z.string().nullish(),
  "masterHeartbeatPeriod": z.string().nullish(),
  "password": z.string().nullish(),
  "sslCipher": z.string().nullish(),
  "username": z.string().nullish(),
  "verifyServerCertificate": z.boolean().nullish(),
});

const ReplicaConfigurationCreate: z.ZodType = z.object({
  "failoverTarget": z.boolean().nullish(),
  "kind": z.string().nullish(),
  "mysqlReplicaConfiguration": MySqlReplicaConfigurationCreate.nullish(),
});

const SqlScheduledMaintenanceCreate: z.ZodType = z.object({
  "canDefer": z.boolean().nullish(),
  "canReschedule": z.boolean().nullish(),
  "startTime": z.string().nullish(),
});

const SslCertCreate: z.ZodType = z.object({
  "cert": z.string().nullish(),
  "certSerialNumber": z.string().nullish(),
  "commonName": z.string().nullish(),
  "createTime": z.string().nullish(),
  "expirationTime": z.string().nullish(),
  "instance": z.string().nullish(),
  "kind": z.string().nullish(),
  "selfLink": z.string().nullish(),
  "sha1Fingerprint": z.string().nullish(),
});

const SqlActiveDirectoryConfigCreate: z.ZodType = z.object({
  "domain": z.string().nullish(),
  "kind": z.string().nullish(),
});

const BackupRetentionSettingsCreate: z.ZodType = z.object({
  "retainedBackups": z.number().int().nullish(),
  "retentionUnit": z.string().nullish(),
});

const BackupConfigurationCreate: z.ZodType = z.object({
  "backupRetentionSettings": BackupRetentionSettingsCreate.nullish(),
  "enabled": z.boolean().nullish(),
  "kind": z.string().nullish(),
  "location": z.string().nullish(),
  "pointInTimeRecoveryEnabled": z.boolean().nullish(),
  "replicationLogArchivingEnabled": z.boolean().nullish(),
  "startTime": z.string().nullish(),
  "transactionLogRetentionDays": z.number().int().nullish(),
});

const DatabaseFlagsCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "value": z.string().nullish(),
});

const AclEntryCreate: z.ZodType = z.object({
  "expirationTime": z.string().nullish(),
  "kind": z.string().nullish(),
  "name": z.string().nullish(),
  "value": z.string().nullish(),
});

const IpConfigurationCreate: z.ZodType = z.object({
  "allocatedIpRange": z.string().nullish(),
  "authorizedNetworks": z.array(AclEntryCreate).nullish(),
  "ipv4Enabled": z.boolean().nullish(),
  "privateNetwork": z.string().nullish(),
  "requireSsl": z.boolean().nullish(),
});

const LocationPreferenceCreate: z.ZodType = z.object({
  "followGaeApplication": z.string().nullish(),
  "kind": z.string().nullish(),
  "secondaryZone": z.string().nullish(),
  "zone": z.string().nullish(),
});

const MaintenanceWindowCreate: z.ZodType = z.object({
  "day": z.number().int().nullish(),
  "hour": z.number().int().nullish(),
  "kind": z.string().nullish(),
  "updateTrack": z.string().nullish(),
});

const SettingsCreate: z.ZodType = z.object({
  "activationPolicy": z.string().nullish(),
  "activeDirectoryConfig": SqlActiveDirectoryConfigCreate.nullish(),
  "authorizedGaeApplications": z.array(z.string()).nullish(),
  "availabilityType": z.string().nullish(),
  "backupConfiguration": BackupConfigurationCreate.nullish(),
  "collation": z.string().nullish(),
  "crashSafeReplicationEnabled": z.boolean().nullish(),
  "dataDiskSizeGb": z.string().nullish(),
  "dataDiskType": z.string().nullish(),
  "databaseFlags": z.array(DatabaseFlagsCreate).nullish(),
  "ipConfiguration": IpConfigurationCreate.nullish(),
  "kind": z.string().nullish(),
  "locationPreference": LocationPreferenceCreate.nullish(),
  "maintenanceWindow": MaintenanceWindowCreate.nullish(),
  "pricingPlan": z.string().nullish(),
  "replicationType": z.string().nullish(),
  "settingsVersion": z.string().nullish(),
  "storageAutoResize": z.boolean().nullish(),
  "storageAutoResizeLimit": z.string().nullish(),
  "tier": z.string().nullish(),
  "userLabels": z.record(z.string(), z.string().nullable()).nullish(),
  "version": z.number().int().nullish(),
});

const AvailableDatabaseVersionCreate: z.ZodType = z.object({
  "version": z.string().nullish(),
  "supportedEditions": z.array(z.string()).nullish(),
});

const PoolNodeConfigCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "name": z.string().nullish(),
  "zone": z.string().nullish(),
  "state": z.string().nullish(),
  "ipAddress": z.string().nullish(),
});

const DnsNameMappingCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "type": z.string().nullish(),
  "value": z.string().nullish(),
});

const SqlOutOfDiskReportCreate: z.ZodType = z.object({
  "sqlMinRecommendedIncreaseSizeGb": z.number().int().nullish(),
  "sqlOutOfDiskState": z.string().nullish(),
});

const ReplicationClusterCreate: z.ZodType = z.object({
  "clusterId": z.string().nullish(),
  "status": z.string().nullish(),
  "leaderInstanceName": z.string().nullish(),
});

const GeminiInstanceConfigCreate: z.ZodType = z.object({
  "tier": z.string().nullish(),
  "configVersion": z.string().nullish(),
});

const GcpSqlAdminInstancePropertiesCreate: z.ZodType = z.object({
  "backendType": z.string().nullish(),
  "connectionName": z.string().nullish(),
  "createTime": z.string().nullish(),
  "databaseVersion": z.string().nullish(),
  "diskEncryptionConfiguration": DiskEncryptionConfigurationCreate.nullish(),
  "diskEncryptionStatus": DiskEncryptionStatusCreate.nullish(),
  "etag": z.string().nullish(),
  "failoverReplica": z.object({
    "available": z.boolean().nullish(),
    "name": z.string().nullish(),
  }).nullish(),
  "gceZone": z.string().nullish(),
  "instanceType": z.string().nullish(),
  "ipAddresses": z.array(IpMappingCreate).nullish(),
  "ipv6Address": z.string().nullish(),
  "kind": z.string().nullish(),
  "masterInstanceName": z.string().nullish(),
  "maxDiskSize": z.string().nullish(),
  "name": z.string().nullish(),
  "onPremisesConfiguration": OnPremisesConfigurationCreate.nullish(),
  "project": z.string().nullish(),
  "region": z.string().nullish(),
  "replicaConfiguration": ReplicaConfigurationCreate.nullish(),
  "replicaNames": z.array(z.string()).nullish(),
  "rootPassword": z.string().nullish(),
  "satisfiesPzs": z.boolean().nullish(),
  "scheduledMaintenance": SqlScheduledMaintenanceCreate.nullish(),
  "secondaryGceZone": z.string().nullish(),
  "selfLink": z.string().nullish(),
  "serverCaCert": SslCertCreate.nullish(),
  "serviceAccountEmailAddress": z.string().nullish(),
  "settings": SettingsCreate.nullish(),
  "state": z.string().nullish(),
  "suspensionReason": z.array(z.string()).nullish(),
  "databaseInstalledVersion": z.string().nullish(),
  "currentDiskSize": z.string().nullish(),
  "availableMaintenanceVersions": z.array(z.string()).nullish(),
  "maintenanceVersion": z.string().nullish(),
  "upgradableDatabaseVersions": z.array(AvailableDatabaseVersionCreate)
    .nullish(),
  "nodes": z.array(PoolNodeConfigCreate).nullish(),
  "dnsNames": z.array(DnsNameMappingCreate).nullish(),
  "outOfDiskReport": SqlOutOfDiskReportCreate.nullish(),
  "sqlNetworkArchitecture": z.string().nullish(),
  "pscServiceAttachmentLink": z.string().nullish(),
  "dnsName": z.string().nullish(),
  "primaryDnsName": z.string().nullish(),
  "writeEndpoint": z.string().nullish(),
  "replicationCluster": ReplicationClusterCreate.nullish(),
  "geminiConfig": GeminiInstanceConfigCreate.nullish(),
  "switchTransactionLogsToCloudStorageEnabled": z.boolean().nullish(),
  "nodeCount": z.number().int().nullish(),
});

const SQLAdminInstancePropertiesCreate: z.ZodType = z.object({
  "gcpProperties": GcpSqlAdminInstancePropertiesCreate.nullish(),
  "publicCloudConnectorsResourceId": z.string().nullish(),
  "gcpProjectNumber": z.string().nullish(),
  "gcpProjectId": z.string().nullish(),
  "resourceName": z.string().nullish(),
  "publicCloudResourceName": z.string().nullish(),
  "gcpSourceSchema": z.string().nullish(),
  "gcpRegion": z.string().nullish(),
  "gcpTags": z.record(z.string(), z.string().nullable()).nullish(),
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

const DiskEncryptionConfiguration = z.looseObject({
  "kmsKeyName": z.string().describe("KMS key resource name.").nullish(),
  "kind": z.string().describe("This is always sql#diskEncryptionConfiguration.")
    .nullish(),
});

const DiskEncryptionStatus = z.looseObject({
  "kmsKeyVersionName": z.string().describe(
    "KMS key version used to encrypt the Cloud SQL instance.",
  ).nullish(),
  "kind": z.string().describe("This is always sql#diskEncryptionStatus.")
    .nullish(),
});

const IpMapping = z.looseObject({
  "ipAddress": z.string().describe("The IP address assigned.").nullish(),
  "timeToRetire": z.string().describe(
    "The due time for this IP to be retired in RFC 3339 format.",
  ).nullish(),
  "type": z.string().describe("The type of this IP address.").nullish(),
});

const OnPremisesConfiguration = z.looseObject({
  "caCertificate": z.string().describe(
    "PEM representation of the trusted CA's x509 certificate.",
  ).nullish(),
  "clientCertificate": z.string().describe(
    "PEM representation of the replica's x509 certificate.",
  ).nullish(),
  "clientKey": z.string().meta({ sensitive: true }).describe(
    "PEM representation of the replica's private key.",
  ).nullish(),
  "dumpFilePath": z.string().describe(
    "The dump file to create the Cloud SQL replica.",
  ).nullish(),
  "hostPort": z.string().describe(
    "The host and port of the on-premises instance in host:port format.",
  ).nullish(),
  "kind": z.string().describe("This is always sql#onPremisesConfiguration.")
    .nullish(),
  "password": z.string().meta({ sensitive: true }).describe(
    "The password for connecting to on-premises instance.",
  ).nullish(),
  "username": z.string().describe(
    "The username for connecting to on-premises instance.",
  ).nullish(),
});

const MySqlReplicaConfiguration = z.looseObject({
  "caCertificate": z.string().describe(
    "PEM representation of the trusted CA's x509 certificate.",
  ).nullish(),
  "clientCertificate": z.string().describe(
    "PEM representation of the replica's x509 certificate.",
  ).nullish(),
  "clientKey": z.string().meta({ sensitive: true }).describe(
    "PEM representation of the replica's private key.",
  ).nullish(),
  "connectRetryInterval": z.number().int().describe(
    "Seconds to wait between connect retries.",
  ).nullish(),
  "dumpFilePath": z.string().describe(
    "Path to a SQL dump file in Google Cloud Storage.",
  ).nullish(),
  "kind": z.string().describe("This is always sql#mysqlReplicaConfiguration.")
    .nullish(),
  "masterHeartbeatPeriod": z.string().describe(
    "Interval in milliseconds between replication heartbeats.",
  ).nullish(),
  "password": z.string().meta({ sensitive: true }).describe(
    "The password for the replication connection.",
  ).nullish(),
  "sslCipher": z.string().describe(
    "A list of permissible ciphers to use for SSL encryption.",
  ).nullish(),
  "username": z.string().describe(
    "The username for the replication connection.",
  ).nullish(),
  "verifyServerCertificate": z.boolean().describe(
    "Whether or not to check the primary instance's Common Name value.",
  ).nullish(),
});

const ReplicaConfiguration = z.looseObject({
  "failoverTarget": z.boolean().describe(
    "Whether this replica can be used as a failover target.",
  ).nullish(),
  "kind": z.string().describe("This is always sql#replicaConfiguration.")
    .nullish(),
  "mysqlReplicaConfiguration": MySqlReplicaConfiguration.describe(
    "MySQL specific configuration when replicating from a MySQL primary instance.",
  ).nullish(),
});

const SqlScheduledMaintenance = z.looseObject({
  "canDefer": z.boolean().describe(
    "If the scheduled maintenance can be deferred.",
  ).nullish(),
  "canReschedule": z.boolean().describe(
    "If the scheduled maintenance can be rescheduled.",
  ).nullish(),
  "startTime": z.string().describe(
    "The start time of any upcoming scheduled maintenance for this instance.",
  ).nullish(),
});

const SslCert = z.looseObject({
  "cert": z.string().describe("PEM representation of the X.509 certificate.")
    .nullish(),
  "certSerialNumber": z.string().describe(
    "Serial number, as extracted from the certificate.",
  ).nullish(),
  "commonName": z.string().describe(
    "User supplied name. Constrained to [a-zA-Z.-_ ]+.",
  ).nullish(),
  "createTime": z.string().describe(
    "The time when the certificate was created in RFC 3339 format.",
  ).nullish(),
  "expirationTime": z.string().describe(
    "The time when the certificate expires in RFC 3339 format.",
  ).nullish(),
  "instance": z.string().describe("Name of the database instance.").nullish(),
  "kind": z.string().describe("This is always sql#sslCert.").nullish(),
  "selfLink": z.string().describe("The URI of this resource.").nullish(),
  "sha1Fingerprint": z.string().describe(
    "SHA-1 fingerprint of the certificate.",
  ).nullish(),
});

const SqlActiveDirectoryConfig = z.looseObject({
  "domain": z.string().describe("The name of the domain directory.").nullish(),
  "kind": z.string().describe("This is always sql#activeDirectoryConfig.")
    .nullish(),
});

const BackupRetentionSettings = z.looseObject({
  "retainedBackups": z.number().int().describe(
    "Number of backup runs to retain.",
  ).nullish(),
  "retentionUnit": z.string().describe(
    "The unit that 'retainedBackups' represents.",
  ).nullish(),
});

const BackupConfiguration = z.looseObject({
  "backupRetentionSettings": BackupRetentionSettings.describe(
    "Backup retention settings.",
  ).nullish(),
  "enabled": z.boolean().describe("Whether backup configuration is enabled.")
    .nullish(),
  "kind": z.string().describe("This is always sql#backupConfiguration.")
    .nullish(),
  "location": z.string().describe("Location of the backup.").nullish(),
  "pointInTimeRecoveryEnabled": z.boolean().describe(
    "True if Point-in-time recovery is enabled.",
  ).nullish(),
  "replicationLogArchivingEnabled": z.boolean().describe(
    "Reserved for future use.",
  ).nullish(),
  "startTime": z.string().describe(
    "Start time for the daily backup configuration in UTC timezone.",
  ).nullish(),
  "transactionLogRetentionDays": z.number().int().describe(
    "The number of days of transaction logs we retain for point in time restore.",
  ).nullish(),
});

const DatabaseFlags = z.looseObject({
  "name": z.string().describe("The name of the flag.").nullish(),
  "value": z.string().describe("The value of the flag.").nullish(),
});

const AclEntry = z.looseObject({
  "expirationTime": z.string().describe(
    "The time when this access control entry expires in RFC 3339 format.",
  ).nullish(),
  "kind": z.string().describe("This is always sql#aclEntry.").nullish(),
  "name": z.string().describe("A label to identify this entry.").nullish(),
  "value": z.string().describe(
    "The allowlisted value for the access control list.",
  ).nullish(),
});

const IpConfiguration = z.looseObject({
  "allocatedIpRange": z.string().describe(
    "The name of the allocated IP range for the private IP Cloud SQL instance.",
  ).nullish(),
  "authorizedNetworks": z.array(AclEntry).describe(
    "The list of external networks that are allowed to connect to the instance using the IP.",
  ).nullish(),
  "ipv4Enabled": z.boolean().describe(
    "Whether the instance is assigned a public IP address or not.",
  ).nullish(),
  "privateNetwork": z.string().describe(
    "The resource link for the VPC network from which the Cloud SQL instance is accessible for private IP.",
  ).nullish(),
  "requireSsl": z.boolean().describe(
    "Whether SSL connections over IP are enforced or not.",
  ).nullish(),
});

const LocationPreference = z.looseObject({
  "followGaeApplication": z.string().describe(
    "The App Engine application to follow.",
  ).nullish(),
  "kind": z.string().describe("This is always sql#locationPreference.")
    .nullish(),
  "secondaryZone": z.string().describe(
    "The preferred Compute Engine zone for the secondary/failover.",
  ).nullish(),
  "zone": z.string().describe(
    "The preferred Compute Engine zone for the instance.",
  ).nullish(),
});

const MaintenanceWindow = z.looseObject({
  "day": z.number().int().describe("Day of week (1-7), starting on Monday.")
    .nullish(),
  "hour": z.number().int().describe("Hour of day (0-23).").nullish(),
  "kind": z.string().describe("This is always sql#maintenanceWindow.")
    .nullish(),
  "updateTrack": z.string().describe("Maintenance timing setting.").nullish(),
});

const Settings = z.looseObject({
  "activationPolicy": z.string().describe(
    "The activation policy specifies when the instance is activated.",
  ).nullish(),
  "activeDirectoryConfig": SqlActiveDirectoryConfig.describe(
    "Active Directory configuration.",
  ).nullish(),
  "authorizedGaeApplications": z.array(z.string()).describe(
    "The App Engine app IDs that can access this instance.",
  ).nullish(),
  "availabilityType": z.string().describe("Availability type.").nullish(),
  "backupConfiguration": BackupConfiguration.describe(
    "Database instance backup configuration.",
  ).nullish(),
  "collation": z.string().describe("The name of server Instance collation.")
    .nullish(),
  "crashSafeReplicationEnabled": z.boolean().describe(
    "Configuration specific to read replicas replication.",
  ).nullish(),
  "dataDiskSizeGb": z.string().describe("The size of data disk, in GB.")
    .nullish(),
  "dataDiskType": z.string().describe("The type of data disk.").nullish(),
  "databaseFlags": z.array(DatabaseFlags).describe(
    "The database flags passed to the instance at startup.",
  ).nullish(),
  "ipConfiguration": IpConfiguration.describe(
    "The default IAM policy for new databases created in the instance.",
  ).nullish(),
  "kind": z.string().describe("This is always sql#settings.").nullish(),
  "locationPreference": LocationPreference.describe(
    "The location preference for the instance.",
  ).nullish(),
  "maintenanceWindow": MaintenanceWindow.describe(
    "Maintenance window for the instance.",
  ).nullish(),
  "pricingPlan": z.string().describe("The pricing plan for this instance.")
    .nullish(),
  "replicationType": z.string().describe(
    "The type of replication this instance uses.",
  ).nullish(),
  "settingsVersion": z.string().describe("The version of instance settings.")
    .nullish(),
  "storageAutoResize": z.boolean().describe(
    "Configuration to increase storage size automatically.",
  ).nullish(),
  "storageAutoResizeLimit": z.string().describe(
    "The maximum size to which storage capacity can be automatically increased.",
  ).nullish(),
  "tier": z.string().describe("The tier of service for this instance.")
    .nullish(),
  "userLabels": z.record(z.string(), z.string().nullable()).describe(
    "User-provided labels, represented as a dictionary.",
  ).nullish(),
  "version": z.number().int().describe("The version of instance settings.")
    .nullish(),
});

const AvailableDatabaseVersion = z.looseObject({
  "version": z.string().describe("The database engine version.").nullish(),
  "supportedEditions": z.array(z.string()).describe(
    "List of database editions supported.",
  ).nullish(),
});

const PoolNodeConfig = z.looseObject({
  "id": z.string().describe("The ID of the node.").nullish(),
  "name": z.string().describe("The name of the node.").nullish(),
  "zone": z.string().describe("The zone where the node is located.").nullish(),
  "state": z.string().describe("Current state of the node.").nullish(),
  "ipAddress": z.string().describe("IP address of the node.").nullish(),
});

const DnsNameMapping = z.looseObject({
  "name": z.string().describe("The DNS record name.").nullish(),
  "type": z.string().describe("The type of DNS record.").nullish(),
  "value": z.string().describe("The value of the DNS record.").nullish(),
});

const SqlOutOfDiskReport = z.looseObject({
  "sqlMinRecommendedIncreaseSizeGb": z.number().int().describe(
    "Minimum recommended increase size in GB.",
  ).nullish(),
  "sqlOutOfDiskState": z.string().describe("Current out of disk state.")
    .nullish(),
});

const ReplicationCluster = z.looseObject({
  "clusterId": z.string().describe("ID of the replication cluster.").nullish(),
  "status": z.string().describe("Status of the replication cluster.").nullish(),
  "leaderInstanceName": z.string().describe("Name of the leader instance.")
    .nullish(),
});

const GeminiInstanceConfig = z.looseObject({
  "tier": z.string().describe("The tier of the Gemini instance.").nullish(),
  "configVersion": z.string().describe("Version of the configuration.")
    .nullish(),
});

const GcpSqlAdminInstanceProperties = z.looseObject({
  "backendType": z.string().describe(
    "FIRST_GEN: First Generation instance. V1 is a legacy version and should not be used for new instances.",
  ).nullish(),
  "connectionName": z.string().describe(
    "Connection name of the Cloud SQL instance used in connection strings.",
  ).nullish(),
  "createTime": z.string().describe(
    "The time when the instance was created in RFC 3339 format.",
  ).nullish(),
  "databaseVersion": z.string().describe(
    "The database engine type and version.",
  ).nullish(),
  "diskEncryptionConfiguration": DiskEncryptionConfiguration.describe(
    "Disk encryption configuration specific to an instance.",
  ).nullish(),
  "diskEncryptionStatus": DiskEncryptionStatus.describe(
    "Disk encryption status specific to an instance.",
  ).nullish(),
  "etag": z.string().describe(
    "This field is deprecated and will be removed from a future version of the API.",
  ).nullish(),
  "failoverReplica": z.looseObject({
    "available": z.boolean().describe(
      "The availability status of the failover replica. A false status indicates that the failover replica is out of sync. The primary instance can only failover to the failover replica when the status is true.",
    ).nullish(),
    "name": z.string().describe(
      "The name of the failover replica. This property is applicable only if the instance has a failover replica.",
    ).nullish(),
  }).describe("The name and status of the failover replica.").nullish(),
  "gceZone": z.string().describe(
    "The Compute Engine zone that the instance is serving from.",
  ).nullish(),
  "instanceType": z.string().describe("The instance type.").nullish(),
  "ipAddresses": z.array(IpMapping).describe(
    "The assigned IP addresses for the instance.",
  ).nullish(),
  "ipv6Address": z.string().describe(
    "The IPv6 address assigned to the instance.",
  ).nullish(),
  "kind": z.string().describe("This is always sql#instance.").nullish(),
  "masterInstanceName": z.string().describe(
    "The name of the instance which will act as primary in the replication setup.",
  ).nullish(),
  "maxDiskSize": z.string().describe("The maximum disk size in bytes.")
    .nullish(),
  "name": z.string().describe("Name of the Cloud SQL instance.").nullish(),
  "onPremisesConfiguration": OnPremisesConfiguration.describe(
    "The on-premises instance configuration.",
  ).nullish(),
  "project": z.string().describe(
    "The project ID of the project containing the Cloud SQL instance.",
  ).nullish(),
  "region": z.string().describe("The geographical region.").nullish(),
  "replicaConfiguration": ReplicaConfiguration.describe(
    "The replica configuration.",
  ).nullish(),
  "replicaNames": z.array(z.string()).describe("The replicas of the instance.")
    .nullish(),
  "rootPassword": z.string().meta({ sensitive: true }).describe(
    "Initial root password.",
  ).nullish(),
  "satisfiesPzs": z.boolean().describe(
    "The status indicating if instance satisfies physical zone separation.",
  ).nullish(),
  "scheduledMaintenance": SqlScheduledMaintenance.describe(
    "The scheduled maintenance for the instance.",
  ).nullish(),
  "secondaryGceZone": z.string().describe(
    "The Compute Engine zone that the failover instance is currently serving from.",
  ).nullish(),
  "selfLink": z.string().describe("The URI of this resource.").nullish(),
  "serverCaCert": SslCert.describe(
    "The server CA certificate used to connect to the instance via SSL.",
  ).nullish(),
  "serviceAccountEmailAddress": z.string().describe(
    "The service account email address assigned to the instance.",
  ).nullish(),
  "settings": Settings.describe("The settings for the instance.").nullish(),
  "state": z.string().describe(
    "The current serving state of the Cloud SQL instance.",
  ).nullish(),
  "suspensionReason": z.array(z.string()).describe(
    "If the instance state is SUSPENDED, the reason for the suspension.",
  ).nullish(),
  "databaseInstalledVersion": z.string().describe(
    "The database engine version currently installed on the instance.",
  ).nullish(),
  "currentDiskSize": z.string().describe(
    "The current disk size of the instance in bytes.",
  ).nullish(),
  "availableMaintenanceVersions": z.array(z.string()).describe(
    "List of maintenance versions available for this instance.",
  ).nullish(),
  "maintenanceVersion": z.string().describe(
    "The current software version on the instance.",
  ).nullish(),
  "upgradableDatabaseVersions": z.array(AvailableDatabaseVersion).describe(
    "List of database versions to which this instance could be upgraded.",
  ).nullish(),
  "nodes": z.array(PoolNodeConfig).describe("List of nodes in the instance.")
    .nullish(),
  "dnsNames": z.array(DnsNameMapping).describe(
    "List of DNS mappings configured for the instance.",
  ).nullish(),
  "outOfDiskReport": SqlOutOfDiskReport.describe(
    "Report for out of disk conditions.",
  ).nullish(),
  "sqlNetworkArchitecture": z.string().describe(
    "The network architecture of the instance.",
  ).nullish(),
  "pscServiceAttachmentLink": z.string().describe(
    "PSC service attachment link.",
  ).nullish(),
  "dnsName": z.string().describe("DNS name of the instance.").nullish(),
  "primaryDnsName": z.string().describe("Primary DNS name of the instance.")
    .nullish(),
  "writeEndpoint": z.string().describe("Write endpoint for the instance.")
    .nullish(),
  "replicationCluster": ReplicationCluster.describe(
    "Replication cluster configuration.",
  ).nullish(),
  "geminiConfig": GeminiInstanceConfig.describe(
    "Gemini instance configuration.",
  ).nullish(),
  "switchTransactionLogsToCloudStorageEnabled": z.boolean().describe(
    "Whether transaction logs switch to cloud storage is enabled.",
  ).nullish(),
  "nodeCount": z.number().int().describe("Number of nodes in the instance.")
    .nullish(),
});

const SQLAdminInstanceProperties = z.looseObject({
  "gcpProperties": GcpSqlAdminInstanceProperties.describe("GCP Properties")
    .nullish(),
  "publicCloudConnectorsResourceId": z.string().describe(
    "Public Cloud Connectors Resource ID",
  ).nullish(),
  "gcpProjectNumber": z.string().describe("GCP Project Number").nullish(),
  "gcpProjectId": z.string().describe("GCP Project Id").nullish(),
  "resourceName": z.string().describe(
    "Fully qualified resource name of the GCP resource",
  ).nullish(),
  "publicCloudResourceName": z.string().describe("Public Cloud Resource Name")
    .nullish(),
  "gcpSourceSchema": z.string().describe("GCP Source Schema").nullish(),
  "gcpRegion": z.string().describe("GCP Region").nullish(),
  "gcpTags": z.record(z.string(), z.string().nullable()).describe("GCP Tags")
    .nullish(),
  "provisioningState": z.union([
    z.string(),
    z.literal("Provisioning"),
    z.literal("Updating"),
    z.literal("Deleting"),
    z.literal("Accepted"),
    z.string(),
  ]).describe("The status of the last operation.").nullish(),
});

const SQLAdminInstance = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Name of SQLAdminInstance").nullish(),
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
  "properties": SQLAdminInstanceProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": SQLAdminInstancePropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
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
    "Name of the sql-admin-instance (path parameter name).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": SQLAdminInstancePropertiesInput.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.GcpConnector/sqlAdminInstances. Registered at `@swamp/azure/gcpconnector/sql-admin-instance`. */
export const model = {
  type: "@swamp/azure/gcpconnector/sql-admin-instance",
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
        "Microsoft.GcpConnector/sqlAdminInstances as last read from Azure",
      schema: SQLAdminInstance,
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
      description: "A sql-admin-instance found by list, named from its ARM ID",
      schema: SQLAdminInstance,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the sql-admin-instance, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a SQLAdminInstance",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the sql-admin-instance is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update a SQLAdminInstance",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete a SQLAdminInstance",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List sql-admin-instance resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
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
  },
};
