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

// Auto-generated extension model for @swamp/azure/standbypool/standby-virtual-machine-pool-runtime-view
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.StandbyPool/standbyVirtualMachinePools/runtimeViews.
 *
 * Contains information about a standby virtual machine pool as last known by the StandbyPool resource provider.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.StandbyPool/standbyVirtualMachinePools/{standbyVirtualMachinePoolName}/runtimeViews/{runtimeView}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-04-01",
      "2025-10-01",
      "2025-03-01",
      "2024-03-01-preview",
      "2024-03-01",
    ],
  },
  "list:listByStandbyPool": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.StandbyPool/standbyVirtualMachinePools/{standbyVirtualMachinePoolName}/runtimeViews",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-04-01",
      "2025-10-01",
      "2025-03-01",
      "2024-03-01-preview",
      "2024-03-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.StandbyPool",
    "resourceType": "standbyVirtualMachinePools/runtimeViews",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.StandbyPool/standbyVirtualMachinePools/{standbyVirtualMachinePoolName}/runtimeViews/{runtimeView}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "standbyVirtualMachinePoolName": "standbyVirtualMachinePoolName",
      "runtimeView": "name",
    },
    "knownApiVersions": [
      "2026-04-01",
      "2025-10-01",
      "2025-03-01",
      "2024-03-01-preview",
      "2024-03-01",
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

const PoolVirtualMachineStateCount = z.looseObject({
  "state": z.string().describe(
    "The state that the pooled virtual machines count is for.",
  ).nullish(),
  "count": z.number().int().describe(
    "The count of pooled virtual machines in the given state.",
  ).nullish(),
});

const VirtualMachineInstanceCountSummary = z.looseObject({
  "zone": z.number().int().describe(
    "The zone that the provided counts are in. It will not have a value if zones are not enabled on the attached VMSS.",
  ).nullish(),
  "instanceCountsByState": z.array(PoolVirtualMachineStateCount).describe(
    "The count of pooled virtual machines in each state for the given zone.",
  ).nullish(),
});

const PoolStatus = z.looseObject({
  "code": z.string().describe("Displays the healthy state of the StandbyPool.")
    .nullish(),
  "message": z.string().describe(
    "Displays the StandbyPool health state details.",
  ).nullish(),
});

const StandbyVirtualMachinePoolForecastValues = z.looseObject({
  "instancesRequestedCount": z.array(z.number().int()).describe(
    "Displays the predicted count of instances to be requested from the standby pool.",
  ).nullish(),
});

const StandbyVirtualMachinePoolPrediction = z.looseObject({
  "forecastValues": StandbyVirtualMachinePoolForecastValues.describe(
    "Displays the forecast information of the standby pool.",
  ).nullish(),
  "forecastStartTime": z.string().describe(
    "Displays the UTC timestamp of when the prediction was retrieved for the standby pool.",
  ).nullish(),
  "forecastInfo": z.string().describe(
    "Displays additional information for the prediction of the standby pool.",
  ).nullish(),
});

const StandbyVirtualMachinePoolRuntimeViewResourceProperties = z.looseObject({
  "instanceCountSummary": z.array(VirtualMachineInstanceCountSummary).describe(
    "A list containing the counts of virtual machines in each possible power state for each zone if enabled, as known by the StandbyPool resource provider. If zones are not enabled on the attached VMSS, the list will contain a single entry without zone values. Note: any resources in the Running state may still be installing extensions / not fully provisioned.",
  ).nullish(),
  "status": PoolStatus.describe("Display status of the standby pool").nullish(),
  "provisioningState": z.union([z.string(), z.string(), z.literal("Deleting")])
    .describe("Displays the provisioning state of the standby pool").nullish(),
  "prediction": StandbyVirtualMachinePoolPrediction.describe(
    "Displays prediction information of the standby pool",
  ).nullish(),
});

const StandbyVirtualMachinePoolRuntimeViewResource = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe(
    "The unique identifier for the runtime view. The input string should be the word 'latest', which will get the latest runtime view of the pool, otherwise the request will fail with NotFound exception.",
  ).nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": StandbyVirtualMachinePoolRuntimeViewResourceProperties.describe(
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
  "resourceGroupName": z.string().describe("Path parameter resourceGroupName.")
    .optional(),
  "standbyVirtualMachinePoolName": z.string().describe(
    "Path parameter standbyVirtualMachinePoolName.",
  ).optional(),
  "name": z.string().describe(
    "Name of the standby-virtual-machine-pool-runtime-view (path parameter runtimeView).",
  ).optional(),
});

/** Swamp extension model for Microsoft.StandbyPool/standbyVirtualMachinePools/runtimeViews. Registered at `@swamp/azure/standbypool/standby-virtual-machine-pool-runtime-view`. */
export const model = {
  type: "@swamp/azure/standbypool/standby-virtual-machine-pool-runtime-view",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, standbyVirtualMachinePoolName, name",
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
        "Microsoft.StandbyPool/standbyVirtualMachinePools/runtimeViews as last read from Azure",
      schema: StandbyVirtualMachinePoolRuntimeViewResource,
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
        "A standby-virtual-machine-pool-runtime-view found by list, named from its ARM ID",
      schema: StandbyVirtualMachinePoolRuntimeViewResource,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description: "Get a StandbyVirtualMachinePoolRuntimeViewResource",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the standby-virtual-machine-pool-runtime-view is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List standby-virtual-machine-pool-runtime-view resources; each is stored as an item named from its ARM ID. Operations: listByStandbyPool.",
      arguments: z.object({
        listOperation: z.enum(["listByStandbyPool"]).default(
          "listByStandbyPool",
        )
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
