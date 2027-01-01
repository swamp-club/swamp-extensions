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

// Auto-generated extension model for @swamp/azure/insights/vm-insights-onboarding-status
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Insights/vmInsightsOnboardingStatuses.
 *
 * VM Insights onboarding status for a resource.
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
      "/{resourceUri}/providers/Microsoft.Insights/vmInsightsOnboardingStatuses/default",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-11-27-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Insights",
    "resourceType": "vmInsightsOnboardingStatuses",
    "instancePath":
      "/{resourceUri}/providers/Microsoft.Insights/vmInsightsOnboardingStatuses/default",
    "pathParams": {
      "resourceUri": "resourceUri",
    },
    "knownApiVersions": [
      "2018-11-27-preview",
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

const WorkspaceInfoProperties = z.looseObject({
  "customerId": z.string().describe("Log Analytics workspace identifier.")
    .nullish(),
});

const WorkspaceInfo = z.looseObject({
  "id": z.string().describe(
    "Azure Resource Manager identifier of the Log Analytics Workspace.",
  ).nullish(),
  "location": z.string().describe("Location of the Log Analytics workspace.")
    .nullish(),
  "properties": WorkspaceInfoProperties.describe("Resource properties.")
    .nullish(),
});

const DataContainer = z.looseObject({
  "workspace": WorkspaceInfo.describe("Log Analytics workspace information.")
    .nullish(),
});

const VMInsightsOnboardingStatusProperties = z.looseObject({
  "resourceId": z.string().describe(
    "Azure Resource Manager identifier of the resource whose onboarding status is being represented.",
  ).nullish(),
  "onboardingStatus": z.string().describe(
    "The onboarding status for the resource. Note that, a higher level scope, e.g., resource group or subscription, is considered onboarded if at least one resource under it is onboarded.",
  ).nullish(),
  "dataStatus": z.string().describe(
    "The status of VM Insights data from the resource. When reported as `present` the data array will contain information about the data containers to which data for the specified resource is being routed.",
  ).nullish(),
  "data": z.array(DataContainer).describe(
    "Containers that currently store VM Insights data for the specified resource.",
  ).nullish(),
});

const VMInsightsOnboardingStatus = z.looseObject({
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
  "properties": VMInsightsOnboardingStatusProperties.describe(
    "Resource properties.",
  ).nullish(),
});

const GlobalArgsSchema = z.object({
  accessToken: z.string().meta({ sensitive: true }).describe(
    "ARM bearer token; overrides AZURE_ACCESS_TOKEN. Wire with a vault.get(...) expression.",
  ).optional(),
  endpoint: z.string().describe(
    "ARM endpoint; selects the cloud and so the API version. Defaults to AZURE_ARM_ENDPOINT, AZURE_RESOURCE_MANAGER_ENDPOINT, then https://management.azure.com.",
  ).optional(),
  "resourceUri": z.string().describe(
    "Resource ID this vm-insights-onboarding-status applies to (path parameter resourceUri).",
  ).optional(),
});

/** Swamp extension model for Microsoft.Insights/vmInsightsOnboardingStatuses. Registered at `@swamp/azure/insights/vm-insights-onboarding-status`. */
export const model = {
  type: "@swamp/azure/insights/vm-insights-onboarding-status",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description: "Added: resourceUri",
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
        "Microsoft.Insights/vmInsightsOnboardingStatuses as last read from Azure",
      schema: VMInsightsOnboardingStatus,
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
        "Retrieves the VM Insights onboarding status for the specified resource or resource scope.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the vm-insights-onboarding-status is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
  },
};
