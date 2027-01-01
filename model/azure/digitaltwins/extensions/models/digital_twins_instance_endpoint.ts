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

// Auto-generated extension model for @swamp/azure/digitaltwins/digital-twins-instance-endpoint
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.DigitalTwins/digitalTwinsInstances/endpoints.
 *
 * Get DigitalTwinsInstances Endpoint.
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
  dropKeys,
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DigitalTwins/digitalTwinsInstances/{resourceName}/endpoints/{endpointName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-01-31",
      "2022-10-31",
      "2022-05-31",
      "2021-06-30-preview",
      "2020-12-01",
      "2020-10-31",
      "2020-03-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DigitalTwins/digitalTwinsInstances/{resourceName}/endpoints/{endpointName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-01-31",
      "2022-10-31",
      "2022-05-31",
      "2021-06-30-preview",
      "2020-12-01",
      "2020-10-31",
      "2020-03-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DigitalTwins/digitalTwinsInstances/{resourceName}/endpoints/{endpointName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-01-31",
      "2022-10-31",
      "2022-05-31",
      "2021-06-30-preview",
      "2020-12-01",
      "2020-10-31",
      "2020-03-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DigitalTwins/digitalTwinsInstances/{resourceName}/endpoints",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-01-31",
      "2022-10-31",
      "2022-05-31",
      "2021-06-30-preview",
      "2020-12-01",
      "2020-10-31",
      "2020-03-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.DigitalTwins",
    "resourceType": "digitalTwinsInstances/endpoints",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DigitalTwins/digitalTwinsInstances/{resourceName}/endpoints/{endpointName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "resourceName": "resourceName",
      "endpointName": "name",
    },
    "knownApiVersions": [
      "2023-01-31",
      "2022-10-31",
      "2022-05-31",
      "2021-06-30-preview",
      "2020-12-01",
      "2020-10-31",
      "2020-03-01-preview",
    ],
    "fieldVersions": [
      [
        "properties",
        "2020-10-31",
        null,
      ],
      [
        "properties.endpointType",
        "2020-10-31",
        null,
      ],
      [
        "properties.authenticationType",
        "2020-12-01",
        null,
      ],
      [
        "properties.deadLetterSecret",
        "2020-10-31",
        null,
      ],
      [
        "properties.deadLetterUri",
        "2020-12-01",
        null,
      ],
      [
        "properties.identity",
        "2022-10-31",
        null,
      ],
      [
        "properties.identity.type",
        "2022-10-31",
        null,
      ],
      [
        "properties.identity.userAssignedIdentity",
        "2022-10-31",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const ManagedIdentityReferenceInput = z.object({
  "type": z.string().describe(
    "The type of managed identity used. Known values: SystemAssigned, UserAssigned.",
  ).nullish(),
  "userAssignedIdentity": z.string().describe(
    "The user identity ARM resource id if the managed identity type is 'UserAssigned'.",
  ).nullish(),
});

const DigitalTwinsEndpointResourcePropertiesInput = z.looseObject({
  "endpointType": z.string().describe(
    "The type of Digital Twins endpoint Known values: EventHub, EventGrid, ServiceBus.",
  ),
  "authenticationType": z.string().describe(
    "Specifies the authentication type being used for connecting to the endpoint. Defaults to 'KeyBased'. If 'KeyBased' is selected, a connection string must be specified (at least the primary connection string). If 'IdentityBased' is select, the endpointUri and entityPath properties must be specified. Known values: KeyBased, IdentityBased.",
  ).nullish(),
  "deadLetterSecret": z.string().meta({ sensitive: true }).describe(
    "Dead letter storage secret for key-based authentication. Will be obfuscated during read.",
  ).nullish(),
  "deadLetterUri": z.string().describe(
    "Dead letter storage URL for identity-based authentication.",
  ).nullish(),
  "identity": ManagedIdentityReferenceInput.describe(
    "Managed identity properties for the endpoint.",
  ).nullish(),
});

const ManagedIdentityReferenceCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentity": z.string().nullish(),
});

const ServiceBusCreate: z.ZodType = z.preprocess(
  dropKeys(["provisioningState", "createdTime"]),
  z.looseObject({
    "endpointType": z.literal("ServiceBus"),
    "authenticationType": z.string().nullish(),
    "deadLetterSecret": z.string().nullish(),
    "deadLetterUri": z.string().nullish(),
    "identity": ManagedIdentityReferenceCreate.nullish(),
    "primaryConnectionString": z.string().nullish(),
    "secondaryConnectionString": z.string().nullish(),
    "endpointUri": z.string().nullish(),
    "entityPath": z.string().nullish(),
  }),
);

const EventHubCreate: z.ZodType = z.preprocess(
  dropKeys(["provisioningState", "createdTime"]),
  z.looseObject({
    "endpointType": z.literal("EventHub"),
    "authenticationType": z.string().nullish(),
    "deadLetterSecret": z.string().nullish(),
    "deadLetterUri": z.string().nullish(),
    "identity": ManagedIdentityReferenceCreate.nullish(),
    "connectionStringPrimaryKey": z.string().nullish(),
    "connectionStringSecondaryKey": z.string().nullish(),
    "endpointUri": z.string().nullish(),
    "entityPath": z.string().nullish(),
  }),
);

const EventGridCreate: z.ZodType = z.preprocess(
  dropKeys(["provisioningState", "createdTime"]),
  z.looseObject({
    "endpointType": z.literal("EventGrid"),
    "authenticationType": z.string().nullish(),
    "deadLetterSecret": z.string().nullish(),
    "deadLetterUri": z.string().nullish(),
    "identity": ManagedIdentityReferenceCreate.nullish(),
    "TopicEndpoint": z.string().nullish(),
    "accessKey1": z.string().nullish(),
    "accessKey2": z.string().nullish(),
  }),
);

const DigitalTwinsEndpointResourcePropertiesCreate: z.ZodType = z.union([
  ServiceBusCreate,
  EventHubCreate,
  EventGridCreate,
  z.object({
    "endpointType": z.string().nullish(),
    "authenticationType": z.string().nullish(),
    "deadLetterSecret": z.string().nullish(),
    "deadLetterUri": z.string().nullish(),
    "identity": ManagedIdentityReferenceCreate.nullish(),
  }),
]);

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

const ManagedIdentityReference = z.looseObject({
  "type": z.string().describe("The type of managed identity used.").nullish(),
  "userAssignedIdentity": z.string().describe(
    "The user identity ARM resource id if the managed identity type is 'UserAssigned'.",
  ).nullish(),
});

const DigitalTwinsEndpointResourceProperties = z.looseObject({
  "endpointType": z.string().describe("The type of Digital Twins endpoint")
    .nullish(),
  "provisioningState": z.string().describe("The provisioning state.").nullish(),
  "createdTime": z.string().describe(
    "Time when the Endpoint was added to DigitalTwinsInstance.",
  ).nullish(),
  "authenticationType": z.string().describe(
    "Specifies the authentication type being used for connecting to the endpoint. Defaults to 'KeyBased'. If 'KeyBased' is selected, a connection string must be specified (at least the primary connection string). If 'IdentityBased' is select, the endpointUri and entityPath properties must be specified.",
  ).nullish(),
  "deadLetterSecret": z.string().meta({ sensitive: true }).describe(
    "Dead letter storage secret for key-based authentication. Will be obfuscated during read.",
  ).nullish(),
  "deadLetterUri": z.string().describe(
    "Dead letter storage URL for identity-based authentication.",
  ).nullish(),
  "identity": ManagedIdentityReference.describe(
    "Managed identity properties for the endpoint.",
  ).nullish(),
});

const DigitalTwinsEndpointResource = z.looseObject({
  "id": z.string().describe("The resource identifier.").nullish(),
  "name": z.string().describe("Extension resource name.").nullish(),
  "type": z.string().describe("The resource type.").nullish(),
  "systemData": SystemData.describe(
    "Metadata pertaining to creation and last modification of the resource.",
  ).nullish(),
  "properties": DigitalTwinsEndpointResourceProperties.describe(
    "DigitalTwinsInstance endpoint resource properties.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": DigitalTwinsEndpointResourcePropertiesCreate.nullish(),
});

const REQUIRED: string[] = ["properties"];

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
  "resourceName": z.string().describe("Path parameter resourceName.")
    .optional(),
  "name": z.string().describe(
    "Name of the digital-twins-instance-endpoint (path parameter endpointName).",
  ).optional(),
  "properties": DigitalTwinsEndpointResourcePropertiesInput.describe(
    "DigitalTwinsInstance endpoint resource properties.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.DigitalTwins/digitalTwinsInstances/endpoints. Registered at `@swamp/azure/digitaltwins/digital-twins-instance-endpoint`. */
export const model = {
  type: "@swamp/azure/digitaltwins/digital-twins-instance-endpoint",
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
        "Microsoft.DigitalTwins/digitalTwinsInstances/endpoints as last read from Azure",
      schema: DigitalTwinsEndpointResource,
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
        "A digital-twins-instance-endpoint found by list, named from its ARM ID",
      schema: DigitalTwinsEndpointResource,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the digital-twins-instance-endpoint, or converge it to the definition (PUT is idempotent).",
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
      description: "Get DigitalTwinsInstances Endpoint.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the digital-twins-instance-endpoint is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Delete a DigitalTwinsInstance endpoint.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List digital-twins-instance-endpoint resources; each is stored as an item named from its ARM ID. Operations: list.",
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
