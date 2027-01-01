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

// Auto-generated extension model for @swamp/azure/devices/provisioning-service-operationresult
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Devices/provisioningServices/operationresults.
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
  type ModelContext,
  type OpDescriptor,
  readState,
  type ResourceDescriptor,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Devices/provisioningServices/{provisioningServiceName}/operationresults/{operationId}",
    "lro": false,
    "query": [
      {
        "arg": "asyncinfo",
        "wire": "asyncinfo",
      },
    ],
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
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Devices",
    "resourceType": "provisioningServices/operationresults",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Devices/provisioningServices/{provisioningServiceName}/operationresults/{operationId}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "provisioningServiceName": "provisioningServiceName",
      "operationId": "name",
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
  "provisioningServiceName": z.string().describe(
    "Path parameter provisioningServiceName.",
  ).optional(),
  "name": z.string().describe(
    "Name of the provisioning-service-operationresult (path parameter operationId).",
  ).optional(),
});

/** Swamp extension model for Microsoft.Devices/provisioningServices/operationresults. Registered at `@swamp/azure/devices/provisioning-service-operationresult`. */
export const model = {
  type: "@swamp/azure/devices/provisioning-service-operationresult",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, provisioningServiceName, name",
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
        "Microsoft.Devices/provisioningServices/operationresults as last read from Azure",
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
  },
  methods: {
    get: {
      description:
        "Gets the status of a long running operation, such as create, update or delete a provisioning service.",
      arguments: z.object({
        "asyncinfo": z.string().describe(
          "Async header used to poll on the status of the operation, obtained while creating the long running operation.",
        ),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the provisioning-service-operationresult is gone.",
      arguments: z.object({
        "asyncinfo": z.string().describe(
          "Async header used to poll on the status of the operation, obtained while creating the long running operation.",
        ),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
  },
};
