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

// Auto-generated extension model for @swamp/azure/devcenter/devcenter-catalog-environment-definition
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.DevCenter/devcenters/catalogs/environmentDefinitions.
 *
 * Represents an environment definition catalog item.
 *
 * One definition manages one resource; identity and desired state are global
 * arguments. The API version is chosen at run time from the target cloud.
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";
import {
  listResources,
  type ModelContext,
  type OpDescriptor,
  readState,
  type ResourceDescriptor,
  runAction,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DevCenter/devcenters/{devCenterName}/catalogs/{catalogName}/environmentDefinitions/{environmentDefinitionName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-01-01-preview",
      "2025-10-01-preview",
      "2025-07-01-preview",
      "2025-04-01-preview",
      "2025-02-01",
      "2024-10-01-preview",
      "2024-08-01-preview",
      "2024-07-01-preview",
      "2024-06-01-preview",
      "2024-05-01-preview",
      "2024-02-01",
      "2023-10-01-preview",
      "2023-08-01-preview",
    ],
  },
  "list:listByCatalog": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DevCenter/devcenters/{devCenterName}/catalogs/{catalogName}/environmentDefinitions",
    "lro": false,
    "query": [
      {
        "arg": "$top",
        "wire": "$top",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-01-01-preview",
      "2025-10-01-preview",
      "2025-07-01-preview",
      "2025-04-01-preview",
      "2025-02-01",
      "2024-10-01-preview",
      "2024-08-01-preview",
      "2024-07-01-preview",
      "2024-06-01-preview",
      "2024-05-01-preview",
      "2024-02-01",
      "2023-10-01-preview",
      "2023-08-01-preview",
    ],
  },
  "getErrorDetails": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DevCenter/devcenters/{devCenterName}/catalogs/{catalogName}/environmentDefinitions/{environmentDefinitionName}/getErrorDetails",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-01-01-preview",
      "2025-10-01-preview",
      "2025-07-01-preview",
      "2025-04-01-preview",
      "2025-02-01",
      "2024-10-01-preview",
      "2024-08-01-preview",
      "2024-07-01-preview",
      "2024-06-01-preview",
      "2024-05-01-preview",
      "2024-02-01",
      "2023-10-01-preview",
      "2023-08-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.DevCenter",
    "resourceType": "devcenters/catalogs/environmentDefinitions",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DevCenter/devcenters/{devCenterName}/catalogs/{catalogName}/environmentDefinitions/{environmentDefinitionName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "devCenterName": "devCenterName",
      "catalogName": "catalogName",
      "environmentDefinitionName": "name",
    },
    "knownApiVersions": [
      "2026-01-01-preview",
      "2025-10-01-preview",
      "2025-07-01-preview",
      "2025-04-01-preview",
      "2025-02-01",
      "2024-10-01-preview",
      "2024-08-01-preview",
      "2024-07-01-preview",
      "2024-06-01-preview",
      "2024-05-01-preview",
      "2024-02-01",
      "2023-10-01-preview",
      "2023-08-01-preview",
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

const EnvironmentDefinitionParameter = z.looseObject({
  "id": z.string().describe("Unique ID of the parameter.").nullish(),
  "name": z.string().describe("Display name of the parameter.").nullish(),
  "description": z.string().describe("Description of the parameter.").nullish(),
  "type": z.string().describe(
    "A string of one of the basic JSON types (number, integer, array, object, boolean, string).",
  ).nullish(),
  "readOnly": z.boolean().describe(
    "Whether or not this parameter is read-only.  If true, default should have a value.",
  ).nullish(),
  "required": z.boolean().describe("Whether or not this parameter is required.")
    .nullish(),
});

const EnvironmentDefinitionProperties = z.looseObject({
  "description": z.string().describe(
    "A short description of the environment definition.",
  ).nullish(),
  "parameters": z.array(EnvironmentDefinitionParameter).describe(
    "Input parameters passed to an environment.",
  ).nullish(),
  "templatePath": z.string().describe(
    "Path to the Environment Definition entrypoint file.",
  ).nullish(),
  "validationStatus": z.string().describe(
    "Validation status for the environment definition.",
  ).nullish(),
});

const EnvironmentDefinition = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the Environment Definition.")
    .nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": EnvironmentDefinitionProperties.describe(
    "Environment definition properties.",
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
  "devCenterName": z.string().describe("Path parameter devCenterName.")
    .optional(),
  "catalogName": z.string().describe("Path parameter catalogName.").optional(),
  "name": z.string().describe(
    "Name of the devcenter-catalog-environment-definition (path parameter environmentDefinitionName).",
  ).optional(),
});

/** Swamp extension model for Microsoft.DevCenter/devcenters/catalogs/environmentDefinitions. Registered at `@swamp/azure/devcenter/devcenter-catalog-environment-definition`. */
export const model = {
  type: "@swamp/azure/devcenter/devcenter-catalog-environment-definition",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, devCenterName, catalogName, name",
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
        "Microsoft.DevCenter/devcenters/catalogs/environmentDefinitions as last read from Azure",
      schema: EnvironmentDefinition,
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
        "A devcenter-catalog-environment-definition found by list, named from its ARM ID",
      schema: EnvironmentDefinition,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description: "Gets an environment definition from the catalog.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the devcenter-catalog-environment-definition is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List devcenter-catalog-environment-definition resources; each is stored as an item named from its ARM ID. Operations: listByCatalog.",
      arguments: z.object({
        listOperation: z.enum(["listByCatalog"]).default("listByCatalog")
          .describe("Which list operation to call"),
        "$top": z.number().int().describe(
          "The maximum number of resources to return from the operation. Example: '$top=10'.",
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
    "getErrorDetails": {
      description: "Gets Environment Definition error details.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getErrorDetails"],
          "getErrorDetails",
          args,
          false,
        ),
    },
  },
};
