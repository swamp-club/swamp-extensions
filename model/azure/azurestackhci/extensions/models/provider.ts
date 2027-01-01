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

// Auto-generated extension model for @swamp/azure/azurestackhci/provider
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.AzureStackHCI operations with no resource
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
  "attestationStatusesGet": {
    "verb": "GET",
    "path":
      "/{resourceUri}/providers/Microsoft.AzureStackHCI/virtualMachineInstances/default/attestationStatus/default",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01-preview",
      "2026-04-01-preview",
      "2026-02-01-preview",
      "2025-09-01-preview",
      "2025-06-01-preview",
      "2025-04-01-preview",
      "2025-02-01-preview",
      "2024-10-01-preview",
      "2024-08-01-preview",
      "2024-07-15-preview",
      "2024-05-01-preview",
      "2024-02-01-preview",
    ],
    "pathArgs": {
      "resourceUri": "resourceUri",
    },
  },
  "hybridIdentityMetadataGet": {
    "verb": "GET",
    "path":
      "/{resourceUri}/providers/Microsoft.AzureStackHCI/virtualMachineInstances/default/hybridIdentityMetadata/default",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01-preview",
      "2026-04-01-preview",
      "2026-02-01-preview",
      "2025-09-01-preview",
      "2025-06-01-preview",
      "2025-04-01-preview",
      "2025-02-01-preview",
      "2024-10-01-preview",
      "2024-08-01-preview",
      "2024-07-15-preview",
      "2024-05-01-preview",
      "2024-02-01-preview",
      "2024-01-01",
      "2023-09-01-preview",
      "2023-07-01-preview",
    ],
    "pathArgs": {
      "resourceUri": "resourceUri",
    },
  },
  "listBySubscriptionLocationResource": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.AzureStackHCI/locations/{location}/kubernetesVersions",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2027-01-15-preview",
      "2026-11-01-preview",
      "2026-10-15-preview",
      "2026-05-01-preview",
      "2026-04-01-preview",
      "2026-03-01-preview",
      "2026-02-15-preview",
      "2025-12-01-preview",
      "2025-11-01-preview",
    ],
    "pathArgs": {
      "location": "location",
    },
  },
  "validate": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureStackHCI/locations/{location}/validateOwnershipVouchers",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "ownershipVoucherDetails",
        "wire": "ownershipVoucherDetails",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2027-01-15-preview",
      "2027-01-01",
      "2026-11-01-preview",
      "2026-10-15-preview",
      "2026-10-01",
      "2026-05-01-preview",
      "2026-04-01-preview",
      "2026-03-01-preview",
      "2026-02-15-preview",
      "2025-12-01-preview",
    ],
    "pathArgs": {
      "resourceGroupName": "resourceGroupName",
      "location": "location",
    },
  },
};

/** One descriptor per method: the provider and the type its path names. */
const RES: Record<string, ResourceDescriptor> = {
  "attestationStatusesGet": {
    "provider": "Microsoft.AzureStackHCI",
    "resourceType": "virtualMachineInstances/default/attestationStatus/default",
    "instancePath": "/providers/Microsoft.AzureStackHCI/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-07-01-preview",
      "2026-04-01-preview",
      "2026-02-01-preview",
      "2025-09-01-preview",
      "2025-06-01-preview",
      "2025-04-01-preview",
      "2025-02-01-preview",
      "2024-10-01-preview",
      "2024-08-01-preview",
      "2024-07-15-preview",
      "2024-05-01-preview",
      "2024-02-01-preview",
    ],
    "fieldVersions": [],
  },
  "hybridIdentityMetadataGet": {
    "provider": "Microsoft.AzureStackHCI",
    "resourceType":
      "virtualMachineInstances/default/hybridIdentityMetadata/default",
    "instancePath": "/providers/Microsoft.AzureStackHCI/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-07-01-preview",
      "2026-04-01-preview",
      "2026-02-01-preview",
      "2025-09-01-preview",
      "2025-06-01-preview",
      "2025-04-01-preview",
      "2025-02-01-preview",
      "2024-10-01-preview",
      "2024-08-01-preview",
      "2024-07-15-preview",
      "2024-05-01-preview",
      "2024-02-01-preview",
      "2024-01-01",
      "2023-09-01-preview",
      "2023-07-01-preview",
    ],
    "fieldVersions": [],
  },
  "listBySubscriptionLocationResource": {
    "provider": "Microsoft.AzureStackHCI",
    "resourceType": "locations/kubernetesVersions",
    "instancePath": "/providers/Microsoft.AzureStackHCI/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2027-01-15-preview",
      "2026-11-01-preview",
      "2026-10-15-preview",
      "2026-05-01-preview",
      "2026-04-01-preview",
      "2026-03-01-preview",
      "2026-02-15-preview",
      "2025-12-01-preview",
      "2025-11-01-preview",
    ],
    "fieldVersions": [],
  },
  "validate": {
    "provider": "Microsoft.AzureStackHCI",
    "resourceType": "locations/validateOwnershipVouchers",
    "instancePath": "/providers/Microsoft.AzureStackHCI/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2027-01-15-preview",
      "2027-01-01",
      "2026-11-01-preview",
      "2026-10-15-preview",
      "2026-10-01",
      "2026-05-01-preview",
      "2026-04-01-preview",
      "2026-03-01-preview",
      "2026-02-15-preview",
      "2025-12-01-preview",
    ],
    "fieldVersions": [],
  },
};

const OwnershipVoucherDetailsInput = z.object({
  "ownershipVoucher": z.string().meta({ sensitive: true }).describe(
    "Ownership voucher in base64 encoded format",
  ),
  "ownerKeyType": z.string().describe(
    "Owner key type Known values: MicrosoftManaged.",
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

/** Swamp extension model for Microsoft.AzureStackHCI operations. Registered at `@swamp/azure/azurestackhci/provider`. */
export const model = {
  type: "@swamp/azure/azurestackhci/provider",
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
    "attestationStatusesGet": {
      description: "Implements AttestationStatus GET method.",
      arguments: z.object({
        "resourceUri": z.string().describe("Path parameter resourceUri."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["attestationStatusesGet"],
          OPS["attestationStatusesGet"],
          "attestationStatusesGet",
          args,
          false,
        ),
    },
    "hybridIdentityMetadataGet": {
      description: "Implements HybridIdentityMetadata GET method.",
      arguments: z.object({
        "resourceUri": z.string().describe("Path parameter resourceUri."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["hybridIdentityMetadataGet"],
          OPS["hybridIdentityMetadataGet"],
          "hybridIdentityMetadataGet",
          args,
          false,
        ),
    },
    "listBySubscriptionLocationResource": {
      description: "List all kubernetes versions.",
      arguments: z.object({
        "location": z.string().describe("Path parameter location."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["listBySubscriptionLocationResource"],
          OPS["listBySubscriptionLocationResource"],
          "listBySubscriptionLocationResource",
          args,
          false,
        ),
    },
    "validate": {
      description: "Validates ownership vouchers.",
      arguments: z.object({
        "resourceGroupName": z.string().describe(
          "Path parameter resourceGroupName.",
        ),
        "location": z.string().describe("Path parameter location."),
        "ownershipVoucherDetails": z.array(OwnershipVoucherDetailsInput)
          .describe("Ownership Voucher Details.").nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["validate"],
          OPS["validate"],
          "validate",
          args,
          false,
        ),
    },
  },
};
