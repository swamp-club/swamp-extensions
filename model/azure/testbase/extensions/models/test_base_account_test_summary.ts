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

// Auto-generated extension model for @swamp/azure/testbase/test-base-account-test-summary
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.TestBase/testBaseAccounts/testSummaries.
 *
 * Gets a Test Summary with specific name from all the Test Summaries of all the packages under a Test Base Account.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.TestBase/testBaseAccounts/{testBaseAccountName}/testSummaries/{testSummaryName}",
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
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.TestBase/testBaseAccounts/{testBaseAccountName}/testSummaries",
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
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.TestBase",
    "resourceType": "testBaseAccounts/testSummaries",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.TestBase/testBaseAccounts/{testBaseAccountName}/testSummaries/{testSummaryName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "testBaseAccountName": "testBaseAccountName",
      "testSummaryName": "name",
    },
    "knownApiVersions": [
      "2023-11-01-preview",
      "2022-04-01-preview",
      "2020-12-16-preview",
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

const ReleaseProperties = z.looseObject({
  "releaseName": z.string().describe("The name of the OS release.").nullish(),
  "buildNumber": z.string().describe("The build number of the OS release.")
    .nullish(),
  "buildRevision": z.string().describe("The build revision of the OS release.")
    .nullish(),
  "releaseVersionDate": z.string().describe(
    "The release version date of the OS release.",
  ).nullish(),
});

const OsProperties = z.looseObject({
  "osName": z.string().describe("The name of the OS.").nullish(),
  "customImageId": z.string().describe(
    "Specify the referenced Test Base Custom Image Id if available.",
  ).nullish(),
  "customImageDisplayName": z.string().describe(
    "The name of the custom image resource.",
  ).nullish(),
  "releaseProperties": ReleaseProperties.describe(
    "The properties of the OS release.",
  ).nullish(),
});

const OSUpdateTestSummary = z.looseObject({
  "osName": z.string().describe(
    "The operating system name. e.g. Windows 10 1809.",
  ).nullish(),
  "customImageId": z.string().describe(
    "Specify the referenced Test Base Custom Image Id if available.",
  ).nullish(),
  "customImageDisplayName": z.string().describe(
    "The name of the custom image resource.",
  ).nullish(),
  "releaseName": z.string().describe(
    "The name of the tested release (OS update).",
  ).nullish(),
  "buildVersion": z.string().describe(
    "The build version of the tested release (OS update)",
  ).nullish(),
  "buildRevision": z.string().describe(
    "The build revision of the tested release (OS update)",
  ).nullish(),
  "releaseVersionDate": z.string().describe("The release version date.")
    .nullish(),
  "flightingRing": z.string().describe(
    "The flighting ring, only for release of feature updates.",
  ).nullish(),
  "executionStatus": z.string().describe("The execution status of the test.")
    .nullish(),
  "testStatus": z.string().describe("The status of the test.").nullish(),
  "grade": z.string().describe("The grade of the test.").nullish(),
  "testRunTime": z.string().describe("The run time of the test.").nullish(),
  "testType": z.string().describe("The test type of the package").nullish(),
  "inplaceUpgradeBaselineProperties": OsProperties.describe(
    "The properties of baseline os for in-place upgrade test.",
  ).nullish(),
});

const OSUpdatesTestSummary = z.looseObject({
  "executionStatus": z.string().describe("The status of the last test.")
    .nullish(),
  "testStatus": z.string().describe("The status of last test.").nullish(),
  "grade": z.string().describe("The grade of last test.").nullish(),
  "testRunTime": z.string().describe("The run time of the last test.")
    .nullish(),
  "osUpdateTestSummaries": z.array(OSUpdateTestSummary).describe(
    "Detailed summary for each OS update",
  ).nullish(),
});

const TestSummaryProperties = z.looseObject({
  "testSummaryId": z.string().describe("The Id of the current Test Summary.")
    .nullish(),
  "packageId": z.string().describe("The Azure resource Id of package.")
    .nullish(),
  "applicationName": z.string().describe("Application name.").nullish(),
  "applicationVersion": z.string().describe("Application version.").nullish(),
  "executionStatus": z.string().describe("The execution status of last test.")
    .nullish(),
  "testStatus": z.string().describe("The status of last test.").nullish(),
  "grade": z.string().describe("The grade of the test.").nullish(),
  "testRunTime": z.string().describe("The run time of the last test.")
    .nullish(),
  "featureUpdatesTestSummary": OSUpdatesTestSummary.describe(
    "The result summary of tests triggered by feature updates",
  ).nullish(),
  "securityUpdatesTestSummary": OSUpdatesTestSummary.describe(
    "The result summary of tests triggered by security updates",
  ).nullish(),
  "inplaceUpgradesTestSummary": OSUpdatesTestSummary.describe(
    "The result summary of tests triggered by in-place upgrades",
  ).nullish(),
  "packageTags": z.record(z.string(), z.string().nullable()).describe(
    "The tags of Package resource that are associated with the testSummary",
  ).nullish(),
});

const TestSummaryResource = z.looseObject({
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
  "properties": TestSummaryProperties.describe("Properties of a Test Summary.")
    .nullish(),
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
  "resourceGroupName": z.string().describe("Path parameter resourceGroupName.")
    .optional(),
  "testBaseAccountName": z.string().describe(
    "Path parameter testBaseAccountName.",
  ).optional(),
  "name": z.string().describe(
    "Name of the test-base-account-test-summary (path parameter testSummaryName).",
  ).optional(),
});

/** Swamp extension model for Microsoft.TestBase/testBaseAccounts/testSummaries. Registered at `@swamp/azure/testbase/test-base-account-test-summary`. */
export const model = {
  type: "@swamp/azure/testbase/test-base-account-test-summary",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, testBaseAccountName, name",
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
        "Microsoft.TestBase/testBaseAccounts/testSummaries as last read from Azure",
      schema: TestSummaryResource,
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
        "A test-base-account-test-summary found by list, named from its ARM ID",
      schema: TestSummaryResource,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description:
        "Gets a Test Summary with specific name from all the Test Summaries of all the packages under a Test Base Account.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the test-base-account-test-summary is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List test-base-account-test-summary resources; each is stored as an item named from its ARM ID. Operations: list.",
      arguments: z.object({
        listOperation: z.enum(["list"]).default("list")
          .describe("Which list operation to call"),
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
