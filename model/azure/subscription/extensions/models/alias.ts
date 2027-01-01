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

// Auto-generated extension model for @swamp/azure/subscription/alias
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Subscription/aliases.
 *
 * Subscription Information with the alias.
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
    "path": "/providers/Microsoft.Subscription/aliases/{aliasName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-11-01-preview",
      "2024-08-01-preview",
      "2021-10-01",
      "2020-09-01",
      "2019-10-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path": "/providers/Microsoft.Subscription/aliases/{aliasName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-11-01-preview",
      "2024-08-01-preview",
      "2021-10-01",
      "2020-09-01",
      "2019-10-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path": "/providers/Microsoft.Subscription/aliases/{aliasName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2025-11-01-preview",
      "2024-08-01-preview",
      "2021-10-01",
      "2020-09-01",
      "2019-10-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path": "/providers/Microsoft.Subscription/aliases",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-11-01-preview",
      "2024-08-01-preview",
      "2021-10-01",
      "2020-09-01",
      "2019-10-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Subscription",
    "resourceType": "aliases",
    "instancePath": "/providers/Microsoft.Subscription/aliases/{aliasName}",
    "pathParams": {
      "aliasName": "name",
    },
    "knownApiVersions": [
      "2025-11-01-preview",
      "2024-08-01-preview",
      "2021-10-01",
      "2020-09-01",
      "2019-10-01-preview",
    ],
    "fieldVersions": [
      [
        "properties",
        "2020-09-01",
        null,
      ],
      [
        "properties.displayName",
        "2020-09-01",
        null,
      ],
      [
        "properties.workload",
        "2020-09-01",
        null,
      ],
      [
        "properties.billingScope",
        "2020-09-01",
        null,
      ],
      [
        "properties.subscriptionId",
        "2020-09-01",
        null,
      ],
      [
        "properties.resellerId",
        "2020-09-01",
        null,
      ],
      [
        "properties.additionalProperties",
        "2021-10-01",
        null,
      ],
      [
        "properties.additionalProperties.managementGroupId",
        "2021-10-01",
        null,
      ],
      [
        "properties.additionalProperties.subscriptionTenantId",
        "2021-10-01",
        null,
      ],
      [
        "properties.additionalProperties.subscriptionOwnerId",
        "2021-10-01",
        null,
      ],
      [
        "properties.additionalProperties.tags",
        "2021-10-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const PutAliasRequestAdditionalPropertiesInput = z.object({
  "managementGroupId": z.string().describe(
    "Management group Id for the subscription.",
  ).nullish(),
  "subscriptionTenantId": z.string().describe("Tenant Id of the subscription")
    .nullish(),
  "subscriptionOwnerId": z.string().describe("Owner Id of the subscription")
    .nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "Tags for the subscription",
  ).nullish(),
});

const PutAliasRequestPropertiesInput = z.object({
  "displayName": z.string().describe("The friendly name of the subscription.")
    .nullish(),
  "workload": z.string().describe(
    "The workload type of the subscription. It can be either Production or DevTest. Known values: Production, DevTest.",
  ).nullish(),
  "billingScope": z.string().describe(
    "Billing scope of the subscription.\nFor CustomerLed and FieldLed - /billingAccounts/{billingAccountName}/billingProfiles/{billingProfileName}/invoiceSections/{invoiceSectionName}\nFor PartnerLed - /billingAccounts/{billingAccountName}/customers/{customerName}\nFor Legacy EA - /billingAccounts/{billingAccountName}/enrollmentAccounts/{enrollmentAccountName}",
  ).nullish(),
  "subscriptionId": z.string().describe(
    "This parameter can be used to create alias for existing subscription Id",
  ).nullish(),
  "resellerId": z.string().describe("Reseller Id").nullish(),
  "additionalProperties": PutAliasRequestAdditionalPropertiesInput.describe(
    "Put alias request additional properties.",
  ).nullish(),
});

const PutAliasRequestAdditionalPropertiesCreate: z.ZodType = z.object({
  "managementGroupId": z.string().nullish(),
  "subscriptionTenantId": z.string().nullish(),
  "subscriptionOwnerId": z.string().nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
});

const PutAliasRequestPropertiesCreate: z.ZodType = z.object({
  "displayName": z.string().nullish(),
  "workload": z.string().nullish(),
  "billingScope": z.string().nullish(),
  "subscriptionId": z.string().nullish(),
  "resellerId": z.string().nullish(),
  "additionalProperties": PutAliasRequestAdditionalPropertiesCreate.nullish(),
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

const SubscriptionAliasResponseProperties = z.looseObject({
  "subscriptionId": z.string().describe("Newly created subscription Id.")
    .nullish(),
  "displayName": z.string().describe("The display name of the subscription.")
    .nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the resource.",
  ).nullish(),
  "acceptOwnershipUrl": z.string().describe(
    "Url to accept ownership of the subscription.",
  ).nullish(),
  "acceptOwnershipState": z.string().describe(
    "The accept ownership state of the resource.",
  ).nullish(),
  "billingScope": z.string().describe(
    "Billing scope of the subscription.\nFor CustomerLed and FieldLed - /billingAccounts/{billingAccountName}/billingProfiles/{billingProfileName}/invoiceSections/{invoiceSectionName}\nFor PartnerLed - /billingAccounts/{billingAccountName}/customers/{customerName}\nFor Legacy EA - /billingAccounts/{billingAccountName}/enrollmentAccounts/{enrollmentAccountName}",
  ).nullish(),
  "workload": z.string().describe(
    "The workload type of the subscription. It can be either Production or DevTest.",
  ).nullish(),
  "resellerId": z.string().describe("Reseller Id").nullish(),
  "subscriptionOwnerId": z.string().describe("Owner Id of the subscription")
    .nullish(),
  "managementGroupId": z.string().describe("The Management Group Id.")
    .nullish(),
  "createdTime": z.string().describe("Created Time").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "Tags for the subscription",
  ).nullish(),
});

const SubscriptionAliasResponse = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe(
    "AliasName is the name for the subscription creation request. Note that this is not the same as subscription name and this doesn’t have any other lifecycle need beyond the request for subscription creation.",
  ).nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": SubscriptionAliasResponseProperties.describe(
    "Subscription Alias response properties.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": PutAliasRequestPropertiesCreate.nullish(),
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
  "name": z.string().describe("Name of the alias (path parameter aliasName).")
    .optional(),
  "properties": PutAliasRequestPropertiesInput.describe(
    "Put alias request properties.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Subscription/aliases. Registered at `@swamp/azure/subscription/alias`. */
export const model = {
  type: "@swamp/azure/subscription/alias",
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
      description: "Microsoft.Subscription/aliases as last read from Azure",
      schema: SubscriptionAliasResponse,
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
      description: "A alias found by list, named from its ARM ID",
      schema: SubscriptionAliasResponse,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the alias, or converge it to the definition (PUT is idempotent).",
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
      description: "Get Alias Subscription.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the alias is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Delete Alias.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List alias resources; each is stored as an item named from its ARM ID. Operations: list.",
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
