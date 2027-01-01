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

// Auto-generated extension model for @swamp/azure/horizondb/cluster-change-data-capture-destination
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.HorizonDb/clusters/changeDataCaptureDestinations.
 *
 * A reusable Microsoft Fabric destination for HorizonDB change data capture configurations.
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
  runAction,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HorizonDb/clusters/{clusterName}/changeDataCaptureDestinations/{destinationName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HorizonDb/clusters/{clusterName}/changeDataCaptureDestinations/{destinationName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HorizonDb/clusters/{clusterName}/changeDataCaptureDestinations/{destinationName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HorizonDb/clusters/{clusterName}/changeDataCaptureDestinations/{destinationName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-10-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HorizonDb/clusters/{clusterName}/changeDataCaptureDestinations",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01-preview",
    ],
  },
  "activateIdentity": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HorizonDb/clusters/{clusterName}/changeDataCaptureDestinations/{destinationName}/activateIdentity",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "identityAssignmentResourceId",
        "wire": "identityAssignmentResourceId",
      },
      {
        "arg": "drainExistingSessions",
        "wire": "drainExistingSessions",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01-preview",
    ],
    "headers": [
      {
        "arg": "If-Match",
        "wire": "If-Match",
      },
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.HorizonDb",
    "resourceType": "clusters/changeDataCaptureDestinations",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HorizonDb/clusters/{clusterName}/changeDataCaptureDestinations/{destinationName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "clusterName": "clusterName",
      "destinationName": "name",
    },
    "knownApiVersions": [
      "2026-10-01-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const FabricDestinationDetailsCreate: z.ZodType = z.object({
  "destinationType": z.literal("Fabric"),
  "protocol": z.literal("Native").nullish(),
  "workspaceId": z.string().nullish(),
});

const ChangeDataCaptureDestinationDetailsCreate: z.ZodType = z.union([
  FabricDestinationDetailsCreate,
  z.object({
    "destinationType": z.string().nullish(),
    "protocol": z.string().nullish(),
  }),
]);

const ChangeDataCaptureDestinationPropertiesCreate: z.ZodType = z.object({
  "destination": ChangeDataCaptureDestinationDetailsCreate.nullish(),
  "desiredState": z.string().nullish(),
});

const ChangeDataCaptureDestinationPropertiesForPatchUpdateUpdate: z.ZodType = z
  .object({
    "desiredState": z.string().nullish(),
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

const ChangeDataCaptureDestinationDetails = z.looseObject({
  "destinationType": z.string().describe("The destination family.").nullish(),
  "protocol": z.string().describe(
    "The protocol used to communicate with the destination.",
  ).nullish(),
});

const ChangeDataCaptureStatus = z.looseObject({
  "code": z.string().describe("A stable machine-readable status code.")
    .nullish(),
  "message": z.string().describe(
    "A localized customer-safe description of the current status.",
  ).nullish(),
});

const ChangeDataCaptureDestinationProperties = z.looseObject({
  "destination": ChangeDataCaptureDestinationDetails.describe(
    "The immutable Microsoft Fabric destination settings. Resubmitting the same values is accepted; changing them requires deleting and recreating the destination.",
  ).nullish(),
  "desiredState": z.string().describe("The requested destination state.")
    .nullish(),
  "effectiveState": z.string().describe(
    "The current effective destination state.",
  ).nullish(),
  "provisioningState": z.union([
    z.string(),
    z.literal("InProgress"),
    z.literal("Provisioning"),
    z.literal("Updating"),
  ]).describe("The provisioning state of the latest destination mutation.")
    .nullish(),
  "activeIdentityAssignmentResourceId": z.string().describe(
    "The resource ID of the currently active identity assignment, if one is active.",
  ).nullish(),
  "configurationCount": z.number().int().describe(
    "The number of change data capture configurations that reference this destination.",
  ).nullish(),
  "status": ChangeDataCaptureStatus.describe(
    "Customer-safe health information for the destination.",
  ).nullish(),
});

const ChangeDataCaptureDestination = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe(
    "The caller-selected name of the change data capture destination.",
  ).nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": ChangeDataCaptureDestinationProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
  "eTag": z.string().describe(
    "If eTag is provided in the response body, it may also be provided as a header per the normal etag convention.  Entity tags are used for comparing two or more entities from the same requested resource. HTTP/1.1 uses entity tags in the etag (section 14.19), If-Match (section 14.24), If-None-Match (section 14.26), and If-Range (section 14.27) header fields.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": ChangeDataCaptureDestinationPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": ChangeDataCaptureDestinationPropertiesForPatchUpdateUpdate
    .nullish(),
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
  "clusterName": z.string().describe("Path parameter clusterName.").optional(),
  "name": z.string().describe(
    "Name of the cluster-change-data-capture-destination (path parameter destinationName).",
  ).optional(),
  "properties": z.object({
    "destination": z.looseObject({
      "destinationType": z.union([z.string(), z.literal("Fabric")]).describe(
        "The destination family. Known values: Fabric. Set at create; cannot change.",
      ).nullish(),
      "protocol": z.union([z.string(), z.literal("Native")]).describe(
        "The protocol used to communicate with the destination. Known values: Native. Set at create; cannot change.",
      ).nullish(),
      "workspaceId": z.string().describe(
        "The opaque identifier of the Microsoft Fabric workspace that owns the destination artifact. Set at create; cannot change.",
      ).nullish(),
    }).describe(
      "The immutable Microsoft Fabric destination settings. Resubmitting the same values is accepted; changing them requires deleting and recreating the destination. Set at create; cannot change.",
    ).nullish(),
    "desiredState": z.string().describe(
      "The requested destination state. Known values: Enabled, Disabled.",
    ).nullish(),
  }).describe("The resource-specific properties for this resource.").nullish(),
});

/** Swamp extension model for Microsoft.HorizonDb/clusters/changeDataCaptureDestinations. Registered at `@swamp/azure/horizondb/cluster-change-data-capture-destination`. */
export const model = {
  type: "@swamp/azure/horizondb/cluster-change-data-capture-destination",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, clusterName, name, properties",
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
        "Microsoft.HorizonDb/clusters/changeDataCaptureDestinations as last read from Azure",
      schema: ChangeDataCaptureDestination,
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
        "A cluster-change-data-capture-destination found by list, named from its ARM ID",
      schema: ChangeDataCaptureDestination,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the cluster-change-data-capture-destination, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets a change data capture destination.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the cluster-change-data-capture-destination is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "Updates mutable change data capture destination properties. Omitted properties preserve their current values.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description:
        "Deletes a change data capture destination after all referencing configurations and identity assignments have been removed.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List cluster-change-data-capture-destination resources; each is stored as an item named from its ARM ID. Operations: list.",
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
    "activateIdentity": {
      description:
        "Atomically activates a validated identity assignment for this destination. If-Match is evaluated against the destination entity tag. Activating the already-active assignment succeeds idempotently.",
      arguments: z.object({
        "If-Match": z.string().describe(
          "The destination entity tag. The action proceeds only when this value matches the destination's current entity tag.",
        ),
        "identityAssignmentResourceId": z.string().describe(
          "The resource ID of an inactive, successfully validated identity assignment under the destination receiving the action.",
        ).nullish(),
        "drainExistingSessions": z.boolean().describe(
          "Whether existing destination sessions should drain before the identity cutover. The default is false.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["activateIdentity"],
          "activateIdentity",
          args,
          true,
        ),
    },
  },
};
