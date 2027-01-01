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

// Auto-generated extension model for @swamp/azure/azurestackhci/cluster-update-summary
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.AzureStackHCI/clusters/updateSummaries.
 *
 * Get the update summaries for the cluster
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
  readState,
  type ResourceDescriptor,
  runAction,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureStackHCI/clusters/{clusterName}/updateSummaries/default",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2027-01-15-preview",
      "2027-01-01",
      "2026-11-01-preview",
      "2026-10-15-preview",
      "2026-10-01",
      "2026-05-01-preview",
      "2026-04-30",
      "2026-04-01-preview",
      "2026-03-01-preview",
      "2026-02-15-preview",
      "2026-02-01",
      "2025-12-01-preview",
      "2025-11-01-preview",
      "2025-10-01",
      "2025-09-15-preview",
      "2025-02-01-preview",
      "2024-12-01-preview",
      "2024-09-01-preview",
      "2024-04-01",
      "2024-02-15-preview",
      "2024-01-01",
      "2023-11-01-preview",
      "2023-08-01-preview",
      "2023-08-01",
      "2023-06-01",
      "2023-03-01",
      "2023-02-01",
      "2022-12-15-preview",
      "2022-12-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureStackHCI/clusters/{clusterName}/updateSummaries/default",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2027-01-15-preview",
      "2027-01-01",
      "2026-11-01-preview",
      "2026-10-15-preview",
      "2026-10-01",
      "2026-05-01-preview",
      "2026-04-30",
      "2026-04-01-preview",
      "2026-03-01-preview",
      "2026-02-15-preview",
      "2026-02-01",
      "2025-12-01-preview",
      "2025-11-01-preview",
      "2025-10-01",
      "2025-09-15-preview",
      "2025-02-01-preview",
      "2024-12-01-preview",
      "2024-09-01-preview",
      "2024-04-01",
      "2024-02-15-preview",
      "2024-01-01",
      "2023-11-01-preview",
      "2023-08-01-preview",
      "2023-08-01",
      "2023-06-01",
      "2023-03-01",
      "2023-02-01",
      "2022-12-15-preview",
      "2022-12-01",
      "2022-10-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureStackHCI/clusters/{clusterName}/updateSummaries/default",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2027-01-15-preview",
      "2027-01-01",
      "2026-11-01-preview",
      "2026-10-15-preview",
      "2026-10-01",
      "2026-05-01-preview",
      "2026-04-30",
      "2026-04-01-preview",
      "2026-03-01-preview",
      "2026-02-15-preview",
      "2026-02-01",
      "2025-12-01-preview",
      "2025-11-01-preview",
      "2025-10-01",
      "2025-09-15-preview",
      "2025-02-01-preview",
      "2024-12-01-preview",
      "2024-09-01-preview",
      "2024-04-01",
      "2024-02-15-preview",
      "2024-01-01",
      "2023-11-01-preview",
      "2023-08-01-preview",
      "2023-08-01",
      "2023-06-01",
      "2023-03-01",
      "2023-02-01",
      "2022-12-15-preview",
      "2022-12-01",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureStackHCI/clusters/{clusterName}/updateSummaries",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2027-01-15-preview",
      "2027-01-01",
      "2026-11-01-preview",
      "2026-10-15-preview",
      "2026-10-01",
      "2026-05-01-preview",
      "2026-04-30",
      "2026-04-01-preview",
      "2026-03-01-preview",
      "2026-02-15-preview",
      "2026-02-01",
      "2025-12-01-preview",
      "2025-11-01-preview",
      "2025-10-01",
      "2025-09-15-preview",
      "2025-02-01-preview",
      "2024-12-01-preview",
      "2024-09-01-preview",
      "2024-04-01",
      "2024-02-15-preview",
      "2024-01-01",
      "2023-11-01-preview",
      "2023-08-01-preview",
      "2023-08-01",
      "2023-06-01",
      "2023-03-01",
      "2023-02-01",
      "2022-12-15-preview",
      "2022-12-01",
      "2022-10-01",
    ],
  },
  "checkUpdates": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureStackHCI/clusters/{clusterName}/updateSummaries/default/checkUpdates",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "updateName",
        "wire": "updateName",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2027-01-15-preview",
      "2027-01-01",
      "2026-11-01-preview",
      "2026-10-15-preview",
      "2026-10-01",
      "2026-05-01-preview",
      "2026-04-30",
      "2026-04-01-preview",
      "2026-03-01-preview",
      "2026-02-15-preview",
    ],
  },
  "checkHealth": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureStackHCI/clusters/{clusterName}/updateSummaries/default/checkHealth",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2027-01-15-preview",
      "2027-01-01",
      "2026-11-01-preview",
      "2026-10-15-preview",
      "2026-10-01",
      "2026-05-01-preview",
      "2026-04-30",
      "2026-04-01-preview",
      "2026-03-01-preview",
      "2026-02-15-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.AzureStackHCI",
    "resourceType": "clusters/updateSummaries",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureStackHCI/clusters/{clusterName}/updateSummaries/default",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "clusterName": "clusterName",
    },
    "knownApiVersions": [
      "2027-01-15-preview",
      "2027-01-01",
      "2026-11-01-preview",
      "2026-10-15-preview",
      "2026-10-01",
      "2026-05-01-preview",
      "2026-04-30",
      "2026-04-01-preview",
      "2026-03-01-preview",
      "2026-02-15-preview",
      "2026-02-01",
      "2025-12-01-preview",
      "2025-11-01-preview",
      "2025-10-01",
      "2025-09-15-preview",
      "2025-02-01-preview",
      "2024-12-01-preview",
      "2024-09-01-preview",
      "2024-04-01",
      "2024-02-15-preview",
      "2024-01-01",
      "2023-11-01-preview",
      "2023-08-01-preview",
      "2023-08-01",
      "2023-06-01",
      "2023-03-01",
      "2023-02-01",
      "2022-12-15-preview",
      "2022-12-01",
      "2022-10-01",
    ],
    "fieldVersions": [
      [
        "name",
        "2026-02-01",
        null,
      ],
      [
        "properties",
        "2022-12-01",
        null,
      ],
      [
        "properties.oemFamily",
        "2022-12-01",
        null,
      ],
      [
        "properties.currentOemVersion",
        "2024-04-01",
        null,
      ],
      [
        "properties.hardwareModel",
        "2022-12-01",
        null,
      ],
      [
        "properties.packageVersions",
        "2022-12-01",
        null,
      ],
      [
        "properties.packageVersions[].packageType",
        "2022-12-01",
        null,
      ],
      [
        "properties.packageVersions[].version",
        "2022-12-01",
        null,
      ],
      [
        "properties.packageVersions[].lastUpdated",
        "2022-12-01",
        null,
      ],
      [
        "properties.currentVersion",
        "2022-12-01",
        null,
      ],
      [
        "properties.currentSbeVersion",
        "2024-04-01",
        null,
      ],
      [
        "properties.lastUpdated",
        "2022-12-01",
        null,
      ],
      [
        "properties.lastChecked",
        "2022-12-01",
        null,
      ],
      [
        "properties.healthState",
        "2022-12-01",
        null,
      ],
      [
        "properties.healthCheckResult",
        "2022-12-01",
        null,
      ],
      [
        "properties.healthCheckResult[].name",
        "2022-12-01",
        null,
      ],
      [
        "properties.healthCheckResult[].displayName",
        "2024-01-01",
        null,
      ],
      [
        "properties.healthCheckResult[].tags",
        "2022-12-01",
        null,
      ],
      [
        "properties.healthCheckResult[].tags.key",
        "2022-12-01",
        null,
      ],
      [
        "properties.healthCheckResult[].tags.value",
        "2022-12-01",
        null,
      ],
      [
        "properties.healthCheckResult[].healthCheckTags",
        "2024-04-01",
        null,
      ],
      [
        "properties.healthCheckResult[].title",
        "2022-12-01",
        null,
      ],
      [
        "properties.healthCheckResult[].status",
        "2022-12-01",
        null,
      ],
      [
        "properties.healthCheckResult[].severity",
        "2022-12-01",
        null,
      ],
      [
        "properties.healthCheckResult[].description",
        "2022-12-01",
        null,
      ],
      [
        "properties.healthCheckResult[].remediation",
        "2022-12-01",
        null,
      ],
      [
        "properties.healthCheckResult[].targetResourceID",
        "2022-12-01",
        null,
      ],
      [
        "properties.healthCheckResult[].targetResourceName",
        "2022-12-01",
        null,
      ],
      [
        "properties.healthCheckResult[].targetResourceType",
        "2024-04-01",
        null,
      ],
      [
        "properties.healthCheckResult[].timestamp",
        "2022-12-01",
        null,
      ],
      [
        "properties.healthCheckResult[].additionalData",
        "2022-12-01",
        null,
      ],
      [
        "properties.healthCheckResult[].healthCheckSource",
        "2022-12-01",
        null,
      ],
      [
        "properties.healthCheckDate",
        "2022-12-01",
        null,
      ],
      [
        "properties.state",
        "2022-12-01",
        null,
      ],
      [
        "location",
        "2022-12-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const PackageVersionInfoInput = z.object({
  "packageType": z.string().describe("Package type").nullish(),
  "version": z.string().describe("Package version").nullish(),
  "lastUpdated": z.string().describe("Last time this component was updated.")
    .nullish(),
});

const PrecheckResultTagsInput = z.object({
  "key": z.string().describe(
    "Key that allow grouping/filtering individual tests.",
  ).nullish(),
  "value": z.string().describe(
    "Value of the key that allow grouping/filtering individual tests.",
  ).nullish(),
});

const PrecheckResultInput = z.object({
  "name": z.string().describe(
    "Name of the individual test/rule/alert that was executed. Unique, not exposed to the customer.",
  ).nullish(),
  "displayName": z.string().describe(
    "The health check DisplayName localized of the individual test executed.",
  ).nullish(),
  "tags": PrecheckResultTagsInput.describe(
    "Key-value pairs that allow grouping/filtering individual tests.",
  ).nullish(),
  "healthCheckTags": z.unknown().describe(
    "Key-value pairs that allow grouping/filtering individual tests.",
  ).nullish(),
  "title": z.string().describe(
    "User-facing name; one or more sentences indicating the direct issue.",
  ).nullish(),
  "status": z.string().describe(
    "Represents the current status of the check being performed. Indicates whether the check has completed successfully, failed, or is still in progress. Known values: NotYetRegistered, ConnectedRecently, NotConnectedRecently, Disconnected, Error, NotSpecified, ValidationInProgress, ValidationSuccess, ValidationFailed, DeploymentInProgress, DeploymentFailed, DeploymentSuccess.",
  ).nullish(),
  "severity": z.string().describe(
    "Indicates the importance or impact level of the result. Determines whether the result is informational, a warning, or a critical issue that may block updates. Known values: Critical, Warning, Informational, Hidden.",
  ).nullish(),
  "description": z.string().describe(
    "Detailed overview of the issue and what impact the issue has on the stamp.",
  ).nullish(),
  "remediation": z.string().describe(
    "Set of steps that can be taken to resolve the issue found.",
  ).nullish(),
  "targetResourceID": z.string().describe(
    "The unique identifier for the affected resource (such as a node or drive).",
  ).nullish(),
  "targetResourceName": z.string().describe(
    "The name of the affected resource.",
  ).nullish(),
  "targetResourceType": z.string().describe(
    "The type of resource being referred to (well-known set of nouns in infrastructure, aligning with Monitoring).",
  ).nullish(),
  "timestamp": z.string().describe(
    "The time in which the HealthCheck was called.",
  ).nullish(),
  "additionalData": z.string().describe(
    "Property bag of key value pairs for additional information.",
  ).nullish(),
  "healthCheckSource": z.string().describe(
    "The name of the services called for the HealthCheck (I.E. Test-AzureStack, Test-Cluster).",
  ).nullish(),
});

const UpdateSummariesPropertiesInput = z.object({
  "oemFamily": z.string().describe("OEM family name.").nullish(),
  "currentOemVersion": z.string().describe("Current OEM Version.").nullish(),
  "hardwareModel": z.string().describe("Name of the hardware model.").nullish(),
  "packageVersions": z.array(PackageVersionInfoInput).describe(
    "Current version of each updatable component.",
  ).nullish(),
  "currentVersion": z.string().describe(
    "Current Solution Bundle version of the stamp.",
  ).nullish(),
  "currentSbeVersion": z.string().describe("Current Sbe version of the stamp.")
    .nullish(),
  "lastUpdated": z.string().describe(
    "Last time an update installation completed successfully.",
  ).nullish(),
  "lastChecked": z.string().describe(
    "Last time the update service successfully checked for updates",
  ).nullish(),
  "healthState": z.string().describe(
    "Overall health state for update-specific health checks. Known values: Unknown, Success, Failure, Warning, Error, InProgress.",
  ).nullish(),
  "healthCheckResult": z.array(PrecheckResultInput).describe(
    "An array of pre-check result objects.",
  ).nullish(),
  "healthCheckDate": z.string().describe(
    "Last time the package-specific checks were run.",
  ).nullish(),
  "state": z.string().describe(
    "Overall update state of the stamp. Indicates the current status of update deployment across the stamp, including preparation, application, and any issues encountered. Known values: Unknown, AppliedSuccessfully, UpdateAvailable, UpdateInProgress, UpdateFailed, NeedsAttention, PreparationInProgress, PreparationFailed.",
  ).nullish(),
});

const PackageVersionInfoCreate: z.ZodType = z.object({
  "packageType": z.string().nullish(),
  "version": z.string().nullish(),
  "lastUpdated": z.string().nullish(),
});

const PrecheckResultTagsCreate: z.ZodType = z.object({
  "key": z.string().nullish(),
  "value": z.string().nullish(),
});

const PrecheckResultCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "displayName": z.string().nullish(),
  "tags": PrecheckResultTagsCreate.nullish(),
  "healthCheckTags": z.unknown().nullish(),
  "title": z.string().nullish(),
  "status": z.string().nullish(),
  "severity": z.string().nullish(),
  "description": z.string().nullish(),
  "remediation": z.string().nullish(),
  "targetResourceID": z.string().nullish(),
  "targetResourceName": z.string().nullish(),
  "targetResourceType": z.string().nullish(),
  "timestamp": z.string().nullish(),
  "additionalData": z.string().nullish(),
  "healthCheckSource": z.string().nullish(),
});

const UpdateSummariesPropertiesCreate: z.ZodType = z.object({
  "oemFamily": z.string().nullish(),
  "currentOemVersion": z.string().nullish(),
  "hardwareModel": z.string().nullish(),
  "packageVersions": z.array(PackageVersionInfoCreate).nullish(),
  "currentVersion": z.string().nullish(),
  "currentSbeVersion": z.string().nullish(),
  "lastUpdated": z.string().nullish(),
  "lastChecked": z.string().nullish(),
  "healthState": z.string().nullish(),
  "healthCheckResult": z.array(PrecheckResultCreate).nullish(),
  "healthCheckDate": z.string().nullish(),
  "state": z.string().nullish(),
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

const PackageVersionInfo = z.looseObject({
  "packageType": z.string().describe("Package type").nullish(),
  "version": z.string().describe("Package version").nullish(),
  "lastUpdated": z.string().describe("Last time this component was updated.")
    .nullish(),
});

const PrecheckResultTags = z.looseObject({
  "key": z.string().describe(
    "Key that allow grouping/filtering individual tests.",
  ).nullish(),
  "value": z.string().describe(
    "Value of the key that allow grouping/filtering individual tests.",
  ).nullish(),
});

const PrecheckResult = z.looseObject({
  "name": z.string().describe(
    "Name of the individual test/rule/alert that was executed. Unique, not exposed to the customer.",
  ).nullish(),
  "displayName": z.string().describe(
    "The health check DisplayName localized of the individual test executed.",
  ).nullish(),
  "tags": PrecheckResultTags.describe(
    "Key-value pairs that allow grouping/filtering individual tests.",
  ).nullish(),
  "healthCheckTags": z.unknown().describe(
    "Key-value pairs that allow grouping/filtering individual tests.",
  ).nullish(),
  "title": z.string().describe(
    "User-facing name; one or more sentences indicating the direct issue.",
  ).nullish(),
  "status": z.string().describe(
    "Represents the current status of the check being performed. Indicates whether the check has completed successfully, failed, or is still in progress.",
  ).nullish(),
  "severity": z.string().describe(
    "Indicates the importance or impact level of the result. Determines whether the result is informational, a warning, or a critical issue that may block updates.",
  ).nullish(),
  "description": z.string().describe(
    "Detailed overview of the issue and what impact the issue has on the stamp.",
  ).nullish(),
  "remediation": z.string().describe(
    "Set of steps that can be taken to resolve the issue found.",
  ).nullish(),
  "targetResourceID": z.string().describe(
    "The unique identifier for the affected resource (such as a node or drive).",
  ).nullish(),
  "targetResourceName": z.string().describe(
    "The name of the affected resource.",
  ).nullish(),
  "targetResourceType": z.string().describe(
    "The type of resource being referred to (well-known set of nouns in infrastructure, aligning with Monitoring).",
  ).nullish(),
  "timestamp": z.string().describe(
    "The time in which the HealthCheck was called.",
  ).nullish(),
  "additionalData": z.string().describe(
    "Property bag of key value pairs for additional information.",
  ).nullish(),
  "healthCheckSource": z.string().describe(
    "The name of the services called for the HealthCheck (I.E. Test-AzureStack, Test-Cluster).",
  ).nullish(),
});

const UpdateSummariesProperties = z.looseObject({
  "provisioningState": z.string().describe(
    "Provisioning state of the UpdateSummaries proxy resource. Indicates the current lifecycle status of the update summary operation, such as whether it has been accepted, is in progress, or has completed.",
  ).nullish(),
  "oemFamily": z.string().describe("OEM family name.").nullish(),
  "currentOemVersion": z.string().describe("Current OEM Version.").nullish(),
  "hardwareModel": z.string().describe("Name of the hardware model.").nullish(),
  "packageVersions": z.array(PackageVersionInfo).describe(
    "Current version of each updatable component.",
  ).nullish(),
  "currentVersion": z.string().describe(
    "Current Solution Bundle version of the stamp.",
  ).nullish(),
  "currentSbeVersion": z.string().describe("Current Sbe version of the stamp.")
    .nullish(),
  "lastUpdated": z.string().describe(
    "Last time an update installation completed successfully.",
  ).nullish(),
  "lastChecked": z.string().describe(
    "Last time the update service successfully checked for updates",
  ).nullish(),
  "healthState": z.string().describe(
    "Overall health state for update-specific health checks.",
  ).nullish(),
  "healthCheckResult": z.array(PrecheckResult).describe(
    "An array of pre-check result objects.",
  ).nullish(),
  "healthCheckDate": z.string().describe(
    "Last time the package-specific checks were run.",
  ).nullish(),
  "state": z.string().describe(
    "Overall update state of the stamp. Indicates the current status of update deployment across the stamp, including preparation, application, and any issues encountered.",
  ).nullish(),
});

const UpdateSummaries = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": UpdateSummariesProperties.describe(
    "Update summaries properties",
  ).nullish(),
  "location": z.string().describe("The geo-location where the resource lives")
    .nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": UpdateSummariesPropertiesCreate.nullish(),
  "location": z.string().nullish(),
});

const REQUIRED: string[] = [];

/** The PUT body: the Create-visible fields of the global arguments. */
const CREATE_BODY: BodySpec = { schema: CreateBodySchema };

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
  "clusterName": z.string().describe("Path parameter clusterName.").optional(),
  "properties": UpdateSummariesPropertiesInput.describe(
    "Update summaries properties",
  ).nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.AzureStackHCI/clusters/updateSummaries. Registered at `@swamp/azure/azurestackhci/cluster-update-summary`. */
export const model = {
  type: "@swamp/azure/azurestackhci/cluster-update-summary",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description: "No schema changes",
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
        "Microsoft.AzureStackHCI/clusters/updateSummaries as last read from Azure",
      schema: UpdateSummaries,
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
        "A cluster-update-summary found by list, named from its ARM ID",
      schema: UpdateSummaries,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the cluster-update-summary, or converge it to the definition (PUT is idempotent).",
      arguments: z.object({}),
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
      description: "Get all Update summaries under the HCI cluster",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the cluster-update-summary is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Delete Update Summaries",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List cluster-update-summary resources; each is stored as an item named from its ARM ID. Operations: list.",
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
    "checkUpdates": {
      description: "Check for updates",
      arguments: z.object({
        "updateName": z.string().describe("Name of update").nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["checkUpdates"],
          "checkUpdates",
          args,
          true,
        ),
    },
    "checkHealth": {
      description: "Check health of UpdateSummaries",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["checkHealth"],
          "checkHealth",
          args,
          true,
        ),
    },
  },
};
