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

// Auto-generated extension model for @swamp/azure/workloads/sap-virtual-instance
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Workloads/sapVirtualInstances.
 *
 * Define the Virtual Instance for SAP solutions resource.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Workloads/sapVirtualInstances/{sapVirtualInstanceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-09-01",
      "2023-10-01-preview",
      "2023-04-01",
      "2022-11-01-preview",
      "2021-12-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Workloads/sapVirtualInstances/{sapVirtualInstanceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-09-01",
      "2023-10-01-preview",
      "2023-04-01",
      "2022-11-01-preview",
      "2021-12-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Workloads/sapVirtualInstances/{sapVirtualInstanceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-09-01",
      "2023-10-01-preview",
      "2023-04-01",
      "2022-11-01-preview",
      "2021-12-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Workloads/sapVirtualInstances/{sapVirtualInstanceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2024-09-01",
      "2023-10-01-preview",
      "2023-04-01",
      "2022-11-01-preview",
      "2021-12-01-preview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Workloads/sapVirtualInstances",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-09-01",
      "2023-10-01-preview",
      "2023-04-01",
      "2022-11-01-preview",
      "2021-12-01-preview",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Workloads/sapVirtualInstances",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-09-01",
      "2023-10-01-preview",
      "2023-04-01",
      "2022-11-01-preview",
      "2021-12-01-preview",
    ],
  },
  "start": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Workloads/sapVirtualInstances/{sapVirtualInstanceName}/start",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "startVm",
        "wire": "startVm",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-09-01",
      "2023-10-01-preview",
      "2023-04-01",
      "2022-11-01-preview",
      "2021-12-01-preview",
    ],
  },
  "stop": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Workloads/sapVirtualInstances/{sapVirtualInstanceName}/stop",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "softStopTimeoutSeconds",
        "wire": "softStopTimeoutSeconds",
      },
      {
        "arg": "deallocateVm",
        "wire": "deallocateVm",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-09-01",
      "2023-10-01-preview",
      "2023-04-01",
      "2022-11-01-preview",
      "2021-12-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Workloads",
    "resourceType": "sapVirtualInstances",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Workloads/sapVirtualInstances/{sapVirtualInstanceName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "sapVirtualInstanceName": "name",
    },
    "knownApiVersions": [
      "2024-09-01",
      "2023-10-01-preview",
      "2023-04-01",
      "2022-11-01-preview",
      "2021-12-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2024-09-01",
        null,
      ],
      [
        "tags",
        "2023-04-01",
        null,
      ],
      [
        "location",
        "2023-04-01",
        null,
      ],
      [
        "properties",
        "2023-04-01",
        null,
      ],
      [
        "properties.environment",
        "2023-04-01",
        null,
      ],
      [
        "properties.sapProduct",
        "2023-04-01",
        null,
      ],
      [
        "properties.managedResourcesNetworkAccessType",
        "2024-09-01",
        null,
      ],
      [
        "properties.configuration",
        "2023-04-01",
        null,
      ],
      [
        "properties.configuration.configurationType",
        "2023-04-01",
        null,
      ],
      [
        "properties.managedResourceGroupConfiguration",
        "2023-04-01",
        null,
      ],
      [
        "properties.managedResourceGroupConfiguration.name",
        "2023-04-01",
        null,
      ],
      [
        "identity",
        "2023-04-01",
        null,
      ],
      [
        "identity.type",
        "2023-04-01",
        null,
      ],
      [
        "identity.userAssignedIdentities",
        "2023-04-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const SAPConfigurationInput: z.ZodType = z.looseObject({
  "configurationType": z.string().describe(
    "The configuration type. Eg: Deployment/Discovery Known values: Deployment, Discovery, DeploymentWithOSConfig.",
  ),
});

const ManagedRGConfigurationInput: z.ZodType = z.object({
  "name": z.string().describe("Managed resource group name").nullish(),
});

const SAPVirtualInstancePropertiesInput: z.ZodType = z.object({
  "environment": z.string().describe(
    "Defines the environment type - Production/Non Production. Known values: NonProd, Prod. Set at create; cannot change.",
  ),
  "sapProduct": z.string().describe(
    "Defines the SAP Product type. Known values: ECC, S4HANA, Other. Set at create; cannot change.",
  ),
  "managedResourcesNetworkAccessType": z.string().describe(
    "Specifies the network access configuration for the resources that will be deployed in the Managed Resource Group. The options to choose from are Public and Private. If 'Private' is chosen, the Storage Account service tag should be enabled on the subnets in which the SAP VMs exist. This is required for establishing connectivity between VM extensions and the managed resource group storage account. This setting is currently applicable only to Storage Account. Learn more here https://go.microsoft.com/fwlink/?linkid=2247228 Known values: Public, Private.",
  ).nullish(),
  "configuration": SAPConfigurationInput.describe(
    "Defines if the SAP system is being created using Azure Center for SAP solutions (ACSS) or if an existing SAP system is being registered with ACSS",
  ),
  "managedResourceGroupConfiguration": ManagedRGConfigurationInput.describe(
    "Managed resource group configuration",
  ).nullish(),
});

const UserAssignedIdentityInput: z.ZodType = z.object({});

const SAPVirtualInstanceIdentityInput: z.ZodType = z.object({
  "type": z.string().describe(
    "The type of managed identity assigned to this resource. Known values: None, UserAssigned.",
  ),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityInput.nullable().nullable(),
  ).describe("The identities assigned to this resource by the user.").nullish(),
});

const NetworkConfigurationInput: z.ZodType = z.object({
  "isSecondaryIpEnabled": z.boolean().describe(
    "Specifies whether a secondary IP address should be added to the network interface on all VMs of the SAP system being deployed",
  ).nullish(),
});

const ImageReferenceInput: z.ZodType = z.object({
  "publisher": z.string().describe("The image publisher.").nullish(),
  "offer": z.string().describe(
    "Specifies the offer of the platform image or marketplace image used to create the virtual machine.",
  ).nullish(),
  "sku": z.string().describe("The image SKU.").nullish(),
  "version": z.string().describe(
    "Specifies the version of the platform image or marketplace image used to create the virtual machine. The allowed formats are Major.Minor.Build or 'latest'. Major, Minor, and Build are decimal numbers. Specify 'latest' to use the latest version of an image available at deploy time. Even if you use 'latest', the VM image will not automatically update after deploy time even if a new version becomes available.",
  ).nullish(),
  "id": z.string().describe(
    "Specifies the ARM resource ID of the Azure Compute Gallery image version used for creating ACSS VMs. You will need to provide this input when you choose to deploy virtual machines in ACSS with OS image from the Azure Compute gallery.",
  ).nullish(),
});

const OSConfigurationInput: z.ZodType = z.looseObject({
  "osType": z.string().describe("The OS Type Known values: Linux, Windows."),
});

const OSProfileInput: z.ZodType = z.object({
  "adminUsername": z.string().describe(
    'Specifies the name of the administrator account. <br><br> This property cannot be updated after the VM is created. <br><br> **Windows-only restriction:** Cannot end in "." <br><br> **Disallowed values:** "administrator", "admin", "user", "user1", "test", "user2", "test1", "user3", "admin1", "1", "123", "a", "actuser", "adm", "admin2", "aspnet", "backup", "console", "david", "guest", "john", "owner", "root", "server", "sql", "support", "support_388945a0", "sys", "test2", "test3", "user4", "user5". <br><br> **Minimum-length (Linux):** 1  character <br><br> **Max-length (Linux):** 64 characters <br><br> **Max-length (Windows):** 20 characters.',
  ).nullish(),
  "adminPassword": z.string().meta({ sensitive: true }).describe(
    'Specifies the password of the administrator account. <br><br> **Minimum-length (Windows):** 8 characters <br><br> **Minimum-length (Linux):** 6 characters <br><br> **Max-length (Windows):** 123 characters <br><br> **Max-length (Linux):** 72 characters <br><br> **Complexity requirements:** 3 out of 4 conditions below need to be fulfilled <br> Has lower characters <br>Has upper characters <br> Has a digit <br> Has a special character (Regex match [\\W_]) <br><br> **Disallowed values:** "abc@123", "P@$$w0rd", "P@ssw0rd", "P@ssword123", "Pa$$word", "pass@word1", "Password!", "Password1", "Password22", "iloveyou!" <br><br> For resetting the password, see [How to reset the Remote Desktop service or its login password in a Windows VM](https://learn.microsoft.com/troubleshoot/azure/virtual-machines/reset-rdp) <br><br> For resetting root password, see [Manage users, SSH, and check or repair disks on Azure Linux VMs using the VMAccess Extension](https://learn.microsoft.com/troubleshoot/azure/virtual-machines/troubleshoot-ssh-connection)',
  ).nullish(),
  "osConfiguration": OSConfigurationInput.describe(
    "Specifies Windows operating system settings on the virtual machine.",
  ).nullish(),
});

const VirtualMachineConfigurationInput: z.ZodType = z.object({
  "vmSize": z.string().describe("The virtual machine size."),
  "imageReference": ImageReferenceInput.describe("The image reference."),
  "osProfile": OSProfileInput.describe("The OS profile."),
});

const DiskSkuInput: z.ZodType = z.object({
  "name": z.string().describe(
    "Defines the disk sku name. Known values: Standard_LRS, Premium_LRS, StandardSSD_LRS, UltraSSD_LRS, Premium_ZRS, StandardSSD_ZRS, PremiumV2_LRS.",
  ).nullish(),
});

const DiskVolumeConfigurationInput: z.ZodType = z.object({
  "count": z.number().int().describe(
    "The total number of disks required for the concerned volume.",
  ).nullish(),
  "sizeGB": z.number().int().describe("The disk size in GB.").nullish(),
  "sku": DiskSkuInput.describe("The disk SKU details.").nullish(),
});

const DiskConfigurationInput: z.ZodType = z.object({
  "diskVolumeConfigurations": z.record(
    z.string(),
    DiskVolumeConfigurationInput.nullable(),
  ).describe(
    "The disk configuration for the db volume. For HANA, Required volumes are: ['hana/data', 'hana/log', hana/shared', 'usr/sap', 'os'], Optional volume : ['backup'].",
  ).nullish(),
});

const NetworkInterfaceResourceNamesInput: z.ZodType = z.object({
  "networkInterfaceName": z.string().describe(
    "The full name for network interface. If name is not provided, service uses a default name based on the deployment type. For SingleServer, default name is {SID}-Nic. In case of HA-AvZone systems, default name will be {SID}-{App/ASCS/DB}-Zone{A/B}-Nic with an incrementor at the end in case of more than 1 instance per layer. For distributed and HA-AvSet systems, default name will be {SID}-{App/ASCS/DB}-Nic with an incrementor at the end in case of more than 1 instance per layer.",
  ).nullish(),
});

const VirtualMachineResourceNamesInput: z.ZodType = z.object({
  "vmName": z.string().describe(
    "The full name for virtual machine. The length of this field can be upto 64 characters. If name is not provided, service uses a default name based on the deployment type. For SingleServer, default name is {SID}vm. In case of HA-AvZone systems, default name will be {SID}{app/ascs/db}z{a/b}vm with an incrementor at the end in case of more than 1 vm per layer. For distributed and HA-AvSet systems, default name will be {SID}{app/ascs/db}vm with an incrementor at the end in case of more than 1 vm per layer.",
  ).nullish(),
  "hostName": z.string().describe(
    "The full name for virtual-machine's host (computer name). Currently, ACSS only supports host names which are less than or equal to 13 characters long. If this value is not provided, vmName will be used as host name.",
  ).nullish(),
  "networkInterfaces": z.array(NetworkInterfaceResourceNamesInput).describe(
    "The list of network interface name objects for the selected virtual machine. Currently, only one network interface is supported per virtual machine.",
  ).nullish(),
  "osDiskName": z.string().describe(
    "The full name for OS disk attached to the VM. If this value is not provided, it will be named by ARM as per its default naming standards (prefixed with vm name). There is only one OS disk attached per Virtual Machine.",
  ).nullish(),
  "dataDiskNames": z.record(z.string(), z.array(z.string()).nullable())
    .describe(
      "The full resource names for virtual machine data disks. This is a dictionary containing list of names of data disks per volume. Currently supported volumes for database layer are ['hana/data', 'hana/log', hana/shared', 'usr/sap', 'os', 'backup']. For application and cs layers, only 'default' volume is supported",
    ).nullish(),
});

const LoadBalancerResourceNamesInput: z.ZodType = z.object({
  "loadBalancerName": z.string().describe(
    "The full resource name for load balancer. If this value is not provided, load balancer will be name as {ASCS/DB}-loadBalancer.",
  ).nullish(),
  "frontendIpConfigurationNames": z.array(z.string()).describe(
    "The list of frontend IP configuration names. If provided as input, size of this list should be 2 for cs layer and should be 1 for database layer.",
  ).nullish(),
  "backendPoolNames": z.array(z.string()).describe(
    "The list of backend pool names. Currently, ACSS deploys only one backend pool and hence, size of this list should be 1",
  ).nullish(),
  "healthProbeNames": z.array(z.string()).describe(
    "The list of health probe names. If provided as input, size of this list should be 2 for cs layer and should be 1 for database layer.",
  ).nullish(),
});

const CentralServerFullResourceNamesInput: z.ZodType = z.object({
  "virtualMachines": z.array(VirtualMachineResourceNamesInput).describe(
    "The list of names for all ASCS virtual machines to be deployed. The number of entries in this list should be equal to the number VMs to be created for ASCS layer. At maximum, there can be two virtual machines at this layer: ASCS and ERS.",
  ).nullish(),
  "availabilitySetName": z.string().describe(
    "The full name for availability set. In case name is not provided, it will be defaulted to {SID}-ASCS-AvSet.",
  ).nullish(),
  "loadBalancer": LoadBalancerResourceNamesInput.describe(
    "The resource names object for load balancer and related resources.",
  ).nullish(),
});

const ApplicationServerFullResourceNamesInput: z.ZodType = z.object({
  "virtualMachines": z.array(VirtualMachineResourceNamesInput).describe(
    "The list of virtual machine naming details.",
  ).nullish(),
  "availabilitySetName": z.string().describe(
    "The full name for availability set. In case name is not provided, it will be defaulted to {SID}-App-AvSet.",
  ).nullish(),
});

const DatabaseServerFullResourceNamesInput: z.ZodType = z.object({
  "virtualMachines": z.array(VirtualMachineResourceNamesInput).describe(
    "The list of virtual machine naming details.",
  ).nullish(),
  "availabilitySetName": z.string().describe(
    "The full name for availability set. In case name is not provided, it will be defaulted to {SID}-DB-AvSet.",
  ).nullish(),
  "loadBalancer": LoadBalancerResourceNamesInput.describe(
    "The resource names object for load balancer and related resources.",
  ).nullish(),
});

const SharedStorageResourceNamesInput: z.ZodType = z.object({
  "sharedStorageAccountName": z.string().describe(
    "The full name of the shared storage account. If it is not provided, it will be defaulted to {SID}nfs{guid of 15 chars}.",
  ).nullish(),
  "sharedStorageAccountPrivateEndPointName": z.string().describe(
    "The full name of private end point for the shared storage account. If it is not provided, it will be defaulted to {storageAccountName}_pe",
  ).nullish(),
});

const CentralServerConfigurationInput: z.ZodType = z.object({
  "subnetId": z.string().describe("The subnet id."),
  "virtualMachineConfiguration": VirtualMachineConfigurationInput.describe(
    "Gets or sets the virtual machine configuration.",
  ),
  "instanceCount": z.number().int().describe(
    "The number of central server VMs.",
  ),
});

const ApplicationServerConfigurationInput: z.ZodType = z.object({
  "subnetId": z.string().describe("The subnet id."),
  "virtualMachineConfiguration": VirtualMachineConfigurationInput.describe(
    "Gets or sets the virtual machine configuration.",
  ),
  "instanceCount": z.number().int().describe(
    "The number of app server instances.",
  ),
});

const DatabaseConfigurationInput: z.ZodType = z.object({
  "databaseType": z.string().describe(
    "The database type. Known values: HANA, DB2.",
  ).nullish(),
  "subnetId": z.string().describe("The subnet id."),
  "virtualMachineConfiguration": VirtualMachineConfigurationInput.describe(
    "Gets or sets the virtual machine configuration.",
  ),
  "instanceCount": z.number().int().describe("The number of database VMs."),
  "diskConfiguration": DiskConfigurationInput.describe(
    "Gets or sets the disk configuration.",
  ).nullish(),
});

const HighAvailabilityConfigurationInput: z.ZodType = z.object({
  "highAvailabilityType": z.string().describe(
    "The high availability type. Known values: AvailabilitySet, AvailabilityZone.",
  ),
});

const FileShareConfigurationInput: z.ZodType = z.looseObject({
  "configurationType": z.string().describe(
    "The type of file share config, eg: Mount/CreateAndMount/Skip. Known values: Skip, CreateAndMount, Mount.",
  ),
});

const StorageConfigurationInput: z.ZodType = z.object({
  "transportFileShareConfiguration": FileShareConfigurationInput.describe(
    "The properties of the transport directory attached to the VIS. The default for transportFileShareConfiguration is the createAndMount flow if storage configuration is missing.",
  ).nullish(),
});

const HighAvailabilitySoftwareConfigurationInput: z.ZodType = z.object({
  "fencingClientId": z.string().describe("The fencing client id."),
  "fencingClientPassword": z.string().meta({ sensitive: true }).describe(
    "The fencing client id secret/password. The secret should never expire. This will be used pacemaker to start/stop the cluster VMs.",
  ),
});

const DeployerVmPackagesInput: z.ZodType = z.object({
  "url": z.string().describe("The URL to the deployer VM packages file.")
    .nullish(),
  "storageAccountId": z.string().describe(
    "The deployer VM packages storage account id",
  ).nullish(),
});

const OsSapConfigurationInput: z.ZodType = z.object({
  "deployerVmPackages": DeployerVmPackagesInput.describe(
    "The url and storage account ID where deployer VM packages are uploaded",
  ).nullish(),
  "sapFqdn": z.string().describe("The FQDN to set for the SAP system")
    .nullish(),
});

const DiscoveryConfigurationCreate: z.ZodType = z.object({
  "configurationType": z.literal("Discovery"),
  "centralServerVmId": z.string().nullish(),
  "managedRgStorageAccountName": z.string().nullish(),
});

const NetworkConfigurationCreate: z.ZodType = z.object({
  "isSecondaryIpEnabled": z.boolean().nullish(),
});

const ImageReferenceCreate: z.ZodType = z.object({
  "publisher": z.string().nullish(),
  "offer": z.string().nullish(),
  "sku": z.string().nullish(),
  "version": z.string().nullish(),
  "id": z.string().nullish(),
});

const WindowsConfigurationCreate: z.ZodType = z.object({
  "osType": z.literal("Windows"),
});

const SshPublicKeyCreate: z.ZodType = z.object({
  "keyData": z.string().nullish(),
});

const SshConfigurationCreate: z.ZodType = z.object({
  "publicKeys": z.array(SshPublicKeyCreate).nullish(),
});

const SshKeyPairCreate: z.ZodType = z.object({
  "publicKey": z.string().nullish(),
  "privateKey": z.string().nullish(),
});

const LinuxConfigurationCreate: z.ZodType = z.object({
  "osType": z.literal("Linux"),
  "disablePasswordAuthentication": z.boolean().nullish(),
  "ssh": SshConfigurationCreate.nullish(),
  "sshKeyPair": SshKeyPairCreate.nullish(),
});

const OSConfigurationCreate: z.ZodType = z.union([
  WindowsConfigurationCreate,
  LinuxConfigurationCreate,
  z.object({
    "osType": z.string().nullish(),
  }),
]);

const OSProfileCreate: z.ZodType = z.object({
  "adminUsername": z.string().nullish(),
  "adminPassword": z.string().nullish(),
  "osConfiguration": OSConfigurationCreate.nullish(),
});

const VirtualMachineConfigurationCreate: z.ZodType = z.object({
  "vmSize": z.string().nullish(),
  "imageReference": ImageReferenceCreate.nullish(),
  "osProfile": OSProfileCreate.nullish(),
});

const DiskSkuCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
});

const DiskVolumeConfigurationCreate: z.ZodType = z.object({
  "count": z.number().int().nullish(),
  "sizeGB": z.number().int().nullish(),
  "sku": DiskSkuCreate.nullish(),
});

const DiskConfigurationCreate: z.ZodType = z.object({
  "diskVolumeConfigurations": z.record(
    z.string(),
    DiskVolumeConfigurationCreate.nullable(),
  ).nullish(),
});

const NetworkInterfaceResourceNamesCreate: z.ZodType = z.object({
  "networkInterfaceName": z.string().nullish(),
});

const VirtualMachineResourceNamesCreate: z.ZodType = z.object({
  "vmName": z.string().nullish(),
  "hostName": z.string().nullish(),
  "networkInterfaces": z.array(NetworkInterfaceResourceNamesCreate).nullish(),
  "osDiskName": z.string().nullish(),
  "dataDiskNames": z.record(z.string(), z.array(z.string()).nullable())
    .nullish(),
});

const SingleServerFullResourceNamesCreate: z.ZodType = z.object({
  "namingPatternType": z.literal("FullResourceName"),
  "virtualMachine": VirtualMachineResourceNamesCreate.nullish(),
});

const SingleServerCustomResourceNamesCreate: z.ZodType = z.union([
  SingleServerFullResourceNamesCreate,
  z.object({
    "namingPatternType": z.string().nullish(),
  }),
]);

const SingleServerConfigurationCreate: z.ZodType = z.object({
  "appResourceGroup": z.string().nullish(),
  "deploymentType": z.literal("SingleServer"),
  "networkConfiguration": NetworkConfigurationCreate.nullish(),
  "databaseType": z.string().nullish(),
  "subnetId": z.string().nullish(),
  "virtualMachineConfiguration": VirtualMachineConfigurationCreate.nullish(),
  "dbDiskConfiguration": DiskConfigurationCreate.nullish(),
  "customResourceNames": SingleServerCustomResourceNamesCreate.nullish(),
});

const CentralServerConfigurationCreate: z.ZodType = z.object({
  "subnetId": z.string().nullish(),
  "virtualMachineConfiguration": VirtualMachineConfigurationCreate.nullish(),
  "instanceCount": z.number().int().nullish(),
});

const ApplicationServerConfigurationCreate: z.ZodType = z.object({
  "subnetId": z.string().nullish(),
  "virtualMachineConfiguration": VirtualMachineConfigurationCreate.nullish(),
  "instanceCount": z.number().int().nullish(),
});

const DatabaseConfigurationCreate: z.ZodType = z.object({
  "databaseType": z.string().nullish(),
  "subnetId": z.string().nullish(),
  "virtualMachineConfiguration": VirtualMachineConfigurationCreate.nullish(),
  "instanceCount": z.number().int().nullish(),
  "diskConfiguration": DiskConfigurationCreate.nullish(),
});

const HighAvailabilityConfigurationCreate: z.ZodType = z.object({
  "highAvailabilityType": z.string().nullish(),
});

const SkipFileShareConfigurationCreate: z.ZodType = z.object({
  "configurationType": z.literal("Skip"),
});

const CreateAndMountFileShareConfigurationCreate: z.ZodType = z.object({
  "configurationType": z.literal("CreateAndMount"),
  "resourceGroup": z.string().nullish(),
  "storageAccountName": z.string().nullish(),
});

const MountFileShareConfigurationCreate: z.ZodType = z.object({
  "configurationType": z.literal("Mount"),
  "id": z.string().nullish(),
  "privateEndpointId": z.string().nullish(),
});

const FileShareConfigurationCreate: z.ZodType = z.union([
  SkipFileShareConfigurationCreate,
  CreateAndMountFileShareConfigurationCreate,
  MountFileShareConfigurationCreate,
  z.object({
    "configurationType": z.string().nullish(),
  }),
]);

const StorageConfigurationCreate: z.ZodType = z.object({
  "transportFileShareConfiguration": FileShareConfigurationCreate.nullish(),
});

const LoadBalancerResourceNamesCreate: z.ZodType = z.object({
  "loadBalancerName": z.string().nullish(),
  "frontendIpConfigurationNames": z.array(z.string()).nullish(),
  "backendPoolNames": z.array(z.string()).nullish(),
  "healthProbeNames": z.array(z.string()).nullish(),
});

const CentralServerFullResourceNamesCreate: z.ZodType = z.object({
  "virtualMachines": z.array(VirtualMachineResourceNamesCreate).nullish(),
  "availabilitySetName": z.string().nullish(),
  "loadBalancer": LoadBalancerResourceNamesCreate.nullish(),
});

const ApplicationServerFullResourceNamesCreate: z.ZodType = z.object({
  "virtualMachines": z.array(VirtualMachineResourceNamesCreate).nullish(),
  "availabilitySetName": z.string().nullish(),
});

const DatabaseServerFullResourceNamesCreate: z.ZodType = z.object({
  "virtualMachines": z.array(VirtualMachineResourceNamesCreate).nullish(),
  "availabilitySetName": z.string().nullish(),
  "loadBalancer": LoadBalancerResourceNamesCreate.nullish(),
});

const SharedStorageResourceNamesCreate: z.ZodType = z.object({
  "sharedStorageAccountName": z.string().nullish(),
  "sharedStorageAccountPrivateEndPointName": z.string().nullish(),
});

const ThreeTierFullResourceNamesCreate: z.ZodType = z.object({
  "namingPatternType": z.literal("FullResourceName"),
  "centralServer": CentralServerFullResourceNamesCreate.nullish(),
  "applicationServer": ApplicationServerFullResourceNamesCreate.nullish(),
  "databaseServer": DatabaseServerFullResourceNamesCreate.nullish(),
  "sharedStorage": SharedStorageResourceNamesCreate.nullish(),
});

const ThreeTierCustomResourceNamesCreate: z.ZodType = z.union([
  ThreeTierFullResourceNamesCreate,
  z.object({
    "namingPatternType": z.string().nullish(),
  }),
]);

const ThreeTierConfigurationCreate: z.ZodType = z.object({
  "appResourceGroup": z.string().nullish(),
  "deploymentType": z.literal("ThreeTier"),
  "networkConfiguration": NetworkConfigurationCreate.nullish(),
  "centralServer": CentralServerConfigurationCreate.nullish(),
  "applicationServer": ApplicationServerConfigurationCreate.nullish(),
  "databaseServer": DatabaseConfigurationCreate.nullish(),
  "highAvailabilityConfig": HighAvailabilityConfigurationCreate.nullish(),
  "storageConfiguration": StorageConfigurationCreate.nullish(),
  "customResourceNames": ThreeTierCustomResourceNamesCreate.nullish(),
});

const InfrastructureConfigurationCreate: z.ZodType = z.union([
  SingleServerConfigurationCreate,
  ThreeTierConfigurationCreate,
  z.object({
    "appResourceGroup": z.string().nullish(),
    "deploymentType": z.string().nullish(),
  }),
]);

const HighAvailabilitySoftwareConfigurationCreate: z.ZodType = z.object({
  "fencingClientId": z.string().nullish(),
  "fencingClientPassword": z.string().nullish(),
});

const ServiceInitiatedSoftwareConfigurationCreate: z.ZodType = z.object({
  "softwareInstallationType": z.literal("ServiceInitiated"),
  "bomUrl": z.string().nullish(),
  "softwareVersion": z.string().nullish(),
  "sapBitsStorageAccountId": z.string().nullish(),
  "sapFqdn": z.string().nullish(),
  "sshPrivateKey": z.string().nullish(),
  "highAvailabilitySoftwareConfiguration":
    HighAvailabilitySoftwareConfigurationCreate.nullish(),
});

const SAPInstallWithoutOSConfigSoftwareConfigurationCreate: z.ZodType = z
  .object({
    "softwareInstallationType": z.literal("SAPInstallWithoutOSConfig"),
    "bomUrl": z.string().nullish(),
    "sapBitsStorageAccountId": z.string().nullish(),
    "softwareVersion": z.string().nullish(),
    "highAvailabilitySoftwareConfiguration":
      HighAvailabilitySoftwareConfigurationCreate.nullish(),
  });

const ExternalInstallationSoftwareConfigurationCreate: z.ZodType = z.object({
  "softwareInstallationType": z.literal("External"),
  "centralServerVmId": z.string().nullish(),
});

const SoftwareConfigurationCreate: z.ZodType = z.union([
  ServiceInitiatedSoftwareConfigurationCreate,
  SAPInstallWithoutOSConfigSoftwareConfigurationCreate,
  ExternalInstallationSoftwareConfigurationCreate,
  z.object({
    "softwareInstallationType": z.string().nullish(),
  }),
]);

const DeploymentConfigurationCreate: z.ZodType = z.object({
  "configurationType": z.literal("Deployment"),
  "appLocation": z.string().nullish(),
  "infrastructureConfiguration": InfrastructureConfigurationCreate.nullish(),
  "softwareConfiguration": SoftwareConfigurationCreate.nullish(),
});

const DeployerVmPackagesCreate: z.ZodType = z.object({
  "url": z.string().nullish(),
  "storageAccountId": z.string().nullish(),
});

const OsSapConfigurationCreate: z.ZodType = z.object({
  "deployerVmPackages": DeployerVmPackagesCreate.nullish(),
  "sapFqdn": z.string().nullish(),
});

const DeploymentWithOSConfigurationCreate: z.ZodType = z.object({
  "configurationType": z.literal("DeploymentWithOSConfig"),
  "appLocation": z.string().nullish(),
  "infrastructureConfiguration": InfrastructureConfigurationCreate.nullish(),
  "softwareConfiguration": SoftwareConfigurationCreate.nullish(),
  "osSapConfiguration": OsSapConfigurationCreate.nullish(),
});

const SAPConfigurationCreate: z.ZodType = z.union([
  DiscoveryConfigurationCreate,
  DeploymentConfigurationCreate,
  DeploymentWithOSConfigurationCreate,
  z.object({
    "configurationType": z.string().nullish(),
  }),
]);

const ManagedRGConfigurationCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
});

const SAPVirtualInstancePropertiesCreate: z.ZodType = z.object({
  "environment": z.string().nullish(),
  "sapProduct": z.string().nullish(),
  "managedResourcesNetworkAccessType": z.string().nullish(),
  "configuration": SAPConfigurationCreate.nullish(),
  "managedResourceGroupConfiguration": ManagedRGConfigurationCreate.nullish(),
});

const UserAssignedIdentityCreate: z.ZodType = z.object({});

const SAPVirtualInstanceIdentityCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityCreate.nullable().nullable(),
  ).nullish(),
});

const UserAssignedIdentityUpdate: z.ZodType = z.object({});

const SAPVirtualInstanceIdentityUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityUpdate.nullable().nullable(),
  ).nullish(),
});

const UpdateSAPVirtualInstancePropertiesUpdate: z.ZodType = z.object({
  "managedResourcesNetworkAccessType": z.string().nullish(),
});

const SystemData: z.ZodType = z.looseObject({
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

const SAPConfiguration: z.ZodType = z.looseObject({
  "configurationType": z.string().describe(
    "The configuration type. Eg: Deployment/Discovery",
  ).nullish(),
});

const ManagedRGConfiguration: z.ZodType = z.looseObject({
  "name": z.string().describe("Managed resource group name").nullish(),
});

const ErrorDefinition: z.ZodType = z.looseObject({
  "code": z.string().describe(
    "Service specific error code which serves as the substatus for the HTTP error code.",
  ).nullish(),
  "message": z.string().describe("Description of the error.").nullish(),
  "details": z.array(z.lazy(() => ErrorDefinition)).describe(
    "Internal error details.",
  ).nullish(),
});

const SAPVirtualInstanceError: z.ZodType = z.looseObject({
  "properties": ErrorDefinition.describe(
    "The Virtual Instance for SAP error body.",
  ).nullish(),
});

const SAPVirtualInstanceProperties: z.ZodType = z.looseObject({
  "environment": z.string().describe(
    "Defines the environment type - Production/Non Production.",
  ).nullish(),
  "sapProduct": z.string().describe("Defines the SAP Product type.").nullish(),
  "managedResourcesNetworkAccessType": z.string().describe(
    "Specifies the network access configuration for the resources that will be deployed in the Managed Resource Group. The options to choose from are Public and Private. If 'Private' is chosen, the Storage Account service tag should be enabled on the subnets in which the SAP VMs exist. This is required for establishing connectivity between VM extensions and the managed resource group storage account. This setting is currently applicable only to Storage Account. Learn more here https://go.microsoft.com/fwlink/?linkid=2247228",
  ).nullish(),
  "configuration": SAPConfiguration.describe(
    "Defines if the SAP system is being created using Azure Center for SAP solutions (ACSS) or if an existing SAP system is being registered with ACSS",
  ).nullish(),
  "managedResourceGroupConfiguration": ManagedRGConfiguration.describe(
    "Managed resource group configuration",
  ).nullish(),
  "status": z.string().describe("Defines the SAP Instance status.").nullish(),
  "health": z.string().describe("Defines the health of SAP Instances.")
    .nullish(),
  "state": z.string().describe("Defines the Virtual Instance for SAP state.")
    .nullish(),
  "provisioningState": z.string().describe("Defines the provisioning states.")
    .nullish(),
  "errors": SAPVirtualInstanceError.describe(
    "Indicates any errors on the Virtual Instance for SAP solutions resource.",
  ).nullish(),
});

const UserAssignedIdentity: z.ZodType = z.looseObject({
  "principalId": z.string().describe(
    "The principal ID of the assigned identity.",
  ).nullish(),
  "clientId": z.string().describe("The client ID of the assigned identity.")
    .nullish(),
});

const SAPVirtualInstanceIdentity: z.ZodType = z.looseObject({
  "type": z.string().describe(
    "The type of managed identity assigned to this resource.",
  ).nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentity.nullable().nullable(),
  ).describe("The identities assigned to this resource by the user.").nullish(),
});

const SAPVirtualInstance: z.ZodType = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe(
    "The name of the Virtual Instances for SAP solutions resource",
  ).nullish(),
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
  "properties": SAPVirtualInstanceProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
  "identity": SAPVirtualInstanceIdentity.describe(
    "The managed service identities assigned to this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": SAPVirtualInstancePropertiesCreate.nullish(),
  "identity": SAPVirtualInstanceIdentityCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "identity": SAPVirtualInstanceIdentityUpdate.nullish(),
  "properties": UpdateSAPVirtualInstancePropertiesUpdate.nullish(),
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
    "Name of the sap-virtual-instance (path parameter sapVirtualInstanceName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": z.object({
    "environment": z.string().describe(
      "Defines the environment type - Production/Non Production. Known values: NonProd, Prod. Set at create; cannot change.",
    ).nullish(),
    "sapProduct": z.string().describe(
      "Defines the SAP Product type. Known values: ECC, S4HANA, Other. Set at create; cannot change.",
    ).nullish(),
    "managedResourcesNetworkAccessType": z.string().describe(
      "Specifies the network access configuration for the resources that will be deployed in the Managed Resource Group. The options to choose from are Public and Private. If 'Private' is chosen, the Storage Account service tag should be enabled on the subnets in which the SAP VMs exist. This is required for establishing connectivity between VM extensions and the managed resource group storage account. This setting is currently applicable only to Storage Account. Learn more here https://go.microsoft.com/fwlink/?linkid=2247228 Known values: Public, Private.",
    ).nullish(),
    "configuration": z.looseObject({
      "configurationType": z.union([
        z.string(),
        z.literal("Discovery"),
        z.literal("Deployment"),
        z.literal("DeploymentWithOSConfig"),
      ]).describe(
        "The configuration type. Eg: Deployment/Discovery Known values: Deployment, Discovery, DeploymentWithOSConfig.",
      ).nullish(),
      "centralServerVmId": z.string().describe(
        "The virtual machine ID of the Central Server.",
      ).nullish(),
      "managedRgStorageAccountName": z.string().describe(
        "The custom storage account name for the storage account created by the service in the managed resource group created as part of VIS deployment.<br><br>Refer to the storage account naming rules [here](https://learn.microsoft.com/azure/azure-resource-manager/management/resource-name-rules#microsoftstorage).<br><br>If not provided, the service will create the storage account with a random name.",
      ).nullish(),
      "appLocation": z.string().describe(
        "The geo-location where the SAP system is to be created.",
      ).nullish(),
      "infrastructureConfiguration": z.looseObject({
        "appResourceGroup": z.string().describe(
          "The application resource group where SAP system resources will be deployed.",
        ).nullish(),
        "deploymentType": z.union([
          z.string(),
          z.literal("SingleServer"),
          z.literal("ThreeTier"),
        ]).describe(
          "The SAP deployment type. Eg: SingleServer/ThreeTier. Known values: SingleServer, ThreeTier.",
        ).nullish(),
        "networkConfiguration": NetworkConfigurationInput.describe(
          "Network configuration for the server",
        ).nullish(),
        "databaseType": z.string().describe(
          "The database type. Known values: HANA, DB2.",
        ).nullish(),
        "subnetId": z.string().describe("The subnet id.").nullish(),
        "virtualMachineConfiguration": VirtualMachineConfigurationInput
          .describe("Gets or sets the virtual machine configuration.")
          .nullish(),
        "dbDiskConfiguration": DiskConfigurationInput.describe(
          "Gets or sets the disk configuration.",
        ).nullish(),
        "customResourceNames": z.looseObject({
          "namingPatternType": z.union([
            z.string(),
            z.literal("FullResourceName"),
          ]).describe(
            "The naming pattern type. Known values: FullResourceName.",
          ).nullish(),
          "virtualMachine": VirtualMachineResourceNamesInput.describe(
            "The resource names object for virtual machine and related resources.",
          ).nullish(),
          "centralServer": CentralServerFullResourceNamesInput.describe(
            "The full resource names object for central server layer resources.",
          ).nullish(),
          "applicationServer": ApplicationServerFullResourceNamesInput.describe(
            "The full resource names object for application layer resources. The number of entries in this list should be equal to the number VMs to be created for application layer.",
          ).nullish(),
          "databaseServer": DatabaseServerFullResourceNamesInput.describe(
            "The full resource names object for database layer resources. The number of entries in this list should be equal to the number VMs to be created for database layer.",
          ).nullish(),
          "sharedStorage": SharedStorageResourceNamesInput.describe(
            "The resource names object for shared storage.",
          ).nullish(),
        }).describe(
          "The set of custom names to be used for underlying azure resources that are part of the SAP system.",
        ).nullish(),
        "centralServer": CentralServerConfigurationInput.describe(
          "The central server configuration.",
        ).nullish(),
        "applicationServer": ApplicationServerConfigurationInput.describe(
          "The application server configuration.",
        ).nullish(),
        "databaseServer": DatabaseConfigurationInput.describe(
          "The database configuration.",
        ).nullish(),
        "highAvailabilityConfig": HighAvailabilityConfigurationInput.describe(
          "The high availability configuration.",
        ).nullish(),
        "storageConfiguration": StorageConfigurationInput.describe(
          "The storage configuration.",
        ).nullish(),
      }).describe("The infrastructure configuration.").nullish(),
      "softwareConfiguration": z.looseObject({
        "softwareInstallationType": z.union([
          z.string(),
          z.literal("ServiceInitiated"),
          z.literal("SAPInstallWithoutOSConfig"),
          z.literal("External"),
        ]).describe(
          "The SAP software installation type. Known values: ServiceInitiated, SAPInstallWithoutOSConfig, External.",
        ).nullish(),
        "bomUrl": z.string().describe(
          "The URL to the SAP Build of Materials(BOM) file.",
        ).nullish(),
        "softwareVersion": z.string().describe(
          "The software version to install.",
        ).nullish(),
        "sapBitsStorageAccountId": z.string().describe(
          "The SAP bits storage account id.",
        ).nullish(),
        "sapFqdn": z.string().describe(
          "The FQDN to set for the SAP system during install.",
        ).nullish(),
        "sshPrivateKey": z.string().meta({ sensitive: true }).describe(
          "The SSH private key.",
        ).nullish(),
        "highAvailabilitySoftwareConfiguration":
          HighAvailabilitySoftwareConfigurationInput.describe(
            "Gets or sets the HA software configuration.",
          ).nullish(),
        "centralServerVmId": z.string().describe(
          "The resource ID of the virtual machine containing the central server instance.",
        ).nullish(),
      }).describe("The software configuration.").nullish(),
      "osSapConfiguration": OsSapConfigurationInput.describe(
        "The OS and SAP configuration.",
      ).nullish(),
    }).describe(
      "Defines if the SAP system is being created using Azure Center for SAP solutions (ACSS) or if an existing SAP system is being registered with ACSS",
    ).nullish(),
    "managedResourceGroupConfiguration": ManagedRGConfigurationInput.describe(
      "Managed resource group configuration",
    ).nullish(),
  }).describe("The resource-specific properties for this resource.").nullish(),
  "identity": SAPVirtualInstanceIdentityInput.describe(
    "The managed service identities assigned to this resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Workloads/sapVirtualInstances. Registered at `@swamp/azure/workloads/sap-virtual-instance`. */
export const model = {
  type: "@swamp/azure/workloads/sap-virtual-instance",
  version: "2026.12.17.1",
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description:
        "Microsoft.Workloads/sapVirtualInstances as last read from Azure",
      schema: SAPVirtualInstance,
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
        "A sap-virtual-instance found by list, named from its ARM ID",
      schema: SAPVirtualInstance,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the sap-virtual-instance, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets a Virtual Instance for SAP solutions resource",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the sap-virtual-instance is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Updates a Virtual Instance for SAP solutions resource",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description:
        "Deletes a Virtual Instance for SAP solutions resource and its child resources, that is the associated Central Services Instance, Application Server Instances and Database Instance.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List sap-virtual-instance resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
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
    "start": {
      description:
        "Starts the SAP application, that is the Central Services instance and Application server instances.",
      arguments: z.object({
        "startVm": z.boolean().describe(
          "The boolean value indicates whether to start the virtual machines before starting the SAP instances.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["start"], "start", args, true),
    },
    "stop": {
      description:
        "Stops the SAP Application, that is the Application server instances and Central Services instance.",
      arguments: z.object({
        "softStopTimeoutSeconds": z.number().int().describe(
          "This parameter defines how long (in seconds) the soft shutdown waits until the RFC/HTTP clients no longer consider the server for calls with load balancing. Value 0 means that the kernel does not wait, but goes directly into the next shutdown state, i.e. hard stop.",
        ).nullish(),
        "deallocateVm": z.boolean().describe(
          "The boolean value indicates whether to Stop and deallocate the virtual machines along with the SAP instances.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["stop"], "stop", args, true),
    },
  },
};
