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

// Auto-generated extension model for @swamp/azure/security/health-report
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Security/healthReports.
 *
 * The health report resource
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
      "/{resourceId}/providers/Microsoft.Security/healthReports/{healthReportName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-05-01-preview",
      "2023-02-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path": "/{scope}/providers/Microsoft.Security/healthReports",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-05-01-preview",
      "2023-02-01-preview",
    ],
    "pathArgs": {
      "scope": "resourceId",
    },
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Security",
    "resourceType": "healthReports",
    "instancePath":
      "/{resourceId}/providers/Microsoft.Security/healthReports/{healthReportName}",
    "pathParams": {
      "resourceId": "resourceId",
      "healthReportName": "name",
    },
    "knownApiVersions": [
      "2023-05-01-preview",
      "2023-02-01-preview",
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

const ResourceDetails = z.looseObject({
  "source": z.string().describe("The status of the health report").nullish(),
  "id": z.string().describe("The azure id of the resource").nullish(),
  "connectorId": z.string().describe("The id of the connector").nullish(),
});

const EnvironmentDetails = z.looseObject({
  "nativeResourceId": z.string().describe(
    "The native resource id of the resource (in case of Azure - the resource Id, in case of MC - the native resource id)",
  ).nullish(),
  "environmentHierarchyId": z.string().describe(
    "The hierarchy id of the connector (in case of Azure - the subscription Id, in case of MC - the hierarchyId id)",
  ).nullish(),
  "organizationalHierarchyId": z.string().describe(
    "The organizational hierarchy id of the connector (in case of Azure - the subscription Id, in case of MC - the organizational hierarchyId id)",
  ).nullish(),
  "subscriptionId": z.string().describe("The subscription Id").nullish(),
  "tenantId": z.string().describe("The tenant Id").nullish(),
});

const HealthDataClassification = z.looseObject({
  "component": z.string().describe(
    "The component describes the name of the agent/service that scans the issue",
  ).nullish(),
  "scenario": z.string().describe(
    "The scenario describes the health scenario issue of the component",
  ).nullish(),
  "scope": z.string().describe("The resource scope of the health report")
    .nullish(),
});

const Status = z.looseObject({
  "code": z.string().describe("The status of the health report").nullish(),
  "reason": z.string().describe("The reason of the given status").nullish(),
  "lastScannedDate": z.string().describe(
    "The date of when the resource was scanned in the last time",
  ).nullish(),
  "statusChangeDate": z.string().describe(
    "The date of when the status of the health report was changed in the last time",
  ).nullish(),
  "firstEvaluationDate": z.string().describe(
    "The date of when the resource of the health report was scanned in the first time",
  ).nullish(),
});

const Issue = z.looseObject({
  "issueKey": z.string().describe("The unique issue key").nullish(),
  "issueName": z.string().describe("The issue name").nullish(),
  "securityValues": z.array(z.string()).describe(
    "The affected security values that MDC offers that will be affected by the issue, for example: recommendations, alerts, etc",
  ).nullish(),
  "issueDescription": z.string().describe("The issue description").nullish(),
  "remediationSteps": z.string().describe(
    "Human readable description of what you should do to mitigate this health issue",
  ).nullish(),
  "remediationScript": z.string().describe(
    "The remediation script to solve this issue",
  ).nullish(),
  "issueAdditionalData": z.record(z.string(), z.string().nullable()).describe(
    "Additional data for the given issue. The additional data depends on the issue type",
  ).nullish(),
});

const HealthReportProperties = z.looseObject({
  "resourceDetails": ResourceDetails.describe(
    "The resource details of the health report",
  ).nullish(),
  "environmentDetails": EnvironmentDetails.describe(
    "The environment details of the resource",
  ).nullish(),
  "healthDataClassification": HealthDataClassification.describe(
    "The classification of the health report",
  ).nullish(),
  "status": Status.describe("The status of the health report").nullish(),
  "affectedDefendersPlans": z.array(z.string()).describe(
    "The affected defenders plans by unhealthy report",
  ).nullish(),
  "affectedDefendersSubPlans": z.array(z.string()).describe(
    "The affected defenders sub plans by unhealthy report",
  ).nullish(),
  "reportAdditionalData": z.record(z.string(), z.string().nullable()).describe(
    "Additional data for the given health report, this field can include more details on the resource and the health scenario.",
  ).nullish(),
  "issues": z.array(Issue).describe("A collection of the issues in the report")
    .nullish(),
});

const HealthReport = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe(
    "The health report Key - Unique key for the health report type",
  ).nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": HealthReportProperties.describe("Properties of a health report")
    .nullish(),
});

const GlobalArgsSchema = z.object({
  accessToken: z.string().meta({ sensitive: true }).describe(
    "ARM bearer token; overrides AZURE_ACCESS_TOKEN. Wire with a vault.get(...) expression.",
  ).optional(),
  endpoint: z.string().describe(
    "ARM endpoint; selects the cloud and so the API version. Defaults to AZURE_ARM_ENDPOINT, AZURE_RESOURCE_MANAGER_ENDPOINT, then https://management.azure.com.",
  ).optional(),
  "resourceId": z.string().describe(
    "Resource ID this health-report applies to (path parameter resourceId).",
  ).optional(),
  "name": z.string().describe(
    "Name of the health-report (path parameter healthReportName).",
  ).optional(),
});

/** Swamp extension model for Microsoft.Security/healthReports. Registered at `@swamp/azure/security/health-report`. */
export const model = {
  type: "@swamp/azure/security/health-report",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description: "Added: resourceId, name",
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
      description: "Microsoft.Security/healthReports as last read from Azure",
      schema: HealthReport,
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
      description: "A health-report found by list, named from its ARM ID",
      schema: HealthReport,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description: "Get health report of resource",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the health-report is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List health-report resources; each is stored as an item named from its ARM ID. Operations: list.",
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
