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

// Auto-generated extension model for @swamp/azure/platformvalidation/validation-test-version
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.PlatformValidation/validationTests/versions.
 *
 * Validation test version catalog entry.
 *
 * One definition manages one resource; identity and desired state are global
 * arguments. The API version is chosen at run time from the target cloud.
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";
import {
  listResources,
  type ModelContext,
  type OpDescriptor,
  readState,
  type ResourceDescriptor,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.PlatformValidation/validationTests/{validationTestName}/versions/{version}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-08-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.PlatformValidation/validationTests/{validationTestName}/versions",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-08-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.PlatformValidation",
    "resourceType": "validationTests/versions",
    "instancePath":
      "/subscriptions/{subscriptionId}/providers/Microsoft.PlatformValidation/validationTests/{validationTestName}/versions/{version}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "validationTestName": "validationTestName",
      "version": "name",
    },
    "knownApiVersions": [
      "2026-08-01-preview",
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

const ValidationTestInputDefinition = z.looseObject({
  "description": z.string().describe(
    "Description of the declared input parameter.",
  ).nullish(),
  "type": z.string().describe(
    "The data type expected for this input parameter.",
  ).nullish(),
  "required": z.boolean().describe("Whether this input parameter is required.")
    .nullish(),
  "defaultValue": z.string().describe(
    "Optional default value to use when input is not provided.",
  ).nullish(),
  "allowedValues": z.array(z.string()).describe(
    "Allowed values for this input parameter.",
  ).nullish(),
});

const ValidationTestInput = z.looseObject({
  "name": z.string().describe("The input parameter name.").nullish(),
  "definition": ValidationTestInputDefinition.describe(
    "The declared contract for this input parameter.",
  ).nullish(),
});

const ValidationTestVersionProperties = z.looseObject({
  "displayName": z.string().describe(
    "Display name of the validation test version.",
  ).nullish(),
  "description": z.string().describe("Validation test description.").nullish(),
  "audience": z.string().describe(
    "Audience visibility of this validation test version.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "Provisioning state of the validation test version catalog resource.",
  ).nullish(),
  "categoryIds": z.array(z.string()).describe(
    "The names of the validation test categories (ValidationTestCategory resource names, not ARM resource IDs) associated with this test version.",
  ).nullish(),
  "owners": z.array(z.string()).describe(
    "Owners of the validation test version definition, expressed as team or distribution list aliases.\nIndividual user aliases and directory object identifiers are not published in this field.\nOnly catalog publishers set this value through an internal publishing process; end users of the validation\nservice consume catalog entries read-only through Get/List and cannot modify it.",
  ).nullish(),
  "inputs": z.array(ValidationTestInput).describe(
    "Declared input contract for this validation test version.",
  ).nullish(),
  "contentHash": z.string().describe(
    "SHA-256 hash of the version content used for integrity and deduplication.",
  ).nullish(),
  "testStoreUri": z.string().describe(
    "URI of the location where the test artifact is stored.",
  ).nullish(),
});

const ValidationTestVersion = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the ValidationTestVersion")
    .nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": ValidationTestVersionProperties.describe(
    "The resource-specific properties for this resource.",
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
  "validationTestName": z.string().describe(
    "Path parameter validationTestName.",
  ).optional(),
  "name": z.string().describe(
    "Name of the validation-test-version (path parameter version).",
  ).optional(),
});

/** Swamp extension model for Microsoft.PlatformValidation/validationTests/versions. Registered at `@swamp/azure/platformvalidation/validation-test-version`. */
export const model = {
  type: "@swamp/azure/platformvalidation/validation-test-version",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description: "Added: subscriptionId, validationTestName, name",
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
        "Microsoft.PlatformValidation/validationTests/versions as last read from Azure",
      schema: ValidationTestVersion,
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
      description:
        "A validation-test-version found by list, named from its ARM ID",
      schema: ValidationTestVersion,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description: "Get a validation test version catalog entry",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the validation-test-version is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List validation-test-version resources; each is stored as an item named from its ARM ID. Operations: list.",
      arguments: z.object({
        listOperation: z.enum(["list"]).default("list")
          .describe("Which list operation to call"),
        "$filter": z.string().describe(
          "Filter expression used to constrain the returned items.",
        ).optional(),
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
  },
};
