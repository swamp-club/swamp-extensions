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

// Auto-generated extension model for @swamp/azure/managednetworkfabric/network-bootstrap-device
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.ManagedNetworkFabric/networkBootstrapDevices.
 *
 * The Network Bootstrap Device resource definition.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/networkBootstrapDevices/{networkBootstrapDeviceName}",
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
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/networkBootstrapDevices/{networkBootstrapDeviceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-01-15-preview",
      "2025-07-15",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/networkBootstrapDevices/{networkBootstrapDeviceName}",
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
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/networkBootstrapDevices/{networkBootstrapDeviceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-01-15-preview",
      "2025-07-15",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/networkBootstrapDevices",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-01-15-preview",
      "2025-07-15",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.ManagedNetworkFabric/networkBootstrapDevices",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-01-15-preview",
      "2025-07-15",
    ],
  },
  "reboot": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/networkBootstrapDevices/{networkBootstrapDeviceName}/reboot",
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
  "refreshConfiguration": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/networkBootstrapDevices/{networkBootstrapDeviceName}/refreshConfiguration",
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
  "upgrade": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/networkBootstrapDevices/{networkBootstrapDeviceName}/upgrade",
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
    ],
  },
  "updateAdministrativeState": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/networkBootstrapDevices/{networkBootstrapDeviceName}/updateAdministrativeState",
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
    ],
  },
  "resyncPasswords": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/networkBootstrapDevices/{networkBootstrapDeviceName}/resyncPasswords",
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
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.ManagedNetworkFabric",
    "resourceType": "networkBootstrapDevices",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/networkBootstrapDevices/{networkBootstrapDeviceName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "networkBootstrapDeviceName": "name",
    },
    "knownApiVersions": [
      "2026-01-15-preview",
      "2025-07-15",
    ],
    "fieldVersions": [
      [
        "properties.controlPlaneAcls",
        "2026-01-15-preview",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const NetworkBootstrapDevicePropertiesInput = z.object({
  "annotation": z.string().describe("Switch configuration description.")
    .nullish(),
  "hostName": z.string().describe("The host name of the device.").nullish(),
  "serialNumber": z.string().describe(
    "Serial number of the device. Format of serial Number - Make;Model;HardwareRevisionId;SerialNumber.",
  ).nullish(),
  "controlPlaneAcls": z.array(z.string()).describe(
    "Control Plane Access Control List ARM resource IDs.",
  ).nullish(),
  "networkDeviceSku": z.string().describe(
    "Network Bootstrap Device SKU name. Set at create; cannot change.",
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

const NetworkBootstrapDevicePropertiesCreate: z.ZodType = z.object({
  "annotation": z.string().nullish(),
  "hostName": z.string().nullish(),
  "serialNumber": z.string().nullish(),
  "controlPlaneAcls": z.array(z.string()).nullish(),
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

const NetworkBootstrapDevicePatchPropertiesUpdate: z.ZodType = z.object({
  "annotation": z.string().nullish(),
  "hostName": z.string().nullish(),
  "serialNumber": z.string().nullish(),
  "controlPlaneAcls": z.array(z.string()).nullish(),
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

const NetworkBootstrapDeviceProperties = z.looseObject({
  "annotation": z.string().describe("Switch configuration description.")
    .nullish(),
  "hostName": z.string().describe("The host name of the device.").nullish(),
  "serialNumber": z.string().describe(
    "Serial number of the device. Format of serial Number - Make;Model;HardwareRevisionId;SerialNumber.",
  ).nullish(),
  "controlPlaneAcls": z.array(z.string()).describe(
    "Control Plane Access Control List ARM resource IDs.",
  ).nullish(),
  "version": z.string().describe(
    "Current version of the device as defined in SKU.",
  ).nullish(),
  "networkDeviceSku": z.string().describe("Network Bootstrap Device SKU name.")
    .nullish(),
  "networkFabricId": z.string().describe(
    "Associated Network Fabric Resource ID",
  ).nullish(),
  "secondaryManagementIpv4Address": z.string().describe(
    "Secondary Management IPv4 Address.",
  ).nullish(),
  "dhcpV4ServerIpAddress": z.string().describe("Dhcp server IPv4 Address.")
    .nullish(),
  "primaryManagementIpv6Address": z.string().describe(
    "Primary Management IPv6 Address.",
  ).nullish(),
  "secondaryManagementIpv6Address": z.string().describe(
    "Secondary Management IPv6 Address.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "Provisioning state of the resource.",
  ).nullish(),
  "primaryManagementIpv4Address": z.string().describe(
    "Primary Management IPv4 Address.",
  ).nullish(),
  "administrativeState": z.string().describe(
    "Administrative state of the resource.",
  ).nullish(),
  "configurationState": z.string().describe(
    "Configuration state of the resource.",
  ).nullish(),
  "operationalState": z.string().describe(
    "Operational state of networkBootstrapDevice indicating if the device is reachable and services are available.",
  ).nullish(),
  "secretRotationStatus": z.array(SecretRotationStatus).describe(
    "Secret rotation status for the terminal server's secrets.",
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

const NetworkBootstrapDevice = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Name of the Network Bootstrap Device.")
    .nullish(),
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
  "properties": NetworkBootstrapDeviceProperties.describe(
    "The NetworkBootstrapDevice properties",
  ).nullish(),
  "identity": ManagedServiceIdentity.describe(
    "The managed service identities assigned to this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": NetworkBootstrapDevicePropertiesCreate.nullish(),
  "identity": ManagedServiceIdentityCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": NetworkBootstrapDevicePatchPropertiesUpdate.nullish(),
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
    "Name of the network-bootstrap-device (path parameter networkBootstrapDeviceName).",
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
    "controlPlaneAcls": z.array(z.string()).describe(
      "Control Plane Access Control List ARM resource IDs.",
    ).nullish(),
    "networkDeviceSku": z.string().describe(
      "Network Bootstrap Device SKU name. Set at create; cannot change.",
    ).nullish(),
  }).describe("The NetworkBootstrapDevice properties").nullish(),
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

/** Swamp extension model for Microsoft.ManagedNetworkFabric/networkBootstrapDevices. Registered at `@swamp/azure/managednetworkfabric/network-bootstrap-device`. */
export const model = {
  type: "@swamp/azure/managednetworkfabric/network-bootstrap-device",
  version: "2026.12.17.1",
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description:
        "Microsoft.ManagedNetworkFabric/networkBootstrapDevices as last read from Azure",
      schema: NetworkBootstrapDevice,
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
        "A network-bootstrap-device found by list, named from its ARM ID",
      schema: NetworkBootstrapDevice,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the network-bootstrap-device, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets a Network Bootstrap Device resource details.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the network-bootstrap-device is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "Update certain properties of the Network Bootstrap Device resource.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes a Network Bootstrap Device resource.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List network-bootstrap-device resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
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
    "reboot": {
      description: "Reboot the Network Bootstrap Device.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["reboot"], "reboot", args, true),
    },
    "refreshConfiguration": {
      description: "Refreshes the configuration of Network Bootstrap Device.",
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
    "upgrade": {
      description: "Upgrades the version of the Network Bootstrap Device.",
      arguments: z.object({
        "version": z.string().describe("Specify the version.").nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["upgrade"], "upgrade", args, true),
    },
    "updateAdministrativeState": {
      description:
        "Updates the Administrative state of the Network Bootstrap Device.",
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
    "resyncPasswords": {
      description:
        "Updates the Network Bootstrap Device to use the latest passwords. Does not generate new passwords. Allows network bootstrap devices missed during a previous password rotation to be brought back into sync.",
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
  },
};
