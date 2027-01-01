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

// Auto-generated extension model for @swamp/azure/professionalservice/operation-result
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.ProfessionalService/operationResults.
 *
 * Gets information about the specified operation progress.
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
      "/providers/Microsoft.ProfessionalService/operationResults/{operationId}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-07-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.ProfessionalService",
    "resourceType": "operationResults",
    "instancePath":
      "/providers/Microsoft.ProfessionalService/operationResults/{operationId}",
    "pathParams": {
      "operationId": "name",
    },
    "knownApiVersions": [
      "2023-07-01-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const ProfessionalServiceResource = z.looseObject({
  "properties": z.looseObject({
    "status": z.string().describe(
      "The ProfessionalService Subscription Status.",
    ).nullish(),
    "term": z.looseObject({
      "termUnit": z.string().describe(
        "The unit term eg P1M,P1Y,P2Y,P3Y meaning month,1year,2year,3year respectively",
      ).nullish(),
      "startDate": z.string().describe("The start date of the current term")
        .nullish(),
      "endDate": z.string().describe("The end date of the current term")
        .nullish(),
    }).describe("The current Term object.").nullish(),
    "billingPeriod": z.string().describe(
      "The billing period eg P1M,P1Y for monthly,yearly respectively",
    ).nullish(),
    "isFreeTrial": z.boolean().describe(
      "Whether the current term is a Free Trial term",
    ).nullish(),
    "paymentChannelType": z.string().describe(
      "The Payment channel for the ProfessionalServiceSubscription.",
    ).nullish(),
    "paymentChannelMetadata": z.record(z.string(), z.string().nullable())
      .describe(
        "The metadata about the ProfessionalService subscription such as the AzureSubscriptionId and ResourceUri.",
      ).nullish(),
    "created": z.string().describe("The created date of this resource.")
      .nullish(),
    "lastModified": z.string().describe(
      "The last modifier date if this resource.",
    ).nullish(),
    "offerId": z.string().describe("The offer id.").nullish(),
    "publisherId": z.string().describe("The publisher id.").nullish(),
    "skuId": z.string().describe("The plan id.").nullish(),
    "autoRenew": z.boolean().describe(
      "Whether the ProfessionalService subscription will auto renew upon term end.",
    ).nullish(),
    "quoteId": z.string().describe(
      "The quote id which the ProfessionalService will be purchase with.",
    ).nullish(),
    "storeFront": z.string().describe(
      "The store front which initiates the purchase.",
    ).nullish(),
    "termUnit": z.string().describe(
      "The unit term eg P1M,P1Y,P2Y,P3Y meaning month,1year,2year,3year respectively",
    ).nullish(),
  }).describe("professionalService properties").nullish(),
  "name": z.string().describe("The name of the resource").nullish(),
  "id": z.string().describe("The resource uri").nullish(),
  "type": z.string().describe("Resource type.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "the resource tags.",
  ).nullish(),
});

const GlobalArgsSchema = z.object({
  accessToken: z.string().meta({ sensitive: true }).describe(
    "ARM bearer token; overrides AZURE_ACCESS_TOKEN. Wire with a vault.get(...) expression.",
  ).optional(),
  endpoint: z.string().describe(
    "ARM endpoint; selects the cloud and so the API version. Defaults to AZURE_ARM_ENDPOINT, AZURE_RESOURCE_MANAGER_ENDPOINT, then https://management.azure.com.",
  ).optional(),
  "name": z.string().describe(
    "Name of the operation-result (path parameter operationId).",
  ).optional(),
});

/** Swamp extension model for Microsoft.ProfessionalService/operationResults. Registered at `@swamp/azure/professionalservice/operation-result`. */
export const model = {
  type: "@swamp/azure/professionalservice/operation-result",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description: "Added: name",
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
        "Microsoft.ProfessionalService/operationResults as last read from Azure",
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
  },
  methods: {
    get: {
      description: "Gets information about the specified operation progress.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the operation-result is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
  },
};
