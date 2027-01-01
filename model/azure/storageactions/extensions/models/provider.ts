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

// Auto-generated extension model for @swamp/azure/storageactions/provider
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.StorageActions operations with no resource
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
  "previewActions": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.StorageActions/locations/{location}/previewActions",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "properties",
        "wire": "properties",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-01",
      "2023-01-01",
    ],
    "pathArgs": {
      "location": "location",
    },
  },
};

/** One descriptor per method: the provider and the type its path names. */
const RES: Record<string, ResourceDescriptor> = {
  "previewActions": {
    "provider": "Microsoft.StorageActions",
    "resourceType": "locations/previewActions",
    "instancePath": "/providers/Microsoft.StorageActions/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-03-01",
      "2023-01-01",
    ],
    "fieldVersions": [],
  },
};

const StorageTaskPreviewKeyValuePropertiesInput = z.object({
  "key": z.string().describe("Represents the key property of the pair.")
    .nullish(),
  "value": z.string().describe("Represents the value property of the pair.")
    .nullish(),
});

const StorageTaskPreviewContainerPropertiesInput = z.object({
  "name": z.string().describe("Name of test container").nullish(),
  "metadata": z.array(StorageTaskPreviewKeyValuePropertiesInput).describe(
    "metadata key value pairs to be tested for a match against the provided condition.",
  ).nullish(),
});

const StorageTaskPreviewBlobPropertiesInput = z.object({
  "name": z.string().describe("Name of test blob").nullish(),
  "properties": z.array(StorageTaskPreviewKeyValuePropertiesInput).describe(
    "properties key value pairs to be tested for a match against the provided condition.",
  ).nullish(),
  "metadata": z.array(StorageTaskPreviewKeyValuePropertiesInput).describe(
    "metadata key value pairs to be tested for a match against the provided condition.",
  ).nullish(),
  "tags": z.array(StorageTaskPreviewKeyValuePropertiesInput).describe(
    "tags key value pairs to be tested for a match against the provided condition.",
  ).nullish(),
});

const StorageTaskPreviewActionIfConditionInput = z.object({
  "condition": z.string().describe(
    "Storage task condition to bes tested for a match.",
  ).nullish(),
});

const StorageTaskPreviewActionConditionInput = z.object({
  "if": StorageTaskPreviewActionIfConditionInput.describe(
    "The condition to be tested for a match with container and blob properties.",
  ),
  "elseBlockExists": z.boolean().describe(
    "Specify whether the else block is present in the condition.",
  ),
});

const StorageTaskPreviewActionPropertiesInput = z.object({
  "container": StorageTaskPreviewContainerPropertiesInput.describe(
    "Properties of a sample container to test for a match with the preview action.",
  ),
  "blobs": z.array(StorageTaskPreviewBlobPropertiesInput).describe(
    "Properties of some sample blobs in the container to test for matches with the preview action.",
  ),
  "action": StorageTaskPreviewActionConditionInput.describe(
    "Preview action to test",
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

/** Swamp extension model for Microsoft.StorageActions operations. Registered at `@swamp/azure/storageactions/provider`. */
export const model = {
  type: "@swamp/azure/storageactions/provider",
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
    "previewActions": {
      description:
        "Runs the input conditions against input object metadata properties and designates matched objects in response.",
      arguments: z.object({
        "location": z.string().describe("Path parameter location."),
        "properties": StorageTaskPreviewActionPropertiesInput.describe(
          "Properties of the storage task preview.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["previewActions"],
          OPS["previewActions"],
          "previewActions",
          args,
          false,
        ),
    },
  },
};
