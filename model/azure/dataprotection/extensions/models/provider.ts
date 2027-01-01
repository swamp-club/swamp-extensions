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

// Auto-generated extension model for @swamp/azure/dataprotection/provider
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.DataProtection operations with no resource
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
  "backupInstancesExtensionRoutingList": {
    "verb": "GET",
    "path": "/{resourceId}/providers/Microsoft.DataProtection/backupInstances",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-08-31-preview",
      "2026-07-01",
      "2026-06-01",
      "2026-04-01-preview",
      "2026-03-01",
      "2025-09-01",
      "2025-07-01",
      "2025-02-01",
      "2025-01-01",
      "2024-04-01",
      "2024-02-01-preview",
      "2023-08-01-preview",
      "2023-06-01-preview",
      "2023-04-01-preview",
      "2022-11-01-preview",
      "2022-10-01-preview",
      "2022-09-01-preview",
      "2022-03-31-preview",
    ],
    "pathArgs": {
      "resourceId": "resourceId",
    },
  },
  "checkFeatureSupport": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.DataProtection/locations/{location}/checkFeatureSupport",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "objectType",
        "wire": "objectType",
      },
      {
        "arg": "featureType",
        "wire": "featureType",
      },
      {
        "arg": "featureName",
        "wire": "featureName",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-08-31-preview",
      "2026-07-01",
      "2026-06-01",
      "2026-04-01-preview",
      "2026-03-01",
      "2025-09-01",
      "2025-07-01",
      "2025-02-01",
      "2025-01-01",
      "2024-04-01",
      "2024-03-01",
      "2024-02-01-preview",
      "2023-12-01",
      "2023-11-01",
      "2023-08-01-preview",
      "2023-06-01-preview",
      "2023-05-01",
      "2023-04-01-preview",
      "2023-01-01",
      "2022-12-01",
      "2022-11-01-preview",
      "2022-10-01-preview",
      "2022-09-01-preview",
      "2022-05-01",
      "2022-04-01",
      "2022-03-31-preview",
      "2022-03-01",
      "2022-02-01-preview",
      "2022-01-01",
      "2021-12-01-preview",
      "2021-10-01-preview",
      "2021-07-01",
      "2021-06-01-preview",
      "2021-02-01-preview",
      "2021-01-01",
    ],
    "pathArgs": {
      "location": "location",
    },
  },
  "checkNameAvailability": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataProtection/locations/{location}/checkNameAvailability",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "name",
        "wire": "name",
      },
      {
        "arg": "type",
        "wire": "type",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-08-31-preview",
      "2026-07-01",
      "2026-06-01",
      "2026-04-01-preview",
      "2026-03-01",
      "2025-09-01",
      "2025-07-01",
      "2025-02-01",
      "2025-01-01",
      "2024-04-01",
      "2024-03-01",
      "2024-02-01-preview",
      "2023-12-01",
      "2023-11-01",
      "2023-08-01-preview",
      "2023-06-01-preview",
      "2023-05-01",
      "2023-04-01-preview",
      "2023-01-01",
      "2022-12-01",
      "2022-11-01-preview",
      "2022-10-01-preview",
      "2022-09-01-preview",
      "2022-05-01",
      "2022-04-01",
      "2022-03-31-preview",
      "2022-03-01",
      "2022-02-01-preview",
      "2022-01-01",
      "2021-12-01-preview",
      "2021-10-01-preview",
      "2021-07-01",
      "2021-06-01-preview",
      "2021-02-01-preview",
      "2021-01-01",
    ],
    "pathArgs": {
      "resourceGroupName": "resourceGroupName",
      "location": "location",
    },
  },
  "triggerCrossRegionRestore": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataProtection/locations/{location}/crossRegionRestore",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "restoreRequestObject",
        "wire": "restoreRequestObject",
      },
      {
        "arg": "crossRegionRestoreDetails",
        "wire": "crossRegionRestoreDetails",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-08-31-preview",
      "2026-07-01",
      "2026-06-01",
      "2026-04-01-preview",
      "2026-03-01",
      "2025-09-01",
      "2025-07-01",
      "2025-02-01",
      "2025-01-01",
      "2024-04-01",
      "2024-03-01",
      "2024-02-01-preview",
      "2023-12-01",
      "2023-11-01",
      "2023-08-01-preview",
      "2023-06-01-preview",
      "2023-04-01-preview",
    ],
    "pathArgs": {
      "resourceGroupName": "resourceGroupName",
      "location": "location",
    },
  },
  "fetchCrossRegionRestoreJobGet": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataProtection/locations/{location}/fetchCrossRegionRestoreJob",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "sourceRegion",
        "wire": "sourceRegion",
      },
      {
        "arg": "sourceBackupVaultId",
        "wire": "sourceBackupVaultId",
      },
      {
        "arg": "jobId",
        "wire": "jobId",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-08-31-preview",
      "2026-07-01",
      "2026-06-01",
      "2026-04-01-preview",
      "2026-03-01",
      "2025-09-01",
      "2025-07-01",
      "2025-02-01",
      "2025-01-01",
      "2024-04-01",
      "2024-03-01",
      "2024-02-01-preview",
      "2023-12-01",
      "2023-11-01",
      "2023-08-01-preview",
      "2023-06-01-preview",
      "2023-04-01-preview",
    ],
    "pathArgs": {
      "resourceGroupName": "resourceGroupName",
      "location": "location",
    },
  },
  "fetchCrossRegionRestoreJobsList": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataProtection/locations/{location}/fetchCrossRegionRestoreJobs",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
    ],
    "bodyFields": [
      {
        "arg": "sourceRegion",
        "wire": "sourceRegion",
      },
      {
        "arg": "sourceBackupVaultId",
        "wire": "sourceBackupVaultId",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-08-31-preview",
      "2026-07-01",
      "2026-06-01",
      "2026-04-01-preview",
      "2026-03-01",
      "2025-09-01",
      "2025-07-01",
      "2025-02-01",
      "2025-01-01",
      "2024-04-01",
      "2024-03-01",
      "2024-02-01-preview",
      "2023-12-01",
      "2023-11-01",
      "2023-08-01-preview",
      "2023-06-01-preview",
      "2023-04-01-preview",
    ],
    "pathArgs": {
      "resourceGroupName": "resourceGroupName",
      "location": "location",
    },
  },
  "fetchSecondaryRecoveryPointsList": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataProtection/locations/{location}/fetchSecondaryRecoveryPoints",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
      {
        "arg": "$skipToken",
        "wire": "$skipToken",
      },
    ],
    "bodyFields": [
      {
        "arg": "sourceRegion",
        "wire": "sourceRegion",
      },
      {
        "arg": "sourceBackupInstanceId",
        "wire": "sourceBackupInstanceId",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-08-31-preview",
      "2026-07-01",
      "2026-06-01",
      "2026-04-01-preview",
      "2026-03-01",
      "2025-09-01",
      "2025-07-01",
      "2025-02-01",
      "2025-01-01",
      "2024-04-01",
      "2024-03-01",
      "2024-02-01-preview",
      "2023-12-01",
      "2023-11-01",
      "2023-08-01-preview",
      "2023-06-01-preview",
      "2023-04-01-preview",
    ],
    "pathArgs": {
      "resourceGroupName": "resourceGroupName",
      "location": "location",
    },
  },
  "validateCrossRegionRestore": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataProtection/locations/{location}/validateCrossRegionRestore",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "restoreRequestObject",
        "wire": "restoreRequestObject",
      },
      {
        "arg": "crossRegionRestoreDetails",
        "wire": "crossRegionRestoreDetails",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-08-31-preview",
      "2026-07-01",
      "2026-06-01",
      "2026-04-01-preview",
      "2026-03-01",
      "2025-09-01",
      "2025-07-01",
      "2025-02-01",
      "2025-01-01",
      "2024-04-01",
      "2024-03-01",
      "2024-02-01-preview",
      "2023-12-01",
      "2023-11-01",
      "2023-08-01-preview",
      "2023-06-01-preview",
      "2023-04-01-preview",
    ],
    "pathArgs": {
      "resourceGroupName": "resourceGroupName",
      "location": "location",
    },
  },
};

/** One descriptor per method: the provider and the type its path names. */
const RES: Record<string, ResourceDescriptor> = {
  "backupInstancesExtensionRoutingList": {
    "provider": "Microsoft.DataProtection",
    "resourceType": "backupInstances",
    "instancePath": "/providers/Microsoft.DataProtection/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-08-31-preview",
      "2026-07-01",
      "2026-06-01",
      "2026-04-01-preview",
      "2026-03-01",
      "2025-09-01",
      "2025-07-01",
      "2025-02-01",
      "2025-01-01",
      "2024-04-01",
      "2024-02-01-preview",
      "2023-08-01-preview",
      "2023-06-01-preview",
      "2023-04-01-preview",
      "2022-11-01-preview",
      "2022-10-01-preview",
      "2022-09-01-preview",
      "2022-03-31-preview",
    ],
    "fieldVersions": [],
  },
  "checkFeatureSupport": {
    "provider": "Microsoft.DataProtection",
    "resourceType": "locations/checkFeatureSupport",
    "instancePath": "/providers/Microsoft.DataProtection/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-08-31-preview",
      "2026-07-01",
      "2026-06-01",
      "2026-04-01-preview",
      "2026-03-01",
      "2025-09-01",
      "2025-07-01",
      "2025-02-01",
      "2025-01-01",
      "2024-04-01",
      "2024-03-01",
      "2024-02-01-preview",
      "2023-12-01",
      "2023-11-01",
      "2023-08-01-preview",
      "2023-06-01-preview",
      "2023-05-01",
      "2023-04-01-preview",
      "2023-01-01",
      "2022-12-01",
      "2022-11-01-preview",
      "2022-10-01-preview",
      "2022-09-01-preview",
      "2022-05-01",
      "2022-04-01",
      "2022-03-31-preview",
      "2022-03-01",
      "2022-02-01-preview",
      "2022-01-01",
      "2021-12-01-preview",
      "2021-10-01-preview",
      "2021-07-01",
      "2021-06-01-preview",
      "2021-02-01-preview",
      "2021-01-01",
    ],
    "fieldVersions": [],
  },
  "checkNameAvailability": {
    "provider": "Microsoft.DataProtection",
    "resourceType": "locations/checkNameAvailability",
    "instancePath": "/providers/Microsoft.DataProtection/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-08-31-preview",
      "2026-07-01",
      "2026-06-01",
      "2026-04-01-preview",
      "2026-03-01",
      "2025-09-01",
      "2025-07-01",
      "2025-02-01",
      "2025-01-01",
      "2024-04-01",
      "2024-03-01",
      "2024-02-01-preview",
      "2023-12-01",
      "2023-11-01",
      "2023-08-01-preview",
      "2023-06-01-preview",
      "2023-05-01",
      "2023-04-01-preview",
      "2023-01-01",
      "2022-12-01",
      "2022-11-01-preview",
      "2022-10-01-preview",
      "2022-09-01-preview",
      "2022-05-01",
      "2022-04-01",
      "2022-03-31-preview",
      "2022-03-01",
      "2022-02-01-preview",
      "2022-01-01",
      "2021-12-01-preview",
      "2021-10-01-preview",
      "2021-07-01",
      "2021-06-01-preview",
      "2021-02-01-preview",
      "2021-01-01",
    ],
    "fieldVersions": [],
  },
  "triggerCrossRegionRestore": {
    "provider": "Microsoft.DataProtection",
    "resourceType": "locations/crossRegionRestore",
    "instancePath": "/providers/Microsoft.DataProtection/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-08-31-preview",
      "2026-07-01",
      "2026-06-01",
      "2026-04-01-preview",
      "2026-03-01",
      "2025-09-01",
      "2025-07-01",
      "2025-02-01",
      "2025-01-01",
      "2024-04-01",
      "2024-03-01",
      "2024-02-01-preview",
      "2023-12-01",
      "2023-11-01",
      "2023-08-01-preview",
      "2023-06-01-preview",
      "2023-04-01-preview",
    ],
    "fieldVersions": [],
  },
  "fetchCrossRegionRestoreJobGet": {
    "provider": "Microsoft.DataProtection",
    "resourceType": "locations/fetchCrossRegionRestoreJob",
    "instancePath": "/providers/Microsoft.DataProtection/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-08-31-preview",
      "2026-07-01",
      "2026-06-01",
      "2026-04-01-preview",
      "2026-03-01",
      "2025-09-01",
      "2025-07-01",
      "2025-02-01",
      "2025-01-01",
      "2024-04-01",
      "2024-03-01",
      "2024-02-01-preview",
      "2023-12-01",
      "2023-11-01",
      "2023-08-01-preview",
      "2023-06-01-preview",
      "2023-04-01-preview",
    ],
    "fieldVersions": [],
  },
  "fetchCrossRegionRestoreJobsList": {
    "provider": "Microsoft.DataProtection",
    "resourceType": "locations/fetchCrossRegionRestoreJobs",
    "instancePath": "/providers/Microsoft.DataProtection/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-08-31-preview",
      "2026-07-01",
      "2026-06-01",
      "2026-04-01-preview",
      "2026-03-01",
      "2025-09-01",
      "2025-07-01",
      "2025-02-01",
      "2025-01-01",
      "2024-04-01",
      "2024-03-01",
      "2024-02-01-preview",
      "2023-12-01",
      "2023-11-01",
      "2023-08-01-preview",
      "2023-06-01-preview",
      "2023-04-01-preview",
    ],
    "fieldVersions": [],
  },
  "fetchSecondaryRecoveryPointsList": {
    "provider": "Microsoft.DataProtection",
    "resourceType": "locations/fetchSecondaryRecoveryPoints",
    "instancePath": "/providers/Microsoft.DataProtection/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-08-31-preview",
      "2026-07-01",
      "2026-06-01",
      "2026-04-01-preview",
      "2026-03-01",
      "2025-09-01",
      "2025-07-01",
      "2025-02-01",
      "2025-01-01",
      "2024-04-01",
      "2024-03-01",
      "2024-02-01-preview",
      "2023-12-01",
      "2023-11-01",
      "2023-08-01-preview",
      "2023-06-01-preview",
      "2023-04-01-preview",
    ],
    "fieldVersions": [],
  },
  "validateCrossRegionRestore": {
    "provider": "Microsoft.DataProtection",
    "resourceType": "locations/validateCrossRegionRestore",
    "instancePath": "/providers/Microsoft.DataProtection/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-08-31-preview",
      "2026-07-01",
      "2026-06-01",
      "2026-04-01-preview",
      "2026-03-01",
      "2025-09-01",
      "2025-07-01",
      "2025-02-01",
      "2025-01-01",
      "2024-04-01",
      "2024-03-01",
      "2024-02-01-preview",
      "2023-12-01",
      "2023-11-01",
      "2023-08-01-preview",
      "2023-06-01-preview",
      "2023-04-01-preview",
    ],
    "fieldVersions": [],
  },
};

const RestoreTargetInfoBaseInput = z.looseObject({
  "objectType": z.string().describe(
    "Type of Datasource object, used to initialize the right inherited type",
  ),
  "recoveryOption": z.string().describe(
    "Recovery Option Known values: FailIfExists.",
  ),
  "restoreLocation": z.string().describe("Target Restore region").nullish(),
});

const IdentityDetailsInput = z.object({
  "useSystemAssignedIdentity": z.boolean().describe(
    "Specifies if the BI is protected by System Identity.",
  ).nullish(),
  "userAssignedIdentityArmUrl": z.string().describe(
    "ARM URL for User Assigned Identity.",
  ).nullish(),
});

const AzureBackupRestoreRequestInput = z.looseObject({
  "objectType": z.string(),
  "restoreTargetInfo": RestoreTargetInfoBaseInput.describe(
    "Gets or sets the restore target information.",
  ),
  "sourceDataStoreType": z.string().describe(
    "Gets or sets the type of the source data store. Known values: ArchiveStore, SnapshotStore, OperationalStore, VaultStore.",
  ),
  "sourceResourceId": z.string().describe(
    "Fully qualified Azure Resource Manager ID of the datasource which is being recovered.",
  ).nullish(),
  "resourceGuardOperationRequests": z.array(z.string()).describe(
    "ResourceGuardOperationRequests on which LAC check will be performed",
  ).nullish(),
  "identityDetails": IdentityDetailsInput.describe(
    "Contains information of the Identity Details for the BI.\nIf it is null, default will be considered as System Assigned.",
  ).nullish(),
});

const CrossRegionRestoreDetailsInput = z.object({
  "sourceRegion": z.string(),
  "sourceBackupInstanceId": z.string(),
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

/** Swamp extension model for Microsoft.DataProtection operations. Registered at `@swamp/azure/dataprotection/provider`. */
export const model = {
  type: "@swamp/azure/dataprotection/provider",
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
    "backupInstancesExtensionRoutingList": {
      description:
        "Gets a list of backup instances associated with a tracked resource",
      arguments: z.object({
        "resourceId": z.string().describe("Path parameter resourceId."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["backupInstancesExtensionRoutingList"],
          OPS["backupInstancesExtensionRoutingList"],
          "backupInstancesExtensionRoutingList",
          args,
          false,
        ),
    },
    "checkFeatureSupport": {
      description: "Validates if a feature is supported",
      arguments: z.object({
        "location": z.string().describe("Path parameter location."),
        "objectType": z.union([
          z.string(),
          z.literal("FeatureValidationRequest"),
        ]).describe("Type of the specific object - used for deserializing")
          .nullish(),
        "featureType": z.string().describe(
          "backup support feature type. Known values: Invalid, DataSourceType.",
        ).nullish(),
        "featureName": z.string().describe("backup support feature name.")
          .nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["checkFeatureSupport"],
          OPS["checkFeatureSupport"],
          "checkFeatureSupport",
          args,
          false,
        ),
    },
    "checkNameAvailability": {
      description: "API to check for resource name availability",
      arguments: z.object({
        "resourceGroupName": z.string().describe(
          "Path parameter resourceGroupName.",
        ),
        "location": z.string().describe("Path parameter location."),
        "name": z.string().describe(
          "Resource name for which availability needs to be checked",
        ).nullish(),
        "type": z.string().describe(
          "Describes the Resource type: Microsoft.DataProtection/BackupVaults",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["checkNameAvailability"],
          OPS["checkNameAvailability"],
          "checkNameAvailability",
          args,
          false,
        ),
    },
    "triggerCrossRegionRestore": {
      description: "Triggers Cross Region Restore for BackupInstance.",
      arguments: z.object({
        "resourceGroupName": z.string().describe(
          "Path parameter resourceGroupName.",
        ),
        "location": z.string().describe("Path parameter location."),
        "restoreRequestObject": AzureBackupRestoreRequestInput.describe(
          "Gets or sets the restore request object.",
        ).nullish(),
        "crossRegionRestoreDetails": CrossRegionRestoreDetailsInput.describe(
          "Cross region restore details.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["triggerCrossRegionRestore"],
          OPS["triggerCrossRegionRestore"],
          "triggerCrossRegionRestore",
          args,
          false,
        ),
    },
    "fetchCrossRegionRestoreJobGet": {
      description: "Fetches the Cross Region Restore Job",
      arguments: z.object({
        "resourceGroupName": z.string().describe(
          "Path parameter resourceGroupName.",
        ),
        "location": z.string().describe("Path parameter location."),
        "sourceRegion": z.string().nullish(),
        "sourceBackupVaultId": z.string().nullish(),
        "jobId": z.string().nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["fetchCrossRegionRestoreJobGet"],
          OPS["fetchCrossRegionRestoreJobGet"],
          "fetchCrossRegionRestoreJobGet",
          args,
          false,
        ),
    },
    "fetchCrossRegionRestoreJobsList": {
      description:
        "Fetches list of Cross Region Restore job belonging to the vault",
      arguments: z.object({
        "resourceGroupName": z.string().describe(
          "Path parameter resourceGroupName.",
        ),
        "location": z.string().describe("Path parameter location."),
        "$filter": z.string().describe("OData filter options.").optional(),
        "sourceRegion": z.string().nullish(),
        "sourceBackupVaultId": z.string().nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["fetchCrossRegionRestoreJobsList"],
          OPS["fetchCrossRegionRestoreJobsList"],
          "fetchCrossRegionRestoreJobsList",
          args,
          false,
        ),
    },
    "fetchSecondaryRecoveryPointsList": {
      description:
        "Returns a list of Secondary Recovery Points for a DataSource in a vault, that can be used for Cross Region Restore.",
      arguments: z.object({
        "resourceGroupName": z.string().describe(
          "Path parameter resourceGroupName.",
        ),
        "location": z.string().describe("Path parameter location."),
        "$filter": z.string().describe("OData filter options.").optional(),
        "$skipToken": z.string().describe("skipToken Filter.").optional(),
        "sourceRegion": z.string().describe(
          "Source region in which BackupInstance is located",
        ).nullish(),
        "sourceBackupInstanceId": z.string().describe(
          "ARM Path of BackupInstance",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["fetchSecondaryRecoveryPointsList"],
          OPS["fetchSecondaryRecoveryPointsList"],
          "fetchSecondaryRecoveryPointsList",
          args,
          false,
        ),
    },
    "validateCrossRegionRestore": {
      description:
        "Validates whether Cross Region Restore can be triggered for DataSource.",
      arguments: z.object({
        "resourceGroupName": z.string().describe(
          "Path parameter resourceGroupName.",
        ),
        "location": z.string().describe("Path parameter location."),
        "restoreRequestObject": AzureBackupRestoreRequestInput.describe(
          "Gets or sets the restore request object.",
        ).nullish(),
        "crossRegionRestoreDetails": CrossRegionRestoreDetailsInput.describe(
          "Cross region restore details.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["validateCrossRegionRestore"],
          OPS["validateCrossRegionRestore"],
          "validateCrossRegionRestore",
          args,
          false,
        ),
    },
  },
};
