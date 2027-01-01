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

// Auto-generated extension model for @swamp/azure/azurestackhci/location-validated-solution-recipe
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.AzureStackHCI/locations/validatedSolutionRecipes.
 *
 * Represents a validated solution recipe resource.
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
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.AzureStackHCI/locations/{location}/validatedSolutionRecipes/{validatedSolutionRecipeName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2027-01-15-preview",
      "2027-01-01",
      "2026-11-01-preview",
      "2026-10-15-preview",
      "2026-10-01",
      "2026-05-01-preview",
      "2026-04-30",
      "2026-04-01-preview",
      "2026-03-01-preview",
      "2026-02-15-preview",
      "2026-02-01",
      "2025-12-01-preview",
      "2025-11-01-preview",
      "2025-10-01",
      "2025-09-15-preview",
      "2025-02-01-preview",
    ],
  },
  "list:listBySubscriptionLocationResource": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.AzureStackHCI/locations/{location}/validatedSolutionRecipes",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2027-01-15-preview",
      "2027-01-01",
      "2026-11-01-preview",
      "2026-10-15-preview",
      "2026-10-01",
      "2026-05-01-preview",
      "2026-04-30",
      "2026-04-01-preview",
      "2026-03-01-preview",
      "2026-02-15-preview",
      "2026-02-01",
      "2025-12-01-preview",
      "2025-11-01-preview",
      "2025-10-01",
      "2025-09-15-preview",
      "2025-02-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.AzureStackHCI",
    "resourceType": "locations/validatedSolutionRecipes",
    "instancePath":
      "/subscriptions/{subscriptionId}/providers/Microsoft.AzureStackHCI/locations/{location}/validatedSolutionRecipes/{validatedSolutionRecipeName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "location": "location",
      "validatedSolutionRecipeName": "name",
    },
    "knownApiVersions": [
      "2027-01-15-preview",
      "2027-01-01",
      "2026-11-01-preview",
      "2026-10-15-preview",
      "2026-10-01",
      "2026-05-01-preview",
      "2026-04-30",
      "2026-04-01-preview",
      "2026-03-01-preview",
      "2026-02-15-preview",
      "2026-02-01",
      "2025-12-01-preview",
      "2025-11-01-preview",
      "2025-10-01",
      "2025-09-15-preview",
      "2025-02-01-preview",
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

const ValidatedSolutionRecipeInfo = z.looseObject({
  "solutionType": z.string().describe(
    "Represents the solution type for which this validated solution recipe is applicable.",
  ).nullish(),
  "version": z.string().describe(
    "Represents the version for which this validated solution recipe is applicable.",
  ).nullish(),
});

const ValidatedSolutionRecipeCapability = z.looseObject({
  "capabilityName": z.string().describe("Represents the capability name.")
    .nullish(),
});

const ValidatedSolutionRecipeCapabilities = z.looseObject({
  "clusterCapabilities": z.array(ValidatedSolutionRecipeCapability).describe(
    "Represents the cluster capabilities.",
  ).nullish(),
  "nodeCapabilities": z.array(ValidatedSolutionRecipeCapability).describe(
    "Represents the node capabilities.",
  ).nullish(),
});

const ValidatedSolutionRecipeComponentPayload = z.looseObject({
  "identifier": z.string().describe(
    "Represents the unique identifier of the payload used to query the URL.",
  ).nullish(),
  "hash": z.string().describe(
    "Represents the cryptographic hash of the payload, ensuring data integrity.",
  ).nullish(),
  "fileName": z.string().describe(
    "Represents the name of the file associated with the payload.",
  ).nullish(),
  "url": z.string().describe(
    "Represents the URL from which the payload can be downloaded.",
  ).nullish(),
});

const ValidatedSolutionRecipeComponentMetadata = z.looseObject({
  "extensionType": z.string().describe("Represents the type of extension.")
    .nullish(),
  "publisher": z.string().describe("Represents the publisher of the extension.")
    .nullish(),
  "enableAutomaticUpgrade": z.boolean().describe(
    "Indicates whether automatic upgrades of the extension are enabled.",
  ).nullish(),
  "lcmUpdate": z.boolean().describe(
    "Indicates whether the LCM (Lifecycle Management) update of the extension is enabled.",
  ).nullish(),
  "catalog": z.string().describe(
    "Specifies the catalog to which the extension belongs.",
  ).nullish(),
  "ring": z.string().describe(
    "Specifies the ring to which the extension belongs, internally used by component.",
  ).nullish(),
  "releaseTrain": z.string().describe(
    "Specifies the release train to which given component belongs.",
  ).nullish(),
  "link": z.string().describe(
    "Specifies the link associated with the extension.",
  ).nullish(),
  "name": z.string().describe("Specifies the name of the extension.").nullish(),
  "expectedHash": z.string().describe(
    "Specifies the expected hash of the extension.",
  ).nullish(),
  "previewSource": z.string().describe(
    "Specifies the preview source of the extension.",
  ).nullish(),
});

const ValidatedSolutionRecipeComponent = z.looseObject({
  "name": z.string().describe("Represents the component's name.").nullish(),
  "type": z.string().describe("Represents the component's type.").nullish(),
  "requiredVersion": z.string().describe(
    "Represents the component's required version.",
  ).nullish(),
  "installOrder": z.number().int().describe(
    "Represents the component's install order.",
  ).nullish(),
  "tags": z.array(z.string()).describe("Represents the component's tags.")
    .nullish(),
  "payloads": z.array(ValidatedSolutionRecipeComponentPayload).describe(
    "Represents the component's payloads.",
  ).nullish(),
  "metadata": ValidatedSolutionRecipeComponentMetadata.describe(
    "Represents the component's metadata.",
  ).nullish(),
});

const ValidatedSolutionRecipeContent = z.looseObject({
  "info": ValidatedSolutionRecipeInfo.describe(
    "Represents information about a validated solution recipe.",
  ).nullish(),
  "capabilities": ValidatedSolutionRecipeCapabilities.describe(
    "Represents capabilities available in a validated solution recipe.",
  ).nullish(),
  "components": z.array(ValidatedSolutionRecipeComponent).describe(
    "Represents components available in a validated solution recipe.",
  ).nullish(),
});

const ValidatedSolutionRecipeProperties = z.looseObject({
  "recipeContent": ValidatedSolutionRecipeContent.describe(
    "Represents contents of a validated solution recipe.",
  ).nullish(),
  "signature": z.string().describe(
    "Represents the signature of the recipe, to be used for ensuring its integrity.",
  ).nullish(),
});

const ValidatedSolutionRecipe = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the ValidatedSolutionRecipe")
    .nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": ValidatedSolutionRecipeProperties.describe(
    "The resource-specific properties for this resource.",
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
  "location": z.string().describe("Path parameter location.").optional(),
  "name": z.string().describe(
    "Name of the location-validated-solution-recipe (path parameter validatedSolutionRecipeName).",
  ).optional(),
});

/** Swamp extension model for Microsoft.AzureStackHCI/locations/validatedSolutionRecipes. Registered at `@swamp/azure/azurestackhci/location-validated-solution-recipe`. */
export const model = {
  type: "@swamp/azure/azurestackhci/location-validated-solution-recipe",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description: "Added: subscriptionId, location, name",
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
        "Microsoft.AzureStackHCI/locations/validatedSolutionRecipes as last read from Azure",
      schema: ValidatedSolutionRecipe,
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
        "A location-validated-solution-recipe found by list, named from its ARM ID",
      schema: ValidatedSolutionRecipe,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description: "Get a validated solution recipe.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the location-validated-solution-recipe is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List location-validated-solution-recipe resources; each is stored as an item named from its ARM ID. Operations: listBySubscriptionLocationResource.",
      arguments: z.object({
        listOperation: z.enum(["listBySubscriptionLocationResource"]).default(
          "listBySubscriptionLocationResource",
        )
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
