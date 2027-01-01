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

// Auto-generated extension model for @swamp/azure/datacatalog/catalog
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.DataCatalog/catalogs.
 *
 * The Get Azure Data Catalog Service operation retrieves a json representation of the data catalog.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataCatalog/catalogs/{catalogName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2016-03-30",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataCatalog/catalogs/{catalogName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2016-03-30",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataCatalog/catalogs/{catalogName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2016-03-30",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataCatalog/catalogs/{catalogName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2016-03-30",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.DataCatalog",
    "resourceType": "catalogs",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataCatalog/catalogs/{catalogName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "catalogName": "name",
    },
    "knownApiVersions": [
      "2016-03-30",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const PrincipalsInput = z.object({
  "upn": z.string().describe("UPN of the user.").nullish(),
  "objectId": z.string().describe("Object Id for the user").nullish(),
});

const ADCCatalogPropertiesInput = z.object({
  "sku": z.string().describe(
    "Azure data catalog SKU. Known values: Free, Standard.",
  ).nullish(),
  "units": z.number().int().describe("Azure data catalog units.").nullish(),
  "admins": z.array(PrincipalsInput).describe("Azure data catalog admin list.")
    .nullish(),
  "users": z.array(PrincipalsInput).describe("Azure data catalog user list.")
    .nullish(),
  "successfullyProvisioned": z.boolean().describe(
    "Azure data catalog provision status.",
  ).nullish(),
  "enableAutomaticUnitAdjustment": z.boolean().describe(
    "Automatic unit adjustment enabled or not.",
  ).nullish(),
});

const PrincipalsCreate: z.ZodType = z.object({
  "upn": z.string().nullish(),
  "objectId": z.string().nullish(),
});

const ADCCatalogPropertiesCreate: z.ZodType = z.object({
  "sku": z.string().nullish(),
  "units": z.number().int().nullish(),
  "admins": z.array(PrincipalsCreate).nullish(),
  "users": z.array(PrincipalsCreate).nullish(),
  "successfullyProvisioned": z.boolean().nullish(),
  "enableAutomaticUnitAdjustment": z.boolean().nullish(),
});

const PrincipalsUpdate: z.ZodType = z.object({
  "upn": z.string().nullish(),
  "objectId": z.string().nullish(),
});

const ADCCatalogPropertiesUpdate: z.ZodType = z.object({
  "sku": z.string().nullish(),
  "units": z.number().int().nullish(),
  "admins": z.array(PrincipalsUpdate).nullish(),
  "users": z.array(PrincipalsUpdate).nullish(),
  "successfullyProvisioned": z.boolean().nullish(),
  "enableAutomaticUnitAdjustment": z.boolean().nullish(),
});

const Principals = z.looseObject({
  "upn": z.string().describe("UPN of the user.").nullish(),
  "objectId": z.string().describe("Object Id for the user").nullish(),
});

const ADCCatalogProperties = z.looseObject({
  "sku": z.string().describe("Azure data catalog SKU.").nullish(),
  "units": z.number().int().describe("Azure data catalog units.").nullish(),
  "admins": z.array(Principals).describe("Azure data catalog admin list.")
    .nullish(),
  "users": z.array(Principals).describe("Azure data catalog user list.")
    .nullish(),
  "successfullyProvisioned": z.boolean().describe(
    "Azure data catalog provision status.",
  ).nullish(),
  "enableAutomaticUnitAdjustment": z.boolean().describe(
    "Automatic unit adjustment enabled or not.",
  ).nullish(),
});

const ADCCatalog = z.looseObject({
  "id": z.string().describe("Resource Id").nullish(),
  "name": z.string().describe("Resource name").nullish(),
  "type": z.string().describe("Resource type").nullish(),
  "location": z.string().describe("Resource location").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags")
    .nullish(),
  "etag": z.string().describe("Resource etag").nullish(),
  "properties": ADCCatalogProperties.describe("Azure Data Catalog properties.")
    .nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "location": z.string().nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "etag": z.string().nullish(),
  "properties": ADCCatalogPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "etag": z.string().nullish(),
  "properties": ADCCatalogPropertiesUpdate.nullish(),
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
  "name": z.string().describe(
    "Name of the catalog (path parameter catalogName).",
  ).optional(),
  "location": z.string().describe(
    "Resource location Set at create; cannot change.",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags")
    .nullish(),
  "etag": z.string().describe("Resource etag").nullish(),
  "properties": ADCCatalogPropertiesInput.describe(
    "Azure Data Catalog properties.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.DataCatalog/catalogs. Registered at `@swamp/azure/datacatalog/catalog`. */
export const model = {
  type: "@swamp/azure/datacatalog/catalog",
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
      description: "Microsoft.DataCatalog/catalogs as last read from Azure",
      schema: ADCCatalog,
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
        "Create the catalog, or converge it to the definition (PUT is idempotent).",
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
        "The Get Azure Data Catalog Service operation retrieves a json representation of the data catalog.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the catalog is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "The Update Azure Data Catalog Service operation can be used to update the existing deployment. The update call only supports the properties listed in the PATCH body.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description:
        "The Delete Azure Data Catalog Service operation deletes an existing data catalog.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
  },
};
