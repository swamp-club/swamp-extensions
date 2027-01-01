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

// Auto-generated extension model for @swamp/azure/iotcentral/iot-app
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.IoTCentral/iotApps.
 *
 * Get the metadata of an IoT Central application.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.IoTCentral/iotApps/{resourceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-11-01-preview",
      "2021-06-01",
      "2018-09-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.IoTCentral/iotApps/{resourceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-11-01-preview",
      "2021-06-01",
      "2018-09-01",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.IoTCentral/iotApps/{resourceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2021-11-01-preview",
      "2021-06-01",
      "2018-09-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.IoTCentral/iotApps/{resourceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2021-11-01-preview",
      "2021-06-01",
      "2018-09-01",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.IoTCentral/iotApps",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-11-01-preview",
      "2021-06-01",
      "2018-09-01",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.IoTCentral/iotApps",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-11-01-preview",
      "2021-06-01",
      "2018-09-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.IoTCentral",
    "resourceType": "iotApps",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.IoTCentral/iotApps/{resourceName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "resourceName": "name",
    },
    "knownApiVersions": [
      "2021-11-01-preview",
      "2021-06-01",
      "2018-09-01",
    ],
    "fieldVersions": [
      [
        "properties.publicNetworkAccess",
        "2021-11-01-preview",
        null,
      ],
      [
        "properties.networkRuleSets",
        "2021-11-01-preview",
        null,
      ],
      [
        "properties.networkRuleSets.applyToDevices",
        "2021-11-01-preview",
        null,
      ],
      [
        "properties.networkRuleSets.applyToIoTCentral",
        "2021-11-01-preview",
        null,
      ],
      [
        "properties.networkRuleSets.defaultAction",
        "2021-11-01-preview",
        null,
      ],
      [
        "properties.networkRuleSets.ipRules",
        "2021-11-01-preview",
        null,
      ],
      [
        "properties.networkRuleSets.ipRules[].filterName",
        "2021-11-01-preview",
        null,
      ],
      [
        "properties.networkRuleSets.ipRules[].ipMask",
        "2021-11-01-preview",
        null,
      ],
      [
        "identity",
        "2021-06-01",
        null,
      ],
      [
        "identity.type",
        "2021-06-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const NetworkRuleSetIpRuleInput = z.object({
  "filterName": z.string().describe("The readable name of the IP rule.")
    .nullish(),
  "ipMask": z.string().describe("The CIDR block defining the IP range.")
    .nullish(),
});

const NetworkRuleSetsInput = z.object({
  "applyToDevices": z.boolean().describe(
    "Whether these rules apply for device connectivity to IoT Hub and Device Provisioning service associated with this application.",
  ).nullish(),
  "applyToIoTCentral": z.boolean().describe(
    "Whether these rules apply for connectivity via IoT Central web portal and APIs.",
  ).nullish(),
  "defaultAction": z.string().describe(
    "The default network action to apply. Known values: Allow, Deny.",
  ).nullish(),
  "ipRules": z.array(NetworkRuleSetIpRuleInput).describe("List of IP rules.")
    .nullish(),
});

const AppPropertiesInput = z.object({
  "displayName": z.string().describe("The display name of the application.")
    .nullish(),
  "subdomain": z.string().describe("The subdomain of the application.")
    .nullish(),
  "template": z.string().describe(
    "The ID of the application template, which is a blueprint that defines the characteristics and behaviors of an application. Optional; if not specified, defaults to a blank blueprint and allows the application to be defined from scratch. Set at create; cannot change.",
  ).nullish(),
  "publicNetworkAccess": z.string().describe(
    "Whether requests from the public network are allowed. Known values: Enabled, Disabled.",
  ).nullish(),
  "networkRuleSets": NetworkRuleSetsInput.describe(
    "Network Rule Set Properties of this IoT Central application.",
  ).nullish(),
});

const AppSkuInfoInput = z.object({
  "name": z.string().describe(
    "The name of the SKU. Known values: ST0, ST1, ST2.",
  ),
});

const SystemAssignedServiceIdentityInput = z.object({
  "type": z.string().describe(
    "Type of managed service identity (either system assigned, or none). Known values: None, SystemAssigned.",
  ),
});

const NetworkRuleSetIpRuleCreate: z.ZodType = z.object({
  "filterName": z.string().nullish(),
  "ipMask": z.string().nullish(),
});

const NetworkRuleSetsCreate: z.ZodType = z.object({
  "applyToDevices": z.boolean().nullish(),
  "applyToIoTCentral": z.boolean().nullish(),
  "defaultAction": z.string().nullish(),
  "ipRules": z.array(NetworkRuleSetIpRuleCreate).nullish(),
});

const AppPropertiesCreate: z.ZodType = z.object({
  "displayName": z.string().nullish(),
  "subdomain": z.string().nullish(),
  "template": z.string().nullish(),
  "publicNetworkAccess": z.string().nullish(),
  "networkRuleSets": NetworkRuleSetsCreate.nullish(),
});

const AppSkuInfoCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
});

const SystemAssignedServiceIdentityCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
});

const AppSkuInfoUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
});

const NetworkRuleSetIpRuleUpdate: z.ZodType = z.object({
  "filterName": z.string().nullish(),
  "ipMask": z.string().nullish(),
});

const NetworkRuleSetsUpdate: z.ZodType = z.object({
  "applyToDevices": z.boolean().nullish(),
  "applyToIoTCentral": z.boolean().nullish(),
  "defaultAction": z.string().nullish(),
  "ipRules": z.array(NetworkRuleSetIpRuleUpdate).nullish(),
});

const AppPropertiesUpdate: z.ZodType = z.object({
  "displayName": z.string().nullish(),
  "subdomain": z.string().nullish(),
  "publicNetworkAccess": z.string().nullish(),
  "networkRuleSets": NetworkRuleSetsUpdate.nullish(),
});

const SystemAssignedServiceIdentityUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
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

const NetworkRuleSetIpRule = z.looseObject({
  "action": z.string().describe("The network action for the IP mask.")
    .nullish(),
  "filterName": z.string().describe("The readable name of the IP rule.")
    .nullish(),
  "ipMask": z.string().describe("The CIDR block defining the IP range.")
    .nullish(),
});

const NetworkRuleSets = z.looseObject({
  "applyToDevices": z.boolean().describe(
    "Whether these rules apply for device connectivity to IoT Hub and Device Provisioning service associated with this application.",
  ).nullish(),
  "applyToIoTCentral": z.boolean().describe(
    "Whether these rules apply for connectivity via IoT Central web portal and APIs.",
  ).nullish(),
  "defaultAction": z.string().describe("The default network action to apply.")
    .nullish(),
  "ipRules": z.array(NetworkRuleSetIpRule).describe("List of IP rules.")
    .nullish(),
});

const SystemData2 = z.looseObject({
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

const PrivateEndpoint = z.looseObject({
  "id": z.string().describe("The ARM identifier for private endpoint.")
    .nullish(),
});

const PrivateLinkServiceConnectionState = z.looseObject({
  "status": z.string().describe(
    "Indicates whether the connection has been Approved/Rejected/Removed by the owner of the service.",
  ).nullish(),
  "description": z.string().describe(
    "The reason for approval/rejection of the connection.",
  ).nullish(),
  "actionsRequired": z.string().describe(
    "A message indicating if changes on the service provider require any updates on the consumer.",
  ).nullish(),
});

const PrivateEndpointConnectionProperties = z.looseObject({
  "groupIds": z.array(z.string()).describe(
    "The group ids for the private endpoint resource.",
  ).nullish(),
  "privateEndpoint": PrivateEndpoint.describe("The private endpoint resource.")
    .nullish(),
  "privateLinkServiceConnectionState": PrivateLinkServiceConnectionState
    .describe(
      "A collection of information about the state of the connection between service consumer and provider.",
    ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the private endpoint connection resource.",
  ).nullish(),
});

const PrivateEndpointConnection = z.looseObject({
  "id": z.string().describe(
    'Fully qualified resource ID for the resource. E.g. "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}"',
  ).nullish(),
  "name": z.string().describe("The name of the resource").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData2.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": PrivateEndpointConnectionProperties.describe(
    "Resource properties.",
  ).nullish(),
});

const AppProperties = z.looseObject({
  "provisioningState": z.string().describe(
    "The provisioning state of the application.",
  ).nullish(),
  "applicationId": z.string().describe("The ID of the application.").nullish(),
  "displayName": z.string().describe("The display name of the application.")
    .nullish(),
  "subdomain": z.string().describe("The subdomain of the application.")
    .nullish(),
  "template": z.string().describe(
    "The ID of the application template, which is a blueprint that defines the characteristics and behaviors of an application. Optional; if not specified, defaults to a blank blueprint and allows the application to be defined from scratch.",
  ).nullish(),
  "state": z.string().describe("The current state of the application.")
    .nullish(),
  "publicNetworkAccess": z.string().describe(
    "Whether requests from the public network are allowed.",
  ).nullish(),
  "networkRuleSets": NetworkRuleSets.describe(
    "Network Rule Set Properties of this IoT Central application.",
  ).nullish(),
  "privateEndpointConnections": z.array(PrivateEndpointConnection).describe(
    "Private endpoint connections created on this IoT Central application.",
  ).nullish(),
});

const AppSkuInfo = z.looseObject({
  "name": z.string().describe("The name of the SKU.").nullish(),
});

const SystemAssignedServiceIdentity = z.looseObject({
  "principalId": z.string().describe(
    "The service principal ID of the system assigned identity. This property will only be provided for a system assigned identity.",
  ).nullish(),
  "tenantId": z.string().describe(
    "The tenant ID of the system assigned identity. This property will only be provided for a system assigned identity.",
  ).nullish(),
  "type": z.string().describe(
    "Type of managed service identity (either system assigned, or none).",
  ).nullish(),
});

const App = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the resource").nullish(),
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
  "properties": AppProperties.describe(
    "The common properties of an IoT Central application.",
  ).nullish(),
  "sku": AppSkuInfo.describe("A valid instance SKU.").nullish(),
  "identity": SystemAssignedServiceIdentity.describe(
    "The managed identities for the IoT Central application.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": AppPropertiesCreate.nullish(),
  "sku": AppSkuInfoCreate.nullish(),
  "identity": SystemAssignedServiceIdentityCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "sku": AppSkuInfoUpdate.nullish(),
  "properties": AppPropertiesUpdate.nullish(),
  "identity": SystemAssignedServiceIdentityUpdate.nullish(),
});

const REQUIRED: string[] = ["location", "sku"];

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
    "Name of the iot-app (path parameter resourceName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": AppPropertiesInput.describe(
    "The common properties of an IoT Central application.",
  ).nullish(),
  "sku": AppSkuInfoInput.describe("A valid instance SKU.").nullish(),
  "identity": SystemAssignedServiceIdentityInput.describe(
    "The managed identities for the IoT Central application.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.IoTCentral/iotApps. Registered at `@swamp/azure/iotcentral/iot-app`. */
export const model = {
  type: "@swamp/azure/iotcentral/iot-app",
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
      description: "Microsoft.IoTCentral/iotApps as last read from Azure",
      schema: App,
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
      description: "A iot-app found by list, named from its ARM ID",
      schema: App,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the iot-app, or converge it to the definition (PUT is idempotent).",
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
      description: "Get the metadata of an IoT Central application.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the iot-app is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update the metadata of an IoT Central application.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete an IoT Central application.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List iot-app resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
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
