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

// Auto-generated extension model for @swamp/azure/costmanagement/estimate-prices-operation-result
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.CostManagement/estimatePricesOperationResults.
 *
 * Gets the status or result of an estimatePrices operation. This URL is returned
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
      "/subscriptions/{subscriptionId}/providers/Microsoft.CostManagement/estimatePricesOperationResults/{operationId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.CostManagement",
    "resourceType": "estimatePricesOperationResults",
    "instancePath":
      "/subscriptions/{subscriptionId}/providers/Microsoft.CostManagement/estimatePricesOperationResults/{operationId}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "operationId": "name",
    },
    "knownApiVersions": [
      "2026-10-01-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const EstimateValue = z.looseObject({
  "kind": z.string().describe(
    "Exact discriminator selecting a supported typed variant.",
  ).nullish(),
});

const EstimateAppliedValue = z.looseObject({
  "field": z.string().describe(
    "JSON Pointer of the field within the decoded resource and usage inputs, such as /usage/accessTier.",
  ).nullish(),
  "value": EstimateValue.describe("The value the server priced for this field.")
    .nullish(),
});

const EstimateEffectiveConfiguration = z.looseObject({
  "resourceType": z.string().describe(
    "The supported resource type, in its canonical spelling.",
  ).nullish(),
  "resourceApiVersion": z.string().describe(
    "The supported source resource API version.",
  ).nullish(),
  "defaultedFields": z.array(z.string()).describe(
    "JSON Pointers of configuration defaults the server applied to omitted inputs.",
  ).nullish(),
  "assumedUsageFields": z.array(z.string()).describe(
    "JSON Pointers of usage quantities the caller omitted and the server assumed, such as /usage/storedGB. A non-empty list means the price rests on quantities the caller did not state.",
  ).nullish(),
  "appliedValues": z.array(EstimateAppliedValue).describe(
    "Every field the server set or changed: defaulted fields, assumed usage quantities and canonicalized spellings. Every other priced value is exactly what the caller submitted.",
  ).nullish(),
});

const EstimateCostSummary = z.looseObject({
  "status": z.string().describe(
    "Independent completeness of this monthly or upfront summary.",
  ).nullish(),
  "amount": z.number().describe("Complete amount only.").nullish(),
  "knownAmount": z.number().describe(
    "Sum of known costs only, not a total or an upper bound. Present only for Partial.",
  ).nullish(),
});

const EstimateComponentResult = z.looseObject({
  "component": z.string().describe(
    "Stable business component name, unique within the entry.",
  ).nullish(),
  "meterIds": z.array(z.string()).describe(
    "Resolved internal pricing meter identifiers, distinct from customer resource IDs. Absent when unresolved or not needed.",
  ).nullish(),
  "monthly": EstimateCostSummary.describe("Component's recurring monthly cost.")
    .nullish(),
  "upfront": EstimateCostSummary.describe(
    "Component's upfront charge. A known non-applicable charge is Complete with amount zero.",
  ).nullish(),
});

const EstimateDiagnostic = z.looseObject({
  "code": z.string().describe(
    "Machine-readable code, such as RateUnavailable, AllowanceContextRequired or InputCanonicalized.",
  ).nullish(),
  "message": z.string().describe(
    "Explanation without input values, customer information or tokens.",
  ).nullish(),
  "target": z.string().describe(
    "Optional RFC 6901 request location, using entry positions and business field names only.",
  ).nullish(),
  "component": z.string().describe(
    "Affected business component name when the issue is component-specific.",
  ).nullish(),
});

const EstimateResourceResult = z.looseObject({
  "inputIndex": z.number().int().describe(
    "Zero-based input position; not a customer resource identifier.",
  ).nullish(),
  "configuration": EstimateEffectiveConfiguration.describe(
    "What the server set or changed in the priced configuration. Absent only when a catalog failure prevented complete validation.",
  ).nullish(),
  "monthly": EstimateCostSummary.describe(
    "Known and unknown recurring costs for this entry.",
  ).nullish(),
  "upfront": EstimateCostSummary.describe(
    "Known and unknown upfront charges, never included in monthly.",
  ).nullish(),
  "components": z.array(EstimateComponentResult).describe(
    "Component breakdown, including components whose cost could not be determined.",
  ).nullish(),
  "issues": z.array(EstimateDiagnostic).describe(
    "Reasons for incomplete coverage or costs. Nonempty whenever either summary is incomplete.",
  ).nullish(),
  "assumptions": z.array(EstimateDiagnostic).describe(
    "Defaults and other assumptions actually applied to this entry.",
  ).nullish(),
});

const EstimateTotals = z.looseObject({
  "monthly": EstimateCostSummary.describe(
    "Recurring monthly aggregate; an upfront payment is never included.",
  ).nullish(),
  "upfront": EstimateCostSummary.describe(
    "Upfront aggregate, without amortization.",
  ).nullish(),
});

const EstimateResult = z.looseObject({
  "currency": z.string().describe(
    "Subscription billing currency for every amount; never a caller-selected currency or silent fallback.",
  ).nullish(),
  "pricingAsOf": z.string().describe(
    "UTC instant used to select applicable prices. This is not a future price guarantee.",
  ).nullish(),
  "coverage": z.string().describe(
    "Fixed scope marker, not a completeness enum: this operation prices only\nsubmitted inputs, never an entire template or deployment. Completeness is\nreported by each charge period's status. Callers separately track template\npreparation and coverage gaps.",
  ).nullish(),
  "results": z.array(EstimateResourceResult).describe(
    "Exactly one result per input, in the same order.",
  ).nullish(),
  "totals": EstimateTotals.describe("Independent recurring and upfront totals.")
    .nullish(),
  "assumptions": z.array(EstimateDiagnostic).describe(
    "Request-wide assumptions; never raw input values or customer identifiers.",
  ).nullish(),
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
  "name": z.string().describe(
    "Name of the estimate-prices-operation-result (path parameter operationId).",
  ).optional(),
});

/** Swamp extension model for Microsoft.CostManagement/estimatePricesOperationResults. Registered at `@swamp/azure/costmanagement/estimate-prices-operation-result`. */
export const model = {
  type: "@swamp/azure/costmanagement/estimate-prices-operation-result",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description: "Added: subscriptionId, name",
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
        "Microsoft.CostManagement/estimatePricesOperationResults as last read from Azure",
      schema: EstimateResult,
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
        "Gets the status or result of an estimatePrices operation. This URL is returned",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the estimate-prices-operation-result is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
  },
};
