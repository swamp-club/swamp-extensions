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

// Auto-generated extension model for @swamp/azure/network-traffic-manager/trafficmanagerprofile-external-endpoint
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Network/trafficmanagerprofiles/ExternalEndpoints.
 *
 * Gets a Traffic Manager endpoint.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/trafficmanagerprofiles/{profileName}/ExternalEndpoints/{endpointName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2025-01-01-preview",
      "2024-04-01-preview",
      "2022-04-01-preview",
      "2022-04-01",
      "2018-08-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/trafficmanagerprofiles/{profileName}/ExternalEndpoints/{endpointName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2025-01-01-preview",
      "2024-04-01-preview",
      "2022-04-01-preview",
      "2022-04-01",
      "2018-08-01",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/trafficmanagerprofiles/{profileName}/ExternalEndpoints/{endpointName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2025-01-01-preview",
      "2024-04-01-preview",
      "2022-04-01-preview",
      "2022-04-01",
      "2018-08-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/trafficmanagerprofiles/{profileName}/ExternalEndpoints/{endpointName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2025-01-01-preview",
      "2024-04-01-preview",
      "2022-04-01-preview",
      "2022-04-01",
      "2018-08-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Network",
    "resourceType": "trafficmanagerprofiles/ExternalEndpoints",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/trafficmanagerprofiles/{profileName}/ExternalEndpoints/{endpointName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "profileName": "profileName",
      "endpointName": "name",
    },
    "knownApiVersions": [
      "2026-09-01",
      "2025-01-01-preview",
      "2024-04-01-preview",
      "2022-04-01-preview",
      "2022-04-01",
      "2018-08-01",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const EndpointPropertiesSubnetsItemInput = z.object({
  "first": z.string().describe("First address in the subnet.").nullish(),
  "last": z.string().describe("Last address in the subnet.").nullish(),
  "scope": z.number().int().describe(
    "Block size (number of leading bits in the subnet mask).",
  ).nullish(),
});

const EndpointPropertiesCustomHeadersItemInput = z.object({
  "name": z.string().describe("Header name.").nullish(),
  "value": z.string().describe("Header value.").nullish(),
});

const EndpointPropertiesInput = z.object({
  "targetResourceId": z.string().describe(
    "The Azure Resource URI of the of the endpoint. Not applicable to endpoints of type 'ExternalEndpoints'.",
  ).nullish(),
  "target": z.string().describe(
    "The fully-qualified DNS name or IP address of the endpoint. Traffic Manager returns this value in DNS responses to direct traffic to this endpoint.",
  ).nullish(),
  "endpointStatus": z.string().describe(
    "The status of the endpoint. If the endpoint is Enabled, it is probed for endpoint health and is included in the traffic routing method. Known values: Enabled, Disabled.",
  ).nullish(),
  "weight": z.number().int().describe(
    "The weight of this endpoint when using the 'Weighted' traffic routing method. Possible values are from 1 to 1000.",
  ).nullish(),
  "priority": z.number().int().describe(
    "The priority of this endpoint when using the 'Priority' traffic routing method. Possible values are from 1 to 1000, lower values represent higher priority. This is an optional parameter.  If specified, it must be specified on all endpoints, and no two endpoints can share the same priority value.",
  ).nullish(),
  "endpointLocation": z.string().describe(
    "Specifies the location of the external or nested endpoints when using the 'Performance' traffic routing method.",
  ).nullish(),
  "endpointMonitorStatus": z.string().describe(
    "The monitoring status of the endpoint. Known values: CheckingEndpoint, Online, Degraded, Disabled, Inactive, Stopped, Unmonitored.",
  ).nullish(),
  "minChildEndpoints": z.number().int().describe(
    "The minimum number of endpoints that must be available in the child profile in order for the parent profile to be considered available. Only applicable to endpoint of type 'NestedEndpoints'.",
  ).nullish(),
  "minChildEndpointsIPv4": z.number().int().describe(
    "The minimum number of IPv4 (DNS record type A) endpoints that must be available in the child profile in order for the parent profile to be considered available. Only applicable to endpoint of type 'NestedEndpoints'.",
  ).nullish(),
  "minChildEndpointsIPv6": z.number().int().describe(
    "The minimum number of IPv6 (DNS record type AAAA) endpoints that must be available in the child profile in order for the parent profile to be considered available. Only applicable to endpoint of type 'NestedEndpoints'.",
  ).nullish(),
  "geoMapping": z.array(z.string()).describe(
    "The list of countries/regions mapped to this endpoint when using the 'Geographic' traffic routing method. Please consult Traffic Manager Geographic documentation for a full list of accepted values.",
  ).nullish(),
  "subnets": z.array(EndpointPropertiesSubnetsItemInput).describe(
    "The list of subnets, IP addresses, and/or address ranges mapped to this endpoint when using the 'Subnet' traffic routing method. An empty list will match all ranges not covered by other endpoints.",
  ).nullish(),
  "customHeaders": z.array(EndpointPropertiesCustomHeadersItemInput).describe(
    "List of custom headers.",
  ).nullish(),
  "alwaysServe": z.string().describe(
    "If Always Serve is enabled, probing for endpoint health will be disabled and endpoints will be included in the traffic routing method. Known values: Enabled, Disabled.",
  ).nullish(),
});

const EndpointPropertiesSubnetsItemCreate: z.ZodType = z.object({
  "first": z.string().nullish(),
  "last": z.string().nullish(),
  "scope": z.number().int().nullish(),
});

const EndpointPropertiesCustomHeadersItemCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "value": z.string().nullish(),
});

const EndpointPropertiesCreate: z.ZodType = z.object({
  "targetResourceId": z.string().nullish(),
  "target": z.string().nullish(),
  "endpointStatus": z.string().nullish(),
  "weight": z.number().int().nullish(),
  "priority": z.number().int().nullish(),
  "endpointLocation": z.string().nullish(),
  "endpointMonitorStatus": z.string().nullish(),
  "minChildEndpoints": z.number().int().nullish(),
  "minChildEndpointsIPv4": z.number().int().nullish(),
  "minChildEndpointsIPv6": z.number().int().nullish(),
  "geoMapping": z.array(z.string()).nullish(),
  "subnets": z.array(EndpointPropertiesSubnetsItemCreate).nullish(),
  "customHeaders": z.array(EndpointPropertiesCustomHeadersItemCreate).nullish(),
  "alwaysServe": z.string().nullish(),
});

const EndpointPropertiesSubnetsItemUpdate: z.ZodType = z.object({
  "first": z.string().nullish(),
  "last": z.string().nullish(),
  "scope": z.number().int().nullish(),
});

const EndpointPropertiesCustomHeadersItemUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "value": z.string().nullish(),
});

const EndpointPropertiesUpdate: z.ZodType = z.object({
  "targetResourceId": z.string().nullish(),
  "target": z.string().nullish(),
  "endpointStatus": z.string().nullish(),
  "weight": z.number().int().nullish(),
  "priority": z.number().int().nullish(),
  "endpointLocation": z.string().nullish(),
  "endpointMonitorStatus": z.string().nullish(),
  "minChildEndpoints": z.number().int().nullish(),
  "minChildEndpointsIPv4": z.number().int().nullish(),
  "minChildEndpointsIPv6": z.number().int().nullish(),
  "geoMapping": z.array(z.string()).nullish(),
  "subnets": z.array(EndpointPropertiesSubnetsItemUpdate).nullish(),
  "customHeaders": z.array(EndpointPropertiesCustomHeadersItemUpdate).nullish(),
  "alwaysServe": z.string().nullish(),
});

const EndpointPropertiesSubnetsItem = z.looseObject({
  "first": z.string().describe("First address in the subnet.").nullish(),
  "last": z.string().describe("Last address in the subnet.").nullish(),
  "scope": z.number().int().describe(
    "Block size (number of leading bits in the subnet mask).",
  ).nullish(),
});

const EndpointPropertiesCustomHeadersItem = z.looseObject({
  "name": z.string().describe("Header name.").nullish(),
  "value": z.string().describe("Header value.").nullish(),
});

const EndpointProperties = z.looseObject({
  "targetResourceId": z.string().describe(
    "The Azure Resource URI of the of the endpoint. Not applicable to endpoints of type 'ExternalEndpoints'.",
  ).nullish(),
  "target": z.string().describe(
    "The fully-qualified DNS name or IP address of the endpoint. Traffic Manager returns this value in DNS responses to direct traffic to this endpoint.",
  ).nullish(),
  "endpointStatus": z.string().describe(
    "The status of the endpoint. If the endpoint is Enabled, it is probed for endpoint health and is included in the traffic routing method.",
  ).nullish(),
  "weight": z.number().int().describe(
    "The weight of this endpoint when using the 'Weighted' traffic routing method. Possible values are from 1 to 1000.",
  ).nullish(),
  "priority": z.number().int().describe(
    "The priority of this endpoint when using the 'Priority' traffic routing method. Possible values are from 1 to 1000, lower values represent higher priority. This is an optional parameter.  If specified, it must be specified on all endpoints, and no two endpoints can share the same priority value.",
  ).nullish(),
  "endpointLocation": z.string().describe(
    "Specifies the location of the external or nested endpoints when using the 'Performance' traffic routing method.",
  ).nullish(),
  "endpointMonitorStatus": z.string().describe(
    "The monitoring status of the endpoint.",
  ).nullish(),
  "minChildEndpoints": z.number().int().describe(
    "The minimum number of endpoints that must be available in the child profile in order for the parent profile to be considered available. Only applicable to endpoint of type 'NestedEndpoints'.",
  ).nullish(),
  "minChildEndpointsIPv4": z.number().int().describe(
    "The minimum number of IPv4 (DNS record type A) endpoints that must be available in the child profile in order for the parent profile to be considered available. Only applicable to endpoint of type 'NestedEndpoints'.",
  ).nullish(),
  "minChildEndpointsIPv6": z.number().int().describe(
    "The minimum number of IPv6 (DNS record type AAAA) endpoints that must be available in the child profile in order for the parent profile to be considered available. Only applicable to endpoint of type 'NestedEndpoints'.",
  ).nullish(),
  "geoMapping": z.array(z.string()).describe(
    "The list of countries/regions mapped to this endpoint when using the 'Geographic' traffic routing method. Please consult Traffic Manager Geographic documentation for a full list of accepted values.",
  ).nullish(),
  "subnets": z.array(EndpointPropertiesSubnetsItem).describe(
    "The list of subnets, IP addresses, and/or address ranges mapped to this endpoint when using the 'Subnet' traffic routing method. An empty list will match all ranges not covered by other endpoints.",
  ).nullish(),
  "customHeaders": z.array(EndpointPropertiesCustomHeadersItem).describe(
    "List of custom headers.",
  ).nullish(),
  "alwaysServe": z.string().describe(
    "If Always Serve is enabled, probing for endpoint health will be disabled and endpoints will be included in the traffic routing method.",
  ).nullish(),
});

const Endpoint = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource Id for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/trafficManagerProfiles/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the resource").nullish(),
  "type": z.string().describe(
    "The type of the resource. Ex- Microsoft.Network/trafficManagerProfiles.",
  ).nullish(),
  "properties": EndpointProperties.describe(
    "The properties of the Traffic Manager endpoint.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "id": z.string().nullish(),
  "name": z.string().nullish(),
  "type": z.string().nullish(),
  "properties": EndpointPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "id": z.string().nullish(),
  "name": z.string().nullish(),
  "type": z.string().nullish(),
  "properties": EndpointPropertiesUpdate.nullish(),
});

const REQUIRED: string[] = [];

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
  "profileName": z.string().describe("Path parameter profileName.").optional(),
  "name": z.string().describe(
    "Name of the trafficmanagerprofile-external-endpoint (path parameter endpointName).",
  ).optional(),
  "id": z.string().describe(
    "Fully qualified resource Id for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/trafficManagerProfiles/{resourceName}",
  ).nullish(),
  "type": z.string().describe(
    "The type of the resource. Ex- Microsoft.Network/trafficManagerProfiles.",
  ).nullish(),
  "properties": EndpointPropertiesInput.describe(
    "The properties of the Traffic Manager endpoint.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Network/trafficmanagerprofiles/ExternalEndpoints. Registered at `@swamp/azure/network-traffic-manager/trafficmanagerprofile-external-endpoint`. */
export const model = {
  type:
    "@swamp/azure/network-traffic-manager/trafficmanagerprofile-external-endpoint",
  version: "2027.01.01.1",
  upgrades: [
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
        "Microsoft.Network/trafficmanagerprofiles/ExternalEndpoints as last read from Azure",
      schema: Endpoint,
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
    create: {
      description:
        "Create the trafficmanagerprofile-external-endpoint, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets a Traffic Manager endpoint.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the trafficmanagerprofile-external-endpoint is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update a Traffic Manager endpoint.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes a Traffic Manager endpoint.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
  },
};
