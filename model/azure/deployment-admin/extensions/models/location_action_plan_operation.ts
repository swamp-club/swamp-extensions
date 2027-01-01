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

// Auto-generated extension model for @swamp/azure/deployment-admin/location-action-plan-operation
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Deployment.Admin/locations/actionPlans/operations.
 *
 * Gets the specified action plan operation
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
      "/subscriptions/{subscriptionId}/providers/Microsoft.Deployment.Admin/locations/global/actionPlans/{planId}/operations/{operationId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2019-01-01",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Deployment.Admin/locations/global/actionPlans/{planId}/operations",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2019-01-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Deployment.Admin",
    "resourceType": "locations/actionPlans/operations",
    "instancePath":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Deployment.Admin/locations/global/actionPlans/{planId}/operations/{operationId}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "planId": "planId",
      "operationId": "name",
    },
    "knownApiVersions": [
      "2019-01-01",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const ErrorDefinition: z.ZodType = z.looseObject({
  "code": z.string().describe(
    "Service specific error code which serves as the substatus for the HTTP error code.",
  ).nullish(),
  "message": z.string().describe("Description of the error.").nullish(),
  "details": z.array(z.lazy(() => ErrorDefinition)).describe(
    "Internal error details.",
  ).nullish(),
});

const ExtendedErrorInfo: z.ZodType = z.looseObject({
  "error": ErrorDefinition.describe("The error details.").nullish(),
});

const ActionPlanOperationAdminProperties: z.ZodType = z.looseObject({
  "title": z.string().describe("The operation title").nullish(),
  "description": z.string().describe("The operation description").nullish(),
  "type": z.string().describe("The action plan operation type").nullish(),
  "subscriptionId": z.string().describe("The target subscription identifier")
    .nullish(),
  "parameters": z.unknown().describe(
    "The deployment parameters in JToken format",
  ).nullish(),
  "startTime": z.string().describe("The deployment start time").nullish(),
  "endTime": z.string().describe("The deployment end time").nullish(),
  "outputs": z.unknown().describe(
    "The action plan operation outputs in JToken format",
  ).nullish(),
  "error": ExtendedErrorInfo.describe("Error Information").nullish(),
  "provisioningState": z.string().describe("The provisioning state").nullish(),
  "actionPlanInstanceId": z.string().describe("Action plan instance identifier")
    .nullish(),
  "actionPlanOperationId": z.string().describe(
    "Action plan operation identifier",
  ).nullish(),
  "blobContainerName": z.string().describe(
    "Blob container name storing the deployment data",
  ).nullish(),
});

const ActionPlanOperationResourceEntity: z.ZodType = z.looseObject({
  "id": z.string().describe("ID of the resource.").nullish(),
  "name": z.string().describe("Name of the resource.").nullish(),
  "type": z.string().describe("Type of Resource.").nullish(),
  "location": z.string().describe("Location of the resource.").nullish(),
  "properties": ActionPlanOperationAdminProperties.describe(
    "Action Plan Properties",
  ).nullish(),
  "eTag": z.string().describe("Entity tag of the resource").nullish(),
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
  "planId": z.string().describe("Path parameter planId.").optional(),
  "name": z.string().describe(
    "Name of the location-action-plan-operation (path parameter operationId).",
  ).optional(),
});

/** Swamp extension model for Microsoft.Deployment.Admin/locations/actionPlans/operations. Registered at `@swamp/azure/deployment-admin/location-action-plan-operation`. */
export const model = {
  type: "@swamp/azure/deployment-admin/location-action-plan-operation",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description: "Added: subscriptionId, planId, name",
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
        "Microsoft.Deployment.Admin/locations/actionPlans/operations as last read from Azure",
      schema: ActionPlanOperationResourceEntity,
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
        "A location-action-plan-operation found by list, named from its ARM ID",
      schema: ActionPlanOperationResourceEntity,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description: "Gets the specified action plan operation",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the location-action-plan-operation is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List location-action-plan-operation resources; each is stored as an item named from its ARM ID. Operations: list.",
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
