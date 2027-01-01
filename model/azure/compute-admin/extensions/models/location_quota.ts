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

// Auto-generated extension model for @swamp/azure/compute-admin/location-quota
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Compute.Admin/locations/quotas.
 *
 * Get an existing Compute Quota.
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
      "/subscriptions/{subscriptionId}/providers/Microsoft.Compute.Admin/locations/{location}/quotas/{quotaName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-01-01",
      "2018-02-09",
      "2015-12-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Compute.Admin/locations/{location}/quotas/{quotaName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-01-01",
      "2018-02-09",
      "2015-12-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Compute.Admin/locations/{location}/quotas/{quotaName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2021-01-01",
      "2018-02-09",
      "2015-12-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Compute.Admin/locations/{location}/quotas",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-01-01",
      "2018-02-09",
      "2015-12-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Compute.Admin",
    "resourceType": "locations/quotas",
    "instancePath":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Compute.Admin/locations/{location}/quotas/{quotaName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "location": "location",
      "quotaName": "name",
    },
    "knownApiVersions": [
      "2021-01-01",
      "2018-02-09",
      "2015-12-01-preview",
    ],
    "fieldVersions": [
      [
        "location",
        "2018-02-09",
        null,
      ],
      [
        "properties",
        "2018-02-09",
        null,
      ],
      [
        "properties.availabilitySetCount",
        "2018-02-09",
        null,
      ],
      [
        "properties.coresLimit",
        "2018-02-09",
        null,
      ],
      [
        "properties.virtualMachineCount",
        "2018-02-09",
        null,
      ],
      [
        "properties.vmScaleSetCount",
        "2018-02-09",
        null,
      ],
      [
        "properties.maxAllocationStandardManagedDisksAndSnapshots",
        "2018-02-09",
        null,
      ],
      [
        "properties.maxAllocationPremiumManagedDisksAndSnapshots",
        "2018-02-09",
        null,
      ],
      [
        "properties.ddagpuCount",
        "2021-01-01",
        null,
      ],
      [
        "properties.partitionedGpuCount",
        "2021-01-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const QuotaPropertiesInput = z.object({
  "availabilitySetCount": z.number().int().describe(
    "Maximum number of availability sets allowed.",
  ).nullish(),
  "coresLimit": z.number().int().describe("Maximum number of cores allowed.")
    .nullish(),
  "virtualMachineCount": z.number().int().describe(
    "Maximum number of virtual machines allowed.",
  ).nullish(),
  "vmScaleSetCount": z.number().int().describe(
    "Maximum number of scale sets allowed.",
  ).nullish(),
  "maxAllocationStandardManagedDisksAndSnapshots": z.number().int().describe(
    "Maximum number of managed disks and snapshots of type standard allowed.",
  ).nullish(),
  "maxAllocationPremiumManagedDisksAndSnapshots": z.number().int().describe(
    "Maximum number of managed disks and snapshots of type premium allowed.",
  ).nullish(),
  "ddagpuCount": z.number().int().describe(
    "Maximum number of dda gpus allowed.",
  ).nullish(),
  "partitionedGpuCount": z.number().int().describe(
    "Maximum number of partitioned gpus allowed.",
  ).nullish(),
});

const QuotaPropertiesCreate: z.ZodType = z.object({
  "availabilitySetCount": z.number().int().nullish(),
  "coresLimit": z.number().int().nullish(),
  "virtualMachineCount": z.number().int().nullish(),
  "vmScaleSetCount": z.number().int().nullish(),
  "maxAllocationStandardManagedDisksAndSnapshots": z.number().int().nullish(),
  "maxAllocationPremiumManagedDisksAndSnapshots": z.number().int().nullish(),
  "ddagpuCount": z.number().int().nullish(),
  "partitionedGpuCount": z.number().int().nullish(),
});

const QuotaProperties = z.looseObject({
  "availabilitySetCount": z.number().int().describe(
    "Maximum number of availability sets allowed.",
  ).nullish(),
  "coresLimit": z.number().int().describe("Maximum number of cores allowed.")
    .nullish(),
  "virtualMachineCount": z.number().int().describe(
    "Maximum number of virtual machines allowed.",
  ).nullish(),
  "vmScaleSetCount": z.number().int().describe(
    "Maximum number of scale sets allowed.",
  ).nullish(),
  "maxAllocationStandardManagedDisksAndSnapshots": z.number().int().describe(
    "Maximum number of managed disks and snapshots of type standard allowed.",
  ).nullish(),
  "maxAllocationPremiumManagedDisksAndSnapshots": z.number().int().describe(
    "Maximum number of managed disks and snapshots of type premium allowed.",
  ).nullish(),
  "ddagpuCount": z.number().int().describe(
    "Maximum number of dda gpus allowed.",
  ).nullish(),
  "partitionedGpuCount": z.number().int().describe(
    "Maximum number of partitioned gpus allowed.",
  ).nullish(),
});

const Quota = z.looseObject({
  "id": z.string().describe("ID of the resource.").nullish(),
  "name": z.string().describe("Name of the resource.").nullish(),
  "type": z.string().describe("Type of Resource.").nullish(),
  "location": z.string().describe("Location of the resource.").nullish(),
  "properties": QuotaProperties.describe("Compute Quota properties.").nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": QuotaPropertiesCreate.nullish(),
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
  "location": z.string().describe("Path parameter location.").optional(),
  "name": z.string().describe(
    "Name of the location-quota (path parameter quotaName).",
  ).optional(),
  "properties": QuotaPropertiesInput.describe("Compute Quota properties.")
    .nullish(),
});

/** Swamp extension model for Microsoft.Compute.Admin/locations/quotas. Registered at `@swamp/azure/compute-admin/location-quota`. */
export const model = {
  type: "@swamp/azure/compute-admin/location-quota",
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
        "Microsoft.Compute.Admin/locations/quotas as last read from Azure",
      schema: Quota,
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
      description: "A location-quota found by list, named from its ARM ID",
      schema: Quota,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the location-quota, or converge it to the definition (PUT is idempotent).",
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
      description: "Get an existing Compute Quota.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the location-quota is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Delete an existing Compute quota.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List location-quota resources; each is stored as an item named from its ARM ID. Operations: list.",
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
