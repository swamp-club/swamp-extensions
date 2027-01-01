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

// Auto-generated extension model for @swamp/azure/web-site/site-slot-instance
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Web/sites/slots/instances.
 *
 * Concrete proxy resource types can be created by aliasing this type using a specific property type.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/slots/{slot}/instances/{instanceId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
      "2026-03-15",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-03-01",
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
      "2021-02-01",
      "2021-01-15",
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
      "2020-09-01",
      "2020-06-01",
      "2019-08-01",
    ],
  },
  "list:listInstanceIdentifiersSlot": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/slots/{slot}/instances",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
      "2026-03-15",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-03-01",
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
      "2021-02-01",
      "2021-01-15",
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
      "2020-09-01",
      "2020-06-01",
      "2019-08-01",
      "2018-11-01",
      "2018-02-01",
      "2016-08-01",
      "2015-08-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Web",
    "resourceType": "sites/slots/instances",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/slots/{slot}/instances/{instanceId}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "name": "siteName",
      "slot": "slot",
      "instanceId": "name",
    },
    "knownApiVersions": [
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
      "2026-03-15",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-03-01",
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
      "2021-02-01",
      "2021-01-15",
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
      "2020-09-01",
      "2020-06-01",
      "2019-08-01",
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

const ContainerCpuUsage = z.looseObject({
  "totalUsage": z.number().int().nullish(),
  "perCpuUsage": z.array(z.number().int()).nullish(),
  "kernelModeUsage": z.number().int().nullish(),
  "userModeUsage": z.number().int().nullish(),
});

const ContainerThrottlingData = z.looseObject({
  "periods": z.number().int().nullish(),
  "throttledPeriods": z.number().int().nullish(),
  "throttledTime": z.number().int().nullish(),
});

const ContainerCpuStatistics = z.looseObject({
  "cpuUsage": ContainerCpuUsage.nullish(),
  "systemCpuUsage": z.number().int().nullish(),
  "onlineCpuCount": z.number().int().nullish(),
  "throttlingData": ContainerThrottlingData.nullish(),
});

const ContainerMemoryStatistics = z.looseObject({
  "usage": z.number().int().nullish(),
  "maxUsage": z.number().int().nullish(),
  "limit": z.number().int().nullish(),
});

const ContainerNetworkInterfaceStatistics = z.looseObject({
  "rxBytes": z.number().int().nullish(),
  "rxPackets": z.number().int().nullish(),
  "rxErrors": z.number().int().nullish(),
  "rxDropped": z.number().int().nullish(),
  "txBytes": z.number().int().nullish(),
  "txPackets": z.number().int().nullish(),
  "txErrors": z.number().int().nullish(),
  "txDropped": z.number().int().nullish(),
});

const ContainerInfo = z.looseObject({
  "currentTimeStamp": z.string().nullish(),
  "previousTimeStamp": z.string().nullish(),
  "currentCpuStats": ContainerCpuStatistics.nullish(),
  "previousCpuStats": ContainerCpuStatistics.nullish(),
  "memoryStats": ContainerMemoryStatistics.nullish(),
  "name": z.string().nullish(),
  "id": z.string().nullish(),
  "eth0": ContainerNetworkInterfaceStatistics.nullish(),
});

const WebSiteInstanceStatusProperties = z.looseObject({
  "state": z.string().nullish(),
  "statusUrl": z.string().describe("Link to the GetStatusApi in Kudu")
    .nullish(),
  "detectorUrl": z.string().describe("Link to the Diagnose and Solve Portal")
    .nullish(),
  "consoleUrl": z.string().describe("Link to the console to web app instance")
    .nullish(),
  "healthCheckUrl": z.string().describe(
    "Link to the console to web app instance",
  ).nullish(),
  "containers": z.record(z.string(), ContainerInfo.nullable()).describe(
    "Dictionary of <ContainerInfo>",
  ).nullish(),
  "physicalZone": z.string().describe(
    "The physical zone that the instance is in",
  ).nullish(),
});

const WebSiteInstanceStatus = z.looseObject({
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
  "properties": WebSiteInstanceStatusProperties.describe(
    "WebSiteInstanceStatus resource specific properties",
  ).nullish(),
  "kind": z.string().describe("Kind of resource.").nullish(),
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
  "siteName": z.string().describe("Path parameter name.").optional(),
  "slot": z.string().describe("Path parameter slot.").optional(),
  "name": z.string().describe(
    "Name of the site-slot-instance (path parameter instanceId).",
  ).optional(),
});

/** Swamp extension model for Microsoft.Web/sites/slots/instances. Registered at `@swamp/azure/web-site/site-slot-instance`. */
export const model = {
  type: "@swamp/azure/web-site/site-slot-instance",
  version: "2027.01.01.1",
  upgrades: [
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
        "Microsoft.Web/sites/slots/instances as last read from Azure",
      schema: WebSiteInstanceStatus,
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
      description: "A site-slot-instance found by list, named from its ARM ID",
      schema: WebSiteInstanceStatus,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description: "Description for Gets all scale-out instances of an app.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the site-slot-instance is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List site-slot-instance resources; each is stored as an item named from its ARM ID. Operations: listInstanceIdentifiersSlot.",
      arguments: z.object({
        listOperation: z.enum(["listInstanceIdentifiersSlot"]).default(
          "listInstanceIdentifiersSlot",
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
