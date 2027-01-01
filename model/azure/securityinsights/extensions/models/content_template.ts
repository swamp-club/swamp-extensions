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

// Auto-generated extension model for @swamp/azure/securityinsights/content-template
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.SecurityInsights/contentTemplates.
 *
 * Template resource definition.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}/providers/Microsoft.SecurityInsights/contentTemplates/{templateId}",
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
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}/providers/Microsoft.SecurityInsights/contentTemplates/{templateId}",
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
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}/providers/Microsoft.SecurityInsights/contentTemplates/{templateId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}/providers/Microsoft.SecurityInsights/contentTemplates",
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
        "arg": "$expand",
        "wire": "$expand",
      },
      {
        "arg": "$search",
        "wire": "$search",
      },
      {
        "arg": "$count",
        "wire": "$count",
      },
      {
        "arg": "$top",
        "wire": "$top",
      },
      {
        "arg": "$skip",
        "wire": "$skip",
      },
      {
        "arg": "$skipToken",
        "wire": "$skipToken",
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
    "resourceType": "contentTemplates",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}/providers/Microsoft.SecurityInsights/contentTemplates/{templateId}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "workspaceName": "workspaceName",
      "templateId": "name",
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
    "fieldVersions": [
      [
        "name",
        "2025-09-01",
        null,
      ],
      [
        "properties",
        "2023-11-01",
        null,
      ],
      [
        "properties.contentId",
        "2023-11-01",
        null,
      ],
      [
        "properties.contentProductId",
        "2023-11-01",
        null,
      ],
      [
        "properties.packageVersion",
        "2023-11-01",
        null,
      ],
      [
        "properties.version",
        "2023-11-01",
        null,
      ],
      [
        "properties.displayName",
        "2023-11-01",
        null,
      ],
      [
        "properties.contentKind",
        "2023-11-01",
        null,
      ],
      [
        "properties.source",
        "2023-11-01",
        null,
      ],
      [
        "properties.source.kind",
        "2023-11-01",
        null,
      ],
      [
        "properties.source.name",
        "2023-11-01",
        null,
      ],
      [
        "properties.source.sourceId",
        "2023-11-01",
        null,
      ],
      [
        "properties.author",
        "2023-11-01",
        null,
      ],
      [
        "properties.author.name",
        "2023-11-01",
        null,
      ],
      [
        "properties.author.email",
        "2023-11-01",
        null,
      ],
      [
        "properties.author.link",
        "2023-11-01",
        null,
      ],
      [
        "properties.support",
        "2023-11-01",
        null,
      ],
      [
        "properties.support.tier",
        "2023-11-01",
        null,
      ],
      [
        "properties.support.name",
        "2023-11-01",
        null,
      ],
      [
        "properties.support.email",
        "2023-11-01",
        null,
      ],
      [
        "properties.support.link",
        "2023-11-01",
        null,
      ],
      [
        "properties.dependencies",
        "2023-11-01",
        null,
      ],
      [
        "properties.dependencies.contentId",
        "2023-11-01",
        null,
      ],
      [
        "properties.dependencies.kind",
        "2023-11-01",
        null,
      ],
      [
        "properties.dependencies.version",
        "2023-11-01",
        null,
      ],
      [
        "properties.dependencies.name",
        "2023-11-01",
        null,
      ],
      [
        "properties.dependencies.operator",
        "2023-11-01",
        null,
      ],
      [
        "properties.dependencies.criteria",
        "2023-11-01",
        null,
      ],
      [
        "properties.categories",
        "2023-11-01",
        null,
      ],
      [
        "properties.categories.domains",
        "2023-11-01",
        null,
      ],
      [
        "properties.categories.verticals",
        "2023-11-01",
        null,
      ],
      [
        "properties.providers",
        "2023-11-01",
        null,
      ],
      [
        "properties.firstPublishDate",
        "2023-11-01",
        null,
      ],
      [
        "properties.lastPublishDate",
        "2023-11-01",
        null,
      ],
      [
        "properties.customVersion",
        "2023-11-01",
        null,
      ],
      [
        "properties.contentSchemaVersion",
        "2023-11-01",
        null,
      ],
      [
        "properties.icon",
        "2023-11-01",
        null,
      ],
      [
        "properties.threatAnalysisTactics",
        "2023-11-01",
        null,
      ],
      [
        "properties.threatAnalysisTechniques",
        "2023-11-01",
        null,
      ],
      [
        "properties.previewImages",
        "2023-11-01",
        null,
      ],
      [
        "properties.previewImagesDark",
        "2023-11-01",
        null,
      ],
      [
        "properties.packageId",
        "2023-11-01",
        null,
      ],
      [
        "properties.packageKind",
        "2023-11-01",
        null,
      ],
      [
        "properties.packageName",
        "2023-11-01",
        null,
      ],
      [
        "properties.mainTemplate",
        "2023-11-01",
        null,
      ],
      [
        "etag",
        "2023-11-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const MetadataSourceInput: z.ZodType = z.object({
  "kind": z.string().describe(
    "Source type of the content Known values: LocalWorkspace, Community, Solution, SourceRepository.",
  ),
  "name": z.string().describe(
    "Name of the content source.  The repo name, solution name, LA workspace name etc.",
  ).nullish(),
  "sourceId": z.string().describe(
    "ID of the content source.  The solution ID, workspace ID, etc",
  ).nullish(),
});

const MetadataAuthorInput: z.ZodType = z.object({
  "name": z.string().describe("Name of the author. Company or person.")
    .nullish(),
  "email": z.string().describe("Email of author contact").nullish(),
  "link": z.string().describe("Link for author/vendor page").nullish(),
});

const MetadataSupportInput: z.ZodType = z.object({
  "tier": z.string().describe(
    "Type of support for content item Known values: Microsoft, Partner, Community.",
  ),
  "name": z.string().describe("Name of the support contact. Company or person.")
    .nullish(),
  "email": z.string().describe("Email of support contact").nullish(),
  "link": z.string().describe(
    "Link for support help, like to support page to open a ticket etc.",
  ).nullish(),
});

const MetadataDependenciesInput: z.ZodType = z.object({
  "contentId": z.string().describe("Id of the content item we depend on")
    .nullish(),
  "kind": z.string().describe(
    "Type of the content item we depend on Known values: DataConnector, DataType, Workbook, WorkbookTemplate, Playbook, PlaybookTemplate, AnalyticsRuleTemplate, AnalyticsRule, HuntingQuery, InvestigationQuery, Parser, Watchlist, WatchlistTemplate, Solution, AzureFunction, LogicAppsCustomConnector, AutomationRule, ResourcesDataConnector, Notebook, Standalone, SummaryRule, CustomDetection.",
  ).nullish(),
  "version": z.string().describe(
    "Version of the the content item we depend on.  Can be blank, * or missing to indicate any version fulfills the dependency.  If version does not match our defined numeric format then an exact match is required.",
  ).nullish(),
  "name": z.string().describe("Name of the content item").nullish(),
  "operator": z.string().describe(
    "Operator used for list of dependencies in criteria array. Known values: AND, OR.",
  ).nullish(),
  "criteria": z.array(z.lazy(() => MetadataDependenciesInput)).describe(
    "This is the list of dependencies we must fulfill, according to the AND/OR operator",
  ).nullish(),
});

const MetadataCategoriesInput: z.ZodType = z.object({
  "domains": z.array(z.string()).describe(
    "domain for the solution content item",
  ).nullish(),
  "verticals": z.array(z.string()).describe(
    "Industry verticals for the solution content item",
  ).nullish(),
});

const TemplatePropertiesInput: z.ZodType = z.object({
  "contentId": z.string().describe(
    "Static ID for the content.  Used to identify dependencies and content from solutions or community.  Hard-coded/static for out of the box content and solutions. Dynamic for user-created.  This is the resource name",
  ).nullish(),
  "contentProductId": z.string().describe(
    "Unique ID for the content. It should be generated based on the contentId of the package, contentId of the template, contentKind of the template and the contentVersion of the template",
  ).nullish(),
  "packageVersion": z.string().describe(
    "Version of the package.  Default and recommended format is numeric (e.g. 1, 1.0, 1.0.0, 1.0.0.0), following ARM metadata best practices.  Can also be any string, but then we cannot guarantee any version checks",
  ).nullish(),
  "version": z.string().describe(
    "Version of the content.  Default and recommended format is numeric (e.g. 1, 1.0, 1.0.0, 1.0.0.0), following ARM metadata best practices.  Can also be any string, but then we cannot guarantee any version checks",
  ).nullish(),
  "displayName": z.string().describe("The display name of the template")
    .nullish(),
  "contentKind": z.string().describe(
    "The kind of content the template is for. Known values: DataConnector, DataType, Workbook, WorkbookTemplate, Playbook, PlaybookTemplate, AnalyticsRuleTemplate, AnalyticsRule, HuntingQuery, InvestigationQuery, Parser, Watchlist, WatchlistTemplate, Solution, AzureFunction, LogicAppsCustomConnector, AutomationRule, ResourcesDataConnector, Notebook, Standalone, SummaryRule, CustomDetection.",
  ).nullish(),
  "source": MetadataSourceInput.describe(
    "Source of the content.  This is where/how it was created.",
  ).nullish(),
  "author": MetadataAuthorInput.describe("The creator of the content item.")
    .nullish(),
  "support": MetadataSupportInput.describe(
    "Support information for the template - type, name, contact information",
  ).nullish(),
  "dependencies": MetadataDependenciesInput.describe(
    "Dependencies for the content item, what other content items it requires to work.  Can describe more complex dependencies using a recursive/nested structure. For a single dependency an id/kind/version can be supplied or operator/criteria for complex formats.",
  ).nullish(),
  "categories": MetadataCategoriesInput.describe("Categories for the item")
    .nullish(),
  "providers": z.array(z.string()).describe("Providers for the content item")
    .nullish(),
  "firstPublishDate": z.string().describe("first publish date content item")
    .nullish(),
  "lastPublishDate": z.string().describe(
    "last publish date for the content item",
  ).nullish(),
  "customVersion": z.string().describe(
    "The custom version of the content. A optional free text",
  ).nullish(),
  "contentSchemaVersion": z.string().describe(
    "Schema version of the content. Can be used to distinguish between different flow based on the schema version",
  ).nullish(),
  "icon": z.string().describe(
    "the icon identifier. this id can later be fetched from the content metadata",
  ).nullish(),
  "threatAnalysisTactics": z.array(z.string()).describe(
    "the tactics the resource covers",
  ).nullish(),
  "threatAnalysisTechniques": z.array(z.string()).describe(
    "the techniques the resource covers, these have to be aligned with the tactics being used",
  ).nullish(),
  "previewImages": z.array(z.string()).describe(
    "preview image file names. These will be taken from the solution artifacts",
  ).nullish(),
  "previewImagesDark": z.array(z.string()).describe(
    "preview image file names. These will be taken from the solution artifacts. used for dark theme support",
  ).nullish(),
  "packageId": z.string().describe("the package Id contains this template")
    .nullish(),
  "packageKind": z.string().describe(
    "the packageKind of the package contains this template Known values: Solution, Standalone.",
  ).nullish(),
  "packageName": z.string().describe(
    "the name of the package contains this template",
  ).nullish(),
  "mainTemplate": z.unknown().describe(
    "The JSON of the ARM template to deploy active content. Expandable.",
  ).nullish(),
});

const MetadataSourceCreate: z.ZodType = z.object({
  "kind": z.string().nullish(),
  "name": z.string().nullish(),
  "sourceId": z.string().nullish(),
});

const MetadataAuthorCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "email": z.string().nullish(),
  "link": z.string().nullish(),
});

const MetadataSupportCreate: z.ZodType = z.object({
  "tier": z.string().nullish(),
  "name": z.string().nullish(),
  "email": z.string().nullish(),
  "link": z.string().nullish(),
});

const MetadataDependenciesCreate: z.ZodType = z.object({
  "contentId": z.string().nullish(),
  "kind": z.string().nullish(),
  "version": z.string().nullish(),
  "name": z.string().nullish(),
  "operator": z.string().nullish(),
  "criteria": z.array(z.lazy(() => MetadataDependenciesCreate)).nullish(),
});

const MetadataCategoriesCreate: z.ZodType = z.object({
  "domains": z.array(z.string()).nullish(),
  "verticals": z.array(z.string()).nullish(),
});

const TemplatePropertiesCreate: z.ZodType = z.object({
  "contentId": z.string().nullish(),
  "contentProductId": z.string().nullish(),
  "packageVersion": z.string().nullish(),
  "version": z.string().nullish(),
  "displayName": z.string().nullish(),
  "contentKind": z.string().nullish(),
  "source": MetadataSourceCreate.nullish(),
  "author": MetadataAuthorCreate.nullish(),
  "support": MetadataSupportCreate.nullish(),
  "dependencies": MetadataDependenciesCreate.nullish(),
  "categories": MetadataCategoriesCreate.nullish(),
  "providers": z.array(z.string()).nullish(),
  "firstPublishDate": z.string().nullish(),
  "lastPublishDate": z.string().nullish(),
  "customVersion": z.string().nullish(),
  "contentSchemaVersion": z.string().nullish(),
  "icon": z.string().nullish(),
  "threatAnalysisTactics": z.array(z.string()).nullish(),
  "threatAnalysisTechniques": z.array(z.string()).nullish(),
  "previewImages": z.array(z.string()).nullish(),
  "previewImagesDark": z.array(z.string()).nullish(),
  "packageId": z.string().nullish(),
  "packageKind": z.string().nullish(),
  "packageName": z.string().nullish(),
  "mainTemplate": z.unknown().nullish(),
});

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

const TemplateProperties: z.ZodType = z.looseObject({
  "contentId": z.string().describe(
    "Static ID for the content.  Used to identify dependencies and content from solutions or community.  Hard-coded/static for out of the box content and solutions. Dynamic for user-created.  This is the resource name",
  ).nullish(),
  "contentProductId": z.string().describe(
    "Unique ID for the content. It should be generated based on the contentId of the package, contentId of the template, contentKind of the template and the contentVersion of the template",
  ).nullish(),
  "packageVersion": z.string().describe(
    "Version of the package.  Default and recommended format is numeric (e.g. 1, 1.0, 1.0.0, 1.0.0.0), following ARM metadata best practices.  Can also be any string, but then we cannot guarantee any version checks",
  ).nullish(),
  "version": z.string().describe(
    "Version of the content.  Default and recommended format is numeric (e.g. 1, 1.0, 1.0.0, 1.0.0.0), following ARM metadata best practices.  Can also be any string, but then we cannot guarantee any version checks",
  ).nullish(),
  "displayName": z.string().describe("The display name of the template")
    .nullish(),
  "contentKind": z.string().describe("The kind of content the template is for.")
    .nullish(),
  "source": MetadataSource.describe(
    "Source of the content.  This is where/how it was created.",
  ).nullish(),
  "author": MetadataAuthor.describe("The creator of the content item.")
    .nullish(),
  "support": MetadataSupport.describe(
    "Support information for the template - type, name, contact information",
  ).nullish(),
  "dependencies": MetadataDependencies.describe(
    "Dependencies for the content item, what other content items it requires to work.  Can describe more complex dependencies using a recursive/nested structure. For a single dependency an id/kind/version can be supplied or operator/criteria for complex formats.",
  ).nullish(),
  "categories": MetadataCategories.describe("Categories for the item")
    .nullish(),
  "providers": z.array(z.string()).describe("Providers for the content item")
    .nullish(),
  "firstPublishDate": z.string().describe("first publish date content item")
    .nullish(),
  "lastPublishDate": z.string().describe(
    "last publish date for the content item",
  ).nullish(),
  "customVersion": z.string().describe(
    "The custom version of the content. A optional free text",
  ).nullish(),
  "contentSchemaVersion": z.string().describe(
    "Schema version of the content. Can be used to distinguish between different flow based on the schema version",
  ).nullish(),
  "icon": z.string().describe(
    "the icon identifier. this id can later be fetched from the content metadata",
  ).nullish(),
  "threatAnalysisTactics": z.array(z.string()).describe(
    "the tactics the resource covers",
  ).nullish(),
  "threatAnalysisTechniques": z.array(z.string()).describe(
    "the techniques the resource covers, these have to be aligned with the tactics being used",
  ).nullish(),
  "previewImages": z.array(z.string()).describe(
    "preview image file names. These will be taken from the solution artifacts",
  ).nullish(),
  "previewImagesDark": z.array(z.string()).describe(
    "preview image file names. These will be taken from the solution artifacts. used for dark theme support",
  ).nullish(),
  "packageId": z.string().describe("the package Id contains this template")
    .nullish(),
  "packageKind": z.string().describe(
    "the packageKind of the package contains this template",
  ).nullish(),
  "packageName": z.string().describe(
    "the name of the package contains this template",
  ).nullish(),
  "isDeprecated": z.string().describe(
    "Flag indicates if this template is deprecated",
  ).nullish(),
  "mainTemplate": z.unknown().describe(
    "The JSON of the ARM template to deploy active content. Expandable.",
  ).nullish(),
  "dependantTemplates": z.array(z.lazy(() => TemplateProperties)).describe(
    "Dependant templates. Expandable.",
  ).nullish(),
});

const TemplateModel: z.ZodType = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("template Id").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": TemplateProperties.describe("template properties").nullish(),
  "etag": z.string().describe("Etag of the azure resource").nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": TemplatePropertiesCreate.nullish(),
  "etag": z.string().nullish(),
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
  "subscriptionId": z.string().describe(
    "Subscription ID; defaults to AZURE_SUBSCRIPTION_ID.",
  ).optional(),
  "resourceGroupName": z.string().describe("Path parameter resourceGroupName.")
    .optional(),
  "workspaceName": z.string().describe("Path parameter workspaceName.")
    .optional(),
  "name": z.string().describe(
    "Name of the content-template (path parameter templateId).",
  ).optional(),
  "properties": TemplatePropertiesInput.describe("template properties")
    .nullish(),
  "etag": z.string().describe("Etag of the azure resource").nullish(),
});

/** Swamp extension model for Microsoft.SecurityInsights/contentTemplates. Registered at `@swamp/azure/securityinsights/content-template`. */
export const model = {
  type: "@swamp/azure/securityinsights/content-template",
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
        "Microsoft.SecurityInsights/contentTemplates as last read from Azure",
      schema: TemplateModel,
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
      description: "A content-template found by list, named from its ARM ID",
      schema: TemplateModel,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the content-template, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets a template byt its identifier.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the content-template is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Delete an installed template.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List content-template resources; each is stored as an item named from its ARM ID. Operations: list.",
      arguments: z.object({
        listOperation: z.enum(["list"]).default("list")
          .describe("Which list operation to call"),
        "$filter": z.string().describe(
          "Filters the results, based on a Boolean condition. Optional.",
        ).optional(),
        "$orderby": z.string().describe("Sorts the results. Optional.")
          .optional(),
        "$expand": z.string().describe(
          "Expands the object with optional fiends that are not included by default. Optional.",
        ).optional(),
        "$search": z.string().describe(
          "Searches for a substring in the response. Optional.",
        ).optional(),
        "$count": z.boolean().describe(
          "Instructs the server to return only object count without actual body. Optional.",
        ).optional(),
        "$top": z.number().int().describe(
          "Returns only the first n results. Optional.",
        ).optional(),
        "$skip": z.number().int().describe(
          "Used to skip n elements in the OData query (offset). Returns a nextLink to the next page of results if there are any left.",
        ).optional(),
        "$skipToken": z.string().describe(
          "Skiptoken is only used if a previous operation returned a partial result. If a previous response contains a nextLink element, the value of the nextLink element will include a skiptoken parameter that specifies a starting point to use for subsequent calls. Optional.",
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
