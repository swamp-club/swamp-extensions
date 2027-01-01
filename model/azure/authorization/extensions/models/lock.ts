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

// Auto-generated extension model for @swamp/azure/authorization/lock
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Authorization/locks.
 *
 * Get a management lock by scope.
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
    "path": "/{scope}/providers/Microsoft.Authorization/locks/{lockName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2020-05-01",
      "2017-04-01",
      "2016-09-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path": "/{scope}/providers/Microsoft.Authorization/locks/{lockName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2020-05-01",
      "2017-04-01",
      "2016-09-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path": "/{scope}/providers/Microsoft.Authorization/locks/{lockName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2020-05-01",
      "2017-04-01",
      "2016-09-01",
    ],
  },
  "list:listByScope": {
    "verb": "GET",
    "path": "/{scope}/providers/Microsoft.Authorization/locks",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2020-05-01",
      "2017-04-01",
      "2016-09-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Authorization",
    "resourceType": "locks",
    "instancePath":
      "/{scope}/providers/Microsoft.Authorization/locks/{lockName}",
    "pathParams": {
      "scope": "scope",
      "lockName": "name",
    },
    "knownApiVersions": [
      "2020-05-01",
      "2017-04-01",
      "2016-09-01",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const ManagementLockOwnerInput = z.object({
  "applicationId": z.string().describe("The application ID of the lock owner.")
    .nullish(),
});

const ManagementLockPropertiesInput = z.object({
  "level": z.string().describe(
    "The level of the lock. Possible values are: NotSpecified, CanNotDelete, ReadOnly. CanNotDelete means authorized users are able to read and modify the resources, but not delete. ReadOnly means authorized users can only read from a resource, but they can't modify or delete it. Known values: NotSpecified, CanNotDelete, ReadOnly.",
  ),
  "notes": z.string().describe(
    "Notes about the lock. Maximum of 512 characters.",
  ).nullish(),
  "owners": z.array(ManagementLockOwnerInput).describe(
    "The owners of the lock.",
  ).nullish(),
});

const ManagementLockOwnerCreate: z.ZodType = z.object({
  "applicationId": z.string().nullish(),
});

const ManagementLockPropertiesCreate: z.ZodType = z.object({
  "level": z.string().nullish(),
  "notes": z.string().nullish(),
  "owners": z.array(ManagementLockOwnerCreate).nullish(),
});

const ManagementLockOwner = z.looseObject({
  "applicationId": z.string().describe("The application ID of the lock owner.")
    .nullish(),
});

const ManagementLockProperties = z.looseObject({
  "level": z.string().describe(
    "The level of the lock. Possible values are: NotSpecified, CanNotDelete, ReadOnly. CanNotDelete means authorized users are able to read and modify the resources, but not delete. ReadOnly means authorized users can only read from a resource, but they can't modify or delete it.",
  ).nullish(),
  "notes": z.string().describe(
    "Notes about the lock. Maximum of 512 characters.",
  ).nullish(),
  "owners": z.array(ManagementLockOwner).describe("The owners of the lock.")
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

const ManagementLockObject = z.looseObject({
  "properties": ManagementLockProperties.describe("The properties of the lock.")
    .nullish(),
  "id": z.string().describe("The resource ID of the lock.").nullish(),
  "type": z.string().describe(
    "The resource type of the lock - Microsoft.Authorization/locks.",
  ).nullish(),
  "name": z.string().describe("The name of the lock.").nullish(),
  "systemData": SystemData.describe(
    "Metadata pertaining to creation and last modification of the resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": ManagementLockPropertiesCreate.nullish(),
});

const REQUIRED: string[] = ["properties"];

/** The PUT body: the Create-visible fields of the global arguments. */
const CREATE_BODY: BodySpec = { schema: CreateBodySchema };

const GlobalArgsSchema = z.object({
  accessToken: z.string().meta({ sensitive: true }).describe(
    "ARM bearer token; overrides AZURE_ACCESS_TOKEN. Wire with a vault.get(...) expression.",
  ).optional(),
  endpoint: z.string().describe(
    "ARM endpoint; selects the cloud and so the API version. Defaults to AZURE_ARM_ENDPOINT, AZURE_RESOURCE_MANAGER_ENDPOINT, then https://management.azure.com.",
  ).optional(),
  "scope": z.string().describe(
    "Resource ID this lock applies to (path parameter scope).",
  ).optional(),
  "name": z.string().describe("Name of the lock (path parameter lockName).")
    .optional(),
  "properties": ManagementLockPropertiesInput.describe(
    "The properties of the lock.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Authorization/locks. Registered at `@swamp/azure/authorization/lock`. */
export const model = {
  type: "@swamp/azure/authorization/lock",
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
      description: "Microsoft.Authorization/locks as last read from Azure",
      schema: ManagementLockObject,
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
      description: "A lock found by list, named from its ARM ID",
      schema: ManagementLockObject,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the lock, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a management lock by scope.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the lock is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Delete a management lock by scope.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List lock resources; each is stored as an item named from its ARM ID. Operations: listByScope.",
      arguments: z.object({
        listOperation: z.enum(["listByScope"]).default("listByScope")
          .describe("Which list operation to call"),
        "$filter": z.string().describe("The filter to apply on the operation.")
          .optional(),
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
