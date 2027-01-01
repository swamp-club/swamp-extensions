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

// Auto-generated extension model for @swamp/azure/monitor/provider
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Monitor operations with no resource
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
  "sliSignalPreview": {
    "verb": "POST",
    "path":
      "/providers/Microsoft.Management/serviceGroups/{serviceGroupName}/providers/Microsoft.Monitor/sliSignalPreview",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "previewType",
        "wire": "previewType",
      },
      {
        "arg": "evaluationType",
        "wire": "evaluationType",
      },
      {
        "arg": "baselineProperties",
        "wire": "baselineProperties",
      },
      {
        "arg": "windowUptimeCriteria",
        "wire": "windowUptimeCriteria",
      },
      {
        "arg": "signals",
        "wire": "signals",
      },
      {
        "arg": "goodSignals",
        "wire": "goodSignals",
      },
      {
        "arg": "totalSignals",
        "wire": "totalSignals",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-03-01-preview",
    ],
    "pathArgs": {
      "serviceGroupName": "serviceGroupName",
    },
  },
};

/** One descriptor per method: the provider and the type its path names. */
const RES: Record<string, ResourceDescriptor> = {
  "sliSignalPreview": {
    "provider": "Microsoft.Monitor",
    "resourceType": "sliSignalPreview",
    "instancePath": "/providers/Microsoft.Monitor/provider",
    "pathParams": {},
    "knownApiVersions": [
      "2025-03-01-preview",
    ],
    "fieldVersions": [],
  },
};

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

const WindowUptimeCriteriaInput = z.object({
  "target": z.number().describe("Threshold value used to determine uptime."),
  "comparator": z.string().describe(
    "Comparison operator used for uptime evaluation. Known values: lt, gt, lte, gte.",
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

const GlobalArgsSchema = z.object({
  accessToken: z.string().meta({ sensitive: true }).describe(
    "ARM bearer token; overrides AZURE_ACCESS_TOKEN. Wire with a vault.get(...) expression.",
  ).optional(),
  endpoint: z.string().describe(
    "ARM endpoint; selects the cloud and so the API version. Defaults to AZURE_ARM_ENDPOINT, AZURE_RESOURCE_MANAGER_ENDPOINT, then https://management.azure.com.",
  ).optional(),
});

/** Swamp extension model for Microsoft.Monitor operations. Registered at `@swamp/azure/monitor/provider`. */
export const model = {
  type: "@swamp/azure/monitor/provider",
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
    "sliSignalPreview": {
      description: "Returns preview data for the signal.",
      arguments: z.object({
        "serviceGroupName": z.string().describe(
          "Path parameter serviceGroupName.",
        ),
        "previewType": z.string().describe(
          "The preview type for the signal preview operation. Known values: GoodSignal, TotalSignal, Signal, Slo.",
        ).nullish(),
        "evaluationType": z.string().describe(
          "Determines how the SLI is evaluated—either based on request counts or time windows. Known values: WindowBased, RequestBased.",
        ).nullish(),
        "baselineProperties": BaselinePropertiesInput.describe(
          "Defines the SLO baseline associated with the SLI.",
        ).nullish(),
        "windowUptimeCriteria": WindowUptimeCriteriaInput.describe(
          "Defines the uptime criteria for window-based SLIs.",
        ).nullish(),
        "signals": SignalInput.describe(
          "Signals used for window-based SLI calculations.",
        ).nullish(),
        "goodSignals": SignalInput.describe(
          "Represents good signals used in request-based SLI calculations.",
        ).nullish(),
        "totalSignals": SignalInput.describe(
          "Represents total signals used in request-based SLI calculations.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["sliSignalPreview"],
          OPS["sliSignalPreview"],
          "sliSignalPreview",
          args,
          false,
        ),
    },
  },
};
