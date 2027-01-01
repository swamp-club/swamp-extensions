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

// Auto-generated extension model for @swamp/azure/datareplication/replication-vault-event
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.DataReplication/replicationVaults/events.
 *
 * Event model.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataReplication/replicationVaults/{vaultName}/events/{eventName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-05-01",
      "2024-09-01",
      "2021-02-16-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataReplication/replicationVaults/{vaultName}/events",
    "lro": false,
    "query": [
      {
        "arg": "odataOptions",
        "wire": "odataOptions",
      },
      {
        "arg": "continuationToken",
        "wire": "continuationToken",
      },
      {
        "arg": "pageSize",
        "wire": "pageSize",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-05-01",
      "2024-09-01",
      "2021-02-16-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.DataReplication",
    "resourceType": "replicationVaults/events",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataReplication/replicationVaults/{vaultName}/events/{eventName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "vaultName": "vaultName",
      "eventName": "name",
    },
    "knownApiVersions": [
      "2026-05-01",
      "2024-09-01",
      "2021-02-16-preview",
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

const InnerHealthErrorModel = z.looseObject({
  "code": z.string().describe("Gets or sets the error code.").nullish(),
  "healthCategory": z.string().describe("Gets or sets the health category.")
    .nullish(),
  "category": z.string().describe("Gets or sets the error category.").nullish(),
  "severity": z.string().describe("Gets or sets the error severity.").nullish(),
  "source": z.string().describe("Gets or sets the error source.").nullish(),
  "creationTime": z.string().describe("Gets or sets the error creation time.")
    .nullish(),
  "isCustomerResolvable": z.boolean().describe(
    "Gets or sets a value indicating whether the error is customer resolvable.",
  ).nullish(),
  "summary": z.string().describe("Gets or sets the error summary.").nullish(),
  "message": z.string().describe("Gets or sets the error message.").nullish(),
  "causes": z.string().describe("Gets or sets possible causes of the error.")
    .nullish(),
  "recommendation": z.string().describe(
    "Gets or sets recommended action to resolve the error.",
  ).nullish(),
});

const HealthErrorModel = z.looseObject({
  "affectedResourceType": z.string().describe(
    "Gets or sets the type of affected resource type.",
  ).nullish(),
  "affectedResourceCorrelationIds": z.array(z.string()).describe(
    "Gets or sets the list of affected resource correlation Ids. This can be used to uniquely identify the count of items affected by a specific category and severity as well as count of item affected by an specific issue.",
  ).nullish(),
  "childErrors": z.array(InnerHealthErrorModel).describe(
    "Gets or sets a list of child health errors associated with this error.",
  ).nullish(),
  "code": z.string().describe("Gets or sets the error code.").nullish(),
  "healthCategory": z.string().describe("Gets or sets the health category.")
    .nullish(),
  "category": z.string().describe("Gets or sets the error category.").nullish(),
  "severity": z.string().describe("Gets or sets the error severity.").nullish(),
  "source": z.string().describe("Gets or sets the error source.").nullish(),
  "creationTime": z.string().describe("Gets or sets the error creation time.")
    .nullish(),
  "isCustomerResolvable": z.boolean().describe(
    "Gets or sets a value indicating whether the error is customer resolvable.",
  ).nullish(),
  "summary": z.string().describe("Gets or sets the error summary.").nullish(),
  "message": z.string().describe("Gets or sets the error message.").nullish(),
  "causes": z.string().describe("Gets or sets possible causes of the error.")
    .nullish(),
  "recommendation": z.string().describe(
    "Gets or sets recommended action to resolve the error.",
  ).nullish(),
});

const EventModelCustomProperties = z.looseObject({});

const EventModelProperties = z.looseObject({
  "resourceType": z.string().describe("Gets or sets the resource type.")
    .nullish(),
  "resourceName": z.string().describe("Gets or sets the resource name.")
    .nullish(),
  "eventType": z.string().describe("Gets or sets the event type.").nullish(),
  "eventName": z.string().describe("Gets or sets the event name.").nullish(),
  "timeOfOccurrence": z.string().describe(
    "Gets or sets the time at which the event occurred at source.",
  ).nullish(),
  "severity": z.string().describe("Gets or sets the event severity.").nullish(),
  "description": z.string().describe("Gets or sets the event description.")
    .nullish(),
  "correlationId": z.string().describe("Gets or sets the event correlation Id.")
    .nullish(),
  "healthErrors": z.array(HealthErrorModel).describe(
    "Gets or sets the errors associated with this event.",
  ).nullish(),
  "customProperties": EventModelCustomProperties.describe(
    "Event model custom properties.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "Gets or sets the provisioning state of the event.",
  ).nullish(),
});

const EventModel = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The event name.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": EventModelProperties.describe(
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
  "vaultName": z.string().describe("Path parameter vaultName.").optional(),
  "name": z.string().describe(
    "Name of the replication-vault-event (path parameter eventName).",
  ).optional(),
});

/** Swamp extension model for Microsoft.DataReplication/replicationVaults/events. Registered at `@swamp/azure/datareplication/replication-vault-event`. */
export const model = {
  type: "@swamp/azure/datareplication/replication-vault-event",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description: "Added: subscriptionId, resourceGroupName, vaultName, name",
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
        "Microsoft.DataReplication/replicationVaults/events as last read from Azure",
      schema: EventModel,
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
        "A replication-vault-event found by list, named from its ARM ID",
      schema: EventModel,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description: "Gets the details of the event.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the replication-vault-event is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List replication-vault-event resources; each is stored as an item named from its ARM ID. Operations: list.",
      arguments: z.object({
        listOperation: z.enum(["list"]).default("list")
          .describe("Which list operation to call"),
        "odataOptions": z.string().describe("OData options.").optional(),
        "continuationToken": z.string().describe("Continuation token.")
          .optional(),
        "pageSize": z.number().int().describe("Page size.").optional(),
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
