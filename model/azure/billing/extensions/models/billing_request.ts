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

// Auto-generated extension model for @swamp/azure/billing/billing-request
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Billing/billingRequests.
 *
 * A request submitted by a user to manage billing. Users with an owner role on the scope can approve or decline these requests.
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
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path": "/providers/Microsoft.Billing/billingRequests/{billingRequestName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-04-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path": "/providers/Microsoft.Billing/billingRequests/{billingRequestName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-04-01",
    ],
  },
  "list:listByUser": {
    "verb": "GET",
    "path": "/providers/Microsoft.Billing/billingRequests",
    "lro": false,
    "query": [
      {
        "arg": "filter",
        "wire": "filter",
      },
      {
        "arg": "orderBy",
        "wire": "orderBy",
      },
      {
        "arg": "top",
        "wire": "top",
      },
      {
        "arg": "skip",
        "wire": "skip",
      },
      {
        "arg": "count",
        "wire": "count",
      },
      {
        "arg": "search",
        "wire": "search",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-04-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Billing",
    "resourceType": "billingRequests",
    "instancePath":
      "/providers/Microsoft.Billing/billingRequests/{billingRequestName}",
    "pathParams": {
      "billingRequestName": "name",
    },
    "knownApiVersions": [
      "2024-04-01",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const BillingRequestPropertiesReviewedByInput = z.object({
  "tenantId": z.string().describe(
    "The tenant id of the principal who has interacted with a billing entity.",
  ).nullish(),
  "objectId": z.string().describe(
    "The object id of the principal who has interacted with a billing entity.",
  ).nullish(),
  "upn": z.string().describe(
    "The user principal name of the principal who has interacted with a billing entity.",
  ).nullish(),
});

const BillingRequestPropertiesCreatedByInput = z.object({
  "tenantId": z.string().describe(
    "The tenant id of the principal who has interacted with a billing entity.",
  ).nullish(),
  "objectId": z.string().describe(
    "The object id of the principal who has interacted with a billing entity.",
  ).nullish(),
  "upn": z.string().describe(
    "The user principal name of the principal who has interacted with a billing entity.",
  ).nullish(),
});

const PrincipalInput = z.object({
  "tenantId": z.string().describe(
    "The tenant id of the principal who has interacted with a billing entity.",
  ).nullish(),
  "objectId": z.string().describe(
    "The object id of the principal who has interacted with a billing entity.",
  ).nullish(),
  "upn": z.string().describe(
    "The user principal name of the principal who has interacted with a billing entity.",
  ).nullish(),
});

const BillingRequestPropertiesLastUpdatedByInput = z.object({
  "tenantId": z.string().describe(
    "The tenant id of the principal who has interacted with a billing entity.",
  ).nullish(),
  "objectId": z.string().describe(
    "The object id of the principal who has interacted with a billing entity.",
  ).nullish(),
  "upn": z.string().describe(
    "The user principal name of the principal who has interacted with a billing entity.",
  ).nullish(),
});

const BillingRequestPropertiesInput = z.object({
  "additionalInformation": z.record(z.string(), z.string().nullable()).describe(
    "Additional information for the billing request.",
  ).nullish(),
  "reviewedBy": BillingRequestPropertiesReviewedByInput.describe(
    "The principal of the request reviewer. Will only be set if request is approved.",
  ).nullish(),
  "createdBy": BillingRequestPropertiesCreatedByInput.describe(
    "The principal of the entity who created the request.",
  ).nullish(),
  "decisionReason": z.string().describe(
    "The reason to approve or decline the request.",
  ).nullish(),
  "justification": z.string().describe("Justification for submitting request.")
    .nullish(),
  "recipients": z.array(PrincipalInput).describe(
    "The recipients of the billing request.",
  ).nullish(),
  "requestScope": z.string().describe(
    "The billing scope for which the request was submitted (ex. '/providers/Microsoft.Billing/billingAccounts/{billingAccountName}/billingProfiles/{billingProfileName}').",
  ).nullish(),
  "status": z.string().describe(
    "Status of billing request. Known values: Other, Pending, Approved, Declined, Cancelled, Completed, Expired.",
  ).nullish(),
  "type": z.string().describe(
    "Type of billing request. Known values: Other, InvoiceAccess, ProvisioningAccess, RoleAssignment, UpdateBillingPolicy.",
  ).nullish(),
  "lastUpdatedBy": BillingRequestPropertiesLastUpdatedByInput.describe(
    "The principal of the entity who last updated the request.",
  ).nullish(),
});

const BillingRequestPropertiesReviewedByCreate: z.ZodType = z.object({
  "tenantId": z.string().nullish(),
  "objectId": z.string().nullish(),
  "upn": z.string().nullish(),
});

const BillingRequestPropertiesCreatedByCreate: z.ZodType = z.object({
  "tenantId": z.string().nullish(),
  "objectId": z.string().nullish(),
  "upn": z.string().nullish(),
});

const PrincipalCreate: z.ZodType = z.object({
  "tenantId": z.string().nullish(),
  "objectId": z.string().nullish(),
  "upn": z.string().nullish(),
});

const BillingRequestPropertiesLastUpdatedByCreate: z.ZodType = z.object({
  "tenantId": z.string().nullish(),
  "objectId": z.string().nullish(),
  "upn": z.string().nullish(),
});

const BillingRequestPropertiesCreate: z.ZodType = z.object({
  "additionalInformation": z.record(z.string(), z.string().nullable())
    .nullish(),
  "reviewedBy": BillingRequestPropertiesReviewedByCreate.nullish(),
  "createdBy": BillingRequestPropertiesCreatedByCreate.nullish(),
  "decisionReason": z.string().nullish(),
  "justification": z.string().nullish(),
  "recipients": z.array(PrincipalCreate).nullish(),
  "requestScope": z.string().nullish(),
  "status": z.string().nullish(),
  "type": z.string().nullish(),
  "lastUpdatedBy": BillingRequestPropertiesLastUpdatedByCreate.nullish(),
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

const BillingRequestPropertiesReviewedBy = z.looseObject({
  "tenantId": z.string().describe(
    "The tenant id of the principal who has interacted with a billing entity.",
  ).nullish(),
  "objectId": z.string().describe(
    "The object id of the principal who has interacted with a billing entity.",
  ).nullish(),
  "upn": z.string().describe(
    "The user principal name of the principal who has interacted with a billing entity.",
  ).nullish(),
});

const BillingRequestPropertiesCreatedBy = z.looseObject({
  "tenantId": z.string().describe(
    "The tenant id of the principal who has interacted with a billing entity.",
  ).nullish(),
  "objectId": z.string().describe(
    "The object id of the principal who has interacted with a billing entity.",
  ).nullish(),
  "upn": z.string().describe(
    "The user principal name of the principal who has interacted with a billing entity.",
  ).nullish(),
});

const Principal = z.looseObject({
  "tenantId": z.string().describe(
    "The tenant id of the principal who has interacted with a billing entity.",
  ).nullish(),
  "objectId": z.string().describe(
    "The object id of the principal who has interacted with a billing entity.",
  ).nullish(),
  "upn": z.string().describe(
    "The user principal name of the principal who has interacted with a billing entity.",
  ).nullish(),
});

const BillingRequestPropertiesLastUpdatedBy = z.looseObject({
  "tenantId": z.string().describe(
    "The tenant id of the principal who has interacted with a billing entity.",
  ).nullish(),
  "objectId": z.string().describe(
    "The object id of the principal who has interacted with a billing entity.",
  ).nullish(),
  "upn": z.string().describe(
    "The user principal name of the principal who has interacted with a billing entity.",
  ).nullish(),
});

const BillingRequestProperties = z.looseObject({
  "provisioningState": z.string().describe(
    "The provisioning state of the resource during a long-running operation.",
  ).nullish(),
  "additionalInformation": z.record(z.string(), z.string().nullable()).describe(
    "Additional information for the billing request.",
  ).nullish(),
  "reviewedBy": BillingRequestPropertiesReviewedBy.describe(
    "The principal of the request reviewer. Will only be set if request is approved.",
  ).nullish(),
  "reviewalDate": z.string().describe(
    "The date and time when the request was reviewed.",
  ).nullish(),
  "billingAccountId": z.string().describe(
    "The fully qualified ID that uniquely identifies a billing account.",
  ).nullish(),
  "billingAccountName": z.string().describe(
    "The ID that uniquely identifies a billing account.",
  ).nullish(),
  "billingAccountDisplayName": z.string().describe(
    "The name of the billing account.",
  ).nullish(),
  "billingAccountPrimaryBillingTenantId": z.string().describe(
    "The primary tenant ID of the billing account for which the billing request was submitted.",
  ).nullish(),
  "billingProfileId": z.string().describe(
    "The fully qualified ID that uniquely identifies a billing profile.",
  ).nullish(),
  "billingProfileName": z.string().describe(
    "The ID that uniquely identifies a billing profile.",
  ).nullish(),
  "billingProfileDisplayName": z.string().describe(
    "The name of the billing profile.",
  ).nullish(),
  "createdBy": BillingRequestPropertiesCreatedBy.describe(
    "The principal of the entity who created the request.",
  ).nullish(),
  "creationDate": z.string().describe(
    "The date and time when the request was created.",
  ).nullish(),
  "expirationDate": z.string().describe(
    "The date and time when the request expires.",
  ).nullish(),
  "decisionReason": z.string().describe(
    "The reason to approve or decline the request.",
  ).nullish(),
  "invoiceSectionId": z.string().describe(
    "The fully qualified ID that uniquely identifies an invoice section.",
  ).nullish(),
  "invoiceSectionName": z.string().describe(
    "The ID that uniquely identifies an invoice section.",
  ).nullish(),
  "invoiceSectionDisplayName": z.string().describe(
    "The name of the invoice section.",
  ).nullish(),
  "customerId": z.string().describe(
    "The fully qualified ID that uniquely identifies a customer.",
  ).nullish(),
  "customerName": z.string().describe(
    "The ID that uniquely identifies a customer.",
  ).nullish(),
  "customerDisplayName": z.string().describe("The name of the customer.")
    .nullish(),
  "subscriptionId": z.string().describe(
    "The fully qualified ID that uniquely identifies a billing subscription.",
  ).nullish(),
  "subscriptionName": z.string().describe(
    "The ID that uniquely identifies a billing subscription.",
  ).nullish(),
  "subscriptionDisplayName": z.string().describe(
    "The name of the billing subscription.",
  ).nullish(),
  "justification": z.string().describe("Justification for submitting request.")
    .nullish(),
  "recipients": z.array(Principal).describe(
    "The recipients of the billing request.",
  ).nullish(),
  "requestScope": z.string().describe(
    "The billing scope for which the request was submitted (ex. '/providers/Microsoft.Billing/billingAccounts/{billingAccountName}/billingProfiles/{billingProfileName}').",
  ).nullish(),
  "billingScope": z.string().describe(
    "The billing scope for which the request will be applied. This is a read only property derived by the service.",
  ).nullish(),
  "status": z.string().describe("Status of billing request.").nullish(),
  "type": z.string().describe("Type of billing request.").nullish(),
  "lastUpdatedBy": BillingRequestPropertiesLastUpdatedBy.describe(
    "The principal of the entity who last updated the request.",
  ).nullish(),
  "lastUpdatedDate": z.string().describe("Date and time of last update.")
    .nullish(),
});

const BillingRequest = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe(
    "The ID that uniquely identifies a billing request.",
  ).nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": BillingRequestProperties.describe(
    "A request submitted by a user to manage billing. Users with an owner role on the scope can approve or decline these requests.",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "Dictionary of metadata associated with the resource. It may not be populated for all resource types. Maximum key/value length supported of 256 characters. Keys/value should not empty value nor null. Keys can not contain < > % & \\ ? /",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": BillingRequestPropertiesCreate.nullish(),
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
  "name": z.string().describe(
    "Name of the billing-request (path parameter billingRequestName).",
  ).optional(),
  "properties": BillingRequestPropertiesInput.describe(
    "A request submitted by a user to manage billing. Users with an owner role on the scope can approve or decline these requests.",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "Dictionary of metadata associated with the resource. It may not be populated for all resource types. Maximum key/value length supported of 256 characters. Keys/value should not empty value nor null. Keys can not contain < > % & \\ ? /",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Billing/billingRequests. Registered at `@swamp/azure/billing/billing-request`. */
export const model = {
  type: "@swamp/azure/billing/billing-request",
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
      description: "Microsoft.Billing/billingRequests as last read from Azure",
      schema: BillingRequest,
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
      description: "A billing-request found by list, named from its ARM ID",
      schema: BillingRequest,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the billing-request, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets a billing request by its ID.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the billing-request is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List billing-request resources; each is stored as an item named from its ARM ID. Operations: listByUser.",
      arguments: z.object({
        listOperation: z.enum(["listByUser"]).default("listByUser")
          .describe("Which list operation to call"),
        "filter": z.string().describe(
          "The filter query option allows clients to filter a collection of resources that are addressed by a request URL.",
        ).optional(),
        "orderBy": z.string().describe(
          "The orderby query option allows clients to request resources in a particular order.",
        ).optional(),
        "top": z.number().int().describe(
          "The top query option requests the number of items in the queried collection to be included in the result. The maximum supported value for top is 50.",
        ).optional(),
        "skip": z.number().int().describe(
          "The skip query option requests the number of items in the queried collection that are to be skipped and not included in the result.",
        ).optional(),
        "count": z.boolean().describe(
          "The count query option allows clients to request a count of the matching resources included with the resources in the response.",
        ).optional(),
        "search": z.string().describe(
          "The search query option allows clients to request items within a collection matching a free-text search expression. search is only supported for string fields.",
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
