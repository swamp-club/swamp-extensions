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

// Auto-generated extension model for @swamp/azure/azurestackhci/cluster-network-profile
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.AzureStackHCI/clusters/networkProfiles.
 *
 * Network Profile details - child resource of Cluster.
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
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureStackHCI/clusters/{clusterName}/networkProfiles/{networkProfileName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2027-01-15-preview",
      "2026-11-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureStackHCI/clusters/{clusterName}/networkProfiles/{networkProfileName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2027-01-15-preview",
      "2026-11-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureStackHCI/clusters/{clusterName}/networkProfiles/{networkProfileName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2027-01-15-preview",
      "2026-11-01-preview",
    ],
  },
  "list:listByCluster": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureStackHCI/clusters/{clusterName}/networkProfiles",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2027-01-15-preview",
      "2026-11-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.AzureStackHCI",
    "resourceType": "clusters/networkProfiles",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureStackHCI/clusters/{clusterName}/networkProfiles/{networkProfileName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "clusterName": "clusterName",
      "networkProfileName": "name",
    },
    "knownApiVersions": [
      "2027-01-15-preview",
      "2026-11-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2026-02-01",
        null,
      ],
      [
        "properties",
        "2026-02-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const NetworkProfilePropertiesInput = z.object({});

const NetworkProfilePropertiesCreate: z.ZodType = z.object({});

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

const NetworkProfileLiveMigrationPolicy = z.looseObject({
  "autoSelectMigrationNetwork": z.boolean().describe(
    "Whether the network used for virtual machine live migration is selected automatically.",
  ).nullish(),
  "autoSelectVmMigrationPerformance": z.boolean().describe(
    "Whether the performance option used for virtual machine live migration is selected\nautomatically.",
  ).nullish(),
  "maxVmMigration": z.number().int().describe(
    "Maximum number of simultaneous virtual machine live migrations allowed on the cluster.",
  ).nullish(),
  "vmMigrationPerformance": z.string().describe(
    "Performance option used for virtual machine live migration, for example SMB or Compression.",
  ).nullish(),
  "maxSmbMigrationBandwidth": z.string().describe(
    "Maximum bandwidth available for SMB live migration traffic.",
  ).nullish(),
});

const NetworkProfileClusterIdentity = z.looseObject({
  "clusterName": z.string().describe("Cluster name.").nullish(),
  "clusterIpAddress": z.string().describe("Cluster management IP address.")
    .nullish(),
  "clusterIpIntentName": z.string().describe(
    "Name of the Network ATC intent that carries the cluster IP.",
  ).nullish(),
  "subnet": z.string().describe("Management subnet expressed in CIDR notation.")
    .nullish(),
  "clusterPattern": z.string().describe(
    "Cluster topology pattern, for example Standard or HyperConverged.",
  ).nullish(),
  "liveMigrationPolicy": NetworkProfileLiveMigrationPolicy.describe(
    "Live migration policy configured at cluster scope.",
  ).nullish(),
});

const DeploymentSettingAdapterPropertyOverrides = z.looseObject({
  "jumboPacket": z.string().describe(
    "This parameter should only be modified based on your OEM guidance. Do not modify this parameter without OEM validation.",
  ).nullish(),
  "networkDirect": z.string().describe(
    "This parameter should only be modified based on your OEM guidance. Do not modify this parameter without OEM validation.",
  ).nullish(),
  "networkDirectTechnology": z.string().describe(
    "This parameter should only be modified based on your OEM guidance. Do not modify this parameter without OEM validation. Expected values are 'iWARP', 'RoCEv2', 'RoCE'",
  ).nullish(),
});

const QosPolicyOverrides = z.looseObject({
  "priorityValue8021Action_Cluster": z.string().describe(
    "This parameter should only be modified based on your OEM guidance. Do not modify this parameter without OEM validation.",
  ).nullish(),
  "priorityValue8021Action_SMB": z.string().describe(
    "This parameter should only be modified based on your OEM guidance. Do not modify this parameter without OEM validation.",
  ).nullish(),
  "bandwidthPercentage_SMB": z.string().describe(
    "This parameter should only be modified based on your OEM guidance. Do not modify this parameter without OEM validation.",
  ).nullish(),
});

const DeploymentSettingVirtualSwitchConfigurationOverrides = z.looseObject({
  "enableIov": z.string().describe("Enable IoV for Virtual Switch").nullish(),
  "loadBalancingAlgorithm": z.string().describe(
    "Load Balancing Algorithm for Virtual Switch",
  ).nullish(),
});

const NetworkProfileIntent = z.looseObject({
  "name": z.string().describe(
    "Name of the network intent, for example Management_Compute or Storage.",
  ).nullish(),
  "trafficType": z.array(z.string()).describe(
    "Network traffic types carried by the intent.",
  ).nullish(),
  "memberAdapters": z.array(z.string()).describe(
    "Names of the physical adapters bound to the intent.",
  ).nullish(),
  "isManagementType": z.boolean().describe(
    "Whether the intent carries management traffic.",
  ).nullish(),
  "isComputeType": z.boolean().describe(
    "Whether the intent carries compute traffic.",
  ).nullish(),
  "isStorageType": z.boolean().describe(
    "Whether the intent carries storage traffic.",
  ).nullish(),
  "overrideAdapterProperty": z.boolean().describe(
    "Whether adapter property overrides apply to the intent.",
  ).nullish(),
  "adapterPropertyOverrides": DeploymentSettingAdapterPropertyOverrides
    .describe(
      "Adapter property overrides applied to the intent. Not set when the intent is not overridden.",
    ).nullish(),
  "overrideQosPolicy": z.boolean().describe(
    "Whether QoS policy overrides apply to the intent.",
  ).nullish(),
  "qosPolicyOverrides": QosPolicyOverrides.describe(
    "QoS policy overrides applied to the intent. Not set when the intent is not overridden.",
  ).nullish(),
  "overrideVirtualSwitchConfiguration": z.boolean().describe(
    "Whether virtual switch configuration overrides apply to the intent.",
  ).nullish(),
  "virtualSwitchConfigurationOverrides":
    DeploymentSettingVirtualSwitchConfigurationOverrides.describe(
      "Virtual switch configuration overrides applied to the intent. Not set when the intent is not\noverridden.",
    ).nullish(),
});

const NetworkProfileManagementNetwork = z.looseObject({
  "nicName": z.string().describe("Name of the management network adapter.")
    .nullish(),
  "vlanId": z.string().describe("ID specified for the management VLAN.")
    .nullish(),
  "macAddress": z.string().describe(
    "MAC address of the management network adapter.",
  ).nullish(),
});

const NetworkProfileStorageNetwork = z.looseObject({
  "networkAdapterName": z.string().describe(
    "Name of the storage network adapter bound to the storage network, for example SMB1.",
  ).nullish(),
  "vlanId": z.string().describe("ID specified for the VLAN storage network.")
    .nullish(),
  "rdmaTechnology": z.string().describe(
    "RDMA technology used by the storage network. Expected values are 'iWARP', 'RoCEv2', 'RoCE'.",
  ).nullish(),
});

const IpPools = z.looseObject({
  "startingAddress": z.string().describe(
    "Starting IP address for the management network. A minimum of six free, contiguous IPv4 addresses (excluding your host IPs) are needed for infrastructure services such as clustering.",
  ).nullish(),
  "endingAddress": z.string().describe(
    "Ending IP address for the management network. A minimum of six free, contiguous IPv4 addresses (excluding your host IPs) are needed for infrastructure services such as clustering.",
  ).nullish(),
});

const NetworkProfileInfrastructureNetwork = z.looseObject({
  "subnetMask": z.string().describe(
    "Subnet mask that matches the management IP address space.",
  ).nullish(),
  "vlanId": z.string().describe("ID specified for the management network VLAN.")
    .nullish(),
  "gateway": z.string().describe(
    "Default gateway used for the management IP address space.",
  ).nullish(),
  "useDhcp": z.boolean().describe(
    "Whether DHCP is used for hosts and cluster IPs instead of static IP pools.",
  ).nullish(),
  "dnsServers": z.array(z.string()).describe(
    "IP addresses of the DNS servers configured for the cluster.",
  ).nullish(),
  "dnsServerConfig": z.string().describe(
    "Specifies how DNS servers are configured for the infrastructure network.",
  ).nullish(),
  "dnsZones": z.array(z.string()).describe(
    "Names of the DNS zones configured for the cluster.",
  ).nullish(),
  "ipPools": z.array(IpPools).describe(
    "Ranges of IP addresses from which addresses are allocated for nodes within the management\nsubnet.",
  ).nullish(),
});

const NetworkProfileArcGateway = z.looseObject({
  "gatewayResourceId": z.string().describe(
    "Azure resource ID of the Arc gateway.",
  ).nullish(),
  "gatewayEndpoint": z.string().describe(
    "Public endpoint URL of the Arc gateway.",
  ).nullish(),
  "gatewayType": z.string().describe(
    "Type of the Arc gateway, for example Public.",
  ).nullish(),
  "allowedFeatures": z.array(z.string()).describe(
    "Features allowed through the Arc gateway. An asterisk indicates that all features are allowed.",
  ).nullish(),
});

const NetworkProfileReportedProperties = z.looseObject({
  "cluster": NetworkProfileClusterIdentity.describe(
    "Cluster identity, management IP and subnet, topology pattern, and live migration policy.",
  ).nullish(),
  "intents": z.array(NetworkProfileIntent).describe(
    "Network ATC intents applied identically on every node.",
  ).nullish(),
  "managementNetworks": z.array(NetworkProfileManagementNetwork).describe(
    "Management network adapter name, VLAN, and MAC address per management adapter.",
  ).nullish(),
  "storageNetworks": z.array(NetworkProfileStorageNetwork).describe(
    "Storage VLAN and RDMA technology per storage adapter.",
  ).nullish(),
  "storageConnectivitySwitchless": z.boolean().describe(
    "Whether the storage adapters between nodes are connected without a switch.",
  ).nullish(),
  "enableStorageAutoIp": z.boolean().describe(
    "Whether automatic storage IP assignment is enabled across the cluster.",
  ).nullish(),
  "infrastructureNetwork": NetworkProfileInfrastructureNetwork.describe(
    "Cluster wide infrastructure networking: subnet mask, gateway, DNS servers and zones, DHCP\nmode, and static IP pools.",
  ).nullish(),
  "arcGateway": NetworkProfileArcGateway.describe(
    "Fleet wide Arc gateway connectivity policy.",
  ).nullish(),
});

const DeploymentSettingIntents = z.looseObject({
  "name": z.string().describe("Name of the network intent you wish to create.")
    .nullish(),
  "trafficType": z.array(z.string()).describe(
    "List of network traffic types. Only allowed values are 'Compute', 'Storage', 'Management'.",
  ).nullish(),
  "adapter": z.array(z.string()).describe(
    "Array of network interfaces used for the network intent.",
  ).nullish(),
  "overrideVirtualSwitchConfiguration": z.boolean().describe(
    "This parameter should only be modified based on your OEM guidance. Do not modify this parameter without OEM validation.",
  ).nullish(),
  "virtualSwitchConfigurationOverrides":
    DeploymentSettingVirtualSwitchConfigurationOverrides.describe(
      "Set virtualSwitch ConfigurationOverrides for cluster.",
    ).nullish(),
  "overrideQosPolicy": z.boolean().describe(
    "This parameter should only be modified based on your OEM guidance. Do not modify this parameter without OEM validation.",
  ).nullish(),
  "qosPolicyOverrides": QosPolicyOverrides.describe(
    "Set QoS PolicyOverrides for cluster.",
  ).nullish(),
  "overrideAdapterProperty": z.boolean().describe(
    "This parameter should only be modified based on your OEM guidance. Do not modify this parameter without OEM validation.",
  ).nullish(),
  "adapterPropertyOverrides": DeploymentSettingAdapterPropertyOverrides
    .describe("Set Adapter PropertyOverrides for cluster.").nullish(),
});

const DeploymentSettingStorageAdapterIPInfo = z.looseObject({
  "physicalNode": z.string().describe("storage adapter physical node name.")
    .nullish(),
  "ipv4Address": z.string().describe(
    "The IPv4 address assigned to each storage adapter physical node on your Azure Stack HCI cluster.",
  ).nullish(),
  "subnetMask": z.string().describe(
    "The SubnetMask address assigned to each storage adapter physical node on your Azure Stack HCI cluster.",
  ).nullish(),
});

const DeploymentSettingStorageNetworks = z.looseObject({
  "name": z.string().describe("Name of the storage network.").nullish(),
  "networkAdapterName": z.string().describe(
    "Name of the storage network adapter.",
  ).nullish(),
  "vlanId": z.string().describe(
    "ID specified for the VLAN storage network. This setting is applied to the network interfaces that route the storage and VM migration traffic.",
  ).nullish(),
  "storageAdapterIPInfo": z.array(DeploymentSettingStorageAdapterIPInfo)
    .describe(
      "List of Storage adapter physical nodes config to deploy AzureStackHCI Cluster.",
    ).nullish(),
});

const SanAdapterProperties = z.looseObject({
  "priorityValue8021ActionCluster": z.number().int().describe(
    "802.1p priority value for cluster traffic.",
  ).nullish(),
  "priorityValue8021ActionSmb": z.number().int().describe(
    "802.1p priority value for SMB traffic.",
  ).nullish(),
  "bandwidthPercentageSmb": z.number().int().describe(
    "SMB bandwidth percentage (1-97).",
  ).nullish(),
  "jumboPacket": z.number().int().describe("Jumbo frame size in bytes.")
    .nullish(),
});

const SanAdapterIPConfig = z.looseObject({
  "name": z.string().describe(
    "Logical name of the adapter IP configuration (e.g., clusterNetwork-A).",
  ).nullish(),
  "networkAdapterName": z.string().describe(
    "Physical NIC name (e.g., ethernet 3).",
  ).nullish(),
  "vlanId": z.number().int().describe(
    "VLAN ID (0-4095). Value of 0 or omitted means untagged.",
  ).nullish(),
  "addressPrefix": z.string().describe(
    "Subnet address prefix in CIDR notation (e.g., 10.10.30.0/24).",
  ).nullish(),
});

const SanClusterNetworkConfig = z.looseObject({
  "adapterProperties": SanAdapterProperties.describe(
    "QoS and adapter overrides for the cluster network.",
  ).nullish(),
  "adapterIPConfig": z.array(SanAdapterIPConfig).describe(
    "Per-adapter IP configuration for the cluster network.",
  ).nullish(),
});

const SanNetworks = z.looseObject({
  "clusterNetworkConfig": SanClusterNetworkConfig.describe(
    "Cluster (CSV/LiveMig) network configuration for SAN deployments.",
  ).nullish(),
});

const DeploymentSettingHostNetwork = z.looseObject({
  "intents": z.array(DeploymentSettingIntents).describe(
    "The network intents assigned to the network reference pattern used for the deployment. Each intent will define its own name, traffic type, adapter names, and overrides as recommended by your OEM.",
  ).nullish(),
  "storageNetworks": z.array(DeploymentSettingStorageNetworks).describe(
    "List of StorageNetworks config to deploy AzureStackHCI Cluster.",
  ).nullish(),
  "sanNetworks": SanNetworks.describe(
    "SAN network configuration for the host network. Applicable when StorageType is 'SAN' or 'SANS2D'.",
  ).nullish(),
  "storageConnectivitySwitchless": z.boolean().describe(
    "Defines how the storage adapters between nodes are connected either switch or switch less..",
  ).nullish(),
  "enableStorageAutoIp": z.boolean().describe(
    "Optional parameter required only for 3 Nodes Switchless deployments. This allows users to specify IPs and Mask for Storage NICs when Network ATC is not assigning the IPs for storage automatically.",
  ).nullish(),
});

const DnsZones = z.looseObject({
  "dnsZoneName": z.string().describe("Name of the DNS Zone to be configured.")
    .nullish(),
  "dnsForwarder": z.array(z.string()).describe(
    "Forwarder details of the DNS Zone to be configured.",
  ).nullish(),
});

const InfrastructureNetwork = z.looseObject({
  "subnetMask": z.string().describe(
    "Subnet mask that matches the provided IP address space.",
  ).nullish(),
  "gateway": z.string().describe(
    "Default gateway that should be used for the provided IP address space.",
  ).nullish(),
  "ipPools": z.array(IpPools).describe(
    "Range of IP addresses from which addresses are allocated for nodes within a subnet.",
  ).nullish(),
  "dnsServerConfig": z.string().describe(
    "Specifies how DNS servers are configured for the infrastructure network. Allowed values are 'UseDnsServer' to use the provided DNS servers, and 'UseForwarder' to use DNS forwarders.",
  ).nullish(),
  "dnsZones": z.array(DnsZones).describe(
    "Details of the DNS Zones to be configured.",
  ).nullish(),
  "dnsServers": z.array(z.string()).describe(
    "IPv4 address of the DNS servers in your environment.",
  ).nullish(),
  "useDhcp": z.boolean().describe(
    "Allows customers to use DHCP for Hosts and Cluster IPs. If not declared, the deployment will default to static IPs. When true, GW and DNS servers are not required",
  ).nullish(),
});

const ProxyConfigurationDetail = z.looseObject({
  "connectionUri": z.string().describe(
    "Connection URI of the proxy server. Required when isEnabled is true.",
  ).nullish(),
  "port": z.string().describe(
    "Port number of the proxy server. Required when isEnabled is true.",
  ).nullish(),
  "bypassList": z.array(z.string()).describe(
    "List of addresses or patterns that should bypass the proxy.",
  ).nullish(),
  "isEnabled": z.boolean().describe(
    "Whether the proxy should be active on the device.",
  ).nullish(),
});

const NetworkProfileDesiredSnapshot = z.looseObject({
  "hostNetwork": DeploymentSettingHostNetwork.describe(
    "Host network configuration captured from the deployment settings of the cluster.",
  ).nullish(),
  "infrastructureNetwork": InfrastructureNetwork.describe(
    "Infrastructure network configuration captured from the deployment settings of the cluster.",
  ).nullish(),
  "proxy": ProxyConfigurationDetail.describe(
    "Proxy configuration desired on every node of the cluster.",
  ).nullish(),
  "capturedAt": z.string().describe(
    "Time at which the desired configuration snapshot was captured.",
  ).nullish(),
});

const NetworkProfileProperties = z.looseObject({
  "provisioningState": z.string().describe(
    "Lifecycle state of the network profile projection.",
  ).nullish(),
  "lastSyncTimestamp": z.string().describe(
    "Last time the reconciled snapshot was refreshed across all sections.",
  ).nullish(),
  "lastSyncStatus": z.string().describe(
    "Outcome of the last reconciliation pass.",
  ).nullish(),
  "reportedProperties": NetworkProfileReportedProperties.describe(
    "Reconciled cluster uniform networking snapshot. Contains only values that are identical on\nevery node because Network ATC enforces network symmetry.",
  ).nullish(),
  "desiredSnapshot": NetworkProfileDesiredSnapshot.describe(
    "Snapshot of the desired networking configuration captured from the deployment settings of the\ncluster together with the cluster wide proxy settings.",
  ).nullish(),
});

const NetworkProfile = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the NetworkProfile").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": NetworkProfileProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": NetworkProfilePropertiesCreate.nullish(),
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
  "clusterName": z.string().describe("Path parameter clusterName.").optional(),
  "name": z.string().describe(
    "Name of the cluster-network-profile (path parameter networkProfileName).",
  ).optional(),
  "properties": NetworkProfilePropertiesInput.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.AzureStackHCI/clusters/networkProfiles. Registered at `@swamp/azure/azurestackhci/cluster-network-profile`. */
export const model = {
  type: "@swamp/azure/azurestackhci/cluster-network-profile",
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
        "Microsoft.AzureStackHCI/clusters/networkProfiles as last read from Azure",
      schema: NetworkProfile,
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
        "A cluster-network-profile found by list, named from its ARM ID",
      schema: NetworkProfile,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the cluster-network-profile, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a Network Profile.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the cluster-network-profile is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Delete a Network Profile.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List cluster-network-profile resources; each is stored as an item named from its ARM ID. Operations: listByCluster.",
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
  },
};
