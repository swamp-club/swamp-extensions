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

// Auto-generated extension model for @swamp/azure/migrate/move-collection
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Migrate/moveCollections.
 *
 * Gets the move collection.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/moveCollections/{moveCollectionName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-08-01",
      "2022-08-01",
      "2021-08-01",
      "2021-01-01",
      "2019-10-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/moveCollections/{moveCollectionName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-08-01",
      "2022-08-01",
      "2021-08-01",
      "2021-01-01",
      "2019-10-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/moveCollections/{moveCollectionName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-08-01",
      "2022-08-01",
      "2021-08-01",
      "2021-01-01",
      "2019-10-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/moveCollections/{moveCollectionName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-08-01",
      "2022-08-01",
      "2021-08-01",
      "2021-01-01",
      "2019-10-01-preview",
    ],
  },
  "list:listMoveCollectionsByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/moveCollections",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-08-01",
      "2022-08-01",
      "2021-08-01",
      "2021-01-01",
      "2019-10-01-preview",
    ],
  },
  "list:listMoveCollectionsBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Migrate/moveCollections",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-08-01",
      "2022-08-01",
      "2021-08-01",
      "2021-01-01",
      "2019-10-01-preview",
    ],
  },
  "bulkRemove": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/moveCollections/{moveCollectionName}/bulkRemove",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "validateOnly",
        "wire": "validateOnly",
      },
      {
        "arg": "moveResources",
        "wire": "moveResources",
      },
      {
        "arg": "moveResourceInputType",
        "wire": "moveResourceInputType",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-08-01",
      "2022-08-01",
      "2021-08-01",
      "2021-01-01",
      "2019-10-01-preview",
    ],
  },
  "commit": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/moveCollections/{moveCollectionName}/commit",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "validateOnly",
        "wire": "validateOnly",
      },
      {
        "arg": "moveResources",
        "wire": "moveResources",
      },
      {
        "arg": "moveResourceInputType",
        "wire": "moveResourceInputType",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-08-01",
      "2022-08-01",
      "2021-08-01",
      "2021-01-01",
      "2019-10-01-preview",
    ],
  },
  "discard": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/moveCollections/{moveCollectionName}/discard",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "validateOnly",
        "wire": "validateOnly",
      },
      {
        "arg": "moveResources",
        "wire": "moveResources",
      },
      {
        "arg": "moveResourceInputType",
        "wire": "moveResourceInputType",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-08-01",
      "2022-08-01",
      "2021-08-01",
      "2021-01-01",
      "2019-10-01-preview",
    ],
  },
  "initiateMove": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/moveCollections/{moveCollectionName}/initiateMove",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "validateOnly",
        "wire": "validateOnly",
      },
      {
        "arg": "moveResources",
        "wire": "moveResources",
      },
      {
        "arg": "moveResourceInputType",
        "wire": "moveResourceInputType",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-08-01",
      "2022-08-01",
      "2021-08-01",
      "2021-01-01",
      "2019-10-01-preview",
    ],
  },
  "prepare": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/moveCollections/{moveCollectionName}/prepare",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "validateOnly",
        "wire": "validateOnly",
      },
      {
        "arg": "moveResources",
        "wire": "moveResources",
      },
      {
        "arg": "moveResourceInputType",
        "wire": "moveResourceInputType",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-08-01",
      "2022-08-01",
      "2021-08-01",
      "2021-01-01",
      "2019-10-01-preview",
    ],
  },
  "listRequiredFor": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/moveCollections/{moveCollectionName}/requiredFor",
    "lro": false,
    "query": [
      {
        "arg": "sourceId",
        "wire": "sourceId",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-08-01",
      "2022-08-01",
      "2021-08-01",
      "2021-01-01",
      "2019-10-01-preview",
    ],
  },
  "resolveDependencies": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/moveCollections/{moveCollectionName}/resolveDependencies",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-08-01",
      "2022-08-01",
      "2021-08-01",
      "2021-01-01",
      "2019-10-01-preview",
    ],
  },
  "unresolvedDependenciesGet": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/moveCollections/{moveCollectionName}/unresolvedDependencies",
    "lro": false,
    "query": [
      {
        "arg": "dependencyLevel",
        "wire": "dependencyLevel",
      },
      {
        "arg": "$orderby",
        "wire": "$orderby",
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
      "2023-08-01",
      "2022-08-01",
      "2021-08-01",
      "2021-01-01",
      "2019-10-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Migrate",
    "resourceType": "moveCollections",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Migrate/moveCollections/{moveCollectionName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "moveCollectionName": "name",
    },
    "knownApiVersions": [
      "2023-08-01",
      "2022-08-01",
      "2021-08-01",
      "2021-01-01",
      "2019-10-01-preview",
    ],
    "fieldVersions": [
      [
        "tags",
        "2021-01-01",
        null,
      ],
      [
        "location",
        "2021-01-01",
        null,
      ],
      [
        "identity",
        "2021-01-01",
        null,
      ],
      [
        "identity.type",
        "2021-01-01",
        null,
      ],
      [
        "identity.principalId",
        "2021-01-01",
        null,
      ],
      [
        "identity.tenantId",
        "2021-01-01",
        null,
      ],
      [
        "properties",
        "2021-01-01",
        null,
      ],
      [
        "properties.sourceRegion",
        "2021-01-01",
        null,
      ],
      [
        "properties.targetRegion",
        "2021-01-01",
        null,
      ],
      [
        "properties.moveRegion",
        "2023-08-01",
        null,
      ],
      [
        "properties.version",
        "2022-08-01",
        null,
      ],
      [
        "properties.moveType",
        "2023-08-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const IdentityInput: z.ZodType = z.object({
  "type": z.string().describe(
    "The type of identity used for the resource mover service. Known values: None, SystemAssigned, UserAssigned.",
  ).nullish(),
  "principalId": z.string().describe("Gets or sets the principal id.")
    .nullish(),
  "tenantId": z.string().describe("Gets or sets the tenant id.").nullish(),
});

const MoveCollectionPropertiesInput: z.ZodType = z.object({
  "sourceRegion": z.string().describe("Gets or sets the source region.")
    .nullish(),
  "targetRegion": z.string().describe("Gets or sets the target region.")
    .nullish(),
  "moveRegion": z.string().describe(
    "Gets or sets the move region which indicates the region where the VM Regional to Zonal move will be conducted.",
  ).nullish(),
  "version": z.string().describe("Gets or sets the version of move collection.")
    .nullish(),
  "moveType": z.string().describe(
    "Defines the MoveType. Known values: RegionToRegion, RegionToZone.",
  ).nullish(),
});

const IdentityCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "principalId": z.string().nullish(),
  "tenantId": z.string().nullish(),
});

const MoveCollectionPropertiesCreate: z.ZodType = z.object({
  "sourceRegion": z.string().nullish(),
  "targetRegion": z.string().nullish(),
  "moveRegion": z.string().nullish(),
  "version": z.string().nullish(),
  "moveType": z.string().nullish(),
});

const IdentityUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "principalId": z.string().nullish(),
  "tenantId": z.string().nullish(),
});

const Identity: z.ZodType = z.looseObject({
  "type": z.string().describe(
    "The type of identity used for the resource mover service.",
  ).nullish(),
  "principalId": z.string().describe("Gets or sets the principal id.")
    .nullish(),
  "tenantId": z.string().describe("Gets or sets the tenant id.").nullish(),
});

const MoveResourceErrorBody: z.ZodType = z.looseObject({
  "code": z.string().describe(
    "An identifier for the error. Codes are invariant and are intended to be consumed programmatically.",
  ).nullish(),
  "message": z.string().describe(
    "A message describing the error, intended to be suitable for display in a user interface.",
  ).nullish(),
  "target": z.string().describe(
    "The target of the particular error. For example, the name of the property in error.",
  ).nullish(),
  "details": z.array(z.lazy(() => MoveResourceErrorBody)).describe(
    "A list of additional details about the error.",
  ).nullish(),
});

const MoveCollectionProperties: z.ZodType = z.looseObject({
  "sourceRegion": z.string().describe("Gets or sets the source region.")
    .nullish(),
  "targetRegion": z.string().describe("Gets or sets the target region.")
    .nullish(),
  "moveRegion": z.string().describe(
    "Gets or sets the move region which indicates the region where the VM Regional to Zonal move will be conducted.",
  ).nullish(),
  "provisioningState": z.string().describe("Defines the provisioning states.")
    .nullish(),
  "version": z.string().describe("Gets or sets the version of move collection.")
    .nullish(),
  "moveType": z.string().describe("Defines the MoveType.").nullish(),
  "errors": z.looseObject({
    "properties": MoveResourceErrorBody.describe(
      "The move resource error body.",
    ).nullish(),
  }).describe("Defines the move collection errors.").nullish(),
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

const MoveCollection: z.ZodType = z.looseObject({
  "id": z.string().describe("Fully qualified resource Id for the resource.")
    .nullish(),
  "name": z.string().describe("The name of the resource").nullish(),
  "type": z.string().describe("The type of the resource.").nullish(),
  "etag": z.string().describe("The etag of the resource.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe("The geo-location where the resource lives.")
    .nullish(),
  "identity": Identity.describe(
    "Defines the MSI properties of the Move Collection.",
  ).nullish(),
  "properties": MoveCollectionProperties.describe(
    "Defines the move collection properties.",
  ).nullish(),
  "systemData": SystemData.describe(
    "Metadata pertaining to creation and last modification of the resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "identity": IdentityCreate.nullish(),
  "properties": MoveCollectionPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "identity": IdentityUpdate.nullish(),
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
  "name": z.string().describe(
    "Name of the move-collection (path parameter moveCollectionName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives. Set at create; cannot change.",
  ).nullish(),
  "identity": IdentityInput.describe(
    "Defines the MSI properties of the Move Collection.",
  ).nullish(),
  "properties": MoveCollectionPropertiesInput.describe(
    "Defines the move collection properties.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Migrate/moveCollections. Registered at `@swamp/azure/migrate/move-collection`. */
export const model = {
  type: "@swamp/azure/migrate/move-collection",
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
      description: "Microsoft.Migrate/moveCollections as last read from Azure",
      schema: MoveCollection,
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
      description: "A move-collection found by list, named from its ARM ID",
      schema: MoveCollection,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the move-collection, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets the move collection.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the move-collection is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Updates a move collection.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes a move collection.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List move-collection resources; each is stored as an item named from its ARM ID. Operations: listMoveCollectionsByResourceGroup, listMoveCollectionsBySubscription.",
      arguments: z.object({
        listOperation: z.enum([
          "listMoveCollectionsByResourceGroup",
          "listMoveCollectionsBySubscription",
        ]).default("listMoveCollectionsByResourceGroup")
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
    "bulkRemove": {
      description:
        "Removes the set of move resources included in the request body from move collection. The orchestration is done by service. To aid the user to prerequisite the operation the client can call operation with validateOnly property set to true.",
      arguments: z.object({
        "validateOnly": z.boolean().describe(
          "Gets or sets a value indicating whether the operation needs to only run pre-requisite.",
        ).nullish(),
        "moveResources": z.array(z.string()).describe(
          "Gets or sets the list of resource Id's, by default it accepts move resource id's unless the input type is switched via moveResourceInputType property.",
        ).nullish(),
        "moveResourceInputType": z.string().describe(
          "Defines the move resource input type. Known values: MoveResourceId, MoveResourceSourceId.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["bulkRemove"],
          "bulkRemove",
          args,
          true,
        ),
    },
    "commit": {
      description:
        "Commits the set of resources included in the request body. The commit operation is triggered on the moveResources in the moveState 'CommitPending' or 'CommitFailed', on a successful completion the moveResource moveState do a transition to Committed. To aid the user to prerequisite the operation the client can call operation with validateOnly property set to true.",
      arguments: z.object({
        "validateOnly": z.boolean().describe(
          "Gets or sets a value indicating whether the operation needs to only run pre-requisite.",
        ).nullish(),
        "moveResources": z.array(z.string()).describe(
          "Gets or sets the list of resource Id's, by default it accepts move resource id's unless the input type is switched via moveResourceInputType property.",
        ).nullish(),
        "moveResourceInputType": z.string().describe(
          "Defines the move resource input type. Known values: MoveResourceId, MoveResourceSourceId.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["commit"], "commit", args, true),
    },
    "discard": {
      description:
        "Discards the set of resources included in the request body. The discard operation is triggered on the moveResources in the moveState 'CommitPending' or 'DiscardFailed', on a successful completion the moveResource moveState do a transition to MovePending. To aid the user to prerequisite the operation the client can call operation with validateOnly property set to true.",
      arguments: z.object({
        "validateOnly": z.boolean().describe(
          "Gets or sets a value indicating whether the operation needs to only run pre-requisite.",
        ).nullish(),
        "moveResources": z.array(z.string()).describe(
          "Gets or sets the list of resource Id's, by default it accepts move resource id's unless the input type is switched via moveResourceInputType property.",
        ).nullish(),
        "moveResourceInputType": z.string().describe(
          "Defines the move resource input type. Known values: MoveResourceId, MoveResourceSourceId.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["discard"], "discard", args, true),
    },
    "initiateMove": {
      description:
        "Moves the set of resources included in the request body. The move operation is triggered after the moveResources are in the moveState 'MovePending' or 'MoveFailed', on a successful completion the moveResource moveState do a transition to CommitPending. To aid the user to prerequisite the operation the client can call operation with validateOnly property set to true.",
      arguments: z.object({
        "validateOnly": z.boolean().describe(
          "Gets or sets a value indicating whether the operation needs to only run pre-requisite.",
        ).nullish(),
        "moveResources": z.array(z.string()).describe(
          "Gets or sets the list of resource Id's, by default it accepts move resource id's unless the input type is switched via moveResourceInputType property.",
        ).nullish(),
        "moveResourceInputType": z.string().describe(
          "Defines the move resource input type. Known values: MoveResourceId, MoveResourceSourceId.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["initiateMove"],
          "initiateMove",
          args,
          true,
        ),
    },
    "prepare": {
      description:
        "Initiates prepare for the set of resources included in the request body. The prepare operation is on the moveResources that are in the moveState 'PreparePending' or 'PrepareFailed', on a successful completion the moveResource moveState do a transition to MovePending. To aid the user to prerequisite the operation the client can call operation with validateOnly property set to true.",
      arguments: z.object({
        "validateOnly": z.boolean().describe(
          "Gets or sets a value indicating whether the operation needs to only run pre-requisite.",
        ).nullish(),
        "moveResources": z.array(z.string()).describe(
          "Gets or sets the list of resource Id's, by default it accepts move resource id's unless the input type is switched via moveResourceInputType property.",
        ).nullish(),
        "moveResourceInputType": z.string().describe(
          "Defines the move resource input type. Known values: MoveResourceId, MoveResourceSourceId.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["prepare"], "prepare", args, true),
    },
    "listRequiredFor": {
      description:
        "List of the move resources for which an arm resource is required for.",
      arguments: z.object({
        "sourceId": z.string().describe(
          "The sourceId for which the api is invoked.",
        ),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listRequiredFor"],
          "listRequiredFor",
          args,
          false,
        ),
    },
    "resolveDependencies": {
      description:
        "Computes, resolves and validate the dependencies of the moveResources in the move collection.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["resolveDependencies"],
          "resolveDependencies",
          args,
          true,
        ),
    },
    "unresolvedDependenciesGet": {
      description: "Gets a list of unresolved dependencies.",
      arguments: z.object({
        "dependencyLevel": z.string().describe(
          "Defines the dependency level. Known values: Direct, Descendant.",
        ).optional(),
        "$orderby": z.string().describe(
          "OData order by query option. For example, you can use $orderby=Count desc.",
        ).optional(),
        "$filter": z.string().describe(
          "The filter to apply on the operation. For example, $apply=filter(count eq 2).",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["unresolvedDependenciesGet"],
          "unresolvedDependenciesGet",
          args,
          false,
        ),
    },
  },
};
