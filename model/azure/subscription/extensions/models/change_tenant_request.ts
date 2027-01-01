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

// Auto-generated extension model for @swamp/azure/subscription/change-tenant-request
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Subscription/changeTenantRequest.
 *
 * Subscription Response for Changed Target Directory.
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
      "/subscriptions/{subscriptionId}/providers/Microsoft.Subscription/changeTenantRequest/default",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-11-01-preview",
      "2024-08-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Subscription/changeTenantRequest/default",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-11-01-preview",
      "2024-08-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Subscription/changeTenantRequest/default",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2025-11-01-preview",
      "2024-08-01-preview",
    ],
  },
  "list:listTargetDirectory": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Subscription/changeTenantRequest",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-11-01-preview",
      "2024-08-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Subscription",
    "resourceType": "changeTenantRequest",
    "instancePath":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Subscription/changeTenantRequest/default",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2025-11-01-preview",
      "2024-08-01-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const TargetDirectoryRequestPropertiesInput = z.object({
  "destinationOwnerId": z.string().describe(
    "The destination OwnerId, can be object id or email address",
  ).nullish(),
  "destinationTenantId": z.string().describe(
    "The destination Tenant id where subscription needs to be accepted",
  ).nullish(),
});

const TargetDirectoryRequestPropertiesCreate: z.ZodType = z.object({
  "destinationOwnerId": z.string().nullish(),
  "destinationTenantId": z.string().nullish(),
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

const TargetDirectoryResultProperties = z.looseObject({
  "destinationTenantId": z.string().describe(
    "Destination Tenant Id where Subscription will be accepted.",
  ).nullish(),
  "destinationOwnerId": z.string().describe(
    "Destination Owner Id where Subscription will be accepted.",
  ).nullish(),
  "subscriptionId": z.string().describe(
    "The id of the subscription being transferred.",
  ).nullish(),
  "createdDate": z.string().describe(
    "The UTC date and time when the transfer request was created",
  ).nullish(),
  "acceptedDate": z.string().nullable().describe(
    "The UTC date and time when the transfer request was accepted",
  ).nullish(),
  "sourceOwnerEmail": z.string().describe(
    "The email address of the user who initiated the transfer request. If the request was generated by a Service Principal, this field may be null.",
  ).nullish(),
  "sourceOwnerId": z.string().describe(
    "The object id of the user who initiated the transfer request.",
  ).nullish(),
  "sourceTenantId": z.string().describe(
    "The id of the tenant where the subscription originally resided.",
  ).nullish(),
  "status": z.string().describe(
    "Status of the subscription transfer operation.",
  ).nullish(),
  "expiresOn": z.string().describe("Subscription Initiate Request Expiry time")
    .nullish(),
});

const TargetDirectoryResult = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": TargetDirectoryResultProperties.describe(
    "Subscription Changed Target Directory response properties.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": TargetDirectoryRequestPropertiesCreate.nullish(),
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
  "properties": TargetDirectoryRequestPropertiesInput.describe(
    "Target Directory request properties.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Subscription/changeTenantRequest. Registered at `@swamp/azure/subscription/change-tenant-request`. */
export const model = {
  type: "@swamp/azure/subscription/change-tenant-request",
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
        "Microsoft.Subscription/changeTenantRequest as last read from Azure",
      schema: TargetDirectoryResult,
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
        "A change-tenant-request found by list, named from its ARM ID",
      schema: TargetDirectoryResult,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the change-tenant-request, or converge it to the definition (PUT is idempotent).",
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
        "The operation to view Initiator Subscription Changed Request",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the change-tenant-request is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description:
        "The operation to delete Initiator Subscription Changed Request",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List change-tenant-request resources; each is stored as an item named from its ARM ID. Operations: listTargetDirectory.",
      arguments: z.object({
        listOperation: z.enum(["listTargetDirectory"]).default(
          "listTargetDirectory",
        )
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
