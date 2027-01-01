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

// Auto-generated extension model for @swamp/azure/hdinsight/provider
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.HDInsight operations with no resource
 * behind them: name checks, a location's capabilities and usages, queries.
 *
 * Methods only: each calls one operation and stores its response as
 * provider-<method>, one version per run. The API version is chosen at run
 * time from the provider registration.
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";
import {
  type ModelContext,
  type OpDescriptor,
  type ResourceDescriptor,
  runAction,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "listBillingSpecs": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.HDInsight/locations/{location}/billingSpecs",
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
    "pathArgs": {
      "location": "location",
    },
  },
  "getCapabilities": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.HDInsight/locations/{location}/capabilities",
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
    "pathArgs": {
      "location": "location",
    },
  },
  "checkNameAvailability": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.HDInsight/locations/{location}/checkNameAvailability",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "name",
        "wire": "name",
      },
      {
        "arg": "type",
        "wire": "type",
      },
    ],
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
    "pathArgs": {
      "location": "location",
    },
  },
  "listUsages": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.HDInsight/locations/{location}/usages",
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
    "pathArgs": {
      "location": "location",
    },
  },
  "validateClusterCreateRequest": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.HDInsight/locations/{location}/validateCreateRequest",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "locationArg",
        "wire": "location",
      },
      {
        "arg": "tags",
        "wire": "tags",
      },
      {
        "arg": "zones",
        "wire": "zones",
      },
      {
        "arg": "properties",
        "wire": "properties",
      },
      {
        "arg": "identity",
        "wire": "identity",
      },
      {
        "arg": "name",
        "wire": "name",
      },
      {
        "arg": "type",
        "wire": "type",
      },
      {
        "arg": "tenantId",
        "wire": "tenantId",
      },
      {
        "arg": "fetchAaddsResource",
        "wire": "fetchAaddsResource",
      },
    ],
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
    "pathArgs": {
      "location": "location",
    },
  },
};

/** One descriptor per method: the provider and the type its path names. */
const RES: Record<string, ResourceDescriptor> = {
  "listBillingSpecs": {
    "provider": "Microsoft.HDInsight",
    "resourceType": "locations/billingSpecs",
    "instancePath": "/providers/Microsoft.HDInsight/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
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
  "getCapabilities": {
    "provider": "Microsoft.HDInsight",
    "resourceType": "locations/capabilities",
    "instancePath": "/providers/Microsoft.HDInsight/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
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
  "checkNameAvailability": {
    "provider": "Microsoft.HDInsight",
    "resourceType": "locations/checkNameAvailability",
    "instancePath": "/providers/Microsoft.HDInsight/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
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
  "listUsages": {
    "provider": "Microsoft.HDInsight",
    "resourceType": "locations/usages",
    "instancePath": "/providers/Microsoft.HDInsight/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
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
  "validateClusterCreateRequest": {
    "provider": "Microsoft.HDInsight",
    "resourceType": "locations/validateCreateRequest",
    "instancePath": "/providers/Microsoft.HDInsight/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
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
};

const ClusterDefinitionInput = z.object({
  "blueprint": z.string().describe("The link to the blueprint.").nullish(),
  "kind": z.string().describe("The type of cluster.").nullish(),
  "componentVersion": z.record(z.string(), z.string().nullable()).describe(
    "The versions of different services in the cluster. Set at create; cannot change.",
  ).nullish(),
  "configurations": z.unknown().meta({ sensitive: true }).describe(
    "The cluster configurations.",
  ).nullish(),
});

const ClientGroupInfoInput = z.object({
  "groupName": z.string().describe("The AAD security group name.").nullish(),
  "groupId": z.string().describe("The AAD security group id.").nullish(),
});

const KafkaRestPropertiesInput = z.object({
  "clientGroupInfo": ClientGroupInfoInput.describe(
    "The information of AAD security group.",
  ).nullish(),
  "configurationOverride": z.record(z.string(), z.string().nullable()).describe(
    "The configurations that need to be overriden.",
  ).nullish(),
});

const SecurityProfileInput = z.object({
  "directoryType": z.string().describe(
    "The directory type. Known values: ActiveDirectory.",
  ).nullish(),
  "domain": z.string().describe("The organization's active directory domain.")
    .nullish(),
  "organizationalUnitDN": z.string().describe(
    "The organizational unit within the Active Directory to place the cluster and service accounts. Set at create; cannot change.",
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

const AutoscaleCapacityInput = z.object({
  "minInstanceCount": z.number().int().describe(
    "The minimum instance count of the cluster",
  ).nullish(),
  "maxInstanceCount": z.number().int().describe(
    "The maximum instance count of the cluster",
  ).nullish(),
});

const AutoscaleTimeAndCapacityInput = z.object({
  "time": z.string().describe("24-hour time in the form xx:xx").nullish(),
  "minInstanceCount": z.number().int().describe(
    "The minimum instance count of the cluster",
  ).nullish(),
  "maxInstanceCount": z.number().int().describe(
    "The maximum instance count of the cluster",
  ).nullish(),
});

const AutoscaleScheduleInput = z.object({
  "days": z.array(z.string()).describe(
    "Days of the week for a schedule-based autoscale rule",
  ).nullish(),
  "timeAndCapacity": AutoscaleTimeAndCapacityInput.describe(
    "Time and capacity for a schedule-based autoscale rule",
  ).nullish(),
});

const AutoscaleRecurrenceInput = z.object({
  "timeZone": z.string().describe(
    "The time zone for the autoscale schedule times",
  ).nullish(),
  "schedule": z.array(AutoscaleScheduleInput).describe(
    "Array of schedule-based autoscale rules",
  ).nullish(),
});

const AutoscaleInput = z.object({
  "capacity": AutoscaleCapacityInput.describe(
    "Parameters for load-based autoscale",
  ).nullish(),
  "recurrence": AutoscaleRecurrenceInput.describe(
    "Parameters for schedule-based autoscale",
  ).nullish(),
});

const HardwareProfileInput = z.object({
  "vmSize": z.string().describe("The size of the VM").nullish(),
});

const SshPublicKeyInput = z.object({
  "certificateData": z.string().describe("The certificate for SSH.").nullish(),
});

const SshProfileInput = z.object({
  "publicKeys": z.array(SshPublicKeyInput).describe(
    "The list of SSH public keys.",
  ).nullish(),
});

const LinuxOperatingSystemProfileInput = z.object({
  "username": z.string().describe("The username.").nullish(),
  "password": z.string().meta({ sensitive: true }).describe("The password.")
    .nullish(),
  "sshProfile": SshProfileInput.describe("The SSH profile.").nullish(),
});

const OsProfileInput = z.object({
  "linuxOperatingSystemProfile": LinuxOperatingSystemProfileInput.describe(
    "The Linux OS profile.",
  ).nullish(),
});

const VirtualNetworkProfileInput = z.object({
  "id": z.string().describe("The ID of the virtual network.").nullish(),
  "subnet": z.string().describe("The name of the subnet.").nullish(),
});

const DataDisksGroupsInput = z.object({
  "disksPerNode": z.number().int().describe("The number of disks per node.")
    .nullish(),
});

const ScriptActionInput = z.object({
  "name": z.string().describe("The name of the script action."),
  "uri": z.string().describe("The URI to the script."),
  "parameters": z.string().describe("The parameters for the script provided."),
});

const RoleInput = z.object({
  "name": z.string().describe("The name of the role.").nullish(),
  "minInstanceCount": z.number().int().meta({ sensitive: true }).describe(
    "The minimum instance count of the cluster.",
  ).nullish(),
  "targetInstanceCount": z.number().int().describe(
    "The instance count of the cluster.",
  ).nullish(),
  "VMGroupName": z.string().describe(
    "The name of the virtual machine group. Set at create; cannot change.",
  ).nullish(),
  "autoscale": AutoscaleInput.describe("The autoscale configurations.")
    .nullish(),
  "hardwareProfile": HardwareProfileInput.describe("The hardware profile.")
    .nullish(),
  "osProfile": OsProfileInput.describe("The operating system profile.")
    .nullish(),
  "virtualNetworkProfile": VirtualNetworkProfileInput.describe(
    "The virtual network profile.",
  ).nullish(),
  "dataDisksGroups": z.array(DataDisksGroupsInput).describe(
    "The data disks groups for the role.",
  ).nullish(),
  "scriptActions": z.array(ScriptActionInput).describe(
    "The list of script actions on the role.",
  ).nullish(),
  "encryptDataDisks": z.boolean().describe(
    "Indicates whether encrypt the data disks.",
  ).nullish(),
});

const ComputeProfileInput = z.object({
  "roles": z.array(RoleInput).describe("The list of roles in the cluster.")
    .nullish(),
});

const StorageAccountInput = z.object({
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

const StorageProfileInput = z.object({
  "storageaccounts": z.array(StorageAccountInput).describe(
    "The list of storage accounts in the cluster.",
  ).nullish(),
});

const DiskEncryptionPropertiesInput = z.object({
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
    "Algorithm identifier for encryption, default RSA-OAEP. Known values: RSA-OAEP, RSA-OAEP-256, RSA1_5.",
  ).nullish(),
  "msiResourceId": z.string().describe(
    "Resource ID of Managed Identity that is used to access the key vault.",
  ).nullish(),
  "encryptionAtHost": z.boolean().describe(
    "Indicates whether or not resource disk encryption is enabled.",
  ).nullish(),
});

const EncryptionInTransitPropertiesInput = z.object({
  "isEncryptionInTransitEnabled": z.boolean().describe(
    "Indicates whether or not inter cluster node communication is encrypted in transit.",
  ).nullish(),
});

const IpTagInput = z.object({
  "ipTagType": z.string().describe(
    "Gets or sets the ipTag type: Example FirstPartyUsage.",
  ),
  "tag": z.string().describe(
    "Gets or sets value of the IpTag associated with the public IP. Example HDInsight, SQL, Storage etc",
  ),
});

const NetworkPropertiesInput = z.object({
  "outboundDependenciesManagedType": z.string().describe(
    "A value to describe how the outbound dependencies of a HDInsight cluster are managed. 'Managed' means that the outbound dependencies are managed by the HDInsight service. 'External' means that the outbound dependencies are managed by a customer specific solution. Known values: Managed, External.",
  ).nullish(),
  "resourceProviderConnection": z.string().describe(
    "The direction for the resource provider connection. Known values: Inbound, Outbound.",
  ).nullish(),
  "privateLink": z.string().describe(
    "Indicates whether or not private link is enabled. Known values: Disabled, Enabled.",
  ).nullish(),
  "publicIpTag": IpTagInput.describe(
    "Gets or sets the IP tag for the public IPs created along with the HDInsight Clusters.",
  ).nullish(),
});

const ComputeIsolationPropertiesInput = z.object({
  "enableComputeIsolation": z.boolean().describe(
    "The flag indicates whether enable compute isolation or not.",
  ).nullish(),
  "hostSku": z.string().describe("The host sku.").nullish(),
});

const ResourceIdInput = z.object({
  "id": z.string().describe("The azure resource id.").nullish(),
});

const IPConfigurationPropertiesInput = z.object({
  "primary": z.boolean().describe(
    "Indicates whether this IP configuration is primary for the corresponding NIC.",
  ).nullish(),
  "privateIPAddress": z.string().describe("The IP address.").nullish(),
  "privateIPAllocationMethod": z.string().describe(
    "The method that private IP address is allocated. Known values: dynamic, static.",
  ).nullish(),
  "subnet": ResourceIdInput.describe("The subnet resource id.").nullish(),
});

const IPConfigurationInput = z.object({
  "name": z.string().describe("The name of private link IP configuration."),
  "properties": IPConfigurationPropertiesInput.describe(
    "The private link ip configuration properties.",
  ).nullish(),
});

const PrivateLinkConfigurationPropertiesInput = z.object({
  "groupId": z.string().describe(
    "The HDInsight private linkable sub-resource name to apply the private link configuration to. For example, 'headnode', 'gateway', 'edgenode'.",
  ),
  "ipConfigurations": z.array(IPConfigurationInput).describe(
    "The IP configurations for the private link service.",
  ),
});

const PrivateLinkConfigurationInput = z.object({
  "name": z.string().describe("The name of private link configuration."),
  "properties": PrivateLinkConfigurationPropertiesInput.describe(
    "The private link configuration properties.",
  ),
});

const ClusterCreatePropertiesInput = z.object({
  "clusterVersion": z.string().describe("The version of the cluster.")
    .nullish(),
  "osType": z.string().describe(
    "The type of operating system. Known values: Windows, Linux.",
  ).nullish(),
  "tier": z.string().describe(
    "The cluster tier. Known values: Standard, Premium. Set at create; cannot change.",
  ).nullish(),
  "clusterDefinition": ClusterDefinitionInput.describe(
    "The cluster definition.",
  ).nullish(),
  "kafkaRestProperties": KafkaRestPropertiesInput.describe(
    "The cluster kafka rest proxy configuration.",
  ).nullish(),
  "securityProfile": SecurityProfileInput.describe("The security profile.")
    .nullish(),
  "computeProfile": ComputeProfileInput.describe("The compute profile.")
    .nullish(),
  "storageProfile": StorageProfileInput.describe("The storage profile.")
    .nullish(),
  "diskEncryptionProperties": DiskEncryptionPropertiesInput.describe(
    "The disk encryption properties.",
  ).nullish(),
  "encryptionInTransitProperties": EncryptionInTransitPropertiesInput.describe(
    "The encryption-in-transit properties.",
  ).nullish(),
  "minSupportedTlsVersion": z.string().describe(
    "The minimal supported tls version.",
  ).nullish(),
  "networkProperties": NetworkPropertiesInput.describe(
    "The network properties.",
  ).nullish(),
  "computeIsolationProperties": ComputeIsolationPropertiesInput.describe(
    "The compute isolation properties.",
  ).nullish(),
  "privateLinkConfigurations": z.array(PrivateLinkConfigurationInput).describe(
    "The private link configurations.",
  ).nullish(),
});

const UserAssignedIdentityInput = z.object({
  "tenantId": z.string().describe("The tenant id of user assigned identity.")
    .nullish(),
});

const ClusterIdentityInput = z.object({
  "type": z.string().describe(
    "The type of identity used for the cluster. The type 'SystemAssigned, UserAssigned' includes both an implicitly created identity and a set of user assigned identities. Known values: SystemAssigned, UserAssigned, SystemAssigned, UserAssigned, None.",
  ).nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityInput.nullable(),
  ).describe(
    "The list of user identities associated with the cluster. The user identity dictionary key references will be ARM resource ids in the form: '/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedIdentity/userAssignedIdentities/{identityName}'.",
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
});

/** Swamp extension model for Microsoft.HDInsight operations. Registered at `@swamp/azure/hdinsight/provider`. */
export const model = {
  type: "@swamp/azure/hdinsight/provider",
  version: "2027.01.01.1",
  upgrades: [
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
    result: {
      description:
        "Response body of a method, stored as provider-<method>; each run is a new version",
      schema: z.looseObject({}),
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    "listBillingSpecs": {
      description:
        "Lists the billingSpecs for the specified subscription and location.",
      arguments: z.object({
        "location": z.string().describe("Path parameter location."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["listBillingSpecs"],
          OPS["listBillingSpecs"],
          "listBillingSpecs",
          args,
          false,
        ),
    },
    "getCapabilities": {
      description: "Gets the capabilities for the specified location.",
      arguments: z.object({
        "location": z.string().describe("Path parameter location."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["getCapabilities"],
          OPS["getCapabilities"],
          "getCapabilities",
          args,
          false,
        ),
    },
    "checkNameAvailability": {
      description: "Check the cluster name is available or not.",
      arguments: z.object({
        "location": z.string().describe("Path parameter location."),
        "name": z.string().describe("The resource name.").nullish(),
        "type": z.string().describe("The resource type").nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["checkNameAvailability"],
          OPS["checkNameAvailability"],
          "checkNameAvailability",
          args,
          false,
        ),
    },
    "listUsages": {
      description: "Lists the usages for the specified location.",
      arguments: z.object({
        "location": z.string().describe("Path parameter location."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["listUsages"],
          OPS["listUsages"],
          "listUsages",
          args,
          false,
        ),
    },
    "validateClusterCreateRequest": {
      description: "Validate the cluster create request spec is valid or not.",
      arguments: z.object({
        "location": z.string().describe("Path parameter location."),
        "locationArg": z.string().describe("The location of the cluster.")
          .nullish(),
        "tags": z.record(z.string(), z.string().nullable()).describe(
          "The resource tags.",
        ).nullish(),
        "zones": z.array(z.string()).describe("The availability zones.")
          .nullish(),
        "properties": ClusterCreatePropertiesInput.describe(
          "The cluster create parameters.",
        ).nullish(),
        "identity": ClusterIdentityInput.describe(
          "The identity of the cluster, if configured.",
        ).nullish(),
        "name": z.string().describe("The cluster name.").nullish(),
        "type": z.string().describe("The resource type.").nullish(),
        "tenantId": z.string().describe("The tenant id.").nullish(),
        "fetchAaddsResource": z.boolean().describe(
          "This indicates whether fetch Aadds resource or not.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["validateClusterCreateRequest"],
          OPS["validateClusterCreateRequest"],
          "validateClusterCreateRequest",
          args,
          false,
        ),
    },
  },
};
