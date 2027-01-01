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

// Auto-generated extension model for @swamp/azure/dbforpostgresql/flexible-server-administrator
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.DBforPostgreSQL/flexibleServers/administrators.
 *
 * Server administrator associated to a Microsoft Entra principal.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DBforPostgreSQL/flexibleServers/{serverName}/administrators/{objectId}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-10-01",
      "2026-07-01-preview",
      "2026-04-01-preview",
      "2026-01-01-preview",
      "2025-08-01",
      "2025-06-01-preview",
      "2025-01-01-preview",
      "2024-11-01-preview",
      "2024-08-01",
      "2024-03-01-preview",
      "2023-12-01-preview",
      "2023-06-01-preview",
      "2023-03-01-preview",
      "2022-12-01",
      "2022-03-08-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DBforPostgreSQL/flexibleServers/{serverName}/administrators/{objectId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01",
      "2026-07-01-preview",
      "2026-04-01-preview",
      "2026-01-01-preview",
      "2025-08-01",
      "2025-06-01-preview",
      "2025-01-01-preview",
      "2024-11-01-preview",
      "2024-08-01",
      "2024-03-01-preview",
      "2023-12-01-preview",
      "2023-06-01-preview",
      "2023-03-01-preview",
      "2022-12-01",
      "2022-03-08-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DBforPostgreSQL/flexibleServers/{serverName}/administrators/{objectId}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-10-01",
      "2026-07-01-preview",
      "2026-04-01-preview",
      "2026-01-01-preview",
      "2025-08-01",
      "2025-06-01-preview",
      "2025-01-01-preview",
      "2024-11-01-preview",
      "2024-08-01",
      "2024-03-01-preview",
      "2023-12-01-preview",
      "2023-06-01-preview",
      "2023-03-01-preview",
      "2022-12-01",
      "2022-03-08-preview",
    ],
  },
  "list:listByServer": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DBforPostgreSQL/flexibleServers/{serverName}/administrators",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01",
      "2026-07-01-preview",
      "2026-04-01-preview",
      "2026-01-01-preview",
      "2025-08-01",
      "2025-06-01-preview",
      "2025-01-01-preview",
      "2024-11-01-preview",
      "2024-08-01",
      "2024-03-01-preview",
      "2023-12-01-preview",
      "2023-06-01-preview",
      "2023-03-01-preview",
      "2022-12-01",
      "2022-03-08-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.DBforPostgreSQL",
    "resourceType": "flexibleServers/administrators",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DBforPostgreSQL/flexibleServers/{serverName}/administrators/{objectId}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "serverName": "serverName",
      "objectId": "name",
    },
    "knownApiVersions": [
      "2026-10-01",
      "2026-07-01-preview",
      "2026-04-01-preview",
      "2026-01-01-preview",
      "2025-08-01",
      "2025-06-01-preview",
      "2025-01-01-preview",
      "2024-11-01-preview",
      "2024-08-01",
      "2024-03-01-preview",
      "2023-12-01-preview",
      "2023-06-01-preview",
      "2023-03-01-preview",
      "2022-12-01",
      "2022-03-08-preview",
    ],
    "fieldVersions": [
      [
        "properties",
        "2022-12-01",
        null,
      ],
      [
        "properties.principalType",
        "2022-12-01",
        null,
      ],
      [
        "properties.principalName",
        "2022-12-01",
        null,
      ],
      [
        "properties.tenantId",
        "2022-12-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const AdministratorMicrosoftEntraPropertiesForAddInput = z.object({
  "principalType": z.string().describe(
    "Type of Microsoft Entra principal to which the server administrator is associated. Known values: Unknown, User, Group, ServicePrincipal.",
  ).nullish(),
  "principalName": z.string().describe("Name of the Microsoft Entra principal.")
    .nullish(),
  "tenantId": z.string().describe(
    "Identifier of the tenant in which the Microsoft Entra principal exists.",
  ).nullish(),
});

const AdministratorMicrosoftEntraPropertiesForAddCreate: z.ZodType = z.object({
  "principalType": z.string().nullish(),
  "principalName": z.string().nullish(),
  "tenantId": z.string().nullish(),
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

const AdministratorMicrosoftEntraProperties = z.looseObject({
  "principalType": z.string().describe(
    "Type of Microsoft Entra principal to which the server administrator is associated.",
  ).nullish(),
  "principalName": z.string().describe("Name of the Microsoft Entra principal.")
    .nullish(),
  "objectId": z.string().describe(
    "Object identifier of the Microsoft Entra principal.",
  ).nullish(),
  "tenantId": z.string().describe(
    "Identifier of the tenant in which the Microsoft Entra principal exists.",
  ).nullish(),
});

const AdministratorMicrosoftEntra = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe(
    "Object identifier of the Microsoft Entra principal.",
  ).nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": AdministratorMicrosoftEntraProperties.describe(
    "Properties of a server administrator associated to a Microsoft Entra principal.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": AdministratorMicrosoftEntraPropertiesForAddCreate.nullish(),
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
  "serverName": z.string().describe("Path parameter serverName.").optional(),
  "name": z.string().describe(
    "Name of the flexible-server-administrator (path parameter objectId).",
  ).optional(),
  "properties": AdministratorMicrosoftEntraPropertiesForAddInput.describe(
    "Properties of the server administrator associated to a Microsoft Entra principal.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.DBforPostgreSQL/flexibleServers/administrators. Registered at `@swamp/azure/dbforpostgresql/flexible-server-administrator`. */
export const model = {
  type: "@swamp/azure/dbforpostgresql/flexible-server-administrator",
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
        "Microsoft.DBforPostgreSQL/flexibleServers/administrators as last read from Azure",
      schema: AdministratorMicrosoftEntra,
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
        "A flexible-server-administrator found by list, named from its ARM ID",
      schema: AdministratorMicrosoftEntra,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the flexible-server-administrator, or converge it to the definition (PUT is idempotent).",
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
      description:
        "Gets information about a server administrator associated to a Microsoft Entra principal.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the flexible-server-administrator is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description:
        "Deletes an existing server administrator associated to a Microsoft Entra principal.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List flexible-server-administrator resources; each is stored as an item named from its ARM ID. Operations: listByServer.",
      arguments: z.object({
        listOperation: z.enum(["listByServer"]).default("listByServer")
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
