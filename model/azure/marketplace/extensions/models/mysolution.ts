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

// Auto-generated extension model for @swamp/azure/marketplace/mysolution
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Marketplace/mysolutions.
 *
 * Get information about the user solution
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
    "path": "/providers/Microsoft.Marketplace/mysolutions/{solutionId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-03-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path": "/providers/Microsoft.Marketplace/mysolutions/{solutionId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-03-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path": "/providers/Microsoft.Marketplace/mysolutions/{solutionId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2023-03-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path": "/providers/Microsoft.Marketplace/mysolutions",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-03-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Marketplace",
    "resourceType": "mysolutions",
    "instancePath": "/providers/Microsoft.Marketplace/mysolutions/{solutionId}",
    "pathParams": {
      "solutionId": "name",
    },
    "knownApiVersions": [
      "2023-03-01-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const ProductInput = z.object({
  "uniqueProductId": z.string().nullish(),
  "displayName": z.string().nullish(),
  "description": z.string().nullish(),
  "summary": z.string().nullish(),
  "smallIconUri": z.string().nullish(),
  "publisherDisplayName": z.string().nullish(),
  "productType": z.string().nullish(),
  "pricingTypes": z.array(z.string()).nullish(),
  "storeFronts": z.array(z.string()).nullish(),
  "ratingAverage": z.number().nullish(),
});

const SolutionPropertiesInput = z.object({
  "displayName": z.string().nullish(),
  "products": z.array(ProductInput).nullish(),
});

const ProductCreate: z.ZodType = z.object({
  "uniqueProductId": z.string().nullish(),
  "displayName": z.string().nullish(),
  "description": z.string().nullish(),
  "summary": z.string().nullish(),
  "smallIconUri": z.string().nullish(),
  "publisherDisplayName": z.string().nullish(),
  "productType": z.string().nullish(),
  "pricingTypes": z.array(z.string()).nullish(),
  "storeFronts": z.array(z.string()).nullish(),
  "ratingAverage": z.number().nullish(),
});

const SolutionPropertiesCreate: z.ZodType = z.object({
  "displayName": z.string().nullish(),
  "products": z.array(ProductCreate).nullish(),
});

const SystemData = z.looseObject({
  "createdBy": z.string().describe("The identity that created the resource.")
    .nullish(),
  "createdByType": z.string().describe(
    "The type of identity that created the resource",
  ).nullish(),
  "createdAt": z.string().describe("The timestamp of resource creation (UTC)")
    .nullish(),
  "lastModifiedBy": z.string().describe(
    "The identity that last modified the resource.",
  ).nullish(),
  "lastModifiedByType": z.string().describe(
    "The type of identity that last modified the resource",
  ).nullish(),
  "lastModifiedAt": z.string().describe(
    "The timestamp of resource last modification (UTC)",
  ).nullish(),
});

const Product = z.looseObject({
  "uniqueProductId": z.string().nullish(),
  "displayName": z.string().nullish(),
  "description": z.string().nullish(),
  "summary": z.string().nullish(),
  "smallIconUri": z.string().nullish(),
  "publisherDisplayName": z.string().nullish(),
  "productType": z.string().nullish(),
  "pricingTypes": z.array(z.string()).nullish(),
  "storeFronts": z.array(z.string()).nullish(),
  "ratingAverage": z.number().nullish(),
});

const SolutionProperties = z.looseObject({
  "displayName": z.string().nullish(),
  "products": z.array(Product).nullish(),
});

const Solution = z.looseObject({
  "id": z.string().describe("The resource ID.").nullish(),
  "name": z.string().describe("The name of the resource.").nullish(),
  "type": z.string().describe("The type of the resource.").nullish(),
  "systemData": SystemData.describe(
    "Metadata pertaining to creation and last modification of the resource",
  ).nullish(),
  "properties": SolutionProperties.describe("The Solution data structure")
    .nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": SolutionPropertiesCreate.nullish(),
});

const REQUIRED: string[] = [];

/** The PUT body: the Create-visible fields of the global arguments. */
const CREATE_BODY: BodySpec = { schema: CreateBodySchema };

const GlobalArgsSchema = z.object({
  accessToken: z.string().meta({ sensitive: true }).describe(
    "ARM bearer token; overrides AZURE_ACCESS_TOKEN. Wire with a vault.get(...) expression.",
  ).optional(),
  endpoint: z.string().describe(
    "ARM endpoint; selects the cloud and so the API version. Defaults to AZURE_ARM_ENDPOINT, AZURE_RESOURCE_MANAGER_ENDPOINT, then https://management.azure.com.",
  ).optional(),
  "name": z.string().describe(
    "Name of the mysolution (path parameter solutionId).",
  ).optional(),
  "properties": SolutionPropertiesInput.describe("The Solution data structure")
    .nullish(),
});

/** Swamp extension model for Microsoft.Marketplace/mysolutions. Registered at `@swamp/azure/marketplace/mysolution`. */
export const model = {
  type: "@swamp/azure/marketplace/mysolution",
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
      description: "Microsoft.Marketplace/mysolutions as last read from Azure",
      schema: Solution,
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
      description: "A mysolution found by list, named from its ARM ID",
      schema: Solution,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the mysolution, or converge it to the definition (PUT is idempotent).",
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
      description: "Get information about the user solution",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the mysolution is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Deletes a user solution",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List mysolution resources; each is stored as an item named from its ARM ID. Operations: list.",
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
