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

// Auto-generated extension model for @swamp/azure/azureactivedirectory/operation
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.AzureActiveDirectory/operations.
 *
 * Gets the status of the async operation.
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
      "/subscriptions/{subscriptionId}/providers/Microsoft.AzureActiveDirectory/operations/{operationId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2019-01-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.AzureActiveDirectory",
    "resourceType": "operations",
    "instancePath":
      "/subscriptions/{subscriptionId}/providers/Microsoft.AzureActiveDirectory/operations/{operationId}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "operationId": "name",
    },
    "knownApiVersions": [
      "2019-01-01-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const B2CTenantResourceProperties = z.looseObject({
  "billingConfig": z.looseObject({
    "billingType": z.string().describe(
      "The type of billing. Will be MAU for all new customers. If 'Auths', it can be updated to 'MAU'. Cannot be changed if value is 'MAU'. Learn more about Azure AD B2C billing at [aka.ms/b2cBilling](https://aka.ms/b2cbilling).",
    ).nullish(),
    "effectiveStartDateUtc": z.string().describe(
      "The data from which the billing type took effect",
    ).nullish(),
  }).describe("The billing configuration for the tenant.").nullish(),
  "tenantId": z.string().describe("An identifier of the B2C tenant.").nullish(),
});

const AsyncOperationStatus = z.looseObject({
  "subscriptionId": z.string().describe(
    "Subscription ID that the resource belongs to.",
  ).nullish(),
  "id": z.string().describe("The GET resource path for the operation.")
    .nullish(),
  "name": z.string().describe("The operation ID.").nullish(),
  "status": z.string().describe("The status of the operation.").nullish(),
  "startTime": z.string().describe("Start time of the async operation.")
    .nullish(),
  "endTime": z.string().describe("End time of the async operation.").nullish(),
  "properties": B2CTenantResourceProperties.describe(
    "The Azure AD B2C tenant resource properties",
  ).nullish(),
  "error": z.looseObject({
    "code": z.string().describe("Error code.").nullish(),
    "message": z.string().describe("Error message.").nullish(),
  }).describe("Error response if async operation failed.").nullish(),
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
    "Name of the operation (path parameter operationId).",
  ).optional(),
});

/** Swamp extension model for Microsoft.AzureActiveDirectory/operations. Registered at `@swamp/azure/azureactivedirectory/operation`. */
export const model = {
  type: "@swamp/azure/azureactivedirectory/operation",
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
        "Microsoft.AzureActiveDirectory/operations as last read from Azure",
      schema: AsyncOperationStatus,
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
      description: "Gets the status of the async operation.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the operation is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
  },
};
