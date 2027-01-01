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

// Auto-generated extension model for @swamp/azure/quota/group-quota-resource-provider-location-setting
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Quota/groupQuotas/resourceProviders/locationSettings.
 *
 * The GroupQuota Enforcement status for a Azure Location/Region.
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
    "path":
      "/providers/Microsoft.Management/managementGroups/{managementGroupId}/providers/Microsoft.Quota/groupQuotas/{groupQuotaName}/resourceProviders/{resourceProviderName}/locationSettings/{location}",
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
      "2024-10-15-preview",
      "2023-06-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.Management/managementGroups/{managementGroupId}/providers/Microsoft.Quota/groupQuotas/{groupQuotaName}/resourceProviders/{resourceProviderName}/locationSettings/{location}",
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
      "2024-10-15-preview",
      "2023-06-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/providers/Microsoft.Management/managementGroups/{managementGroupId}/providers/Microsoft.Quota/groupQuotas/{groupQuotaName}/resourceProviders/{resourceProviderName}/locationSettings/{location}",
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
      "2024-10-15-preview",
      "2023-06-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.Management/managementGroups/{managementGroupId}/providers/Microsoft.Quota/groupQuotas/{groupQuotaName}/resourceProviders/{resourceProviderName}/locationSettings",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-07-15",
      "2025-03-15-preview",
      "2024-10-15-preview",
      "2023-06-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Quota",
    "resourceType": "groupQuotas/resourceProviders/locationSettings",
    "instancePath":
      "/providers/Microsoft.Management/managementGroups/{managementGroupId}/providers/Microsoft.Quota/groupQuotas/{groupQuotaName}/resourceProviders/{resourceProviderName}/locationSettings/{location}",
    "pathParams": {
      "managementGroupId": "managementGroupId",
      "groupQuotaName": "groupQuotaName",
      "resourceProviderName": "resourceProviderName",
      "location": "name",
    },
    "knownApiVersions": [
      "2026-12-01-preview",
      "2026-09-01-preview",
      "2025-09-01",
      "2025-07-15",
      "2025-03-15-preview",
      "2024-10-15-preview",
      "2023-06-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-09-01",
        null,
      ],
      [
        "properties",
        "2025-07-15",
        null,
      ],
      [
        "properties.enforcementEnabled",
        "2025-07-15",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const GroupQuotasEnforcementStatusPropertiesInput = z.object({
  "enforcementEnabled": z.string().describe(
    "Is the GroupQuota Enforcement enabled for the Azure region. Known values: Enabled, Disabled, NotAvailable.",
  ).nullish(),
});

const GroupQuotasEnforcementStatusPropertiesCreate: z.ZodType = z.object({
  "enforcementEnabled": z.string().nullish(),
});

const GroupQuotasEnforcementStatusPropertiesUpdate: z.ZodType = z.object({
  "enforcementEnabled": z.string().nullish(),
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

const GroupQuotasEnforcementStatusProperties = z.looseObject({
  "enforcementEnabled": z.string().describe(
    "Is the GroupQuota Enforcement enabled for the Azure region.",
  ).nullish(),
  "enforcedGroupName": z.string().describe(
    "The name of the group that is enforced.",
  ).nullish(),
  "provisioningState": z.string().describe("Request status.").nullish(),
  "faultCode": z.string().describe("Details of the failure.").nullish(),
});

const GroupQuotasEnforcementStatus = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the Azure region.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": GroupQuotasEnforcementStatusProperties.nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": GroupQuotasEnforcementStatusPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": GroupQuotasEnforcementStatusPropertiesUpdate.nullish(),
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
  "managementGroupId": z.string().describe("Path parameter managementGroupId.")
    .optional(),
  "groupQuotaName": z.string().describe("Path parameter groupQuotaName.")
    .optional(),
  "resourceProviderName": z.string().describe(
    "Path parameter resourceProviderName.",
  ).optional(),
  "name": z.string().describe(
    "Name of the group-quota-resource-provider-location-setting (path parameter location).",
  ).optional(),
  "properties": GroupQuotasEnforcementStatusPropertiesInput.nullish(),
});

/** Swamp extension model for Microsoft.Quota/groupQuotas/resourceProviders/locationSettings. Registered at `@swamp/azure/quota/group-quota-resource-provider-location-setting`. */
export const model = {
  type: "@swamp/azure/quota/group-quota-resource-provider-location-setting",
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
      toVersion: "2026.12.19.1",
      description: "Methods added: list",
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
        "Microsoft.Quota/groupQuotas/resourceProviders/locationSettings as last read from Azure",
      schema: GroupQuotasEnforcementStatus,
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
        "A group-quota-resource-provider-location-setting found by list, named from its ARM ID",
      schema: GroupQuotasEnforcementStatus,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the group-quota-resource-provider-location-setting, or converge it to the definition (PUT is idempotent).",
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
        "Gets the GroupQuotas enforcement settings for the ResourceProvider/location. The locations, where GroupQuota enforcement is not enabled will return Not Found.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the group-quota-resource-provider-location-setting is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "Enables the GroupQuotas enforcement for the resource provider and the location specified. The resource provider will start using the group quotas as the overall quota for the subscriptions included in the GroupQuota.  The subscriptions cannot request quota at subscription level since it is now part of an enforced group.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    list: {
      description:
        "List group-quota-resource-provider-location-setting resources; each is stored as an item named from its ARM ID. Operations: list.",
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
