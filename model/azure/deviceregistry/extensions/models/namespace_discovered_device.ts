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

// Auto-generated extension model for @swamp/azure/deviceregistry/namespace-discovered-device
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.DeviceRegistry/namespaces/discoveredDevices.
 *
 * Discovered device definition.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DeviceRegistry/namespaces/{namespaceName}/discoveredDevices/{discoveredDeviceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-02-preview",
      "2026-11-01",
      "2026-04-01",
      "2026-03-01-preview",
      "2025-10-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DeviceRegistry/namespaces/{namespaceName}/discoveredDevices/{discoveredDeviceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-02-preview",
      "2026-11-01",
      "2026-04-01",
      "2026-03-01-preview",
      "2025-10-01",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DeviceRegistry/namespaces/{namespaceName}/discoveredDevices/{discoveredDeviceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-02-preview",
      "2026-11-01",
      "2026-04-01",
      "2026-03-01-preview",
      "2025-10-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DeviceRegistry/namespaces/{namespaceName}/discoveredDevices/{discoveredDeviceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-11-02-preview",
      "2026-11-01",
      "2026-04-01",
      "2026-03-01-preview",
      "2025-10-01",
    ],
  },
  "list:listByNamespace": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DeviceRegistry/namespaces/{namespaceName}/discoveredDevices",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-02-preview",
      "2026-11-01",
      "2026-04-01",
      "2026-03-01-preview",
      "2025-10-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.DeviceRegistry",
    "resourceType": "namespaces/discoveredDevices",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DeviceRegistry/namespaces/{namespaceName}/discoveredDevices/{discoveredDeviceName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "namespaceName": "namespaceName",
      "discoveredDeviceName": "name",
    },
    "knownApiVersions": [
      "2026-11-02-preview",
      "2026-11-01",
      "2026-04-01",
      "2026-03-01-preview",
      "2025-10-01",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const DiscoveredInboundEndpointsInput = z.object({
  "endpointType": z.string().describe("Type of connection endpoint."),
  "address": z.string().describe(
    "The endpoint address & port. This can be either an IP address (e.g., 192.168.1.1) or a fully qualified domain name (FQDN, e.g., server.example.com).",
  ),
  "version": z.string().describe(
    "Protocol version associated with the endpoint e.g. 1 or 2 for endpointType Microsoft.HTTP, and 3.5 or 5.0 for endpointType Microsoft.Mqtt etc.",
  ).nullish(),
  "supportedAuthenticationMethods": z.array(z.string()).describe(
    "List of supported authentication methods supported by device for Inbound connections.",
  ).nullish(),
  "additionalConfiguration": z.string().describe(
    "Stringified JSON that contains configuration to be used by the connector (e.g., OPC UA, ONVIF).",
  ).nullish(),
  "lastUpdatedOn": z.string().describe(
    "The timestamp (in UTC) when the endpoint was discovered.",
  ).nullish(),
});

const DeviceMessagingEndpointInput = z.object({
  "endpointType": z.string().describe(
    "Type of connection used for the messaging endpoint.",
  ).nullish(),
  "address": z.string().describe("The endpoint address to connect to."),
});

const DiscoveredOutboundEndpointsInput = z.object({
  "assigned": z.record(z.string(), DeviceMessagingEndpointInput.nullable())
    .describe("Endpoints the device can connect to."),
});

const DiscoveredMessagingEndpointsInput = z.object({
  "inbound": z.record(z.string(), DiscoveredInboundEndpointsInput.nullable())
    .describe("Set of endpoints to connect to the device.").nullish(),
  "outbound": DiscoveredOutboundEndpointsInput.describe(
    "Set of endpoints a device can connect to.",
  ).nullish(),
});

const NamespaceDiscoveredDevicePropertiesInput = z.object({
  "externalDeviceId": z.string().describe(
    "A device ID that represents the device in a system external to Azure. Unique within scope of an Azure tenant.",
  ).nullish(),
  "endpoints": DiscoveredMessagingEndpointsInput.describe(
    "Endpoints for discovered devices.",
  ).nullish(),
  "manufacturer": z.string().describe(
    "Device manufacturer. Set at create; cannot change.",
  ).nullish(),
  "model": z.string().describe("Device model. Set at create; cannot change.")
    .nullish(),
  "operatingSystem": z.string().describe(
    "Device operating system name. Set at create; cannot change.",
  ).nullish(),
  "operatingSystemVersion": z.string().describe(
    "Device operating system version.",
  ).nullish(),
  "attributes": z.record(z.string(), z.unknown().nullable()).describe(
    "A set of key-value pairs that contain custom attributes.",
  ).nullish(),
  "discoveryId": z.string().describe(
    "Identifier used to detect changes in the discovered device.",
  ),
  "version": z.number().int().describe(
    "An integer that is incremented each time the resource is modified.",
  ),
});

const ExtendedLocationInput = z.object({
  "type": z.string().describe("The extended location type."),
  "name": z.string().describe("The extended location name."),
});

const DiscoveredInboundEndpointsCreate: z.ZodType = z.object({
  "endpointType": z.string().nullish(),
  "address": z.string().nullish(),
  "version": z.string().nullish(),
  "supportedAuthenticationMethods": z.array(z.string()).nullish(),
  "additionalConfiguration": z.string().nullish(),
  "lastUpdatedOn": z.string().nullish(),
});

const DeviceMessagingEndpointCreate: z.ZodType = z.object({
  "endpointType": z.string().nullish(),
  "address": z.string().nullish(),
});

const DiscoveredOutboundEndpointsCreate: z.ZodType = z.object({
  "assigned": z.record(z.string(), DeviceMessagingEndpointCreate.nullable())
    .nullish(),
});

const DiscoveredMessagingEndpointsCreate: z.ZodType = z.object({
  "inbound": z.record(z.string(), DiscoveredInboundEndpointsCreate.nullable())
    .nullish(),
  "outbound": DiscoveredOutboundEndpointsCreate.nullish(),
});

const NamespaceDiscoveredDevicePropertiesCreate: z.ZodType = z.object({
  "externalDeviceId": z.string().nullish(),
  "endpoints": DiscoveredMessagingEndpointsCreate.nullish(),
  "manufacturer": z.string().nullish(),
  "model": z.string().nullish(),
  "operatingSystem": z.string().nullish(),
  "operatingSystemVersion": z.string().nullish(),
  "attributes": z.record(z.string(), z.unknown().nullable()).nullish(),
  "discoveryId": z.string().nullish(),
  "version": z.number().int().nullish(),
});

const ExtendedLocationCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "name": z.string().nullish(),
});

const DiscoveredInboundEndpointsUpdate: z.ZodType = z.object({
  "endpointType": z.string().nullish(),
  "address": z.string().nullish(),
  "version": z.string().nullish(),
  "supportedAuthenticationMethods": z.array(z.string()).nullish(),
  "additionalConfiguration": z.string().nullish(),
  "lastUpdatedOn": z.string().nullish(),
});

const DeviceMessagingEndpointUpdate: z.ZodType = z.object({
  "endpointType": z.string().nullish(),
  "address": z.string().nullish(),
});

const DiscoveredOutboundEndpointsUpdate: z.ZodType = z.object({
  "assigned": z.record(z.string(), DeviceMessagingEndpointUpdate.nullable())
    .nullish(),
});

const DiscoveredMessagingEndpointsUpdate: z.ZodType = z.object({
  "inbound": z.record(z.string(), DiscoveredInboundEndpointsUpdate.nullable())
    .nullish(),
  "outbound": DiscoveredOutboundEndpointsUpdate.nullish(),
});

const ResourceUpdateModelPropertiesUpdate: z.ZodType = z.object({
  "externalDeviceId": z.string().nullish(),
  "endpoints": DiscoveredMessagingEndpointsUpdate.nullish(),
  "operatingSystemVersion": z.string().nullish(),
  "attributes": z.record(z.string(), z.unknown().nullable()).nullish(),
  "discoveryId": z.string().nullish(),
  "version": z.number().int().nullish(),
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

const DiscoveredInboundEndpoints = z.looseObject({
  "endpointType": z.string().describe("Type of connection endpoint.").nullish(),
  "address": z.string().describe(
    "The endpoint address & port. This can be either an IP address (e.g., 192.168.1.1) or a fully qualified domain name (FQDN, e.g., server.example.com).",
  ).nullish(),
  "version": z.string().describe(
    "Protocol version associated with the endpoint e.g. 1 or 2 for endpointType Microsoft.HTTP, and 3.5 or 5.0 for endpointType Microsoft.Mqtt etc.",
  ).nullish(),
  "supportedAuthenticationMethods": z.array(z.string()).describe(
    "List of supported authentication methods supported by device for Inbound connections.",
  ).nullish(),
  "additionalConfiguration": z.string().describe(
    "Stringified JSON that contains configuration to be used by the connector (e.g., OPC UA, ONVIF).",
  ).nullish(),
  "lastUpdatedOn": z.string().describe(
    "The timestamp (in UTC) when the endpoint was discovered.",
  ).nullish(),
});

const DeviceMessagingEndpoint = z.looseObject({
  "endpointType": z.string().describe(
    "Type of connection used for the messaging endpoint.",
  ).nullish(),
  "address": z.string().describe("The endpoint address to connect to.")
    .nullish(),
});

const DiscoveredOutboundEndpoints = z.looseObject({
  "assigned": z.record(z.string(), DeviceMessagingEndpoint.nullable()).describe(
    "Endpoints the device can connect to.",
  ).nullish(),
});

const DiscoveredMessagingEndpoints = z.looseObject({
  "inbound": z.record(z.string(), DiscoveredInboundEndpoints.nullable())
    .describe("Set of endpoints to connect to the device.").nullish(),
  "outbound": DiscoveredOutboundEndpoints.describe(
    "Set of endpoints a device can connect to.",
  ).nullish(),
});

const NamespaceDiscoveredDeviceProperties = z.looseObject({
  "externalDeviceId": z.string().describe(
    "A device ID that represents the device in a system external to Azure. Unique within scope of an Azure tenant.",
  ).nullish(),
  "endpoints": DiscoveredMessagingEndpoints.describe(
    "Endpoints for discovered devices.",
  ).nullish(),
  "manufacturer": z.string().describe("Device manufacturer.").nullish(),
  "model": z.string().describe("Device model.").nullish(),
  "operatingSystem": z.string().describe("Device operating system name.")
    .nullish(),
  "operatingSystemVersion": z.string().describe(
    "Device operating system version.",
  ).nullish(),
  "attributes": z.record(z.string(), z.unknown().nullable()).describe(
    "A set of key-value pairs that contain custom attributes.",
  ).nullish(),
  "discoveryId": z.string().describe(
    "Identifier used to detect changes in the discovered device.",
  ).nullish(),
  "version": z.number().int().describe(
    "An integer that is incremented each time the resource is modified.",
  ).nullish(),
  "provisioningState": z.union([
    z.string(),
    z.literal("Accepted"),
    z.literal("Deleting"),
    z.string(),
  ]).describe("Provisioning state of the resource.").nullish(),
});

const ExtendedLocation = z.looseObject({
  "type": z.string().describe("The extended location type.").nullish(),
  "name": z.string().describe("The extended location name.").nullish(),
});

const NamespaceDiscoveredDevice = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the discovered device.").nullish(),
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
  "properties": NamespaceDiscoveredDeviceProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
  "extendedLocation": ExtendedLocation.describe("The extended location.")
    .nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": NamespaceDiscoveredDevicePropertiesCreate.nullish(),
  "extendedLocation": ExtendedLocationCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": ResourceUpdateModelPropertiesUpdate.nullish(),
});

const REQUIRED: string[] = ["location", "extendedLocation"];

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
  "namespaceName": z.string().describe("Path parameter namespaceName.")
    .optional(),
  "name": z.string().describe(
    "Name of the namespace-discovered-device (path parameter discoveredDeviceName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": z.object({
    "externalDeviceId": z.string().describe(
      "A device ID that represents the device in a system external to Azure. Unique within scope of an Azure tenant.",
    ).nullish(),
    "endpoints": DiscoveredMessagingEndpointsInput.describe(
      "Endpoints for discovered devices.",
    ).nullish(),
    "manufacturer": z.string().describe(
      "Device manufacturer. Set at create; cannot change.",
    ).nullish(),
    "model": z.string().describe("Device model. Set at create; cannot change.")
      .nullish(),
    "operatingSystem": z.string().describe(
      "Device operating system name. Set at create; cannot change.",
    ).nullish(),
    "operatingSystemVersion": z.string().describe(
      "Device operating system version.",
    ).nullish(),
    "attributes": z.record(z.string(), z.unknown().nullable()).describe(
      "A set of key-value pairs that contain custom attributes.",
    ).nullish(),
    "discoveryId": z.string().describe(
      "Identifier used to detect changes in the discovered device.",
    ).nullish(),
    "version": z.number().int().describe(
      "An integer that is incremented each time the resource is modified.",
    ).nullish(),
  }).describe("The resource-specific properties for this resource.").nullish(),
  "extendedLocation": ExtendedLocationInput.describe(
    "The extended location. Set at create; cannot change.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.DeviceRegistry/namespaces/discoveredDevices. Registered at `@swamp/azure/deviceregistry/namespace-discovered-device`. */
export const model = {
  type: "@swamp/azure/deviceregistry/namespace-discovered-device",
  version: "2026.12.17.1",
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description:
        "Microsoft.DeviceRegistry/namespaces/discoveredDevices as last read from Azure",
      schema: NamespaceDiscoveredDevice,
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
        "A namespace-discovered-device found by list, named from its ARM ID",
      schema: NamespaceDiscoveredDevice,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the namespace-discovered-device, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a NamespaceDiscoveredDevice",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the namespace-discovered-device is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update a NamespaceDiscoveredDevice",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete a NamespaceDiscoveredDevice",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List namespace-discovered-device resources; each is stored as an item named from its ARM ID. Operations: listByNamespace.",
      arguments: z.object({
        listOperation: z.enum(["listByNamespace"]).default("listByNamespace")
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
