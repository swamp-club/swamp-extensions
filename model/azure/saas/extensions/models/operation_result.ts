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

// Auto-generated extension model for @swamp/azure/saas/operation-result
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.SaaS/operationResults.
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
    "path": "/providers/Microsoft.SaaS/operationResults/{operationId}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-03-01-beta",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.SaaS",
    "resourceType": "operationResults",
    "instancePath": "/providers/Microsoft.SaaS/operationResults/{operationId}",
    "pathParams": {
      "operationId": "name",
    },
    "knownApiVersions": [
      "2018-03-01-beta",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const SaasResource = z.looseObject({
  "properties": z.looseObject({
    "status": z.string().describe("The SaaS Subscription Status.").nullish(),
    "term": z.looseObject({
      "termUnit": z.string().describe("The unit indicating Monthly / Yearly")
        .nullish(),
      "startDate": z.string().describe("The start date of the current term")
        .nullish(),
      "endDate": z.string().describe("The end date of the current term")
        .nullish(),
    }).describe("The current Term object.").nullish(),
    "isFreeTrial": z.boolean().describe(
      "Whether the current term is a Free Trial term",
    ).nullish(),
    "created": z.string().describe("The created date of this resource.")
      .nullish(),
    "lastModified": z.string().describe(
      "The last modifier date if this resource.",
    ).nullish(),
    "offerId": z.string().describe("The offer id.").nullish(),
    "publisherId": z.string().describe("The publisher id.").nullish(),
    "quantity": z.number().describe("The seat count.").nullish(),
    "skuId": z.string().describe("The plan id.").nullish(),
    "paymentChannelType": z.string().describe(
      "The Payment channel for the SaasSubscription.",
    ).nullish(),
    "paymentChannelMetadata": z.record(z.string(), z.string().nullable())
      .describe(
        "The metadata about the SaaS subscription such as the AzureSubscriptionId and ResourceUri.",
      ).nullish(),
    "saasResourceName": z.string().describe("The SaaS resource name.")
      .nullish(),
    "termId": z.string().describe("The current Term id.").nullish(),
    "autoRenew": z.boolean().describe(
      "Whether the SaaS subscription will auto renew upon term end.",
    ).nullish(),
    "publisherTestEnvironment": z.string().describe(
      "The environment in the publisher side for this resource.",
    ).nullish(),
    "saasSubscriptionId": z.string().describe(
      "The saas subscription id used for tenant to subscription level migration request.",
    ).nullish(),
    "saasSessionId": z.string().describe(
      "The saas session id used for dev service migration request.",
    ).nullish(),
  }).describe("saas properties").nullish(),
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

/** Swamp extension model for Microsoft.SaaS/operationResults. Registered at `@swamp/azure/saas/operation-result`. */
export const model = {
  type: "@swamp/azure/saas/operation-result",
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
      description: "Microsoft.SaaS/operationResults as last read from Azure",
      schema: SaasResource,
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
