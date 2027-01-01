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

// Auto-generated extension model for @swamp/azure/quota/quota
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Quota/quotas.
 *
 * Quota limit.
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
  patchResource,
  readState,
  type ResourceDescriptor,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path": "/{scope}/providers/Microsoft.Quota/quotas/{resourceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-12-01-preview",
      "2026-09-01-preview",
      "2025-09-01",
      "2025-07-15",
      "2025-03-15-preview",
      "2025-03-01",
      "2024-12-18-preview",
      "2024-10-15-preview",
      "2023-06-01-preview",
      "2023-02-01",
      "2021-03-15-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path": "/{scope}/providers/Microsoft.Quota/quotas/{resourceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-12-01-preview",
      "2026-09-01-preview",
      "2025-09-01",
      "2025-07-15",
      "2025-03-15-preview",
      "2025-03-01",
      "2024-12-18-preview",
      "2024-10-15-preview",
      "2023-06-01-preview",
      "2023-02-01",
      "2021-03-15-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path": "/{scope}/providers/Microsoft.Quota/quotas/{resourceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-12-01-preview",
      "2026-09-01-preview",
      "2025-09-01",
      "2025-07-15",
      "2025-03-15-preview",
      "2025-03-01",
      "2024-12-18-preview",
      "2024-10-15-preview",
      "2023-06-01-preview",
      "2023-02-01",
      "2021-03-15-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path": "/{scope}/providers/Microsoft.Quota/quotas",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-12-01-preview",
      "2026-09-01-preview",
      "2025-09-01",
      "2025-07-15",
      "2025-03-15-preview",
      "2025-03-01",
      "2024-12-18-preview",
      "2024-10-15-preview",
      "2023-06-01-preview",
      "2023-02-01",
      "2021-03-15-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Quota",
    "resourceType": "quotas",
    "instancePath": "/{scope}/providers/Microsoft.Quota/quotas/{resourceName}",
    "pathParams": {
      "scope": "scope",
      "resourceName": "name",
    },
    "knownApiVersions": [
      "2026-12-01-preview",
      "2026-09-01-preview",
      "2025-09-01",
      "2025-07-15",
      "2025-03-15-preview",
      "2025-03-01",
      "2024-12-18-preview",
      "2024-10-15-preview",
      "2023-06-01-preview",
      "2023-02-01",
      "2021-03-15-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-09-01",
        null,
      ],
      [
        "properties",
        "2023-02-01",
        null,
      ],
      [
        "properties.limit",
        "2023-02-01",
        null,
      ],
      [
        "properties.limit.limitObjectType",
        "2023-02-01",
        null,
      ],
      [
        "properties.name",
        "2023-02-01",
        null,
      ],
      [
        "properties.name.value",
        "2023-02-01",
        null,
      ],
      [
        "properties.resourceType",
        "2023-02-01",
        null,
      ],
      [
        "properties.properties",
        "2023-02-01",
        null,
      ],
      [
        "properties.comment",
        "2026-12-01-preview",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const LimitJsonObjectInput = z.looseObject({
  "limitObjectType": z.string().describe(
    "The limit object type. Known values: LimitValue.",
  ),
});

const ResourceNameInput = z.object({
  "value": z.string().describe("Resource name.").nullish(),
});

const QuotaPropertiesInput = z.object({
  "limit": LimitJsonObjectInput.describe("Resource quota limit properties.")
    .nullish(),
  "name": ResourceNameInput.describe(
    "Resource name provided by the resource provider. Use this property name when requesting quota.",
  ).nullish(),
  "resourceType": z.string().describe(
    "The name of the resource type. Optional field.",
  ).nullish(),
  "properties": z.unknown().describe(
    "Additional properties for the specific resource provider.",
  ).nullish(),
  "comment": z.string().describe(
    "Optional reason for the quota request. Echoed in a synchronous (200) quota update response and returned in the quota request details. Not returned when reading current quota limits, so it's absent from the final result of a quota update that completes asynchronously. Don't include personal or confidential information.",
  ).nullish(),
});

const LimitObjectCreate: z.ZodType = z.object({
  "limitObjectType": z.literal("LimitValue"),
  "value": z.number().int().nullish(),
  "limitType": z.string().nullish(),
});

const LimitJsonObjectCreate: z.ZodType = z.union([
  LimitObjectCreate,
  z.object({
    "limitObjectType": z.string().nullish(),
  }),
]);

const ResourceNameCreate: z.ZodType = z.object({
  "value": z.string().nullish(),
});

const QuotaPropertiesCreate: z.ZodType = z.object({
  "limit": LimitJsonObjectCreate.nullish(),
  "name": ResourceNameCreate.nullish(),
  "resourceType": z.string().nullish(),
  "properties": z.unknown().nullish(),
  "comment": z.string().nullish(),
});

const LimitObjectUpdate: z.ZodType = z.object({
  "limitObjectType": z.literal("LimitValue"),
  "value": z.number().int().nullish(),
  "limitType": z.string().nullish(),
});

const LimitJsonObjectUpdate: z.ZodType = z.union([
  LimitObjectUpdate,
  z.object({
    "limitObjectType": z.string().nullish(),
  }),
]);

const ResourceNameUpdate: z.ZodType = z.object({
  "value": z.string().nullish(),
});

const QuotaPropertiesUpdate: z.ZodType = z.object({
  "limit": LimitJsonObjectUpdate.nullish(),
  "name": ResourceNameUpdate.nullish(),
  "resourceType": z.string().nullish(),
  "properties": z.unknown().nullish(),
  "comment": z.string().nullish(),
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

const LimitJsonObject = z.looseObject({
  "limitObjectType": z.string().describe("The limit object type.").nullish(),
});

const ResourceName = z.looseObject({
  "value": z.string().describe("Resource name.").nullish(),
  "localizedValue": z.string().describe("Resource display name.").nullish(),
});

const QuotaProperties = z.looseObject({
  "limit": LimitJsonObject.describe("Resource quota limit properties.")
    .nullish(),
  "unit": z.string().describe(
    "The quota units, such as Count and Bytes. When requesting quota, use the **unit** value returned in the GET response in the request body of your PUT operation.",
  ).nullish(),
  "name": ResourceName.describe(
    "Resource name provided by the resource provider. Use this property name when requesting quota.",
  ).nullish(),
  "resourceType": z.string().describe(
    "The name of the resource type. Optional field.",
  ).nullish(),
  "quotaPeriod": z.string().describe(
    "The time period over which the quota usage values are summarized. For example:\n*P1D (per one day)\n*PT1M (per one minute)\n*PT1S (per one second).\nThis parameter is optional because, for some resources like compute, the period is irrelevant.",
  ).nullish(),
  "isQuotaApplicable": z.boolean().describe(
    "States if quota can be requested for this resource.",
  ).nullish(),
  "properties": z.unknown().describe(
    "Additional properties for the specific resource provider.",
  ).nullish(),
  "comment": z.string().describe(
    "Optional reason for the quota request. Echoed in a synchronous (200) quota update response and returned in the quota request details. Not returned when reading current quota limits, so it's absent from the final result of a quota update that completes asynchronously. Don't include personal or confidential information.",
  ).nullish(),
});

const CurrentQuotaLimitBase = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe(
    "Resource name for a given resource provider. For example:\n- SKU name for Microsoft.Compute\n- SKU or TotalLowPriorityCores for Microsoft.MachineLearningServices\n For Microsoft.Network PublicIPAddresses.",
  ).nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": QuotaProperties.describe(
    "Quota properties for the specified resource, based on the API called, Quotas or Usages.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": QuotaPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": QuotaPropertiesUpdate.nullish(),
});

const REQUIRED: string[] = [];

/** The PUT body: the Create-visible fields of the global arguments. */
const CREATE_BODY: BodySpec = { schema: CreateBodySchema };

/** The PATCH body: the Update-visible fields of the global arguments. */
const UPDATE_BODY: BodySpec = { schema: UpdateBodySchema };

const GlobalArgsSchema = z.object({
  accessToken: z.string().meta({ sensitive: true }).describe(
    "ARM bearer token; overrides AZURE_ACCESS_TOKEN. Wire with a vault.get(...) expression.",
  ).optional(),
  endpoint: z.string().describe(
    "ARM endpoint; selects the cloud and so the API version. Defaults to AZURE_ARM_ENDPOINT, AZURE_RESOURCE_MANAGER_ENDPOINT, then https://management.azure.com.",
  ).optional(),
  "scope": z.string().describe(
    "Resource ID this quota applies to (path parameter scope).",
  ).optional(),
  "name": z.string().describe(
    "Name of the quota (path parameter resourceName).",
  ).optional(),
  "properties": QuotaPropertiesInput.describe(
    "Quota properties for the specified resource, based on the API called, Quotas or Usages.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Quota/quotas. Registered at `@swamp/azure/quota/quota`. */
export const model = {
  type: "@swamp/azure/quota/quota",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.18.2",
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
      description: "Microsoft.Quota/quotas as last read from Azure",
      schema: CurrentQuotaLimitBase,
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
      description: "A quota found by list, named from its ARM ID",
      schema: CurrentQuotaLimitBase,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the quota, or converge it to the definition (PUT is idempotent).",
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
        "Get the quota limit of a resource. The response can be used to determine the remaining quota to calculate a new quota limit that can be submitted with a PUT request.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the quota is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "Update the quota limit for a specific resource to the specified value:",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    list: {
      description:
        "List quota resources; each is stored as an item named from its ARM ID. Operations: list.",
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
