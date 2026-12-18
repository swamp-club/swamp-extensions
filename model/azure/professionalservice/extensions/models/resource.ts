// Copyright (C) 2026 Elder Swamp Club, Inc.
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

// Auto-generated extension model for @swamp/azure/professionalservice/resource
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.ProfessionalService/resources.
 *
 * Professional Service tracked resource for GA API version 2026-05-01. Inherits standard Azure Resource Manager envelope (id, name, type, location, tags, systemData).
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
  patchResource,
  readState,
  type ResourceDescriptor,
  runAction,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ProfessionalService/resources/{resourceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-05-01",
      "2023-07-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ProfessionalService/resources/{resourceName}",
    "lro": false,
    "query": [
      {
        "arg": "$expandCustomerData",
        "wire": "$expandCustomerData",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-05-01",
      "2023-07-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ProfessionalService/resources/{resourceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-05-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ProfessionalService/resources/{resourceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-05-01",
      "2023-07-01-preview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ProfessionalService/resources",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-05-01",
      "2023-07-01-preview",
    ],
  },
  "list:listByAzureSubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.ProfessionalService/resources",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-05-01",
      "2023-07-01-preview",
    ],
  },
  "unsubscribe": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ProfessionalService/resources/{resourceName}/unsubscribe",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "unsubscribeOnly",
        "wire": "unsubscribeOnly",
      },
      {
        "arg": "reasonCode",
        "wire": "reasonCode",
      },
      {
        "arg": "feedback",
        "wire": "feedback",
      },
      {
        "arg": "deletionSource",
        "wire": "deletionSource",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-05-01",
      "2023-07-01-preview",
    ],
  },
  "validateUpdate": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ProfessionalService/resources/{resourceName}/validate",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "tagsArg",
        "wire": "tags",
      },
      {
        "arg": "propertiesArg",
        "wire": "properties",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-05-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.ProfessionalService",
    "resourceType": "resources",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ProfessionalService/resources/{resourceName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "resourceName": "name",
    },
    "knownApiVersions": [
      "2026-05-01",
      "2023-07-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2026-05-01",
        null,
      ],
      [
        "tags",
        "2026-05-01",
        null,
      ],
      [
        "location",
        "2026-05-01",
        null,
      ],
      [
        "properties",
        "2026-05-01",
        null,
      ],
      [
        "properties.description",
        "2026-05-01",
        null,
      ],
      [
        "properties.quantity",
        "2026-05-01",
        null,
      ],
      [
        "properties.riskPropertyBagHeader",
        "2026-05-01",
        null,
      ],
      [
        "properties.autoRenew",
        "2026-05-01",
        null,
      ],
      [
        "properties.storefront",
        "2026-05-01",
        null,
      ],
      [
        "properties.quoteId",
        "2026-05-01",
        null,
      ],
      [
        "properties.privateOfferId",
        "2026-05-01",
        null,
      ],
      [
        "properties.productCode",
        "2026-05-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const ProfessionalServiceResourcePropertiesInput = z.object({
  "description": z.string().describe(
    "Optional description. Used as subscription display name by Teams, Admin Center, and other consumers.",
  ).nullish(),
  "quantity": z.number().int().describe("The seat count.").nullish(),
  "riskPropertyBagHeader": z.string().meta({ sensitive: true }).describe(
    "The risk property bag header (JSON format). Write-only — not returned in GET responses.",
  ).nullish(),
  "autoRenew": z.boolean().describe(
    "Whether the Professional Service subscription will auto-renew upon term end.",
  ).nullish(),
  "storefront": z.string().describe("The storefront.").nullish(),
  "quoteId": z.string().describe(
    "The quote identifier associated with the purchase.",
  ).nullish(),
  "privateOfferId": z.string().describe("The private offer identifier.")
    .nullish(),
  "productCode": z.string().describe(
    "The product code. Primary purchase identifier for GA — used to resolve term details server-side.",
  ),
});

const ProfessionalServiceResourcePropertiesCreate: z.ZodType = z.object({
  "description": z.string().nullish(),
  "quantity": z.number().int().nullish(),
  "riskPropertyBagHeader": z.string().nullish(),
  "autoRenew": z.boolean().nullish(),
  "storefront": z.string().nullish(),
  "quoteId": z.string().nullish(),
  "privateOfferId": z.string().nullish(),
  "productCode": z.string().nullish(),
});

const ResourceUpdateModelPropertiesUpdate: z.ZodType = z.object({
  "description": z.string().nullish(),
  "quantity": z.number().int().nullish(),
  "riskPropertyBagHeader": z.string().nullish(),
  "autoRenew": z.boolean().nullish(),
  "storefront": z.string().nullish(),
  "quoteId": z.string().nullish(),
  "privateOfferId": z.string().nullish(),
  "productCode": z.string().nullish(),
});

const ResourceUpdateModelPropertiesInput = z.object({
  "description": z.string().describe(
    "Optional description. Used as subscription display name by Teams, Admin Center, and other consumers.",
  ).nullish(),
  "quantity": z.number().int().describe("The seat count.").nullish(),
  "riskPropertyBagHeader": z.string().meta({ sensitive: true }).describe(
    "The risk property bag header (JSON format). Write-only — not returned in GET responses.",
  ).nullish(),
  "autoRenew": z.boolean().describe(
    "Whether the Professional Service subscription will auto-renew upon term end.",
  ).nullish(),
  "storefront": z.string().describe("The storefront.").nullish(),
  "quoteId": z.string().describe(
    "The quote identifier associated with the purchase.",
  ).nullish(),
  "privateOfferId": z.string().describe("The private offer identifier.")
    .nullish(),
  "productCode": z.string().describe(
    "The product code. Primary purchase identifier for GA — used to resolve term details server-side.",
  ).nullish(),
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

const ProfessionalServiceResourceProperties = z.looseObject({
  "provisioningState": z.union([
    z.string(),
    z.string(),
    z.literal("Accepted"),
    z.literal("NotStarted"),
    z.literal("InProgress"),
  ]).describe(
    "The status of the last provisioning operation performed on the resource.",
  ).nullish(),
  "assetId": z.string().describe(
    "The Professional Service asset identifier. Server-assigned unique identifier for the marketplace subscription.",
  ).nullish(),
  "description": z.string().describe(
    "Optional description. Used as subscription display name by Teams, Admin Center, and other consumers.",
  ).nullish(),
  "status": z.string().describe(
    "The Professional Service subscription status. Server-assigned.",
  ).nullish(),
  "statusReason": z.string().describe(
    "The reason for the current status. Server-assigned.",
  ).nullish(),
  "quantity": z.number().int().describe("The seat count.").nullish(),
  "publisherName": z.string().describe(
    "The publisher name. Server-resolved from ProductCode.",
  ).nullish(),
  "planName": z.string().describe(
    "The plan name. Server-resolved from ProductCode.",
  ).nullish(),
  "offerName": z.string().describe(
    "The offer name. Server-resolved from ProductCode.",
  ).nullish(),
  "termUnit": z.string().describe(
    "The term unit (ISO 8601 duration, for example P1M or P1Y). Server-resolved from ProductCode.",
  ).nullish(),
  "billingPeriod": z.string().describe(
    "The billing period (ISO 8601 duration). Server-resolved from ProductCode.",
  ).nullish(),
  "riskPropertyBagHeader": z.string().meta({ sensitive: true }).describe(
    "The risk property bag header (JSON format). Write-only — not returned in GET responses.",
  ).nullish(),
  "termStartDate": z.string().describe(
    "The start date of the current term. Server-calculated.",
  ).nullish(),
  "termEndDate": z.string().describe(
    "The end date of the current term. Server-calculated.",
  ).nullish(),
  "futureStartDate": z.string().describe(
    "The future start date of the subscription commitment, when available. Server-calculated.",
  ).nullish(),
  "autoRenew": z.boolean().describe(
    "Whether the Professional Service subscription will auto-renew upon term end.",
  ).nullish(),
  "isFreeTrial": z.boolean().describe(
    "Whether the current term is a free trial term. Server-determined.",
  ).nullish(),
  "storefront": z.string().describe("The storefront.").nullish(),
  "purchaserEmail": z.string().meta({ sensitive: true }).describe(
    "The purchaser email. Server-derived from authenticated identity. Read-only.\n\nCustomer data (PII): NEVER returned in `List` (`listByResourceGroup`,\n`listByAzureSubscription`), `PUT`, `PATCH`, or default point `GET` responses, so\nAzure Resource Graph and control-plane caches never receive or store PII. Returned\nexclusively on single-resource point `GET` when the caller explicitly passes\n`$expandCustomerData=true` (per `ARG002`). Present as an optional property on the\nshared resource model because `RPC-Get-V1-10` requires collection `GET` `value[]`\nto use the same resource schema as point `GET`. Callers requesting customer data\nmust have appropriate authorization and handle the value per GDPR requirements.\n\n`@secret` is applied so SDK generators emit `format: password`, ensuring the value\nis redacted in logs, CLI output, and diagnostic traces.",
  ).nullish(),
  "quoteId": z.string().describe(
    "The quote identifier associated with the purchase.",
  ).nullish(),
  "privateOfferId": z.string().describe("The private offer identifier.")
    .nullish(),
  "productCode": z.string().describe(
    "The product code. Primary purchase identifier for GA — used to resolve term details server-side.",
  ).nullish(),
});

const ProfessionalServiceResource = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the ProfessionalServiceResource")
    .nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe("The geo-location where the resource lives")
    .nullish(),
  "properties": ProfessionalServiceResourceProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": ProfessionalServiceResourcePropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": ResourceUpdateModelPropertiesUpdate.nullish(),
});

const REQUIRED: string[] = ["location"];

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
  "subscriptionId": z.string().describe(
    "Subscription ID; defaults to AZURE_SUBSCRIPTION_ID.",
  ).optional(),
  "resourceGroupName": z.string().describe("Path parameter resourceGroupName.")
    .optional(),
  "name": z.string().describe(
    "Name of the resource (path parameter resourceName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": z.object({
    "description": z.string().describe(
      "Optional description. Used as subscription display name by Teams, Admin Center, and other consumers.",
    ).nullish(),
    "quantity": z.number().int().describe("The seat count.").nullish(),
    "riskPropertyBagHeader": z.string().meta({ sensitive: true }).describe(
      "The risk property bag header (JSON format). Write-only — not returned in GET responses.",
    ).nullish(),
    "autoRenew": z.boolean().describe(
      "Whether the Professional Service subscription will auto-renew upon term end.",
    ).nullish(),
    "storefront": z.string().describe("The storefront.").nullish(),
    "quoteId": z.string().describe(
      "The quote identifier associated with the purchase.",
    ).nullish(),
    "privateOfferId": z.string().describe("The private offer identifier.")
      .nullish(),
    "productCode": z.string().describe(
      "The product code. Primary purchase identifier for GA — used to resolve term details server-side.",
    ).nullish(),
  }).describe("The resource-specific properties for this resource.").nullish(),
});

/** Swamp extension model for Microsoft.ProfessionalService/resources. Registered at `@swamp/azure/professionalservice/resource`. */
export const model = {
  type: "@swamp/azure/professionalservice/resource",
  version: "2026.12.17.1",
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description:
        "Microsoft.ProfessionalService/resources as last read from Azure",
      schema: ProfessionalServiceResource,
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
      description: "A resource found by list, named from its ARM ID",
      schema: ProfessionalServiceResource,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
    secretResult: {
      description:
        "Response body of an action that can return secrets; stored in a vault",
      schema: z.looseObject({}),
      sensitiveOutput: true,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the resource, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets a Professional Service resource by its name.",
      arguments: z.object({
        "$expandCustomerData": z.boolean().describe(
          "When `true`, the response includes customer-data (PII) fields such as `purchaserEmail`. Defaults to `false`.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the resource is gone.",
      arguments: z.object({
        "$expandCustomerData": z.boolean().describe(
          "When `true`, the response includes customer-data (PII) fields such as `purchaserEmail`. Defaults to `false`.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "Updates mutable properties or tags on an existing Professional Service resource.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes a Professional Service resource.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List resource resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listByAzureSubscription.",
      arguments: z.object({
        listOperation: z.enum([
          "listByResourceGroup",
          "listByAzureSubscription",
        ]).default("listByResourceGroup")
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
    "unsubscribe": {
      description:
        "Unsubscribes from a Professional Service subscription, optionally providing a reason and feedback. The resource remains in Azure but the subscription is cancelled.",
      arguments: z.object({
        "unsubscribeOnly": z.boolean().describe(
          "Whether it is unsubscribe only.",
        ).nullish(),
        "reasonCode": z.number().int().describe("The reason code.").nullish(),
        "feedback": z.string().describe("The feedback.").nullish(),
        "deletionSource": z.string().describe(
          "The deletion source. Defaults to CustomerCancellation if not specified. Known values: CustomerCancellation, AzureSubscriptionDeletion.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["unsubscribe"],
          "unsubscribe",
          args,
          true,
          "secretResult",
        ),
    },
    "validateUpdate": {
      description:
        "Validates a proposed update to an existing Professional Service resource without modifying the resource.",
      arguments: z.object({
        "tagsArg": z.record(z.string(), z.string().nullable()).describe(
          "Resource tags.",
        ).nullish(),
        "propertiesArg": ResourceUpdateModelPropertiesInput.describe(
          "The resource-specific properties for this resource.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["validateUpdate"],
          "validateUpdate",
          args,
          true,
        ),
    },
  },
};
