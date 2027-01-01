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

// Auto-generated extension model for @swamp/azure/kusto/cluster-database-principal-assignment
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Kusto/clusters/databases/principalAssignments.
 *
 * Class representing a database principal assignment.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Kusto/clusters/{clusterName}/databases/{databaseName}/principalAssignments/{principalAssignmentName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-02-14",
      "2024-04-13",
      "2023-08-15",
      "2023-05-02",
      "2022-12-29",
      "2022-11-11",
      "2022-07-07",
      "2022-02-01",
      "2021-08-27",
      "2021-01-01",
      "2020-09-18",
      "2020-06-14",
      "2020-02-15",
      "2019-11-09",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Kusto/clusters/{clusterName}/databases/{databaseName}/principalAssignments/{principalAssignmentName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-02-14",
      "2024-04-13",
      "2023-08-15",
      "2023-05-02",
      "2022-12-29",
      "2022-11-11",
      "2022-07-07",
      "2022-02-01",
      "2021-08-27",
      "2021-01-01",
      "2020-09-18",
      "2020-06-14",
      "2020-02-15",
      "2019-11-09",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Kusto/clusters/{clusterName}/databases/{databaseName}/principalAssignments/{principalAssignmentName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2025-02-14",
      "2024-04-13",
      "2023-08-15",
      "2023-05-02",
      "2022-12-29",
      "2022-11-11",
      "2022-07-07",
      "2022-02-01",
      "2021-08-27",
      "2021-01-01",
      "2020-09-18",
      "2020-06-14",
      "2020-02-15",
      "2019-11-09",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Kusto/clusters/{clusterName}/databases/{databaseName}/principalAssignments",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-02-14",
      "2024-04-13",
      "2023-08-15",
      "2023-05-02",
      "2022-12-29",
      "2022-11-11",
      "2022-07-07",
      "2022-02-01",
      "2021-08-27",
      "2021-01-01",
      "2020-09-18",
      "2020-06-14",
      "2020-02-15",
      "2019-11-09",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Kusto",
    "resourceType": "clusters/databases/principalAssignments",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Kusto/clusters/{clusterName}/databases/{databaseName}/principalAssignments/{principalAssignmentName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "clusterName": "clusterName",
      "databaseName": "databaseName",
      "principalAssignmentName": "name",
    },
    "knownApiVersions": [
      "2025-02-14",
      "2024-04-13",
      "2023-08-15",
      "2023-05-02",
      "2022-12-29",
      "2022-11-11",
      "2022-07-07",
      "2022-02-01",
      "2021-08-27",
      "2021-01-01",
      "2020-09-18",
      "2020-06-14",
      "2020-02-15",
      "2019-11-09",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-02-14",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const DatabasePrincipalPropertiesInput = z.object({
  "principalId": z.string().describe(
    "The principal ID assigned to the database principal. It can be a user email, application ID, or security group name.",
  ),
  "role": z.string().describe(
    "Database principal role. Known values: Admin, Ingestor, Monitor, User, UnrestrictedViewer, Viewer.",
  ),
  "tenantId": z.string().describe("The tenant id of the principal").nullish(),
  "principalType": z.string().describe(
    "Principal type. Known values: App, Group, User.",
  ),
});

const DatabasePrincipalPropertiesCreate: z.ZodType = z.object({
  "principalId": z.string().nullish(),
  "role": z.string().nullish(),
  "tenantId": z.string().nullish(),
  "principalType": z.string().nullish(),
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

const DatabasePrincipalProperties = z.looseObject({
  "principalId": z.string().describe(
    "The principal ID assigned to the database principal. It can be a user email, application ID, or security group name.",
  ).nullish(),
  "role": z.string().describe("Database principal role.").nullish(),
  "tenantId": z.string().describe("The tenant id of the principal").nullish(),
  "principalType": z.string().describe("Principal type.").nullish(),
  "tenantName": z.string().describe("The tenant name of the principal")
    .nullish(),
  "principalName": z.string().describe("The principal name").nullish(),
  "provisioningState": z.string().describe(
    "The provisioned state of the resource.",
  ).nullish(),
  "aadObjectId": z.string().describe(
    "The service principal object id in AAD (Azure active directory)",
  ).nullish(),
});

const DatabasePrincipalAssignment = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the Kusto principalAssignment.")
    .nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": DatabasePrincipalProperties.describe("The database principal.")
    .nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": DatabasePrincipalPropertiesCreate.nullish(),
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
  "clusterName": z.string().describe("Path parameter clusterName.").optional(),
  "databaseName": z.string().describe("Path parameter databaseName.")
    .optional(),
  "name": z.string().describe(
    "Name of the cluster-database-principal-assignment (path parameter principalAssignmentName).",
  ).optional(),
  "properties": DatabasePrincipalPropertiesInput.describe(
    "The database principal.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Kusto/clusters/databases/principalAssignments. Registered at `@swamp/azure/kusto/cluster-database-principal-assignment`. */
export const model = {
  type: "@swamp/azure/kusto/cluster-database-principal-assignment",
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
        "Microsoft.Kusto/clusters/databases/principalAssignments as last read from Azure",
      schema: DatabasePrincipalAssignment,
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
        "A cluster-database-principal-assignment found by list, named from its ARM ID",
      schema: DatabasePrincipalAssignment,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the cluster-database-principal-assignment, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets a Kusto cluster database principalAssignment.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the cluster-database-principal-assignment is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Deletes a Kusto principalAssignment.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List cluster-database-principal-assignment resources; each is stored as an item named from its ARM ID. Operations: list.",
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
