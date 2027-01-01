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

// Auto-generated extension model for @swamp/azure/infrastructureinsights-admin/region-health-alert
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.InfrastructureInsights.Admin/regionHealths/alerts.
 *
 * Returns the requested an alert.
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
  listResources,
  type ModelContext,
  type OpDescriptor,
  readState,
  type ResourceDescriptor,
  runAction,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.InfrastructureInsights.Admin/regionHealths/{location}/alerts/{alertName}",
    "lro": false,
    "query": [
      {
        "arg": "user",
        "wire": "user",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2016-05-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.InfrastructureInsights.Admin/regionHealths/{location}/alerts/{alertName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2016-05-01",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.InfrastructureInsights.Admin/regionHealths/{location}/alerts",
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
      "2016-05-01",
    ],
  },
  "repair": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.InfrastructureInsights.Admin/regionHealths/{location}/alerts/{alertName}/repair",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2016-05-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.InfrastructureInsights.Admin",
    "resourceType": "regionHealths/alerts",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.InfrastructureInsights.Admin/regionHealths/{location}/alerts/{alertName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "location": "location",
      "alertName": "name",
    },
    "knownApiVersions": [
      "2016-05-01",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const AlertModelInput = z.object({
  "closedTimestamp": z.string().describe("Timestamp when the alert was closed.")
    .nullish(),
  "createdTimestamp": z.string().describe(
    "Timestamp when the alert was created.",
  ).nullish(),
  "description": z.array(z.record(z.string(), z.string().nullable())).describe(
    "Description of the alert.",
  ).nullish(),
  "faultId": z.string().describe("Gets or sets the fault ID of the alert.")
    .nullish(),
  "alertId": z.string().describe("Gets or sets the ID of the alert.").nullish(),
  "faultTypeId": z.string().describe(
    "Gets or sets the fault type ID of the alert.",
  ).nullish(),
  "lastUpdatedTimestamp": z.string().describe(
    "Timestamp when the alert was last updated.",
  ).nullish(),
  "alertProperties": z.record(z.string(), z.string().nullable()).describe(
    "Properties of the alert.",
  ).nullish(),
  "remediation": z.array(z.record(z.string(), z.string().nullable())).describe(
    "Gets or sets the admin friendly remediation instructions for the alert.",
  ).nullish(),
  "resourceRegistrationId": z.string().describe(
    "Gets or sets the registration ID of the resource associated with the alert. If the alert is not associated with a resource, the resource registration ID is null.",
  ).nullish(),
  "resourceProviderRegistrationId": z.string().describe(
    "Gets or sets the registration ID of the service the alert belongs to.",
  ).nullish(),
  "severity": z.string().describe("Severity of the alert.").nullish(),
  "state": z.string().describe("State of the alert.").nullish(),
  "title": z.string().describe(
    "Gets or sets the Resource ID for the impacted item.",
  ).nullish(),
  "impactedResourceId": z.string().describe(
    "Gets or sets the Resource ID for the impacted item.",
  ).nullish(),
  "impactedResourceDisplayName": z.string().describe(
    "Display name for the impacted item.",
  ).nullish(),
  "closedByUserAlias": z.string().describe("User alias who closed the alert.")
    .nullish(),
  "hasValidRemediationAction": z.boolean().describe(
    "Indicates if the alert can be remediated.",
  ).nullish(),
});

const AlertModelCreate: z.ZodType = z.object({
  "closedTimestamp": z.string().nullish(),
  "createdTimestamp": z.string().nullish(),
  "description": z.array(z.record(z.string(), z.string().nullable())).nullish(),
  "faultId": z.string().nullish(),
  "alertId": z.string().nullish(),
  "faultTypeId": z.string().nullish(),
  "lastUpdatedTimestamp": z.string().nullish(),
  "alertProperties": z.record(z.string(), z.string().nullable()).nullish(),
  "remediation": z.array(z.record(z.string(), z.string().nullable())).nullish(),
  "resourceRegistrationId": z.string().nullish(),
  "resourceProviderRegistrationId": z.string().nullish(),
  "severity": z.string().nullish(),
  "state": z.string().nullish(),
  "title": z.string().nullish(),
  "impactedResourceId": z.string().nullish(),
  "impactedResourceDisplayName": z.string().nullish(),
  "closedByUserAlias": z.string().nullish(),
  "hasValidRemediationAction": z.boolean().nullish(),
});

const AlertModel = z.looseObject({
  "closedTimestamp": z.string().describe("Timestamp when the alert was closed.")
    .nullish(),
  "createdTimestamp": z.string().describe(
    "Timestamp when the alert was created.",
  ).nullish(),
  "description": z.array(z.record(z.string(), z.string().nullable())).describe(
    "Description of the alert.",
  ).nullish(),
  "faultId": z.string().describe("Gets or sets the fault ID of the alert.")
    .nullish(),
  "alertId": z.string().describe("Gets or sets the ID of the alert.").nullish(),
  "faultTypeId": z.string().describe(
    "Gets or sets the fault type ID of the alert.",
  ).nullish(),
  "lastUpdatedTimestamp": z.string().describe(
    "Timestamp when the alert was last updated.",
  ).nullish(),
  "alertProperties": z.record(z.string(), z.string().nullable()).describe(
    "Properties of the alert.",
  ).nullish(),
  "remediation": z.array(z.record(z.string(), z.string().nullable())).describe(
    "Gets or sets the admin friendly remediation instructions for the alert.",
  ).nullish(),
  "resourceRegistrationId": z.string().describe(
    "Gets or sets the registration ID of the resource associated with the alert. If the alert is not associated with a resource, the resource registration ID is null.",
  ).nullish(),
  "resourceProviderRegistrationId": z.string().describe(
    "Gets or sets the registration ID of the service the alert belongs to.",
  ).nullish(),
  "severity": z.string().describe("Severity of the alert.").nullish(),
  "state": z.string().describe("State of the alert.").nullish(),
  "title": z.string().describe(
    "Gets or sets the Resource ID for the impacted item.",
  ).nullish(),
  "impactedResourceId": z.string().describe(
    "Gets or sets the Resource ID for the impacted item.",
  ).nullish(),
  "impactedResourceDisplayName": z.string().describe(
    "Display name for the impacted item.",
  ).nullish(),
  "closedByUserAlias": z.string().describe("User alias who closed the alert.")
    .nullish(),
  "hasValidRemediationAction": z.boolean().describe(
    "Indicates if the alert can be remediated.",
  ).nullish(),
});

const Alert = z.looseObject({
  "id": z.string().describe("Fully qualified resource Id for the resource")
    .nullish(),
  "name": z.string().describe("The name of the resource").nullish(),
  "type": z.string().describe("The type of the resource.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe("The Azure Region where the resource lives")
    .nullish(),
  "properties": AlertModel.describe("Contains information related to alerts.")
    .nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": AlertModelCreate.nullish(),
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
  "resourceGroupName": z.string().describe("Path parameter resourceGroupName.")
    .optional(),
  "location": z.string().describe("Path parameter location.").optional(),
  "name": z.string().describe(
    "Name of the region-health-alert (path parameter alertName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "properties": AlertModelInput.describe(
    "Contains information related to alerts.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.InfrastructureInsights.Admin/regionHealths/alerts. Registered at `@swamp/azure/infrastructureinsights-admin/region-health-alert`. */
export const model = {
  type: "@swamp/azure/infrastructureinsights-admin/region-health-alert",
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
        "Microsoft.InfrastructureInsights.Admin/regionHealths/alerts as last read from Azure",
      schema: Alert,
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
      description: "A region-health-alert found by list, named from its ARM ID",
      schema: Alert,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the region-health-alert, or converge it to the definition (PUT is idempotent).",
      arguments: z.object({
        "user": z.string().describe(
          "The username used to perform the operation.",
        ),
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
      description: "Returns the requested an alert.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the region-health-alert is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List region-health-alert resources; each is stored as an item named from its ARM ID. Operations: list.",
      arguments: z.object({
        listOperation: z.enum(["list"]).default("list")
          .describe("Which list operation to call"),
        "$filter": z.string().describe("OData filter parameter.").optional(),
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
    "repair": {
      description: "Repairs an alert.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["repair"], "repair", args, true),
    },
  },
};
