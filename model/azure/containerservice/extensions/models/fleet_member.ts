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

// Auto-generated extension model for @swamp/azure/containerservice/fleet-member
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.ContainerService/fleets/members.
 *
 * A member of the Fleet. It contains a reference to an existing Kubernetes cluster on Azure.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerService/fleets/{fleetName}/members/{fleetMemberName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-02-preview",
      "2026-11-01",
      "2026-06-02-preview",
      "2026-06-01",
      "2026-03-02-preview",
      "2026-02-01-preview",
      "2025-08-01-preview",
      "2025-04-01-preview",
      "2025-03-01",
      "2024-05-02-preview",
      "2024-04-01",
      "2024-02-02-preview",
      "2023-10-15",
      "2023-08-15-preview",
      "2023-06-15-preview",
      "2023-03-15-preview",
      "2022-09-02-preview",
      "2022-07-02-preview",
      "2022-06-02-preview",
    ],
    "headers": [
      {
        "arg": "If-Match",
        "wire": "If-Match",
      },
      {
        "arg": "If-None-Match",
        "wire": "If-None-Match",
      },
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerService/fleets/{fleetName}/members/{fleetMemberName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-02-preview",
      "2026-11-01",
      "2026-06-02-preview",
      "2026-06-01",
      "2026-03-02-preview",
      "2026-02-01-preview",
      "2025-08-01-preview",
      "2025-04-01-preview",
      "2025-03-01",
      "2024-05-02-preview",
      "2024-04-01",
      "2024-02-02-preview",
      "2023-10-15",
      "2023-08-15-preview",
      "2023-06-15-preview",
      "2023-03-15-preview",
      "2022-09-02-preview",
      "2022-07-02-preview",
      "2022-06-02-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerService/fleets/{fleetName}/members/{fleetMemberName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-02-preview",
      "2026-11-01",
      "2026-06-02-preview",
      "2026-06-01",
      "2026-03-02-preview",
      "2026-02-01-preview",
      "2025-08-01-preview",
      "2025-04-01-preview",
      "2025-03-01",
      "2024-05-02-preview",
      "2024-04-01",
      "2024-02-02-preview",
      "2023-10-15",
      "2023-08-15-preview",
      "2023-06-15-preview",
      "2023-03-15-preview",
    ],
    "headers": [
      {
        "arg": "If-Match",
        "wire": "If-Match",
      },
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerService/fleets/{fleetName}/members/{fleetMemberName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-11-02-preview",
      "2026-11-01",
      "2026-06-02-preview",
      "2026-06-01",
      "2026-03-02-preview",
      "2026-02-01-preview",
      "2025-08-01-preview",
      "2025-04-01-preview",
      "2025-03-01",
      "2024-05-02-preview",
      "2024-04-01",
      "2024-02-02-preview",
      "2023-10-15",
      "2023-08-15-preview",
      "2023-06-15-preview",
      "2023-03-15-preview",
      "2022-09-02-preview",
      "2022-07-02-preview",
      "2022-06-02-preview",
    ],
    "headers": [
      {
        "arg": "If-Match",
        "wire": "If-Match",
      },
    ],
  },
  "list:listByFleet": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerService/fleets/{fleetName}/members",
    "lro": false,
    "query": [
      {
        "arg": "$top",
        "wire": "$top",
      },
      {
        "arg": "$skipToken",
        "wire": "$skipToken",
      },
      {
        "arg": "$filter",
        "wire": "$filter",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-02-preview",
      "2026-11-01",
      "2026-06-02-preview",
      "2026-06-01",
      "2026-03-02-preview",
      "2026-02-01-preview",
      "2025-08-01-preview",
      "2025-04-01-preview",
      "2025-03-01",
      "2024-05-02-preview",
      "2024-04-01",
      "2024-02-02-preview",
      "2023-10-15",
      "2023-08-15-preview",
      "2023-06-15-preview",
      "2023-03-15-preview",
      "2022-09-02-preview",
      "2022-07-02-preview",
      "2022-06-02-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.ContainerService",
    "resourceType": "fleets/members",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerService/fleets/{fleetName}/members/{fleetMemberName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "fleetName": "fleetName",
      "fleetMemberName": "name",
    },
    "knownApiVersions": [
      "2026-11-02-preview",
      "2026-11-01",
      "2026-06-02-preview",
      "2026-06-01",
      "2026-03-02-preview",
      "2026-02-01-preview",
      "2025-08-01-preview",
      "2025-04-01-preview",
      "2025-03-01",
      "2024-05-02-preview",
      "2024-04-01",
      "2024-02-02-preview",
      "2023-10-15",
      "2023-08-15-preview",
      "2023-06-15-preview",
      "2023-03-15-preview",
      "2022-09-02-preview",
      "2022-07-02-preview",
      "2022-06-02-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2023-10-15",
        null,
      ],
      [
        "properties",
        "2023-10-15",
        null,
      ],
      [
        "properties.clusterResourceId",
        "2023-10-15",
        null,
      ],
      [
        "properties.group",
        "2023-10-15",
        null,
      ],
      [
        "properties.labels",
        "2026-06-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const FleetMemberPropertiesCreate: z.ZodType = z.object({
  "clusterResourceId": z.string().nullish(),
  "group": z.string().nullish(),
  "labels": z.record(z.string(), z.string().nullable()).nullish(),
});

const ResourceUpdateModelPropertiesUpdate: z.ZodType = z.object({
  "group": z.string().nullish(),
  "labels": z.record(z.string(), z.string().nullable()).nullish(),
});

const SystemData: z.ZodType = z.looseObject({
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

const ErrorAdditionalInfo: z.ZodType = z.looseObject({
  "type": z.string().describe("The additional info type.").nullish(),
  "info": z.unknown().describe("The additional info.").nullish(),
});

const ErrorDetail: z.ZodType = z.looseObject({
  "code": z.string().describe("The error code.").nullish(),
  "message": z.string().describe("The error message.").nullish(),
  "target": z.string().describe("The error target.").nullish(),
  "details": z.array(z.lazy(() => ErrorDetail)).describe("The error details.")
    .nullish(),
  "additionalInfo": z.array(ErrorAdditionalInfo).describe(
    "The error additional info.",
  ).nullish(),
});

const FleetMemberStatus: z.ZodType = z.looseObject({
  "lastOperationId": z.string().describe(
    "The last operation ID for the fleet member",
  ).nullish(),
  "lastOperationError": ErrorDetail.describe(
    "The last operation error of the fleet member",
  ).nullish(),
});

const CiliumProperties: z.ZodType = z.looseObject({
  "id": z.number().int().describe(
    "Cilium requires each cluster to be assigned a unique numeric cluster id from 1 - 255. The id is managed by Fleet and cannot be set by the user.",
  ).nullish(),
  "name": z.string().describe(
    "Cilium requires each cluster to be assigned a unique human-readable name. The name is managed by Fleet, based on the Fleet Member name, and cannot be set by the user.",
  ).nullish(),
});

const MeshMemberStatus: z.ZodType = z.looseObject({
  "state": z.string().describe("The mesh member state.").nullish(),
  "lastUpdatedAt": z.string().describe("When the status was last updated.")
    .nullish(),
  "lastOperationId": z.string().describe(
    "The last operation ID that affected the mesh properties of the fleet member.",
  ).nullish(),
  "error": ErrorDetail.describe("The error affecting this member.").nullish(),
});

const MeshProperties: z.ZodType = z.looseObject({
  "ciliumProperties": CiliumProperties.describe(
    "The Cilium cluster properties.",
  ).nullish(),
  "status": MeshMemberStatus.describe("The status of the mesh member.")
    .nullish(),
  "clusterMeshProfileResourceId": z.string().describe(
    "Resource id of the cluster mesh profile associated with this mesh member.",
  ).nullish(),
});

const FleetMemberProperties: z.ZodType = z.looseObject({
  "clusterResourceId": z.string().describe(
    "The ARM resource id of the cluster that joins the Fleet. Must be a valid Azure resource id. e.g.: '/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerService/managedClusters/{clusterName}'.",
  ).nullish(),
  "group": z.string().describe(
    "The group this member belongs to for multi-cluster update management.",
  ).nullish(),
  "provisioningState": z.union([
    z.string(),
    z.string(),
    z.literal("Joining"),
    z.literal("Leaving"),
    z.literal("Updating"),
  ]).describe("The status of the last operation.").nullish(),
  "labels": z.record(z.string(), z.string().nullable()).describe(
    "The labels for the fleet member.",
  ).nullish(),
  "status": FleetMemberStatus.describe(
    "Status information of the last operation for fleet member.",
  ).nullish(),
  "meshProperties": MeshProperties.describe(
    "The Mesh Member Properties associated with this Fleet Member.",
  ).nullish(),
});

const FleetMember: z.ZodType = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the Fleet member resource.")
    .nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": FleetMemberProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
  "eTag": z.string().describe(
    "If eTag is provided in the response body, it may also be provided as a header per the normal etag convention.  Entity tags are used for comparing two or more entities from the same requested resource. HTTP/1.1 uses entity tags in the etag (section 14.19), If-Match (section 14.24), If-None-Match (section 14.26), and If-Range (section 14.27) header fields.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": FleetMemberPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": ResourceUpdateModelPropertiesUpdate.nullish(),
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
  "fleetName": z.string().describe("Path parameter fleetName.").optional(),
  "name": z.string().describe(
    "Name of the fleet-member (path parameter fleetMemberName).",
  ).optional(),
  "properties": z.object({
    "clusterResourceId": z.string().describe(
      "The ARM resource id of the cluster that joins the Fleet. Must be a valid Azure resource id. e.g.: '/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerService/managedClusters/{clusterName}'. Set at create; cannot change.",
    ).nullish(),
    "group": z.string().describe(
      "The group this member belongs to for multi-cluster update management.",
    ).nullish(),
    "labels": z.record(z.string(), z.string().nullable()).describe(
      "The labels for the fleet member.",
    ).nullish(),
  }).describe("The resource-specific properties for this resource.").nullish(),
});

/** Swamp extension model for Microsoft.ContainerService/fleets/members. Registered at `@swamp/azure/containerservice/fleet-member`. */
export const model = {
  type: "@swamp/azure/containerservice/fleet-member",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, fleetName, name, properties",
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
        "Microsoft.ContainerService/fleets/members as last read from Azure",
      schema: FleetMember,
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
      description: "A fleet-member found by list, named from its ARM ID",
      schema: FleetMember,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the fleet-member, or converge it to the definition (PUT is idempotent).",
      arguments: z.object({
        "If-Match": z.string().describe(
          "The request should only proceed if an entity matches this string.",
        ).optional(),
        "If-None-Match": z.string().describe(
          "The request should only proceed if no entity matches this string.",
        ).optional(),
      }),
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
      description: "Get a FleetMember",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the fleet-member is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update a FleetMember",
      arguments: z.object({
        "If-Match": z.string().describe(
          "The request should only proceed if an entity matches this string.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete a FleetMember",
      arguments: z.object({
        "If-Match": z.string().describe(
          "The request should only proceed if an entity matches this string.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List fleet-member resources; each is stored as an item named from its ARM ID. Operations: listByFleet.",
      arguments: z.object({
        listOperation: z.enum(["listByFleet"]).default("listByFleet")
          .describe("Which list operation to call"),
        "$top": z.number().int().describe(
          "The number of result items to return.",
        ).optional(),
        "$skipToken": z.string().describe(
          "The page-continuation token to use with a paged version of this API.",
        ).optional(),
        "$filter": z.string().describe(
          "Filter the result list using the given expression.",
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
