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

// Auto-generated extension model for @swamp/azure/consumption/pricesheet-by-billing-period
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Consumption/pricesheets.
 *
 * An pricesheet resource.
 *
 * One definition manages one resource; identity and desired state are global
 * arguments. The API version is chosen at run time from the target cloud.
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";
import {
  type ModelContext,
  type OpDescriptor,
  readState,
  type ResourceDescriptor,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Billing/billingPeriods/{billingPeriodName}/providers/Microsoft.Consumption/pricesheets/default",
    "lro": false,
    "query": [
      {
        "arg": "$expand",
        "wire": "$expand",
      },
      {
        "arg": "$skiptoken",
        "wire": "$skiptoken",
      },
      {
        "arg": "$top",
        "wire": "$top",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-01",
      "2024-08-01",
      "2023-11-01",
      "2023-05-01",
      "2023-03-01",
      "2022-09-01",
      "2021-10-01",
      "2021-05-01",
      "2019-11-01",
      "2019-10-01",
      "2019-06-01",
      "2019-05-01-preview",
      "2019-05-01",
      "2019-04-01-preview",
      "2019-01-01",
      "2018-10-01",
      "2018-08-31",
      "2018-06-30",
      "2018-05-31",
      "2018-03-31",
      "2018-01-31",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Consumption",
    "resourceType": "pricesheets",
    "instancePath":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Billing/billingPeriods/{billingPeriodName}/providers/Microsoft.Consumption/pricesheets/default",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "billingPeriodName": "billingPeriodName",
    },
    "knownApiVersions": [
      "2026-06-01",
      "2024-08-01",
      "2023-11-01",
      "2023-05-01",
      "2023-03-01",
      "2022-09-01",
      "2021-10-01",
      "2021-05-01",
      "2019-11-01",
      "2019-10-01",
      "2019-06-01",
      "2019-05-01-preview",
      "2019-05-01",
      "2019-04-01-preview",
      "2019-01-01",
      "2018-10-01",
      "2018-08-31",
      "2018-06-30",
      "2018-05-31",
      "2018-03-31",
      "2018-01-31",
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

const MeterDetails = z.looseObject({
  "meterName": z.string().describe(
    "The name of the meter, within the given meter category",
  ).nullish(),
  "meterCategory": z.string().describe(
    "The category of the meter, for example, 'Cloud services', 'Networking', etc..",
  ).nullish(),
  "meterSubCategory": z.string().describe(
    "The subcategory of the meter, for example, 'A6 Cloud services', 'ExpressRoute (IXP)', etc..",
  ).nullish(),
  "unit": z.string().describe(
    "The unit in which the meter consumption is charged, for example, 'Hours', 'GB', etc.",
  ).nullish(),
  "meterLocation": z.string().describe(
    "The location in which the Azure service is available.",
  ).nullish(),
  "totalIncludedQuantity": z.number().describe(
    "The total included quantity associated with the offer.",
  ).nullish(),
  "pretaxStandardRate": z.number().describe("The pretax listing price.")
    .nullish(),
  "serviceName": z.string().describe("The name of the service.").nullish(),
  "serviceTier": z.string().describe("The service tier.").nullish(),
});

const SavingsPlan = z.looseObject({
  "term": z.string().describe("SavingsPlan term").nullish(),
  "marketPrice": z.number().describe("SavingsPlan Market Price").nullish(),
  "effectivePrice": z.number().describe("SavingsPlan Effective Price")
    .nullish(),
});

const PriceSheetProperties = z.looseObject({
  "billingPeriodId": z.string().describe(
    "The id of the billing period resource that the usage belongs to.",
  ).nullish(),
  "meterId": z.string().describe("The meter id (GUID)").nullish(),
  "meterDetails": MeterDetails.describe(
    "The details about the meter. By default this is not populated, unless it's specified in $expand.",
  ).nullish(),
  "unitOfMeasure": z.string().describe("Unit of measure").nullish(),
  "includedQuantity": z.number().describe("Included quality for an offer")
    .nullish(),
  "partNumber": z.string().describe("Part Number").nullish(),
  "unitPrice": z.number().describe("Unit Price").nullish(),
  "currencyCode": z.string().describe("Currency Code").nullish(),
  "offerId": z.string().describe("Offer Id").nullish(),
  "savingsPlan": SavingsPlan.describe("SavingsPlan Details").nullish(),
});

const PriceSheetModel = z.looseObject({
  "pricesheets": z.array(PriceSheetProperties).describe("Price sheet")
    .nullish(),
  "nextLink": z.string().describe("The link (url) to the next page of results.")
    .nullish(),
  "download": MeterDetails.describe("Pricesheet download details.").nullish(),
});

const PriceSheetResult = z.looseObject({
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
  "properties": PriceSheetModel.describe(
    "price sheet result. It contains the pricesheet associated with billing period",
  ).nullish(),
  "etag": z.string().describe(
    "eTag of the resource. To handle concurrent update scenario, this field will be used to determine whether the user is updating the latest version or not.",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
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
  "billingPeriodName": z.string().describe("Path parameter billingPeriodName.")
    .optional(),
});

/** Swamp extension model for Microsoft.Consumption/pricesheets. Registered at `@swamp/azure/consumption/pricesheet-by-billing-period`. */
export const model = {
  type: "@swamp/azure/consumption/pricesheet-by-billing-period",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description: "Added: subscriptionId, billingPeriodName",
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
      description: "Microsoft.Consumption/pricesheets as last read from Azure",
      schema: PriceSheetResult,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
    result: {
      description: "Response body of an action",
      schema: z.looseObject({}),
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description:
        "Get the price sheet for a scope by subscriptionId and billing period. Price sheet is available via this API only for May 1, 2014 or later.",
      arguments: z.object({
        "$expand": z.string().describe(
          "May be used to expand the properties/meterDetails within a price sheet. By default, these fields are not included when returning price sheet.",
        ).optional(),
        "$skiptoken": z.string().describe(
          "Skiptoken is only used if a previous operation returned a partial result. If a previous response contains a nextLink element, the value of the nextLink element will include a skiptoken parameter that specifies a starting point to use for subsequent calls.",
        ).optional(),
        "$top": z.number().int().describe(
          "May be used to limit the number of results to the top N results.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the pricesheet-by-billing-period is gone.",
      arguments: z.object({
        "$expand": z.string().describe(
          "May be used to expand the properties/meterDetails within a price sheet. By default, these fields are not included when returning price sheet.",
        ).optional(),
        "$skiptoken": z.string().describe(
          "Skiptoken is only used if a previous operation returned a partial result. If a previous response contains a nextLink element, the value of the nextLink element will include a skiptoken parameter that specifies a starting point to use for subsequent calls.",
        ).optional(),
        "$top": z.number().int().describe(
          "May be used to limit the number of results to the top N results.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
  },
};
