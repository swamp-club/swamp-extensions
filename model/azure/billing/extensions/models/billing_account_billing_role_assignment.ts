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

// Auto-generated extension model for @swamp/azure/billing/billing-account-billing-role-assignment
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Billing/billingAccounts/billingRoleAssignments.
 *
 * The properties of the billing role assignment.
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
      "/providers/Microsoft.Billing/billingAccounts/{billingAccountName}/billingRoleAssignments/{billingRoleAssignmentName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-04-01",
      "2019-10-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.Billing/billingAccounts/{billingAccountName}/billingRoleAssignments/{billingRoleAssignmentName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-04-01",
      "2020-05-01",
      "2019-10-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/providers/Microsoft.Billing/billingAccounts/{billingAccountName}/billingRoleAssignments/{billingRoleAssignmentName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2024-04-01",
      "2020-05-01",
      "2019-10-01-preview",
    ],
  },
  "list:listByBillingAccount": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.Billing/billingAccounts/{billingAccountName}/billingRoleAssignments",
    "lro": false,
    "query": [
      {
        "arg": "filter",
        "wire": "filter",
      },
      {
        "arg": "top",
        "wire": "top",
      },
      {
        "arg": "skip",
        "wire": "skip",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-04-01",
      "2020-05-01",
      "2019-10-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Billing",
    "resourceType": "billingAccounts/billingRoleAssignments",
    "instancePath":
      "/providers/Microsoft.Billing/billingAccounts/{billingAccountName}/billingRoleAssignments/{billingRoleAssignmentName}",
    "pathParams": {
      "billingAccountName": "billingAccountName",
      "billingRoleAssignmentName": "name",
    },
    "knownApiVersions": [
      "2024-04-01",
      "2020-05-01",
      "2019-10-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2024-04-01",
        null,
      ],
      [
        "properties",
        "2024-04-01",
        null,
      ],
      [
        "properties.principalPuid",
        "2024-04-01",
        null,
      ],
      [
        "properties.principalId",
        "2024-04-01",
        null,
      ],
      [
        "properties.principalTenantId",
        "2024-04-01",
        null,
      ],
      [
        "properties.roleDefinitionId",
        "2024-04-01",
        null,
      ],
      [
        "properties.scope",
        "2024-04-01",
        null,
      ],
      [
        "properties.userAuthenticationType",
        "2024-04-01",
        null,
      ],
      [
        "properties.userEmailAddress",
        "2024-04-01",
        null,
      ],
      [
        "tags",
        "2024-04-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const BillingRoleAssignmentPropertiesInput = z.object({
  "principalPuid": z.string().describe(
    "The principal PUID of the user to whom the role was assigned.",
  ).nullish(),
  "principalId": z.string().describe(
    "The object id of the user to whom the role was assigned.",
  ).nullish(),
  "principalTenantId": z.string().describe(
    "The principal tenant id of the user to whom the role was assigned.",
  ).nullish(),
  "roleDefinitionId": z.string().describe("The ID of the role definition."),
  "scope": z.string().describe("The scope at which the role was assigned.")
    .nullish(),
  "userAuthenticationType": z.string().describe(
    "The authentication type of the user, whether Organization or MSA, of the user to whom the role was assigned. This is supported only for billing accounts with agreement type Enterprise Agreement.",
  ).nullish(),
  "userEmailAddress": z.string().describe(
    "The email address of the user to whom the role was assigned. This is supported only for billing accounts with agreement type Enterprise Agreement.",
  ).nullish(),
});

const BillingRoleAssignmentPropertiesCreate: z.ZodType = z.object({
  "principalPuid": z.string().nullish(),
  "principalId": z.string().nullish(),
  "principalTenantId": z.string().nullish(),
  "roleDefinitionId": z.string().nullish(),
  "scope": z.string().nullish(),
  "userAuthenticationType": z.string().nullish(),
  "userEmailAddress": z.string().nullish(),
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

const BillingRoleAssignmentProperties = z.looseObject({
  "provisioningState": z.string().describe(
    "The provisioning state of the resource during a long-running operation.",
  ).nullish(),
  "createdOn": z.string().describe("The date the role assignment was created.")
    .nullish(),
  "createdByPrincipalTenantId": z.string().describe(
    "The tenant Id of the user who created the role assignment.",
  ).nullish(),
  "createdByPrincipalId": z.string().describe(
    "The object ID of the user who created the role assignment.",
  ).nullish(),
  "createdByPrincipalPuid": z.string().describe(
    "The principal PUID of the user who created the role assignment.",
  ).nullish(),
  "createdByUserEmailAddress": z.string().describe(
    "The email address of the user who created the role assignment. This is supported only for billing accounts with agreement type Enterprise Agreement.",
  ).nullish(),
  "modifiedOn": z.string().describe(
    "The date the role assignment was modified.",
  ).nullish(),
  "modifiedByPrincipalPuid": z.string().describe(
    "The principal PUID of the user who modified the role assignment.",
  ).nullish(),
  "modifiedByUserEmailAddress": z.string().describe(
    "The email address of the user who modified the role assignment. This is supported only for billing accounts with agreement type Enterprise Agreement.",
  ).nullish(),
  "modifiedByPrincipalId": z.string().describe(
    "The principal PUID of the user who modified the role assignment.",
  ).nullish(),
  "modifiedByPrincipalTenantId": z.string().describe(
    "The tenant Id of the user who modified the role assignment.",
  ).nullish(),
  "principalPuid": z.string().describe(
    "The principal PUID of the user to whom the role was assigned.",
  ).nullish(),
  "principalId": z.string().describe(
    "The object id of the user to whom the role was assigned.",
  ).nullish(),
  "principalTenantId": z.string().describe(
    "The principal tenant id of the user to whom the role was assigned.",
  ).nullish(),
  "roleDefinitionId": z.string().describe("The ID of the role definition.")
    .nullish(),
  "scope": z.string().describe("The scope at which the role was assigned.")
    .nullish(),
  "userAuthenticationType": z.string().describe(
    "The authentication type of the user, whether Organization or MSA, of the user to whom the role was assigned. This is supported only for billing accounts with agreement type Enterprise Agreement.",
  ).nullish(),
  "userEmailAddress": z.string().describe(
    "The email address of the user to whom the role was assigned. This is supported only for billing accounts with agreement type Enterprise Agreement.",
  ).nullish(),
  "principalTenantName": z.string().describe(
    "The friendly name of the tenant of the user to whom the role was assigned. This will be 'Primary Tenant' for the primary tenant of the billing account.",
  ).nullish(),
  "principalDisplayName": z.string().describe(
    "The display name of the principal to whom the role was assigned.",
  ).nullish(),
  "principalType": z.string().describe("The type of a role Assignment.")
    .nullish(),
  "billingRequestId": z.string().describe(
    "The ID of the billing request that was created for the role assignment. This is only applicable to cross tenant role assignments or role assignments created through the billing request.",
  ).nullish(),
  "billingAccountId": z.string().describe(
    "The fully qualified ID that uniquely identifies a billing account.",
  ).nullish(),
  "billingAccountDisplayName": z.string().describe(
    "The name of the billing account.",
  ).nullish(),
  "billingProfileId": z.string().describe(
    "The fully qualified ID that uniquely identifies a billing profile.",
  ).nullish(),
  "billingProfileDisplayName": z.string().describe(
    "The name of the billing profile.",
  ).nullish(),
  "invoiceSectionId": z.string().describe(
    "The fully qualified ID that uniquely identifies an invoice section.",
  ).nullish(),
  "invoiceSectionDisplayName": z.string().describe(
    "The name of the invoice section.",
  ).nullish(),
  "customerId": z.string().describe(
    "The fully qualified ID that uniquely identifies a customer.",
  ).nullish(),
  "customerDisplayName": z.string().describe("The name of the customer.")
    .nullish(),
});

const BillingRoleAssignment = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe(
    "The ID that uniquely identifies a role assignment.",
  ).nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": BillingRoleAssignmentProperties.describe(
    "The properties of the billing role assignment.",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "Dictionary of metadata associated with the resource. It may not be populated for all resource types. Maximum key/value length supported of 256 characters. Keys/value should not empty value nor null. Keys can not contain < > % & \\ ? /",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": BillingRoleAssignmentPropertiesCreate.nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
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
  "billingAccountName": z.string().describe(
    "Path parameter billingAccountName.",
  ).optional(),
  "name": z.string().describe(
    "Name of the billing-account-billing-role-assignment (path parameter billingRoleAssignmentName).",
  ).optional(),
  "properties": BillingRoleAssignmentPropertiesInput.describe(
    "The properties of the billing role assignment.",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "Dictionary of metadata associated with the resource. It may not be populated for all resource types. Maximum key/value length supported of 256 characters. Keys/value should not empty value nor null. Keys can not contain < > % & \\ ? /",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Billing/billingAccounts/billingRoleAssignments. Registered at `@swamp/azure/billing/billing-account-billing-role-assignment`. */
export const model = {
  type: "@swamp/azure/billing/billing-account-billing-role-assignment",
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
        "Microsoft.Billing/billingAccounts/billingRoleAssignments as last read from Azure",
      schema: BillingRoleAssignment,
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
        "A billing-account-billing-role-assignment found by list, named from its ARM ID",
      schema: BillingRoleAssignment,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the billing-account-billing-role-assignment, or converge it to the definition (PUT is idempotent).",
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
        "Gets a role assignment for the caller on a billing account. The operation is supported for billing accounts with agreement type Microsoft Partner Agreement, Microsoft Customer Agreement or Enterprise Agreement.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the billing-account-billing-role-assignment is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description:
        "Deletes a role assignment on a billing account. The operation is supported for billing accounts with agreement type Microsoft Partner Agreement, Microsoft Customer Agreement or Enterprise Agreement.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List billing-account-billing-role-assignment resources; each is stored as an item named from its ARM ID. Operations: listByBillingAccount.",
      arguments: z.object({
        listOperation: z.enum(["listByBillingAccount"]).default(
          "listByBillingAccount",
        )
          .describe("Which list operation to call"),
        "filter": z.string().describe(
          "The filter query option allows clients to filter a collection of resources that are addressed by a request URL.",
        ).optional(),
        "top": z.number().int().describe(
          "The top query option requests the number of items in the queried collection to be included in the result. The maximum supported value for top is 50.",
        ).optional(),
        "skip": z.number().int().describe(
          "The skip query option requests the number of items in the queried collection that are to be skipped and not included in the result.",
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
