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

// Auto-generated extension model for @swamp/azure/dbforpostgresql/server-groupsv2-configuration
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.DBforPostgreSQL/serverGroupsv2/configurations.
 *
 * Represents configuration details for coordinator and node.
 *
 * One definition manages one resource; identity and desired state are global
 * arguments. The API version is chosen at run time from the target cloud.
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";
import {
  type BodySpec,
  listResources,
  type ModelContext,
  type OpDescriptor,
  patchResource,
  readState,
  type ResourceDescriptor,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DBforPostgreSQL/serverGroupsv2/{clusterName}/configurations/{configurationName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-03-02-preview",
      "2022-11-08",
      "2020-10-05-privatepreview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DBForPostgreSql/serverGroupsv2/{serverGroupName}/configurations/{configurationName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2020-10-05-privatepreview",
    ],
    "pathArgs": {
      "serverGroupName": "clusterName",
    },
  },
  "list:listByCluster": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DBforPostgreSQL/serverGroupsv2/{clusterName}/configurations",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-03-02-preview",
      "2022-11-08",
      "2020-10-05-privatepreview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.DBforPostgreSQL",
    "resourceType": "serverGroupsv2/configurations",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DBforPostgreSQL/serverGroupsv2/{clusterName}/configurations/{configurationName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "clusterName": "clusterName",
      "configurationName": "name",
    },
    "knownApiVersions": [
      "2023-03-02-preview",
      "2022-11-08",
      "2020-10-05-privatepreview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const ServerRoleGroupConfigurationInput = z.object({
  "role": z.string().describe(
    "The role of servers in the server role group. Known values: Coordinator, Worker.",
  ),
  "value": z.string().describe("Value of the configuration."),
});

const ServerGroupConfigurationPropertiesInput = z.object({
  "serverRoleGroupConfigurations": z.array(ServerRoleGroupConfigurationInput)
    .describe("The list of server role group configuration values."),
});

const ServerRoleGroupConfigurationUpdate: z.ZodType = z.object({
  "role": z.string().nullish(),
  "value": z.string().nullish(),
});

const ServerGroupConfigurationPropertiesUpdate: z.ZodType = z.object({
  "serverRoleGroupConfigurations": z.array(ServerRoleGroupConfigurationUpdate)
    .nullish(),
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

const ServerRoleGroupConfiguration = z.looseObject({
  "role": z.string().describe("The role of servers in the server role group.")
    .nullish(),
  "value": z.string().describe("Value of the configuration.").nullish(),
  "defaultValue": z.string().describe("Default value of the configuration.")
    .nullish(),
  "source": z.string().describe("Source of the configuration.").nullish(),
});

const ConfigurationProperties = z.looseObject({
  "description": z.string().describe("Description of the configuration.")
    .nullish(),
  "dataType": z.string().describe("Data type of the configuration.").nullish(),
  "allowedValues": z.string().describe("Allowed values of the configuration.")
    .nullish(),
  "requiresRestart": z.boolean().describe(
    "If configuration change requires restart.",
  ).nullish(),
  "serverRoleGroupConfigurations": z.array(ServerRoleGroupConfiguration)
    .describe("The list of server role group configuration values.").nullish(),
  "provisioningState": z.string().describe(
    "Provisioning state of the configuration",
  ).nullish(),
});

const Configuration = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the cluster configuration.")
    .nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": ConfigurationProperties.describe(
    "The properties of configuration.",
  ).nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": ServerGroupConfigurationPropertiesUpdate.nullish(),
});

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
  "clusterName": z.string().describe("Path parameter clusterName.").optional(),
  "name": z.string().describe(
    "Name of the server-groupsv2-configuration (path parameter configurationName).",
  ).optional(),
  "properties": ServerGroupConfigurationPropertiesInput.describe(
    "The properties of server group configuration.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.DBforPostgreSQL/serverGroupsv2/configurations. Registered at `@swamp/azure/dbforpostgresql/server-groupsv2-configuration`. */
export const model = {
  type: "@swamp/azure/dbforpostgresql/server-groupsv2-configuration",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, clusterName, name",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.19.1",
      description: "Added: properties. Methods added: update",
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
        "Microsoft.DBforPostgreSQL/serverGroupsv2/configurations as last read from Azure",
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
        "A server-groupsv2-configuration found by list, named from its ARM ID",
      schema: Configuration,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description:
        "Gets information of a configuration for coordinator and nodes.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the server-groupsv2-configuration is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "Updates configuration of server role groups in a server group",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    list: {
      description:
        "List server-groupsv2-configuration resources; each is stored as an item named from its ARM ID. Operations: listByCluster.",
      arguments: z.object({
        listOperation: z.enum(["listByCluster"]).default("listByCluster")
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
