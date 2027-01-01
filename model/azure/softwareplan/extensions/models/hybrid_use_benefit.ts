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

// Auto-generated extension model for @swamp/azure/softwareplan/hybrid-use-benefit
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.SoftwarePlan/hybridUseBenefits.
 *
 * Gets a given plan ID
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
      "/{scope}/providers/Microsoft.SoftwarePlan/hybridUseBenefits/{planId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2019-12-01",
      "2019-06-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/{scope}/providers/Microsoft.SoftwarePlan/hybridUseBenefits/{planId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2019-12-01",
      "2019-06-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/{scope}/providers/Microsoft.SoftwarePlan/hybridUseBenefits/{planId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2019-12-01",
      "2019-06-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/{scope}/providers/Microsoft.SoftwarePlan/hybridUseBenefits/{planId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2019-12-01",
      "2019-06-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path": "/{scope}/providers/Microsoft.SoftwarePlan/hybridUseBenefits",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2019-12-01",
      "2019-06-01-preview",
    ],
  },
  "hybridUseBenefitRevisionList": {
    "verb": "GET",
    "path":
      "/{scope}/providers/Microsoft.SoftwarePlan/hybridUseBenefits/{planId}/revisions",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2019-12-01",
      "2019-06-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.SoftwarePlan",
    "resourceType": "hybridUseBenefits",
    "instancePath":
      "/{scope}/providers/Microsoft.SoftwarePlan/hybridUseBenefits/{planId}",
    "pathParams": {
      "scope": "scope",
      "planId": "name",
    },
    "knownApiVersions": [
      "2019-12-01",
      "2019-06-01-preview",
    ],
    "fieldVersions": [
      [
        "sku",
        "2019-12-01",
        null,
      ],
      [
        "sku.name",
        "2019-12-01",
        null,
      ],
      [
        "properties",
        "2019-12-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const SkuInput = z.object({
  "name": z.string().describe("Name of the SKU to be applied").nullish(),
});

const HybridUseBenefitPropertiesInput = z.object({});

const SkuCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
});

const HybridUseBenefitPropertiesCreate: z.ZodType = z.object({});

const SkuUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
});

const HybridUseBenefitPropertiesUpdate: z.ZodType = z.object({});

const Sku = z.looseObject({
  "name": z.string().describe("Name of the SKU to be applied").nullish(),
});

const HybridUseBenefitProperties = z.looseObject({
  "provisioningState": z.string().describe("Provisioning state").nullish(),
  "createdDate": z.string().describe("Created date").nullish(),
  "lastUpdatedDate": z.string().describe("Last updated date").nullish(),
});

const HybridUseBenefitModel = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the resource").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "sku": Sku.describe("Hybrid use benefit SKU").nullish(),
  "etag": z.number().int().describe(
    "Indicates the revision of the hybrid use benefit",
  ).nullish(),
  "properties": HybridUseBenefitProperties.describe(
    "Property bag for a hybrid use benefit response",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "sku": SkuCreate.nullish(),
  "properties": HybridUseBenefitPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "sku": SkuUpdate.nullish(),
  "properties": HybridUseBenefitPropertiesUpdate.nullish(),
});

const REQUIRED: string[] = ["sku"];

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
  "scope": z.string().describe(
    "Resource ID this hybrid-use-benefit applies to (path parameter scope).",
  ).optional(),
  "name": z.string().describe(
    "Name of the hybrid-use-benefit (path parameter planId).",
  ).optional(),
  "sku": SkuInput.describe("Hybrid use benefit SKU").nullish(),
  "properties": HybridUseBenefitPropertiesInput.describe(
    "Property bag for a hybrid use benefit response",
  ).nullish(),
});

/** Swamp extension model for Microsoft.SoftwarePlan/hybridUseBenefits. Registered at `@swamp/azure/softwareplan/hybrid-use-benefit`. */
export const model = {
  type: "@swamp/azure/softwareplan/hybrid-use-benefit",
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
        "Microsoft.SoftwarePlan/hybridUseBenefits as last read from Azure",
      schema: HybridUseBenefitModel,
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
      description: "A hybrid-use-benefit found by list, named from its ARM ID",
      schema: HybridUseBenefitModel,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the hybrid-use-benefit, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets a given plan ID",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the hybrid-use-benefit is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Updates an existing hybrid use benefit",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes a given plan ID",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List hybrid-use-benefit resources; each is stored as an item named from its ARM ID. Operations: list.",
      arguments: z.object({
        listOperation: z.enum(["list"]).default("list")
          .describe("Which list operation to call"),
        "$filter": z.string().describe(
          "Supports applying filter on the type of SKU",
        ).optional(),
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
    "hybridUseBenefitRevisionList": {
      description: "Gets the version history of a hybrid use benefit",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["hybridUseBenefitRevisionList"],
          "hybridUseBenefitRevisionList",
          args,
          false,
        ),
    },
  },
};
