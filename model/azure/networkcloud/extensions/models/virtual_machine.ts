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

// Auto-generated extension model for @swamp/azure/networkcloud/virtual-machine
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.NetworkCloud/virtualMachines.
 *
 * VirtualMachine represents the on-premises Network Cloud virtual machine.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetworkCloud/virtualMachines/{virtualMachineName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-08-01-preview",
      "2026-07-01",
      "2026-05-01-preview",
      "2026-01-01-preview",
      "2025-09-01",
      "2025-02-01",
      "2024-07-01",
      "2023-07-01",
    ],
    "headers": [
      {
        "arg": "If-Match",
        "wire": "If-Match",
      },
      {
        "arg": "If-None-Match",
        "wire": "If-None-Match",
      },
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetworkCloud/virtualMachines/{virtualMachineName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-08-01-preview",
      "2026-07-01",
      "2026-05-01-preview",
      "2026-01-01-preview",
      "2025-09-01",
      "2025-02-01",
      "2024-07-01",
      "2023-07-01",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetworkCloud/virtualMachines/{virtualMachineName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-08-01-preview",
      "2026-07-01",
      "2026-05-01-preview",
      "2026-01-01-preview",
      "2025-09-01",
      "2025-02-01",
      "2024-07-01",
      "2023-07-01",
    ],
    "headers": [
      {
        "arg": "If-Match",
        "wire": "If-Match",
      },
      {
        "arg": "If-None-Match",
        "wire": "If-None-Match",
      },
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetworkCloud/virtualMachines/{virtualMachineName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-08-01-preview",
      "2026-07-01",
      "2026-05-01-preview",
      "2026-01-01-preview",
      "2025-09-01",
      "2025-02-01",
      "2024-07-01",
      "2023-07-01",
    ],
    "headers": [
      {
        "arg": "If-Match",
        "wire": "If-Match",
      },
      {
        "arg": "If-None-Match",
        "wire": "If-None-Match",
      },
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetworkCloud/virtualMachines",
    "lro": false,
    "query": [
      {
        "arg": "$top",
        "wire": "$top",
      },
      {
        "arg": "$skipToken",
        "wire": "$skipToken",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-08-01-preview",
      "2026-07-01",
      "2026-05-01-preview",
      "2026-01-01-preview",
      "2025-09-01",
      "2025-02-01",
      "2024-07-01",
      "2023-07-01",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.NetworkCloud/virtualMachines",
    "lro": false,
    "query": [
      {
        "arg": "$top",
        "wire": "$top",
      },
      {
        "arg": "$skipToken",
        "wire": "$skipToken",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-08-01-preview",
      "2026-07-01",
      "2026-05-01-preview",
      "2026-01-01-preview",
      "2025-09-01",
      "2025-02-01",
      "2024-07-01",
      "2023-07-01",
    ],
  },
  "assignRelay": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetworkCloud/virtualMachines/{virtualMachineName}/assignRelay",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "machineId",
        "wire": "machineId",
      },
      {
        "arg": "relayType",
        "wire": "relayType",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-08-01-preview",
      "2026-07-01",
      "2026-05-01-preview",
      "2026-01-01-preview",
      "2025-09-01",
    ],
  },
  "powerOff": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetworkCloud/virtualMachines/{virtualMachineName}/powerOff",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "skipShutdown",
        "wire": "skipShutdown",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-08-01-preview",
      "2026-07-01",
      "2026-05-01-preview",
      "2026-01-01-preview",
      "2025-09-01",
      "2025-02-01",
      "2024-07-01",
      "2023-07-01",
    ],
  },
  "reimage": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetworkCloud/virtualMachines/{virtualMachineName}/reimage",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-08-01-preview",
      "2026-07-01",
      "2026-05-01-preview",
      "2026-01-01-preview",
      "2025-09-01",
      "2025-02-01",
      "2024-07-01",
      "2023-07-01",
    ],
  },
  "restart": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetworkCloud/virtualMachines/{virtualMachineName}/restart",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-08-01-preview",
      "2026-07-01",
      "2026-05-01-preview",
      "2026-01-01-preview",
      "2025-09-01",
      "2025-02-01",
      "2024-07-01",
      "2023-07-01",
    ],
  },
  "start": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetworkCloud/virtualMachines/{virtualMachineName}/start",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-08-01-preview",
      "2026-07-01",
      "2026-05-01-preview",
      "2026-01-01-preview",
      "2025-09-01",
      "2025-02-01",
      "2024-07-01",
      "2023-07-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.NetworkCloud",
    "resourceType": "virtualMachines",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetworkCloud/virtualMachines/{virtualMachineName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "virtualMachineName": "name",
    },
    "knownApiVersions": [
      "2026-08-01-preview",
      "2026-07-01",
      "2026-05-01-preview",
      "2026-01-01-preview",
      "2025-09-01",
      "2025-02-01",
      "2024-07-01",
      "2023-07-01",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-09-01",
        null,
      ],
      [
        "properties.memorySizeGb",
        "2025-09-01",
        null,
      ],
      [
        "properties.networkDataContent",
        "2025-09-01",
        null,
      ],
      [
        "properties.storageProfile.osDisk.diskSizeGb",
        "2025-09-01",
        null,
      ],
      [
        "properties.userDataContent",
        "2025-09-01",
        null,
      ],
      [
        "properties.consoleExtendedLocation",
        "2025-02-01",
        null,
      ],
      [
        "properties.consoleExtendedLocation.name",
        "2025-02-01",
        null,
      ],
      [
        "properties.consoleExtendedLocation.type",
        "2025-02-01",
        null,
      ],
      [
        "identity",
        "2025-09-01",
        null,
      ],
      [
        "identity.type",
        "2025-09-01",
        null,
      ],
      [
        "identity.userAssignedIdentities",
        "2025-09-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const NetworkAttachmentInput = z.object({
  "attachedNetworkId": z.string().describe(
    "The resource ID of the associated network attached to the virtual machine. It can be one of cloudServicesNetwork, l3Network, l2Network or trunkedNetwork resources. Set at create; cannot change.",
  ),
  "defaultGateway": z.string().describe(
    "The indicator of whether this is the default gateway. Only one of the attached networks (including the CloudServicesNetwork attachment) for a single machine may be specified as True. Known values: True, False.",
  ).nullish(),
  "ipAllocationMethod": z.string().describe(
    "The IP allocation mechanism for the virtual machine. Dynamic and Static are only valid for l3Network which may also specify Disabled. Otherwise, Disabled is the only permitted value. Known values: Dynamic, Static, Disabled. Set at create; cannot change.",
  ),
  "ipv4Address": z.string().describe(
    "The IPv4 address of the virtual machine.  This field is used only if the attached network has IPAllocationType of IPV4 or DualStack.  If IPAllocationMethod is: Static - this field must contain a user specified IPv4 address from within the subnet specified in the attached network. Dynamic - this field is read-only, but will be populated with an address from within the subnet specified in the attached network. Disabled - this field will be empty. Set at create; cannot change.",
  ).nullish(),
  "ipv6Address": z.string().describe(
    "The IPv6 address of the virtual machine.  This field is used only if the attached network has IPAllocationType of IPV6 or DualStack.  If IPAllocationMethod is: Static - this field must contain an IPv6 address range from within the range specified in the attached network. Dynamic - this field is read-only, but will be populated with an range from within the subnet specified in the attached network. Disabled - this field will be empty. Set at create; cannot change.",
  ).nullish(),
  "networkAttachmentName": z.string().describe(
    "The associated network's interface name. If specified, the network attachment name has a maximum length of 15 characters and must be unique to this virtual machine. If the user doesn’t specify this value, the default interface name of the network resource will be used. For a CloudServicesNetwork resource, this name will be ignored. Set at create; cannot change.",
  ).nullish(),
});

const VirtualMachinePlacementHintInput = z.object({
  "hintType": z.string().describe(
    "The specification of whether this hint supports affinity or anti-affinity with the referenced resources. Known values: Affinity, AntiAffinity. Set at create; cannot change.",
  ),
  "resourceId": z.string().describe(
    "The resource ID of the target object that the placement hints will be checked against, e.g., the bare metal node to host the virtual machine. Set at create; cannot change.",
  ),
  "schedulingExecution": z.string().describe(
    "The indicator of whether the hint is a hard or soft requirement during scheduling. Known values: Hard, Soft. Set at create; cannot change.",
  ),
  "scope": z.string().describe(
    'The scope for the virtual machine affinity or anti-affinity placement hint. It should always be "Machine" in the case of node affinity. Known values: Machine, Rack. Set at create; cannot change.',
  ),
});

const SshPublicKeyInput = z.object({
  "keyData": z.string().describe("The SSH public key data."),
});

const OsDiskInput = z.object({
  "createOption": z.string().describe(
    "The strategy for creating the OS disk. Known values: Ephemeral, Persistent.",
  ).nullish(),
  "deleteOption": z.string().describe(
    "The strategy for deleting the OS disk. Known values: Delete.",
  ).nullish(),
  "diskSizeGb": z.number().int().describe(
    "The size of the disk. Required if the createOption is Ephemeral. Allocations are measured in gibibytes.",
  ),
});

const StorageProfileInput = z.object({
  "osDisk": OsDiskInput.describe("The disk to use with this virtual machine."),
  "volumeAttachments": z.array(z.string()).describe(
    "The resource IDs of volumes that are requested to be attached to the virtual machine.",
  ).nullish(),
});

const ImageRepositoryCredentialsInput = z.object({
  "password": z.string().meta({ sensitive: true }).describe(
    "The password or token used to access an image in the target repository.",
  ),
  "registryUrl": z.string().describe(
    "The URL of the authentication server used to validate the repository credentials.",
  ),
  "username": z.string().describe(
    "The username used to access an image in the target repository.",
  ),
});

const ExtendedLocationInput = z.object({
  "name": z.string().describe("The name of the extended location."),
  "type": z.string().describe(
    "The type of the extended location. Known values: EdgeZone, CustomLocation.",
  ),
});

const VirtualMachinePropertiesInput = z.object({
  "adminUsername": z.string().describe(
    "The name of the administrator to which the ssh public keys will be added into the authorized keys. Set at create; cannot change.",
  ),
  "bootMethod": z.string().describe(
    "Selects the boot method for the virtual machine. Known values: BIOS, UEFI. Set at create; cannot change.",
  ).nullish(),
  "cloudServicesNetworkAttachment": NetworkAttachmentInput.describe(
    "The cloud service network that provides platform-level services for the virtual machine. Set at create; cannot change.",
  ),
  "cpuCores": z.number().int().describe(
    "The number of CPU cores in the virtual machine. Set at create; cannot change.",
  ),
  "isolateEmulatorThread": z.string().describe(
    "Field Deprecated, the value will be ignored if provided. The indicator of whether one of the specified CPU cores is isolated to run the emulator thread for this virtual machine. Known values: False, True. Set at create; cannot change.",
  ).nullish(),
  "memorySizeGb": z.number().int().describe(
    "The memory size of the virtual machine. Allocations are measured in gibibytes. Set at create; cannot change.",
  ),
  "networkAttachments": z.array(NetworkAttachmentInput).describe(
    "The list of network attachments to the virtual machine. Set at create; cannot change.",
  ).nullish(),
  "networkData": z.string().describe(
    "Field Deprecated: The Base64 encoded cloud-init network data. The networkDataContent property will be used in preference to this property. Set at create; cannot change.",
  ).nullish(),
  "networkDataContent": z.string().meta({ sensitive: true }).describe(
    "The Base64 encoded cloud-init network data. Set at create; cannot change.",
  ).nullish(),
  "placementHints": z.array(VirtualMachinePlacementHintInput).describe(
    "The scheduling hints for the virtual machine. Set at create; cannot change.",
  ).nullish(),
  "sshPublicKeys": z.array(SshPublicKeyInput).describe(
    "The list of ssh public keys. Each key will be added to the virtual machine using the cloud-init ssh_authorized_keys mechanism for the adminUsername. Set at create; cannot change.",
  ).nullish(),
  "storageProfile": StorageProfileInput.describe(
    "The storage profile that specifies size and other parameters about the disks related to the virtual machine. Set at create; cannot change.",
  ),
  "userData": z.string().describe(
    "Field Deprecated: The Base64 encoded cloud-init user data. The userDataContent property will be used in preference to this property. Set at create; cannot change.",
  ).nullish(),
  "userDataContent": z.string().meta({ sensitive: true }).describe(
    "The Base64 encoded cloud-init user data. Set at create; cannot change.",
  ).nullish(),
  "virtioInterface": z.string().describe(
    "Field Deprecated, use virtualizationModel instead. The type of the virtio interface. Known values: Modern, Transitional. Set at create; cannot change.",
  ).nullish(),
  "vmDeviceModel": z.string().describe(
    "The type of the device model to use. Known values: T1, T2, T3. Set at create; cannot change.",
  ).nullish(),
  "vmImage": z.string().describe(
    "The virtual machine image that is currently provisioned to the OS disk, using the full url and tag notation used to pull the image. Set at create; cannot change.",
  ),
  "vmImageRepositoryCredentials": ImageRepositoryCredentialsInput.describe(
    "The credentials used to login to the image repository that has access to the specified image.",
  ).nullish(),
  "consoleExtendedLocation": ExtendedLocationInput.describe(
    "The extended location to use for creation of a VM console resource.",
  ).nullish(),
});

const UserAssignedIdentityInput = z.object({});

const ManagedServiceIdentityInput = z.object({
  "type": z.string().describe(
    "The type of managed identity assigned to this resource. Known values: None, SystemAssigned, UserAssigned, SystemAssigned,UserAssigned, SystemAssigned, UserAssigned.",
  ),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityInput.nullable().nullable(),
  ).describe("The identities assigned to this resource by the user.").nullish(),
});

const NetworkAttachmentCreate: z.ZodType = z.object({
  "attachedNetworkId": z.string().nullish(),
  "defaultGateway": z.string().nullish(),
  "ipAllocationMethod": z.string().nullish(),
  "ipv4Address": z.string().nullish(),
  "ipv6Address": z.string().nullish(),
  "networkAttachmentName": z.string().nullish(),
});

const VirtualMachinePlacementHintCreate: z.ZodType = z.object({
  "hintType": z.string().nullish(),
  "resourceId": z.string().nullish(),
  "schedulingExecution": z.string().nullish(),
  "scope": z.string().nullish(),
});

const SshPublicKeyCreate: z.ZodType = z.object({
  "keyData": z.string().nullish(),
});

const OsDiskCreate: z.ZodType = z.object({
  "createOption": z.string().nullish(),
  "deleteOption": z.string().nullish(),
  "diskSizeGb": z.number().int().nullish(),
});

const StorageProfileCreate: z.ZodType = z.object({
  "osDisk": OsDiskCreate.nullish(),
  "volumeAttachments": z.array(z.string()).nullish(),
});

const ImageRepositoryCredentialsCreate: z.ZodType = z.object({
  "password": z.string().nullish(),
  "registryUrl": z.string().nullish(),
  "username": z.string().nullish(),
});

const ExtendedLocationCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "type": z.string().nullish(),
});

const VirtualMachinePropertiesCreate: z.ZodType = z.object({
  "adminUsername": z.string().nullish(),
  "bootMethod": z.string().nullish(),
  "cloudServicesNetworkAttachment": NetworkAttachmentCreate.nullish(),
  "cpuCores": z.number().int().nullish(),
  "isolateEmulatorThread": z.string().nullish(),
  "memorySizeGb": z.number().int().nullish(),
  "networkAttachments": z.array(NetworkAttachmentCreate).nullish(),
  "networkData": z.string().nullish(),
  "networkDataContent": z.string().nullish(),
  "placementHints": z.array(VirtualMachinePlacementHintCreate).nullish(),
  "sshPublicKeys": z.array(SshPublicKeyCreate).nullish(),
  "storageProfile": StorageProfileCreate.nullish(),
  "userData": z.string().nullish(),
  "userDataContent": z.string().nullish(),
  "virtioInterface": z.string().nullish(),
  "vmDeviceModel": z.string().nullish(),
  "vmImage": z.string().nullish(),
  "vmImageRepositoryCredentials": ImageRepositoryCredentialsCreate.nullish(),
  "consoleExtendedLocation": ExtendedLocationCreate.nullish(),
});

const UserAssignedIdentityCreate: z.ZodType = z.object({});

const ManagedServiceIdentityCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityCreate.nullable().nullable(),
  ).nullish(),
});

const UserAssignedIdentityUpdate: z.ZodType = z.object({});

const ManagedServiceIdentityUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityUpdate.nullable().nullable(),
  ).nullish(),
});

const ImageRepositoryCredentialsPatchUpdate: z.ZodType = z.object({
  "password": z.string().nullish(),
  "registryUrl": z.string().nullish(),
  "username": z.string().nullish(),
});

const VirtualMachinePatchPropertiesUpdate: z.ZodType = z.object({
  "vmImageRepositoryCredentials": ImageRepositoryCredentialsPatchUpdate
    .nullish(),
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

const NetworkAttachment = z.looseObject({
  "attachedNetworkId": z.string().describe(
    "The resource ID of the associated network attached to the virtual machine. It can be one of cloudServicesNetwork, l3Network, l2Network or trunkedNetwork resources.",
  ).nullish(),
  "defaultGateway": z.string().describe(
    "The indicator of whether this is the default gateway. Only one of the attached networks (including the CloudServicesNetwork attachment) for a single machine may be specified as True.",
  ).nullish(),
  "ipAllocationMethod": z.string().describe(
    "The IP allocation mechanism for the virtual machine. Dynamic and Static are only valid for l3Network which may also specify Disabled. Otherwise, Disabled is the only permitted value.",
  ).nullish(),
  "ipv4Address": z.string().describe(
    "The IPv4 address of the virtual machine.  This field is used only if the attached network has IPAllocationType of IPV4 or DualStack.  If IPAllocationMethod is: Static - this field must contain a user specified IPv4 address from within the subnet specified in the attached network. Dynamic - this field is read-only, but will be populated with an address from within the subnet specified in the attached network. Disabled - this field will be empty.",
  ).nullish(),
  "ipv6Address": z.string().describe(
    "The IPv6 address of the virtual machine.  This field is used only if the attached network has IPAllocationType of IPV6 or DualStack.  If IPAllocationMethod is: Static - this field must contain an IPv6 address range from within the range specified in the attached network. Dynamic - this field is read-only, but will be populated with an range from within the subnet specified in the attached network. Disabled - this field will be empty.",
  ).nullish(),
  "macAddress": z.string().describe(
    "The MAC address of the interface for the virtual machine that corresponds to this network attachment.",
  ).nullish(),
  "networkAttachmentName": z.string().describe(
    "The associated network's interface name. If specified, the network attachment name has a maximum length of 15 characters and must be unique to this virtual machine. If the user doesn’t specify this value, the default interface name of the network resource will be used. For a CloudServicesNetwork resource, this name will be ignored.",
  ).nullish(),
});

const VirtualMachinePlacementHint = z.looseObject({
  "hintType": z.string().describe(
    "The specification of whether this hint supports affinity or anti-affinity with the referenced resources.",
  ).nullish(),
  "resourceId": z.string().describe(
    "The resource ID of the target object that the placement hints will be checked against, e.g., the bare metal node to host the virtual machine.",
  ).nullish(),
  "schedulingExecution": z.string().describe(
    "The indicator of whether the hint is a hard or soft requirement during scheduling.",
  ).nullish(),
  "scope": z.string().describe(
    'The scope for the virtual machine affinity or anti-affinity placement hint. It should always be "Machine" in the case of node affinity.',
  ).nullish(),
});

const SshPublicKey = z.looseObject({
  "keyData": z.string().describe("The SSH public key data.").nullish(),
});

const OsDisk = z.looseObject({
  "createOption": z.string().describe("The strategy for creating the OS disk.")
    .nullish(),
  "deleteOption": z.string().describe("The strategy for deleting the OS disk.")
    .nullish(),
  "diskSizeGb": z.number().int().describe(
    "The size of the disk. Required if the createOption is Ephemeral. Allocations are measured in gibibytes.",
  ).nullish(),
});

const StorageProfile = z.looseObject({
  "osDisk": OsDisk.describe("The disk to use with this virtual machine.")
    .nullish(),
  "volumeAttachments": z.array(z.string()).describe(
    "The resource IDs of volumes that are requested to be attached to the virtual machine.",
  ).nullish(),
});

const ImageRepositoryCredentials = z.looseObject({
  "password": z.string().meta({ sensitive: true }).describe(
    "The password or token used to access an image in the target repository.",
  ).nullish(),
  "registryUrl": z.string().describe(
    "The URL of the authentication server used to validate the repository credentials.",
  ).nullish(),
  "username": z.string().describe(
    "The username used to access an image in the target repository.",
  ).nullish(),
});

const ExtendedLocation = z.looseObject({
  "name": z.string().describe("The name of the extended location.").nullish(),
  "type": z.string().describe("The type of the extended location.").nullish(),
});

const VirtualMachineProperties = z.looseObject({
  "adminUsername": z.string().describe(
    "The name of the administrator to which the ssh public keys will be added into the authorized keys.",
  ).nullish(),
  "bootMethod": z.string().describe(
    "Selects the boot method for the virtual machine.",
  ).nullish(),
  "cloudServicesNetworkAttachment": NetworkAttachment.describe(
    "The cloud service network that provides platform-level services for the virtual machine.",
  ).nullish(),
  "cpuCores": z.number().int().describe(
    "The number of CPU cores in the virtual machine.",
  ).nullish(),
  "isolateEmulatorThread": z.string().describe(
    "Field Deprecated, the value will be ignored if provided. The indicator of whether one of the specified CPU cores is isolated to run the emulator thread for this virtual machine.",
  ).nullish(),
  "memorySizeGb": z.number().int().describe(
    "The memory size of the virtual machine. Allocations are measured in gibibytes.",
  ).nullish(),
  "networkAttachments": z.array(NetworkAttachment).describe(
    "The list of network attachments to the virtual machine.",
  ).nullish(),
  "networkData": z.string().describe(
    "Field Deprecated: The Base64 encoded cloud-init network data. The networkDataContent property will be used in preference to this property.",
  ).nullish(),
  "networkDataContent": z.string().meta({ sensitive: true }).describe(
    "The Base64 encoded cloud-init network data.",
  ).nullish(),
  "placementHints": z.array(VirtualMachinePlacementHint).describe(
    "The scheduling hints for the virtual machine.",
  ).nullish(),
  "sshPublicKeys": z.array(SshPublicKey).describe(
    "The list of ssh public keys. Each key will be added to the virtual machine using the cloud-init ssh_authorized_keys mechanism for the adminUsername.",
  ).nullish(),
  "storageProfile": StorageProfile.describe(
    "The storage profile that specifies size and other parameters about the disks related to the virtual machine.",
  ).nullish(),
  "userData": z.string().describe(
    "Field Deprecated: The Base64 encoded cloud-init user data. The userDataContent property will be used in preference to this property.",
  ).nullish(),
  "userDataContent": z.string().meta({ sensitive: true }).describe(
    "The Base64 encoded cloud-init user data.",
  ).nullish(),
  "virtioInterface": z.string().describe(
    "Field Deprecated, use virtualizationModel instead. The type of the virtio interface.",
  ).nullish(),
  "vmDeviceModel": z.string().describe("The type of the device model to use.")
    .nullish(),
  "vmImage": z.string().describe(
    "The virtual machine image that is currently provisioned to the OS disk, using the full url and tag notation used to pull the image.",
  ).nullish(),
  "vmImageRepositoryCredentials": ImageRepositoryCredentials.describe(
    "The credentials used to login to the image repository that has access to the specified image.",
  ).nullish(),
  "availabilityZone": z.string().describe(
    "The cluster availability zone containing this virtual machine.",
  ).nullish(),
  "bareMetalMachineId": z.string().describe(
    "The resource ID of the bare metal machine that hosts the virtual machine.",
  ).nullish(),
  "clusterId": z.string().describe(
    "The resource ID of the cluster the virtual machine is created for.",
  ).nullish(),
  "consoleExtendedLocation": ExtendedLocation.describe(
    "The extended location to use for creation of a VM console resource.",
  ).nullish(),
  "detailedStatus": z.string().describe(
    "The more detailed status of the virtual machine.",
  ).nullish(),
  "detailedStatusMessage": z.string().describe(
    "The descriptive message about the current detailed status.",
  ).nullish(),
  "powerState": z.string().describe("The power state of the virtual machine.")
    .nullish(),
  "volumes": z.array(z.string()).describe(
    "The resource IDs of volumes that are attached to the virtual machine.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the virtual machine.",
  ).nullish(),
});

const UserAssignedIdentity = z.looseObject({
  "principalId": z.string().describe(
    "The principal ID of the assigned identity.",
  ).nullish(),
  "clientId": z.string().describe("The client ID of the assigned identity.")
    .nullish(),
});

const ManagedServiceIdentity = z.looseObject({
  "principalId": z.string().describe(
    "The service principal ID of the system assigned identity. This property will only be provided for a system assigned identity.",
  ).nullish(),
  "tenantId": z.string().describe(
    "The tenant ID of the system assigned identity. This property will only be provided for a system assigned identity.",
  ).nullish(),
  "type": z.string().describe(
    "The type of managed identity assigned to this resource.",
  ).nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentity.nullable().nullable(),
  ).describe("The identities assigned to this resource by the user.").nullish(),
});

const VirtualMachine = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the virtual machine.").nullish(),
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
  "properties": VirtualMachineProperties.describe(
    "The list of the resource properties.",
  ).nullish(),
  "etag": z.string().describe(
    '"If etag is provided in the response body, it may also be provided as a header per the normal etag convention.  Entity tags are used for comparing two or more entities from the same requested resource. HTTP/1.1 uses entity tags in the etag (section 14.19), If-Match (section 14.24), If-None-Match (section 14.26), and If-Range (section 14.27) header fields.")',
  ).nullish(),
  "extendedLocation": ExtendedLocation.describe(
    "The extended location of the resource. This property is required when creating the resource.",
  ).nullish(),
  "identity": ManagedServiceIdentity.describe(
    "The managed service identities assigned to this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": VirtualMachinePropertiesCreate.nullish(),
  "extendedLocation": ExtendedLocationCreate.nullish(),
  "identity": ManagedServiceIdentityCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "identity": ManagedServiceIdentityUpdate.nullish(),
  "properties": VirtualMachinePatchPropertiesUpdate.nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
});

const REQUIRED: string[] = ["location", "properties", "extendedLocation"];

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
    "Name of the virtual-machine (path parameter virtualMachineName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": z.object({
    "adminUsername": z.string().describe(
      "The name of the administrator to which the ssh public keys will be added into the authorized keys. Set at create; cannot change.",
    ).nullish(),
    "bootMethod": z.string().describe(
      "Selects the boot method for the virtual machine. Known values: BIOS, UEFI. Set at create; cannot change.",
    ).nullish(),
    "cloudServicesNetworkAttachment": NetworkAttachmentInput.describe(
      "The cloud service network that provides platform-level services for the virtual machine. Set at create; cannot change.",
    ).nullish(),
    "cpuCores": z.number().int().describe(
      "The number of CPU cores in the virtual machine. Set at create; cannot change.",
    ).nullish(),
    "isolateEmulatorThread": z.string().describe(
      "Field Deprecated, the value will be ignored if provided. The indicator of whether one of the specified CPU cores is isolated to run the emulator thread for this virtual machine. Known values: False, True. Set at create; cannot change.",
    ).nullish(),
    "memorySizeGb": z.number().int().describe(
      "The memory size of the virtual machine. Allocations are measured in gibibytes. Set at create; cannot change.",
    ).nullish(),
    "networkAttachments": z.array(NetworkAttachmentInput).describe(
      "The list of network attachments to the virtual machine. Set at create; cannot change.",
    ).nullish(),
    "networkData": z.string().describe(
      "Field Deprecated: The Base64 encoded cloud-init network data. The networkDataContent property will be used in preference to this property. Set at create; cannot change.",
    ).nullish(),
    "networkDataContent": z.string().meta({ sensitive: true }).describe(
      "The Base64 encoded cloud-init network data. Set at create; cannot change.",
    ).nullish(),
    "placementHints": z.array(VirtualMachinePlacementHintInput).describe(
      "The scheduling hints for the virtual machine. Set at create; cannot change.",
    ).nullish(),
    "sshPublicKeys": z.array(SshPublicKeyInput).describe(
      "The list of ssh public keys. Each key will be added to the virtual machine using the cloud-init ssh_authorized_keys mechanism for the adminUsername. Set at create; cannot change.",
    ).nullish(),
    "storageProfile": StorageProfileInput.describe(
      "The storage profile that specifies size and other parameters about the disks related to the virtual machine. Set at create; cannot change.",
    ).nullish(),
    "userData": z.string().describe(
      "Field Deprecated: The Base64 encoded cloud-init user data. The userDataContent property will be used in preference to this property. Set at create; cannot change.",
    ).nullish(),
    "userDataContent": z.string().meta({ sensitive: true }).describe(
      "The Base64 encoded cloud-init user data. Set at create; cannot change.",
    ).nullish(),
    "virtioInterface": z.string().describe(
      "Field Deprecated, use virtualizationModel instead. The type of the virtio interface. Known values: Modern, Transitional. Set at create; cannot change.",
    ).nullish(),
    "vmDeviceModel": z.string().describe(
      "The type of the device model to use. Known values: T1, T2, T3. Set at create; cannot change.",
    ).nullish(),
    "vmImage": z.string().describe(
      "The virtual machine image that is currently provisioned to the OS disk, using the full url and tag notation used to pull the image. Set at create; cannot change.",
    ).nullish(),
    "vmImageRepositoryCredentials": z.object({
      "password": z.string().meta({ sensitive: true }).describe(
        "The password or token used to access an image in the target repository.",
      ).nullish(),
      "registryUrl": z.string().describe(
        "The URL of the authentication server used to validate the repository credentials.",
      ).nullish(),
      "username": z.string().describe(
        "The username used to access an image in the target repository.",
      ).nullish(),
    }).describe(
      "The credentials used to login to the image repository that has access to the specified image.",
    ).nullish(),
    "consoleExtendedLocation": ExtendedLocationInput.describe(
      "The extended location to use for creation of a VM console resource.",
    ).nullish(),
  }).describe("The list of the resource properties.").nullish(),
  "extendedLocation": ExtendedLocationInput.describe(
    "The extended location of the resource. This property is required when creating the resource. Set at create; cannot change.",
  ).nullish(),
  "identity": ManagedServiceIdentityInput.describe(
    "The managed service identities assigned to this resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.NetworkCloud/virtualMachines. Registered at `@swamp/azure/networkcloud/virtual-machine`. */
export const model = {
  type: "@swamp/azure/networkcloud/virtual-machine",
  version: "2026.12.17.1",
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description:
        "Microsoft.NetworkCloud/virtualMachines as last read from Azure",
      schema: VirtualMachine,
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
      description: "A virtual-machine found by list, named from its ARM ID",
      schema: VirtualMachine,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the virtual-machine, or converge it to the definition (PUT is idempotent).",
      arguments: z.object({
        "If-Match": z.string().describe(
          "The ETag of the transformation. Omit this value to always overwrite the current resource. Specify the last-seen ETag value to prevent accidentally overwriting concurrent changes.",
        ).optional(),
        "If-None-Match": z.string().describe(
          "Set to '*' to allow a new record set to be created, but to prevent updating an existing resource. Other values will result in error from server as they are not supported.",
        ).optional(),
      }),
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
      description: "Get properties of the provided virtual machine.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the virtual-machine is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "Patch the properties of the provided virtual machine, or update the tags associated with the virtual machine. Properties and tag updates can be done independently.",
      arguments: z.object({
        "If-Match": z.string().describe(
          "The ETag of the transformation. Omit this value to always overwrite the current resource. Specify the last-seen ETag value to prevent accidentally overwriting concurrent changes.",
        ).optional(),
        "If-None-Match": z.string().describe(
          "Set to '*' to allow a new record set to be created, but to prevent updating an existing resource. Other values will result in error from server as they are not supported.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete the provided virtual machine.",
      arguments: z.object({
        "If-Match": z.string().describe(
          "The ETag of the transformation. Omit this value to always overwrite the current resource. Specify the last-seen ETag value to prevent accidentally overwriting concurrent changes.",
        ).optional(),
        "If-None-Match": z.string().describe(
          "Set to '*' to allow a new record set to be created, but to prevent updating an existing resource. Other values will result in error from server as they are not supported.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List virtual-machine resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
      arguments: z.object({
        listOperation: z.enum(["listByResourceGroup", "listBySubscription"])
          .default("listByResourceGroup")
          .describe("Which list operation to call"),
        "$top": z.number().int().describe(
          "The maximum number of resources to return from the operation. Example: '$top=10'.",
        ).optional(),
        "$skipToken": z.string().describe(
          "The opaque token that the server returns to indicate where to continue listing resources from. This is used for paging through large result sets.",
        ).optional(),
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
    "assignRelay": {
      description:
        "Assigns a relay to the specified Microsoft.HybridCompute machine associated with the provided virtual machine.",
      arguments: z.object({
        "machineId": z.string().describe(
          "The resourceId of the Microsoft.HybridCompute machine resource to assign relay usage. Set at create; cannot change.",
        ).nullish(),
        "relayType": z.string().describe(
          "The indicator of which relay type the machine should be assigned to use. Platform indicates the use of a platform-dedicated relay. Public indicates the use of the standard public relay for Arc services. Known values: Platform, Public.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["assignRelay"],
          "assignRelay",
          args,
          true,
        ),
    },
    "powerOff": {
      description: "Power off the provided virtual machine.",
      arguments: z.object({
        "skipShutdown": z.string().describe(
          "The indicator of whether to skip the graceful OS shutdown and power off the virtual machine immediately. Known values: True, False.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["powerOff"], "powerOff", args, true),
    },
    "reimage": {
      description: "Reimage the provided virtual machine.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["reimage"], "reimage", args, true),
    },
    "restart": {
      description: "Restart the provided virtual machine.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["restart"], "restart", args, true),
    },
    "start": {
      description: "Start the provided virtual machine.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["start"], "start", args, true),
    },
  },
};
