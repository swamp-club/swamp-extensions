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

// Auto-generated extension model for @swamp/azure/securityinsights/incident-task
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.SecurityInsights/incidents/tasks.
 *
 * Describes incident task properties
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}/providers/Microsoft.SecurityInsights/incidents/{incidentId}/tasks/{incidentTaskId}",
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
      "2023-10-01-preview",
      "2023-09-01-preview",
      "2023-08-01-preview",
      "2023-07-01-preview",
      "2023-06-01-preview",
      "2023-05-01-preview",
      "2023-04-01-preview",
      "2023-03-01-preview",
      "2023-02-01-preview",
      "2022-12-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}/providers/Microsoft.SecurityInsights/incidents/{incidentId}/tasks/{incidentTaskId}",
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
      "2023-10-01-preview",
      "2023-09-01-preview",
      "2023-08-01-preview",
      "2023-07-01-preview",
      "2023-06-01-preview",
      "2023-05-01-preview",
      "2023-04-01-preview",
      "2023-03-01-preview",
      "2023-02-01-preview",
      "2022-12-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}/providers/Microsoft.SecurityInsights/incidents/{incidentId}/tasks/{incidentTaskId}",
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
      "2023-10-01-preview",
      "2023-09-01-preview",
      "2023-08-01-preview",
      "2023-07-01-preview",
      "2023-06-01-preview",
      "2023-05-01-preview",
      "2023-04-01-preview",
      "2023-03-01-preview",
      "2023-02-01-preview",
      "2022-12-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}/providers/Microsoft.SecurityInsights/incidents/{incidentId}/tasks",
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
      "2023-10-01-preview",
      "2023-09-01-preview",
      "2023-08-01-preview",
      "2023-07-01-preview",
      "2023-06-01-preview",
      "2023-05-01-preview",
      "2023-04-01-preview",
      "2023-03-01-preview",
      "2023-02-01-preview",
      "2022-12-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.SecurityInsights",
    "resourceType": "incidents/tasks",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}/providers/Microsoft.SecurityInsights/incidents/{incidentId}/tasks/{incidentTaskId}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "workspaceName": "workspaceName",
      "incidentId": "incidentId",
      "incidentTaskId": "name",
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
      "2023-10-01-preview",
      "2023-09-01-preview",
      "2023-08-01-preview",
      "2023-07-01-preview",
      "2023-06-01-preview",
      "2023-05-01-preview",
      "2023-04-01-preview",
      "2023-03-01-preview",
      "2023-02-01-preview",
      "2022-12-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-09-01",
        null,
      ],
      [
        "properties",
        "2024-03-01",
        null,
      ],
      [
        "properties.title",
        "2024-03-01",
        null,
      ],
      [
        "properties.description",
        "2024-03-01",
        null,
      ],
      [
        "properties.status",
        "2024-03-01",
        null,
      ],
      [
        "properties.createdBy",
        "2024-03-01",
        null,
      ],
      [
        "properties.createdBy.email",
        "2024-03-01",
        null,
      ],
      [
        "properties.createdBy.name",
        "2024-03-01",
        null,
      ],
      [
        "properties.createdBy.objectId",
        "2024-03-01",
        null,
      ],
      [
        "properties.createdBy.userPrincipalName",
        "2024-03-01",
        null,
      ],
      [
        "properties.lastModifiedBy",
        "2024-03-01",
        null,
      ],
      [
        "properties.lastModifiedBy.email",
        "2024-03-01",
        null,
      ],
      [
        "properties.lastModifiedBy.name",
        "2024-03-01",
        null,
      ],
      [
        "properties.lastModifiedBy.objectId",
        "2024-03-01",
        null,
      ],
      [
        "properties.lastModifiedBy.userPrincipalName",
        "2024-03-01",
        null,
      ],
      [
        "etag",
        "2024-03-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const ClientInfoInput = z.object({
  "email": z.string().describe("The email of the client.").nullish(),
  "name": z.string().describe("The name of the client.").nullish(),
  "objectId": z.string().describe("The object id of the client.").nullish(),
  "userPrincipalName": z.string().describe(
    "The user principal name of the client.",
  ).nullish(),
});

const IncidentTaskPropertiesInput = z.object({
  "title": z.string().describe("The title of the task"),
  "description": z.string().describe("The description of the task").nullish(),
  "status": z.string().describe(
    "The status of the task Known values: New, Completed.",
  ),
  "createdBy": ClientInfoInput.describe(
    "Information on the client (user or application) that made some action",
  ).nullish(),
  "lastModifiedBy": ClientInfoInput.describe(
    "Information on the client (user or application) that made some action",
  ).nullish(),
});

const ClientInfoCreate: z.ZodType = z.object({
  "email": z.string().nullish(),
  "name": z.string().nullish(),
  "objectId": z.string().nullish(),
  "userPrincipalName": z.string().nullish(),
});

const IncidentTaskPropertiesCreate: z.ZodType = z.object({
  "title": z.string().nullish(),
  "description": z.string().nullish(),
  "status": z.string().nullish(),
  "createdBy": ClientInfoCreate.nullish(),
  "lastModifiedBy": ClientInfoCreate.nullish(),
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

const ClientInfo = z.looseObject({
  "email": z.string().describe("The email of the client.").nullish(),
  "name": z.string().describe("The name of the client.").nullish(),
  "objectId": z.string().describe("The object id of the client.").nullish(),
  "userPrincipalName": z.string().describe(
    "The user principal name of the client.",
  ).nullish(),
});

const IncidentTaskProperties = z.looseObject({
  "title": z.string().describe("The title of the task").nullish(),
  "description": z.string().describe("The description of the task").nullish(),
  "status": z.string().describe("The status of the task").nullish(),
  "createdTimeUtc": z.string().describe("The time the task was created")
    .nullish(),
  "lastModifiedTimeUtc": z.string().describe(
    "The last time the task was updated",
  ).nullish(),
  "createdBy": ClientInfo.describe(
    "Information on the client (user or application) that made some action",
  ).nullish(),
  "lastModifiedBy": ClientInfo.describe(
    "Information on the client (user or application) that made some action",
  ).nullish(),
});

const IncidentTask = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Incident task ID").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": IncidentTaskProperties.describe(
    "Describes the properties of an incident task",
  ).nullish(),
  "etag": z.string().describe("Etag of the azure resource").nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": IncidentTaskPropertiesCreate.nullish(),
  "etag": z.string().nullish(),
});

const REQUIRED: string[] = ["properties"];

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
  "incidentId": z.string().describe("Path parameter incidentId.").optional(),
  "name": z.string().describe(
    "Name of the incident-task (path parameter incidentTaskId).",
  ).optional(),
  "properties": IncidentTaskPropertiesInput.describe(
    "Describes the properties of an incident task",
  ).nullish(),
  "etag": z.string().describe("Etag of the azure resource").nullish(),
});

/** Swamp extension model for Microsoft.SecurityInsights/incidents/tasks. Registered at `@swamp/azure/securityinsights/incident-task`. */
export const model = {
  type: "@swamp/azure/securityinsights/incident-task",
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
        "Microsoft.SecurityInsights/incidents/tasks as last read from Azure",
      schema: IncidentTask,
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
      description: "A incident-task found by list, named from its ARM ID",
      schema: IncidentTask,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the incident-task, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets an incident task.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the incident-task is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Delete the incident task.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List incident-task resources; each is stored as an item named from its ARM ID. Operations: list.",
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
