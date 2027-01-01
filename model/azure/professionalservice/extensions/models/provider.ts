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

// Auto-generated extension model for @swamp/azure/professionalservice/provider
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.ProfessionalService operations with no resource
 * behind them: name checks, a location's capabilities and usages, queries.
 *
 * Methods only: each calls one operation and stores its response as
 * provider-<method>, one version per run. The API version is chosen at run
 * time from the provider registration.
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";
import {
  type ModelContext,
  type OpDescriptor,
  type ResourceDescriptor,
  runAction,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "checkNameAvailability": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.ProfessionalService/checkNameAvailability",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "name",
        "wire": "name",
      },
      {
        "arg": "type",
        "wire": "type",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-05-01",
    ],
  },
  "validatePurchaseBySubscription": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.ProfessionalService/validate",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "location",
        "wire": "location",
      },
      {
        "arg": "tags",
        "wire": "tags",
      },
      {
        "arg": "properties",
        "wire": "properties",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-05-01",
    ],
  },
  "validatePurchase": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ProfessionalService/validate",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "location",
        "wire": "location",
      },
      {
        "arg": "tags",
        "wire": "tags",
      },
      {
        "arg": "properties",
        "wire": "properties",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-05-01",
    ],
    "pathArgs": {
      "resourceGroupName": "resourceGroupName",
    },
  },
};

/** One descriptor per method: the provider and the type its path names. */
const RES: Record<string, ResourceDescriptor> = {
  "checkNameAvailability": {
    "provider": "Microsoft.ProfessionalService",
    "resourceType": "checkNameAvailability",
    "instancePath": "/providers/Microsoft.ProfessionalService/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-05-01",
    ],
    "fieldVersions": [],
  },
  "validatePurchaseBySubscription": {
    "provider": "Microsoft.ProfessionalService",
    "resourceType": "validate",
    "instancePath": "/providers/Microsoft.ProfessionalService/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-05-01",
    ],
    "fieldVersions": [],
  },
  "validatePurchase": {
    "provider": "Microsoft.ProfessionalService",
    "resourceType": "validate",
    "instancePath": "/providers/Microsoft.ProfessionalService/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-05-01",
    ],
    "fieldVersions": [],
  },
};

const ProfessionalServicePurchaseValidationPropertiesInput = z.object({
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
  "name": z.string().describe(
    "The proposed Professional Service resource name to validate.",
  ),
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
});

/** Swamp extension model for Microsoft.ProfessionalService operations. Registered at `@swamp/azure/professionalservice/provider`. */
export const model = {
  type: "@swamp/azure/professionalservice/provider",
  version: "2027.01.01.1",
  upgrades: [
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
    result: {
      description:
        "Response body of a method, stored as provider-<method>; each run is a new version",
      schema: z.looseObject({}),
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    "checkNameAvailability": {
      description:
        "Checks whether a proposed Professional Service resource name is available.",
      arguments: z.object({
        "name": z.string().describe(
          "The name of the resource for which availability needs to be checked.",
        ).nullish(),
        "type": z.string().describe("The resource type.").nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["checkNameAvailability"],
          OPS["checkNameAvailability"],
          "checkNameAvailability",
          args,
          false,
        ),
    },
    "validatePurchaseBySubscription": {
      description:
        "Validates a proposed Professional Service purchase at subscription scope before a resource group is selected.",
      arguments: z.object({
        "location": z.string().describe(
          "The geo-location where the resource lives. Must be `global` for Professional Service resources. Set at create; cannot change.",
        ).nullish(),
        "tags": z.record(z.string(), z.string().nullable()).describe(
          "Resource tags.",
        ).nullish(),
        "properties": ProfessionalServicePurchaseValidationPropertiesInput
          .describe(
            "The proposed Professional Service purchase properties, including the proposed resource name.",
          ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["validatePurchaseBySubscription"],
          OPS["validatePurchaseBySubscription"],
          "validatePurchaseBySubscription",
          args,
          false,
        ),
    },
    "validatePurchase": {
      description:
        "Validates a proposed Professional Service purchase within a resource group without creating the resource.",
      arguments: z.object({
        "resourceGroupName": z.string().describe(
          "Path parameter resourceGroupName.",
        ),
        "location": z.string().describe(
          "The geo-location where the resource lives. Must be `global` for Professional Service resources. Set at create; cannot change.",
        ).nullish(),
        "tags": z.record(z.string(), z.string().nullable()).describe(
          "Resource tags.",
        ).nullish(),
        "properties": ProfessionalServicePurchaseValidationPropertiesInput
          .describe(
            "The proposed Professional Service purchase properties, including the proposed resource name.",
          ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["validatePurchase"],
          OPS["validatePurchase"],
          "validatePurchase",
          args,
          false,
        ),
    },
  },
};
