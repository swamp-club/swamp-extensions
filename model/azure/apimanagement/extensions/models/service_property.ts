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

// Auto-generated extension model for @swamp/azure/apimanagement/service-property
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.ApiManagement/service/properties.
 *
 * Gets the details of the property specified by its identifier.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}/properties/{propId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2019-01-01",
      "2018-06-01-preview",
      "2018-01-01",
      "2017-03-01",
      "2016-10-10",
      "2016-07-07",
    ],
    "headers": [
      {
        "arg": "If-Match",
        "wire": "If-Match",
      },
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}/properties/{propId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2019-01-01",
      "2018-06-01-preview",
      "2018-01-01",
      "2017-03-01",
      "2016-10-10",
      "2016-07-07",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}/properties/{propId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2019-01-01",
      "2018-06-01-preview",
      "2018-01-01",
      "2017-03-01",
      "2016-10-10",
      "2016-07-07",
    ],
    "headers": [
      {
        "arg": "If-Match",
        "wire": "If-Match",
      },
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}/properties/{propId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2019-01-01",
      "2018-06-01-preview",
      "2018-01-01",
      "2017-03-01",
      "2016-10-10",
      "2016-07-07",
    ],
    "headers": [
      {
        "arg": "If-Match",
        "wire": "If-Match",
      },
    ],
  },
  "list:listByService": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}/properties",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
      {
        "arg": "$top",
        "wire": "$top",
      },
      {
        "arg": "$skip",
        "wire": "$skip",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2019-01-01",
      "2018-06-01-preview",
      "2018-01-01",
      "2017-03-01",
      "2016-10-10",
      "2016-07-07",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.ApiManagement",
    "resourceType": "service/properties",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}/properties/{propId}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "serviceName": "serviceName",
      "propId": "name",
    },
    "knownApiVersions": [
      "2019-01-01",
      "2018-06-01-preview",
      "2018-01-01",
      "2017-03-01",
      "2016-10-10",
      "2016-07-07",
    ],
    "fieldVersions": [
      [
        "properties",
        "2017-03-01",
        null,
      ],
      [
        "properties.tags",
        "2017-03-01",
        null,
      ],
      [
        "properties.secret",
        "2017-03-01",
        null,
      ],
      [
        "properties.displayName",
        "2017-03-01",
        null,
      ],
      [
        "properties.value",
        "2017-03-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const PropertyContractPropertiesCreate: z.ZodType = z.object({
  "tags": z.array(z.string()).nullish(),
  "secret": z.boolean().nullish(),
  "displayName": z.string().nullish(),
  "value": z.string().nullish(),
});

const PropertyUpdateParameterPropertiesUpdate: z.ZodType = z.object({
  "tags": z.array(z.string()).nullish(),
  "secret": z.boolean().nullish(),
  "displayName": z.string().nullish(),
  "value": z.string().nullish(),
});

const PropertyContractProperties = z.looseObject({
  "tags": z.array(z.string()).describe(
    "Optional tags that when provided can be used to filter the property list.",
  ).nullish(),
  "secret": z.boolean().describe(
    "Determines whether the value is a secret and should be encrypted or not. Default value is false.",
  ).nullish(),
  "displayName": z.string().describe(
    "Unique name of Property. It may contain only letters, digits, period, dash, and underscore characters.",
  ).nullish(),
  "value": z.string().describe(
    "Value of the property. Can contain policy expressions. It may not be empty or consist only of whitespace.",
  ).nullish(),
});

const PropertyContract = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "name": z.string().describe("Resource name.").nullish(),
  "type": z.string().describe("Resource type for API Management resource.")
    .nullish(),
  "properties": PropertyContractProperties.describe(
    "Property entity contract properties.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": PropertyContractPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": PropertyUpdateParameterPropertiesUpdate.nullish(),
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
  "serviceName": z.string().describe("Path parameter serviceName.").optional(),
  "name": z.string().describe(
    "Name of the service-property (path parameter propId).",
  ).optional(),
  "properties": z.object({
    "tags": z.array(z.string()).describe(
      "Optional tags that when provided can be used to filter the property list.",
    ).nullish(),
    "secret": z.boolean().describe(
      "Determines whether the value is a secret and should be encrypted or not. Default value is false.",
    ).nullish(),
    "displayName": z.string().describe(
      "Unique name of Property. It may contain only letters, digits, period, dash, and underscore characters.",
    ).nullish(),
    "value": z.string().describe(
      "Value of the property. Can contain policy expressions. It may not be empty or consist only of whitespace.",
    ).nullish(),
  }).describe("Property entity contract properties.").nullish(),
});

/** Swamp extension model for Microsoft.ApiManagement/service/properties. Registered at `@swamp/azure/apimanagement/service-property`. */
export const model = {
  type: "@swamp/azure/apimanagement/service-property",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, serviceName, name, properties",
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
        "Microsoft.ApiManagement/service/properties as last read from Azure",
      schema: PropertyContract,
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
      description: "A service-property found by list, named from its ARM ID",
      schema: PropertyContract,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the service-property, or converge it to the definition (PUT is idempotent).",
      arguments: z.object({
        "If-Match": z.string().describe(
          "ETag of the Entity. Not required when creating an entity, but required when updating an entity.",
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
      description:
        "Gets the details of the property specified by its identifier.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the service-property is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Updates the specific property.",
      arguments: z.object({
        "If-Match": z.string().describe(
          "ETag of the Entity. ETag should match the current entity state from the header response of the GET request or it should be * for unconditional update.",
        ),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description:
        "Deletes specific property from the API Management service instance.",
      arguments: z.object({
        "If-Match": z.string().describe(
          "ETag of the Entity. ETag should match the current entity state from the header response of the GET request or it should be * for unconditional update.",
        ),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List service-property resources; each is stored as an item named from its ARM ID. Operations: listByService.",
      arguments: z.object({
        listOperation: z.enum(["listByService"]).default("listByService")
          .describe("Which list operation to call"),
        "$filter": z.string().describe(
          "|   Field     |     Usage     |     Supported operators     |     Supported functions     |</br>|-------------|-------------|-------------|-------------|</br>| tags | filter | ge, le, eq, ne, gt, lt | substringof, contains, startswith, endswith, any, all | </br>| displayName | filter | ge, le, eq, ne, gt, lt | substringof, contains, startswith, endswith | </br>",
        ).optional(),
        "$top": z.number().int().describe("Number of records to return.")
          .optional(),
        "$skip": z.number().int().describe("Number of records to skip.")
          .optional(),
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
