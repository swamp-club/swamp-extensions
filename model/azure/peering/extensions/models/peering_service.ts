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

// Auto-generated extension model for @swamp/azure/peering/peering-service
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Peering/peeringServices.
 *
 * Peering Service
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Peering/peeringServices/{peeringServiceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-05-01",
      "2022-10-01",
      "2022-06-01",
      "2022-01-01",
      "2021-06-01",
      "2021-01-01",
      "2020-10-01",
      "2020-04-01",
      "2020-01-01-preview",
      "2019-09-01-preview",
      "2019-08-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Peering/peeringServices/{peeringServiceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-05-01",
      "2022-10-01",
      "2022-06-01",
      "2022-01-01",
      "2021-06-01",
      "2021-01-01",
      "2020-10-01",
      "2020-04-01",
      "2020-01-01-preview",
      "2019-09-01-preview",
      "2019-08-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Peering/peeringServices/{peeringServiceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-05-01",
      "2022-10-01",
      "2022-06-01",
      "2022-01-01",
      "2021-06-01",
      "2021-01-01",
      "2020-10-01",
      "2020-04-01",
      "2020-01-01-preview",
      "2019-09-01-preview",
      "2019-08-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Peering/peeringServices/{peeringServiceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2025-05-01",
      "2022-10-01",
      "2022-06-01",
      "2022-01-01",
      "2021-06-01",
      "2021-01-01",
      "2020-10-01",
      "2020-04-01",
      "2020-01-01-preview",
      "2019-09-01-preview",
      "2019-08-01-preview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Peering/peeringServices",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-05-01",
      "2022-10-01",
      "2022-06-01",
      "2022-01-01",
      "2021-06-01",
      "2021-01-01",
      "2020-10-01",
      "2020-04-01",
      "2020-01-01-preview",
      "2019-09-01-preview",
      "2019-08-01-preview",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Peering/peeringServices",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-05-01",
      "2022-10-01",
      "2022-06-01",
      "2022-01-01",
      "2021-06-01",
      "2021-01-01",
      "2020-10-01",
      "2020-04-01",
      "2020-01-01-preview",
      "2019-09-01-preview",
      "2019-08-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Peering",
    "resourceType": "peeringServices",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Peering/peeringServices/{peeringServiceName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "peeringServiceName": "name",
    },
    "knownApiVersions": [
      "2025-05-01",
      "2022-10-01",
      "2022-06-01",
      "2022-01-01",
      "2021-06-01",
      "2021-01-01",
      "2020-10-01",
      "2020-04-01",
      "2020-01-01-preview",
      "2019-09-01-preview",
      "2019-08-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-05-01",
        null,
      ],
      [
        "tags",
        "2020-04-01",
        null,
      ],
      [
        "location",
        "2020-04-01",
        null,
      ],
      [
        "properties",
        "2020-04-01",
        null,
      ],
      [
        "properties.peeringServiceLocation",
        "2020-04-01",
        null,
      ],
      [
        "properties.peeringServiceProvider",
        "2020-04-01",
        null,
      ],
      [
        "properties.providerPrimaryPeeringLocation",
        "2021-01-01",
        null,
      ],
      [
        "properties.providerBackupPeeringLocation",
        "2021-01-01",
        null,
      ],
      [
        "properties.logAnalyticsWorkspaceProperties",
        "2021-06-01",
        null,
      ],
      [
        "sku",
        "2020-04-01",
        null,
      ],
      [
        "sku.name",
        "2020-04-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const LogAnalyticsWorkspacePropertiesInput = z.object({});

const PeeringServicePropertiesInput = z.object({
  "peeringServiceLocation": z.string().describe(
    "The location (state/province) of the customer.",
  ).nullish(),
  "peeringServiceProvider": z.string().describe(
    "The name of the service provider.",
  ).nullish(),
  "providerPrimaryPeeringLocation": z.string().describe(
    "The primary peering (Microsoft/service provider) location to be used for customer traffic.",
  ).nullish(),
  "providerBackupPeeringLocation": z.string().describe(
    "The backup peering (Microsoft/service provider) location to be used for customer traffic.",
  ).nullish(),
  "logAnalyticsWorkspaceProperties": LogAnalyticsWorkspacePropertiesInput
    .describe("The Log Analytics Workspace Properties").nullish(),
});

const PeeringServiceSkuInput = z.object({
  "name": z.string().describe("The name of the peering service SKU.").nullish(),
});

const LogAnalyticsWorkspacePropertiesCreate: z.ZodType = z.object({});

const PeeringServicePropertiesCreate: z.ZodType = z.object({
  "peeringServiceLocation": z.string().nullish(),
  "peeringServiceProvider": z.string().nullish(),
  "providerPrimaryPeeringLocation": z.string().nullish(),
  "providerBackupPeeringLocation": z.string().nullish(),
  "logAnalyticsWorkspaceProperties": LogAnalyticsWorkspacePropertiesCreate
    .nullish(),
});

const PeeringServiceSkuCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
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

const LogAnalyticsWorkspaceProperties = z.looseObject({
  "workspaceID": z.string().describe("The Workspace ID.").nullish(),
  "key": z.string().describe("The Workspace Key.").nullish(),
  "connectedAgents": z.array(z.string()).describe(
    "The list of connected agents.",
  ).nullish(),
});

const PeeringServiceProperties = z.looseObject({
  "peeringServiceLocation": z.string().describe(
    "The location (state/province) of the customer.",
  ).nullish(),
  "peeringServiceProvider": z.string().describe(
    "The name of the service provider.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the resource.",
  ).nullish(),
  "providerPrimaryPeeringLocation": z.string().describe(
    "The primary peering (Microsoft/service provider) location to be used for customer traffic.",
  ).nullish(),
  "providerBackupPeeringLocation": z.string().describe(
    "The backup peering (Microsoft/service provider) location to be used for customer traffic.",
  ).nullish(),
  "logAnalyticsWorkspaceProperties": LogAnalyticsWorkspaceProperties.describe(
    "The Log Analytics Workspace Properties",
  ).nullish(),
});

const PeeringServiceSku = z.looseObject({
  "name": z.string().describe("The name of the peering service SKU.").nullish(),
});

const PeeringService = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the peering.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe("The geo-location where the resource lives")
    .nullish(),
  "properties": PeeringServiceProperties.describe(
    "The properties that define a peering service.",
  ).nullish(),
  "sku": PeeringServiceSku.describe(
    "The SKU that defines the type of the peering service.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": PeeringServicePropertiesCreate.nullish(),
  "sku": PeeringServiceSkuCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
});

const REQUIRED: string[] = ["location"];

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
  "name": z.string().describe(
    "Name of the peering-service (path parameter peeringServiceName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": PeeringServicePropertiesInput.describe(
    "The properties that define a peering service.",
  ).nullish(),
  "sku": PeeringServiceSkuInput.describe(
    "The SKU that defines the type of the peering service.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Peering/peeringServices. Registered at `@swamp/azure/peering/peering-service`. */
export const model = {
  type: "@swamp/azure/peering/peering-service",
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
      description: "Microsoft.Peering/peeringServices as last read from Azure",
      schema: PeeringService,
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
      description: "A peering-service found by list, named from its ARM ID",
      schema: PeeringService,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the peering-service, or converge it to the definition (PUT is idempotent).",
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
        "Gets an existing peering service with the specified name under the given subscription and resource group.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the peering-service is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "Updates tags for a peering service with the specified name under the given subscription and resource group.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description:
        "Deletes an existing peering service with the specified name under the given subscription and resource group.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List peering-service resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
      arguments: z.object({
        listOperation: z.enum(["listByResourceGroup", "listBySubscription"])
          .default("listByResourceGroup")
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
