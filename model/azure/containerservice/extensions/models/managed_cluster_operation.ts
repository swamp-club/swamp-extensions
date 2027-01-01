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

// Auto-generated extension model for @swamp/azure/containerservice/managed-cluster-operation
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.ContainerService/managedClusters/operations.
 *
 * Get the status of a specific operation in the specified managed cluster.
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
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerService/managedClusters/{resourceName}/operations/{operationId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-02-preview",
      "2026-09-02-preview",
      "2026-08-02-preview",
      "2026-07-02-preview",
      "2026-06-02-preview",
      "2026-05-02-preview",
      "2026-04-02-preview",
      "2026-03-02-preview",
      "2026-02-02-preview",
      "2026-01-02-preview",
      "2025-10-02-preview",
      "2025-09-02-preview",
      "2025-08-02-preview",
      "2025-07-02-preview",
      "2025-06-02-preview",
      "2025-05-02-preview",
      "2025-04-02-preview",
      "2025-03-02-preview",
      "2025-02-02-preview",
      "2025-01-02-preview",
      "2024-10-02-preview",
      "2024-09-02-preview",
      "2024-07-02-preview",
      "2024-06-02-preview",
      "2024-05-02-preview",
      "2024-04-02-preview",
      "2024-03-02-preview",
      "2024-02-02-preview",
      "2024-01-02-preview",
      "2023-11-02-preview",
      "2023-10-02-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerService/managedClusters/{resourceName}/operations",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-02-preview",
      "2026-09-02-preview",
      "2026-08-02-preview",
      "2026-07-02-preview",
      "2026-06-02-preview",
      "2026-05-02-preview",
      "2026-04-02-preview",
      "2026-03-02-preview",
      "2026-02-02-preview",
      "2026-01-02-preview",
      "2025-10-02-preview",
      "2025-09-02-preview",
      "2025-08-02-preview",
      "2025-07-02-preview",
      "2025-06-02-preview",
      "2025-05-02-preview",
      "2025-04-02-preview",
      "2025-03-02-preview",
      "2025-02-02-preview",
      "2025-01-02-preview",
      "2024-10-02-preview",
      "2024-09-02-preview",
      "2024-07-02-preview",
      "2024-06-02-preview",
      "2024-05-02-preview",
      "2024-04-02-preview",
      "2024-03-02-preview",
      "2024-02-02-preview",
      "2024-01-02-preview",
      "2023-11-02-preview",
      "2023-10-02-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.ContainerService",
    "resourceType": "managedClusters/operations",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerService/managedClusters/{resourceName}/operations/{operationId}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "resourceName": "resourceName",
      "operationId": "name",
    },
    "knownApiVersions": [
      "2026-10-02-preview",
      "2026-09-02-preview",
      "2026-08-02-preview",
      "2026-07-02-preview",
      "2026-06-02-preview",
      "2026-05-02-preview",
      "2026-04-02-preview",
      "2026-03-02-preview",
      "2026-02-02-preview",
      "2026-01-02-preview",
      "2025-10-02-preview",
      "2025-09-02-preview",
      "2025-08-02-preview",
      "2025-07-02-preview",
      "2025-06-02-preview",
      "2025-05-02-preview",
      "2025-04-02-preview",
      "2025-03-02-preview",
      "2025-02-02-preview",
      "2025-01-02-preview",
      "2024-10-02-preview",
      "2024-09-02-preview",
      "2024-07-02-preview",
      "2024-06-02-preview",
      "2024-05-02-preview",
      "2024-04-02-preview",
      "2024-03-02-preview",
      "2024-02-02-preview",
      "2024-01-02-preview",
      "2023-11-02-preview",
      "2023-10-02-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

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

const OperationStatusResult: z.ZodType = z.looseObject({
  "id": z.string().describe("Fully qualified ID for the async operation.")
    .nullish(),
  "name": z.string().describe("Name of the async operation.").nullish(),
  "status": z.string().describe("Operation status.").nullish(),
  "percentComplete": z.number().describe(
    "Percent of the operation that is complete.",
  ).nullish(),
  "startTime": z.string().describe("The start time of the operation.")
    .nullish(),
  "endTime": z.string().describe("The end time of the operation.").nullish(),
  "operations": z.array(z.lazy(() => OperationStatusResult)).describe(
    "The operations list.",
  ).nullish(),
  "error": ErrorDetail.describe("If present, details of the operation error.")
    .nullish(),
  "resourceId": z.string().describe(
    "Fully qualified ID of the resource against which the original async operation was started.",
  ).nullish(),
  "operationType": z.string().describe("The type of the operation.").nullish(),
  "subOperationType": z.string().describe("The type of the suboperation.")
    .nullish(),
});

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
  "resourceName": z.string().describe("Path parameter resourceName.")
    .optional(),
  "name": z.string().describe(
    "Name of the managed-cluster-operation (path parameter operationId).",
  ).optional(),
});

/** Swamp extension model for Microsoft.ContainerService/managedClusters/operations. Registered at `@swamp/azure/containerservice/managed-cluster-operation`. */
export const model = {
  type: "@swamp/azure/containerservice/managed-cluster-operation",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, resourceName, name",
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
      toVersion: "2026.12.22.1",
      description: "API versions added: 2026-10-02-preview",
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
        "Microsoft.ContainerService/managedClusters/operations as last read from Azure",
      schema: OperationStatusResult,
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
        "A managed-cluster-operation found by list, named from its ARM ID",
      schema: OperationStatusResult,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description:
        "Get the status of a specific operation in the specified managed cluster.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the managed-cluster-operation is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List managed-cluster-operation resources; each is stored as an item named from its ARM ID. Operations: list.",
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
  },
};
