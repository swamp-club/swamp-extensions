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

// Auto-generated extension model for @swamp/azure/azurestackhci/edge-machine-provision-os-job
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.AzureStackHCI/edgeMachines/provisionOsJobs.
 *
 * Provision OS jobs resource of an edge machine.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureStackHCI/edgeMachines/{edgeMachineName}/provisionOsJobs/{provisionOsJobName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2027-01-15-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureStackHCI/edgeMachines/{edgeMachineName}/provisionOsJobs/{provisionOsJobName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2027-01-15-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureStackHCI/edgeMachines/{edgeMachineName}/provisionOsJobs/{provisionOsJobName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2027-01-15-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureStackHCI/edgeMachines/{edgeMachineName}/provisionOsJobs",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2027-01-15-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.AzureStackHCI",
    "resourceType": "edgeMachines/provisionOsJobs",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureStackHCI/edgeMachines/{edgeMachineName}/provisionOsJobs/{provisionOsJobName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "edgeMachineName": "edgeMachineName",
      "provisionOsJobName": "name",
    },
    "knownApiVersions": [
      "2027-01-15-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const OsProvisionProfileInput: z.ZodType = z.object({
  "osName": z.string().describe("Name of the operating system.").nullish(),
  "osType": z.string().describe("Type of the operating system.").nullish(),
  "osVersion": z.string().describe("Version of the operating system.")
    .nullish(),
  "osImageLocation": z.string().describe(
    "Location of the operating system image.",
  ).nullish(),
  "vsrVersion": z.string().describe(
    "Validated Solution Recipe version to be used for the job",
  ).nullish(),
  "imageHash": z.string().describe("Hash of the OS package downloaded")
    .nullish(),
  "gpgPubKey": z.string().describe(
    "GPG Public Key used for package verification",
  ).nullish(),
  "operationType": z.string().describe(
    "Operation sub type of OS Provisioning Known values: Provision, Update, ReImage, Reset.",
  ).nullish(),
});

const UserDetailsInput: z.ZodType = z.object({
  "userName": z.string().describe("Name of the user."),
  "secretType": z.string().describe(
    "Type of the secret used for authentication. Known values: KeyVault, SshPubKey.",
  ),
  "secretLocation": z.string().describe(
    "Location of the secret used for authentication.",
  ).nullish(),
  "sshPubKey": z.array(z.string()).describe("SSH Public Key for the user.")
    .nullish(),
});

const OnboardingConfigurationInput: z.ZodType = z.object({
  "type": z.string().describe(
    "Type of the onboarding resource to support polymorphic resource. Known values: HybridComputeMachine. Set at create; cannot change.",
  ).nullish(),
  "resourceId": z.string().describe("Resource ID.").nullish(),
  "location": z.string().describe(
    "Location of the resource. Set at create; cannot change.",
  ).nullish(),
  "tenantId": z.string().describe("Tenant ID of the resource.").nullish(),
  "arcVirtualMachineId": z.string().describe("Azure Arc virtual machine ID.")
    .nullish(),
});

const IpAddressRangeInput: z.ZodType = z.object({
  "startIp": z.string().describe("Start IP address."),
  "endIp": z.string().describe("End IP address."),
});

const NetworkAdapterInput: z.ZodType = z.object({
  "ipAssignmentType": z.string().describe(
    "Type of IP assignment. Known values: Automatic, Manual.",
  ),
  "ipAddress": z.string().describe("IP address.").nullish(),
  "adapterName": z.string().describe("Adapter Name.").nullish(),
  "macAddress": z.string().describe("MAC address.").nullish(),
  "ipAddressRange": IpAddressRangeInput.describe("IP address range.").nullish(),
  "gateway": z.string().describe("Gateway id.").nullish(),
  "subnetMask": z.string().describe("Subnet mask.").nullish(),
  "dnsAddressArray": z.array(z.string()).describe("Array of DNS addresses.")
    .nullish(),
  "vlanId": z.string().describe("VLAN ID for the network setup.").nullish(),
});

const NetworkConfigurationInput: z.ZodType = z.object({
  "networkAdapters": z.array(NetworkAdapterInput).describe(
    "List of network adapters.",
  ).nullish(),
});

const WebProxyConfigurationInput: z.ZodType = z.object({
  "connectionUri": z.string().describe("Connection URI of the web proxy.")
    .nullish(),
  "port": z.string().describe("Port of the web proxy.").nullish(),
  "bypassList": z.array(z.string()).describe("Bypass list for the web proxy.")
    .nullish(),
});

const TimeConfigurationInput: z.ZodType = z.object({
  "primaryTimeServer": z.string().describe("Primary NTP server.").nullish(),
  "secondaryTimeServer": z.string().describe("Secondary NTP server.").nullish(),
  "timeZone": z.string().describe("Time zone.").nullish(),
});

const StorageConfigurationInput: z.ZodType = z.object({
  "partitionSize": z.string().describe("Partition size.").nullish(),
});

const VolumeDetailsInput: z.ZodType = z.object({
  "sizeInBytes": z.string().describe("Size of the volume in bytes.").nullish(),
  "path": z.string().describe("Mount path for the volume.").nullish(),
  "fileSystem": z.string().describe(
    "File system type to format the volume with. Known values: ext4, xfs, NTFS, ReFS, vfat, fat32, fat.",
  ).nullish(),
  "name": z.string().describe("Name of the volume.").nullish(),
  "diskName": z.string().describe(
    "Name of the disk on which the volume resides.",
  ).nullish(),
});

const ProvisionOsVolumeConfigurationInput: z.ZodType = z.object({
  "configuration": z.array(VolumeDetailsInput).describe(
    "List of volume details.",
  ).nullish(),
});

const TargetDeviceConfigurationInput: z.ZodType = z.object({
  "network": NetworkConfigurationInput.describe("Network configuration.")
    .nullish(),
  "hostName": z.string().describe("Hostname of the device.").nullish(),
  "webProxy": WebProxyConfigurationInput.describe("Web proxy configuration.")
    .nullish(),
  "time": TimeConfigurationInput.describe("Time configuration.").nullish(),
  "storage": StorageConfigurationInput.describe("Storage configuration.")
    .nullish(),
  "volume": ProvisionOsVolumeConfigurationInput.describe(
    "Volume configuration.",
  ).nullish(),
});

const ProvisioningRequestInput: z.ZodType = z.object({
  "target": z.string().describe(
    "Target operating system to support polymorphic resource. Known values: AzureLinux, HCI. Set at create; cannot change.",
  ),
  "osProfile": OsProvisionProfileInput.describe("Operating system profile."),
  "userDetails": z.array(UserDetailsInput).describe("User configuration.")
    .nullish(),
  "onboardingConfiguration": OnboardingConfigurationInput.describe(
    "Onboarding configuration.",
  ).nullish(),
  "deviceConfiguration": TargetDeviceConfigurationInput.describe(
    "Device configuration.",
  ).nullish(),
  "customConfiguration": z.string().describe(
    "Base64 encoded custom configuration for CAPI to use",
  ).nullish(),
});

const ProvisionOsReportedPropertiesInput: z.ZodType = z.object({});

const ProvisionOsJobPropertiesInput: z.ZodType = z.object({
  "jobType": z.literal("ProvisionOs").describe(
    "Job Type to support polymorphic resource.",
  ),
  "deploymentMode": z.string().describe(
    "Deployment mode to trigger job. Known values: Validate, Deploy.",
  ).nullish(),
  "provisioningRequest": ProvisioningRequestInput.describe(
    "Os Provisioning request.",
  ),
  "reportedProperties": ProvisionOsReportedPropertiesInput.describe(
    "Reported Properties for Provision Os job",
  ).nullish(),
});

const EdgeMachineProvisionOsJobPropertiesInput: z.ZodType = z.object({
  "startedAt": z.string().describe(
    "The UTC date and time at which the job started.",
  ).nullish(),
  "completedAt": z.string().describe(
    "The UTC date and time at which the job completed.",
  ).nullish(),
  "operationType": z.string().describe(
    "Type of operation performed by the job. Known values: Update, Reset, Provision.",
  ).nullish(),
  "status": z.string().describe(
    "Status of the job. Known values: Completed, Failed.",
  ).nullish(),
  "targetOsType": z.string().describe(
    "Target operating system type of the job. Known values: AzureLinux, HCI, AzureLinuxROE.",
  ).nullish(),
  "jobProperties": ProvisionOsJobPropertiesInput.describe(
    "Job details included in GET and list responses.",
  ).nullish(),
});

const OsProvisionProfileCreate: z.ZodType = z.object({
  "osName": z.string().nullish(),
  "osType": z.string().nullish(),
  "osVersion": z.string().nullish(),
  "osImageLocation": z.string().nullish(),
  "vsrVersion": z.string().nullish(),
  "imageHash": z.string().nullish(),
  "gpgPubKey": z.string().nullish(),
  "operationType": z.string().nullish(),
});

const UserDetailsCreate: z.ZodType = z.object({
  "userName": z.string().nullish(),
  "secretType": z.string().nullish(),
  "secretLocation": z.string().nullish(),
  "sshPubKey": z.array(z.string()).nullish(),
});

const OnboardingConfigurationCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "resourceId": z.string().nullish(),
  "location": z.string().nullish(),
  "tenantId": z.string().nullish(),
  "arcVirtualMachineId": z.string().nullish(),
});

const IpAddressRangeCreate: z.ZodType = z.object({
  "startIp": z.string().nullish(),
  "endIp": z.string().nullish(),
});

const NetworkAdapterCreate: z.ZodType = z.object({
  "ipAssignmentType": z.string().nullish(),
  "ipAddress": z.string().nullish(),
  "adapterName": z.string().nullish(),
  "macAddress": z.string().nullish(),
  "ipAddressRange": IpAddressRangeCreate.nullish(),
  "gateway": z.string().nullish(),
  "subnetMask": z.string().nullish(),
  "dnsAddressArray": z.array(z.string()).nullish(),
  "vlanId": z.string().nullish(),
});

const NetworkConfigurationCreate: z.ZodType = z.object({
  "networkAdapters": z.array(NetworkAdapterCreate).nullish(),
});

const WebProxyConfigurationCreate: z.ZodType = z.object({
  "connectionUri": z.string().nullish(),
  "port": z.string().nullish(),
  "bypassList": z.array(z.string()).nullish(),
});

const TimeConfigurationCreate: z.ZodType = z.object({
  "primaryTimeServer": z.string().nullish(),
  "secondaryTimeServer": z.string().nullish(),
  "timeZone": z.string().nullish(),
});

const StorageConfigurationCreate: z.ZodType = z.object({
  "partitionSize": z.string().nullish(),
});

const VolumeDetailsCreate: z.ZodType = z.object({
  "sizeInBytes": z.string().nullish(),
  "path": z.string().nullish(),
  "fileSystem": z.string().nullish(),
  "name": z.string().nullish(),
  "diskName": z.string().nullish(),
});

const ProvisionOsVolumeConfigurationCreate: z.ZodType = z.object({
  "configuration": z.array(VolumeDetailsCreate).nullish(),
});

const TargetDeviceConfigurationCreate: z.ZodType = z.object({
  "network": NetworkConfigurationCreate.nullish(),
  "hostName": z.string().nullish(),
  "webProxy": WebProxyConfigurationCreate.nullish(),
  "time": TimeConfigurationCreate.nullish(),
  "storage": StorageConfigurationCreate.nullish(),
  "volume": ProvisionOsVolumeConfigurationCreate.nullish(),
});

const ProvisioningRequestCreate: z.ZodType = z.object({
  "target": z.string().nullish(),
  "osProfile": OsProvisionProfileCreate.nullish(),
  "userDetails": z.array(UserDetailsCreate).nullish(),
  "onboardingConfiguration": OnboardingConfigurationCreate.nullish(),
  "deviceConfiguration": TargetDeviceConfigurationCreate.nullish(),
  "customConfiguration": z.string().nullish(),
});

const ProvisionOsReportedPropertiesCreate: z.ZodType = z.object({});

const ProvisionOsJobPropertiesCreate: z.ZodType = z.object({
  "jobType": z.literal("ProvisionOs").nullish(),
  "deploymentMode": z.string().nullish(),
  "provisioningRequest": ProvisioningRequestCreate.nullish(),
  "reportedProperties": ProvisionOsReportedPropertiesCreate.nullish(),
});

const EdgeMachineProvisionOsJobPropertiesCreate: z.ZodType = z.object({
  "startedAt": z.string().nullish(),
  "completedAt": z.string().nullish(),
  "operationType": z.string().nullish(),
  "status": z.string().nullish(),
  "targetOsType": z.string().nullish(),
  "jobProperties": ProvisionOsJobPropertiesCreate.nullish(),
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

const ErrorAdditionalInfo: z.ZodType = z.looseObject({
  "type": z.string().describe("The additional info type.").nullish(),
  "info": z.unknown().describe("The additional info.").nullish(),
});

const ErrorDetail: z.ZodType = z.looseObject({
  "code": z.string().describe("The error code.").nullish(),
  "message": z.string().describe("The error message.").nullish(),
  "target": z.string().describe("The error target.").nullish(),
  "details": z.array(z.lazy(() => ErrorDetail)).describe("The error details.")
    .nullish(),
  "additionalInfo": z.array(ErrorAdditionalInfo).describe(
    "The error additional info.",
  ).nullish(),
});

const OsProvisionProfile: z.ZodType = z.looseObject({
  "osName": z.string().describe("Name of the operating system.").nullish(),
  "osType": z.string().describe("Type of the operating system.").nullish(),
  "osVersion": z.string().describe("Version of the operating system.")
    .nullish(),
  "osImageLocation": z.string().describe(
    "Location of the operating system image.",
  ).nullish(),
  "vsrVersion": z.string().describe(
    "Validated Solution Recipe version to be used for the job",
  ).nullish(),
  "imageHash": z.string().describe("Hash of the OS package downloaded")
    .nullish(),
  "gpgPubKey": z.string().describe(
    "GPG Public Key used for package verification",
  ).nullish(),
  "operationType": z.string().describe("Operation sub type of OS Provisioning")
    .nullish(),
});

const UserDetails: z.ZodType = z.looseObject({
  "userName": z.string().describe("Name of the user.").nullish(),
  "secretType": z.string().describe(
    "Type of the secret used for authentication.",
  ).nullish(),
  "secretLocation": z.string().describe(
    "Location of the secret used for authentication.",
  ).nullish(),
  "sshPubKey": z.array(z.string()).describe("SSH Public Key for the user.")
    .nullish(),
});

const OnboardingConfiguration: z.ZodType = z.looseObject({
  "type": z.string().describe(
    "Type of the onboarding resource to support polymorphic resource.",
  ).nullish(),
  "resourceId": z.string().describe("Resource ID.").nullish(),
  "location": z.string().describe("Location of the resource.").nullish(),
  "tenantId": z.string().describe("Tenant ID of the resource.").nullish(),
  "arcVirtualMachineId": z.string().describe("Azure Arc virtual machine ID.")
    .nullish(),
});

const IpAddressRange: z.ZodType = z.looseObject({
  "startIp": z.string().describe("Start IP address.").nullish(),
  "endIp": z.string().describe("End IP address.").nullish(),
});

const NetworkAdapter: z.ZodType = z.looseObject({
  "ipAssignmentType": z.string().describe("Type of IP assignment.").nullish(),
  "ipAddress": z.string().describe("IP address.").nullish(),
  "adapterName": z.string().describe("Adapter Name.").nullish(),
  "macAddress": z.string().describe("MAC address.").nullish(),
  "ipAddressRange": IpAddressRange.describe("IP address range.").nullish(),
  "gateway": z.string().describe("Gateway id.").nullish(),
  "subnetMask": z.string().describe("Subnet mask.").nullish(),
  "dnsAddressArray": z.array(z.string()).describe("Array of DNS addresses.")
    .nullish(),
  "vlanId": z.string().describe("VLAN ID for the network setup.").nullish(),
});

const NetworkConfiguration: z.ZodType = z.looseObject({
  "networkAdapters": z.array(NetworkAdapter).describe(
    "List of network adapters.",
  ).nullish(),
});

const WebProxyConfiguration: z.ZodType = z.looseObject({
  "connectionUri": z.string().describe("Connection URI of the web proxy.")
    .nullish(),
  "port": z.string().describe("Port of the web proxy.").nullish(),
  "bypassList": z.array(z.string()).describe("Bypass list for the web proxy.")
    .nullish(),
});

const TimeConfiguration: z.ZodType = z.looseObject({
  "primaryTimeServer": z.string().describe("Primary NTP server.").nullish(),
  "secondaryTimeServer": z.string().describe("Secondary NTP server.").nullish(),
  "timeZone": z.string().describe("Time zone.").nullish(),
});

const StorageConfiguration: z.ZodType = z.looseObject({
  "partitionSize": z.string().describe("Partition size.").nullish(),
});

const VolumeDetails: z.ZodType = z.looseObject({
  "sizeInBytes": z.string().describe("Size of the volume in bytes.").nullish(),
  "path": z.string().describe("Mount path for the volume.").nullish(),
  "fileSystem": z.string().describe(
    "File system type to format the volume with.",
  ).nullish(),
  "name": z.string().describe("Name of the volume.").nullish(),
  "diskName": z.string().describe(
    "Name of the disk on which the volume resides.",
  ).nullish(),
});

const ProvisionOsVolumeConfiguration: z.ZodType = z.looseObject({
  "configuration": z.array(VolumeDetails).describe("List of volume details.")
    .nullish(),
});

const TargetDeviceConfiguration: z.ZodType = z.looseObject({
  "network": NetworkConfiguration.describe("Network configuration.").nullish(),
  "hostName": z.string().describe("Hostname of the device.").nullish(),
  "webProxy": WebProxyConfiguration.describe("Web proxy configuration.")
    .nullish(),
  "time": TimeConfiguration.describe("Time configuration.").nullish(),
  "storage": StorageConfiguration.describe("Storage configuration.").nullish(),
  "volume": ProvisionOsVolumeConfiguration.describe("Volume configuration.")
    .nullish(),
});

const ProvisioningRequest: z.ZodType = z.looseObject({
  "target": z.string().describe(
    "Target operating system to support polymorphic resource.",
  ).nullish(),
  "osProfile": OsProvisionProfile.describe("Operating system profile.")
    .nullish(),
  "userDetails": z.array(UserDetails).describe("User configuration.").nullish(),
  "onboardingConfiguration": OnboardingConfiguration.describe(
    "Onboarding configuration.",
  ).nullish(),
  "deviceConfiguration": TargetDeviceConfiguration.describe(
    "Device configuration.",
  ).nullish(),
  "customConfiguration": z.string().describe(
    "Base64 encoded custom configuration for CAPI to use",
  ).nullish(),
});

const Metadata: z.ZodType = z.looseObject({
  "key": z.string().describe("The key of the metadata entry.").nullish(),
  "value": z.string().describe("The value of the metadata entry.").nullish(),
});

const DeploymentStep: z.ZodType = z.looseObject({
  "name": z.string().describe("Name of step.").nullish(),
  "description": z.string().describe("Description of step.").nullish(),
  "fullStepIndex": z.string().describe("FullStepIndex of step.").nullish(),
  "startTimeUtc": z.string().describe("Start time of step.").nullish(),
  "endTimeUtc": z.string().describe("End time of step.").nullish(),
  "status": z.string().describe(
    "Status of step. Allowed values are 'Error', 'Success', 'InProgress'",
  ).nullish(),
  "steps": z.array(z.lazy(() => DeploymentStep)).describe(
    "List of nested steps of AzureStackHCI Cluster Deployment.",
  ).nullish(),
  "exception": z.array(z.string()).describe(
    "List of exceptions in AzureStackHCI Cluster Deployment.",
  ).nullish(),
  "error": ErrorDetail.describe("error details.").nullish(),
  "percentComplete": z.number().int().describe(
    "The progress percentage of the step.",
  ).nullish(),
  "additionalData": z.array(Metadata).describe(
    "Additional metadata associated with the step.",
  ).nullish(),
  "recommendedSteps": z.array(z.string()).describe(
    "Recommended steps to resolve failures in this step.",
  ).nullish(),
});

const EceActionStatus: z.ZodType = z.looseObject({
  "status": z.string().describe(
    "Status of ECE action AzureStackHCI Cluster Deployment.",
  ).nullish(),
  "steps": z.array(DeploymentStep).describe(
    "List of steps of AzureStackHCI Cluster Deployment.",
  ).nullish(),
});

const ProvisionOsReportedProperties: z.ZodType = z.looseObject({
  "percentComplete": z.number().int().describe(
    "The percentage of the job that is complete.",
  ).nullish(),
  "validationStatus": EceActionStatus.describe("Validation status of job.")
    .nullish(),
  "deploymentStatus": EceActionStatus.describe("Deployment status of job.")
    .nullish(),
});

const ProvisionOsJobProperties: z.ZodType = z.looseObject({
  "jobType": z.literal("ProvisionOs").describe(
    "Job Type to support polymorphic resource.",
  ).nullish(),
  "deploymentMode": z.string().describe("Deployment mode to trigger job.")
    .nullish(),
  "provisioningState": z.string().describe("Job provisioning state").nullish(),
  "jobId": z.string().describe("Unique, immutable job id.").nullish(),
  "startTimeUtc": z.string().describe(
    "The UTC date and time at which the job started.",
  ).nullish(),
  "endTimeUtc": z.string().describe(
    "The UTC date and time at which the job completed.",
  ).nullish(),
  "status": z.string().describe("Status of Edge device job.").nullish(),
  "error": ErrorDetail.describe("error details.").nullish(),
  "provisioningRequest": ProvisioningRequest.describe(
    "Os Provisioning request.",
  ).nullish(),
  "reportedProperties": ProvisionOsReportedProperties.describe(
    "Reported Properties for Provision Os job",
  ).nullish(),
});

const EdgeMachineProvisionOsJobProperties: z.ZodType = z.looseObject({
  "startedAt": z.string().describe(
    "The UTC date and time at which the job started.",
  ).nullish(),
  "completedAt": z.string().describe(
    "The UTC date and time at which the job completed.",
  ).nullish(),
  "operationType": z.string().describe(
    "Type of operation performed by the job.",
  ).nullish(),
  "status": z.string().describe("Status of the job.").nullish(),
  "targetOsType": z.string().describe(
    "Target operating system type of the job.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "Provisioning state of the latest Azure Resource Manager operation on the resource.",
  ).nullish(),
  "jobProperties": ProvisionOsJobProperties.describe(
    "Job details included in GET and list responses.",
  ).nullish(),
});

const ProvisionOsJobs: z.ZodType = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe(
    "Name of the provision OS job. Must be 3 to 63 characters containing only letters, digits, and hyphens.",
  ).nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": EdgeMachineProvisionOsJobProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": EdgeMachineProvisionOsJobPropertiesCreate.nullish(),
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
  "edgeMachineName": z.string().describe("Path parameter edgeMachineName.")
    .optional(),
  "name": z.string().describe(
    "Name of the edge-machine-provision-os-job (path parameter provisionOsJobName).",
  ).optional(),
  "properties": EdgeMachineProvisionOsJobPropertiesInput.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.AzureStackHCI/edgeMachines/provisionOsJobs. Registered at `@swamp/azure/azurestackhci/edge-machine-provision-os-job`. */
export const model = {
  type: "@swamp/azure/azurestackhci/edge-machine-provision-os-job",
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
        "Microsoft.AzureStackHCI/edgeMachines/provisionOsJobs as last read from Azure",
      schema: ProvisionOsJobs,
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
        "A edge-machine-provision-os-job found by list, named from its ARM ID",
      schema: ProvisionOsJobs,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the edge-machine-provision-os-job, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a provision OS job, including its job properties.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the edge-machine-provision-os-job is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Delete a provision OS job.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List edge-machine-provision-os-job resources; each is stored as an item named from its ARM ID. Operations: list.",
      arguments: z.object({
        listOperation: z.enum(["list"]).default("list")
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
