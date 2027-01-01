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

// Auto-generated extension model for @swamp/azure/avs/private-cloud-maintenance
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.AVS/privateClouds/maintenances.
 *
 * A cluster resource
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
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AVS/privateClouds/{privateCloudName}/maintenances/{maintenanceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-01",
      "2025-09-01",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AVS/privateClouds/{privateCloudName}/maintenances",
    "lro": false,
    "query": [
      {
        "arg": "stateName",
        "wire": "stateName",
      },
      {
        "arg": "status",
        "wire": "status",
      },
      {
        "arg": "from",
        "wire": "from",
      },
      {
        "arg": "to",
        "wire": "to",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-01",
      "2025-09-01",
    ],
  },
  "reschedule": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AVS/privateClouds/{privateCloudName}/maintenances/{maintenanceName}/reschedule",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "rescheduleTime",
        "wire": "rescheduleTime",
      },
      {
        "arg": "message",
        "wire": "message",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-01",
      "2025-09-01",
    ],
  },
  "schedule": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AVS/privateClouds/{privateCloudName}/maintenances/{maintenanceName}/schedule",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "scheduleTime",
        "wire": "scheduleTime",
      },
      {
        "arg": "message",
        "wire": "message",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-01",
      "2025-09-01",
    ],
  },
  "initiateChecks": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AVS/privateClouds/{privateCloudName}/maintenances/{maintenanceName}/initiateChecks",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-01",
      "2025-09-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.AVS",
    "resourceType": "privateClouds/maintenances",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AVS/privateClouds/{privateCloudName}/maintenances/{maintenanceName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "privateCloudName": "privateCloudName",
      "maintenanceName": "name",
    },
    "knownApiVersions": [
      "2026-03-01",
      "2025-09-01",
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

const MaintenanceActivity = z.looseObject({
  "kind": z.string().describe("The type of activity").nullish(),
  "component": z.string().describe(
    "The component on which the activity is performed",
  ).nullish(),
  "version": z.string().describe("Target version of the component").nullish(),
  "infoLink": z.string().describe(
    "Optional link containing more details about the activity",
  ).nullish(),
  "impact": z.string().describe("Describes impact of the activity").nullish(),
});

const MaintenanceGroup = z.looseObject({
  "id": z.string().describe("Unique identifier of the group").nullish(),
  "name": z.string().describe("Display name of the group").nullish(),
  "kind": z.string().describe("Type of the group").nullish(),
});

const MaintenanceRelationships = z.looseObject({
  "dependencies": z.array(z.string()).describe(
    "List of dependent group identifiers",
  ).nullish(),
  "prerequisites": z.array(z.string()).describe(
    "List of prerequisite group identifiers",
  ).nullish(),
});

const MaintenanceState = z.looseObject({
  "name": z.string().describe("Customer presentable maintenance state")
    .nullish(),
  "message": z.string().describe("Failure/Success info").nullish(),
  "startedAt": z.string().describe("Time when current state started").nullish(),
  "endedAt": z.string().describe("Time when current state ended").nullish(),
});

const MaintenanceManagementOperation = z.looseObject({
  "kind": z.string().describe("The kind of operation").nullish(),
});

const ImpactedMaintenanceResourceError = z.looseObject({
  "errorCode": z.string().describe("The error code").nullish(),
  "name": z.string().describe("The name of the error").nullish(),
  "details": z.string().describe("Additional details about the error")
    .nullish(),
  "resolutionSteps": z.array(z.string()).describe("Steps to resolve the error")
    .nullish(),
  "actionRequired": z.boolean().describe(
    "Indicates whether action is required by the customer",
  ).nullish(),
});

const ImpactedMaintenanceResource = z.looseObject({
  "id": z.string().describe("The ID of the impacted resource").nullish(),
  "errors": z.array(ImpactedMaintenanceResourceError).describe(
    "A list of errors associated with the impacted resource",
  ).nullish(),
});

const MaintenanceFailedCheck = z.looseObject({
  "name": z.string().describe("The name of the failed check").nullish(),
  "impactedResources": z.array(ImpactedMaintenanceResource).describe(
    "A list of resources impacted by the failed check",
  ).nullish(),
});

const MaintenanceReadiness = z.looseObject({
  "type": z.string().describe("The type of maintenance readiness check")
    .nullish(),
  "status": z.string().describe("The current readiness status of maintenance")
    .nullish(),
  "message": z.string().describe(
    "A summary message of the readiness check result",
  ).nullish(),
  "failedChecks": z.array(MaintenanceFailedCheck).describe(
    "A list of failed checks, if any",
  ).nullish(),
  "lastUpdated": z.string().describe(
    "The timestamp of the last readiness update",
  ).nullish(),
});

const MaintenanceProperties = z.looseObject({
  "component": z.string().describe("type of maintenance").nullish(),
  "displayName": z.string().describe("Display name for maintenance").nullish(),
  "clusterId": z.number().int().describe(
    "Cluster ID for on which maintenance will be applied. Empty if maintenance is at private cloud level",
  ).nullish(),
  "activities": z.array(MaintenanceActivity).describe(
    "Activities performed as part of maintenance",
  ).nullish(),
  "group": MaintenanceGroup.describe(
    "Group details if maintenance is part of a group",
  ).nullish(),
  "relationships": MaintenanceRelationships.describe(
    "Relationships with other maintenances like dependencies and prerequisites",
  ).nullish(),
  "infoLink": z.string().describe("Link to maintenance info").nullish(),
  "impact": z.string().describe(
    "Impact on the resource during maintenance period",
  ).nullish(),
  "scheduledByMicrosoft": z.boolean().describe(
    "If maintenance is scheduled by Microsoft",
  ).nullish(),
  "state": MaintenanceState.describe("The state of the maintenance").nullish(),
  "scheduledStartTime": z.string().describe("Scheduled maintenance start time")
    .nullish(),
  "estimatedDurationInMinutes": z.number().int().describe(
    "Estimated time maintenance will take in minutes",
  ).nullish(),
  "provisioningState": z.union([z.string(), z.string(), z.literal("Updating")])
    .describe("The provisioning state").nullish(),
  "operations": z.array(MaintenanceManagementOperation).describe(
    "Operations on  maintenance",
  ).nullish(),
  "maintenanceReadiness": MaintenanceReadiness.describe(
    "Indicates whether the maintenance is ready to proceed",
  ).nullish(),
});

const Maintenance = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Name of the maintenance").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": MaintenanceProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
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
  "privateCloudName": z.string().describe("Path parameter privateCloudName.")
    .optional(),
  "name": z.string().describe(
    "Name of the private-cloud-maintenance (path parameter maintenanceName).",
  ).optional(),
});

/** Swamp extension model for Microsoft.AVS/privateClouds/maintenances. Registered at `@swamp/azure/avs/private-cloud-maintenance`. */
export const model = {
  type: "@swamp/azure/avs/private-cloud-maintenance",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, privateCloudName, name",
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
        "Microsoft.AVS/privateClouds/maintenances as last read from Azure",
      schema: Maintenance,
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
        "A private-cloud-maintenance found by list, named from its ARM ID",
      schema: Maintenance,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description: "Get a Maintenance",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the private-cloud-maintenance is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List private-cloud-maintenance resources; each is stored as an item named from its ARM ID. Operations: list.",
      arguments: z.object({
        listOperation: z.enum(["list"]).default("list")
          .describe("Which list operation to call"),
        "stateName": z.string().describe(
          "Filter maintenances based on state Known values: NotScheduled, Scheduled, InProgress, Success, Failed, Canceled.",
        ).optional(),
        "status": z.string().describe(
          "Filter active or inactive maintenances Known values: Active, Inactive.",
        ).optional(),
        "from": z.string().describe(
          "date from which result should be returned. ie. scheduledStartTime >= from",
        ).optional(),
        "to": z.string().describe(
          "date till which result should be returned. i.e. scheduledStartTime <= to",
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
    "reschedule": {
      description: "Reschedule a maintenance",
      arguments: z.object({
        "rescheduleTime": z.string().describe("reschedule time").nullish(),
        "message": z.string().describe("rescheduling reason").nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["reschedule"],
          "reschedule",
          args,
          true,
        ),
    },
    "schedule": {
      description: "Schedule a maintenance",
      arguments: z.object({
        "scheduleTime": z.string().describe("schedule time").nullish(),
        "message": z.string().describe("scheduling message").nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["schedule"], "schedule", args, true),
    },
    "initiateChecks": {
      description: "Initiate maintenance readiness checks",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["initiateChecks"],
          "initiateChecks",
          args,
          true,
        ),
    },
  },
};
