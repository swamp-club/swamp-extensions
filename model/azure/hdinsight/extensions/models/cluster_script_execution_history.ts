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

// Auto-generated extension model for @swamp/azure/hdinsight/cluster-script-execution-history
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.HDInsight/clusters/scriptExecutionHistory.
 *
 * The HDInsight cluster.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HDInsight/clusters/{clusterName}/scriptExecutionHistory/{scriptExecutionId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-01-15-preview",
      "2024-08-01-preview",
      "2023-08-15-preview",
      "2023-04-15-preview",
      "2021-06-01",
      "2018-06-01-preview",
      "2015-03-01-preview",
    ],
  },
  "list:listByCluster": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HDInsight/clusters/{clusterName}/scriptExecutionHistory",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-08-01-preview",
      "2023-08-15-preview",
      "2023-04-15-preview",
      "2021-06-01",
      "2018-06-01-preview",
      "2015-03-01-preview",
    ],
  },
  "promote": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HDInsight/clusters/{clusterName}/scriptExecutionHistory/{scriptExecutionId}/promote",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2025-01-15-preview",
      "2024-08-01-preview",
      "2023-08-15-preview",
      "2023-04-15-preview",
      "2021-06-01",
      "2018-06-01-preview",
      "2015-03-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.HDInsight",
    "resourceType": "clusters/scriptExecutionHistory",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HDInsight/clusters/{clusterName}/scriptExecutionHistory/{scriptExecutionId}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "clusterName": "clusterName",
      "scriptExecutionId": "name",
    },
    "knownApiVersions": [
      "2025-01-15-preview",
      "2024-08-01-preview",
      "2023-08-15-preview",
      "2023-04-15-preview",
      "2021-06-01",
      "2018-06-01-preview",
      "2015-03-01-preview",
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

const ClusterDefinition = z.looseObject({
  "blueprint": z.string().describe("The link to the blueprint.").nullish(),
  "kind": z.string().describe("The type of cluster.").nullish(),
  "componentVersion": z.record(z.string(), z.string().nullable()).describe(
    "The versions of different services in the cluster.",
  ).nullish(),
  "configurations": z.unknown().meta({ sensitive: true }).describe(
    "The cluster configurations.",
  ).nullish(),
});

const ClientGroupInfo = z.looseObject({
  "groupName": z.string().describe("The AAD security group name.").nullish(),
  "groupId": z.string().describe("The AAD security group id.").nullish(),
});

const KafkaRestProperties = z.looseObject({
  "clientGroupInfo": ClientGroupInfo.describe(
    "The information of AAD security group.",
  ).nullish(),
  "configurationOverride": z.record(z.string(), z.string().nullable()).describe(
    "The configurations that need to be overriden.",
  ).nullish(),
});

const SecurityProfile = z.looseObject({
  "directoryType": z.string().describe("The directory type.").nullish(),
  "domain": z.string().describe("The organization's active directory domain.")
    .nullish(),
  "organizationalUnitDN": z.string().describe(
    "The organizational unit within the Active Directory to place the cluster and service accounts.",
  ).nullish(),
  "ldapsUrls": z.array(z.string()).describe(
    "The LDAPS protocol URLs to communicate with the Active Directory.",
  ).nullish(),
  "domainUsername": z.string().describe(
    "The domain user account that will have admin privileges on the cluster.",
  ).nullish(),
  "domainUserPassword": z.string().meta({ sensitive: true }).describe(
    "The domain admin password.",
  ).nullish(),
  "clusterUsersGroupDNs": z.array(z.string()).describe(
    "Optional. The Distinguished Names for cluster user groups",
  ).nullish(),
  "aaddsResourceId": z.string().describe(
    "The resource ID of the user's Azure Active Directory Domain Service.",
  ).nullish(),
  "msiResourceId": z.string().describe(
    "User assigned identity that has permissions to read and create cluster-related artifacts in the user's AADDS.",
  ).nullish(),
});

const AutoscaleCapacity = z.looseObject({
  "minInstanceCount": z.number().int().describe(
    "The minimum instance count of the cluster",
  ).nullish(),
  "maxInstanceCount": z.number().int().describe(
    "The maximum instance count of the cluster",
  ).nullish(),
});

const AutoscaleTimeAndCapacity = z.looseObject({
  "time": z.string().describe("24-hour time in the form xx:xx").nullish(),
  "minInstanceCount": z.number().int().describe(
    "The minimum instance count of the cluster",
  ).nullish(),
  "maxInstanceCount": z.number().int().describe(
    "The maximum instance count of the cluster",
  ).nullish(),
});

const AutoscaleSchedule = z.looseObject({
  "days": z.array(z.string()).describe(
    "Days of the week for a schedule-based autoscale rule",
  ).nullish(),
  "timeAndCapacity": AutoscaleTimeAndCapacity.describe(
    "Time and capacity for a schedule-based autoscale rule",
  ).nullish(),
});

const AutoscaleRecurrence = z.looseObject({
  "timeZone": z.string().describe(
    "The time zone for the autoscale schedule times",
  ).nullish(),
  "schedule": z.array(AutoscaleSchedule).describe(
    "Array of schedule-based autoscale rules",
  ).nullish(),
});

const Autoscale = z.looseObject({
  "capacity": AutoscaleCapacity.describe("Parameters for load-based autoscale")
    .nullish(),
  "recurrence": AutoscaleRecurrence.describe(
    "Parameters for schedule-based autoscale",
  ).nullish(),
});

const HardwareProfile = z.looseObject({
  "vmSize": z.string().describe("The size of the VM").nullish(),
});

const SshPublicKey = z.looseObject({
  "certificateData": z.string().describe("The certificate for SSH.").nullish(),
});

const SshProfile = z.looseObject({
  "publicKeys": z.array(SshPublicKey).describe("The list of SSH public keys.")
    .nullish(),
});

const LinuxOperatingSystemProfile = z.looseObject({
  "username": z.string().describe("The username.").nullish(),
  "password": z.string().meta({ sensitive: true }).describe("The password.")
    .nullish(),
  "sshProfile": SshProfile.describe("The SSH profile.").nullish(),
});

const OsProfile = z.looseObject({
  "linuxOperatingSystemProfile": LinuxOperatingSystemProfile.describe(
    "The Linux OS profile.",
  ).nullish(),
});

const VirtualNetworkProfile = z.looseObject({
  "id": z.string().describe("The ID of the virtual network.").nullish(),
  "subnet": z.string().describe("The name of the subnet.").nullish(),
});

const DataDisksGroups = z.looseObject({
  "disksPerNode": z.number().int().describe("The number of disks per node.")
    .nullish(),
  "storageAccountType": z.string().describe(
    "ReadOnly. The storage account type. Do not set this value.",
  ).nullish(),
  "diskSizeGB": z.number().int().describe(
    "ReadOnly. The DiskSize in GB. Do not set this value.",
  ).nullish(),
});

const ScriptAction = z.looseObject({
  "name": z.string().describe("The name of the script action.").nullish(),
  "uri": z.string().describe("The URI to the script.").nullish(),
  "parameters": z.string().describe("The parameters for the script provided.")
    .nullish(),
});

const Role = z.looseObject({
  "name": z.string().describe("The name of the role.").nullish(),
  "minInstanceCount": z.number().int().meta({ sensitive: true }).describe(
    "The minimum instance count of the cluster.",
  ).nullish(),
  "targetInstanceCount": z.number().int().describe(
    "The instance count of the cluster.",
  ).nullish(),
  "VMGroupName": z.string().describe("The name of the virtual machine group.")
    .nullish(),
  "autoscale": Autoscale.describe("The autoscale configurations.").nullish(),
  "hardwareProfile": HardwareProfile.describe("The hardware profile.")
    .nullish(),
  "osProfile": OsProfile.describe("The operating system profile.").nullish(),
  "virtualNetworkProfile": VirtualNetworkProfile.describe(
    "The virtual network profile.",
  ).nullish(),
  "dataDisksGroups": z.array(DataDisksGroups).describe(
    "The data disks groups for the role.",
  ).nullish(),
  "scriptActions": z.array(ScriptAction).describe(
    "The list of script actions on the role.",
  ).nullish(),
  "encryptDataDisks": z.boolean().describe(
    "Indicates whether encrypt the data disks.",
  ).nullish(),
});

const ComputeProfile = z.looseObject({
  "roles": z.array(Role).describe("The list of roles in the cluster.")
    .nullish(),
});

const QuotaInfo = z.looseObject({
  "coresUsed": z.number().int().describe("The cores used by the cluster.")
    .nullish(),
});

const Errors = z.looseObject({
  "code": z.string().describe("The error code.").nullish(),
  "message": z.string().describe("The error message.").nullish(),
});

const ConnectivityEndpoint = z.looseObject({
  "name": z.string().describe("The name of the endpoint.").nullish(),
  "protocol": z.string().describe("The protocol of the endpoint.").nullish(),
  "location": z.string().describe("The location of the endpoint.").nullish(),
  "port": z.number().int().describe("The port to connect to.").nullish(),
  "privateIPAddress": z.string().describe(
    "The private ip address of the endpoint.",
  ).nullish(),
});

const DiskEncryptionProperties = z.looseObject({
  "vaultUri": z.string().describe(
    "Base key vault URI where the customers key is located eg. https://myvault.vault.azure.net",
  ).nullish(),
  "keyName": z.string().describe(
    "Key name that is used for enabling disk encryption.",
  ).nullish(),
  "keyVersion": z.string().describe(
    "Specific key version that is used for enabling disk encryption.",
  ).nullish(),
  "encryptionAlgorithm": z.string().describe(
    "Algorithm identifier for encryption, default RSA-OAEP.",
  ).nullish(),
  "msiResourceId": z.string().describe(
    "Resource ID of Managed Identity that is used to access the key vault.",
  ).nullish(),
  "encryptionAtHost": z.boolean().describe(
    "Indicates whether or not resource disk encryption is enabled.",
  ).nullish(),
});

const EncryptionInTransitProperties = z.looseObject({
  "isEncryptionInTransitEnabled": z.boolean().describe(
    "Indicates whether or not inter cluster node communication is encrypted in transit.",
  ).nullish(),
});

const StorageAccount = z.looseObject({
  "name": z.string().describe("The name of the storage account.").nullish(),
  "isDefault": z.boolean().describe(
    "Whether or not the storage account is the default storage account.",
  ).nullish(),
  "container": z.string().describe(
    "The container in the storage account, only to be specified for WASB storage accounts.",
  ).nullish(),
  "fileSystem": z.string().describe(
    "The filesystem, only to be specified for Azure Data Lake Storage Gen 2.",
  ).nullish(),
  "key": z.string().describe("The storage account access key.").nullish(),
  "resourceId": z.string().describe(
    "The resource ID of storage account, only to be specified for Azure Data Lake Storage Gen 2.",
  ).nullish(),
  "msiResourceId": z.string().describe(
    "The managed identity (MSI) that is allowed to access the storage account, only to be specified for Azure Data Lake Storage Gen 2.",
  ).nullish(),
  "saskey": z.string().describe("The shared access signature key.").nullish(),
  "fileshare": z.string().describe("The file share name.").nullish(),
  "enableSecureChannel": z.boolean().describe(
    "Enable secure channel or not, it's an optional field. Default value is false when cluster version < 5.1 and true when cluster version >= 5.1 ,",
  ).nullish(),
});

const StorageProfile = z.looseObject({
  "storageaccounts": z.array(StorageAccount).describe(
    "The list of storage accounts in the cluster.",
  ).nullish(),
});

const ExcludedServicesConfig = z.looseObject({
  "excludedServicesConfigId": z.string().describe(
    "The config id of excluded services.",
  ).nullish(),
  "excludedServicesList": z.string().describe("The list of excluded services.")
    .nullish(),
});

const IpTag = z.looseObject({
  "ipTagType": z.string().describe(
    "Gets or sets the ipTag type: Example FirstPartyUsage.",
  ).nullish(),
  "tag": z.string().describe(
    "Gets or sets value of the IpTag associated with the public IP. Example HDInsight, SQL, Storage etc",
  ).nullish(),
});

const NetworkProperties = z.looseObject({
  "outboundDependenciesManagedType": z.string().describe(
    "A value to describe how the outbound dependencies of a HDInsight cluster are managed. 'Managed' means that the outbound dependencies are managed by the HDInsight service. 'External' means that the outbound dependencies are managed by a customer specific solution.",
  ).nullish(),
  "resourceProviderConnection": z.string().describe(
    "The direction for the resource provider connection.",
  ).nullish(),
  "privateLink": z.string().describe(
    "Indicates whether or not private link is enabled.",
  ).nullish(),
  "publicIpTag": IpTag.describe(
    "Gets or sets the IP tag for the public IPs created along with the HDInsight Clusters.",
  ).nullish(),
});

const ComputeIsolationProperties = z.looseObject({
  "enableComputeIsolation": z.boolean().describe(
    "The flag indicates whether enable compute isolation or not.",
  ).nullish(),
  "hostSku": z.string().describe("The host sku.").nullish(),
});

const ResourceId = z.looseObject({
  "id": z.string().describe("The azure resource id.").nullish(),
});

const IPConfigurationProperties = z.looseObject({
  "provisioningState": z.string().describe(
    "The private link configuration provisioning state, which only appears in the response.",
  ).nullish(),
  "primary": z.boolean().describe(
    "Indicates whether this IP configuration is primary for the corresponding NIC.",
  ).nullish(),
  "privateIPAddress": z.string().describe("The IP address.").nullish(),
  "privateIPAllocationMethod": z.string().describe(
    "The method that private IP address is allocated.",
  ).nullish(),
  "subnet": ResourceId.describe("The subnet resource id.").nullish(),
});

const IPConfiguration = z.looseObject({
  "id": z.string().describe("The private link IP configuration id.").nullish(),
  "name": z.string().describe("The name of private link IP configuration.")
    .nullish(),
  "type": z.string().describe("The type of the private link IP configuration.")
    .nullish(),
  "properties": IPConfigurationProperties.describe(
    "The private link ip configuration properties.",
  ).nullish(),
});

const PrivateLinkConfigurationProperties = z.looseObject({
  "groupId": z.string().describe(
    "The HDInsight private linkable sub-resource name to apply the private link configuration to. For example, 'headnode', 'gateway', 'edgenode'.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The private link configuration provisioning state, which only appears in the response.",
  ).nullish(),
  "ipConfigurations": z.array(IPConfiguration).describe(
    "The IP configurations for the private link service.",
  ).nullish(),
});

const PrivateLinkConfiguration = z.looseObject({
  "id": z.string().describe("The private link configuration id.").nullish(),
  "name": z.string().describe("The name of private link configuration.")
    .nullish(),
  "type": z.string().describe("The type of the private link configuration.")
    .nullish(),
  "properties": PrivateLinkConfigurationProperties.describe(
    "The private link configuration properties.",
  ).nullish(),
});

const PrivateEndpoint = z.looseObject({
  "id": z.string().describe("The private endpoint id.").nullish(),
});

const PrivateLinkServiceConnectionState = z.looseObject({
  "status": z.string().describe("The concrete private link service connection.")
    .nullish(),
  "description": z.string().describe("The optional description of the status.")
    .nullish(),
  "actionsRequired": z.string().describe("Whether there is further actions.")
    .nullish(),
});

const PrivateEndpointConnectionProperties = z.looseObject({
  "privateEndpoint": PrivateEndpoint.describe(
    "The private endpoint of the private endpoint connection",
  ).nullish(),
  "privateLinkServiceConnectionState": PrivateLinkServiceConnectionState
    .describe("The private link service connection state.").nullish(),
  "linkIdentifier": z.string().describe("The link identifier.").nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state, which only appears in the response.",
  ).nullish(),
});

const PrivateEndpointConnection = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the private endpoint connection.")
    .nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": PrivateEndpointConnectionProperties.describe(
    "The private endpoint connection properties.",
  ).nullish(),
});

const ClusterGetProperties = z.looseObject({
  "clusterVersion": z.string().describe("The version of the cluster.")
    .nullish(),
  "clusterHdpVersion": z.string().describe("The hdp version of the cluster.")
    .nullish(),
  "osType": z.string().describe("The type of operating system.").nullish(),
  "tier": z.string().describe("The cluster tier.").nullish(),
  "clusterId": z.string().describe("The cluster id.").nullish(),
  "clusterDefinition": ClusterDefinition.describe("The cluster definition.")
    .nullish(),
  "kafkaRestProperties": KafkaRestProperties.describe(
    "The cluster kafka rest proxy configuration.",
  ).nullish(),
  "securityProfile": SecurityProfile.describe("The security profile.")
    .nullish(),
  "computeProfile": ComputeProfile.describe("The compute profile.").nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state, which only appears in the response.",
  ).nullish(),
  "createdDate": z.string().describe(
    "The date on which the cluster was created.",
  ).nullish(),
  "clusterState": z.string().describe("The state of the cluster.").nullish(),
  "quotaInfo": QuotaInfo.describe("The quota information.").nullish(),
  "errors": z.array(Errors).describe("The list of errors.").nullish(),
  "connectivityEndpoints": z.array(ConnectivityEndpoint).describe(
    "The list of connectivity endpoints.",
  ).nullish(),
  "diskEncryptionProperties": DiskEncryptionProperties.describe(
    "The disk encryption properties.",
  ).nullish(),
  "encryptionInTransitProperties": EncryptionInTransitProperties.describe(
    "The encryption-in-transit properties.",
  ).nullish(),
  "storageProfile": StorageProfile.describe("The storage profile.").nullish(),
  "minSupportedTlsVersion": z.string().describe(
    "The minimal supported tls version.",
  ).nullish(),
  "excludedServicesConfig": ExcludedServicesConfig.describe(
    "The excluded services config.",
  ).nullish(),
  "networkProperties": NetworkProperties.describe("The network properties.")
    .nullish(),
  "computeIsolationProperties": ComputeIsolationProperties.describe(
    "The compute isolation properties.",
  ).nullish(),
  "privateLinkConfigurations": z.array(PrivateLinkConfiguration).describe(
    "The private link configurations.",
  ).nullish(),
  "privateEndpointConnections": z.array(PrivateEndpointConnection).describe(
    "The list of private endpoint connections.",
  ).nullish(),
});

const UserAssignedIdentity = z.looseObject({
  "principalId": z.string().describe(
    "The principal id of user assigned identity.",
  ).nullish(),
  "clientId": z.string().describe("The client id of user assigned identity.")
    .nullish(),
  "tenantId": z.string().describe("The tenant id of user assigned identity.")
    .nullish(),
});

const ClusterIdentity = z.looseObject({
  "principalId": z.string().describe(
    "The principal id of cluster identity. This property will only be provided for a system assigned identity.",
  ).nullish(),
  "tenantId": z.string().describe(
    "The tenant id associated with the cluster. This property will only be provided for a system assigned identity.",
  ).nullish(),
  "type": z.string().describe(
    "The type of identity used for the cluster. The type 'SystemAssigned, UserAssigned' includes both an implicitly created identity and a set of user assigned identities.",
  ).nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentity.nullable(),
  ).describe(
    "The list of user identities associated with the cluster. The user identity dictionary key references will be ARM resource ids in the form: '/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedIdentity/userAssignedIdentities/{identityName}'.",
  ).nullish(),
});

const Cluster = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the cluster.").nullish(),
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
  "properties": ClusterGetProperties.describe("The properties of the cluster.")
    .nullish(),
  "etag": z.string().describe("The ETag for the resource").nullish(),
  "zones": z.array(z.string()).describe("The availability zones.").nullish(),
  "identity": ClusterIdentity.describe(
    "The identity of the cluster, if configured.",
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
  "clusterName": z.string().describe("Path parameter clusterName.").optional(),
  "name": z.string().describe(
    "Name of the cluster-script-execution-history (path parameter scriptExecutionId).",
  ).optional(),
});

/** Swamp extension model for Microsoft.HDInsight/clusters/scriptExecutionHistory. Registered at `@swamp/azure/hdinsight/cluster-script-execution-history`. */
export const model = {
  type: "@swamp/azure/hdinsight/cluster-script-execution-history",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, clusterName, name",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.19.1",
      description: "Methods added: list",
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
        "Microsoft.HDInsight/clusters/scriptExecutionHistory as last read from Azure",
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
      description:
        "A cluster-script-execution-history found by list, named from its ARM ID",
      schema: Cluster,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description:
        "Gets the script execution detail for the given script execution ID.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the cluster-script-execution-history is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List cluster-script-execution-history resources; each is stored as an item named from its ARM ID. Operations: listByCluster.",
      arguments: z.object({
        listOperation: z.enum(["listByCluster"]).default("listByCluster")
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
    "promote": {
      description:
        "Promotes the specified ad-hoc script execution to a persisted script.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["promote"], "promote", args, true),
    },
  },
};
