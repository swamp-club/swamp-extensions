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

// Auto-generated extension model for @swamp/azure/eventgrid/topic-type
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.EventGrid/topicTypes.
 *
 * Properties of a topic type info.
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
  runAction,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "get": {
    "verb": "GET",
    "path": "/providers/Microsoft.EventGrid/topicTypes/{topicTypeName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-15-preview",
      "2025-11-15-preview",
      "2025-07-15-preview",
      "2025-04-01-preview",
      "2025-02-15",
      "2024-12-15-preview",
      "2024-06-01-preview",
      "2023-12-15-preview",
      "2023-06-01-preview",
      "2022-06-15",
      "2021-12-01",
      "2021-10-15-preview",
      "2021-06-01-preview",
      "2020-10-15-preview",
      "2020-06-01",
      "2020-04-01-preview",
      "2020-01-01-preview",
      "2019-06-01",
      "2019-02-01-preview",
      "2019-01-01",
      "2018-09-15-preview",
      "2018-05-01-preview",
      "2018-01-01",
      "2017-09-15-preview",
      "2017-06-15-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path": "/providers/Microsoft.EventGrid/topicTypes",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-15-preview",
      "2025-11-15-preview",
      "2025-07-15-preview",
      "2025-04-01-preview",
      "2025-02-15",
      "2024-12-15-preview",
      "2024-06-01-preview",
      "2023-12-15-preview",
      "2023-06-01-preview",
      "2022-06-15",
      "2021-12-01",
      "2021-10-15-preview",
      "2021-06-01-preview",
      "2020-10-15-preview",
      "2020-06-01",
      "2020-04-01-preview",
      "2020-01-01-preview",
      "2019-06-01",
      "2019-02-01-preview",
      "2019-01-01",
      "2018-09-15-preview",
      "2018-05-01-preview",
      "2018-01-01",
      "2017-09-15-preview",
      "2017-06-15-preview",
    ],
  },
  "listEventTypes": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.EventGrid/topicTypes/{topicTypeName}/eventTypes",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-15-preview",
      "2025-11-15-preview",
      "2025-07-15-preview",
      "2025-04-01-preview",
      "2025-02-15",
      "2024-12-15-preview",
      "2024-06-01-preview",
      "2023-12-15-preview",
      "2023-06-01-preview",
      "2022-06-15",
      "2021-12-01",
      "2021-10-15-preview",
      "2021-06-01-preview",
      "2020-10-15-preview",
      "2020-06-01",
      "2020-04-01-preview",
      "2020-01-01-preview",
      "2019-06-01",
      "2019-02-01-preview",
      "2019-01-01",
      "2018-09-15-preview",
      "2018-05-01-preview",
      "2018-01-01",
      "2017-09-15-preview",
      "2017-06-15-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.EventGrid",
    "resourceType": "topicTypes",
    "instancePath": "/providers/Microsoft.EventGrid/topicTypes/{topicTypeName}",
    "pathParams": {
      "topicTypeName": "name",
    },
    "knownApiVersions": [
      "2026-06-15-preview",
      "2025-11-15-preview",
      "2025-07-15-preview",
      "2025-04-01-preview",
      "2025-02-15",
      "2024-12-15-preview",
      "2024-06-01-preview",
      "2023-12-15-preview",
      "2023-06-01-preview",
      "2022-06-15",
      "2021-12-01",
      "2021-10-15-preview",
      "2021-06-01-preview",
      "2020-10-15-preview",
      "2020-06-01",
      "2020-04-01-preview",
      "2020-01-01-preview",
      "2019-06-01",
      "2019-02-01-preview",
      "2019-01-01",
      "2018-09-15-preview",
      "2018-05-01-preview",
      "2018-01-01",
      "2017-09-15-preview",
      "2017-06-15-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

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

const TopicTypeAdditionalEnforcedPermission = z.looseObject({
  "permissionName": z.string().nullish(),
  "isDataAction": z.boolean().nullish(),
});

const TopicTypeProperties = z.looseObject({
  "provider": z.string().describe(
    "Namespace of the provider of the topic type.",
  ).nullish(),
  "displayName": z.string().describe("Display Name for the topic type.")
    .nullish(),
  "description": z.string().describe("Description of the topic type.")
    .nullish(),
  "resourceRegionType": z.string().describe("Region type of the resource.")
    .nullish(),
  "provisioningState": z.string().describe(
    "Provisioning state of the topic type.",
  ).nullish(),
  "supportedLocations": z.array(z.string()).describe(
    "List of locations supported by this topic type.",
  ).nullish(),
  "sourceResourceFormat": z.string().describe("Source resource format.")
    .nullish(),
  "supportedScopesForSource": z.array(z.string()).describe(
    "Supported source scopes.",
  ).nullish(),
  "areRegionalAndGlobalSourcesSupported": z.boolean().describe(
    "Flag to indicate that a topic type can support both regional or global system topics.",
  ).nullish(),
  "additionalEnforcedPermissions": z.array(
    TopicTypeAdditionalEnforcedPermission,
  ).describe(
    "Permissions which are enforced for creating and updating system topics of this this topic type.",
  ).nullish(),
});

const TopicTypeInfo = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Name of the topic type.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": TopicTypeProperties.describe(
    "Properties of the topic type info",
  ).nullish(),
});

const GlobalArgsSchema = z.object({
  accessToken: z.string().meta({ sensitive: true }).describe(
    "ARM bearer token; overrides AZURE_ACCESS_TOKEN. Wire with a vault.get(...) expression.",
  ).optional(),
  endpoint: z.string().describe(
    "ARM endpoint; selects the cloud and so the API version. Defaults to AZURE_ARM_ENDPOINT, AZURE_RESOURCE_MANAGER_ENDPOINT, then https://management.azure.com.",
  ).optional(),
  "name": z.string().describe(
    "Name of the topic-type (path parameter topicTypeName).",
  ).optional(),
});

/** Swamp extension model for Microsoft.EventGrid/topicTypes. Registered at `@swamp/azure/eventgrid/topic-type`. */
export const model = {
  type: "@swamp/azure/eventgrid/topic-type",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description: "Added: name",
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
      description: "Microsoft.EventGrid/topicTypes as last read from Azure",
      schema: TopicTypeInfo,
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
      description: "A topic-type found by list, named from its ARM ID",
      schema: TopicTypeInfo,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description: "Get information about a topic type.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the topic-type is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List topic-type resources; each is stored as an item named from its ARM ID. Operations: list.",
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
    "listEventTypes": {
      description: "List event types for a topic type.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listEventTypes"],
          "listEventTypes",
          args,
          false,
        ),
    },
  },
};
