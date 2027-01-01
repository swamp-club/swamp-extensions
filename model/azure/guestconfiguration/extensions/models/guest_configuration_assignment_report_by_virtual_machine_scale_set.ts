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

// Auto-generated extension model for @swamp/azure/guestconfiguration/guest-configuration-assignment-report-by-virtual-machine-scale-set
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.GuestConfiguration/guestConfigurationAssignments/reports.
 *
 * Get a report for the VMSS guest configuration assignment, by reportId.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/virtualMachineScaleSets/{vmssName}/providers/Microsoft.GuestConfiguration/guestConfigurationAssignments/{name}/reports/{id}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-04-05",
      "2022-01-25",
      "2021-01-25",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/virtualMachineScaleSets/{vmssName}/providers/Microsoft.GuestConfiguration/guestConfigurationAssignments/{name}/reports",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-04-05",
      "2022-01-25",
      "2021-01-25",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.GuestConfiguration",
    "resourceType": "guestConfigurationAssignments/reports",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/virtualMachineScaleSets/{vmssName}/providers/Microsoft.GuestConfiguration/guestConfigurationAssignments/{name}/reports/{id}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "vmssName": "vmssName",
      "name": "guestConfigurationAssignmentName",
      "id": "name",
    },
    "knownApiVersions": [
      "2024-04-05",
      "2022-01-25",
      "2021-01-25",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const ConfigurationInfo = z.looseObject({
  "name": z.string().describe("Name of the configuration.").nullish(),
  "version": z.string().describe("Version of the configuration.").nullish(),
});

const AssignmentInfo = z.looseObject({
  "name": z.string().describe("Name of the guest configuration assignment.")
    .nullish(),
  "configuration": ConfigurationInfo.describe(
    "Information about the configuration.",
  ).nullish(),
});

const VMInfo = z.looseObject({
  "id": z.string().describe("Azure resource Id of the VM.").nullish(),
  "uuid": z.string().describe("UUID(Universally Unique Identifier) of the VM.")
    .nullish(),
});

const AssignmentReportResourceComplianceReason = z.looseObject({
  "phrase": z.string().describe(
    "Reason for the compliance of the guest configuration assignment resource.",
  ).nullish(),
  "code": z.string().describe(
    "Code for the compliance of the guest configuration assignment resource.",
  ).nullish(),
});

const AssignmentReportResource = z.looseObject({
  "complianceStatus": z.string().describe(
    "A value indicating compliance status of the machine for the assigned guest configuration.",
  ).nullish(),
  "resourceId": z.string().describe(
    "Name of the guest configuration assignment resource setting.",
  ).nullish(),
  "reasons": z.array(AssignmentReportResourceComplianceReason).describe(
    "Compliance reason and reason code for a resource.",
  ).nullish(),
  "properties": z.unknown().describe(
    "Properties of a guest configuration assignment resource.",
  ).nullish(),
});

const AssignmentReportDetails = z.looseObject({
  "complianceStatus": z.string().describe(
    "A value indicating compliance status of the machine for the assigned guest configuration.",
  ).nullish(),
  "startTime": z.string().describe(
    "Start date and time of the guest configuration assignment compliance status check.",
  ).nullish(),
  "endTime": z.string().describe(
    "End date and time of the guest configuration assignment compliance status check.",
  ).nullish(),
  "jobId": z.string().describe("GUID of the report.").nullish(),
  "operationType": z.string().describe("Type of report, Consistency or Initial")
    .nullish(),
  "resources": z.array(AssignmentReportResource).describe(
    "The list of resources for which guest configuration assignment compliance is checked.",
  ).nullish(),
});

const GuestConfigurationAssignmentReportProperties = z.looseObject({
  "complianceStatus": z.string().describe(
    "A value indicating compliance status of the machine for the assigned guest configuration.",
  ).nullish(),
  "reportId": z.string().describe(
    "GUID that identifies the guest configuration assignment report under a subscription, resource group.",
  ).nullish(),
  "assignment": AssignmentInfo.describe(
    "Configuration details of the guest configuration assignment.",
  ).nullish(),
  "vm": VMInfo.describe("Information about the VM.").nullish(),
  "startTime": z.string().describe(
    "Start date and time of the guest configuration assignment compliance status check.",
  ).nullish(),
  "endTime": z.string().describe(
    "End date and time of the guest configuration assignment compliance status check.",
  ).nullish(),
  "details": AssignmentReportDetails.describe(
    "Details of the assignment report.",
  ).nullish(),
  "vmssResourceId": z.string().describe("Azure resource Id of the VMSS.")
    .nullish(),
});

const GuestConfigurationAssignmentReport = z.looseObject({
  "id": z.string().describe(
    "ARM resource id of the report for the guest configuration assignment.",
  ).nullish(),
  "name": z.string().describe(
    "GUID that identifies the guest configuration assignment report under a subscription, resource group.",
  ).nullish(),
  "properties": GuestConfigurationAssignmentReportProperties.describe(
    "Properties of the guest configuration report.",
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
  "vmssName": z.string().describe("Path parameter vmssName.").optional(),
  "guestConfigurationAssignmentName": z.string().describe(
    "Path parameter name.",
  ).optional(),
  "name": z.string().describe(
    "Name of the guest-configuration-assignment-report-by-virtual-machine-scale-set (path parameter id).",
  ).optional(),
});

/** Swamp extension model for Microsoft.GuestConfiguration/guestConfigurationAssignments/reports. Registered at `@swamp/azure/guestconfiguration/guest-configuration-assignment-report-by-virtual-machine-scale-set`. */
export const model = {
  type:
    "@swamp/azure/guestconfiguration/guest-configuration-assignment-report-by-virtual-machine-scale-set",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, vmssName, guestConfigurationAssignmentName, name",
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
        "Microsoft.GuestConfiguration/guestConfigurationAssignments/reports as last read from Azure",
      schema: GuestConfigurationAssignmentReport,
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
        "A guest-configuration-assignment-report-by-virtual-machine-scale-set found by list, named from its ARM ID",
      schema: GuestConfigurationAssignmentReport,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description:
        "Get a report for the VMSS guest configuration assignment, by reportId.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the guest-configuration-assignment-report-by-virtual-machine-scale-set is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List guest-configuration-assignment-report-by-virtual-machine-scale-set resources; each is stored as an item named from its ARM ID. Operations: list.",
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
