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

// Auto-generated extension model for @swamp/azure/apicenter/service-workspace-api
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.ApiCenter/services/workspaces/apis.
 *
 * API entity.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiCenter/services/{serviceName}/workspaces/{workspaceName}/apis/{apiName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-06-01-preview",
      "2024-03-15-preview",
      "2024-03-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiCenter/services/{serviceName}/workspaces/{workspaceName}/apis/{apiName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-06-01-preview",
      "2024-03-15-preview",
      "2024-03-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiCenter/services/{serviceName}/workspaces/{workspaceName}/apis/{apiName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2024-06-01-preview",
      "2024-03-15-preview",
      "2024-03-01",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiCenter/services/{serviceName}/workspaces/{workspaceName}/apis",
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
      "2024-06-01-preview",
      "2024-03-15-preview",
      "2024-03-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.ApiCenter",
    "resourceType": "services/workspaces/apis",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiCenter/services/{serviceName}/workspaces/{workspaceName}/apis/{apiName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "serviceName": "serviceName",
      "workspaceName": "workspaceName",
      "apiName": "name",
    },
    "knownApiVersions": [
      "2024-06-01-preview",
      "2024-03-15-preview",
      "2024-03-01",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const TermsOfServiceInput = z.object({
  "url": z.string().describe("URL pointing to the terms of service."),
});

const ExternalDocumentationInput = z.object({
  "title": z.string().describe("Title of the documentation.").nullish(),
  "description": z.string().describe("Description of the documentation.")
    .nullish(),
  "url": z.string().describe("URL pointing to the documentation."),
});

const ContactInput = z.object({
  "name": z.string().describe("Name of the contact.").nullish(),
  "url": z.string().describe("URL for the contact.").nullish(),
  "email": z.string().describe("Email address of the contact.").nullish(),
});

const LicenseInput = z.object({
  "name": z.string().describe("Name of the license.").nullish(),
  "url": z.string().describe(
    "URL pointing to the license details. The URL field is mutually exclusive of the\nidentifier field.",
  ).nullish(),
  "identifier": z.string().describe(
    "SPDX license information for the API. The identifier field is mutually\nexclusive of the URL field.",
  ).nullish(),
});

const ApiPropertiesInput = z.object({
  "title": z.string().describe("API title."),
  "kind": z.string().describe(
    "Kind of API. For example, REST or GraphQL. Known values: rest, graphql, grpc, soap, webhook, websocket.",
  ),
  "description": z.string().describe("Description of the API.").nullish(),
  "summary": z.string().describe("Short description of the API.").nullish(),
  "termsOfService": TermsOfServiceInput.describe(
    "Terms of service for the API.",
  ).nullish(),
  "externalDocumentation": z.array(ExternalDocumentationInput).describe(
    "The set of external documentation",
  ).nullish(),
  "contacts": z.array(ContactInput).describe("The set of contacts").nullish(),
  "license": LicenseInput.describe("The license information for the API.")
    .nullish(),
  "customProperties": z.unknown().describe(
    "The custom metadata defined for API catalog entities.",
  ).nullish(),
});

const TermsOfServiceCreate: z.ZodType = z.object({
  "url": z.string().nullish(),
});

const ExternalDocumentationCreate: z.ZodType = z.object({
  "title": z.string().nullish(),
  "description": z.string().nullish(),
  "url": z.string().nullish(),
});

const ContactCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "url": z.string().nullish(),
  "email": z.string().nullish(),
});

const LicenseCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "url": z.string().nullish(),
  "identifier": z.string().nullish(),
});

const ApiPropertiesCreate: z.ZodType = z.object({
  "title": z.string().nullish(),
  "kind": z.string().nullish(),
  "description": z.string().nullish(),
  "summary": z.string().nullish(),
  "termsOfService": TermsOfServiceCreate.nullish(),
  "externalDocumentation": z.array(ExternalDocumentationCreate).nullish(),
  "contacts": z.array(ContactCreate).nullish(),
  "license": LicenseCreate.nullish(),
  "customProperties": z.unknown().nullish(),
});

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

const TermsOfService = z.looseObject({
  "url": z.string().describe("URL pointing to the terms of service.").nullish(),
});

const ExternalDocumentation = z.looseObject({
  "title": z.string().describe("Title of the documentation.").nullish(),
  "description": z.string().describe("Description of the documentation.")
    .nullish(),
  "url": z.string().describe("URL pointing to the documentation.").nullish(),
});

const Contact = z.looseObject({
  "name": z.string().describe("Name of the contact.").nullish(),
  "url": z.string().describe("URL for the contact.").nullish(),
  "email": z.string().describe("Email address of the contact.").nullish(),
});

const License = z.looseObject({
  "name": z.string().describe("Name of the license.").nullish(),
  "url": z.string().describe(
    "URL pointing to the license details. The URL field is mutually exclusive of the\nidentifier field.",
  ).nullish(),
  "identifier": z.string().describe(
    "SPDX license information for the API. The identifier field is mutually\nexclusive of the URL field.",
  ).nullish(),
});

const ApiProperties = z.looseObject({
  "title": z.string().describe("API title.").nullish(),
  "kind": z.string().describe("Kind of API. For example, REST or GraphQL.")
    .nullish(),
  "description": z.string().describe("Description of the API.").nullish(),
  "summary": z.string().describe("Short description of the API.").nullish(),
  "lifecycleStage": z.string().describe("Current lifecycle stage of the API.")
    .nullish(),
  "termsOfService": TermsOfService.describe("Terms of service for the API.")
    .nullish(),
  "externalDocumentation": z.array(ExternalDocumentation).describe(
    "The set of external documentation",
  ).nullish(),
  "contacts": z.array(Contact).describe("The set of contacts").nullish(),
  "license": License.describe("The license information for the API.").nullish(),
  "customProperties": z.unknown().describe(
    "The custom metadata defined for API catalog entities.",
  ).nullish(),
});

const Api = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the API.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": ApiProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": ApiPropertiesCreate.nullish(),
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
  "serviceName": z.string().describe("Path parameter serviceName.").optional(),
  "workspaceName": z.string().describe("Path parameter workspaceName.")
    .optional(),
  "name": z.string().describe(
    "Name of the service-workspace-api (path parameter apiName).",
  ).optional(),
  "properties": ApiPropertiesInput.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.ApiCenter/services/workspaces/apis. Registered at `@swamp/azure/apicenter/service-workspace-api`. */
export const model = {
  type: "@swamp/azure/apicenter/service-workspace-api",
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
        "Microsoft.ApiCenter/services/workspaces/apis as last read from Azure",
      schema: Api,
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
        "A service-workspace-api found by list, named from its ARM ID",
      schema: Api,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the service-workspace-api, or converge it to the definition (PUT is idempotent).",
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
      description: "Returns details of the API.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the service-workspace-api is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Deletes specified API.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List service-workspace-api resources; each is stored as an item named from its ARM ID. Operations: list.",
      arguments: z.object({
        listOperation: z.enum(["list"]).default("list")
          .describe("Which list operation to call"),
        "$filter": z.string().describe("OData filter parameter.").optional(),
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
