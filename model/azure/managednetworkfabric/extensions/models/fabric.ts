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

// Auto-generated extension model for @swamp/azure/managednetworkfabric/fabric
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.ManagedNetworkFabric/fabrics.
 *
 * Represents a physical network deployment hosting infrastructure network configuration.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/fabrics/{fabricName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-01-15-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/fabrics/{fabricName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-01-15-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/fabrics/{fabricName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-01-15-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/fabrics/{fabricName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-01-15-preview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/fabrics",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-01-15-preview",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.ManagedNetworkFabric/fabrics",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-01-15-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.ManagedNetworkFabric",
    "resourceType": "fabrics",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/fabrics/{fabricName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "fabricName": "name",
    },
    "knownApiVersions": [
      "2026-01-15-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const InfraNetworkInput = z.object({
  "vlanId": z.number().int().describe("802.1Q VLAN ID."),
  "ipv4Subnet": z.string().describe("IPv4 subnet in CIDR notation."),
  "ipv4Gateway": z.string().describe("Default gateway IP."),
  "ipv4StartAddr": z.string().describe("Start of allocatable IP range."),
  "ipv4EndAddr": z.string().describe("End of allocatable IP range."),
  "mtu": z.number().int().describe("Maximum Transmission Unit.").nullish(),
});

const InfraNetworkOptionalIpInput = z.object({
  "vlanId": z.number().int().describe("802.1Q VLAN ID."),
  "ipv4Subnet": z.string().describe("IPv4 subnet in CIDR notation.").nullish(),
  "ipv4Gateway": z.string().describe("Default gateway IP.").nullish(),
  "ipv4StartAddr": z.string().describe("Start of allocatable IP range.")
    .nullish(),
  "ipv4EndAddr": z.string().describe("End of allocatable IP range.").nullish(),
  "mtu": z.number().int().describe("Maximum Transmission Unit.").nullish(),
});

const InfrastructureNetworksInput = z.object({
  "management": InfraNetworkInput.describe(
    "OAM management network. Typical VLAN: 39.",
  ),
  "pxe": InfraNetworkInput.describe("PXE boot network. Typical VLAN: 40."),
  "bmc": InfraNetworkInput.describe("BMC/iDRAC network. Typical VLAN: 41."),
  "storage": InfraNetworkInput.describe(
    "Storage data plane network. Typical VLAN: 42.",
  ),
  "storageMgmt": InfraNetworkOptionalIpInput.describe(
    "Storage management plane network. Typical VLAN: 37.",
  ).nullish(),
  "pdu": InfraNetworkInput.describe("PDU management network. Typical VLAN: 43.")
    .nullish(),
});

const PlatformProxyInput = z.object({
  "httpProxy": z.string().describe(
    "HTTP proxy endpoint URL, or proxy bare host:port",
  ),
  "httpsProxy": z.string().describe(
    "HTTPS proxy endpoint URL, or proxy bare host:port for 443",
  ),
  "noProxy": z.array(z.string()).describe(
    "CIDRs, hostnames, and domain suffixes that bypass the proxy.",
  ),
});

const InfrastructureServicesInput = z.object({
  "platformProxy": PlatformProxyInput.describe("Platform proxy configuration."),
  "ntpServers": z.array(z.string()).describe("NTP server IPs or hostnames."),
  "dnsServers": z.array(z.string()).describe("DNS server IPs."),
});

const FabricPropertiesInput = z.object({
  "infrastructureNetworks": InfrastructureNetworksInput.describe(
    "Infrastructure network definitions.",
  ).nullish(),
  "infrastructureServices": InfrastructureServicesInput.describe(
    "Infrastructure service endpoints.",
  ).nullish(),
  "operationPolicy": z.string().describe(
    "Operation policy for device interaction. Known values: validateOnly, fullControl.",
  ).nullish(),
  "controllerEndpoint": z.string().describe(
    "URL of the SDN controller API endpoint.",
  ).nullish(),
  "controllerCredentialRef": z.string().describe(
    "ARM resource ID of the Key Vault secret for controller credentials.",
  ).nullish(),
  "edgeConnectorId": z.string().describe(
    "ARM resource ID of the EdgeConnector. Set at create; cannot change.",
  ).nullish(),
  "managementMode": z.string().describe(
    "Management mode. Known values: unmanaged, managed. Set at create; cannot change.",
  ),
  "controllerType": z.string().describe(
    "Controller type for device interaction. Known values: ciscoAci, aristaCloudVision, direct.",
  ).nullish(),
  "rackCount": z.number().int().describe("Number of physical racks.").nullish(),
  "fabricSku": z.string().describe("Predefined topology identifier.").nullish(),
  "customerVnetId": z.string().describe("ARM ID of the customer's Azure VNet.")
    .nullish(),
  "customerSubnetId": z.string().describe("ARM ID of the customer's subnet.")
    .nullish(),
});

const InfraNetworkCreate: z.ZodType = z.object({
  "vlanId": z.number().int().nullish(),
  "ipv4Subnet": z.string().nullish(),
  "ipv4Gateway": z.string().nullish(),
  "ipv4StartAddr": z.string().nullish(),
  "ipv4EndAddr": z.string().nullish(),
  "mtu": z.number().int().nullish(),
});

const InfraNetworkOptionalIpCreate: z.ZodType = z.object({
  "vlanId": z.number().int().nullish(),
  "ipv4Subnet": z.string().nullish(),
  "ipv4Gateway": z.string().nullish(),
  "ipv4StartAddr": z.string().nullish(),
  "ipv4EndAddr": z.string().nullish(),
  "mtu": z.number().int().nullish(),
});

const InfrastructureNetworksCreate: z.ZodType = z.object({
  "management": InfraNetworkCreate.nullish(),
  "pxe": InfraNetworkCreate.nullish(),
  "bmc": InfraNetworkCreate.nullish(),
  "storage": InfraNetworkCreate.nullish(),
  "storageMgmt": InfraNetworkOptionalIpCreate.nullish(),
  "pdu": InfraNetworkCreate.nullish(),
});

const PlatformProxyCreate: z.ZodType = z.object({
  "httpProxy": z.string().nullish(),
  "httpsProxy": z.string().nullish(),
  "noProxy": z.array(z.string()).nullish(),
});

const InfrastructureServicesCreate: z.ZodType = z.object({
  "platformProxy": PlatformProxyCreate.nullish(),
  "ntpServers": z.array(z.string()).nullish(),
  "dnsServers": z.array(z.string()).nullish(),
});

const FabricPropertiesCreate: z.ZodType = z.object({
  "infrastructureNetworks": InfrastructureNetworksCreate.nullish(),
  "infrastructureServices": InfrastructureServicesCreate.nullish(),
  "operationPolicy": z.string().nullish(),
  "controllerEndpoint": z.string().nullish(),
  "controllerCredentialRef": z.string().nullish(),
  "edgeConnectorId": z.string().nullish(),
  "managementMode": z.string().nullish(),
  "controllerType": z.string().nullish(),
  "rackCount": z.number().int().nullish(),
  "fabricSku": z.string().nullish(),
  "customerVnetId": z.string().nullish(),
  "customerSubnetId": z.string().nullish(),
});

const PatchInfraNetworkUpdate: z.ZodType = z.object({
  "vlanId": z.number().int().nullish(),
  "ipv4Subnet": z.string().nullish(),
  "ipv4Gateway": z.string().nullish(),
  "ipv4StartAddr": z.string().nullish(),
  "ipv4EndAddr": z.string().nullish(),
  "mtu": z.number().int().nullish(),
});

const PatchInfrastructureNetworksUpdate: z.ZodType = z.object({
  "management": PatchInfraNetworkUpdate.nullish(),
  "pxe": PatchInfraNetworkUpdate.nullish(),
  "bmc": PatchInfraNetworkUpdate.nullish(),
  "storage": PatchInfraNetworkUpdate.nullish(),
  "storageMgmt": PatchInfraNetworkUpdate.nullish(),
  "pdu": PatchInfraNetworkUpdate.nullish(),
});

const PatchPlatformProxyUpdate: z.ZodType = z.object({
  "httpProxy": z.string().nullish(),
  "httpsProxy": z.string().nullish(),
  "noProxy": z.array(z.string()).nullish(),
});

const PatchInfrastructureServicesUpdate: z.ZodType = z.object({
  "platformProxy": PatchPlatformProxyUpdate.nullish(),
  "ntpServers": z.array(z.string()).nullish(),
  "dnsServers": z.array(z.string()).nullish(),
});

const FabricPatchablePropertiesUpdate: z.ZodType = z.object({
  "infrastructureNetworks": PatchInfrastructureNetworksUpdate.nullish(),
  "infrastructureServices": PatchInfrastructureServicesUpdate.nullish(),
  "operationPolicy": z.string().nullish(),
  "controllerEndpoint": z.string().nullish(),
  "controllerCredentialRef": z.string().nullish(),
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

const InfraNetwork = z.looseObject({
  "vlanId": z.number().int().describe("802.1Q VLAN ID.").nullish(),
  "ipv4Subnet": z.string().describe("IPv4 subnet in CIDR notation.").nullish(),
  "ipv4Gateway": z.string().describe("Default gateway IP.").nullish(),
  "ipv4StartAddr": z.string().describe("Start of allocatable IP range.")
    .nullish(),
  "ipv4EndAddr": z.string().describe("End of allocatable IP range.").nullish(),
  "mtu": z.number().int().describe("Maximum Transmission Unit.").nullish(),
});

const InfraNetworkOptionalIp = z.looseObject({
  "vlanId": z.number().int().describe("802.1Q VLAN ID.").nullish(),
  "ipv4Subnet": z.string().describe("IPv4 subnet in CIDR notation.").nullish(),
  "ipv4Gateway": z.string().describe("Default gateway IP.").nullish(),
  "ipv4StartAddr": z.string().describe("Start of allocatable IP range.")
    .nullish(),
  "ipv4EndAddr": z.string().describe("End of allocatable IP range.").nullish(),
  "mtu": z.number().int().describe("Maximum Transmission Unit.").nullish(),
});

const InfrastructureNetworks = z.looseObject({
  "management": InfraNetwork.describe(
    "OAM management network. Typical VLAN: 39.",
  ).nullish(),
  "pxe": InfraNetwork.describe("PXE boot network. Typical VLAN: 40.").nullish(),
  "bmc": InfraNetwork.describe("BMC/iDRAC network. Typical VLAN: 41.")
    .nullish(),
  "storage": InfraNetwork.describe(
    "Storage data plane network. Typical VLAN: 42.",
  ).nullish(),
  "storageMgmt": InfraNetworkOptionalIp.describe(
    "Storage management plane network. Typical VLAN: 37.",
  ).nullish(),
  "pdu": InfraNetwork.describe("PDU management network. Typical VLAN: 43.")
    .nullish(),
});

const PlatformProxy = z.looseObject({
  "httpProxy": z.string().describe(
    "HTTP proxy endpoint URL, or proxy bare host:port",
  ).nullish(),
  "httpsProxy": z.string().describe(
    "HTTPS proxy endpoint URL, or proxy bare host:port for 443",
  ).nullish(),
  "noProxy": z.array(z.string()).describe(
    "CIDRs, hostnames, and domain suffixes that bypass the proxy.",
  ).nullish(),
});

const InfrastructureServices = z.looseObject({
  "platformProxy": PlatformProxy.describe("Platform proxy configuration.")
    .nullish(),
  "ntpServers": z.array(z.string()).describe("NTP server IPs or hostnames.")
    .nullish(),
  "dnsServers": z.array(z.string()).describe("DNS server IPs.").nullish(),
});

const FabricProperties = z.looseObject({
  "infrastructureNetworks": InfrastructureNetworks.describe(
    "Infrastructure network definitions.",
  ).nullish(),
  "infrastructureServices": InfrastructureServices.describe(
    "Infrastructure service endpoints.",
  ).nullish(),
  "operationPolicy": z.string().describe(
    "Operation policy for device interaction.",
  ).nullish(),
  "controllerEndpoint": z.string().describe(
    "URL of the SDN controller API endpoint.",
  ).nullish(),
  "controllerCredentialRef": z.string().describe(
    "ARM resource ID of the Key Vault secret for controller credentials.",
  ).nullish(),
  "edgeConnectorId": z.string().describe(
    "ARM resource ID of the EdgeConnector.",
  ).nullish(),
  "managementMode": z.string().describe("Management mode.").nullish(),
  "controllerType": z.string().describe(
    "Controller type for device interaction.",
  ).nullish(),
  "rackCount": z.number().int().describe("Number of physical racks.").nullish(),
  "fabricSku": z.string().describe("Predefined topology identifier.").nullish(),
  "customerVnetId": z.string().describe("ARM ID of the customer's Azure VNet.")
    .nullish(),
  "customerSubnetId": z.string().describe("ARM ID of the customer's subnet.")
    .nullish(),
  "provisioningState": z.string().describe(
    "Provisioning state of the resource.",
  ).nullish(),
});

const Fabric = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Name of the Fabric.").nullish(),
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
  "properties": FabricProperties.describe("Fabric properties.").nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": FabricPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": FabricPatchablePropertiesUpdate.nullish(),
});

const REQUIRED: string[] = ["location", "properties"];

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
  "name": z.string().describe("Name of the fabric (path parameter fabricName).")
    .optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": z.object({
    "infrastructureNetworks": z.object({
      "management": z.object({
        "vlanId": z.number().int().describe("802.1Q VLAN ID.").nullish(),
        "ipv4Subnet": z.string().describe("IPv4 subnet in CIDR notation.")
          .nullish(),
        "ipv4Gateway": z.string().describe("Default gateway IP.").nullish(),
        "ipv4StartAddr": z.string().describe("Start of allocatable IP range.")
          .nullish(),
        "ipv4EndAddr": z.string().describe("End of allocatable IP range.")
          .nullish(),
        "mtu": z.number().int().describe("Maximum Transmission Unit.")
          .nullish(),
      }).describe("OAM management network. Typical VLAN: 39.").nullish(),
      "pxe": z.object({
        "vlanId": z.number().int().describe("802.1Q VLAN ID.").nullish(),
        "ipv4Subnet": z.string().describe("IPv4 subnet in CIDR notation.")
          .nullish(),
        "ipv4Gateway": z.string().describe("Default gateway IP.").nullish(),
        "ipv4StartAddr": z.string().describe("Start of allocatable IP range.")
          .nullish(),
        "ipv4EndAddr": z.string().describe("End of allocatable IP range.")
          .nullish(),
        "mtu": z.number().int().describe("Maximum Transmission Unit.")
          .nullish(),
      }).describe("PXE boot network. Typical VLAN: 40.").nullish(),
      "bmc": z.object({
        "vlanId": z.number().int().describe("802.1Q VLAN ID.").nullish(),
        "ipv4Subnet": z.string().describe("IPv4 subnet in CIDR notation.")
          .nullish(),
        "ipv4Gateway": z.string().describe("Default gateway IP.").nullish(),
        "ipv4StartAddr": z.string().describe("Start of allocatable IP range.")
          .nullish(),
        "ipv4EndAddr": z.string().describe("End of allocatable IP range.")
          .nullish(),
        "mtu": z.number().int().describe("Maximum Transmission Unit.")
          .nullish(),
      }).describe("BMC/iDRAC network. Typical VLAN: 41.").nullish(),
      "storage": z.object({
        "vlanId": z.number().int().describe("802.1Q VLAN ID.").nullish(),
        "ipv4Subnet": z.string().describe("IPv4 subnet in CIDR notation.")
          .nullish(),
        "ipv4Gateway": z.string().describe("Default gateway IP.").nullish(),
        "ipv4StartAddr": z.string().describe("Start of allocatable IP range.")
          .nullish(),
        "ipv4EndAddr": z.string().describe("End of allocatable IP range.")
          .nullish(),
        "mtu": z.number().int().describe("Maximum Transmission Unit.")
          .nullish(),
      }).describe("Storage data plane network. Typical VLAN: 42.").nullish(),
      "storageMgmt": z.object({
        "vlanId": z.number().int().describe("802.1Q VLAN ID.").nullish(),
        "ipv4Subnet": z.string().describe("IPv4 subnet in CIDR notation.")
          .nullish(),
        "ipv4Gateway": z.string().describe("Default gateway IP.").nullish(),
        "ipv4StartAddr": z.string().describe("Start of allocatable IP range.")
          .nullish(),
        "ipv4EndAddr": z.string().describe("End of allocatable IP range.")
          .nullish(),
        "mtu": z.number().int().describe("Maximum Transmission Unit.")
          .nullish(),
      }).describe("Storage management plane network. Typical VLAN: 37.")
        .nullish(),
      "pdu": z.object({
        "vlanId": z.number().int().describe("802.1Q VLAN ID.").nullish(),
        "ipv4Subnet": z.string().describe("IPv4 subnet in CIDR notation.")
          .nullish(),
        "ipv4Gateway": z.string().describe("Default gateway IP.").nullish(),
        "ipv4StartAddr": z.string().describe("Start of allocatable IP range.")
          .nullish(),
        "ipv4EndAddr": z.string().describe("End of allocatable IP range.")
          .nullish(),
        "mtu": z.number().int().describe("Maximum Transmission Unit.")
          .nullish(),
      }).describe("PDU management network. Typical VLAN: 43.").nullish(),
    }).describe("Infrastructure network definitions.").nullish(),
    "infrastructureServices": z.object({
      "platformProxy": z.object({
        "httpProxy": z.string().describe(
          "HTTP proxy endpoint URL, or proxy bare host:port",
        ).nullish(),
        "httpsProxy": z.string().describe(
          "HTTPS proxy endpoint URL, or proxy bare host:port for 443",
        ).nullish(),
        "noProxy": z.array(z.string()).describe(
          "CIDRs, hostnames, and domain suffixes that bypass the proxy.",
        ).nullish(),
      }).describe("Platform proxy configuration.").nullish(),
      "ntpServers": z.array(z.string()).describe("NTP server IPs or hostnames.")
        .nullish(),
      "dnsServers": z.array(z.string()).describe("DNS server IPs.").nullish(),
    }).describe("Infrastructure service endpoints.").nullish(),
    "operationPolicy": z.string().describe(
      "Operation policy for device interaction. Known values: validateOnly, fullControl.",
    ).nullish(),
    "controllerEndpoint": z.string().describe(
      "URL of the SDN controller API endpoint.",
    ).nullish(),
    "controllerCredentialRef": z.string().describe(
      "ARM resource ID of the Key Vault secret for controller credentials.",
    ).nullish(),
    "edgeConnectorId": z.string().describe(
      "ARM resource ID of the EdgeConnector. Set at create; cannot change.",
    ).nullish(),
    "managementMode": z.string().describe(
      "Management mode. Known values: unmanaged, managed. Set at create; cannot change.",
    ).nullish(),
    "controllerType": z.string().describe(
      "Controller type for device interaction. Known values: ciscoAci, aristaCloudVision, direct.",
    ).nullish(),
    "rackCount": z.number().int().describe("Number of physical racks.")
      .nullish(),
    "fabricSku": z.string().describe("Predefined topology identifier.")
      .nullish(),
    "customerVnetId": z.string().describe(
      "ARM ID of the customer's Azure VNet.",
    ).nullish(),
    "customerSubnetId": z.string().describe("ARM ID of the customer's subnet.")
      .nullish(),
  }).describe("Fabric properties.").nullish(),
});

/** Swamp extension model for Microsoft.ManagedNetworkFabric/fabrics. Registered at `@swamp/azure/managednetworkfabric/fabric`. */
export const model = {
  type: "@swamp/azure/managednetworkfabric/fabric",
  version: "2026.12.17.1",
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description:
        "Microsoft.ManagedNetworkFabric/fabrics as last read from Azure",
      schema: Fabric,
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
      description: "A fabric found by list, named from its ARM ID",
      schema: Fabric,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the fabric, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets the specified Fabric.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the fabric is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Updates a Fabric.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes the specified Fabric.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List fabric resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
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
