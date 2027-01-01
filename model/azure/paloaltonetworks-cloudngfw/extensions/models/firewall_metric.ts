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

// Auto-generated extension model for @swamp/azure/paloaltonetworks-cloudngfw/firewall-metric
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for PaloAltoNetworks.Cloudngfw/firewalls/metrics.
 *
 * Firewall Metrics Object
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/PaloAltoNetworks.Cloudngfw/firewalls/{firewallName}/metrics/default",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-27-preview",
      "2026-09-25-preview",
      "2026-08-27-preview",
      "2026-07-29-preview",
      "2026-06-01",
      "2026-05-11-preview",
      "2026-01-26-preview",
      "2025-10-08",
      "2025-07-07-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/PaloAltoNetworks.Cloudngfw/firewalls/{firewallName}/metrics/default",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-27-preview",
      "2026-09-25-preview",
      "2026-08-27-preview",
      "2026-07-29-preview",
      "2026-06-01",
      "2026-05-11-preview",
      "2026-01-26-preview",
      "2025-10-08",
      "2025-07-07-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/PaloAltoNetworks.Cloudngfw/firewalls/{firewallName}/metrics/default",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-11-27-preview",
      "2026-09-25-preview",
      "2026-08-27-preview",
      "2026-07-29-preview",
      "2026-06-01",
      "2026-05-11-preview",
      "2026-01-26-preview",
      "2025-10-08",
      "2025-07-07-preview",
    ],
  },
  "list:listByFirewalls": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/PaloAltoNetworks.Cloudngfw/firewalls/{firewallName}/metrics",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-27-preview",
      "2026-09-25-preview",
      "2026-08-27-preview",
      "2026-07-29-preview",
      "2026-06-01",
      "2026-05-11-preview",
      "2026-01-26-preview",
      "2025-10-08",
      "2025-07-07-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "PaloAltoNetworks.Cloudngfw",
    "resourceType": "firewalls/metrics",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/PaloAltoNetworks.Cloudngfw/firewalls/{firewallName}/metrics/default",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "firewallName": "firewallName",
    },
    "knownApiVersions": [
      "2026-11-27-preview",
      "2026-09-25-preview",
      "2026-08-27-preview",
      "2026-07-29-preview",
      "2026-06-01",
      "2026-05-11-preview",
      "2026-01-26-preview",
      "2025-10-08",
      "2025-07-07-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-10-08",
        null,
      ],
      [
        "properties",
        "2025-10-08",
        null,
      ],
      [
        "properties.applicationInsightsResourceId",
        "2025-10-08",
        null,
      ],
      [
        "properties.applicationInsightsConnectionString",
        "2025-10-08",
        null,
      ],
      [
        "properties.panEtag",
        "2025-10-08",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const MetricsObjectInput = z.object({
  "applicationInsightsResourceId": z.string().describe(
    "Resource Id of application insights resource",
  ),
  "applicationInsightsConnectionString": z.string().meta({ sensitive: true })
    .describe("Connection string of application insights resource"),
  "panEtag": z.string().describe(
    "read only string representing last create or update",
  ).nullish(),
});

const MetricsObjectCreate: z.ZodType = z.object({
  "applicationInsightsResourceId": z.string().nullish(),
  "applicationInsightsConnectionString": z.string().nullish(),
  "panEtag": z.string().nullish(),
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

const MetricsObject = z.looseObject({
  "applicationInsightsResourceId": z.string().describe(
    "Resource Id of application insights resource",
  ).nullish(),
  "applicationInsightsConnectionString": z.string().meta({ sensitive: true })
    .describe("Connection string of application insights resource").nullish(),
  "panEtag": z.string().describe(
    "read only string representing last create or update",
  ).nullish(),
  "provisioningState": z.string().describe(
    "Provisioning state of the resource.",
  ).nullish(),
});

const MetricsObjectFirewallResource = z.looseObject({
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
  "properties": MetricsObject.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": MetricsObjectCreate.nullish(),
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
  "subscriptionId": z.string().describe(
    "Subscription ID; defaults to AZURE_SUBSCRIPTION_ID.",
  ).optional(),
  "resourceGroupName": z.string().describe("Path parameter resourceGroupName.")
    .optional(),
  "firewallName": z.string().describe("Path parameter firewallName.")
    .optional(),
  "properties": MetricsObjectInput.describe(
    "The resource-specific properties for this resource. Set at create; cannot change.",
  ).nullish(),
});

/** Swamp extension model for PaloAltoNetworks.Cloudngfw/firewalls/metrics. Registered at `@swamp/azure/paloaltonetworks-cloudngfw/firewall-metric`. */
export const model = {
  type: "@swamp/azure/paloaltonetworks-cloudngfw/firewall-metric",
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
        "PaloAltoNetworks.Cloudngfw/firewalls/metrics as last read from Azure",
      schema: MetricsObjectFirewallResource,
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
      description: "A firewall-metric found by list, named from its ARM ID",
      schema: MetricsObjectFirewallResource,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the firewall-metric, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a MetricsObjectFirewallResource",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the firewall-metric is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Delete a MetricsObjectFirewallResource",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List firewall-metric resources; each is stored as an item named from its ARM ID. Operations: listByFirewalls.",
      arguments: z.object({
        listOperation: z.enum(["listByFirewalls"]).default("listByFirewalls")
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
