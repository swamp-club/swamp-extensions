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

// Auto-generated extension model for @swamp/azure/integrationspaces/space-application-business-process
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.IntegrationSpaces/spaces/applications/businessProcesses.
 *
 * Get a BusinessProcess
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.IntegrationSpaces/spaces/{spaceName}/applications/{applicationName}/businessProcesses/{businessProcessName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-11-14-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.IntegrationSpaces/spaces/{spaceName}/applications/{applicationName}/businessProcesses/{businessProcessName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-11-14-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.IntegrationSpaces/spaces/{spaceName}/applications/{applicationName}/businessProcesses/{businessProcessName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-11-14-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.IntegrationSpaces/spaces/{spaceName}/applications/{applicationName}/businessProcesses/{businessProcessName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2023-11-14-preview",
    ],
  },
  "list:listByApplication": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.IntegrationSpaces/spaces/{spaceName}/applications/{applicationName}/businessProcesses",
    "lro": false,
    "query": [
      {
        "arg": "top",
        "wire": "top",
      },
      {
        "arg": "skip",
        "wire": "skip",
      },
      {
        "arg": "maxpagesize",
        "wire": "maxpagesize",
      },
      {
        "arg": "filter",
        "wire": "filter",
      },
      {
        "arg": "select",
        "wire": "select",
      },
      {
        "arg": "expand",
        "wire": "expand",
      },
      {
        "arg": "orderby",
        "wire": "orderby",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-11-14-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.IntegrationSpaces",
    "resourceType": "spaces/applications/businessProcesses",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.IntegrationSpaces/spaces/{spaceName}/applications/{applicationName}/businessProcesses/{businessProcessName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "spaceName": "spaceName",
      "applicationName": "applicationName",
      "businessProcessName": "name",
    },
    "knownApiVersions": [
      "2023-11-14-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const BusinessProcessIdentifierInput = z.object({
  "propertyName": z.string().describe(
    "The property name of the business process identifier.",
  ).nullish(),
  "propertyType": z.string().describe(
    "The property type of the business process identifier.",
  ).nullish(),
});

const BusinessProcessStageInput = z.object({
  "description": z.string().describe("The description of the business stage.")
    .nullish(),
  "properties": z.record(z.string(), z.string().nullable()).describe(
    "The properties within the properties of the business process stage.",
  ).nullish(),
  "stagesBefore": z.array(z.string()).describe(
    "The property to keep track of stages before current in the business process stage.",
  ).nullish(),
});

const BusinessProcessMappingItemInput = z.object({
  "logicAppResourceId": z.string().describe("The logic app resource id.")
    .nullish(),
  "workflowName": z.string().describe("The workflow name within the logic app.")
    .nullish(),
  "operationName": z.string().describe("The operation name.").nullish(),
  "operationType": z.string().describe(
    "The mapping item operation type of the business process.",
  ).nullish(),
});

const BusinessProcessIdentifierCreate: z.ZodType = z.object({
  "propertyName": z.string().nullish(),
  "propertyType": z.string().nullish(),
});

const BusinessProcessStageCreate: z.ZodType = z.object({
  "description": z.string().nullish(),
  "properties": z.record(z.string(), z.string().nullable()).nullish(),
  "stagesBefore": z.array(z.string()).nullish(),
});

const BusinessProcessMappingItemCreate: z.ZodType = z.object({
  "logicAppResourceId": z.string().nullish(),
  "workflowName": z.string().nullish(),
  "operationName": z.string().nullish(),
  "operationType": z.string().nullish(),
});

const BusinessProcessPropertiesCreate: z.ZodType = z.object({
  "description": z.string().nullish(),
  "tableName": z.string().nullish(),
  "trackingDataStoreReferenceName": z.string().nullish(),
  "identifier": BusinessProcessIdentifierCreate.nullish(),
  "businessProcessStages": z.record(
    z.string(),
    BusinessProcessStageCreate.nullable(),
  ).nullish(),
  "businessProcessMapping": z.record(
    z.string(),
    BusinessProcessMappingItemCreate.nullable(),
  ).nullish(),
});

const BusinessProcessIdentifierUpdate: z.ZodType = z.object({
  "propertyName": z.string().nullish(),
  "propertyType": z.string().nullish(),
});

const BusinessProcessStageUpdate: z.ZodType = z.object({
  "description": z.string().nullish(),
  "properties": z.record(z.string(), z.string().nullable()).nullish(),
  "stagesBefore": z.array(z.string()).nullish(),
});

const BusinessProcessMappingItemUpdate: z.ZodType = z.object({
  "logicAppResourceId": z.string().nullish(),
  "workflowName": z.string().nullish(),
  "operationName": z.string().nullish(),
  "operationType": z.string().nullish(),
});

const BusinessProcessUpdatePropertiesUpdate: z.ZodType = z.object({
  "description": z.string().nullish(),
  "tableName": z.string().nullish(),
  "trackingDataStoreReferenceName": z.string().nullish(),
  "identifier": BusinessProcessIdentifierUpdate.nullish(),
  "businessProcessStages": z.record(
    z.string(),
    BusinessProcessStageUpdate.nullable(),
  ).nullish(),
  "businessProcessMapping": z.record(
    z.string(),
    BusinessProcessMappingItemUpdate.nullable(),
  ).nullish(),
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

const BusinessProcessIdentifier = z.looseObject({
  "propertyName": z.string().describe(
    "The property name of the business process identifier.",
  ).nullish(),
  "propertyType": z.string().describe(
    "The property type of the business process identifier.",
  ).nullish(),
});

const BusinessProcessStage = z.looseObject({
  "description": z.string().describe("The description of the business stage.")
    .nullish(),
  "properties": z.record(z.string(), z.string().nullable()).describe(
    "The properties within the properties of the business process stage.",
  ).nullish(),
  "stagesBefore": z.array(z.string()).describe(
    "The property to keep track of stages before current in the business process stage.",
  ).nullish(),
});

const BusinessProcessMappingItem = z.looseObject({
  "logicAppResourceId": z.string().describe("The logic app resource id.")
    .nullish(),
  "workflowName": z.string().describe("The workflow name within the logic app.")
    .nullish(),
  "operationName": z.string().describe("The operation name.").nullish(),
  "operationType": z.string().describe(
    "The mapping item operation type of the business process.",
  ).nullish(),
});

const BusinessProcessProperties = z.looseObject({
  "provisioningState": z.string().describe("The status of the last operation.")
    .nullish(),
  "version": z.string().describe("The version of the business process.")
    .nullish(),
  "description": z.string().describe("The description of the business process.")
    .nullish(),
  "tableName": z.string().describe("The table name of the business process.")
    .nullish(),
  "trackingDataStoreReferenceName": z.string().describe(
    "The tracking data store reference name.",
  ).nullish(),
  "identifier": BusinessProcessIdentifier.describe(
    "The business process identifier.",
  ).nullish(),
  "businessProcessStages": z.record(z.string(), BusinessProcessStage.nullable())
    .describe("The business process stages.").nullish(),
  "businessProcessMapping": z.record(
    z.string(),
    BusinessProcessMappingItem.nullable(),
  ).describe("The business process mapping.").nullish(),
});

const BusinessProcess = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the resource").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": BusinessProcessProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": BusinessProcessPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": BusinessProcessUpdatePropertiesUpdate.nullish(),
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
  "spaceName": z.string().describe("Path parameter spaceName.").optional(),
  "applicationName": z.string().describe("Path parameter applicationName.")
    .optional(),
  "name": z.string().describe(
    "Name of the space-application-business-process (path parameter businessProcessName).",
  ).optional(),
  "properties": z.object({
    "description": z.string().describe(
      "The description of the business process.",
    ).nullish(),
    "tableName": z.string().describe("The table name of the business process.")
      .nullish(),
    "trackingDataStoreReferenceName": z.string().describe(
      "The tracking data store reference name.",
    ).nullish(),
    "identifier": BusinessProcessIdentifierInput.describe(
      "The business process identifier.",
    ).nullish(),
    "businessProcessStages": z.record(
      z.string(),
      BusinessProcessStageInput.nullable(),
    ).describe("The business process stages.").nullish(),
    "businessProcessMapping": z.record(
      z.string(),
      BusinessProcessMappingItemInput.nullable(),
    ).describe("The business process mapping.").nullish(),
  }).describe(
    "The resource-specific properties for this resource. Set at create; cannot change.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.IntegrationSpaces/spaces/applications/businessProcesses. Registered at `@swamp/azure/integrationspaces/space-application-business-process`. */
export const model = {
  type: "@swamp/azure/integrationspaces/space-application-business-process",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, spaceName, applicationName, name, properties",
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
        "Microsoft.IntegrationSpaces/spaces/applications/businessProcesses as last read from Azure",
      schema: BusinessProcess,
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
        "A space-application-business-process found by list, named from its ARM ID",
      schema: BusinessProcess,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the space-application-business-process, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a BusinessProcess",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the space-application-business-process is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update a BusinessProcess",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete a BusinessProcess",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List space-application-business-process resources; each is stored as an item named from its ARM ID. Operations: listByApplication.",
      arguments: z.object({
        listOperation: z.enum(["listByApplication"]).default(
          "listByApplication",
        )
          .describe("Which list operation to call"),
        "top": z.number().int().describe(
          "The number of result items to return.",
        ).optional(),
        "skip": z.number().int().describe("The number of result items to skip.")
          .optional(),
        "maxpagesize": z.number().int().describe(
          "The maximum number of result items per page.",
        ).optional(),
        "filter": z.string().describe(
          "Filter the result list using the given expression.",
        ).optional(),
        "select": z.array(z.string()).describe(
          "Select the specified fields to be included in the response.",
        ).optional(),
        "expand": z.array(z.string()).describe(
          "Expand the indicated resources into the response.",
        ).optional(),
        "orderby": z.array(z.string()).describe(
          "Expressions that specify the order of returned results.",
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
