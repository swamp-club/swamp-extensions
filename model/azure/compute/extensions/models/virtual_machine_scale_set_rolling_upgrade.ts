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

// Auto-generated extension model for @swamp/azure/compute/virtual-machine-scale-set-rolling-upgrade
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Compute/virtualMachineScaleSets/rollingUpgrades.
 *
 * The status of the latest virtual machine scale set rolling upgrade.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/virtualMachineScaleSets/{vmScaleSetName}/rollingUpgrades/latest",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-04-01",
      "2026-03-01",
      "2025-11-01",
      "2025-04-01",
      "2024-11-01",
      "2024-07-01",
      "2024-03-01",
      "2023-09-01",
      "2023-07-01",
      "2023-03-01",
      "2022-11-01",
      "2022-08-01",
      "2022-03-01",
      "2021-11-01",
      "2021-07-01",
      "2021-04-01",
      "2021-03-01",
      "2020-12-01",
      "2020-06-01",
      "2019-12-01",
      "2019-07-01",
      "2019-03-01",
      "2018-10-01",
      "2018-06-01",
      "2018-04-01",
      "2017-12-01",
      "2017-03-30",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Compute",
    "resourceType": "virtualMachineScaleSets/rollingUpgrades",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/virtualMachineScaleSets/{vmScaleSetName}/rollingUpgrades/latest",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "vmScaleSetName": "vmScaleSetName",
    },
    "knownApiVersions": [
      "2026-04-01",
      "2026-03-01",
      "2025-11-01",
      "2025-04-01",
      "2024-11-01",
      "2024-07-01",
      "2024-03-01",
      "2023-09-01",
      "2023-07-01",
      "2023-03-01",
      "2022-11-01",
      "2022-08-01",
      "2022-03-01",
      "2021-11-01",
      "2021-07-01",
      "2021-04-01",
      "2021-03-01",
      "2020-12-01",
      "2020-06-01",
      "2019-12-01",
      "2019-07-01",
      "2019-03-01",
      "2018-10-01",
      "2018-06-01",
      "2018-04-01",
      "2017-12-01",
      "2017-03-30",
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

const RollingUpgradePolicy = z.looseObject({
  "maxBatchInstancePercent": z.number().int().describe(
    "The maximum percent of total virtual machine instances that will be upgraded simultaneously by the rolling upgrade in one batch. As this is a maximum, unhealthy instances in previous or future batches can cause the percentage of instances in a batch to decrease to ensure higher reliability. The default value for this parameter is 20%.",
  ).nullish(),
  "maxUnhealthyInstancePercent": z.number().int().describe(
    "The maximum percentage of the total virtual machine instances in the scale set that can be simultaneously unhealthy, either as a result of being upgraded, or by being found in an unhealthy state by the virtual machine health checks before the rolling upgrade aborts. This constraint will be checked prior to starting any batch. The default value for this parameter is 20%.",
  ).nullish(),
  "maxUnhealthyUpgradedInstancePercent": z.number().int().describe(
    "The maximum percentage of upgraded virtual machine instances that can be found to be in an unhealthy state. This check will happen after each batch is upgraded. If this percentage is ever exceeded, the rolling update aborts. The default value for this parameter is 20%.",
  ).nullish(),
  "pauseTimeBetweenBatches": z.string().describe(
    "The wait time between completing the update for all virtual machines in one batch and starting the next batch. The time duration should be specified in ISO 8601 format. The default value is 0 seconds (PT0S).",
  ).nullish(),
  "enableCrossZoneUpgrade": z.boolean().describe(
    "Allow VMSS to ignore AZ boundaries when constructing upgrade batches. Take into consideration the Update Domain and maxBatchInstancePercent to determine the batch size.",
  ).nullish(),
  "prioritizeUnhealthyInstances": z.boolean().describe(
    "Upgrade all unhealthy instances in a scale set before any healthy instances.",
  ).nullish(),
  "rollbackFailedInstancesOnPolicyBreach": z.boolean().describe(
    "Rollback failed instances to previous model if the Rolling Upgrade policy is violated.",
  ).nullish(),
  "maxSurge": z.boolean().describe(
    "Create new virtual machines to upgrade the scale set, rather than updating the existing virtual machines. Existing virtual machines will be deleted once the new virtual machines are created for each batch.",
  ).nullish(),
});

const RollingUpgradeRunningStatus = z.looseObject({
  "code": z.string().describe(
    "Code indicating the current status of the upgrade.",
  ).nullish(),
  "startTime": z.string().describe("Start time of the upgrade.").nullish(),
  "lastAction": z.string().describe(
    "The last action performed on the rolling upgrade.",
  ).nullish(),
  "lastActionTime": z.string().describe("Last action time of the upgrade.")
    .nullish(),
});

const RollingUpgradeProgressInfo = z.looseObject({
  "successfulInstanceCount": z.number().int().describe(
    "The number of instances that have been successfully upgraded.",
  ).nullish(),
  "failedInstanceCount": z.number().int().describe(
    "The number of instances that have failed to be upgraded successfully.",
  ).nullish(),
  "inProgressInstanceCount": z.number().int().describe(
    "The number of instances that are currently being upgraded.",
  ).nullish(),
  "pendingInstanceCount": z.number().int().describe(
    "The number of instances that have not yet begun to be upgraded.",
  ).nullish(),
});

const ApiErrorBase = z.looseObject({
  "code": z.string().describe("The error code.").nullish(),
  "target": z.string().describe("The target of the particular error.")
    .nullish(),
  "message": z.string().describe("The error message.").nullish(),
});

const InnerError = z.looseObject({
  "exceptiontype": z.string().describe("The exception type.").nullish(),
  "errordetail": z.string().describe(
    "The internal error message or exception dump.",
  ).nullish(),
});

const ApiError = z.looseObject({
  "details": z.array(ApiErrorBase).describe("The Api error details").nullish(),
  "innererror": InnerError.describe("The Api inner error").nullish(),
  "code": z.string().describe("The error code.").nullish(),
  "target": z.string().describe("The target of the particular error.")
    .nullish(),
  "message": z.string().describe("The error message.").nullish(),
});

const RollingUpgradeStatusInfoProperties = z.looseObject({
  "policy": RollingUpgradePolicy.describe(
    "The rolling upgrade policies applied for this upgrade.",
  ).nullish(),
  "runningStatus": RollingUpgradeRunningStatus.describe(
    "Information about the current running state of the overall upgrade.",
  ).nullish(),
  "progress": RollingUpgradeProgressInfo.describe(
    "Information about the number of virtual machine instances in each upgrade state.",
  ).nullish(),
  "error": ApiError.describe(
    "Error details for this upgrade, if there are any.",
  ).nullish(),
});

const RollingUpgradeStatusInfo = z.looseObject({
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
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe("The geo-location where the resource lives")
    .nullish(),
  "properties": RollingUpgradeStatusInfoProperties.describe(
    "The status of the latest virtual machine scale set rolling upgrade.",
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
  "vmScaleSetName": z.string().describe("Path parameter vmScaleSetName.")
    .optional(),
});

/** Swamp extension model for Microsoft.Compute/virtualMachineScaleSets/rollingUpgrades. Registered at `@swamp/azure/compute/virtual-machine-scale-set-rolling-upgrade`. */
export const model = {
  type: "@swamp/azure/compute/virtual-machine-scale-set-rolling-upgrade",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description: "Added: subscriptionId, resourceGroupName, vmScaleSetName",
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
        "Microsoft.Compute/virtualMachineScaleSets/rollingUpgrades as last read from Azure",
      schema: RollingUpgradeStatusInfo,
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
      description:
        "Gets the status of the latest virtual machine scale set rolling upgrade.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the virtual-machine-scale-set-rolling-upgrade is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
  },
};
