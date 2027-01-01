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

// Auto-generated extension model for @swamp/azure/desktopvirtualization/host-pool-session-host-management-operation-status
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.DesktopVirtualization/hostPools/sessionHostManagements/operationStatuses.
 *
 * Get Operation status for SessionHostManagement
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DesktopVirtualization/hostPools/{hostPoolName}/sessionHostManagements/default/operationStatuses/{operationId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-03-06-preview",
      "2024-01-16-preview",
      "2023-11-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DesktopVirtualization/hostPools/{hostPoolName}/sessionHostManagements/default/operationStatuses",
    "lro": false,
    "query": [
      {
        "arg": "isLatest",
        "wire": "isLatest",
      },
      {
        "arg": "type",
        "wire": "type",
      },
      {
        "arg": "isNonTerminal",
        "wire": "isNonTerminal",
      },
      {
        "arg": "correlationId",
        "wire": "correlationId",
      },
      {
        "arg": "action",
        "wire": "action",
      },
      {
        "arg": "isInitiatingOperation",
        "wire": "isInitiatingOperation",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-03-06-preview",
      "2024-01-16-preview",
      "2023-11-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.DesktopVirtualization",
    "resourceType": "hostPools/sessionHostManagements/operationStatuses",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DesktopVirtualization/hostPools/{hostPoolName}/sessionHostManagements/default/operationStatuses/{operationId}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "hostPoolName": "hostPoolName",
      "operationId": "name",
    },
    "knownApiVersions": [
      "2024-03-06-preview",
      "2024-01-16-preview",
      "2023-11-01-preview",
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

const SessionHostManagementOperationProgress: z.ZodType = z.looseObject({
  "executionStartTime": z.string().describe(
    "Time that the sessionHostManagement operation was created.",
  ).nullish(),
  "totalSessionHosts": z.number().int().describe(
    "The number of sessionHosts to be started in the sessionHostManagement operation.",
  ).nullish(),
  "sessionHostsInProgress": z.number().int().describe(
    "The number of sessionHosts in progress in the sessionHostManagement operation.",
  ).nullish(),
  "sessionHostsCompleted": z.number().int().describe(
    "The number of sessionHosts completed in the sessionHostManagement operation.",
  ).nullish(),
  "sessionHostsRollbackFailed": z.number().int().describe(
    "The number of sessionHosts rollback failed in the sessionHostManagement operation.",
  ).nullish(),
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

const HostPoolUpdateConfigurationProperties: z.ZodType = z.looseObject({
  "deleteOriginalVm": z.boolean().describe(
    "Whether not to save original disk. False by default.",
  ).nullish(),
  "maxVmsRemoved": z.number().int().describe(
    "The maximum number of virtual machines to be removed during hostpool update.",
  ).nullish(),
  "logOffDelayMinutes": z.number().int().describe(
    "Grace period before logging off users in minutes.",
  ).nullish(),
  "logOffMessage": z.string().describe(
    "Log off message sent to user for logoff. Default value is an empty string.",
  ).nullish(),
});

const SessionHostManagementProperties: z.ZodType = z.looseObject({
  "scheduledDateTimeZone": z.string().describe(
    "Time zone for sessionHostManagement operations as defined in https://docs.microsoft.com/dotnet/api/system.timezoneinfo.findsystemtimezonebyid. Must be set if useLocalTime is true.",
  ).nullish(),
  "update": HostPoolUpdateConfigurationProperties.describe(
    "Parameters for a hostpool update.",
  ).nullish(),
});

const SessionHostManagement: z.ZodType = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the resource").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Metadata pertaining to creation and last modification of the resource.",
  ).nullish(),
  "properties": SessionHostManagementProperties.describe(
    "Detailed properties for SessionHostManagement",
  ).nullish(),
});

const SessionHostManagementOperationStatusProperties: z.ZodType = z.looseObject(
  {
    "correlationId": z.string().describe("The Log Analytics.").nullish(),
    "type": z.string().describe("Type of sessionHostManagement operation.")
      .nullish(),
    "action": z.string().describe(
      "Action type of the current sessionHostManagement operation.",
    ).nullish(),
    "progress": SessionHostManagementOperationProgress.describe(
      "Progress information on the sessionHostManagement operation.",
    ).nullish(),
    "scheduledDateTime": z.string().describe(
      "The timestamp that the update is scheduled for.",
    ).nullish(),
    "sessionHostManagement": SessionHostManagement.describe(
      "SessionHostManagement properties used for the operation.",
    ).nullish(),
    "parentId": z.string().describe(
      "The resource ID of the operation that started this process.",
    ).nullish(),
  },
);

const SessionHostManagementOperationStatus: z.ZodType = z.looseObject({
  "id": z.string().describe("Fully qualified ID for the async operation.")
    .nullish(),
  "name": z.string().describe("Name of the async operation.").nullish(),
  "status": z.string().describe(
    "Operation status. Current defined values are < Scheduled | UpdatingSessionHosts | ValidatingSessionHostUpdate | Paused | Pausing | Cancelling | Resuming | Starting > | Succeeded | Failed | Canceled",
  ).nullish(),
  "percentComplete": z.number().describe(
    "Percent of the operation that is complete.",
  ).nullish(),
  "startTime": z.string().describe("The start time of the operation.")
    .nullish(),
  "endTime": z.string().describe("The end time of the operation.").nullish(),
  "operations": z.array(z.lazy(() => SessionHostManagementOperationStatus))
    .describe("The operations list.").nullish(),
  "error": ErrorDetail.describe("If present, details of the operation error.")
    .nullish(),
  "properties": SessionHostManagementOperationStatusProperties.describe(
    "The custom properties of the OperationStatus.",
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
  "hostPoolName": z.string().describe("Path parameter hostPoolName.")
    .optional(),
  "name": z.string().describe(
    "Name of the host-pool-session-host-management-operation-status (path parameter operationId).",
  ).optional(),
});

/** Swamp extension model for Microsoft.DesktopVirtualization/hostPools/sessionHostManagements/operationStatuses. Registered at `@swamp/azure/desktopvirtualization/host-pool-session-host-management-operation-status`. */
export const model = {
  type:
    "@swamp/azure/desktopvirtualization/host-pool-session-host-management-operation-status",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, hostPoolName, name",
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
        "Microsoft.DesktopVirtualization/hostPools/sessionHostManagements/operationStatuses as last read from Azure",
      schema: SessionHostManagementOperationStatus,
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
        "A host-pool-session-host-management-operation-status found by list, named from its ARM ID",
      schema: SessionHostManagementOperationStatus,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description: "Get Operation status for SessionHostManagement",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the host-pool-session-host-management-operation-status is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List host-pool-session-host-management-operation-status resources; each is stored as an item named from its ARM ID. Operations: list.",
      arguments: z.object({
        listOperation: z.enum(["list"]).default("list")
          .describe("Which list operation to call"),
        "isLatest": z.boolean().describe(
          "Returns the most recent sessionHostManagement operation.",
        ).optional(),
        "type": z.string().describe(
          "Filter based on the type of sessionHostManagement operation. Valid values are 'InitiateSessionHostUpdate' and 'ValidateSessionHostUpdate'",
        ).optional(),
        "isNonTerminal": z.boolean().describe(
          "Returns currently running operations. Ignored if 'isLatest' is true",
        ).optional(),
        "correlationId": z.string().describe(
          "CorrelationId of the sessionHostManagement operations to be returned.",
        ).optional(),
        "action": z.string().describe(
          "Action type for the Operation Status list to be filtered on. Valid actions are: start | retry | pause | resume | cancel).",
        ).optional(),
        "isInitiatingOperation": z.boolean().describe(
          "Filter option to only return operations that initiated a sessionHostManagement operation.",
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
