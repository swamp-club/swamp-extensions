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

// Auto-generated extension model for @swamp/azure/securityinsights/content-product-package
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.SecurityInsights/contentProductPackages.
 *
 * Represents a Package in Azure Security Insights.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}/providers/Microsoft.SecurityInsights/contentProductPackages/{packageId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-10-01-preview",
      "2025-09-01",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-04-01-preview",
      "2025-03-01",
      "2025-01-01-preview",
      "2024-10-01-preview",
      "2024-09-01",
      "2024-04-01-preview",
      "2024-03-01",
      "2024-01-01-preview",
      "2023-12-01-preview",
      "2023-11-01",
      "2023-10-01-preview",
      "2023-09-01-preview",
      "2023-08-01-preview",
      "2023-07-01-preview",
      "2023-06-01-preview",
      "2023-05-01-preview",
      "2023-04-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}/providers/Microsoft.SecurityInsights/contentProductPackages",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
      {
        "arg": "$orderby",
        "wire": "$orderby",
      },
      {
        "arg": "$top",
        "wire": "$top",
      },
      {
        "arg": "$skipToken",
        "wire": "$skipToken",
      },
      {
        "arg": "$search",
        "wire": "$search",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-10-01-preview",
      "2025-09-01",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-04-01-preview",
      "2025-03-01",
      "2025-01-01-preview",
      "2024-10-01-preview",
      "2024-09-01",
      "2024-04-01-preview",
      "2024-03-01",
      "2024-01-01-preview",
      "2023-12-01-preview",
      "2023-11-01",
      "2023-10-01-preview",
      "2023-09-01-preview",
      "2023-08-01-preview",
      "2023-07-01-preview",
      "2023-06-01-preview",
      "2023-05-01-preview",
      "2023-04-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.SecurityInsights",
    "resourceType": "contentProductPackages",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}/providers/Microsoft.SecurityInsights/contentProductPackages/{packageId}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "workspaceName": "workspaceName",
      "packageId": "name",
    },
    "knownApiVersions": [
      "2025-10-01-preview",
      "2025-09-01",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-04-01-preview",
      "2025-03-01",
      "2025-01-01-preview",
      "2024-10-01-preview",
      "2024-09-01",
      "2024-04-01-preview",
      "2024-03-01",
      "2024-01-01-preview",
      "2023-12-01-preview",
      "2023-11-01",
      "2023-10-01-preview",
      "2023-09-01-preview",
      "2023-08-01-preview",
      "2023-07-01-preview",
      "2023-06-01-preview",
      "2023-05-01-preview",
      "2023-04-01-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const SystemData: z.ZodType = z.looseObject({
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

const MetadataSource: z.ZodType = z.looseObject({
  "kind": z.string().describe("Source type of the content").nullish(),
  "name": z.string().describe(
    "Name of the content source.  The repo name, solution name, LA workspace name etc.",
  ).nullish(),
  "sourceId": z.string().describe(
    "ID of the content source.  The solution ID, workspace ID, etc",
  ).nullish(),
});

const MetadataAuthor: z.ZodType = z.looseObject({
  "name": z.string().describe("Name of the author. Company or person.")
    .nullish(),
  "email": z.string().describe("Email of author contact").nullish(),
  "link": z.string().describe("Link for author/vendor page").nullish(),
});

const MetadataSupport: z.ZodType = z.looseObject({
  "tier": z.string().describe("Type of support for content item").nullish(),
  "name": z.string().describe("Name of the support contact. Company or person.")
    .nullish(),
  "email": z.string().describe("Email of support contact").nullish(),
  "link": z.string().describe(
    "Link for support help, like to support page to open a ticket etc.",
  ).nullish(),
});

const MetadataDependencies: z.ZodType = z.looseObject({
  "contentId": z.string().describe("Id of the content item we depend on")
    .nullish(),
  "kind": z.string().describe("Type of the content item we depend on")
    .nullish(),
  "version": z.string().describe(
    "Version of the the content item we depend on.  Can be blank, * or missing to indicate any version fulfills the dependency.  If version does not match our defined numeric format then an exact match is required.",
  ).nullish(),
  "name": z.string().describe("Name of the content item").nullish(),
  "operator": z.string().describe(
    "Operator used for list of dependencies in criteria array.",
  ).nullish(),
  "criteria": z.array(z.lazy(() => MetadataDependencies)).describe(
    "This is the list of dependencies we must fulfill, according to the AND/OR operator",
  ).nullish(),
});

const MetadataCategories: z.ZodType = z.looseObject({
  "domains": z.array(z.string()).describe(
    "domain for the solution content item",
  ).nullish(),
  "verticals": z.array(z.string()).describe(
    "Industry verticals for the solution content item",
  ).nullish(),
});

const ProductPackageProperties: z.ZodType = z.looseObject({
  "contentId": z.string().describe("The content id of the package").nullish(),
  "contentProductId": z.string().describe(
    "Unique ID for the content. It should be generated based on the contentId, contentKind and the contentVersion of the package",
  ).nullish(),
  "contentKind": z.string().describe("The package kind").nullish(),
  "contentSchemaVersion": z.string().describe(
    "The version of the content schema.",
  ).nullish(),
  "isNew": z.string().describe(
    "Flag indicates if this is a newly published package.",
  ).nullish(),
  "isPreview": z.string().describe(
    "Flag indicates if this package is in preview.",
  ).nullish(),
  "isFeatured": z.string().describe(
    "Flag indicates if this package is among the featured list.",
  ).nullish(),
  "isDeprecated": z.string().describe(
    "Flag indicates if this template is deprecated",
  ).nullish(),
  "version": z.string().describe("the latest version number of the package")
    .nullish(),
  "displayName": z.string().describe("The display name of the package")
    .nullish(),
  "description": z.string().describe("The description of the package")
    .nullish(),
  "publisherDisplayName": z.string().describe(
    "The publisher display name of the package",
  ).nullish(),
  "source": MetadataSource.describe("The source of the package").nullish(),
  "author": MetadataAuthor.describe("The author of the package").nullish(),
  "support": MetadataSupport.describe("The support tier of the package")
    .nullish(),
  "dependencies": MetadataDependencies.describe(
    "The support tier of the package",
  ).nullish(),
  "providers": z.array(z.string()).describe("Providers for the package item")
    .nullish(),
  "firstPublishDate": z.string().describe("first publish date package item")
    .nullish(),
  "lastPublishDate": z.string().describe(
    "last publish date for the package item",
  ).nullish(),
  "categories": MetadataCategories.describe("The categories of the package")
    .nullish(),
  "threatAnalysisTactics": z.array(z.string()).describe(
    "the tactics the resource covers",
  ).nullish(),
  "threatAnalysisTechniques": z.array(z.string()).describe(
    "the techniques the resource covers, these have to be aligned with the tactics being used",
  ).nullish(),
  "icon": z.string().describe(
    "the icon identifier. this id can later be fetched from the content metadata",
  ).nullish(),
  "installedVersion": z.string().describe(
    "The version of the installed package, null or absent means not installed.",
  ).nullish(),
  "metadataResourceId": z.string().describe("The metadata resource id.")
    .nullish(),
  "packagedContent": z.unknown().describe(
    "The json of the ARM template to deploy. Expandable.",
  ).nullish(),
});

const ProductPackageModel: z.ZodType = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("package Id").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": ProductPackageProperties.describe("package properties")
    .nullish(),
  "etag": z.string().describe("Etag of the azure resource").nullish(),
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
  "workspaceName": z.string().describe("Path parameter workspaceName.")
    .optional(),
  "name": z.string().describe(
    "Name of the content-product-package (path parameter packageId).",
  ).optional(),
});

/** Swamp extension model for Microsoft.SecurityInsights/contentProductPackages. Registered at `@swamp/azure/securityinsights/content-product-package`. */
export const model = {
  type: "@swamp/azure/securityinsights/content-product-package",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, workspaceName, name",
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
        "Microsoft.SecurityInsights/contentProductPackages as last read from Azure",
      schema: ProductPackageModel,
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
        "A content-product-package found by list, named from its ARM ID",
      schema: ProductPackageModel,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description: "Gets a package by its identifier from the catalog.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the content-product-package is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List content-product-package resources; each is stored as an item named from its ARM ID. Operations: list.",
      arguments: z.object({
        listOperation: z.enum(["list"]).default("list")
          .describe("Which list operation to call"),
        "$filter": z.string().describe(
          "Filters the results, based on a Boolean condition. Optional.",
        ).optional(),
        "$orderby": z.string().describe("Sorts the results. Optional.")
          .optional(),
        "$top": z.number().int().describe(
          "Returns only the first n results. Optional.",
        ).optional(),
        "$skipToken": z.string().describe(
          "Skiptoken is only used if a previous operation returned a partial result. If a previous response contains a nextLink element, the value of the nextLink element will include a skiptoken parameter that specifies a starting point to use for subsequent calls. Optional.",
        ).optional(),
        "$search": z.string().describe(
          "Searches for a substring in the response. Optional.",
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
  },
};
