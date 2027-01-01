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

// Auto-generated extension model for @swamp/azure/testbase/test-base-account-package-test-result
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.TestBase/testBaseAccounts/packages/testResults.
 *
 * Get the Test Result by Id with specified OS Update type for a Test Base Package.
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
  runAction,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.TestBase/testBaseAccounts/{testBaseAccountName}/packages/{packageName}/testResults/{testResultName}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.TestBase/testBaseAccounts/{testBaseAccountName}/packages/{packageName}/testResults",
    "lro": false,
    "query": [
      {
        "arg": "osUpdateType",
        "wire": "osUpdateType",
      },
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
  "getConsoleLogDownloadURL": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.TestBase/testBaseAccounts/{testBaseAccountName}/packages/{packageName}/testResults/{testResultName}/getConsoleLogDownloadUrl",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "logFileName",
        "wire": "logFileName",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-11-01-preview",
      "2022-04-01-preview",
    ],
  },
  "getDownloadURL": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.TestBase/testBaseAccounts/{testBaseAccountName}/packages/{packageName}/testResults/{testResultName}/getDownloadUrl",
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
  "getVideoDownloadURL": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.TestBase/testBaseAccounts/{testBaseAccountName}/packages/{packageName}/testResults/{testResultName}/getVideoDownloadUrl",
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
    "resourceType": "testBaseAccounts/packages/testResults",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.TestBase/testBaseAccounts/{testBaseAccountName}/packages/{packageName}/testResults/{testResultName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "testBaseAccountName": "testBaseAccountName",
      "packageName": "packageName",
      "testResultName": "name",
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

const TestResultAnalysisSummary = z.looseObject({
  "name": z.string().describe("Metric name").nullish(),
  "analysisStatus": z.string().describe("The analysis status.").nullish(),
  "grade": z.string().describe("The grade of the test result.").nullish(),
});

const InplaceUpgradeProperties = z.looseObject({
  "upgradeStartTime": z.string().describe(
    "Time stamp for os upgrading start (UTC).",
  ).nullish(),
  "upgradeEndTime": z.string().describe(
    "Time stamp for os upgrading end (UTC).",
  ).nullish(),
  "customImageId": z.string().describe(
    "Specify the referenced Test Base Custom Image Id if applicable.",
  ).nullish(),
  "customImageDisplayName": z.string().describe(
    "The name of the custom image resource.",
  ).nullish(),
  "baselineOsName": z.string().describe("The name of the OS.").nullish(),
  "baselineReleaseName": z.string().describe(
    "The name of the baseline OS release.",
  ).nullish(),
  "baselineBuildNumber": z.string().describe(
    "The build number of the baseline OS release.",
  ).nullish(),
  "baselineBuildRevision": z.string().describe(
    "The build revision of the baseline OS release.",
  ).nullish(),
  "baselineKbNumber": z.string().describe(
    "The kb number of the baseline OS release.",
  ).nullish(),
  "baselineReleaseVersionDate": z.string().describe(
    "The release version date of the baseline OS release.",
  ).nullish(),
});

const TestResultFirstPartyAppDefinition = z.looseObject({
  "name": z.string().describe(
    "The media name of a first party application of a Test Base Account.",
  ).nullish(),
  "version": z.string().describe(
    "The media version of a first party application of a Test Base Account.",
  ).nullish(),
  "architecture": z.string().describe(
    "The architecture of a first party application of a Test Base Account.",
  ).nullish(),
  "channel": z.string().describe(
    "The channel info of a first party application of a Test Base Account.",
  ).nullish(),
  "ring": z.string().describe(
    "The ring info of a first party application of a Test Base Account.",
  ).nullish(),
});

const TestResultProperties = z.looseObject({
  "baselineTestResultId": z.string().describe(
    "Azure Id of the baseline test result.",
  ).nullish(),
  "packageId": z.string().describe("Resource Id of the package.").nullish(),
  "applicationName": z.string().describe("Application name.").nullish(),
  "applicationVersion": z.string().describe("Application version.").nullish(),
  "osName": z.string().describe(
    "The operating system name, e.g. Windows 10 1809.",
  ).nullish(),
  "customImageId": z.string().describe(
    "Specify the referenced Test Base Custom Image Id if applicable.",
  ).nullish(),
  "customImageDisplayName": z.string().describe(
    "The name of the custom image resource.",
  ).nullish(),
  "releaseName": z.string().describe(
    "The name of the tested release (OS update).",
  ).nullish(),
  "releaseVersionDate": z.string().describe(
    "The release version date of the tested release.",
  ).nullish(),
  "flightingRing": z.string().describe(
    "The flighting ring, only for release of feature updates.",
  ).nullish(),
  "buildVersion": z.string().describe(
    "The build version of the tested release (OS update).",
  ).nullish(),
  "buildRevision": z.string().describe(
    "The build revision of the tested release (OS update).",
  ).nullish(),
  "testType": z.string().describe(
    "Test type. E.g. 'Out of box test' or 'Functional test'.",
  ).nullish(),
  "testRunTime": z.string().describe("The run time of the test.").nullish(),
  "isDownloadDataAvailable": z.boolean().describe(
    "Whether download data is available.",
  ).nullish(),
  "isVideoAvailable": z.boolean().describe("Whether video data is available.")
    .nullish(),
  "executionStatus": z.string().describe("The execution status of the test.")
    .nullish(),
  "testStatus": z.string().describe("The status of the test.").nullish(),
  "grade": z.string().describe("The grade of the test.").nullish(),
  "kbNumber": z.string().describe("KB number.").nullish(),
  "interopMediaType": z.string().describe("Interop media type.").nullish(),
  "interopMediaVersion": z.string().describe("Interop media version.")
    .nullish(),
  "packageVersion": z.string().describe(
    "The version of the Windows update package.",
  ).nullish(),
  "analysisSummaries": z.array(TestResultAnalysisSummary).describe(
    "List of analysis summaries.",
  ).nullish(),
  "inplaceUpgradeProperties": InplaceUpgradeProperties.describe(
    "Properties for inplace upgrade test.",
  ).nullish(),
  "testStartTime": z.string().describe("The time when test starts.").nullish(),
  "testEndTime": z.string().describe("The time when test ends.").nullish(),
  "firstPartyApps": z.array(TestResultFirstPartyAppDefinition).describe(
    "The list of first party applications tested along with the package.",
  ).nullish(),
});

const TestResultResource = z.looseObject({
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
  "properties": TestResultProperties.describe(
    "The properties of a Test Result.",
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
  "resourceGroupName": z.string().describe("Path parameter resourceGroupName.")
    .optional(),
  "testBaseAccountName": z.string().describe(
    "Path parameter testBaseAccountName.",
  ).optional(),
  "packageName": z.string().describe("Path parameter packageName.").optional(),
  "name": z.string().describe(
    "Name of the test-base-account-package-test-result (path parameter testResultName).",
  ).optional(),
});

/** Swamp extension model for Microsoft.TestBase/testBaseAccounts/packages/testResults. Registered at `@swamp/azure/testbase/test-base-account-package-test-result`. */
export const model = {
  type: "@swamp/azure/testbase/test-base-account-package-test-result",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, testBaseAccountName, packageName, name",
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
        "Microsoft.TestBase/testBaseAccounts/packages/testResults as last read from Azure",
      schema: TestResultResource,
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
        "A test-base-account-package-test-result found by list, named from its ARM ID",
      schema: TestResultResource,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
    secretResult: {
      description:
        "Response body of an action that can return secrets; stored in a vault",
      schema: z.looseObject({}),
      sensitiveOutput: true,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description:
        "Get the Test Result by Id with specified OS Update type for a Test Base Package.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the test-base-account-package-test-result is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List test-base-account-package-test-result resources; each is stored as an item named from its ARM ID. Operations: list.",
      arguments: z.object({
        listOperation: z.enum(["list"]).default("list")
          .describe("Which list operation to call"),
        "osUpdateType": z.string().describe(
          "The type of the OS Update. Known values: SecurityUpdate, FeatureUpdate, InplaceUpgrade.",
        ).optional(),
        "$filter": z.string().describe("Odata filter").optional(),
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
    "getConsoleLogDownloadURL": {
      description:
        "Gets the download URL of the test execution console log file.",
      arguments: z.object({
        "logFileName": z.string().describe(
          "The log file name corresponding to the download URL.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getConsoleLogDownloadURL"],
          "getConsoleLogDownloadURL",
          args,
          false,
          "secretResult",
        ),
    },
    "getDownloadURL": {
      description: "Gets the download URL of the test result.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getDownloadURL"],
          "getDownloadURL",
          args,
          false,
          "secretResult",
        ),
    },
    "getVideoDownloadURL": {
      description:
        "Gets the download URL of the test execution screen recording.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getVideoDownloadURL"],
          "getVideoDownloadURL",
          args,
          false,
          "secretResult",
        ),
    },
  },
};
