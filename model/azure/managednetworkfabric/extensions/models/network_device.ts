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

// Auto-generated extension model for @swamp/azure/managednetworkfabric/network-device
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.ManagedNetworkFabric/networkDevices.
 *
 * The Network Device resource definition.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/networkDevices/{networkDeviceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-01-15-preview",
      "2025-07-15",
      "2024-06-15-preview",
      "2024-02-15-preview",
      "2023-06-15",
      "2023-02-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/networkDevices/{networkDeviceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-01-15-preview",
      "2025-07-15",
      "2024-06-15-preview",
      "2024-02-15-preview",
      "2023-06-15",
      "2023-02-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/networkDevices/{networkDeviceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-01-15-preview",
      "2025-07-15",
      "2024-06-15-preview",
      "2024-02-15-preview",
      "2023-06-15",
      "2023-02-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/networkDevices/{networkDeviceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-01-15-preview",
      "2025-07-15",
      "2024-06-15-preview",
      "2024-02-15-preview",
      "2023-06-15",
      "2023-02-01-preview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/networkDevices",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-01-15-preview",
      "2025-07-15",
      "2024-06-15-preview",
      "2024-02-15-preview",
      "2023-06-15",
      "2023-02-01-preview",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.ManagedNetworkFabric/networkDevices",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-01-15-preview",
      "2025-07-15",
      "2024-06-15-preview",
      "2024-02-15-preview",
      "2023-06-15",
      "2023-02-01-preview",
    ],
  },
  "rebootDeprecated": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/networkDevices/{networkDeviceName}/reboot",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "rebootType",
        "wire": "rebootType",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-01-15-preview",
      "2025-07-15",
      "2024-06-15-preview",
      "2024-02-15-preview",
      "2023-06-15",
      "2023-02-01-preview",
    ],
  },
  "reboot": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/networkDevices/{networkDeviceName}/reboot",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "rebootType",
        "wire": "rebootType",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-01-15-preview",
      "2025-07-15",
      "2024-06-15-preview",
      "2024-02-15-preview",
      "2023-06-15",
      "2023-02-01-preview",
    ],
  },
  "refreshConfigurationDeprecated": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/networkDevices/{networkDeviceName}/refreshConfiguration",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-01-15-preview",
      "2025-07-15",
      "2024-06-15-preview",
      "2024-02-15-preview",
      "2023-06-15",
    ],
  },
  "refreshConfiguration": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/networkDevices/{networkDeviceName}/refreshConfiguration",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-01-15-preview",
      "2025-07-15",
      "2024-06-15-preview",
      "2024-02-15-preview",
      "2023-06-15",
    ],
  },
  "updateAdministrativeStateDeprecated": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/networkDevices/{networkDeviceName}/updateAdministrativeState",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "resourceIds",
        "wire": "resourceIds",
      },
      {
        "arg": "state",
        "wire": "state",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-01-15-preview",
      "2025-07-15",
      "2024-06-15-preview",
      "2024-02-15-preview",
      "2023-06-15",
    ],
  },
  "updateAdministrativeState": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/networkDevices/{networkDeviceName}/updateAdministrativeState",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "resourceIds",
        "wire": "resourceIds",
      },
      {
        "arg": "state",
        "wire": "state",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-01-15-preview",
      "2025-07-15",
      "2024-06-15-preview",
      "2024-02-15-preview",
      "2023-06-15",
    ],
  },
  "upgradeDeprecated": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/networkDevices/{networkDeviceName}/upgrade",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "version",
        "wire": "version",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-01-15-preview",
      "2025-07-15",
      "2024-06-15-preview",
      "2024-02-15-preview",
      "2023-06-15",
    ],
  },
  "upgrade": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/networkDevices/{networkDeviceName}/upgrade",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "version",
        "wire": "version",
      },
      {
        "arg": "rwDeviceConfigUrl",
        "wire": "rwDeviceConfigUrl",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-01-15-preview",
      "2025-07-15",
      "2024-06-15-preview",
      "2024-02-15-preview",
      "2023-06-15",
    ],
  },
  "runRoCommandDeprecated": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/networkDevices/{networkDeviceName}/runRoCommand",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "command",
        "wire": "command",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-01-15-preview",
      "2025-07-15",
      "2024-06-15-preview",
      "2024-02-15-preview",
    ],
  },
  "runRoCommand": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/networkDevices/{networkDeviceName}/runRoCommand",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "command",
        "wire": "command",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-01-15-preview",
      "2025-07-15",
      "2024-06-15-preview",
      "2024-02-15-preview",
    ],
  },
  "runRwCommandDeprecated": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/networkDevices/{networkDeviceName}/runRwCommand",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "command",
        "wire": "command",
      },
      {
        "arg": "commandUrl",
        "wire": "commandUrl",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-01-15-preview",
      "2025-07-15",
      "2024-06-15-preview",
      "2024-02-15-preview",
    ],
  },
  "runRwCommand": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/networkDevices/{networkDeviceName}/runRwCommand",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "command",
        "wire": "command",
      },
      {
        "arg": "commandUrl",
        "wire": "commandUrl",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-01-15-preview",
      "2025-07-15",
      "2024-06-15-preview",
      "2024-02-15-preview",
    ],
  },
  "resyncPasswords": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/networkDevices/{networkDeviceName}/resyncPasswords",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-01-15-preview",
      "2025-07-15",
    ],
  },
  "resyncCertificates": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/networkDevices/{networkDeviceName}/resyncCertificates",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-01-15-preview",
      "2025-07-15",
    ],
  },
  "generateSupportPackage": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/networkDevices/{networkDeviceName}/generateSupportPackage",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-02-01-preview",
    ],
  },
  "getDynamicInterfaceMaps": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/networkDevices/{networkDeviceName}/getDynamicInterfaceMaps",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-02-01-preview",
    ],
  },
  "getStaticInterfaceMaps": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/networkDevices/{networkDeviceName}/getStaticInterfaceMaps",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-02-01-preview",
    ],
  },
  "getStatus": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/networkDevices/{networkDeviceName}/getStatus",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-02-01-preview",
    ],
  },
  "restoreConfig": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/networkDevices/{networkDeviceName}/restoreConfig",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2023-02-01-preview",
    ],
  },
  "updatePowerCycle": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/networkDevices/{networkDeviceName}/updatePowerCycle",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "powerEnd",
        "wire": "powerEnd",
      },
      {
        "arg": "state",
        "wire": "state",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2023-02-01-preview",
    ],
  },
  "updateVersion": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/networkDevices/{networkDeviceName}/updateVersion",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "skuVersion",
        "wire": "skuVersion",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2023-02-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.ManagedNetworkFabric",
    "resourceType": "networkDevices",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/networkDevices/{networkDeviceName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "networkDeviceName": "name",
    },
    "knownApiVersions": [
      "2026-01-15-preview",
      "2025-07-15",
      "2024-06-15-preview",
      "2024-02-15-preview",
      "2023-06-15",
      "2023-02-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-07-15",
        null,
      ],
      [
        "tags",
        "2023-06-15",
        null,
      ],
      [
        "location",
        "2023-06-15",
        null,
      ],
      [
        "properties",
        "2023-06-15",
        null,
      ],
      [
        "properties.annotation",
        "2023-06-15",
        null,
      ],
      [
        "properties.hostName",
        "2023-06-15",
        null,
      ],
      [
        "properties.serialNumber",
        "2023-06-15",
        null,
      ],
      [
        "properties.identitySelector",
        "2025-07-15",
        null,
      ],
      [
        "properties.identitySelector.identityType",
        "2025-07-15",
        null,
      ],
      [
        "properties.identitySelector.userAssignedIdentityResourceId",
        "2025-07-15",
        null,
      ],
      [
        "properties.networkDeviceSku",
        "2023-06-15",
        null,
      ],
      [
        "identity",
        "2025-07-15",
        null,
      ],
      [
        "identity.type",
        "2025-07-15",
        null,
      ],
      [
        "identity.userAssignedIdentities",
        "2025-07-15",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const UserAssignedIdentityInput = z.object({});

const IdentitySelectorCreate: z.ZodType = z.object({
  "identityType": z.string().nullish(),
  "userAssignedIdentityResourceId": z.string().nullish(),
});

const NetworkDevicePropertiesCreate: z.ZodType = z.object({
  "annotation": z.string().nullish(),
  "hostName": z.string().nullish(),
  "serialNumber": z.string().nullish(),
  "identitySelector": IdentitySelectorCreate.nullish(),
  "networkDeviceSku": z.string().nullish(),
});

const UserAssignedIdentityCreate: z.ZodType = z.object({});

const ManagedServiceIdentityCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityCreate.nullable().nullable(),
  ).nullish(),
});

const IdentitySelectorPatchUpdate: z.ZodType = z.object({
  "identityType": z.string().nullish(),
  "userAssignedIdentityResourceId": z.string().nullish(),
});

const NetworkDevicePatchParametersPropertiesUpdate: z.ZodType = z.object({
  "annotation": z.string().nullish(),
  "hostName": z.string().nullish(),
  "serialNumber": z.string().nullish(),
  "identitySelector": IdentitySelectorPatchUpdate.nullish(),
});

const UserAssignedIdentityUpdate: z.ZodType = z.object({});

const ManagedServiceIdentityPatchUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityUpdate.nullable().nullable(),
  ).nullish(),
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

const IdentitySelector = z.looseObject({
  "identityType": z.string().describe(
    "The type of managed identity that is being selected.",
  ).nullish(),
  "userAssignedIdentityResourceId": z.string().describe(
    "The user assigned managed identity resource ID to use. Mutually exclusive with a system assigned identity type.",
  ).nullish(),
});

const LastOperationProperties = z.looseObject({
  "details": z.string().describe(
    "Details status of the last operation performed on the resource.",
  ).nullish(),
});

const SecretArchiveReference = z.looseObject({
  "keyVaultUri": z.string().describe(
    "A Uniform Resource Identifier (URI) for the secret in the key vault.",
  ).nullish(),
  "keyVaultId": z.string().describe(
    "The resource ID of the key vault containing the secret.",
  ).nullish(),
  "secretName": z.string().describe("The name of the secret in the key vault.")
    .nullish(),
  "secretVersion": z.string().describe(
    "The version of the secret in the key vault.",
  ).nullish(),
});

const SecretRotationStatus = z.looseObject({
  "lastRotationTime": z.string().describe(
    "The date and time when the secret was last changed.",
  ).nullish(),
  "synchronizationStatus": z.string().describe(
    "Whether the device has been configured with the latest version of the secret.",
  ).nullish(),
  "secretArchiveReference": SecretArchiveReference.describe(
    "Reference to the currently configured version of the secret in a key vault.",
  ).nullish(),
  "secretType": z.string().describe(
    "Identifies the secret according to its purpose.",
  ).nullish(),
});

const CertificateArchiveReference = z.looseObject({
  "keyVaultUri": z.string().describe(
    "A Uniform Resource Identifier (URI) for the certificate in the key vault.",
  ).nullish(),
  "keyVaultId": z.string().describe(
    "The resource ID of the key vault containing the certificate.",
  ).nullish(),
  "certificateName": z.string().describe(
    "The name of the certificate in the key vault.",
  ).nullish(),
  "certificateVersion": z.string().describe(
    "The version of the certificate in the key vault.",
  ).nullish(),
});

const CertificateRotationStatus = z.looseObject({
  "expireTime": z.string().describe(
    "Time at which the certificate will expire, for certificates with a limited validity period.",
  ).nullish(),
  "lastRotationTime": z.string().describe(
    "The date and time when the certificate was last changed.",
  ).nullish(),
  "synchronizationStatus": z.string().describe(
    "Whether the device has been configured with the latest version of the certificate.",
  ).nullish(),
  "certificateArchiveReference": CertificateArchiveReference.describe(
    "Reference to the currently configured version of the certificate in a key vault.",
  ).nullish(),
  "certificateType": z.string().describe(
    "Identifies the certificate according to its purpose.",
  ).nullish(),
});

const NetworkDeviceProperties = z.looseObject({
  "annotation": z.string().describe("Switch configuration description.")
    .nullish(),
  "hostName": z.string().describe("The host name of the device.").nullish(),
  "serialNumber": z.string().describe(
    "Serial number of the device. Format of serial Number - Make;Model;HardwareRevisionId;SerialNumber.",
  ).nullish(),
  "identitySelector": IdentitySelector.describe(
    "The selection of the managed identity to use with this storage account. The identity type must be either system assigned or user assigned.",
  ).nullish(),
  "version": z.string().describe(
    "Current version of the device as defined in SKU.",
  ).nullish(),
  "networkDeviceSku": z.string().describe("Network Device SKU name.").nullish(),
  "networkDeviceRole": z.string().describe(
    "NetworkDeviceRole is the device role: Example: CE | ToR.",
  ).nullish(),
  "networkRackId": z.string().describe("Reference to network rack resource id.")
    .nullish(),
  "managementIpv4Address": z.string().describe("Management IPv4 Address.")
    .nullish(),
  "managementIpv6Address": z.string().describe("Management IPv6 Address.")
    .nullish(),
  "rwDeviceConfig": z.string().describe(
    "User configured read-write configuration applied on the network devices.",
  ).nullish(),
  "lastOperation": LastOperationProperties.describe(
    "Details of the last operation performed on the resource",
  ).nullish(),
  "configurationState": z.string().describe(
    "Configuration state of the resource.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "Provisioning state of the resource.",
  ).nullish(),
  "administrativeState": z.string().describe(
    "Administrative state of the resource.",
  ).nullish(),
  "operationalState": z.string().describe(
    "Operational state of networkDevice indicating if the device is reachable and services are available.",
  ).nullish(),
  "secretRotationStatus": z.array(SecretRotationStatus).describe(
    "Secret rotation status for the device's secrets.",
  ).nullish(),
  "certificateRotationStatus": z.array(CertificateRotationStatus).describe(
    "Certificate rotation status for the device's certificates.",
  ).nullish(),
  "networkFabricId": z.string().describe(
    "Associated Network Fabric Resource ID",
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

const NetworkDevice = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Name of the Network Device.").nullish(),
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
  "properties": NetworkDeviceProperties.describe("The NetworkDevice properties")
    .nullish(),
  "identity": ManagedServiceIdentity.describe(
    "The managed service identities assigned to this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": NetworkDevicePropertiesCreate.nullish(),
  "identity": ManagedServiceIdentityCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": NetworkDevicePatchParametersPropertiesUpdate.nullish(),
  "identity": ManagedServiceIdentityPatchUpdate.nullish(),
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
  "name": z.string().describe(
    "Name of the network-device (path parameter networkDeviceName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": z.object({
    "annotation": z.string().describe("Switch configuration description.")
      .nullish(),
    "hostName": z.string().describe("The host name of the device.").nullish(),
    "serialNumber": z.string().describe(
      "Serial number of the device. Format of serial Number - Make;Model;HardwareRevisionId;SerialNumber.",
    ).nullish(),
    "identitySelector": z.object({
      "identityType": z.string().describe(
        "The type of managed identity that is being selected. Known values: SystemAssignedIdentity, UserAssignedIdentity.",
      ).nullish(),
      "userAssignedIdentityResourceId": z.string().describe(
        "The user assigned managed identity resource ID to use. Mutually exclusive with a system assigned identity type.",
      ).nullish(),
    }).describe(
      "The selection of the managed identity to use with this storage account. The identity type must be either system assigned or user assigned.",
    ).nullish(),
    "networkDeviceSku": z.string().describe(
      "Network Device SKU name. Set at create; cannot change.",
    ).nullish(),
  }).describe("The NetworkDevice properties").nullish(),
  "identity": z.object({
    "type": z.string().describe(
      "The type of managed identity assigned to this resource. Known values: None, SystemAssigned, UserAssigned, SystemAssigned,UserAssigned, SystemAssigned, UserAssigned.",
    ).nullish(),
    "userAssignedIdentities": z.record(
      z.string(),
      UserAssignedIdentityInput.nullable().nullable(),
    ).describe("The identities assigned to this resource by the user.")
      .nullish(),
  }).describe("The managed service identities assigned to this resource.")
    .nullish(),
});

/** Swamp extension model for Microsoft.ManagedNetworkFabric/networkDevices. Registered at `@swamp/azure/managednetworkfabric/network-device`. */
export const model = {
  type: "@swamp/azure/managednetworkfabric/network-device",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, name, tags, location, properties, identity",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.19.1",
      description:
        "Methods added: generateSupportPackage, getDynamicInterfaceMaps, getStaticInterfaceMaps, getStatus, restoreConfig, updatePowerCycle, updateVersion",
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
        "Microsoft.ManagedNetworkFabric/networkDevices as last read from Azure",
      schema: NetworkDevice,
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
      description: "A network-device found by list, named from its ARM ID",
      schema: NetworkDevice,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the network-device, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets the Network Device resource details.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the network-device is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update certain properties of the Network Device resource.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete the Network Device resource.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List network-device resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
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
    "rebootDeprecated": {
      description: "Reboot the Network Device.",
      arguments: z.object({
        "rebootType": z.string().describe(
          "Type of reboot to be performed. Example: GracefulRebootWithZTP Known values: GracefulRebootWithZTP, GracefulRebootWithoutZTP, UngracefulRebootWithZTP, UngracefulRebootWithoutZTP.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["rebootDeprecated"],
          "rebootDeprecated",
          args,
          true,
        ),
    },
    "reboot": {
      description: "Reboot the Network Device.",
      arguments: z.object({
        "rebootType": z.string().describe(
          "Type of reboot to be performed. Example: GracefulRebootWithZTP Known values: GracefulRebootWithZTP, GracefulRebootWithoutZTP, UngracefulRebootWithZTP, UngracefulRebootWithoutZTP.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["reboot"], "reboot", args, true),
    },
    "refreshConfigurationDeprecated": {
      description: "Refreshes the configuration the Network Device.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["refreshConfigurationDeprecated"],
          "refreshConfigurationDeprecated",
          args,
          true,
        ),
    },
    "refreshConfiguration": {
      description: "Refreshes the configuration the Network Device.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["refreshConfiguration"],
          "refreshConfiguration",
          args,
          true,
        ),
    },
    "updateAdministrativeStateDeprecated": {
      description: "Updates the Administrative state of the Network Device.",
      arguments: z.object({
        "resourceIds": z.array(z.string()).describe(
          "Network Fabrics or Network Rack resource Id.",
        ).nullish(),
        "state": z.string().describe(
          "Administrative state. Known values: RMA, UngracefulRMA, Resync, GracefulQuarantine, UngracefulQuarantine, Quarantine, UnderMaintenance, Enable, Disable.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["updateAdministrativeStateDeprecated"],
          "updateAdministrativeStateDeprecated",
          args,
          true,
        ),
    },
    "updateAdministrativeState": {
      description: "Updates the Administrative state of the Network Device.",
      arguments: z.object({
        "resourceIds": z.array(z.string()).describe(
          "Network Fabrics or Network Rack resource Id.",
        ).nullish(),
        "state": z.string().describe(
          "Administrative state. Known values: RMA, UngracefulRMA, Resync, GracefulQuarantine, UngracefulQuarantine, Quarantine, UnderMaintenance, Enable, Disable.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["updateAdministrativeState"],
          "updateAdministrativeState",
          args,
          true,
        ),
    },
    "upgradeDeprecated": {
      description: "Upgrades the version of the Network Device.",
      arguments: z.object({
        "version": z.string().describe("Specify the version.").nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["upgradeDeprecated"],
          "upgradeDeprecated",
          args,
          true,
        ),
    },
    "upgrade": {
      description: "Upgrades the version of the Network Device.",
      arguments: z.object({
        "version": z.string().describe(
          "Version to which the device needs to be upgraded.",
        ).nullish(),
        "rwDeviceConfigUrl": z.string().describe(
          "URL to the file containing Read-write configuration to be applied on the device during upgrade.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["upgrade"], "upgrade", args, true),
    },
    "runRoCommandDeprecated": {
      description: "Run the RO Command on the Network Device.",
      arguments: z.object({
        "command": z.string().describe("Specify the command.").nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["runRoCommandDeprecated"],
          "runRoCommandDeprecated",
          args,
          true,
        ),
    },
    "runRoCommand": {
      description: "Run the RO Command on the Network Device.",
      arguments: z.object({
        "command": z.string().describe("Specify the command.").nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["runRoCommand"],
          "runRoCommand",
          args,
          true,
        ),
    },
    "runRwCommandDeprecated": {
      description: "Run the RW Command on the Network Device.",
      arguments: z.object({
        "command": z.string().describe("Specify the command.").nullish(),
        "commandUrl": z.string().describe("Specify the commands file URL.")
          .nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["runRwCommandDeprecated"],
          "runRwCommandDeprecated",
          args,
          true,
        ),
    },
    "runRwCommand": {
      description: "Run the RW Command on the Network Device.",
      arguments: z.object({
        "command": z.string().describe("Specify the command.").nullish(),
        "commandUrl": z.string().describe("Specify the commands file URL.")
          .nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["runRwCommand"],
          "runRwCommand",
          args,
          true,
        ),
    },
    "resyncPasswords": {
      description:
        "Updates the Network Device to use the latest passwords. Does not generate new passwords. Allows network devices missed during a previous password rotation to be brought back into sync.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["resyncPasswords"],
          "resyncPasswords",
          args,
          true,
        ),
    },
    "resyncCertificates": {
      description:
        "Updates the Network Device to use the latest certificates. Does not generate new certificates. Allows network devices missed during a previous certificate rotation to be brought back into sync.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["resyncCertificates"],
          "resyncCertificates",
          args,
          true,
        ),
    },
    "generateSupportPackage": {
      description: "Generate Support Package for the given Network Device.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["generateSupportPackage"],
          "generateSupportPackage",
          args,
          true,
        ),
    },
    "getDynamicInterfaceMaps": {
      description:
        "Get the dynamic interface maps for the given Network Device.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getDynamicInterfaceMaps"],
          "getDynamicInterfaceMaps",
          args,
          false,
        ),
    },
    "getStaticInterfaceMaps": {
      description:
        "Get the static interface maps for the given Network Device.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getStaticInterfaceMaps"],
          "getStaticInterfaceMaps",
          args,
          false,
        ),
    },
    "getStatus": {
      description: "Get the running status of the Network Device.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getStatus"],
          "getStatus",
          args,
          false,
        ),
    },
    "restoreConfig": {
      description:
        "Restore the configuration of the Network Device resource to last known good configuration.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["restoreConfig"],
          "restoreConfig",
          args,
          true,
        ),
    },
    "updatePowerCycle": {
      description: "Update PDU power cycle of the Network Device.",
      arguments: z.object({
        "powerEnd": z.string().describe(
          "Primary or Secondary power end. Known values: Primary, Secondary.",
        ).nullish(),
        "state": z.string().describe(
          "On or Off toggle state. Known values: On, Off.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["updatePowerCycle"],
          "updatePowerCycle",
          args,
          true,
        ),
    },
    "updateVersion": {
      description: "Update the SKU version of the Network Device resource.",
      arguments: z.object({
        "skuVersion": z.string().describe(
          "The supported version defined in network device SKU.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["updateVersion"],
          "updateVersion",
          args,
          true,
        ),
    },
  },
};
