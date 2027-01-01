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

// Auto-generated extension model for @swamp/azure/insights/data-collection-rule-association
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Insights/dataCollectionRuleAssociations.
 *
 * Definition of generic ARM proxy resource.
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
      "/{resourceUri}/providers/Microsoft.Insights/dataCollectionRuleAssociations/{associationName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-03-11",
      "2023-03-11",
      "2022-06-01",
      "2021-09-01-preview",
      "2021-04-01",
      "2019-11-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/{resourceUri}/providers/Microsoft.Insights/dataCollectionRuleAssociations/{associationName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-03-11",
      "2023-03-11",
      "2022-06-01",
      "2021-09-01-preview",
      "2021-04-01",
      "2019-11-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/{resourceUri}/providers/Microsoft.Insights/dataCollectionRuleAssociations/{associationName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2024-03-11",
      "2023-03-11",
      "2022-06-01",
      "2021-09-01-preview",
      "2021-04-01",
      "2019-11-01-preview",
    ],
  },
  "list:listByResource": {
    "verb": "GET",
    "path":
      "/{resourceUri}/providers/Microsoft.Insights/dataCollectionRuleAssociations",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-03-11",
      "2023-03-11",
      "2022-06-01",
      "2021-09-01-preview",
      "2021-04-01",
      "2019-11-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Insights",
    "resourceType": "dataCollectionRuleAssociations",
    "instancePath":
      "/{resourceUri}/providers/Microsoft.Insights/dataCollectionRuleAssociations/{associationName}",
    "pathParams": {
      "resourceUri": "resourceUri",
      "associationName": "name",
    },
    "knownApiVersions": [
      "2024-03-11",
      "2023-03-11",
      "2022-06-01",
      "2021-09-01-preview",
      "2021-04-01",
      "2019-11-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2024-03-11",
        null,
      ],
      [
        "properties",
        "2021-04-01",
        null,
      ],
      [
        "properties.description",
        "2021-04-01",
        null,
      ],
      [
        "properties.dataCollectionRuleId",
        "2021-04-01",
        null,
      ],
      [
        "properties.dataCollectionEndpointId",
        "2021-04-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const DataCollectionRuleAssociationProxyOnlyResourcePropertiesInput = z.object({
  "description": z.string().describe("Description of the association.")
    .nullish(),
  "dataCollectionRuleId": z.string().describe(
    "The resource ID of the data collection rule that is to be associated.",
  ).nullish(),
  "dataCollectionEndpointId": z.string().describe(
    "The resource ID of the data collection endpoint that is to be associated.",
  ).nullish(),
});

const DataCollectionRuleAssociationProxyOnlyResourcePropertiesCreate:
  z.ZodType = z.object({
    "description": z.string().nullish(),
    "dataCollectionRuleId": z.string().nullish(),
    "dataCollectionEndpointId": z.string().nullish(),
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

const DataCollectionRuleAssociationMetadata = z.looseObject({
  "provisionedBy": z.string().describe(
    "Azure offering managing this resource on-behalf-of customer.",
  ).nullish(),
  "provisionedByResourceId": z.string().describe(
    "Resource Id of azure offering managing this resource on-behalf-of customer.",
  ).nullish(),
  "provisionedByImmutableId": z.string().describe(
    "Immutable Id of azure offering managing this resource on-behalf-of customer.",
  ).nullish(),
});

const DataCollectionRuleAssociationProxyOnlyResourceProperties = z.looseObject({
  "description": z.string().describe("Description of the association.")
    .nullish(),
  "dataCollectionRuleId": z.string().describe(
    "The resource ID of the data collection rule that is to be associated.",
  ).nullish(),
  "dataCollectionEndpointId": z.string().describe(
    "The resource ID of the data collection endpoint that is to be associated.",
  ).nullish(),
  "provisioningState": z.string().describe("The resource provisioning state.")
    .nullish(),
  "metadata": DataCollectionRuleAssociationMetadata.describe(
    "Metadata about the resource",
  ).nullish(),
});

const DataCollectionRuleAssociationProxyOnlyResource = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe(
    "The name of the association. The name is case insensitive.",
  ).nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": DataCollectionRuleAssociationProxyOnlyResourceProperties
    .nullish(),
  "etag": z.string().describe("Resource entity tag (ETag).").nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": DataCollectionRuleAssociationProxyOnlyResourcePropertiesCreate
    .nullish(),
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
  "resourceUri": z.string().describe(
    "Resource ID this data-collection-rule-association applies to (path parameter resourceUri).",
  ).optional(),
  "name": z.string().describe(
    "Name of the data-collection-rule-association (path parameter associationName).",
  ).optional(),
  "properties": DataCollectionRuleAssociationProxyOnlyResourcePropertiesInput
    .nullish(),
});

/** Swamp extension model for Microsoft.Insights/dataCollectionRuleAssociations. Registered at `@swamp/azure/insights/data-collection-rule-association`. */
export const model = {
  type: "@swamp/azure/insights/data-collection-rule-association",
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
        "Microsoft.Insights/dataCollectionRuleAssociations as last read from Azure",
      schema: DataCollectionRuleAssociationProxyOnlyResource,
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
        "A data-collection-rule-association found by list, named from its ARM ID",
      schema: DataCollectionRuleAssociationProxyOnlyResource,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the data-collection-rule-association, or converge it to the definition (PUT is idempotent).",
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
      description: "Returns the specified association.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the data-collection-rule-association is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Deletes an association.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List data-collection-rule-association resources; each is stored as an item named from its ARM ID. Operations: listByResource.",
      arguments: z.object({
        listOperation: z.enum(["listByResource"]).default("listByResource")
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
