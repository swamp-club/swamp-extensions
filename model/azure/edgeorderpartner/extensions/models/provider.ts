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

// Auto-generated extension model for @swamp/azure/edgeorderpartner/provider
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.EdgeOrderPartner operations with no resource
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
  "manageInventoryMetadata": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.EdgeOrderPartner/locations/{location}/productFamilies/{familyIdentifier}/inventories/{serialNumber}/manageInventoryMetadata",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "inventoryMetadata",
        "wire": "inventoryMetadata",
      },
      {
        "arg": "configurationOnDevice",
        "wire": "configurationOnDevice",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2020-12-01-preview",
    ],
    "pathArgs": {
      "location": "location",
      "familyIdentifier": "familyIdentifier",
      "serialNumber": "serialNumber",
    },
  },
  "manageLink": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.EdgeOrderPartner/locations/{location}/productFamilies/{familyIdentifier}/inventories/{serialNumber}/manageLink",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "managementResourceArmId",
        "wire": "managementResourceArmId",
      },
      {
        "arg": "operation",
        "wire": "operation",
      },
      {
        "arg": "tenantId",
        "wire": "tenantId",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2020-12-01-preview",
    ],
    "pathArgs": {
      "location": "location",
      "familyIdentifier": "familyIdentifier",
      "serialNumber": "serialNumber",
    },
  },
  "searchInventories": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.EdgeOrderPartner/searchInventories",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "serialNumber",
        "wire": "serialNumber",
      },
      {
        "arg": "familyIdentifier",
        "wire": "familyIdentifier",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2020-12-01-preview",
    ],
  },
};

/** One descriptor per method: the provider and the type its path names. */
const RES: Record<string, ResourceDescriptor> = {
  "manageInventoryMetadata": {
    "provider": "Microsoft.EdgeOrderPartner",
    "resourceType":
      "locations/productFamilies/inventories/manageInventoryMetadata",
    "instancePath": "/providers/Microsoft.EdgeOrderPartner/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2020-12-01-preview",
    ],
    "fieldVersions": [],
  },
  "manageLink": {
    "provider": "Microsoft.EdgeOrderPartner",
    "resourceType": "locations/productFamilies/inventories/manageLink",
    "instancePath": "/providers/Microsoft.EdgeOrderPartner/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2020-12-01-preview",
    ],
    "fieldVersions": [],
  },
  "searchInventories": {
    "provider": "Microsoft.EdgeOrderPartner",
    "resourceType": "searchInventories",
    "instancePath": "/providers/Microsoft.EdgeOrderPartner/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2020-12-01-preview",
    ],
    "fieldVersions": [],
  },
};

const ConfigurationOnDeviceInput = z.object({
  "configurationIdentifier": z.string().describe(
    "Configuration identifier on device",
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

/** Swamp extension model for Microsoft.EdgeOrderPartner operations. Registered at `@swamp/azure/edgeorderpartner/provider`. */
export const model = {
  type: "@swamp/azure/edgeorderpartner/provider",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.21.2",
      description: "Methods added: manageInventoryMetadata, manageLink",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.21.3",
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
    secretResult: {
      description:
        "Response body of a method that can return secrets; stored in a vault",
      schema: z.looseObject({}),
      sensitiveOutput: true,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    "manageInventoryMetadata": {
      description:
        "API for updating inventory metadata and inventory configuration",
      arguments: z.object({
        "location": z.string().describe("Path parameter location."),
        "familyIdentifier": z.string().describe(
          "Path parameter familyIdentifier.",
        ),
        "serialNumber": z.string().describe("Path parameter serialNumber."),
        "inventoryMetadata": z.string().describe(
          "Inventory metadata to be updated",
        ).nullish(),
        "configurationOnDevice": ConfigurationOnDeviceInput.describe(
          "Inventory configuration to be updated",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["manageInventoryMetadata"],
          OPS["manageInventoryMetadata"],
          "manageInventoryMetadata",
          args,
          false,
        ),
    },
    "manageLink": {
      description: "API for linking management resource with inventory",
      arguments: z.object({
        "location": z.string().describe("Path parameter location."),
        "familyIdentifier": z.string().describe(
          "Path parameter familyIdentifier.",
        ),
        "serialNumber": z.string().describe("Path parameter serialNumber."),
        "managementResourceArmId": z.string().describe(
          "Arm Id of the management resource to which inventory is to be linked\r\nFor unlink operation, enter empty string",
        ).nullish(),
        "operation": z.string().describe(
          "Operation to be performed - Link, Unlink, Relink Known values: Link, Unlink, Relink.",
        ).nullish(),
        "tenantId": z.string().describe(
          "Tenant ID of management resource associated with inventory",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["manageLink"],
          OPS["manageLink"],
          "manageLink",
          args,
          false,
        ),
    },
    "searchInventories": {
      description: "API for Search inventories",
      arguments: z.object({
        "serialNumber": z.string().describe("Serial number of the inventory")
          .nullish(),
        "familyIdentifier": z.string().describe(
          "Family identifier for inventory",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["searchInventories"],
          OPS["searchInventories"],
          "searchInventories",
          args,
          false,
          "secretResult",
        ),
    },
  },
};
