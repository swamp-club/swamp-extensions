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

// Auto-generated extension model for @swamp/azure/servicefabricmesh/gateway
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.ServiceFabricMesh/gateways.
 *
 * Gets the information about the gateway resource with the given name. The information include the description and other properties of the gateway.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ServiceFabricMesh/gateways/{gatewayResourceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-09-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ServiceFabricMesh/gateways/{gatewayResourceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-09-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ServiceFabricMesh/gateways/{gatewayResourceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2018-09-01-preview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ServiceFabricMesh/gateways",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-09-01-preview",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.ServiceFabricMesh/gateways",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-09-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.ServiceFabricMesh",
    "resourceType": "gateways",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ServiceFabricMesh/gateways/{gatewayResourceName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "gatewayResourceName": "name",
    },
    "knownApiVersions": [
      "2018-09-01-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const EndpointRefInput = z.object({
  "name": z.string().describe("Name of the endpoint.").nullish(),
});

const NetworkRefInput = z.object({
  "name": z.string().describe("Name of the network").nullish(),
  "endpointRefs": z.array(EndpointRefInput).describe(
    "A list of endpoints that are exposed on this network.",
  ).nullish(),
});

const GatewayDestinationInput = z.object({
  "applicationName": z.string().describe(
    "Name of the service fabric Mesh application.",
  ),
  "serviceName": z.string().describe("service that contains the endpoint."),
  "endpointName": z.string().describe("name of the endpoint in the service."),
});

const TcpConfigInput = z.object({
  "name": z.string().describe("tcp gateway config name."),
  "port": z.number().int().describe(
    "Specifies the port at which the service endpoint below needs to be exposed.",
  ),
  "destination": GatewayDestinationInput.describe(
    "Describes destination endpoint for routing traffic.",
  ),
});

const HttpRouteMatchPathInput = z.object({
  "value": z.string().describe("Uri path to match for request."),
  "rewrite": z.string().describe(
    "replacement string for matched part of the Uri.",
  ).nullish(),
  "type": z.string().describe(
    "how to match value in the Uri Known values: prefix.",
  ),
});

const HttpRouteMatchHeaderInput = z.object({
  "name": z.string().describe("Name of header to match in request."),
  "value": z.string().describe("Value of header to match in request.")
    .nullish(),
  "type": z.string().describe("how to match header value Known values: exact.")
    .nullish(),
});

const HttpRouteMatchRuleInput = z.object({
  "path": HttpRouteMatchPathInput.describe("Path to match for routing."),
  "headers": z.array(HttpRouteMatchHeaderInput).describe(
    "headers and their values to match in request.",
  ).nullish(),
});

const HttpRouteConfigInput = z.object({
  "name": z.string().describe("http route name."),
  "match": HttpRouteMatchRuleInput.describe(
    "Describes a rule for http route matching.",
  ),
  "destination": GatewayDestinationInput.describe(
    "Describes destination endpoint for routing traffic.",
  ),
});

const HttpHostConfigInput = z.object({
  "name": z.string().describe("http hostname config name."),
  "routes": z.array(HttpRouteConfigInput).describe(
    "Route information to use for routing. Routes are processed in the order they are specified. Specify routes that are more specific before routes that can handle general cases.",
  ),
});

const HttpConfigInput = z.object({
  "name": z.string().describe("http gateway config name."),
  "port": z.number().int().describe(
    "Specifies the port at which the service endpoint below needs to be exposed.",
  ),
  "hosts": z.array(HttpHostConfigInput).describe("description for routing."),
});

const GatewayResourcePropertiesInput = z.object({
  "description": z.string().describe(
    "User readable description of the gateway.",
  ).nullish(),
  "sourceNetwork": NetworkRefInput.describe(
    "Network the gateway should listen on for requests.",
  ),
  "destinationNetwork": NetworkRefInput.describe(
    "Network that the Application is using.",
  ),
  "tcp": z.array(TcpConfigInput).describe(
    "Configuration for tcp connectivity for this gateway.",
  ).nullish(),
  "http": z.array(HttpConfigInput).describe(
    "Configuration for http connectivity for this gateway.",
  ).nullish(),
});

const EndpointRefCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
});

const NetworkRefCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "endpointRefs": z.array(EndpointRefCreate).nullish(),
});

const GatewayDestinationCreate: z.ZodType = z.object({
  "applicationName": z.string().nullish(),
  "serviceName": z.string().nullish(),
  "endpointName": z.string().nullish(),
});

const TcpConfigCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "port": z.number().int().nullish(),
  "destination": GatewayDestinationCreate.nullish(),
});

const HttpRouteMatchPathCreate: z.ZodType = z.object({
  "value": z.string().nullish(),
  "rewrite": z.string().nullish(),
  "type": z.string().nullish(),
});

const HttpRouteMatchHeaderCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "value": z.string().nullish(),
  "type": z.string().nullish(),
});

const HttpRouteMatchRuleCreate: z.ZodType = z.object({
  "path": HttpRouteMatchPathCreate.nullish(),
  "headers": z.array(HttpRouteMatchHeaderCreate).nullish(),
});

const HttpRouteConfigCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "match": HttpRouteMatchRuleCreate.nullish(),
  "destination": GatewayDestinationCreate.nullish(),
});

const HttpHostConfigCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "routes": z.array(HttpRouteConfigCreate).nullish(),
});

const HttpConfigCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "port": z.number().int().nullish(),
  "hosts": z.array(HttpHostConfigCreate).nullish(),
});

const GatewayResourcePropertiesCreate: z.ZodType = z.object({
  "description": z.string().nullish(),
  "sourceNetwork": NetworkRefCreate.nullish(),
  "destinationNetwork": NetworkRefCreate.nullish(),
  "tcp": z.array(TcpConfigCreate).nullish(),
  "http": z.array(HttpConfigCreate).nullish(),
});

const EndpointRef = z.looseObject({
  "name": z.string().describe("Name of the endpoint.").nullish(),
});

const NetworkRef = z.looseObject({
  "name": z.string().describe("Name of the network").nullish(),
  "endpointRefs": z.array(EndpointRef).describe(
    "A list of endpoints that are exposed on this network.",
  ).nullish(),
});

const GatewayDestination = z.looseObject({
  "applicationName": z.string().describe(
    "Name of the service fabric Mesh application.",
  ).nullish(),
  "serviceName": z.string().describe("service that contains the endpoint.")
    .nullish(),
  "endpointName": z.string().describe("name of the endpoint in the service.")
    .nullish(),
});

const TcpConfig = z.looseObject({
  "name": z.string().describe("tcp gateway config name.").nullish(),
  "port": z.number().int().describe(
    "Specifies the port at which the service endpoint below needs to be exposed.",
  ).nullish(),
  "destination": GatewayDestination.describe(
    "Describes destination endpoint for routing traffic.",
  ).nullish(),
});

const HttpRouteMatchPath = z.looseObject({
  "value": z.string().describe("Uri path to match for request.").nullish(),
  "rewrite": z.string().describe(
    "replacement string for matched part of the Uri.",
  ).nullish(),
  "type": z.string().describe("how to match value in the Uri").nullish(),
});

const HttpRouteMatchHeader = z.looseObject({
  "name": z.string().describe("Name of header to match in request.").nullish(),
  "value": z.string().describe("Value of header to match in request.")
    .nullish(),
  "type": z.string().describe("how to match header value").nullish(),
});

const HttpRouteMatchRule = z.looseObject({
  "path": HttpRouteMatchPath.describe("Path to match for routing.").nullish(),
  "headers": z.array(HttpRouteMatchHeader).describe(
    "headers and their values to match in request.",
  ).nullish(),
});

const HttpRouteConfig = z.looseObject({
  "name": z.string().describe("http route name.").nullish(),
  "match": HttpRouteMatchRule.describe(
    "Describes a rule for http route matching.",
  ).nullish(),
  "destination": GatewayDestination.describe(
    "Describes destination endpoint for routing traffic.",
  ).nullish(),
});

const HttpHostConfig = z.looseObject({
  "name": z.string().describe("http hostname config name.").nullish(),
  "routes": z.array(HttpRouteConfig).describe(
    "Route information to use for routing. Routes are processed in the order they are specified. Specify routes that are more specific before routes that can handle general cases.",
  ).nullish(),
});

const HttpConfig = z.looseObject({
  "name": z.string().describe("http gateway config name.").nullish(),
  "port": z.number().int().describe(
    "Specifies the port at which the service endpoint below needs to be exposed.",
  ).nullish(),
  "hosts": z.array(HttpHostConfig).describe("description for routing.")
    .nullish(),
});

const GatewayResourceProperties = z.looseObject({
  "provisioningState": z.string().describe("State of the resource.").nullish(),
  "description": z.string().describe(
    "User readable description of the gateway.",
  ).nullish(),
  "sourceNetwork": NetworkRef.describe(
    "Network the gateway should listen on for requests.",
  ).nullish(),
  "destinationNetwork": NetworkRef.describe(
    "Network that the Application is using.",
  ).nullish(),
  "tcp": z.array(TcpConfig).describe(
    "Configuration for tcp connectivity for this gateway.",
  ).nullish(),
  "http": z.array(HttpConfig).describe(
    "Configuration for http connectivity for this gateway.",
  ).nullish(),
  "status": z.string().describe("Status of the resource.").nullish(),
  "statusDetails": z.string().describe(
    "Gives additional information about the current status of the gateway.",
  ).nullish(),
  "ipAddress": z.string().describe(
    "IP address of the gateway. This is populated in the response and is ignored for incoming requests.",
  ).nullish(),
});

const GatewayResourceDescription = z.looseObject({
  "id": z.string().describe(
    "Fully qualified identifier for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the resource").nullish(),
  "type": z.string().describe(
    "The type of the resource. Ex- Microsoft.Compute/virtualMachines or Microsoft.Storage/storageAccounts.",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe("The geo-location where the resource lives")
    .nullish(),
  "properties": GatewayResourceProperties.describe(
    "This type describes properties of a gateway resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": GatewayResourcePropertiesCreate.nullish(),
});

const REQUIRED: string[] = ["location", "properties"];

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
  "name": z.string().describe(
    "Name of the gateway (path parameter gatewayResourceName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": GatewayResourcePropertiesInput.describe(
    "This type describes properties of a gateway resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.ServiceFabricMesh/gateways. Registered at `@swamp/azure/servicefabricmesh/gateway`. */
export const model = {
  type: "@swamp/azure/servicefabricmesh/gateway",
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
        "Microsoft.ServiceFabricMesh/gateways as last read from Azure",
      schema: GatewayResourceDescription,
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
      description: "A gateway found by list, named from its ARM ID",
      schema: GatewayResourceDescription,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the gateway, or converge it to the definition (PUT is idempotent).",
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
        "Gets the information about the gateway resource with the given name. The information include the description and other properties of the gateway.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the gateway is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Deletes the gateway resource identified by the name.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List gateway resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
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
