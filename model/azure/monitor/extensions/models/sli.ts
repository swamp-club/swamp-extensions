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

// Auto-generated extension model for @swamp/azure/monitor/sli
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Monitor/slis.
 *
 * Represents an SLI resource within the ProviderHub.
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
      "/providers/Microsoft.Management/serviceGroups/{serviceGroupName}/providers/Microsoft.Monitor/slis/{sliName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-03-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.Management/serviceGroups/{serviceGroupName}/providers/Microsoft.Monitor/slis/{sliName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-03-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/providers/Microsoft.Management/serviceGroups/{serviceGroupName}/providers/Microsoft.Monitor/slis/{sliName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2025-03-01-preview",
    ],
  },
  "list:listByParent": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.Management/serviceGroups/{serviceGroupName}/providers/Microsoft.Monitor/slis",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-03-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Monitor",
    "resourceType": "slis",
    "instancePath":
      "/providers/Microsoft.Management/serviceGroups/{serviceGroupName}/providers/Microsoft.Monitor/slis/{sliName}",
    "pathParams": {
      "serviceGroupName": "serviceGroupName",
      "sliName": "name",
    },
    "knownApiVersions": [
      "2025-03-01-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const AmwAccountInput = z.object({
  "resourceId": z.string().describe(
    "The ARM resource ID of the account where metrics are emitted.",
  ),
  "identity": z.string().describe(
    "The ARM resource ID of the managed identity with access to the source account.",
  ),
});

const BaselineInput = z.object({
  "value": z.number().describe(
    "The user-defined or Azure-defined target value used for comparison against the SLI value.",
  ),
  "evaluationPeriodDays": z.number().int().describe(
    "The time frame (in days) used for SLI evaluation.",
  ),
  "evaluationCalculationType": z.string().describe(
    "Specifies how evaluation is calculated, either based on calendar days or a rolling window. Known values: CalendarDays, RollingDays.",
  ),
});

const BaselinePropertiesInput = z.object({
  "baseline": BaselineInput.describe(
    "Defines the baseline target, which is compared against the SLI value to determine compliance.",
  ),
});

const ConditionInput = z.object({
  "dimensionName": z.string().describe("Dimension name used in filtering.")
    .nullish(),
  "scalarFunction": z.string().describe(
    "Scalar function applied for filtering. Known values: max, min, avg, sum.",
  ).nullish(),
  "samplingType": z.string().describe(
    "Defines the sampling type. Known values: Average, Sum, Count, Min, Max.",
  ).nullish(),
  "operator": z.string().describe(
    "Operator used in the filtering condition. Known values: eq, ne, lt, lte, gt, gte, in, notin, startswith, notstartswith, contains, notcontains.",
  ),
  "value": z.string().describe(
    'Value used in filtering. For most operators (eq, ne, lt, lte, gt, gte, startswith, notstartswith, contains, notcontains) this is a single value (for example "GetContosoUsers"). For the `in` and `notin` operators, multiple values must be joined by the delimiter `^^` (for example "east^^west^^north").',
  ),
});

const SpatialAggregationInput = z.object({
  "type": z.string().describe(
    "Type of spatial aggregation. Known values: Average, Min, Max, Sum, Count.",
  ),
  "dimensions": z.array(z.string()).describe(
    "Dimensions considered for spatial aggregation.",
  ),
});

const TemporalAggregationInput = z.object({
  "type": z.string().describe(
    "Type of temporal aggregation. Known values: Average, Min, Max, Sum, Rate, IRate, Delta, IDelta, Increase.",
  ),
  "windowSizeMinutes": z.number().int().describe(
    "Time window size for aggregation, in minutes.",
  ).nullish(),
});

const SignalSourceInput = z.object({
  "signalSourceId": z.string().describe(
    "Unique identifier for the signal source.",
  ),
  "sourceAmwAccountManagedIdentity": z.string().describe(
    "Managed identity for authenticating the signal source.",
  ),
  "sourceAmwAccountResourceId": z.string().describe(
    "Resource ID of the source AMW account.",
  ),
  "metricNamespace": z.string().describe("Namespace of the metric."),
  "metricName": z.string().describe("Name of the metric."),
  "filters": z.array(ConditionInput).describe(
    "Filters applied to modify signal values.",
  ),
  "spatialAggregation": SpatialAggregationInput.describe(
    "Defines how measurements are aggregated across multiple time series.",
  ),
  "temporalAggregation": TemporalAggregationInput.describe(
    "Defines how measurements are aggregated over a specific time window within the same time series.",
  ),
});

const SignalInput = z.object({
  "signalSources": z.array(SignalSourceInput).describe(
    "Sources of metrics used for SLIs.",
  ),
  "signalFormula": z.string().describe(
    "Mathematical formula used to combine multiple metrics.",
  ),
});

const WindowUptimeCriteriaInput = z.object({
  "target": z.number().describe("Threshold value used to determine uptime."),
  "comparator": z.string().describe(
    "Comparison operator used for uptime evaluation. Known values: lt, gt, lte, gte.",
  ),
});

const SliPropertiesInput = z.object({
  "goodSignals": SignalInput.describe(
    "Represents good signals used in request-based SLI calculations.",
  ).nullish(),
  "totalSignals": SignalInput.describe(
    "Represents total signals used in request-based SLI calculations.",
  ).nullish(),
  "signals": SignalInput.describe(
    "Signals used for window-based SLI calculations.",
  ).nullish(),
  "windowUptimeCriteria": WindowUptimeCriteriaInput.describe(
    "Defines the uptime criteria for window-based SLIs.",
  ).nullish(),
});

const SliResourceInput = z.object({
  "description": z.string().describe(
    "A user-provided description of the SLI, with a maximum length of 1000 characters.",
  ),
  "category": z.string().describe(
    "Specifies the category of the SLI, used to classify signals such as Availability and Latency. Known values: Availability, Latency.",
  ),
  "evaluationType": z.string().describe(
    "Determines how the SLI is evaluated—either based on request counts or time windows. Known values: WindowBased, RequestBased.",
  ),
  "destinationAmwAccounts": z.array(AmwAccountInput).describe(
    "Destination AMW accounts.",
  ),
  "baselineProperties": BaselinePropertiesInput.describe(
    "Defines the SLO baseline associated with the SLI.",
  ),
  "enableAlert": z.boolean().describe(
    "A flag to determine whether alert is enabled.",
  ),
  "sliProperties": SliPropertiesInput.describe(
    "Defines the SLI properties associated with the SLI.",
  ),
});

const UserAssignedIdentityInput = z.object({});

const ManagedServiceIdentityInput = z.object({
  "type": z.string().describe(
    "The type of managed identity assigned to this resource. Known values: None, SystemAssigned, UserAssigned, SystemAssigned,UserAssigned, SystemAssigned, UserAssigned.",
  ),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityInput.nullable().nullable(),
  ).describe("The identities assigned to this resource by the user.").nullish(),
});

const AmwAccountCreate: z.ZodType = z.object({
  "resourceId": z.string().nullish(),
  "identity": z.string().nullish(),
});

const BaselineCreate: z.ZodType = z.object({
  "value": z.number().nullish(),
  "evaluationPeriodDays": z.number().int().nullish(),
  "evaluationCalculationType": z.string().nullish(),
});

const BaselinePropertiesCreate: z.ZodType = z.object({
  "baseline": BaselineCreate.nullish(),
});

const ConditionCreate: z.ZodType = z.object({
  "dimensionName": z.string().nullish(),
  "scalarFunction": z.string().nullish(),
  "samplingType": z.string().nullish(),
  "operator": z.string().nullish(),
  "value": z.string().nullish(),
});

const SpatialAggregationCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "dimensions": z.array(z.string()).nullish(),
});

const TemporalAggregationCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "windowSizeMinutes": z.number().int().nullish(),
});

const SignalSourceCreate: z.ZodType = z.object({
  "signalSourceId": z.string().nullish(),
  "sourceAmwAccountManagedIdentity": z.string().nullish(),
  "sourceAmwAccountResourceId": z.string().nullish(),
  "metricNamespace": z.string().nullish(),
  "metricName": z.string().nullish(),
  "filters": z.array(ConditionCreate).nullish(),
  "spatialAggregation": SpatialAggregationCreate.nullish(),
  "temporalAggregation": TemporalAggregationCreate.nullish(),
});

const SignalCreate: z.ZodType = z.object({
  "signalSources": z.array(SignalSourceCreate).nullish(),
  "signalFormula": z.string().nullish(),
});

const WindowUptimeCriteriaCreate: z.ZodType = z.object({
  "target": z.number().nullish(),
  "comparator": z.string().nullish(),
});

const SliPropertiesCreate: z.ZodType = z.object({
  "goodSignals": SignalCreate.nullish(),
  "totalSignals": SignalCreate.nullish(),
  "signals": SignalCreate.nullish(),
  "windowUptimeCriteria": WindowUptimeCriteriaCreate.nullish(),
});

const SliResourceCreate: z.ZodType = z.object({
  "description": z.string().nullish(),
  "category": z.string().nullish(),
  "evaluationType": z.string().nullish(),
  "destinationAmwAccounts": z.array(AmwAccountCreate).nullish(),
  "baselineProperties": BaselinePropertiesCreate.nullish(),
  "enableAlert": z.boolean().nullish(),
  "sliProperties": SliPropertiesCreate.nullish(),
});

const UserAssignedIdentityCreate: z.ZodType = z.object({});

const ManagedServiceIdentityCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityCreate.nullable().nullable(),
  ).nullish(),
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

const ExecutionState = z.looseObject({
  "state": z.string().describe("The execution state value.").nullish(),
  "message": z.string().describe(
    "A descriptive message related to the execution state.",
  ).nullish(),
});

const AmwAccount = z.looseObject({
  "resourceId": z.string().describe(
    "The ARM resource ID of the account where metrics are emitted.",
  ).nullish(),
  "identity": z.string().describe(
    "The ARM resource ID of the managed identity with access to the source account.",
  ).nullish(),
});

const Metric = z.looseObject({
  "metricNamespace": z.string().describe("The namespace of the metric.")
    .nullish(),
  "metricName": z.string().describe("The name of the metric.").nullish(),
});

const Baseline = z.looseObject({
  "value": z.number().describe(
    "The user-defined or Azure-defined target value used for comparison against the SLI value.",
  ).nullish(),
  "evaluationPeriodDays": z.number().int().describe(
    "The time frame (in days) used for SLI evaluation.",
  ).nullish(),
  "evaluationCalculationType": z.string().describe(
    "Specifies how evaluation is calculated, either based on calendar days or a rolling window.",
  ).nullish(),
});

const BaselineProperties = z.looseObject({
  "baseline": Baseline.describe(
    "Defines the baseline target, which is compared against the SLI value to determine compliance.",
  ).nullish(),
});

const Condition = z.looseObject({
  "dimensionName": z.string().describe("Dimension name used in filtering.")
    .nullish(),
  "scalarFunction": z.string().describe(
    "Scalar function applied for filtering.",
  ).nullish(),
  "samplingType": z.string().describe("Defines the sampling type.").nullish(),
  "operator": z.string().describe("Operator used in the filtering condition.")
    .nullish(),
  "value": z.string().describe(
    'Value used in filtering. For most operators (eq, ne, lt, lte, gt, gte, startswith, notstartswith, contains, notcontains) this is a single value (for example "GetContosoUsers"). For the `in` and `notin` operators, multiple values must be joined by the delimiter `^^` (for example "east^^west^^north").',
  ).nullish(),
});

const SpatialAggregation = z.looseObject({
  "type": z.string().describe("Type of spatial aggregation.").nullish(),
  "dimensions": z.array(z.string()).describe(
    "Dimensions considered for spatial aggregation.",
  ).nullish(),
});

const TemporalAggregation = z.looseObject({
  "type": z.string().describe("Type of temporal aggregation.").nullish(),
  "windowSizeMinutes": z.number().int().describe(
    "Time window size for aggregation, in minutes.",
  ).nullish(),
});

const SignalSource = z.looseObject({
  "signalSourceId": z.string().describe(
    "Unique identifier for the signal source.",
  ).nullish(),
  "sourceAmwAccountManagedIdentity": z.string().describe(
    "Managed identity for authenticating the signal source.",
  ).nullish(),
  "sourceAmwAccountResourceId": z.string().describe(
    "Resource ID of the source AMW account.",
  ).nullish(),
  "metricNamespace": z.string().describe("Namespace of the metric.").nullish(),
  "metricName": z.string().describe("Name of the metric.").nullish(),
  "filters": z.array(Condition).describe(
    "Filters applied to modify signal values.",
  ).nullish(),
  "spatialAggregation": SpatialAggregation.describe(
    "Defines how measurements are aggregated across multiple time series.",
  ).nullish(),
  "temporalAggregation": TemporalAggregation.describe(
    "Defines how measurements are aggregated over a specific time window within the same time series.",
  ).nullish(),
});

const Signal = z.looseObject({
  "signalSources": z.array(SignalSource).describe(
    "Sources of metrics used for SLIs.",
  ).nullish(),
  "signalFormula": z.string().describe(
    "Mathematical formula used to combine multiple metrics.",
  ).nullish(),
});

const WindowUptimeCriteria = z.looseObject({
  "target": z.number().describe("Threshold value used to determine uptime.")
    .nullish(),
  "comparator": z.string().describe(
    "Comparison operator used for uptime evaluation.",
  ).nullish(),
});

const SliProperties = z.looseObject({
  "goodSignals": Signal.describe(
    "Represents good signals used in request-based SLI calculations.",
  ).nullish(),
  "totalSignals": Signal.describe(
    "Represents total signals used in request-based SLI calculations.",
  ).nullish(),
  "signals": Signal.describe("Signals used for window-based SLI calculations.")
    .nullish(),
  "windowUptimeCriteria": WindowUptimeCriteria.describe(
    "Defines the uptime criteria for window-based SLIs.",
  ).nullish(),
});

const SliResource = z.looseObject({
  "provisioningState": z.string().describe(
    "Indicates the provisioning status of the last operation.",
  ).nullish(),
  "description": z.string().describe(
    "A user-provided description of the SLI, with a maximum length of 1000 characters.",
  ).nullish(),
  "category": z.string().describe(
    "Specifies the category of the SLI, used to classify signals such as Availability and Latency.",
  ).nullish(),
  "evaluationType": z.string().describe(
    "Determines how the SLI is evaluated—either based on request counts or time windows.",
  ).nullish(),
  "executionState": ExecutionState.describe(
    "Indicates the current execution status of the SLI resource in ARM responses.",
  ).nullish(),
  "destinationAmwAccounts": z.array(AmwAccount).describe(
    "Destination AMW accounts.",
  ).nullish(),
  "destinationMetrics": z.array(Metric).describe(
    "The destination Azure Monitor Workspace (AMW) accounts where the SLI emits metrics.",
  ).nullish(),
  "baselineProperties": BaselineProperties.describe(
    "Defines the SLO baseline associated with the SLI.",
  ).nullish(),
  "streamingRuleId": z.string().describe(
    "The streaming rule Id associated with the Sli resource.",
  ).nullish(),
  "streamingRuleLastUpdatedTimestamp": z.string().describe(
    "The streaming rule last updated timestamp associated with the Sli resource.",
  ).nullish(),
  "enableAlert": z.boolean().describe(
    "A flag to determine whether alert is enabled.",
  ).nullish(),
  "sliProperties": SliProperties.describe(
    "Defines the SLI properties associated with the SLI.",
  ).nullish(),
});

const UserAssignedIdentity = z.looseObject({
  "principalId": z.string().describe(
    "The principal ID of the assigned identity.",
  ).nullish(),
  "clientId": z.string().describe("The client ID of the assigned identity.")
    .nullish(),
});

const ManagedServiceIdentity = z.looseObject({
  "principalId": z.string().describe(
    "The service principal ID of the system assigned identity. This property will only be provided for a system assigned identity.",
  ).nullish(),
  "tenantId": z.string().describe(
    "The tenant ID of the system assigned identity. This property will only be provided for a system assigned identity.",
  ).nullish(),
  "type": z.string().describe(
    "The type of managed identity assigned to this resource.",
  ).nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentity.nullable().nullable(),
  ).describe("The identities assigned to this resource by the user.").nullish(),
});

const Sli = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Name of the SLI that is given by the user.")
    .nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": SliResource.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
  "identity": ManagedServiceIdentity.describe(
    "The managed service identities assigned to this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": SliResourceCreate.nullish(),
  "identity": ManagedServiceIdentityCreate.nullish(),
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
  "serviceGroupName": z.string().describe("Path parameter serviceGroupName.")
    .optional(),
  "name": z.string().describe("Name of the sli (path parameter sliName).")
    .optional(),
  "properties": SliResourceInput.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
  "identity": ManagedServiceIdentityInput.describe(
    "The managed service identities assigned to this resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Monitor/slis. Registered at `@swamp/azure/monitor/sli`. */
export const model = {
  type: "@swamp/azure/monitor/sli",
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
      description: "Microsoft.Monitor/slis as last read from Azure",
      schema: Sli,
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
      description: "A sli found by list, named from its ARM ID",
      schema: Sli,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the sli, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets an SLI resource.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the sli is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Deletes an SLI resource.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List sli resources; each is stored as an item named from its ARM ID. Operations: listByParent.",
      arguments: z.object({
        listOperation: z.enum(["listByParent"]).default("listByParent")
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
