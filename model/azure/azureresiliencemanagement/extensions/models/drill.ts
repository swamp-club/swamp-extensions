// Copyright (C) 2026 Elder Swamp Club, Inc.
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

// Auto-generated extension model for @swamp/azure/azureresiliencemanagement/drill
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.AzureResilienceManagement/drills.
 *
 * Drill resource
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
  patchResource,
  readState,
  type ResourceDescriptor,
  runAction,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/providers/Microsoft.Management/serviceGroups/{serviceGroupName}/providers/Microsoft.AzureResilienceManagement/drills/{drillName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-12-31-preview",
      "2026-12-30-preview",
      "2026-11-30-preview",
      "2026-10-31-preview",
      "2026-10-01",
      "2026-09-30-preview",
      "2026-08-31-preview",
      "2026-06-01-preview",
      "2026-04-01-preview",
      "2026-03-01-preview",
      "2025-02-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.Management/serviceGroups/{serviceGroupName}/providers/Microsoft.AzureResilienceManagement/drills/{drillName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-12-31-preview",
      "2026-12-30-preview",
      "2026-11-30-preview",
      "2026-10-31-preview",
      "2026-10-01",
      "2026-09-30-preview",
      "2026-08-31-preview",
      "2026-06-01-preview",
      "2026-04-01-preview",
      "2026-03-01-preview",
      "2025-02-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/providers/Microsoft.Management/serviceGroups/{serviceGroupName}/providers/Microsoft.AzureResilienceManagement/drills/{drillName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-12-31-preview",
      "2026-12-30-preview",
      "2026-11-30-preview",
      "2026-10-31-preview",
      "2026-10-01",
      "2026-09-30-preview",
      "2026-08-31-preview",
      "2026-06-01-preview",
      "2026-04-01-preview",
      "2026-03-01-preview",
      "2025-02-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/providers/Microsoft.Management/serviceGroups/{serviceGroupName}/providers/Microsoft.AzureResilienceManagement/drills/{drillName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-12-31-preview",
      "2026-12-30-preview",
      "2026-11-30-preview",
      "2026-10-31-preview",
      "2026-10-01",
      "2026-09-30-preview",
      "2026-08-31-preview",
      "2026-06-01-preview",
      "2026-04-01-preview",
      "2026-03-01-preview",
      "2025-02-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.Management/serviceGroups/{serviceGroupName}/providers/Microsoft.AzureResilienceManagement/drills",
    "lro": false,
    "query": [
      {
        "arg": "$skipToken",
        "wire": "$skipToken",
      },
      {
        "arg": "$top",
        "wire": "$top",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-12-31-preview",
      "2026-12-30-preview",
      "2026-11-30-preview",
      "2026-10-31-preview",
      "2026-10-01",
      "2026-09-30-preview",
      "2026-08-31-preview",
      "2026-06-01-preview",
      "2026-04-01-preview",
      "2026-03-01-preview",
      "2025-02-01-preview",
    ],
  },
  "list:drillsList": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.Management/serviceGroups/{serviceGroupName}/providers/Microsoft.AzureResilienceManagement/drills",
    "lro": false,
    "query": [
      {
        "arg": "$skipToken",
        "wire": "$skipToken",
      },
      {
        "arg": "$top",
        "wire": "$top",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-12-31-preview",
      "2026-12-30-preview",
      "2026-11-30-preview",
      "2026-10-31-preview",
      "2026-10-01",
      "2026-09-30-preview",
      "2026-08-31-preview",
      "2026-06-01-preview",
      "2026-04-01-preview",
      "2026-03-01-preview",
      "2025-02-01-preview",
    ],
  },
  "validateForExecution": {
    "verb": "POST",
    "path":
      "/providers/Microsoft.Management/serviceGroups/{serviceGroupName}/providers/Microsoft.AzureResilienceManagement/drills/{drillName}/validateForExecution",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "validateForExecutionProperties",
        "wire": "validateForExecutionProperties",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-12-31-preview",
      "2026-12-30-preview",
      "2026-11-30-preview",
      "2026-10-31-preview",
      "2026-10-01",
      "2026-09-30-preview",
      "2026-08-31-preview",
      "2026-06-01-preview",
      "2026-04-01-preview",
      "2026-03-01-preview",
    ],
    "headers": [
      {
        "arg": "operation-id",
        "wire": "operation-id",
      },
    ],
  },
  "start": {
    "verb": "POST",
    "path":
      "/providers/Microsoft.Management/serviceGroups/{serviceGroupName}/providers/Microsoft.AzureResilienceManagement/drills/{drillName}/start",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "mode",
        "wire": "mode",
      },
      {
        "arg": "recoveryPlanInputs",
        "wire": "recoveryPlanInputs",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-12-31-preview",
      "2026-12-30-preview",
      "2026-11-30-preview",
      "2026-10-31-preview",
      "2026-10-01",
      "2026-09-30-preview",
      "2026-08-31-preview",
      "2026-06-01-preview",
      "2026-04-01-preview",
      "2026-03-01-preview",
      "2025-02-01-preview",
    ],
    "headers": [
      {
        "arg": "operation-id",
        "wire": "operation-id",
      },
    ],
  },
  "end": {
    "verb": "POST",
    "path":
      "/providers/Microsoft.Management/serviceGroups/{serviceGroupName}/providers/Microsoft.AzureResilienceManagement/drills/{drillName}/end",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "attestation",
        "wire": "attestation",
      },
      {
        "arg": "attestationNotes",
        "wire": "attestationNotes",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-12-31-preview",
      "2026-12-30-preview",
      "2026-11-30-preview",
      "2026-10-31-preview",
      "2026-10-01",
      "2026-09-30-preview",
      "2026-08-31-preview",
      "2026-06-01-preview",
      "2026-04-01-preview",
      "2026-03-01-preview",
      "2025-02-01-preview",
    ],
    "headers": [
      {
        "arg": "operation-id",
        "wire": "operation-id",
      },
    ],
  },
  "addOrUpdateResources": {
    "verb": "POST",
    "path":
      "/providers/Microsoft.Management/serviceGroups/{serviceGroupName}/providers/Microsoft.AzureResilienceManagement/drills/{drillName}/addOrUpdateResources",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "faultDurationInMin",
        "wire": "faultDurationInMin",
      },
      {
        "arg": "resourceLists",
        "wire": "resourceLists",
      },
      {
        "arg": "forceInclusionAndUpdate",
        "wire": "forceInclusionAndUpdate",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-12-31-preview",
      "2026-12-30-preview",
      "2026-11-30-preview",
      "2026-10-31-preview",
      "2026-10-01",
      "2026-09-30-preview",
      "2026-08-31-preview",
      "2026-06-01-preview",
      "2026-04-01-preview",
      "2026-03-01-preview",
      "2025-02-01-preview",
    ],
    "headers": [
      {
        "arg": "operation-id",
        "wire": "operation-id",
      },
    ],
  },
  "refreshReadinessState": {
    "verb": "POST",
    "path":
      "/providers/Microsoft.Management/serviceGroups/{serviceGroupName}/providers/Microsoft.AzureResilienceManagement/drills/{drillName}/refreshReadinessState",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-03-01-preview",
      "2025-02-01-preview",
    ],
    "headers": [
      {
        "arg": "operation-id",
        "wire": "operation-id",
      },
    ],
  },
  "resyncReadinessCheck": {
    "verb": "POST",
    "path":
      "/providers/Microsoft.Management/serviceGroups/{serviceGroupName}/providers/Microsoft.AzureResilienceManagement/drills/{drillName}/resyncReadinessCheck",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-12-31-preview",
      "2026-12-30-preview",
      "2026-11-30-preview",
      "2026-10-31-preview",
      "2026-10-01",
      "2026-09-30-preview",
      "2026-08-31-preview",
      "2026-06-01-preview",
      "2026-04-01-preview",
      "2026-03-01-preview",
    ],
    "headers": [
      {
        "arg": "operation-id",
        "wire": "operation-id",
      },
    ],
  },
  "drillsValidateForExecution": {
    "verb": "POST",
    "path":
      "/providers/Microsoft.Management/serviceGroups/{serviceGroupName}/providers/Microsoft.AzureResilienceManagement/drills/{drillName}/validateForExecution",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "validateForExecutionProperties",
        "wire": "validateForExecutionProperties",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-12-31-preview",
      "2026-12-30-preview",
      "2026-11-30-preview",
      "2026-10-31-preview",
      "2026-10-01",
      "2026-09-30-preview",
      "2026-08-31-preview",
      "2026-06-01-preview",
      "2026-04-01-preview",
      "2026-03-01-preview",
    ],
    "headers": [
      {
        "arg": "operation-id",
        "wire": "operation-id",
      },
    ],
  },
  "drillsStart": {
    "verb": "POST",
    "path":
      "/providers/Microsoft.Management/serviceGroups/{serviceGroupName}/providers/Microsoft.AzureResilienceManagement/drills/{drillName}/start",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "mode",
        "wire": "mode",
      },
      {
        "arg": "recoveryPlanInputs",
        "wire": "recoveryPlanInputs",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-12-31-preview",
      "2026-12-30-preview",
      "2026-11-30-preview",
      "2026-10-31-preview",
      "2026-10-01",
      "2026-09-30-preview",
      "2026-08-31-preview",
      "2026-06-01-preview",
      "2026-04-01-preview",
      "2026-03-01-preview",
      "2025-02-01-preview",
    ],
    "headers": [
      {
        "arg": "operation-id",
        "wire": "operation-id",
      },
    ],
  },
  "drillsEnd": {
    "verb": "POST",
    "path":
      "/providers/Microsoft.Management/serviceGroups/{serviceGroupName}/providers/Microsoft.AzureResilienceManagement/drills/{drillName}/end",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "attestation",
        "wire": "attestation",
      },
      {
        "arg": "attestationNotes",
        "wire": "attestationNotes",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-12-31-preview",
      "2026-12-30-preview",
      "2026-11-30-preview",
      "2026-10-31-preview",
      "2026-10-01",
      "2026-09-30-preview",
      "2026-08-31-preview",
      "2026-06-01-preview",
      "2026-04-01-preview",
      "2026-03-01-preview",
      "2025-02-01-preview",
    ],
    "headers": [
      {
        "arg": "operation-id",
        "wire": "operation-id",
      },
    ],
  },
  "drillsAddOrUpdateResources": {
    "verb": "POST",
    "path":
      "/providers/Microsoft.Management/serviceGroups/{serviceGroupName}/providers/Microsoft.AzureResilienceManagement/drills/{drillName}/addOrUpdateResources",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "faultDurationInMin",
        "wire": "faultDurationInMin",
      },
      {
        "arg": "resourceLists",
        "wire": "resourceLists",
      },
      {
        "arg": "forceInclusionAndUpdate",
        "wire": "forceInclusionAndUpdate",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-12-31-preview",
      "2026-12-30-preview",
      "2026-11-30-preview",
      "2026-10-31-preview",
      "2026-10-01",
      "2026-09-30-preview",
      "2026-08-31-preview",
      "2026-06-01-preview",
      "2026-04-01-preview",
      "2026-03-01-preview",
      "2025-02-01-preview",
    ],
    "headers": [
      {
        "arg": "operation-id",
        "wire": "operation-id",
      },
    ],
  },
  "drillsResyncReadinessCheck": {
    "verb": "POST",
    "path":
      "/providers/Microsoft.Management/serviceGroups/{serviceGroupName}/providers/Microsoft.AzureResilienceManagement/drills/{drillName}/resyncReadinessCheck",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-12-31-preview",
      "2026-12-30-preview",
      "2026-11-30-preview",
      "2026-10-31-preview",
      "2026-10-01",
      "2026-09-30-preview",
      "2026-08-31-preview",
      "2026-06-01-preview",
      "2026-04-01-preview",
      "2026-03-01-preview",
    ],
    "headers": [
      {
        "arg": "operation-id",
        "wire": "operation-id",
      },
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.AzureResilienceManagement",
    "resourceType": "drills",
    "instancePath":
      "/providers/Microsoft.Management/serviceGroups/{serviceGroupName}/providers/Microsoft.AzureResilienceManagement/drills/{drillName}",
    "pathParams": {
      "serviceGroupName": "serviceGroupName",
      "drillName": "name",
    },
    "knownApiVersions": [
      "2026-12-31-preview",
      "2026-12-30-preview",
      "2026-11-30-preview",
      "2026-10-31-preview",
      "2026-10-01",
      "2026-09-30-preview",
      "2026-08-31-preview",
      "2026-06-01-preview",
      "2026-04-01-preview",
      "2026-03-01-preview",
      "2025-02-01-preview",
    ],
    "fieldVersions": [
      [
        "properties.metricsProperties",
        null,
        "2026-10-01",
      ],
      [
        "properties.healthModelProperties",
        null,
        "2026-10-01",
      ],
      [
        "properties.goalAssignmentProperties",
        "2026-10-01",
        null,
      ],
      [
        "properties.drillAssetProperties",
        "2026-10-01",
        null,
      ],
      [
        "properties.drillAssetProperties.subscription",
        "2026-10-01",
        null,
      ],
      [
        "properties.drillAssetProperties.region",
        "2026-10-01",
        null,
      ],
      [
        "properties.drillAssetProperties.resourceGroup",
        "2026-10-01",
        null,
      ],
      [
        "properties.chaosResourceProperties",
        "2026-10-01",
        null,
      ],
      [
        "properties.chaosResourceProperties.identity",
        "2026-10-01",
        null,
      ],
      [
        "properties.chaosResourceProperties.chaosResourceIdentityForFaults",
        "2026-10-01",
        null,
      ],
      [
        "properties.chaosExperimentProperties",
        null,
        "2026-10-01",
      ],
      [
        "properties.monitoringProperties",
        "2026-10-01",
        null,
      ],
      [
        "properties.monitoringProperties.identity",
        "2026-10-01",
        null,
      ],
      [
        "properties.healthModelMonitoringProperties",
        "2026-10-01",
        null,
      ],
      [
        "properties.healthModelMonitoringProperties.discoveryRuleId",
        null,
        "2026-10-01",
      ],
      [
        "properties.healthModelMonitoringProperties.healthModelId",
        "2026-10-01",
        null,
      ],
      [
        "properties.sliMonitoringProperties",
        "2026-10-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const AssociatedIdentityInput: z.ZodType = z.object({
  "type": z.string().describe(
    "Identity type linked with the resource Known values: None, SystemAssigned, UserAssigned, SystemAssigned,UserAssigned, SystemAssigned, UserAssigned.",
  ),
  "userAssignedIdentity": z.string().describe(
    "User assigned identity id linked with the resource",
  ).nullish(),
});

const MetricsToTrackInput: z.ZodType = z.object({
  "metricName": z.string().describe("Name of the metric."),
  "metricId": z.string().describe("Full url of the metric."),
  "destinationAmwAccountUrl": z.string().describe(
    "Destination AMW account where the time-series data of the metric lives.",
  ),
});

const MetricsPropertiesOfDrillInput: z.ZodType = z.object({
  "identity": AssociatedIdentityInput.describe(
    "Identity to use for metrics operations.",
  ),
  "metricsToTrack": z.array(MetricsToTrackInput).describe(
    "Metrics associated with this Drill. These will be tracked through the Drill Run.",
  ),
});

const HealthModelPropertiesOfDrillInput: z.ZodType = z.object({
  "identity": AssociatedIdentityInput.describe(
    "Identity to use for Health Model operations.",
  ),
  "healthModelId": z.string().describe("Full ARM Id of the Health Model."),
});

const RecoveryPlanPropertiesOfDrillInput: z.ZodType = z.object({
  "identity": AssociatedIdentityInput.describe(
    "Identity to use for RecoveryPlan operations.",
  ),
});

const GoalAssignmentPropertiesOfDrillInput: z.ZodType = z.object({
  "identity": AssociatedIdentityInput.describe(
    "Identity to use for goal assignment operations.",
  ),
});

const AssetPropertiesOfDrillInput: z.ZodType = z.object({
  "subscription": z.string().describe(
    "Subscription where Drill's internal resources will be created.",
  ),
  "region": z.string().describe(
    "Region where Drill's internal resources will be created.",
  ),
  "resourceGroup": z.string().describe(
    "Resource group where Drill's internal resources will be created. If not specified, defaults to 'AzureResilienceManagementDrills'. This value is immutable after drill creation. Set at create; cannot change.",
  ).nullish(),
});

const ChaosResourcePropertiesOfDrillInput: z.ZodType = z.object({
  "identity": AssociatedIdentityInput.describe(
    "Identity to use for Chaos Resource operations.",
  ),
  "chaosResourceIdentityForFaults": AssociatedIdentityInput.describe(
    "Identity to be used by the Chaos Resource for invoking faults on resources.",
  ),
});

const ChaosExperimentPropertiesOfDrillInput: z.ZodType = z.object({
  "subscription": z.string().describe(
    "Subscription for chaosExperiment resource.",
  ).nullish(),
  "region": z.string().describe("Region for chaosExperiment resource.")
    .nullish(),
  "identity": AssociatedIdentityInput.describe(
    "Identity to use for Chaos Experiment operations.",
  ).nullish(),
  "chaosExperimentIdentityForFaults": AssociatedIdentityInput.describe(
    "Identity to be used by the Chaos Experiment for invoking faults on resources.",
  ).nullish(),
});

const MonitoringPropertiesOfDrillInput: z.ZodType = z.object({
  "identity": AssociatedIdentityInput.describe(
    "Identity to use for Drill monitoring operations.",
  ).nullish(),
});

const HealthModelMonitoringPropertiesInput: z.ZodType = z.object({
  "identity": AssociatedIdentityInput.describe(
    "Identity that the Drill uses to read the Azure Health Model. The Drill is granted Reader on the Health Model for this identity.",
  ),
  "discoveryRuleId": z.string().describe(
    "Full ARM Id of the discovery rule inside the Azure Health Model. The parent Health Model is derived from this Id; it is the only identifier accepted on the wire.",
  ),
  "healthModelId": z.string().describe(
    "Full ARM Id of the Azure Health Model selected for Drill monitoring.",
  ),
});

const SliSelectionInput: z.ZodType = z.object({
  "sliId": z.string().describe("Full ARM Id of the SLI."),
  "type": z.string().describe(
    "User-declared category of the SLI. Must be unique across the selected SLIs. Known values: Availability, Latency.",
  ),
});

const SliMonitoringPropertiesInput: z.ZodType = z.object({
  "identity": AssociatedIdentityInput.describe(
    "Identity that the Drill uses to read evaluated SLI results from each SLI's destination Azure Monitor Workspace. The Drill is granted Monitoring Reader on every destination AMW of every selected SLI for this identity.",
  ),
  "slis": z.array(SliSelectionInput).describe(
    "The SLIs selected for Drill monitoring. Maximum of two entries: at most one Availability and one Latency. Duplicate types or duplicate SLI Ids are rejected.",
  ),
});

const DrillPropertiesInput: z.ZodType = z.looseObject({
  "metricsProperties": MetricsPropertiesOfDrillInput.describe(
    "Metric properties.",
  ).nullish(),
  "healthModelProperties": HealthModelPropertiesOfDrillInput.describe(
    "HealthModel properties.",
  ).nullish(),
  "recoveryPlanProperties": RecoveryPlanPropertiesOfDrillInput.describe(
    "ROPlan properties.",
  ).nullish(),
  "goalAssignmentProperties": GoalAssignmentPropertiesOfDrillInput.describe(
    "Goal Assignment properties.",
  ).nullish(),
  "drillAssetProperties": AssetPropertiesOfDrillInput.describe(
    "Properties for internal resources that are created for the Drill.",
  ).nullish(),
  "chaosResourceProperties": ChaosResourcePropertiesOfDrillInput.describe(
    "Chaos Resource properties.",
  ).nullish(),
  "chaosExperimentProperties": ChaosExperimentPropertiesOfDrillInput.describe(
    "Chaos Experiment properties.",
  ).nullish(),
  "rbacSetupMode": z.string().describe(
    "RBAC setup mode. Known values: AutomatedCustomRole, AutomatedBuiltinRoles, Manual.",
  ).nullish(),
  "drillType": z.string().describe(
    "The discriminator for the Drill object hierarchy. Known values: Zonal, Regional. Set at create; cannot change.",
  ),
  "monitoringProperties": MonitoringPropertiesOfDrillInput.describe(
    "Monitoring properties of the Drill.",
  ).nullish(),
  "healthModelMonitoringProperties": HealthModelMonitoringPropertiesInput
    .describe("Azure Health Model monitoring properties of the Drill.")
    .nullish(),
  "sliMonitoringProperties": SliMonitoringPropertiesInput.describe(
    "SLI monitoring properties of the Drill.",
  ).nullish(),
});

const UserAssignedIdentityInput: z.ZodType = z.object({});

const ManagedServiceIdentityInput: z.ZodType = z.object({
  "type": z.string().describe(
    "The type of managed identity assigned to this resource. Known values: None, SystemAssigned, UserAssigned, SystemAssigned,UserAssigned, SystemAssigned, UserAssigned.",
  ),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityInput.nullable().nullable(),
  ).describe("The identities assigned to this resource by the user.").nullish(),
});

const AssociatedIdentityCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentity": z.string().nullish(),
});

const MetricsToTrackCreate: z.ZodType = z.object({
  "metricName": z.string().nullish(),
  "metricId": z.string().nullish(),
  "destinationAmwAccountUrl": z.string().nullish(),
});

const MetricsPropertiesOfDrillCreate: z.ZodType = z.object({
  "identity": AssociatedIdentityCreate.nullish(),
  "metricsToTrack": z.array(MetricsToTrackCreate).nullish(),
});

const HealthModelPropertiesOfDrillCreate: z.ZodType = z.object({
  "identity": AssociatedIdentityCreate.nullish(),
  "healthModelId": z.string().nullish(),
});

const RecoveryPlanPropertiesOfDrillCreate: z.ZodType = z.object({
  "identity": AssociatedIdentityCreate.nullish(),
});

const GoalAssignmentPropertiesOfDrillCreate: z.ZodType = z.object({
  "identity": AssociatedIdentityCreate.nullish(),
});

const AssetPropertiesOfDrillCreate: z.ZodType = z.object({
  "subscription": z.string().nullish(),
  "region": z.string().nullish(),
  "resourceGroup": z.string().nullish(),
});

const ChaosResourcePropertiesOfDrillCreate: z.ZodType = z.object({
  "identity": AssociatedIdentityCreate.nullish(),
  "chaosResourceIdentityForFaults": AssociatedIdentityCreate.nullish(),
});

const ChaosExperimentPropertiesOfDrillCreate: z.ZodType = z.object({
  "subscription": z.string().nullish(),
  "region": z.string().nullish(),
  "identity": AssociatedIdentityCreate.nullish(),
  "chaosExperimentIdentityForFaults": AssociatedIdentityCreate.nullish(),
});

const MonitoringPropertiesOfDrillCreate: z.ZodType = z.object({
  "identity": AssociatedIdentityCreate.nullish(),
});

const HealthModelMonitoringPropertiesCreate: z.ZodType = z.object({
  "identity": AssociatedIdentityCreate.nullish(),
  "discoveryRuleId": z.string().nullish(),
  "healthModelId": z.string().nullish(),
});

const SliSelectionCreate: z.ZodType = z.object({
  "sliId": z.string().nullish(),
  "type": z.string().nullish(),
});

const SliMonitoringPropertiesCreate: z.ZodType = z.object({
  "identity": AssociatedIdentityCreate.nullish(),
  "slis": z.array(SliSelectionCreate).nullish(),
});

const ZonalDrillPropertiesCreate: z.ZodType = z.object({
  "metricsProperties": MetricsPropertiesOfDrillCreate.nullish(),
  "healthModelProperties": HealthModelPropertiesOfDrillCreate.nullish(),
  "recoveryPlanProperties": RecoveryPlanPropertiesOfDrillCreate.nullish(),
  "goalAssignmentProperties": GoalAssignmentPropertiesOfDrillCreate.nullish(),
  "drillAssetProperties": AssetPropertiesOfDrillCreate.nullish(),
  "chaosResourceProperties": ChaosResourcePropertiesOfDrillCreate.nullish(),
  "chaosExperimentProperties": ChaosExperimentPropertiesOfDrillCreate.nullish(),
  "rbacSetupMode": z.string().nullish(),
  "drillType": z.literal("Zonal"),
  "monitoringProperties": MonitoringPropertiesOfDrillCreate.nullish(),
  "healthModelMonitoringProperties": HealthModelMonitoringPropertiesCreate
    .nullish(),
  "sliMonitoringProperties": SliMonitoringPropertiesCreate.nullish(),
});

const RegionalDrillPropertiesCreate: z.ZodType = z.object({
  "metricsProperties": MetricsPropertiesOfDrillCreate.nullish(),
  "healthModelProperties": HealthModelPropertiesOfDrillCreate.nullish(),
  "recoveryPlanProperties": RecoveryPlanPropertiesOfDrillCreate.nullish(),
  "goalAssignmentProperties": GoalAssignmentPropertiesOfDrillCreate.nullish(),
  "drillAssetProperties": AssetPropertiesOfDrillCreate.nullish(),
  "chaosResourceProperties": ChaosResourcePropertiesOfDrillCreate.nullish(),
  "chaosExperimentProperties": ChaosExperimentPropertiesOfDrillCreate.nullish(),
  "rbacSetupMode": z.string().nullish(),
  "drillType": z.literal("Regional"),
  "monitoringProperties": MonitoringPropertiesOfDrillCreate.nullish(),
  "healthModelMonitoringProperties": HealthModelMonitoringPropertiesCreate
    .nullish(),
  "sliMonitoringProperties": SliMonitoringPropertiesCreate.nullish(),
});

const DrillPropertiesCreate: z.ZodType = z.union([
  ZonalDrillPropertiesCreate,
  RegionalDrillPropertiesCreate,
  z.object({
    "metricsProperties": MetricsPropertiesOfDrillCreate.nullish(),
    "healthModelProperties": HealthModelPropertiesOfDrillCreate.nullish(),
    "recoveryPlanProperties": RecoveryPlanPropertiesOfDrillCreate.nullish(),
    "goalAssignmentProperties": GoalAssignmentPropertiesOfDrillCreate.nullish(),
    "drillAssetProperties": AssetPropertiesOfDrillCreate.nullish(),
    "chaosResourceProperties": ChaosResourcePropertiesOfDrillCreate.nullish(),
    "chaosExperimentProperties": ChaosExperimentPropertiesOfDrillCreate
      .nullish(),
    "rbacSetupMode": z.string().nullish(),
    "drillType": z.string().nullish(),
    "monitoringProperties": MonitoringPropertiesOfDrillCreate.nullish(),
    "healthModelMonitoringProperties": HealthModelMonitoringPropertiesCreate
      .nullish(),
    "sliMonitoringProperties": SliMonitoringPropertiesCreate.nullish(),
  }),
]);

const UserAssignedIdentityCreate: z.ZodType = z.object({});

const ManagedServiceIdentityCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityCreate.nullable().nullable(),
  ).nullish(),
});

const UserAssignedIdentityUpdate: z.ZodType = z.object({});

const ManagedServiceIdentityUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityUpdate.nullable().nullable(),
  ).nullish(),
});

const AssociatedIdentityUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentity": z.string().nullish(),
});

const MetricsToTrackUpdate: z.ZodType = z.object({
  "metricName": z.string().nullish(),
  "metricId": z.string().nullish(),
  "destinationAmwAccountUrl": z.string().nullish(),
});

const MetricsPropertiesOfDrillUpdate: z.ZodType = z.object({
  "identity": AssociatedIdentityUpdate.nullish(),
  "metricsToTrack": z.array(MetricsToTrackUpdate).nullish(),
});

const RecoveryPlanPropertiesOfDrillUpdate: z.ZodType = z.object({
  "identity": AssociatedIdentityUpdate.nullish(),
});

const GoalAssignmentPropertiesOfDrillUpdate: z.ZodType = z.object({
  "identity": AssociatedIdentityUpdate.nullish(),
});

const AssetPropertiesOfDrillUpdate: z.ZodType = z.object({
  "subscription": z.string().nullish(),
  "region": z.string().nullish(),
});

const ChaosExperimentPropertiesOfDrillUpdate: z.ZodType = z.object({
  "subscription": z.string().nullish(),
  "region": z.string().nullish(),
  "identity": AssociatedIdentityUpdate.nullish(),
  "chaosExperimentIdentityForFaults": AssociatedIdentityUpdate.nullish(),
});

const ChaosResourcePropertiesOfDrillUpdate: z.ZodType = z.object({
  "identity": AssociatedIdentityUpdate.nullish(),
  "chaosResourceIdentityForFaults": AssociatedIdentityUpdate.nullish(),
});

const HealthModelPropertiesOfDrillUpdate: z.ZodType = z.object({
  "identity": AssociatedIdentityUpdate.nullish(),
  "healthModelId": z.string().nullish(),
});

const MonitoringPropertiesOfDrillUpdate: z.ZodType = z.object({
  "identity": AssociatedIdentityUpdate.nullish(),
});

const HealthModelMonitoringPropertiesUpdate: z.ZodType = z.object({
  "identity": AssociatedIdentityUpdate.nullish(),
  "discoveryRuleId": z.string().nullish(),
  "healthModelId": z.string().nullish(),
});

const SliSelectionUpdate: z.ZodType = z.object({
  "sliId": z.string().nullish(),
  "type": z.string().nullish(),
});

const SliMonitoringPropertiesUpdate: z.ZodType = z.object({
  "identity": AssociatedIdentityUpdate.nullish(),
  "slis": z.array(SliSelectionUpdate).nullish(),
});

const ResourceUpdateModelPropertiesUpdate: z.ZodType = z.object({
  "metricsProperties": MetricsPropertiesOfDrillUpdate.nullish(),
  "recoveryPlanProperties": RecoveryPlanPropertiesOfDrillUpdate.nullish(),
  "goalAssignmentProperties": GoalAssignmentPropertiesOfDrillUpdate.nullish(),
  "drillAssetProperties": AssetPropertiesOfDrillUpdate.nullish(),
  "chaosExperimentProperties": ChaosExperimentPropertiesOfDrillUpdate.nullish(),
  "chaosResourceProperties": ChaosResourcePropertiesOfDrillUpdate.nullish(),
  "healthModelProperties": HealthModelPropertiesOfDrillUpdate.nullish(),
  "rbacSetupMode": z.string().nullish(),
  "monitoringProperties": MonitoringPropertiesOfDrillUpdate.nullish(),
  "healthModelMonitoringProperties": HealthModelMonitoringPropertiesUpdate
    .nullable().nullish(),
  "sliMonitoringProperties": SliMonitoringPropertiesUpdate.nullable().nullish(),
});

const ValidateForExecutionPropertiesInput: z.ZodType = z.object({
  "operationName": z.string().describe(
    "Operation name for which the validation is being done. This is needed to determine the set of validations to be done for the operation. Known values: Failover, TestFailover, TestFailoverCleanup, Reprotect, FailoverReverse, ReprotectReverse.",
  ).nullish(),
  "sourceLocations": z.array(z.string()).describe(
    "Physiscal Source locations from where resources to be failed-over or faulted.",
  ).nullish(),
});

const FaultDetailsInput: z.ZodType = z.object({
  "faultUrn": z.string().describe("fault urn."),
  "faultName": z.string().describe("fault name"),
  "targetResourceId": z.string().describe(
    "ARMId of the target resource where fault will be applied. For non-NSG, same as ResourceId. For NSG, its the NSG resource and not the actual resource which is to be simulated for faulting.",
  ),
});

const CustomFaultDetailsInput: z.ZodType = z.object({
  "faultName": z.string().describe("fault name"),
  "scriptResourceId": z.string().describe(
    "ID of ARM resource used for automation (e.g. Automation runbook URL).",
  ),
});

const FaultPropertiesInput: z.ZodType = z.object({
  "overriddenDefaultFault": FaultDetailsInput.describe(
    "Override fault provided by the user.",
  ).nullish(),
  "customFault": CustomFaultDetailsInput.describe(
    "Custom Fault Details selected by user",
  ).nullish(),
});

const IncludeOrUpdateResourceInput: z.ZodType = z.object({
  "id": z.string().describe(
    "Id of the DrillResource to be included (NOT the ARM Id of the underlying resource).",
  ),
  "faultProperties": FaultPropertiesInput.describe("Fault properties.")
    .nullish(),
});

const ResourceListsInput: z.ZodType = z.object({
  "includeResources": z.array(IncludeOrUpdateResourceInput).describe(
    "Include resource",
  ).nullish(),
  "excludeResources": z.array(z.string()).describe("Excluded resource")
    .nullish(),
  "updateResources": z.array(IncludeOrUpdateResourceInput).describe(
    "Update resource",
  ).nullish(),
});

const SystemData: z.ZodType = z.looseObject({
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

const AssociatedIdentity: z.ZodType = z.looseObject({
  "type": z.string().describe("Identity type linked with the resource")
    .nullish(),
  "userAssignedIdentity": z.string().describe(
    "User assigned identity id linked with the resource",
  ).nullish(),
});

const MetricsToTrack: z.ZodType = z.looseObject({
  "metricName": z.string().describe("Name of the metric.").nullish(),
  "metricId": z.string().describe("Full url of the metric.").nullish(),
  "destinationAmwAccountUrl": z.string().describe(
    "Destination AMW account where the time-series data of the metric lives.",
  ).nullish(),
});

const MetricsPropertiesOfDrill: z.ZodType = z.looseObject({
  "identity": AssociatedIdentity.describe(
    "Identity to use for metrics operations.",
  ).nullish(),
  "metricsToTrack": z.array(MetricsToTrack).describe(
    "Metrics associated with this Drill. These will be tracked through the Drill Run.",
  ).nullish(),
});

const HealthModelPropertiesOfDrill: z.ZodType = z.looseObject({
  "identity": AssociatedIdentity.describe(
    "Identity to use for Health Model operations.",
  ).nullish(),
  "healthModelId": z.string().describe("Full ARM Id of the Health Model.")
    .nullish(),
});

const RecoveryPlanPropertiesOfDrill: z.ZodType = z.looseObject({
  "identity": AssociatedIdentity.describe(
    "Identity to use for RecoveryPlan operations.",
  ).nullish(),
  "recoveryPlanId": z.string().describe(
    "Recovery Orchestration plan associated with this Drill.",
  ).nullish(),
  "recoveryPlanResourceExcludedCount": z.number().int().describe(
    "Excluded resource count in RecoveryPlan.",
  ).nullish(),
});

const GoalAssignmentPropertiesOfDrill: z.ZodType = z.looseObject({
  "identity": AssociatedIdentity.describe(
    "Identity to use for goal assignment operations.",
  ).nullish(),
  "goalAssignmentId": z.string().describe("Goal assignment id.").nullish(),
});

const AssetPropertiesOfDrill: z.ZodType = z.looseObject({
  "subscription": z.string().describe(
    "Subscription where Drill's internal resources will be created.",
  ).nullish(),
  "region": z.string().describe(
    "Region where Drill's internal resources will be created.",
  ).nullish(),
  "resourceGroup": z.string().describe(
    "Resource group where Drill's internal resources will be created. If not specified, defaults to 'AzureResilienceManagementDrills'. This value is immutable after drill creation.",
  ).nullish(),
});

const ChaosResourcePropertiesOfDrill: z.ZodType = z.looseObject({
  "identity": AssociatedIdentity.describe(
    "Identity to use for Chaos Resource operations.",
  ).nullish(),
  "chaosResourceIdentityForFaults": AssociatedIdentity.describe(
    "Identity to be used by the Chaos Resource for invoking faults on resources.",
  ).nullish(),
  "chaosResourceId": z.string().describe(
    "Chaos Resource created for this Drill",
  ).nullish(),
  "faultDurationInMin": z.number().int().describe("Duration of faults.")
    .nullish(),
});

const ChaosExperimentPropertiesOfDrill: z.ZodType = z.looseObject({
  "subscription": z.string().describe(
    "Subscription for chaosExperiment resource.",
  ).nullish(),
  "region": z.string().describe("Region for chaosExperiment resource.")
    .nullish(),
  "identity": AssociatedIdentity.describe(
    "Identity to use for Chaos Experiment operations.",
  ).nullish(),
  "chaosExperimentIdentityForFaults": AssociatedIdentity.describe(
    "Identity to be used by the Chaos Experiment for invoking faults on resources.",
  ).nullish(),
  "chaosExperimentId": z.string().describe(
    "Chaos Experiment resource created for this Drill",
  ).nullish(),
  "faultDurationInMin": z.number().int().describe("Duration of faults.")
    .nullish(),
});

const ErrorDetails: z.ZodType = z.looseObject({
  "code": z.string().describe("Error code.").nullish(),
  "message": z.string().describe("Error message.").nullish(),
  "recommendations": z.array(z.string()).describe(
    "A list of recommendations to resolve the error.",
  ).nullish(),
});

const SliAttentionStatus: z.ZodType = z.looseObject({
  "sliId": z.string().describe("Full ARM Id of the SLI this status refers to.")
    .nullish(),
  "type": z.string().describe("User-declared category of the SLI.").nullish(),
  "exists": z.string().describe("Whether the selected SLI still exists.")
    .nullish(),
  "typeMatch": z.string().describe(
    "Whether the user-declared SLI type matches the SLI's actual category.",
  ).nullish(),
  "drillRbacOnDestinationAmw": z.string().describe(
    "Rolled-up RBAC state: NotSet if the Drill identity is missing Monitoring Reader on any of the SLI's destination Azure Monitor Workspaces.",
  ).nullish(),
  "rbacNeededOnDestinationAmws": z.array(z.string()).describe(
    "The destination Azure Monitor Workspaces that are still missing the Monitoring Reader grant for the Drill identity.",
  ).nullish(),
});

const AttentionReason: z.ZodType = z.looseObject({
  "drillRbacOnExperiment": z.string().describe(
    "Drill object does not have the necessary RBAC to run the chaos experiment.",
  ).nullish(),
  "rbacNeededForDrillOnExperiment": z.array(z.string()).describe(
    "Permissions needed by the Drill MSI to run the chaos experiment.",
  ).nullish(),
  "drillRbacOnChaosResource": z.string().describe(
    "Drill object does not have the necessary RBAC to run the chaos resource.",
  ).nullish(),
  "rbacNeededForDrillOnChaosResource": z.array(z.string()).describe(
    "Permissions needed by the Drill MSI to run the chaos resource.",
  ).nullish(),
  "drillRbacOnRecoveryPlan": z.string().describe(
    "Drill object does not have the necessary RBAC to run the Recovery Plan.",
  ).nullish(),
  "rbacNeededForDrillOnRecoveryPlan": z.array(z.string()).describe(
    "Permissions needed by the Drill MSI to run the Recovery Plan.",
  ).nullish(),
  "drillRbacOnAzureMonitoringWorkspace": z.string().describe(
    "Drill object does not have the necessary RBAC to read the Azure Monitoring Workspace account.",
  ).nullish(),
  "rbacNeededForDrillOnAzureMonitoringWorkspace": z.array(z.string()).describe(
    "Permissions needed by the Drill MSI to read Azure Monitoring Workspace account.",
  ).nullish(),
  "drillRbacOnSlo": z.string().describe(
    "Drill object does not have the necessary RBAC to read the SLO object.",
  ).nullish(),
  "rbacNeededForDrillOnSlo": z.array(z.string()).describe(
    "Permissions needed by the Drill MSI to read SLO object.",
  ).nullish(),
  "drillRbacOnAzureHealthModel": z.string().describe(
    "Drill object does not have the necessary RBAC to read the Azure Health Model.",
  ).nullish(),
  "rbacNeededForDrillOnAzureHealthModel": z.array(z.string()).describe(
    "Permissions needed by the Drill MSI to read Azure Health Model.",
  ).nullish(),
  "roReadiness": z.string().describe("Associated RO ready or not.").nullish(),
  "faultRbacOnTargets": z.string().describe(
    "RBAC required by Experiment MSI not setup on the target resources.",
  ).nullish(),
  "rbacOnTargetResources": z.string().describe(
    "RBAC required by Chaos Resource MSI not setup on the target resources.",
  ).nullish(),
  "runbookFaultRbacOnTargets": z.string().describe(
    "RBAC required by AutomationAccount for runbook MSI not setup on the target resources.",
  ).nullish(),
  "targets": z.string().describe(
    "One or more Target or Capability object is deleted.",
  ).nullish(),
  "chaosResource": z.string().describe(
    "Chaos resource for faulting exists or not.",
  ).nullish(),
  "chaosResourceCreationFailureReasons": z.array(z.string()).describe(
    "Reason for Chaos Resource Creation failure",
  ).nullish(),
  "recoveryPlanAndDrillResourcesState": z.string().describe(
    "Resources associated in Recovery Plan and Drill are out of sync.",
  ).nullish(),
  "serviceGroupAndDrillResourcesState": z.string().describe(
    "Resources in Service Group and Drill are out of sync.",
  ).nullish(),
  "drillUserMsi": z.string().describe(
    "User MSI associated with Drill object is deleted.",
  ).nullish(),
  "chaosExperimentUserMsi": z.string().describe(
    "User MSI associated with chaos experiment object is deleted.",
  ).nullish(),
  "chaosResourceUserMsi": z.string().describe(
    "User MSI associated with chaos resource object is deleted.",
  ).nullish(),
  "includedResourceInDrill": z.string().describe("Included resource in Drill.")
    .nullish(),
  "drillRbacOnMonitoringResources": z.string().describe(
    "Drill MSI does not have the necessary RBAC to read the Drill Monitoring resources.",
  ).nullish(),
  "drillMonitoringErrors": z.array(ErrorDetails).describe(
    "Errors related to Drill Monitoring resources.",
  ).nullish(),
  "drillMonitoringResources": z.string().describe(
    "Monitoring Resources created for Drill",
  ).nullish(),
  "monitoringRbacOnDrillResources": z.string().describe(
    "Monitoring RBAC required by Drill MSI not setup on the target resources.",
  ).nullish(),
  "rbacNeededForDrillOnDrillMonitoringResources": z.array(z.string()).describe(
    "Permissions needed by the Drill MSI to Upload service group health data for monitoring.",
  ).nullish(),
  "rbacNeededForDrillOnDrillResources": z.array(z.string()).describe(
    "Permissions needed by the Drill MSI to read health metrics data for resources in service group.",
  ).nullish(),
  "missingRequiredResourceProviders": z.array(z.string()).describe(
    "List of required required Azure resource providers that are not registered in the subscription specified for chaos resource.",
  ).nullish(),
  "monitoringSourceNotConfigured": z.boolean().describe(
    "Neither an Azure Health Model nor an SLI is configured for the Drill. Execution is blocked until a monitoring source is configured.",
  ).nullish(),
  "healthModelExists": z.string().describe(
    "Whether the selected Azure Health Model still exists.",
  ).nullish(),
  "discoveryRuleExists": z.string().describe(
    "Whether the selected discovery rule still exists.",
  ).nullish(),
  "drillRbacOnHealthModel": z.string().describe(
    "Whether the Drill identity has the necessary RBAC (Reader) to read the selected Azure Health Model.",
  ).nullish(),
  "rbacNeededForDrillOnHealthModel": z.array(z.string()).describe(
    "Permissions needed by the Drill identity to read the selected Azure Health Model.",
  ).nullish(),
  "drillRbacOnSli": z.string().describe(
    "Rolled-up RBAC state: NotSet if the Drill identity is missing the necessary RBAC to read any selected SLI.",
  ).nullish(),
  "sliAttentionStatuses": z.array(SliAttentionStatus).describe(
    "Per-SLI attention status for each SLI selected for Drill monitoring.",
  ).nullish(),
  "drillRbacOnGoalAssignment": z.string().describe(
    "Drill object does not have the necessary RBAC on Goal Assignment.",
  ).nullish(),
  "rbacNeededForDrillOnGoalAssignment": z.array(z.string()).describe(
    "Permissions needed by the Drill MSI on Goal Assignment.",
  ).nullish(),
  "goalAssignment": z.string().describe("Goal Assignment not present.")
    .nullish(),
  "recoveryPlan": z.string().describe("Recovery plan not present.").nullish(),
  "healthModelAssociatedWithServiceGroup": z.string().describe(
    "Indicates whether any entity in the selected Azure Health Model references the Drill Service Group through properties.signalGroups.azureResource.azureResourceId.",
  ).nullish(),
});

const SystemMetadata: z.ZodType = z.looseObject({
  "initialConfig": z.string().describe(
    "Indicates if the Initial system configuration of the Drill is complete or not.",
  ).nullish(),
  "resourceTypeCategories": z.array(z.string()).describe(
    "An indication whether a intrested resource type is present in drill resource.",
  ).nullish(),
});

const LastRunProperties: z.ZodType = z.looseObject({
  "lastRunTime": z.string().describe("Timestamp of the last run of this Drill.")
    .nullish(),
  "lastRunState": z.string().describe("Status of the last run of this Drill.")
    .nullish(),
  "lastRunDuration": z.string().describe(
    "Timespan of the last run of this Drill.",
  ).nullish(),
  "lastRunAttestation": z.string().describe(
    "Attestation state of the last run of this Drill.",
  ).nullish(),
  "lastRunRecoveryTimeActual": z.string().describe(
    "Actual recovery time of the last run of this Drill.",
  ).nullish(),
});

const MoboBrokerResource: z.ZodType = z.looseObject({
  "id": z.string().describe(
    "The fully qualified resource ID of the MoboBroker resource.\nExample: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}`",
  ).nullish(),
});

const ManagedOnBehalfOfConfiguration: z.ZodType = z.looseObject({
  "moboBrokerResources": z.array(MoboBrokerResource).describe(
    "Associated MoboBrokerResources.",
  ).nullish(),
});

const MonitoringPropertiesOfDrill: z.ZodType = z.looseObject({
  "identity": AssociatedIdentity.describe(
    "Identity to use for Drill monitoring operations.",
  ).nullish(),
  "logAnalyticsWorkspaceId": z.string().describe(
    "Full ARM Id of the Log analytics workspace created by Resiliency service where health data is collected.",
  ).nullish(),
  "rawMetricsDataCollectionRuleId": z.string().describe(
    "Full ARM Id of the Data collection rule created by Resiliency service which will route data for RAW health data for service group resources.",
  ).nullish(),
  "serviceGroupMetricsDataCollectionRuleId": z.string().describe(
    "Full ARM Id of the Data collection rule created by Resiliency service which will route data for Aggregate health data of service group.",
  ).nullish(),
  "dataCollectionEndpointId": z.string().describe(
    "Full ARM Id of the Data collection endpoint created by Resiliency service which will route data for service group and its resources.",
  ).nullish(),
});

const HealthModelMonitoringProperties: z.ZodType = z.looseObject({
  "identity": AssociatedIdentity.describe(
    "Identity that the Drill uses to read the Azure Health Model. The Drill is granted Reader on the Health Model for this identity.",
  ).nullish(),
  "discoveryRuleId": z.string().describe(
    "Full ARM Id of the discovery rule inside the Azure Health Model. The parent Health Model is derived from this Id; it is the only identifier accepted on the wire.",
  ).nullish(),
  "healthModelId": z.string().describe(
    "Full ARM Id of the Azure Health Model selected for Drill monitoring.",
  ).nullish(),
});

const SliSelection: z.ZodType = z.looseObject({
  "sliId": z.string().describe("Full ARM Id of the SLI.").nullish(),
  "type": z.string().describe(
    "User-declared category of the SLI. Must be unique across the selected SLIs.",
  ).nullish(),
});

const SliMonitoringProperties: z.ZodType = z.looseObject({
  "identity": AssociatedIdentity.describe(
    "Identity that the Drill uses to read evaluated SLI results from each SLI's destination Azure Monitor Workspace. The Drill is granted Monitoring Reader on every destination AMW of every selected SLI for this identity.",
  ).nullish(),
  "slis": z.array(SliSelection).describe(
    "The SLIs selected for Drill monitoring. Maximum of two entries: at most one Availability and one Latency. Duplicate types or duplicate SLI Ids are rejected.",
  ).nullish(),
});

const ErrorAdditionalInfo: z.ZodType = z.looseObject({
  "type": z.string().describe("The additional info type.").nullish(),
  "info": z.unknown().describe("The additional info.").nullish(),
});

const ErrorDetail: z.ZodType = z.looseObject({
  "code": z.string().describe("The error code.").nullish(),
  "message": z.string().describe("The error message.").nullish(),
  "target": z.string().describe("The error target.").nullish(),
  "details": z.array(z.lazy(() => ErrorDetail)).describe("The error details.")
    .nullish(),
  "additionalInfo": z.array(ErrorAdditionalInfo).describe(
    "The error additional info.",
  ).nullish(),
});

const DrillProperties: z.ZodType = z.looseObject({
  "provisioningState": z.union([
    z.string(),
    z.literal("Provisioning"),
    z.literal("Updating"),
    z.literal("Deleting"),
    z.literal("Accepted"),
    z.literal("NeedsAttention"),
  ]).describe("Status of the last operation.").nullish(),
  "serviceGroupId": z.string().describe("Parent SG resource.").nullish(),
  "metricsProperties": MetricsPropertiesOfDrill.describe("Metric properties.")
    .nullish(),
  "healthModelProperties": HealthModelPropertiesOfDrill.describe(
    "HealthModel properties.",
  ).nullish(),
  "recoveryPlanProperties": RecoveryPlanPropertiesOfDrill.describe(
    "ROPlan properties.",
  ).nullish(),
  "goalAssignmentProperties": GoalAssignmentPropertiesOfDrill.describe(
    "Goal Assignment properties.",
  ).nullish(),
  "drillAssetProperties": AssetPropertiesOfDrill.describe(
    "Properties for internal resources that are created for the Drill.",
  ).nullish(),
  "chaosResourceProperties": ChaosResourcePropertiesOfDrill.describe(
    "Chaos Resource properties.",
  ).nullish(),
  "chaosExperimentProperties": ChaosExperimentPropertiesOfDrill.describe(
    "Chaos Experiment properties.",
  ).nullish(),
  "executionState": z.string().describe(
    "Execution state of the Drill. Whether it is currently running or not.",
  ).nullish(),
  "executionReadinessState": z.string().describe(
    "Readiness state of the Drill.",
  ).nullish(),
  "rbacSetupMode": z.string().describe("RBAC setup mode.").nullish(),
  "attentionReason": AttentionReason.describe(
    "Attention reason if the ReadinessState is 'NeedsAttention'.",
  ).nullish(),
  "systemMetadata": SystemMetadata.describe(
    "Internal System Metadata, to be used by internal components only.",
  ).nullish(),
  "lastRunProperties": LastRunProperties.describe("Last run properties.")
    .nullish(),
  "lastSyncTime": z.string().describe("Last sync time.").nullish(),
  "lastResyncReadinessCheckTime": z.string().describe(
    "Last resync and readiness check time.",
  ).nullish(),
  "managedOnBehalfOfConfiguration": ManagedOnBehalfOfConfiguration.describe(
    "Managed RG v2 properties.",
  ).nullish(),
  "drillType": z.string().describe(
    "The discriminator for the Drill object hierarchy.",
  ).nullish(),
  "monitoringProperties": MonitoringPropertiesOfDrill.describe(
    "Monitoring properties of the Drill.",
  ).nullish(),
  "healthModelMonitoringProperties": HealthModelMonitoringProperties.describe(
    "Azure Health Model monitoring properties of the Drill.",
  ).nullish(),
  "sliMonitoringProperties": SliMonitoringProperties.describe(
    "SLI monitoring properties of the Drill.",
  ).nullish(),
  "errorDetails": ErrorDetail.describe(
    "Error details associated with the resource.",
  ).nullish(),
});

const UserAssignedIdentity: z.ZodType = z.looseObject({
  "principalId": z.string().describe(
    "The principal ID of the assigned identity.",
  ).nullish(),
  "clientId": z.string().describe("The client ID of the assigned identity.")
    .nullish(),
});

const ManagedServiceIdentity: z.ZodType = z.looseObject({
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

const Drill: z.ZodType = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the Drill").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": DrillProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
  "identity": ManagedServiceIdentity.describe(
    "The managed service identities assigned to this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": DrillPropertiesCreate.nullish(),
  "identity": ManagedServiceIdentityCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "identity": ManagedServiceIdentityUpdate.nullish(),
  "properties": ResourceUpdateModelPropertiesUpdate.nullish(),
});

const REQUIRED: string[] = [];

/** The PUT body: the Create-visible fields of the global arguments. */
const CREATE_BODY: BodySpec = { schema: CreateBodySchema };

/** The PATCH body: the Update-visible fields of the global arguments. */
const UPDATE_BODY: BodySpec = { schema: UpdateBodySchema };

const GlobalArgsSchema = z.object({
  accessToken: z.string().meta({ sensitive: true }).describe(
    "ARM bearer token; overrides AZURE_ACCESS_TOKEN. Wire with a vault.get(...) expression.",
  ).optional(),
  endpoint: z.string().describe(
    "ARM endpoint; selects the cloud and so the API version. Defaults to AZURE_ARM_ENDPOINT, AZURE_RESOURCE_MANAGER_ENDPOINT, then https://management.azure.com.",
  ).optional(),
  "serviceGroupName": z.string().describe("Path parameter serviceGroupName.")
    .optional(),
  "name": z.string().describe("Name of the drill (path parameter drillName).")
    .optional(),
  "properties": z.looseObject({
    "metricsProperties": MetricsPropertiesOfDrillInput.describe(
      "Metric properties.",
    ).nullish(),
    "healthModelProperties": HealthModelPropertiesOfDrillInput.describe(
      "HealthModel properties.",
    ).nullish(),
    "recoveryPlanProperties": RecoveryPlanPropertiesOfDrillInput.describe(
      "ROPlan properties.",
    ).nullish(),
    "goalAssignmentProperties": GoalAssignmentPropertiesOfDrillInput.describe(
      "Goal Assignment properties.",
    ).nullish(),
    "drillAssetProperties": AssetPropertiesOfDrillInput.describe(
      "Properties for internal resources that are created for the Drill.",
    ).nullish(),
    "chaosResourceProperties": ChaosResourcePropertiesOfDrillInput.describe(
      "Chaos Resource properties.",
    ).nullish(),
    "chaosExperimentProperties": ChaosExperimentPropertiesOfDrillInput.describe(
      "Chaos Experiment properties.",
    ).nullish(),
    "rbacSetupMode": z.string().describe(
      "RBAC setup mode. Known values: AutomatedCustomRole, AutomatedBuiltinRoles, Manual.",
    ).nullish(),
    "drillType": z.union([
      z.string(),
      z.literal("Zonal"),
      z.literal("Regional"),
    ]).describe(
      "The discriminator for the Drill object hierarchy. Known values: Zonal, Regional. Set at create; cannot change.",
    ).nullish(),
    "monitoringProperties": MonitoringPropertiesOfDrillInput.describe(
      "Monitoring properties of the Drill.",
    ).nullish(),
    "healthModelMonitoringProperties": z.union([
      HealthModelMonitoringPropertiesInput,
      HealthModelMonitoringPropertiesInput.nullable(),
    ]).describe("Azure Health Model monitoring properties of the Drill.")
      .nullish(),
    "sliMonitoringProperties": z.union([
      SliMonitoringPropertiesInput,
      SliMonitoringPropertiesInput.nullable(),
    ]).describe("SLI monitoring properties of the Drill.").nullish(),
  }).describe("The resource-specific properties for this resource.").nullish(),
  "identity": ManagedServiceIdentityInput.describe(
    "The managed service identities assigned to this resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.AzureResilienceManagement/drills. Registered at `@swamp/azure/azureresiliencemanagement/drill`. */
export const model = {
  type: "@swamp/azure/azureresiliencemanagement/drill",
  version: "2026.12.17.1",
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description:
        "Microsoft.AzureResilienceManagement/drills as last read from Azure",
      schema: Drill,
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
      description: "A drill found by list, named from its ARM ID",
      schema: Drill,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the drill, or converge it to the definition (PUT is idempotent).",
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
      description:
        "Get a Drill Deprecated: API versions 2025-02-01-preview through 2026-08-31-preview are deprecated. Use 2026-09-30-preview or a later supported API version.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the drill is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "Update a Drill Deprecated: API versions 2025-02-01-preview through 2026-08-31-preview are deprecated. Use 2026-09-30-preview or a later supported API version.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description:
        "Delete a Drill Deprecated: API versions 2025-02-01-preview through 2026-08-31-preview are deprecated. Use 2026-09-30-preview or a later supported API version.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List drill resources; each is stored as an item named from its ARM ID. Operations: list, drillsList.",
      arguments: z.object({
        listOperation: z.enum(["list", "drillsList"]).default("list")
          .describe("Which list operation to call"),
        "$skipToken": z.string().describe("Skip over when retrieving results.")
          .optional(),
        "$top": z.number().int().describe(
          "Number of elements to return when retrieving results.",
        ).optional(),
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
    "validateForExecution": {
      description:
        "This returns eligible resource to be faulted or failed over. Deprecated: API versions 2025-02-01-preview through 2026-08-31-preview are deprecated. Use 2026-09-30-preview or a later supported API version.",
      arguments: z.object({
        "operation-id": z.string().describe(
          "A GUID that represents the Long Running OperationId.",
        ),
        "validateForExecutionProperties": ValidateForExecutionPropertiesInput
          .describe("Additional properties for Validate for execute.")
          .nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["validateForExecution"],
          "validateForExecution",
          args,
          true,
        ),
    },
    "start": {
      description:
        "This starts a new running instance of the Drill. Deprecated: API versions 2025-02-01-preview through 2026-08-31-preview are deprecated. Use 2026-09-30-preview or a later supported API version.",
      arguments: z.object({
        "operation-id": z.string().describe(
          "A GUID that represents the Long Running OperationId.",
        ),
        "mode": z.string().describe(
          "Mode of starting the Drill Known values: Failover, TestFailover.",
        ).nullish(),
        "recoveryPlanInputs": z.object({
          "failoverDirection": z.string().describe("Direction of the failover"),
        }).describe("Inputs needed for the Recovery Orchestration Plan")
          .nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["start"], "start", args, true),
    },
    "end": {
      description:
        "This ends the currently running instance of the Drill. Deprecated: API versions 2025-02-01-preview through 2026-08-31-preview are deprecated. Use 2026-09-30-preview or a later supported API version.",
      arguments: z.object({
        "operation-id": z.string().describe(
          "A GUID that represents the Long Running OperationId.",
        ),
        "attestation": z.string().describe(
          "Attestation Status Known values: Success, Failed.",
        ).nullish(),
        "attestationNotes": z.string().describe("Notes").nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["end"], "end", args, true),
    },
    "addOrUpdateResources": {
      description:
        "This enables the user to include, exclude or update resources from their Drill. Deprecated: API versions 2025-02-01-preview through 2026-08-31-preview are deprecated. Use 2026-09-30-preview or a later supported API version.",
      arguments: z.object({
        "operation-id": z.string().describe(
          "A GUID that represents the Long Running OperationId.",
        ),
        "faultDurationInMin": z.number().int().describe("Duration of faults.")
          .nullish(),
        "resourceLists": ResourceListsInput.describe(
          "Add, Update, Delete resource lists",
        ).nullish(),
        "forceInclusionAndUpdate": z.string().describe(
          "Whether to allow inclusion and update despite attention reasons. Known values: Enable, Disable.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["addOrUpdateResources"],
          "addOrUpdateResources",
          args,
          true,
        ),
    },
    "refreshReadinessState": {
      description:
        "This triggers detection of any drifts from the desired state of Resources and RBAC. Deprecated: The refreshReadinessState operation is deprecated. Use Drills_ResyncReadinessCheck with API version 2026-09-30-preview or a later supported API version.",
      arguments: z.object({
        "operation-id": z.string().describe(
          "A GUID that represents the Long Running OperationId.",
        ),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["refreshReadinessState"],
          "refreshReadinessState",
          args,
          true,
        ),
    },
    "resyncReadinessCheck": {
      description:
        "This triggers detection of any drifts from the desired state of Resources and RBAC. Deprecated: API versions 2025-02-01-preview through 2026-08-31-preview are deprecated. Use 2026-09-30-preview or a later supported API version.",
      arguments: z.object({
        "operation-id": z.string().describe(
          "A GUID that represents the Long Running OperationId.",
        ),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["resyncReadinessCheck"],
          "resyncReadinessCheck",
          args,
          true,
        ),
    },
    "drillsValidateForExecution": {
      description:
        "This returns eligible resource to be faulted or failed over.",
      arguments: z.object({
        "operation-id": z.string().describe(
          "A GUID that represents the Long Running OperationId.",
        ),
        "validateForExecutionProperties": ValidateForExecutionPropertiesInput
          .describe("Additional properties for Validate for execute.")
          .nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["drillsValidateForExecution"],
          "drillsValidateForExecution",
          args,
          true,
        ),
    },
    "drillsStart": {
      description: "This starts a new running instance of the Drill.",
      arguments: z.object({
        "operation-id": z.string().describe(
          "A GUID that represents the Long Running OperationId.",
        ),
        "mode": z.string().describe(
          "Mode of starting the Drill Known values: Failover, TestFailover.",
        ).nullish(),
        "recoveryPlanInputs": z.object({
          "failoverDirection": z.string().describe("Direction of the failover"),
        }).describe("Inputs needed for the Recovery Orchestration Plan")
          .nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["drillsStart"],
          "drillsStart",
          args,
          true,
        ),
    },
    "drillsEnd": {
      description: "This ends the currently running instance of the Drill.",
      arguments: z.object({
        "operation-id": z.string().describe(
          "A GUID that represents the Long Running OperationId.",
        ),
        "attestation": z.string().describe(
          "Attestation Status Known values: Success, Failed.",
        ).nullish(),
        "attestationNotes": z.string().describe("Notes").nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["drillsEnd"], "drillsEnd", args, true),
    },
    "drillsAddOrUpdateResources": {
      description:
        "This enables the user to include, exclude or update resources from their Drill.",
      arguments: z.object({
        "operation-id": z.string().describe(
          "A GUID that represents the Long Running OperationId.",
        ),
        "faultDurationInMin": z.number().int().describe("Duration of faults.")
          .nullish(),
        "resourceLists": ResourceListsInput.describe(
          "Add, Update, Delete resource lists",
        ).nullish(),
        "forceInclusionAndUpdate": z.string().describe(
          "Whether to allow inclusion and update despite attention reasons. Known values: Enable, Disable.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["drillsAddOrUpdateResources"],
          "drillsAddOrUpdateResources",
          args,
          true,
        ),
    },
    "drillsResyncReadinessCheck": {
      description:
        "This triggers detection of any drifts from the desired state of Resources and RBAC.",
      arguments: z.object({
        "operation-id": z.string().describe(
          "A GUID that represents the Long Running OperationId.",
        ),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["drillsResyncReadinessCheck"],
          "drillsResyncReadinessCheck",
          args,
          true,
        ),
    },
  },
};
