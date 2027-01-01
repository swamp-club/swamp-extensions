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

// Auto-generated extension model for @swamp/azure/testbase/test-base-account
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.TestBase/testBaseAccounts.
 *
 * Gets a Test Base Account.
 *
 * One definition manages one resource; identity and desired state are global
 * arguments. The API version is chosen at run time from the target cloud.
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";
import {
  type BodySpec,
  createOrReplace,
  deleteResource,
  listResources,
  type ModelContext,
  type OpDescriptor,
  patchResource,
  readState,
  type ResourceDescriptor,
  runAction,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.TestBase/testBaseAccounts/{testBaseAccountName}",
    "lro": true,
    "query": [
      {
        "arg": "restore",
        "wire": "restore",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-11-01-preview",
      "2022-04-01-preview",
      "2020-12-16-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.TestBase/testBaseAccounts/{testBaseAccountName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-11-01-preview",
      "2022-04-01-preview",
      "2020-12-16-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.TestBase/testBaseAccounts/{testBaseAccountName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-11-01-preview",
      "2022-04-01-preview",
      "2020-12-16-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.TestBase/testBaseAccounts/{testBaseAccountName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2023-11-01-preview",
      "2022-04-01-preview",
      "2020-12-16-preview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.TestBase/testBaseAccounts",
    "lro": false,
    "query": [
      {
        "arg": "getDeleted",
        "wire": "getDeleted",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-11-01-preview",
      "2022-04-01-preview",
      "2020-12-16-preview",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.TestBase/testBaseAccounts",
    "lro": false,
    "query": [
      {
        "arg": "getDeleted",
        "wire": "getDeleted",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-11-01-preview",
      "2022-04-01-preview",
      "2020-12-16-preview",
    ],
  },
  "checkImageNameAvailability": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.TestBase/testBaseAccounts/{testBaseAccountName}/checkImageNameAvailability",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "definitionName",
        "wire": "definitionName",
      },
      {
        "arg": "versionName",
        "wire": "versionName",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-11-01-preview",
    ],
  },
  "checkPackageNameAvailability": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.TestBase/testBaseAccounts/{testBaseAccountName}/checkPackageNameAvailability",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "nameArg",
        "wire": "name",
      },
      {
        "arg": "applicationName",
        "wire": "applicationName",
      },
      {
        "arg": "version",
        "wire": "version",
      },
      {
        "arg": "type",
        "wire": "type",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-11-01-preview",
      "2022-04-01-preview",
      "2020-12-16-preview",
    ],
  },
  "featureUpdateSupportedOsesList": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.TestBase/testBaseAccounts/{testBaseAccountName}/featureUpdateSupportedOses",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-11-01-preview",
    ],
  },
  "getFileUploadUrl": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.TestBase/testBaseAccounts/{testBaseAccountName}/getFileUploadUrl",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "blobName",
        "wire": "blobName",
      },
      {
        "arg": "resourceType",
        "wire": "resourceType",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-11-01-preview",
      "2022-04-01-preview",
      "2020-12-16-preview",
    ],
  },
  "getFreeHourBalance": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.TestBase/testBaseAccounts/{testBaseAccountName}/getFreeHourBalance",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-11-01-preview",
      "2022-04-01-preview",
    ],
  },
  "getUsage": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.TestBase/testBaseAccounts/{testBaseAccountName}/getUsage",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "startTimeStamp",
        "wire": "startTimeStamp",
      },
      {
        "arg": "endTimeStamp",
        "wire": "endTimeStamp",
      },
      {
        "arg": "pageSize",
        "wire": "pageSize",
      },
      {
        "arg": "pageIndex",
        "wire": "pageIndex",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-11-01-preview",
      "2022-04-01-preview",
    ],
  },
  "offboard": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.TestBase/testBaseAccounts/{testBaseAccountName}/offboard",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2023-11-01-preview",
      "2022-04-01-preview",
      "2020-12-16-preview",
    ],
  },
  "usageList": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.TestBase/testBaseAccounts/{testBaseAccountName}/usages",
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
      "2023-11-01-preview",
      "2022-04-01-preview",
      "2020-12-16-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.TestBase",
    "resourceType": "testBaseAccounts",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.TestBase/testBaseAccounts/{testBaseAccountName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "testBaseAccountName": "name",
    },
    "knownApiVersions": [
      "2023-11-01-preview",
      "2022-04-01-preview",
      "2020-12-16-preview",
    ],
    "fieldVersions": [
      [
        "identity",
        "2023-11-01-preview",
        null,
      ],
      [
        "identity.type",
        "2023-11-01-preview",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const TestBaseAccountSKUInput = z.object({
  "resourceType": z.string().describe(
    "The type of resource the SKU applies to.",
  ).nullish(),
  "name": z.string().describe(
    "The name of the SKU. This is typically a letter + number code, such as B0 or S0.",
  ),
  "tier": z.string().describe(
    "The tier of this particular SKU. Known values: Standard.",
  ),
  "locations": z.array(z.string()).describe(
    "The locations that the SKU is available.",
  ).nullish(),
});

const SystemAssignedServiceIdentityInput = z.object({
  "type": z.string().describe(
    "Type of managed service identity (either system assigned, or none). Known values: None, SystemAssigned.",
  ),
});

const TestBaseAccountSKUCreate: z.ZodType = z.object({
  "resourceType": z.string().nullish(),
  "name": z.string().nullish(),
  "tier": z.string().nullish(),
  "locations": z.array(z.string()).nullish(),
});

const TestBaseAccountResourcePropertiesCreate: z.ZodType = z.object({
  "sku": TestBaseAccountSKUCreate.nullish(),
});

const SystemAssignedServiceIdentityCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
});

const TestBaseAccountSKUUpdate: z.ZodType = z.object({
  "resourceType": z.string().nullish(),
  "name": z.string().nullish(),
  "tier": z.string().nullish(),
  "locations": z.array(z.string()).nullish(),
});

const TestBaseAccountUpdateParameterPropertiesUpdate: z.ZodType = z.object({
  "sku": TestBaseAccountSKUUpdate.nullish(),
});

const SystemAssignedServiceIdentityUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
});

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

const TestBaseAccountSKUCapability = z.looseObject({
  "name": z.string().describe(
    "An invariant to describe the feature, such as 'SLA'.",
  ).nullish(),
  "value": z.string().describe(
    "An invariant if the feature is measured by quantity, such as 99.9%.",
  ).nullish(),
});

const TestBaseAccountSKU = z.looseObject({
  "resourceType": z.string().describe(
    "The type of resource the SKU applies to.",
  ).nullish(),
  "name": z.string().describe(
    "The name of the SKU. This is typically a letter + number code, such as B0 or S0.",
  ).nullish(),
  "tier": z.string().describe("The tier of this particular SKU.").nullish(),
  "capabilities": z.array(TestBaseAccountSKUCapability).describe(
    "The capabilities of a SKU.",
  ).nullish(),
  "locations": z.array(z.string()).describe(
    "The locations that the SKU is available.",
  ).nullish(),
});

const TestBaseAccountResourceProperties = z.looseObject({
  "provisioningState": z.string().describe(
    "The provisioning state of the resource.",
  ).nullish(),
  "sku": TestBaseAccountSKU.describe("The SKU of the Test Base Account.")
    .nullish(),
  "accessLevel": z.string().describe(
    "The access level of the Test Base Account.",
  ).nullish(),
});

const SystemAssignedServiceIdentity = z.looseObject({
  "principalId": z.string().describe(
    "The service principal ID of the system assigned identity. This property will only be provided for a system assigned identity.",
  ).nullish(),
  "tenantId": z.string().describe(
    "The tenant ID of the system assigned identity. This property will only be provided for a system assigned identity.",
  ).nullish(),
  "type": z.string().describe(
    "Type of managed service identity (either system assigned, or none).",
  ).nullish(),
});

const TestBaseAccountResource = z.looseObject({
  "id": z.string().describe(
    'Fully qualified resource ID for the resource. E.g. "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}"',
  ).nullish(),
  "name": z.string().describe("The name of the resource").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe("The geo-location where the resource lives")
    .nullish(),
  "properties": TestBaseAccountResourceProperties.describe(
    "Properties of a Test Base Account.",
  ).nullish(),
  "identity": SystemAssignedServiceIdentity.describe(
    "The identity of the testBaseAccount.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": TestBaseAccountResourcePropertiesCreate.nullish(),
  "identity": SystemAssignedServiceIdentityCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": TestBaseAccountUpdateParameterPropertiesUpdate.nullish(),
  "identity": SystemAssignedServiceIdentityUpdate.nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
});

const REQUIRED: string[] = ["location"];

/** The PUT body: the Create-visible fields of the global arguments. */
const CREATE_BODY: BodySpec = { schema: CreateBodySchema };

/** The PATCH body: the Update-visible fields of the global arguments. */
const UPDATE_BODY: BodySpec = { schema: UpdateBodySchema };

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
  "resourceGroupName": z.string().describe("Path parameter resourceGroupName.")
    .optional(),
  "name": z.string().describe(
    "Name of the test-base-account (path parameter testBaseAccountName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": z.object({
    "sku": TestBaseAccountSKUInput.describe("The SKU of the Test Base Account.")
      .nullish(),
  }).describe("Properties of a Test Base Account.").nullish(),
  "identity": SystemAssignedServiceIdentityInput.describe(
    "The identity of the testBaseAccount.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.TestBase/testBaseAccounts. Registered at `@swamp/azure/testbase/test-base-account`. */
export const model = {
  type: "@swamp/azure/testbase/test-base-account",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, name, tags, location, properties, identity",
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
        "Microsoft.TestBase/testBaseAccounts as last read from Azure",
      schema: TestBaseAccountResource,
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
      description: "A test-base-account found by list, named from its ARM ID",
      schema: TestBaseAccountResource,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the test-base-account, or converge it to the definition (PUT is idempotent).",
      arguments: z.object({
        "restore": z.boolean().describe(
          "The flag indicating if we would like to restore the Test Base Accounts which were soft deleted before.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        createOrReplace(
          context,
          RESOURCE,
          OPS.create,
          CREATE_BODY,
          REQUIRED,
          args,
        ),
    },
    get: {
      description: "Gets a Test Base Account.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the test-base-account is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update an existing Test Base Account.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes a Test Base Account.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List test-base-account resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
      arguments: z.object({
        listOperation: z.enum(["listByResourceGroup", "listBySubscription"])
          .default("listByResourceGroup")
          .describe("Which list operation to call"),
        "getDeleted": z.boolean().describe(
          "The flag indicating if we need to include the Test Base Accounts which were soft deleted before.",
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
    "checkImageNameAvailability": {
      description:
        "Checks that the test vase custom image generated from VHD resource has valid and unique definition and version, return architecture and OS state of potential existing image definition.",
      arguments: z.object({
        "definitionName": z.string().describe("Image definition name.")
          .nullish(),
        "versionName": z.string().describe("Image version name.").nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["checkImageNameAvailability"],
          "checkImageNameAvailability",
          args,
          true,
        ),
    },
    "checkPackageNameAvailability": {
      description:
        "Checks that the Test Base Package name and version is valid and is not already in use.",
      arguments: z.object({
        "nameArg": z.string().describe("Resource name to verify.").nullish(),
        "applicationName": z.string().describe("Application name to verify.")
          .nullish(),
        "version": z.string().describe("Version name to verify.").nullish(),
        "type": z.string().describe(
          "fully qualified resource type which includes provider namespace.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["checkPackageNameAvailability"],
          "checkPackageNameAvailability",
          args,
          true,
        ),
    },
    "featureUpdateSupportedOsesList": {
      description:
        "Lists all the available OSs to run a package under a Test Base Account.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["featureUpdateSupportedOsesList"],
          "featureUpdateSupportedOsesList",
          args,
          false,
        ),
    },
    "getFileUploadUrl": {
      description: "Gets the file upload URL of a Test Base Account.",
      arguments: z.object({
        "blobName": z.string().describe(
          "The custom file name of the uploaded blob.",
        ).nullish(),
        "resourceType": z.string().describe(
          "Resource type for file uploading. Known values: Package, VHD.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getFileUploadUrl"],
          "getFileUploadUrl",
          args,
          false,
        ),
    },
    "getFreeHourBalance": {
      description: "getFreeHourBalance",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getFreeHourBalance"],
          "getFreeHourBalance",
          args,
          false,
        ),
    },
    "getUsage": {
      description: "getUsage",
      arguments: z.object({
        "startTimeStamp": z.string().nullish(),
        "endTimeStamp": z.string().nullish(),
        "pageSize": z.number().int().nullish(),
        "pageIndex": z.number().int().nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["getUsage"], "getUsage", args, false),
    },
    "offboard": {
      description: "Offboard a Test Base Account.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["offboard"], "offboard", args, true),
    },
    "usageList": {
      description: "Lists the usage data of a Test Base Account.",
      arguments: z.object({
        "$filter": z.string().describe("Odata filter").optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["usageList"],
          "usageList",
          args,
          false,
        ),
    },
  },
};
