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

// Auto-generated extension model for @swamp/azure/devices/provisioning-service
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Devices/provisioningServices.
 *
 * The description of the provisioning service.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Devices/provisioningServices/{provisioningServiceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
      "2026-08-31",
      "2026-06-01-preview",
      "2026-03-01-preview",
      "2025-02-01-preview",
      "2023-03-01-preview",
      "2022-12-12",
      "2022-02-05",
      "2021-10-15",
      "2020-09-01-preview",
      "2020-03-01",
      "2020-01-01",
      "2018-01-22",
      "2017-11-15",
      "2017-08-21-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Devices/provisioningServices/{provisioningServiceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
      "2026-08-31",
      "2026-06-01-preview",
      "2026-03-01-preview",
      "2025-02-01-preview",
      "2023-03-01-preview",
      "2022-12-12",
      "2022-02-05",
      "2021-10-15",
      "2020-09-01-preview",
      "2020-03-01",
      "2020-01-01",
      "2018-01-22",
      "2017-11-15",
      "2017-08-21-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Devices/provisioningServices/{provisioningServiceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
      "2026-08-31",
      "2026-06-01-preview",
      "2026-03-01-preview",
      "2025-02-01-preview",
      "2023-03-01-preview",
      "2022-12-12",
      "2022-02-05",
      "2021-10-15",
      "2020-09-01-preview",
      "2020-03-01",
      "2020-01-01",
      "2018-01-22",
      "2017-11-15",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Devices/provisioningServices/{provisioningServiceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-11-01",
      "2026-08-31",
      "2026-06-01-preview",
      "2026-03-01-preview",
      "2025-02-01-preview",
      "2023-03-01-preview",
      "2022-12-12",
      "2022-02-05",
      "2021-10-15",
      "2020-09-01-preview",
      "2020-03-01",
      "2020-01-01",
      "2018-01-22",
      "2017-11-15",
      "2017-08-21-preview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Devices/provisioningServices",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
      "2026-08-31",
      "2026-06-01-preview",
      "2026-03-01-preview",
      "2025-02-01-preview",
      "2023-03-01-preview",
      "2022-12-12",
      "2022-02-05",
      "2021-10-15",
      "2020-09-01-preview",
      "2020-03-01",
      "2020-01-01",
      "2018-01-22",
      "2017-11-15",
      "2017-08-21-preview",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Devices/provisioningServices",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
      "2026-08-31",
      "2026-06-01-preview",
      "2026-03-01-preview",
      "2025-02-01-preview",
      "2023-03-01-preview",
      "2022-12-12",
      "2022-02-05",
      "2021-10-15",
      "2020-09-01-preview",
      "2020-03-01",
      "2020-01-01",
      "2018-01-22",
      "2017-11-15",
      "2017-08-21-preview",
    ],
  },
  "listValidSkus": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Devices/provisioningServices/{provisioningServiceName}/skus",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
      "2026-08-31",
      "2026-06-01-preview",
      "2026-03-01-preview",
      "2025-02-01-preview",
      "2023-03-01-preview",
      "2022-12-12",
      "2022-02-05",
      "2021-10-15",
      "2020-09-01-preview",
      "2020-03-01",
      "2020-01-01",
      "2018-01-22",
      "2017-11-15",
      "2017-08-21-preview",
    ],
  },
  "listKeys": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Devices/provisioningServices/{provisioningServiceName}/listkeys",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
      "2026-08-31",
      "2026-06-01-preview",
      "2026-03-01-preview",
      "2025-02-01-preview",
      "2023-03-01-preview",
      "2022-12-12",
      "2022-02-05",
      "2021-10-15",
      "2020-09-01-preview",
      "2020-03-01",
      "2020-01-01",
      "2018-01-22",
      "2017-11-15",
      "2017-08-21-preview",
    ],
  },
  "listKeysForKeyName": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Devices/provisioningServices/{provisioningServiceName}/keys/{keyName}/listkeys",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
      "2026-08-31",
      "2026-06-01-preview",
      "2026-03-01-preview",
      "2025-02-01-preview",
      "2023-03-01-preview",
      "2022-12-12",
      "2022-02-05",
      "2021-10-15",
      "2020-09-01-preview",
      "2020-03-01",
      "2020-01-01",
      "2018-01-22",
      "2017-11-15",
      "2017-08-21-preview",
    ],
    "pathArgs": {
      "keyName": "keyName",
    },
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Devices",
    "resourceType": "provisioningServices",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Devices/provisioningServices/{provisioningServiceName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "provisioningServiceName": "name",
    },
    "knownApiVersions": [
      "2026-11-01",
      "2026-08-31",
      "2026-06-01-preview",
      "2026-03-01-preview",
      "2025-02-01-preview",
      "2023-03-01-preview",
      "2022-12-12",
      "2022-02-05",
      "2021-10-15",
      "2020-09-01-preview",
      "2020-03-01",
      "2020-01-01",
      "2018-01-22",
      "2017-11-15",
      "2017-08-21-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2026-08-31",
        null,
      ],
      [
        "tags",
        "2017-11-15",
        null,
      ],
      [
        "location",
        "2017-11-15",
        null,
      ],
      [
        "etag",
        "2017-11-15",
        null,
      ],
      [
        "resourcegroup",
        "2022-12-12",
        null,
      ],
      [
        "subscriptionid",
        "2022-12-12",
        null,
      ],
      [
        "properties",
        "2017-11-15",
        null,
      ],
      [
        "properties.state",
        "2017-11-15",
        null,
      ],
      [
        "properties.publicNetworkAccess",
        "2020-03-01",
        null,
      ],
      [
        "properties.ipFilterRules",
        "2020-01-01",
        null,
      ],
      [
        "properties.ipFilterRules[].filterName",
        "2020-01-01",
        null,
      ],
      [
        "properties.ipFilterRules[].action",
        "2020-01-01",
        null,
      ],
      [
        "properties.ipFilterRules[].ipMask",
        "2020-01-01",
        null,
      ],
      [
        "properties.ipFilterRules[].target",
        "2020-01-01",
        null,
      ],
      [
        "properties.privateEndpointConnections",
        "2020-03-01",
        null,
      ],
      [
        "properties.privateEndpointConnections[].name",
        "2026-08-31",
        null,
      ],
      [
        "properties.privateEndpointConnections[].properties",
        "2020-03-01",
        null,
      ],
      [
        "properties.privateEndpointConnections[].properties.privateEndpoint",
        "2020-03-01",
        null,
      ],
      [
        "properties.privateEndpointConnections[].properties.privateLinkServiceConnectionState",
        "2020-03-01",
        null,
      ],
      [
        "properties.privateEndpointConnections[].properties.privateLinkServiceConnectionState.status",
        "2020-03-01",
        null,
      ],
      [
        "properties.privateEndpointConnections[].properties.privateLinkServiceConnectionState.description",
        "2020-03-01",
        null,
      ],
      [
        "properties.privateEndpointConnections[].properties.privateLinkServiceConnectionState.actionsRequired",
        "2020-03-01",
        null,
      ],
      [
        "properties.provisioningState",
        "2017-11-15",
        null,
      ],
      [
        "properties.iotHubs",
        "2017-11-15",
        null,
      ],
      [
        "properties.iotHubs[].applyAllocationPolicy",
        "2017-11-15",
        null,
      ],
      [
        "properties.iotHubs[].allocationWeight",
        "2017-11-15",
        null,
      ],
      [
        "properties.iotHubs[].hostName",
        "2026-08-31",
        null,
      ],
      [
        "properties.iotHubs[].authenticationType",
        "2026-08-31",
        null,
      ],
      [
        "properties.iotHubs[].selectedUserAssignedIdentityResourceId",
        "2026-08-31",
        null,
      ],
      [
        "properties.iotHubs[].connectionString",
        "2017-11-15",
        null,
      ],
      [
        "properties.iotHubs[].location",
        "2017-11-15",
        null,
      ],
      [
        "properties.deviceRegistryNamespace",
        "2026-08-31",
        "2026-08-31",
      ],
      [
        "properties.deviceRegistryNamespace.resourceId",
        "2026-08-31",
        null,
      ],
      [
        "properties.deviceRegistryNamespace.authenticationType",
        "2026-08-31",
        null,
      ],
      [
        "properties.deviceRegistryNamespace.selectedUserAssignedIdentityResourceId",
        "2026-08-31",
        null,
      ],
      [
        "properties.deviceRegistryNamespace.namespaceUuid",
        "2026-08-31",
        null,
      ],
      [
        "properties.deviceRegistryNamespace.dataAddress",
        "2026-08-31",
        null,
      ],
      [
        "properties.deviceRegistryNamespace.location",
        "2026-08-31",
        null,
      ],
      [
        "properties.deviceRegistryNamespace.linkingState",
        "2026-08-31",
        null,
      ],
      [
        "properties.allocationPolicy",
        "2017-11-15",
        null,
      ],
      [
        "properties.authorizationPolicies",
        "2017-11-15",
        null,
      ],
      [
        "properties.authorizationPolicies[].keyName",
        "2017-11-15",
        null,
      ],
      [
        "properties.authorizationPolicies[].primaryKey",
        "2017-11-15",
        null,
      ],
      [
        "properties.authorizationPolicies[].secondaryKey",
        "2017-11-15",
        null,
      ],
      [
        "properties.authorizationPolicies[].rights",
        "2017-11-15",
        null,
      ],
      [
        "properties.enableDataResidency",
        "2021-10-15",
        null,
      ],
      [
        "properties.portalOperationsHostName",
        "2022-12-12",
        null,
      ],
      [
        "properties.disableLocalAuth",
        "2026-08-31",
        null,
      ],
      [
        "sku",
        "2017-11-15",
        null,
      ],
      [
        "sku.name",
        "2017-11-15",
        null,
      ],
      [
        "sku.capacity",
        "2017-11-15",
        null,
      ],
      [
        "identity",
        "2026-08-31",
        null,
      ],
      [
        "identity.type",
        "2026-08-31",
        null,
      ],
      [
        "identity.userAssignedIdentities",
        "2026-08-31",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const IpFilterRuleInput = z.object({
  "filterName": z.string().describe("The name of the IP filter rule."),
  "action": z.enum(["Accept", "Reject"]).describe(
    "The desired action for requests captured by this rule.",
  ),
  "ipMask": z.string().describe(
    "A string that contains the IP address range in CIDR notation for the rule.",
  ),
  "target": z.enum(["all", "serviceApi", "deviceApi"]).describe(
    "Target for requests captured by this rule.",
  ).nullish(),
});

const PrivateEndpointInput = z.object({});

const PrivateLinkServiceConnectionStateInput = z.object({
  "status": z.string().describe(
    "The status of a private endpoint connection Known values: Pending, Approved, Rejected, Disconnected.",
  ),
  "description": z.string().describe(
    "The description for the current state of a private endpoint connection",
  ),
  "actionsRequired": z.string().describe(
    "Actions required for a private endpoint connection",
  ).nullish(),
});

const PrivateEndpointConnectionPropertiesInput = z.object({
  "privateEndpoint": PrivateEndpointInput.describe(
    "The private endpoint property of a private endpoint connection",
  ).nullish(),
  "privateLinkServiceConnectionState": PrivateLinkServiceConnectionStateInput
    .describe("The current state of a private endpoint connection"),
});

const PrivateEndpointConnectionInput = z.object({
  "name": z.string().describe("The name of the private endpoint connection")
    .nullish(),
  "properties": PrivateEndpointConnectionPropertiesInput.describe(
    "The properties of a private endpoint connection",
  ),
});

const IotHubDefinitionDescriptionInput = z.object({
  "applyAllocationPolicy": z.boolean().describe(
    "flag for applying allocationPolicy or not for a given iot hub.",
  ).nullish(),
  "allocationWeight": z.number().int().describe(
    "weight to apply for a given iot h.",
  ).nullish(),
  "hostName": z.string().describe(
    "Host name of the IoT hub. This is required when connectionString is not provided.",
  ).nullish(),
  "authenticationType": z.string().describe(
    "IotHub MI authentication type: KeyBased, UserAssigned, SystemAssigned. Known values: KeyBased, UserAssigned, SystemAssigned.",
  ).nullish(),
  "selectedUserAssignedIdentityResourceId": z.string().describe(
    "The selected user-assigned identity resource Id associated with IoT hub. This is required when authenticationType is UserAssigned.",
  ).nullish(),
  "connectionString": z.string().meta({ sensitive: true }).describe(
    "Connection string of the IoT hub. This is required when authenticationType is KeyBased.",
  ).nullish(),
  "location": z.string().describe("ARM region of the IoT hub."),
});

const DeviceRegistryNamespaceDescriptionInput = z.object({
  "resourceId": z.string().describe(
    "The ARM resource ID of the Device Registry namespace.",
  ),
  "authenticationType": z.string().describe(
    "Device Registry Namespace MI authentication type: UserAssigned, SystemAssigned. Known values: UserAssigned, SystemAssigned.",
  ),
  "selectedUserAssignedIdentityResourceId": z.string().describe(
    "The selected user-assigned identity resource Id associated with Device Registry namespace. This is required when authenticationType is UserAssigned.",
  ).nullish(),
  "namespaceUuid": z.string().describe(
    "Unique identifier of the linked Device Registry namespace.",
  ).nullish(),
  "dataAddress": z.string().describe(
    "The data plane address of the linked Azure Device Registry namespace.",
  ).nullish(),
  "location": z.string().describe(
    "Azure location of the linked Device Registry namespace.",
  ).nullish(),
  "linkingState": z.string().describe(
    "The linking state of this namespace. Known values: NotLinked, InProgress, Succeeded, Orphaned.",
  ).nullish(),
});

const SharedAccessSignatureAuthorizationRuleAccessRightsDescriptionInput = z
  .object({
    "keyName": z.string().describe("Name of the key."),
    "primaryKey": z.string().meta({ sensitive: true }).describe(
      "Primary SAS key value.",
    ).nullish(),
    "secondaryKey": z.string().meta({ sensitive: true }).describe(
      "Secondary SAS key value.",
    ).nullish(),
    "rights": z.string().describe(
      "Rights that this key has. Known values: ServiceConfig, EnrollmentRead, EnrollmentWrite, DeviceConnect, RegistrationStatusRead, RegistrationStatusWrite.",
    ),
  });

const IotDpsPropertiesDescriptionInput = z.object({
  "state": z.string().describe(
    "Current state of the provisioning service. Known values: Activating, Active, Deleting, Deleted, ActivationFailed, DeletionFailed, Transitioning, Suspending, Suspended, Resuming, FailingOver, FailoverFailed.",
  ).nullish(),
  "publicNetworkAccess": z.string().describe(
    "Whether requests from Public Network are allowed Known values: Enabled, Disabled.",
  ).nullish(),
  "ipFilterRules": z.array(IpFilterRuleInput).describe("The IP filter rules.")
    .nullish(),
  "privateEndpointConnections": z.array(PrivateEndpointConnectionInput)
    .describe("Private endpoint connections created on this IotHub").nullish(),
  "provisioningState": z.string().describe(
    "The ARM provisioning state of the provisioning service.",
  ).nullish(),
  "iotHubs": z.array(IotHubDefinitionDescriptionInput).describe(
    "List of IoT hubs associated with this provisioning service.",
  ).nullish(),
  "deviceRegistryNamespace": DeviceRegistryNamespaceDescriptionInput.describe(
    "The Device Registry namespace that is linked to the provisioning service.",
  ).nullish(),
  "allocationPolicy": z.string().describe(
    "Allocation policy to be used by this provisioning service. Known values: Hashed, GeoLatency, Static.",
  ).nullish(),
  "authorizationPolicies": z.array(
    SharedAccessSignatureAuthorizationRuleAccessRightsDescriptionInput,
  ).describe("List of authorization keys for a provisioning service.")
    .nullish(),
  "enableDataResidency": z.boolean().describe(
    "Optional.\nIndicates if the DPS instance has Data Residency enabled, removing the cross geo-pair disaster recovery.",
  ).nullish(),
  "portalOperationsHostName": z.string().describe(
    "Portal endpoint to enable CORS for this provisioning service.",
  ).nullish(),
  "disableLocalAuth": z.boolean().describe(
    "Disables all authentication methods other than Azure RBAC.",
  ).nullish(),
});

const IotDpsSkuInfoInput = z.object({
  "name": z.string().describe("Sku name. Known values: S1.").nullish(),
  "capacity": z.number().int().describe("The number of units to provision")
    .nullish(),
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

const IpFilterRuleCreate: z.ZodType = z.object({
  "filterName": z.string().nullish(),
  "action": z.string().nullish(),
  "ipMask": z.string().nullish(),
  "target": z.string().nullish(),
});

const PrivateEndpointCreate: z.ZodType = z.object({});

const PrivateLinkServiceConnectionStateCreate: z.ZodType = z.object({
  "status": z.string().nullish(),
  "description": z.string().nullish(),
  "actionsRequired": z.string().nullish(),
});

const PrivateEndpointConnectionPropertiesCreate: z.ZodType = z.object({
  "privateEndpoint": PrivateEndpointCreate.nullish(),
  "privateLinkServiceConnectionState": PrivateLinkServiceConnectionStateCreate
    .nullish(),
});

const PrivateEndpointConnectionCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "properties": PrivateEndpointConnectionPropertiesCreate.nullish(),
});

const IotHubDefinitionDescriptionCreate: z.ZodType = z.object({
  "applyAllocationPolicy": z.boolean().nullish(),
  "allocationWeight": z.number().int().nullish(),
  "hostName": z.string().nullish(),
  "authenticationType": z.string().nullish(),
  "selectedUserAssignedIdentityResourceId": z.string().nullish(),
  "connectionString": z.string().nullish(),
  "location": z.string().nullish(),
});

const DeviceRegistryNamespaceDescriptionCreate: z.ZodType = z.object({
  "resourceId": z.string().nullish(),
  "authenticationType": z.string().nullish(),
  "selectedUserAssignedIdentityResourceId": z.string().nullish(),
  "namespaceUuid": z.string().nullish(),
  "dataAddress": z.string().nullish(),
  "location": z.string().nullish(),
  "linkingState": z.string().nullish(),
});

const SharedAccessSignatureAuthorizationRuleAccessRightsDescriptionCreate:
  z.ZodType = z.object({
    "keyName": z.string().nullish(),
    "primaryKey": z.string().nullish(),
    "secondaryKey": z.string().nullish(),
    "rights": z.string().nullish(),
  });

const IotDpsPropertiesDescriptionCreate: z.ZodType = z.object({
  "state": z.string().nullish(),
  "publicNetworkAccess": z.string().nullish(),
  "ipFilterRules": z.array(IpFilterRuleCreate).nullish(),
  "privateEndpointConnections": z.array(PrivateEndpointConnectionCreate)
    .nullish(),
  "provisioningState": z.string().nullish(),
  "iotHubs": z.array(IotHubDefinitionDescriptionCreate).nullish(),
  "deviceRegistryNamespace": DeviceRegistryNamespaceDescriptionCreate.nullish(),
  "allocationPolicy": z.string().nullish(),
  "authorizationPolicies": z.array(
    SharedAccessSignatureAuthorizationRuleAccessRightsDescriptionCreate,
  ).nullish(),
  "enableDataResidency": z.boolean().nullish(),
  "portalOperationsHostName": z.string().nullish(),
  "disableLocalAuth": z.boolean().nullish(),
});

const IotDpsSkuInfoCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "capacity": z.number().int().nullish(),
});

const UserAssignedIdentityCreate: z.ZodType = z.object({});

const ManagedServiceIdentityCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityCreate.nullable().nullable(),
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

const IpFilterRule = z.looseObject({
  "filterName": z.string().describe("The name of the IP filter rule.")
    .nullish(),
  "action": z.string().describe(
    "The desired action for requests captured by this rule.",
  ).nullish(),
  "ipMask": z.string().describe(
    "A string that contains the IP address range in CIDR notation for the rule.",
  ).nullish(),
  "target": z.string().describe("Target for requests captured by this rule.")
    .nullish(),
});

const PrivateEndpoint = z.looseObject({
  "id": z.string().describe("The resource identifier.").nullish(),
});

const PrivateLinkServiceConnectionState = z.looseObject({
  "status": z.string().describe("The status of a private endpoint connection")
    .nullish(),
  "description": z.string().describe(
    "The description for the current state of a private endpoint connection",
  ).nullish(),
  "actionsRequired": z.string().describe(
    "Actions required for a private endpoint connection",
  ).nullish(),
});

const PrivateEndpointConnectionProperties = z.looseObject({
  "privateEndpoint": PrivateEndpoint.describe(
    "The private endpoint property of a private endpoint connection",
  ).nullish(),
  "privateLinkServiceConnectionState": PrivateLinkServiceConnectionState
    .describe("The current state of a private endpoint connection").nullish(),
});

const PrivateEndpointConnection = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the private endpoint connection")
    .nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": PrivateEndpointConnectionProperties.describe(
    "The properties of a private endpoint connection",
  ).nullish(),
});

const IotHubDefinitionDescription = z.looseObject({
  "applyAllocationPolicy": z.boolean().describe(
    "flag for applying allocationPolicy or not for a given iot hub.",
  ).nullish(),
  "allocationWeight": z.number().int().describe(
    "weight to apply for a given iot h.",
  ).nullish(),
  "name": z.string().describe("Host name of the IoT hub.").nullish(),
  "hostName": z.string().describe(
    "Host name of the IoT hub. This is required when connectionString is not provided.",
  ).nullish(),
  "authenticationType": z.string().describe(
    "IotHub MI authentication type: KeyBased, UserAssigned, SystemAssigned.",
  ).nullish(),
  "selectedUserAssignedIdentityResourceId": z.string().describe(
    "The selected user-assigned identity resource Id associated with IoT hub. This is required when authenticationType is UserAssigned.",
  ).nullish(),
  "connectionString": z.string().meta({ sensitive: true }).describe(
    "Connection string of the IoT hub. This is required when authenticationType is KeyBased.",
  ).nullish(),
  "location": z.string().describe("ARM region of the IoT hub.").nullish(),
});

const DeviceRegistryNamespaceDescription = z.looseObject({
  "resourceId": z.string().describe(
    "The ARM resource ID of the Device Registry namespace.",
  ).nullish(),
  "authenticationType": z.string().describe(
    "Device Registry Namespace MI authentication type: UserAssigned, SystemAssigned.",
  ).nullish(),
  "selectedUserAssignedIdentityResourceId": z.string().describe(
    "The selected user-assigned identity resource Id associated with Device Registry namespace. This is required when authenticationType is UserAssigned.",
  ).nullish(),
  "namespaceUuid": z.string().describe(
    "Unique identifier of the linked Device Registry namespace.",
  ).nullish(),
  "dataAddress": z.string().describe(
    "The data plane address of the linked Azure Device Registry namespace.",
  ).nullish(),
  "location": z.string().describe(
    "Azure location of the linked Device Registry namespace.",
  ).nullish(),
  "linkingState": z.string().describe("The linking state of this namespace.")
    .nullish(),
});

const SharedAccessSignatureAuthorizationRuleAccessRightsDescription = z
  .looseObject({
    "keyName": z.string().describe("Name of the key.").nullish(),
    "primaryKey": z.string().meta({ sensitive: true }).describe(
      "Primary SAS key value.",
    ).nullish(),
    "secondaryKey": z.string().meta({ sensitive: true }).describe(
      "Secondary SAS key value.",
    ).nullish(),
    "rights": z.string().describe("Rights that this key has.").nullish(),
  });

const IotDpsPropertiesDescription = z.looseObject({
  "state": z.string().describe("Current state of the provisioning service.")
    .nullish(),
  "publicNetworkAccess": z.string().describe(
    "Whether requests from Public Network are allowed",
  ).nullish(),
  "ipFilterRules": z.array(IpFilterRule).describe("The IP filter rules.")
    .nullish(),
  "privateEndpointConnections": z.array(PrivateEndpointConnection).describe(
    "Private endpoint connections created on this IotHub",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The ARM provisioning state of the provisioning service.",
  ).nullish(),
  "iotHubs": z.array(IotHubDefinitionDescription).describe(
    "List of IoT hubs associated with this provisioning service.",
  ).nullish(),
  "deviceRegistryNamespace": DeviceRegistryNamespaceDescription.describe(
    "The Device Registry namespace that is linked to the provisioning service.",
  ).nullish(),
  "deviceRegistryNamespaces": z.array(DeviceRegistryNamespaceDescription)
    .describe(
      "The Device Registry namespaces linked to the provisioning service.",
    ).nullish(),
  "allocationPolicy": z.string().describe(
    "Allocation policy to be used by this provisioning service.",
  ).nullish(),
  "serviceOperationsHostName": z.string().describe(
    "Service endpoint for provisioning service.",
  ).nullish(),
  "deviceProvisioningHostName": z.string().describe(
    "Device endpoint for this provisioning service.",
  ).nullish(),
  "idScope": z.string().describe(
    "Unique identifier of this provisioning service.",
  ).nullish(),
  "authorizationPolicies": z.array(
    SharedAccessSignatureAuthorizationRuleAccessRightsDescription,
  ).describe("List of authorization keys for a provisioning service.")
    .nullish(),
  "enableDataResidency": z.boolean().describe(
    "Optional.\nIndicates if the DPS instance has Data Residency enabled, removing the cross geo-pair disaster recovery.",
  ).nullish(),
  "portalOperationsHostName": z.string().describe(
    "Portal endpoint to enable CORS for this provisioning service.",
  ).nullish(),
  "disableLocalAuth": z.boolean().describe(
    "Disables all authentication methods other than Azure RBAC.",
  ).nullish(),
});

const IotDpsSkuInfo = z.looseObject({
  "name": z.string().describe("Sku name.").nullish(),
  "tier": z.string().describe("Pricing tier name of the provisioning service.")
    .nullish(),
  "capacity": z.number().int().describe("The number of units to provision")
    .nullish(),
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

const ProvisioningServiceDescription = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Name of the provisioning service to retrieve.")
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
  "etag": z.string().describe(
    "The Etag field is *not* required. If it is provided in the response body, it must also be provided as a header per the normal ETag convention.",
  ).nullish(),
  "resourcegroup": z.string().describe("The resource group of the resource.")
    .nullish(),
  "subscriptionid": z.string().describe("The subscription id of the resource.")
    .nullish(),
  "properties": IotDpsPropertiesDescription.describe(
    "Service specific properties for a provisioning service",
  ).nullish(),
  "sku": IotDpsSkuInfo.describe("Sku info for a provisioning Service.")
    .nullish(),
  "identity": ManagedServiceIdentity.describe(
    "The managed service identities assigned to this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "etag": z.string().nullish(),
  "resourcegroup": z.string().nullish(),
  "subscriptionid": z.string().nullish(),
  "properties": IotDpsPropertiesDescriptionCreate.nullish(),
  "sku": IotDpsSkuInfoCreate.nullish(),
  "identity": ManagedServiceIdentityCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
});

const REQUIRED: string[] = ["location", "properties", "sku"];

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
    "Name of the provisioning-service (path parameter provisioningServiceName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "etag": z.string().describe(
    "The Etag field is *not* required. If it is provided in the response body, it must also be provided as a header per the normal ETag convention.",
  ).nullish(),
  "resourcegroup": z.string().describe("The resource group of the resource.")
    .nullish(),
  "subscriptionid": z.string().describe("The subscription id of the resource.")
    .nullish(),
  "properties": IotDpsPropertiesDescriptionInput.describe(
    "Service specific properties for a provisioning service",
  ).nullish(),
  "sku": IotDpsSkuInfoInput.describe("Sku info for a provisioning Service.")
    .nullish(),
  "identity": ManagedServiceIdentityInput.describe(
    "The managed service identities assigned to this resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Devices/provisioningServices. Registered at `@swamp/azure/devices/provisioning-service`. */
export const model = {
  type: "@swamp/azure/devices/provisioning-service",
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
        "Microsoft.Devices/provisioningServices as last read from Azure",
      schema: ProvisioningServiceDescription,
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
        "A provisioning-service found by list, named from its ARM ID",
      schema: ProvisioningServiceDescription,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
    secretResult: {
      description:
        "Response body of an action that can return secrets; stored in a vault",
      schema: z.looseObject({}),
      sensitiveOutput: true,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the provisioning-service, or converge it to the definition (PUT is idempotent).",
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
      description:
        "Get the metadata of the provisioning service without SAS keys.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the provisioning-service is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "Update an existing provisioning service's tags. to update other fields use the CreateOrUpdate method",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes the Provisioning Service.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List provisioning-service resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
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
    "listValidSkus": {
      description:
        "Gets the list of valid SKUs and tiers for a provisioning service.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listValidSkus"],
          "listValidSkus",
          args,
          false,
        ),
    },
    "listKeys": {
      description:
        "List the primary and secondary keys for a provisioning service.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listKeys"],
          "listKeys",
          args,
          false,
          "secretResult",
        ),
    },
    "listKeysForKeyName": {
      description: "List primary and secondary keys for a specific key name",
      arguments: z.object({
        "keyName": z.string().describe("Path parameter keyName."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listKeysForKeyName"],
          "listKeysForKeyName",
          args,
          false,
          "secretResult",
        ),
    },
  },
};
