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

// Auto-generated extension model for @swamp/azure/sql/location-instance-failover-group
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Sql/locations/instanceFailoverGroups.
 *
 * An instance failover group.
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
  runAction,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/locations/{locationName}/instanceFailoverGroups/{failoverGroupName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01-preview",
      "2026-08-01-preview",
      "2025-08-01-preview",
      "2025-02-01-preview",
      "2025-01-01",
      "2024-11-01-preview",
      "2024-05-01-preview",
      "2023-08-01-preview",
      "2023-08-01",
      "2023-05-01-preview",
      "2023-02-01-preview",
      "2022-11-01-preview",
      "2022-08-01-preview",
      "2022-05-01-preview",
      "2022-02-01-preview",
      "2021-11-01-preview",
      "2021-11-01",
      "2021-08-01-preview",
      "2021-05-01-preview",
      "2021-02-01-preview",
      "2020-11-01-preview",
      "2020-08-01-preview",
      "2020-02-02-preview",
      "2017-10-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/locations/{locationName}/instanceFailoverGroups/{failoverGroupName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01-preview",
      "2026-08-01-preview",
      "2025-08-01-preview",
      "2025-02-01-preview",
      "2025-01-01",
      "2024-11-01-preview",
      "2024-05-01-preview",
      "2023-08-01-preview",
      "2023-08-01",
      "2023-05-01-preview",
      "2023-02-01-preview",
      "2022-11-01-preview",
      "2022-08-01-preview",
      "2022-05-01-preview",
      "2022-02-01-preview",
      "2021-11-01-preview",
      "2021-11-01",
      "2021-08-01-preview",
      "2021-05-01-preview",
      "2021-02-01-preview",
      "2020-11-01-preview",
      "2020-08-01-preview",
      "2020-02-02-preview",
      "2017-10-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/locations/{locationName}/instanceFailoverGroups/{failoverGroupName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-11-01-preview",
      "2026-08-01-preview",
      "2025-08-01-preview",
      "2025-02-01-preview",
      "2025-01-01",
      "2024-11-01-preview",
      "2024-05-01-preview",
      "2023-08-01-preview",
      "2023-08-01",
      "2023-05-01-preview",
      "2023-02-01-preview",
      "2022-11-01-preview",
      "2022-08-01-preview",
      "2022-05-01-preview",
      "2022-02-01-preview",
      "2021-11-01-preview",
      "2021-11-01",
      "2021-08-01-preview",
      "2021-05-01-preview",
      "2021-02-01-preview",
      "2020-11-01-preview",
      "2020-08-01-preview",
      "2020-02-02-preview",
      "2017-10-01-preview",
    ],
  },
  "list:listByLocation": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/locations/{locationName}/instanceFailoverGroups",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01-preview",
      "2026-08-01-preview",
      "2025-08-01-preview",
      "2025-02-01-preview",
      "2025-01-01",
      "2024-11-01-preview",
      "2024-05-01-preview",
      "2023-08-01-preview",
      "2023-08-01",
      "2023-05-01-preview",
      "2023-02-01-preview",
      "2022-11-01-preview",
      "2022-08-01-preview",
      "2022-05-01-preview",
      "2022-02-01-preview",
      "2021-11-01-preview",
      "2021-11-01",
      "2021-08-01-preview",
      "2021-05-01-preview",
      "2021-02-01-preview",
      "2020-11-01-preview",
      "2020-08-01-preview",
      "2020-02-02-preview",
      "2017-10-01-preview",
    ],
  },
  "failover": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/locations/{locationName}/instanceFailoverGroups/{failoverGroupName}/failover",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01-preview",
      "2026-08-01-preview",
      "2025-08-01-preview",
      "2025-02-01-preview",
      "2025-01-01",
      "2024-11-01-preview",
      "2024-05-01-preview",
      "2023-08-01-preview",
      "2023-08-01",
      "2023-05-01-preview",
      "2023-02-01-preview",
      "2022-11-01-preview",
      "2022-08-01-preview",
      "2022-05-01-preview",
      "2022-02-01-preview",
      "2021-11-01-preview",
      "2021-11-01",
      "2021-08-01-preview",
      "2021-05-01-preview",
      "2021-02-01-preview",
      "2020-11-01-preview",
      "2020-08-01-preview",
      "2020-02-02-preview",
      "2017-10-01-preview",
    ],
  },
  "forceFailoverAllowDataLoss": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/locations/{locationName}/instanceFailoverGroups/{failoverGroupName}/forceFailoverAllowDataLoss",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01-preview",
      "2026-08-01-preview",
      "2025-08-01-preview",
      "2025-02-01-preview",
      "2025-01-01",
      "2024-11-01-preview",
      "2024-05-01-preview",
      "2023-08-01-preview",
      "2023-08-01",
      "2023-05-01-preview",
      "2023-02-01-preview",
      "2022-11-01-preview",
      "2022-08-01-preview",
      "2022-05-01-preview",
      "2022-02-01-preview",
      "2021-11-01-preview",
      "2021-11-01",
      "2021-08-01-preview",
      "2021-05-01-preview",
      "2021-02-01-preview",
      "2020-11-01-preview",
      "2020-08-01-preview",
      "2020-02-02-preview",
      "2017-10-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Sql",
    "resourceType": "locations/instanceFailoverGroups",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/locations/{locationName}/instanceFailoverGroups/{failoverGroupName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "locationName": "locationName",
      "failoverGroupName": "name",
    },
    "knownApiVersions": [
      "2026-11-01-preview",
      "2026-08-01-preview",
      "2025-08-01-preview",
      "2025-02-01-preview",
      "2025-01-01",
      "2024-11-01-preview",
      "2024-05-01-preview",
      "2023-08-01-preview",
      "2023-08-01",
      "2023-05-01-preview",
      "2023-02-01-preview",
      "2022-11-01-preview",
      "2022-08-01-preview",
      "2022-05-01-preview",
      "2022-02-01-preview",
      "2021-11-01-preview",
      "2021-11-01",
      "2021-08-01-preview",
      "2021-05-01-preview",
      "2021-02-01-preview",
      "2020-11-01-preview",
      "2020-08-01-preview",
      "2020-02-02-preview",
      "2017-10-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-01-01",
        null,
      ],
      [
        "properties",
        "2021-11-01",
        null,
      ],
      [
        "properties.secondaryType",
        "2023-08-01",
        null,
      ],
      [
        "properties.readWriteEndpoint",
        "2021-11-01",
        null,
      ],
      [
        "properties.readWriteEndpoint.failoverPolicy",
        "2021-11-01",
        null,
      ],
      [
        "properties.readWriteEndpoint.failoverWithDataLossGracePeriodMinutes",
        "2021-11-01",
        null,
      ],
      [
        "properties.readOnlyEndpoint",
        "2021-11-01",
        null,
      ],
      [
        "properties.readOnlyEndpoint.failoverPolicy",
        "2021-11-01",
        null,
      ],
      [
        "properties.partnerRegions",
        "2021-11-01",
        null,
      ],
      [
        "properties.partnerRegions[].location",
        "2021-11-01",
        null,
      ],
      [
        "properties.managedInstancePairs",
        "2021-11-01",
        null,
      ],
      [
        "properties.managedInstancePairs[].primaryManagedInstanceId",
        "2021-11-01",
        null,
      ],
      [
        "properties.managedInstancePairs[].partnerManagedInstanceId",
        "2021-11-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const InstanceFailoverGroupReadWriteEndpointInput = z.object({
  "failoverPolicy": z.string().describe(
    "Failover policy of the read-write endpoint for the failover group. If failoverPolicy is Automatic then failoverWithDataLossGracePeriodMinutes is required. Known values: Manual, Automatic.",
  ),
  "failoverWithDataLossGracePeriodMinutes": z.number().int().describe(
    "Grace period before failover with data loss is attempted for the read-write endpoint. If failoverPolicy is Automatic then failoverWithDataLossGracePeriodMinutes is required.",
  ).nullish(),
});

const InstanceFailoverGroupReadOnlyEndpointInput = z.object({
  "failoverPolicy": z.string().describe(
    "Failover policy of the read-only endpoint for the failover group. Known values: Disabled, Enabled.",
  ).nullish(),
});

const PartnerRegionInfoInput = z.object({
  "location": z.string().describe(
    "Geo location of the partner managed instances.",
  ).nullish(),
});

const ManagedInstancePairInfoInput = z.object({
  "primaryManagedInstanceId": z.string().describe(
    "Id of Primary Managed Instance in pair.",
  ).nullish(),
  "partnerManagedInstanceId": z.string().describe(
    "Id of Partner Managed Instance in pair.",
  ).nullish(),
});

const InstanceFailoverGroupPropertiesInput = z.object({
  "secondaryType": z.string().describe(
    "Type of the geo-secondary instance. Set 'Standby' if the instance is used as a DR option only. Known values: Geo, Standby.",
  ).nullish(),
  "readWriteEndpoint": InstanceFailoverGroupReadWriteEndpointInput.describe(
    "Read-write endpoint of the failover group instance.",
  ),
  "readOnlyEndpoint": InstanceFailoverGroupReadOnlyEndpointInput.describe(
    "Read-only endpoint of the failover group instance.",
  ).nullish(),
  "partnerRegions": z.array(PartnerRegionInfoInput).describe(
    "Partner region information for the failover group. Set at create; cannot change.",
  ),
  "managedInstancePairs": z.array(ManagedInstancePairInfoInput).describe(
    "List of managed instance pairs in the failover group.",
  ),
});

const InstanceFailoverGroupReadWriteEndpointCreate: z.ZodType = z.object({
  "failoverPolicy": z.string().nullish(),
  "failoverWithDataLossGracePeriodMinutes": z.number().int().nullish(),
});

const InstanceFailoverGroupReadOnlyEndpointCreate: z.ZodType = z.object({
  "failoverPolicy": z.string().nullish(),
});

const PartnerRegionInfoCreate: z.ZodType = z.object({
  "location": z.string().nullish(),
});

const ManagedInstancePairInfoCreate: z.ZodType = z.object({
  "primaryManagedInstanceId": z.string().nullish(),
  "partnerManagedInstanceId": z.string().nullish(),
});

const InstanceFailoverGroupPropertiesCreate: z.ZodType = z.object({
  "secondaryType": z.string().nullish(),
  "readWriteEndpoint": InstanceFailoverGroupReadWriteEndpointCreate.nullish(),
  "readOnlyEndpoint": InstanceFailoverGroupReadOnlyEndpointCreate.nullish(),
  "partnerRegions": z.array(PartnerRegionInfoCreate).nullish(),
  "managedInstancePairs": z.array(ManagedInstancePairInfoCreate).nullish(),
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

const InstanceFailoverGroupReadWriteEndpoint = z.looseObject({
  "failoverPolicy": z.string().describe(
    "Failover policy of the read-write endpoint for the failover group. If failoverPolicy is Automatic then failoverWithDataLossGracePeriodMinutes is required.",
  ).nullish(),
  "failoverWithDataLossGracePeriodMinutes": z.number().int().describe(
    "Grace period before failover with data loss is attempted for the read-write endpoint. If failoverPolicy is Automatic then failoverWithDataLossGracePeriodMinutes is required.",
  ).nullish(),
});

const InstanceFailoverGroupReadOnlyEndpoint = z.looseObject({
  "failoverPolicy": z.string().describe(
    "Failover policy of the read-only endpoint for the failover group.",
  ).nullish(),
});

const PartnerRegionInfo = z.looseObject({
  "location": z.string().describe(
    "Geo location of the partner managed instances.",
  ).nullish(),
  "replicationRole": z.string().describe(
    "Replication role of the partner managed instances.",
  ).nullish(),
});

const ManagedInstancePairInfo = z.looseObject({
  "primaryManagedInstanceId": z.string().describe(
    "Id of Primary Managed Instance in pair.",
  ).nullish(),
  "partnerManagedInstanceId": z.string().describe(
    "Id of Partner Managed Instance in pair.",
  ).nullish(),
});

const InstanceFailoverGroupProperties = z.looseObject({
  "secondaryType": z.string().describe(
    "Type of the geo-secondary instance. Set 'Standby' if the instance is used as a DR option only.",
  ).nullish(),
  "readWriteEndpoint": InstanceFailoverGroupReadWriteEndpoint.describe(
    "Read-write endpoint of the failover group instance.",
  ).nullish(),
  "readOnlyEndpoint": InstanceFailoverGroupReadOnlyEndpoint.describe(
    "Read-only endpoint of the failover group instance.",
  ).nullish(),
  "replicationRole": z.string().describe(
    "Local replication role of the failover group instance.",
  ).nullish(),
  "replicationState": z.string().describe(
    "Replication state of the failover group instance.",
  ).nullish(),
  "partnerRegions": z.array(PartnerRegionInfo).describe(
    "Partner region information for the failover group.",
  ).nullish(),
  "managedInstancePairs": z.array(ManagedInstancePairInfo).describe(
    "List of managed instance pairs in the failover group.",
  ).nullish(),
});

const InstanceFailoverGroup = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the failover group.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": InstanceFailoverGroupProperties.describe("Resource properties.")
    .nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": InstanceFailoverGroupPropertiesCreate.nullish(),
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
  "locationName": z.string().describe("Path parameter locationName.")
    .optional(),
  "name": z.string().describe(
    "Name of the location-instance-failover-group (path parameter failoverGroupName).",
  ).optional(),
  "properties": InstanceFailoverGroupPropertiesInput.describe(
    "Resource properties.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Sql/locations/instanceFailoverGroups. Registered at `@swamp/azure/sql/location-instance-failover-group`. */
export const model = {
  type: "@swamp/azure/sql/location-instance-failover-group",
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
        "Microsoft.Sql/locations/instanceFailoverGroups as last read from Azure",
      schema: InstanceFailoverGroup,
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
        "A location-instance-failover-group found by list, named from its ARM ID",
      schema: InstanceFailoverGroup,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the location-instance-failover-group, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets a failover group.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the location-instance-failover-group is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Deletes a failover group.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List location-instance-failover-group resources; each is stored as an item named from its ARM ID. Operations: listByLocation.",
      arguments: z.object({
        listOperation: z.enum(["listByLocation"]).default("listByLocation")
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
    "failover": {
      description:
        "Fails over from the current primary managed instance to this managed instance.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["failover"], "failover", args, true),
    },
    "forceFailoverAllowDataLoss": {
      description:
        "Fails over from the current primary managed instance to this managed instance. This operation might result in data loss.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["forceFailoverAllowDataLoss"],
          "forceFailoverAllowDataLoss",
          args,
          true,
        ),
    },
  },
};
