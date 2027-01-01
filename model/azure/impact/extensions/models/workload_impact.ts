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

// Auto-generated extension model for @swamp/azure/impact/workload-impact
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Impact/workloadImpacts.
 *
 * Workload Impact properties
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
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Impact/workloadImpacts/{workloadImpactName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-01-01-preview",
      "2025-01-01-preview",
      "2024-05-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Impact/workloadImpacts/{workloadImpactName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-01-01-preview",
      "2025-01-01-preview",
      "2024-05-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Impact/workloadImpacts/{workloadImpactName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-01-01-preview",
      "2025-01-01-preview",
      "2024-05-01-preview",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Impact/workloadImpacts",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-01-01-preview",
      "2025-01-01-preview",
      "2024-05-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Impact",
    "resourceType": "workloadImpacts",
    "instancePath":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Impact/workloadImpacts/{workloadImpactName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "workloadImpactName": "name",
    },
    "knownApiVersions": [
      "2026-01-01-preview",
      "2025-01-01-preview",
      "2024-05-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-01-01-preview",
        null,
      ],
      [
        "properties.ongoingImpact",
        "2025-01-01-preview",
        null,
      ],
      [
        "properties.severity",
        "2025-01-01-preview",
        null,
      ],
      [
        "properties.durationInSec",
        "2025-01-01-preview",
        null,
      ],
      [
        "properties.detectionType",
        "2025-01-01-preview",
        null,
      ],
      [
        "properties.durationMarginInSec",
        "2025-01-01-preview",
        null,
      ],
      [
        "properties.hitCount",
        "2025-01-01-preview",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const ExpectedValueRangeInput = z.object({
  "min": z.number().describe("Min threshold value for the metric"),
  "max": z.number().describe("Max threshold value for the metric"),
});

const PerformanceInput = z.object({
  "metricName": z.string().describe(
    "Name of the Metric examples:  Disk, IOPs, CPU, GPU, Memory, details can be found from /impactCategories API",
  ).nullish(),
  "expected": z.number().describe("Threshold value for the metric").nullish(),
  "actual": z.number().describe("Observed value for the metric").nullish(),
  "expectedValueRange": ExpectedValueRangeInput.describe(
    "Max and Min Threshold values for the metric",
  ).nullish(),
  "unit": z.string().describe(
    "Unit of the metric ex: Bytes, Percentage, Count, Seconds, Milliseconds, Bytes/Second, Count/Second, etc.., Other Known values: ByteSeconds, Bytes, BytesPerSecond, Cores, Count, CountPerSecond, MilliCores, MilliSeconds, NanoCores, Percent, Seconds, Other.",
  ).nullish(),
});

const SourceOrTargetInput = z.object({
  "azureResourceId": z.string().describe(
    "Azure resource id, example /subscription/{subscription}/resourceGroup/{rg}/Microsoft.compute/virtualMachine/{vmName}",
  ).nullish(),
});

const ConnectivityInput = z.object({
  "protocol": z.string().describe(
    "Protocol used for the connection Known values: TCP, UDP, HTTP, HTTPS, RDP, FTP, SSH, Other.",
  ).nullish(),
  "port": z.number().int().describe("Port number for the connection").nullish(),
  "source": SourceOrTargetInput.describe(
    "Source from which the connection was attempted",
  ).nullish(),
  "target": SourceOrTargetInput.describe(
    "target which connection was attempted",
  ).nullish(),
});

const ErrorDetailPropertiesInput = z.object({
  "errorCode": z.string().describe("ARM Error code associated with the impact.")
    .nullish(),
  "errorMessage": z.string().describe(
    "ARM Error Message associated with the impact",
  ).nullish(),
});

const WorkloadInput = z.object({
  "context": z.string().describe("the scenario for the workload").nullish(),
  "toolset": z.string().describe(
    "Tool used to interact with Azure. SDK, AzPortal, etc.., Other Known values: Terraform, Puppet, Chef, SDK, Ansible, ARM, Portal, Shell, Other.",
  ).nullish(),
});

const ClientIncidentDetailsInput = z.object({
  "clientIncidentId": z.string().describe(
    "Client incident id. ex : id of the incident created to investigate and address the impact if any.",
  ).nullish(),
  "clientIncidentSource": z.string().describe(
    "Client incident source. ex : source system name where the incident is created Known values: AzureDevops, ICM, Jira, ServiceNow, Other.",
  ).nullish(),
});

const WorkloadImpactPropertiesInput = z.object({
  "startDateTime": z.string().describe("Time at which impact was observed "),
  "endDateTime": z.string().describe("Time at which impact has ended ")
    .nullish(),
  "impactedResourceId": z.string().describe(
    "Azure resource id of the impacted resource",
  ),
  "impactCategory": z.string().describe(
    "Category of the impact,  details can found from /impactCategories API",
  ),
  "impactDescription": z.string().describe(
    "A detailed description of the impact",
  ).nullish(),
  "armCorrelationIds": z.array(z.string()).describe(
    "The ARM correlation ids, this is important field for control plane related impacts",
  ).nullish(),
  "performance": z.array(PerformanceInput).describe(
    "Details about performance issue. Applicable for performance impacts.",
  ).nullish(),
  "connectivity": ConnectivityInput.describe(
    "Details about connectivity issue. Applicable when root resource causing the issue is not identified. For example, when a VM is impacted due to a network issue, the impacted resource is identified as the VM, but the root cause is the network. In such cases, the connectivity field will have the details about the network issue",
  ).nullish(),
  "additionalProperties": z.record(z.string(), z.unknown().nullable()).describe(
    "Additional fields related to impact, applicable fields per resource type are list under /impactCategories API",
  ).nullish(),
  "errorDetails": ErrorDetailPropertiesInput.describe(
    "ARM error code and error message associated with the impact",
  ).nullish(),
  "workload": WorkloadInput.describe("Information about the impacted workload")
    .nullish(),
  "impactGroupId": z.string().describe("Use this field to group impacts")
    .nullish(),
  "confidenceLevel": z.string().describe(
    "Degree of confidence on the impact being a platform issue Known values: Low, Medium, High.",
  ).nullish(),
  "clientIncidentDetails": ClientIncidentDetailsInput.describe(
    "Client incident details ex: incidentId , incident source",
  ).nullish(),
  "ongoingImpact": z.boolean().describe(
    "This field represents if an impact is ongoing or not. This is a boolean field.",
  ).nullish(),
  "severity": z.string().describe(
    "This field represents the severity of an impact. Severity can be from critical to low severity impact. Severity ranges from 1 to 5 with 1 being critical, 2 is high, 3 is medium and 4,5 represents low severity impact. Known values: Critical, High, Medium, Low.",
  ).nullish(),
  "durationInSec": z.number().describe(
    "Captures the longest interruption duration within the specified start and end times. For example, it can be used to indicate network connectivity loss lasting longer than a specified number of seconds within the given time range.",
  ).nullish(),
  "detectionType": z.string().describe(
    "This field represents the type of impact. Possible values are MetricsThreshold, MetricsAnomaly, BusinessAlert. Known values: BusinessAlert, MetricsThreshold, MetricsAnomaly.",
  ).nullish(),
  "durationMarginInSec": z.number().describe(
    "This field represents the duration margin in seconds that can be provided while providing endDateTime.",
  ).nullish(),
  "hitCount": z.number().int().describe(
    "This field represents the number of times a particular issue was observed over a given time range.",
  ).nullish(),
});

const ExpectedValueRangeCreate: z.ZodType = z.object({
  "min": z.number().nullish(),
  "max": z.number().nullish(),
});

const PerformanceCreate: z.ZodType = z.object({
  "metricName": z.string().nullish(),
  "expected": z.number().nullish(),
  "actual": z.number().nullish(),
  "expectedValueRange": ExpectedValueRangeCreate.nullish(),
  "unit": z.string().nullish(),
});

const SourceOrTargetCreate: z.ZodType = z.object({
  "azureResourceId": z.string().nullish(),
});

const ConnectivityCreate: z.ZodType = z.object({
  "protocol": z.string().nullish(),
  "port": z.number().int().nullish(),
  "source": SourceOrTargetCreate.nullish(),
  "target": SourceOrTargetCreate.nullish(),
});

const ErrorDetailPropertiesCreate: z.ZodType = z.object({
  "errorCode": z.string().nullish(),
  "errorMessage": z.string().nullish(),
});

const WorkloadCreate: z.ZodType = z.object({
  "context": z.string().nullish(),
  "toolset": z.string().nullish(),
});

const ClientIncidentDetailsCreate: z.ZodType = z.object({
  "clientIncidentId": z.string().nullish(),
  "clientIncidentSource": z.string().nullish(),
});

const WorkloadImpactPropertiesCreate: z.ZodType = z.object({
  "startDateTime": z.string().nullish(),
  "endDateTime": z.string().nullish(),
  "impactedResourceId": z.string().nullish(),
  "impactCategory": z.string().nullish(),
  "impactDescription": z.string().nullish(),
  "armCorrelationIds": z.array(z.string()).nullish(),
  "performance": z.array(PerformanceCreate).nullish(),
  "connectivity": ConnectivityCreate.nullish(),
  "additionalProperties": z.record(z.string(), z.unknown().nullable())
    .nullish(),
  "errorDetails": ErrorDetailPropertiesCreate.nullish(),
  "workload": WorkloadCreate.nullish(),
  "impactGroupId": z.string().nullish(),
  "confidenceLevel": z.string().nullish(),
  "clientIncidentDetails": ClientIncidentDetailsCreate.nullish(),
  "ongoingImpact": z.boolean().nullish(),
  "severity": z.string().nullish(),
  "durationInSec": z.number().nullish(),
  "detectionType": z.string().nullish(),
  "durationMarginInSec": z.number().nullish(),
  "hitCount": z.number().int().nullish(),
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

const ExpectedValueRange = z.looseObject({
  "min": z.number().describe("Min threshold value for the metric").nullish(),
  "max": z.number().describe("Max threshold value for the metric").nullish(),
});

const Performance = z.looseObject({
  "metricName": z.string().describe(
    "Name of the Metric examples:  Disk, IOPs, CPU, GPU, Memory, details can be found from /impactCategories API",
  ).nullish(),
  "expected": z.number().describe("Threshold value for the metric").nullish(),
  "actual": z.number().describe("Observed value for the metric").nullish(),
  "expectedValueRange": ExpectedValueRange.describe(
    "Max and Min Threshold values for the metric",
  ).nullish(),
  "unit": z.string().describe(
    "Unit of the metric ex: Bytes, Percentage, Count, Seconds, Milliseconds, Bytes/Second, Count/Second, etc.., Other",
  ).nullish(),
});

const SourceOrTarget = z.looseObject({
  "azureResourceId": z.string().describe(
    "Azure resource id, example /subscription/{subscription}/resourceGroup/{rg}/Microsoft.compute/virtualMachine/{vmName}",
  ).nullish(),
});

const Connectivity = z.looseObject({
  "protocol": z.string().describe("Protocol used for the connection").nullish(),
  "port": z.number().int().describe("Port number for the connection").nullish(),
  "source": SourceOrTarget.describe(
    "Source from which the connection was attempted",
  ).nullish(),
  "target": SourceOrTarget.describe("target which connection was attempted")
    .nullish(),
});

const ErrorDetailProperties = z.looseObject({
  "errorCode": z.string().describe("ARM Error code associated with the impact.")
    .nullish(),
  "errorMessage": z.string().describe(
    "ARM Error Message associated with the impact",
  ).nullish(),
});

const Workload = z.looseObject({
  "context": z.string().describe("the scenario for the workload").nullish(),
  "toolset": z.string().describe(
    "Tool used to interact with Azure. SDK, AzPortal, etc.., Other",
  ).nullish(),
});

const ClientIncidentDetails = z.looseObject({
  "clientIncidentId": z.string().describe(
    "Client incident id. ex : id of the incident created to investigate and address the impact if any.",
  ).nullish(),
  "clientIncidentSource": z.string().describe(
    "Client incident source. ex : source system name where the incident is created",
  ).nullish(),
});

const InsightReference = z.looseObject({
  "id": z.string().describe("Azure resource ID of the insight").nullish(),
});

const InsightCategoryGroup = z.looseObject({
  "category": z.string().describe("Category name").nullish(),
  "status": z.string().describe("Status of the insights in this category")
    .nullish(),
  "insights": z.array(InsightReference).describe(
    "List of insight references in this category",
  ).nullish(),
});

const WorkloadImpactProperties = z.looseObject({
  "provisioningState": z.string().describe("Resource provisioning state.")
    .nullish(),
  "startDateTime": z.string().describe("Time at which impact was observed ")
    .nullish(),
  "endDateTime": z.string().describe("Time at which impact has ended ")
    .nullish(),
  "impactedResourceId": z.string().describe(
    "Azure resource id of the impacted resource",
  ).nullish(),
  "impactUniqueId": z.string().describe("Unique ID of the impact (UUID)")
    .nullish(),
  "reportedTimeUtc": z.string().describe("Time at which impact is reported")
    .nullish(),
  "impactCategory": z.string().describe(
    "Category of the impact,  details can found from /impactCategories API",
  ).nullish(),
  "impactDescription": z.string().describe(
    "A detailed description of the impact",
  ).nullish(),
  "armCorrelationIds": z.array(z.string()).describe(
    "The ARM correlation ids, this is important field for control plane related impacts",
  ).nullish(),
  "performance": z.array(Performance).describe(
    "Details about performance issue. Applicable for performance impacts.",
  ).nullish(),
  "connectivity": Connectivity.describe(
    "Details about connectivity issue. Applicable when root resource causing the issue is not identified. For example, when a VM is impacted due to a network issue, the impacted resource is identified as the VM, but the root cause is the network. In such cases, the connectivity field will have the details about the network issue",
  ).nullish(),
  "additionalProperties": z.record(z.string(), z.unknown().nullable()).describe(
    "Additional fields related to impact, applicable fields per resource type are list under /impactCategories API",
  ).nullish(),
  "errorDetails": ErrorDetailProperties.describe(
    "ARM error code and error message associated with the impact",
  ).nullish(),
  "workload": Workload.describe("Information about the impacted workload")
    .nullish(),
  "impactGroupId": z.string().describe("Use this field to group impacts")
    .nullish(),
  "confidenceLevel": z.string().describe(
    "Degree of confidence on the impact being a platform issue",
  ).nullish(),
  "clientIncidentDetails": ClientIncidentDetails.describe(
    "Client incident details ex: incidentId , incident source",
  ).nullish(),
  "ongoingImpact": z.boolean().describe(
    "This field represents if an impact is ongoing or not. This is a boolean field.",
  ).nullish(),
  "severity": z.string().describe(
    "This field represents the severity of an impact. Severity can be from critical to low severity impact. Severity ranges from 1 to 5 with 1 being critical, 2 is high, 3 is medium and 4,5 represents low severity impact.",
  ).nullish(),
  "durationInSec": z.number().describe(
    "Captures the longest interruption duration within the specified start and end times. For example, it can be used to indicate network connectivity loss lasting longer than a specified number of seconds within the given time range.",
  ).nullish(),
  "detectionType": z.string().describe(
    "This field represents the type of impact. Possible values are MetricsThreshold, MetricsAnomaly, BusinessAlert.",
  ).nullish(),
  "durationMarginInSec": z.number().describe(
    "This field represents the duration margin in seconds that can be provided while providing endDateTime.",
  ).nullish(),
  "hitCount": z.number().int().describe(
    "This field represents the number of times a particular issue was observed over a given time range.",
  ).nullish(),
  "insightsByCategory": z.array(InsightCategoryGroup).describe(
    "Insights grouped by category. Each category contains status and a list of insight references.",
  ).nullish(),
});

const WorkloadImpact = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("workloadImpact resource ").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": WorkloadImpactProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": WorkloadImpactPropertiesCreate.nullish(),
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
  "name": z.string().describe(
    "Name of the workload-impact (path parameter workloadImpactName).",
  ).optional(),
  "properties": WorkloadImpactPropertiesInput.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Impact/workloadImpacts. Registered at `@swamp/azure/impact/workload-impact`. */
export const model = {
  type: "@swamp/azure/impact/workload-impact",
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
      description: "Microsoft.Impact/workloadImpacts as last read from Azure",
      schema: WorkloadImpact,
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
      description: "A workload-impact found by list, named from its ARM ID",
      schema: WorkloadImpact,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the workload-impact, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a WorkloadImpact",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the workload-impact is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Delete a WorkloadImpact",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List workload-impact resources; each is stored as an item named from its ARM ID. Operations: listBySubscription.",
      arguments: z.object({
        listOperation: z.enum(["listBySubscription"]).default(
          "listBySubscription",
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
