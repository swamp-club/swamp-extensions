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

// Auto-generated extension model for @swamp/azure/dbforpostgresql/flexible-server-configuration
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.DBforPostgreSQL/flexibleServers/configurations.
 *
 * Configuration (also known as server parameter).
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DBforPostgreSQL/flexibleServers/{serverName}/configurations/{configurationName}",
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
      "2022-01-20-preview",
      "2021-06-15-privatepreview",
      "2021-06-01-preview",
      "2021-06-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DBforPostgreSQL/flexibleServers/{serverName}/configurations/{configurationName}",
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
      "2022-01-20-preview",
      "2021-06-15-privatepreview",
      "2021-06-01-preview",
      "2021-06-01",
      "2021-04-10-privatepreview",
      "2020-02-14-privatepreview",
      "2020-02-14-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DBforPostgreSQL/flexibleServers/{serverName}/configurations/{configurationName}",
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
      "2022-01-20-preview",
      "2021-06-15-privatepreview",
      "2021-06-01-preview",
      "2021-06-01",
      "2021-04-10-privatepreview",
      "2020-02-14-privatepreview",
      "2020-02-14-preview",
    ],
  },
  "list:listByServer": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DBforPostgreSQL/flexibleServers/{serverName}/configurations",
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
      "2022-01-20-preview",
      "2021-06-15-privatepreview",
      "2021-06-01-preview",
      "2021-06-01",
      "2021-04-10-privatepreview",
      "2020-02-14-privatepreview",
      "2020-02-14-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.DBforPostgreSQL",
    "resourceType": "flexibleServers/configurations",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DBforPostgreSQL/flexibleServers/{serverName}/configurations/{configurationName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "serverName": "serverName",
      "configurationName": "name",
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
      "2022-01-20-preview",
      "2021-06-15-privatepreview",
      "2021-06-01-preview",
      "2021-06-01",
      "2021-04-10-privatepreview",
      "2020-02-14-privatepreview",
      "2020-02-14-preview",
    ],
    "fieldVersions": [
      [
        "properties",
        "2021-06-01",
        null,
      ],
      [
        "properties.value",
        "2021-06-01",
        null,
      ],
      [
        "properties.source",
        "2021-06-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const ConfigurationPropertiesInput = z.object({
  "value": z.string().describe(
    "Value of the configuration (also known as server parameter). Required to update the value assigned to a specific modifiable configuration.",
  ).nullish(),
  "source": z.string().describe(
    "Source of the value assigned to the configuration (also known as server parameter). Required to update the value assigned to a specific modifiable configuration.",
  ).nullish(),
});

const ConfigurationPropertiesCreate: z.ZodType = z.object({
  "value": z.string().nullish(),
  "source": z.string().nullish(),
});

const ConfigurationPropertiesUpdate: z.ZodType = z.object({
  "value": z.string().nullish(),
  "source": z.string().nullish(),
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

const ConfigurationProperties = z.looseObject({
  "value": z.string().describe(
    "Value of the configuration (also known as server parameter). Required to update the value assigned to a specific modifiable configuration.",
  ).nullish(),
  "description": z.string().describe(
    "Description of the configuration (also known as server parameter).",
  ).nullish(),
  "defaultValue": z.string().describe(
    "Value assigned by default to the configuration (also known as server parameter).",
  ).nullish(),
  "dataType": z.string().describe(
    "Data type of the configuration (also known as server parameter).",
  ).nullish(),
  "allowedValues": z.string().describe(
    "Allowed values of the configuration (also known as server parameter).",
  ).nullish(),
  "source": z.string().describe(
    "Source of the value assigned to the configuration (also known as server parameter). Required to update the value assigned to a specific modifiable configuration.",
  ).nullish(),
  "isDynamicConfig": z.boolean().describe(
    "Indicates if it's a dynamic (true) or static (false) configuration (also known as server parameter). Static server parameters require a server restart after changing the value assigned to them, for the change to take effect. Dynamic server parameters do not require a server restart after changing the value assigned to them, for the change to take effect.",
  ).nullish(),
  "isReadOnly": z.boolean().describe(
    "Indicates if it's a read-only (true) or modifiable (false) configuration (also known as server parameter).",
  ).nullish(),
  "isConfigPendingRestart": z.boolean().describe(
    "Indicates if the value assigned to the configuration (also known as server parameter) is pending a server restart for it to take effect.",
  ).nullish(),
  "unit": z.string().describe(
    "Units in which the configuration (also known as server parameter) value is expressed.",
  ).nullish(),
  "documentationLink": z.string().describe(
    "Link pointing to the documentation of the configuration (also known as server parameter).",
  ).nullish(),
});

const Configuration = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe(
    "Name of the configuration (also known as server parameter).",
  ).nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": ConfigurationProperties.describe(
    "Properties of a configuration (also known as server parameter).",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": ConfigurationPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": ConfigurationPropertiesUpdate.nullish(),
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
  "serverName": z.string().describe("Path parameter serverName.").optional(),
  "name": z.string().describe(
    "Name of the flexible-server-configuration (path parameter configurationName).",
  ).optional(),
  "properties": ConfigurationPropertiesInput.describe(
    "Properties of a configuration (also known as server parameter).",
  ).nullish(),
});

/** Swamp extension model for Microsoft.DBforPostgreSQL/flexibleServers/configurations. Registered at `@swamp/azure/dbforpostgresql/flexible-server-configuration`. */
export const model = {
  type: "@swamp/azure/dbforpostgresql/flexible-server-configuration",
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
        "Microsoft.DBforPostgreSQL/flexibleServers/configurations as last read from Azure",
      schema: Configuration,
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
        "A flexible-server-configuration found by list, named from its ARM ID",
      schema: Configuration,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the flexible-server-configuration, or converge it to the definition (PUT is idempotent).",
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
        "Gets information about a specific configuration (also known as server parameter) of a server.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the flexible-server-configuration is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "Updates the value assigned to a specific modifiable configuration (also known as server parameter) of a server.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    list: {
      description:
        "List flexible-server-configuration resources; each is stored as an item named from its ARM ID. Operations: listByServer.",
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
