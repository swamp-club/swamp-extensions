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

// Auto-generated extension model for @swamp/azure/containerservice/fleet-update-run
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.ContainerService/fleets/updateRuns.
 *
 * A multi-stage process to perform update operations across members of a Fleet.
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
  runAction,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerService/fleets/{fleetName}/updateRuns/{updateRunName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-02-preview",
      "2026-11-01",
      "2026-06-02-preview",
      "2026-06-01",
      "2026-03-02-preview",
      "2026-02-01-preview",
      "2025-08-01-preview",
      "2025-04-01-preview",
      "2025-03-01",
      "2024-05-02-preview",
      "2024-04-01",
      "2024-02-02-preview",
      "2023-10-15",
      "2023-08-15-preview",
      "2023-06-15-preview",
      "2023-03-15-preview",
    ],
    "headers": [
      {
        "arg": "If-Match",
        "wire": "If-Match",
      },
      {
        "arg": "If-None-Match",
        "wire": "If-None-Match",
      },
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerService/fleets/{fleetName}/updateRuns/{updateRunName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-02-preview",
      "2026-11-01",
      "2026-06-02-preview",
      "2026-06-01",
      "2026-03-02-preview",
      "2026-02-01-preview",
      "2025-08-01-preview",
      "2025-04-01-preview",
      "2025-03-01",
      "2024-05-02-preview",
      "2024-04-01",
      "2024-02-02-preview",
      "2023-10-15",
      "2023-08-15-preview",
      "2023-06-15-preview",
      "2023-03-15-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerService/fleets/{fleetName}/updateRuns/{updateRunName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-11-02-preview",
      "2026-11-01",
      "2026-06-02-preview",
      "2026-06-01",
      "2026-03-02-preview",
      "2026-02-01-preview",
      "2025-08-01-preview",
      "2025-04-01-preview",
      "2025-03-01",
      "2024-05-02-preview",
      "2024-04-01",
      "2024-02-02-preview",
      "2023-10-15",
      "2023-08-15-preview",
      "2023-06-15-preview",
      "2023-03-15-preview",
    ],
    "headers": [
      {
        "arg": "If-Match",
        "wire": "If-Match",
      },
    ],
  },
  "list:listByFleet": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerService/fleets/{fleetName}/updateRuns",
    "lro": false,
    "query": [
      {
        "arg": "$top",
        "wire": "$top",
      },
      {
        "arg": "$skipToken",
        "wire": "$skipToken",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-02-preview",
      "2026-11-01",
      "2026-06-02-preview",
      "2026-06-01",
      "2026-03-02-preview",
      "2026-02-01-preview",
      "2025-08-01-preview",
      "2025-04-01-preview",
      "2025-03-01",
      "2024-05-02-preview",
      "2024-04-01",
      "2024-02-02-preview",
      "2023-10-15",
      "2023-08-15-preview",
      "2023-06-15-preview",
      "2023-03-15-preview",
    ],
  },
  "start": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerService/fleets/{fleetName}/updateRuns/{updateRunName}/start",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-02-preview",
      "2026-11-01",
      "2026-06-02-preview",
      "2026-06-01",
      "2026-03-02-preview",
      "2026-02-01-preview",
      "2025-08-01-preview",
      "2025-04-01-preview",
      "2025-03-01",
      "2024-05-02-preview",
      "2024-04-01",
      "2024-02-02-preview",
      "2023-10-15",
      "2023-08-15-preview",
      "2023-06-15-preview",
      "2023-03-15-preview",
    ],
    "headers": [
      {
        "arg": "If-Match",
        "wire": "If-Match",
      },
    ],
  },
  "stop": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerService/fleets/{fleetName}/updateRuns/{updateRunName}/stop",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-02-preview",
      "2026-11-01",
      "2026-06-02-preview",
      "2026-06-01",
      "2026-03-02-preview",
      "2026-02-01-preview",
      "2025-08-01-preview",
      "2025-04-01-preview",
      "2025-03-01",
      "2024-05-02-preview",
      "2024-04-01",
      "2024-02-02-preview",
      "2023-10-15",
      "2023-08-15-preview",
      "2023-06-15-preview",
      "2023-03-15-preview",
    ],
    "headers": [
      {
        "arg": "If-Match",
        "wire": "If-Match",
      },
    ],
  },
  "skip": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerService/fleets/{fleetName}/updateRuns/{updateRunName}/skip",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "targets",
        "wire": "targets",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-02-preview",
      "2026-11-01",
      "2026-06-02-preview",
      "2026-06-01",
      "2026-03-02-preview",
      "2026-02-01-preview",
      "2025-08-01-preview",
      "2025-04-01-preview",
      "2025-03-01",
      "2024-05-02-preview",
      "2024-04-01",
      "2024-02-02-preview",
    ],
    "headers": [
      {
        "arg": "If-Match",
        "wire": "If-Match",
      },
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.ContainerService",
    "resourceType": "fleets/updateRuns",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerService/fleets/{fleetName}/updateRuns/{updateRunName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "fleetName": "fleetName",
      "updateRunName": "name",
    },
    "knownApiVersions": [
      "2026-11-02-preview",
      "2026-11-01",
      "2026-06-02-preview",
      "2026-06-01",
      "2026-03-02-preview",
      "2026-02-01-preview",
      "2025-08-01-preview",
      "2025-04-01-preview",
      "2025-03-01",
      "2024-05-02-preview",
      "2024-04-01",
      "2024-02-02-preview",
      "2023-10-15",
      "2023-08-15-preview",
      "2023-06-15-preview",
      "2023-03-15-preview",
    ],
    "fieldVersions": [
      [
        "properties.updateStrategyId",
        "2023-10-15",
        null,
      ],
      [
        "properties.strategy.stages[].groups[].maxAllowedFailures",
        "2026-11-01",
        null,
      ],
      [
        "properties.strategy.stages[].groups[].maxConcurrency",
        "2026-06-01",
        null,
      ],
      [
        "properties.strategy.stages[].groups[].memberSelector",
        "2026-11-01",
        null,
      ],
      [
        "properties.strategy.stages[].groups[].beforeGates",
        "2026-06-01",
        null,
      ],
      [
        "properties.strategy.stages[].groups[].beforeGates[].scheduledStartConfiguration",
        "2026-11-01",
        null,
      ],
      [
        "properties.strategy.stages[].groups[].afterGates",
        "2026-06-01",
        null,
      ],
      [
        "properties.strategy.stages[].groups[].afterGates[].scheduledStartConfiguration",
        "2026-11-01",
        null,
      ],
      [
        "properties.strategy.stages[].memberSelector",
        "2026-11-01",
        null,
      ],
      [
        "properties.strategy.stages[].maxAllowedFailures",
        "2026-11-01",
        null,
      ],
      [
        "properties.strategy.stages[].maxConcurrency",
        "2026-06-01",
        null,
      ],
      [
        "properties.strategy.stages[].beforeGates",
        "2026-06-01",
        null,
      ],
      [
        "properties.strategy.stages[].beforeGates[].scheduledStartConfiguration",
        "2026-11-01",
        null,
      ],
      [
        "properties.strategy.stages[].afterGates",
        "2026-06-01",
        null,
      ],
      [
        "properties.strategy.stages[].afterGates[].scheduledStartConfiguration",
        "2026-11-01",
        null,
      ],
      [
        "properties.managedClusterUpdate.nodeImageSelection",
        "2023-10-15",
        null,
      ],
      [
        "properties.managedClusterUpdate.nodeImageSelection.customNodeImageVersions",
        "2025-03-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const MemberSelectorInput: z.ZodType = z.object({
  "byLabel": z.string().describe(
    "Kubernetes-style label selector for selecting Fleet members, e.g. `env=production`. Set at create; cannot change.",
  ),
});

const ScheduledStartConfigurationInput: z.ZodType = z.object({
  "startDay": z.string().describe(
    "The day of the week when the scheduled start occurs. Known values: Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday. Set at create; cannot change.",
  ),
  "startTime": z.string().describe(
    "The local time of day when the scheduled start occurs in 24-hour (HH:mm) format. Set at create; cannot change.",
  ),
  "utcOffset": z.string().describe(
    "The UTC offset for the scheduled time in HH:mm format, -14:00 to +14:00 Set at create; cannot change.",
  ),
});

const GateConfigurationInput: z.ZodType = z.object({
  "displayName": z.string().describe(
    "The human-readable display name of the Gate.",
  ).nullish(),
  "type": z.string().describe(
    "The type of the Gate determines how it is completed. Known values: Approval, ScheduledStart.",
  ),
  "scheduledStartConfiguration": ScheduledStartConfigurationInput.describe(
    "Scheduled start configuration for gates of type ScheduledStart.",
  ).nullish(),
});

const UpdateGroupInput: z.ZodType = z.object({
  "name": z.string().describe(
    "Name of the group.\nIt must match a group name of an existing fleet member.",
  ),
  "maxAllowedFailures": z.string().describe(
    'Limits the number of member (cluster) upgrade failures tolerated within this group.\nFailures are evaluated over members within this group only. \nAccepts either:\n  • A fixed count n, where n >= 0\n  • A percentage p%, where 0 <= p <= 100\n    Percentage resolves at stage start using: resolvedThreshold = ceil(p * N), \n    where p is the percentage as a decimal and N is the number of members in this group at scope start.\nExamples:\n  • "3"   --> up to 3 member upgrade failures are tolerated within this group. The 4th failure causes the group to fail.\n  • "25%" --> up to 25% of the members in this group can fail their upgrade before the group is considered failed.',
  ).nullish(),
  "maxConcurrency": z.string().describe(
    'The max number of upgrades that can run concurrently in this specific group.\nActs as a ceiling (and not a quota) for the number of concurrent upgrades within the group you want to tolerate at a time.\nActual concurrency may be lower depending on stage-level concurrency limits or individual member conditions.\nGroup maxConcurrency has a min value of "1". The max value is min(number of clusters in the group, the stage maxConcurrency).\nIf no value is provided, defaults to 1.\nAccepts either:\n    • A fixed count, e.g. "3"\n    • A percentage, e.g. "25%" (range 1–100). Percentage is of the number of clusters in the group. \n      Fractional results are rounded down. A minimum of 1 upgrade is enforced.\nExamples:\n    • "3" --> up to 3 members from this group upgrade at once.\n    • "100%" --> “all at once”, up to all members for this group upgrade at the same time.\n    • "25%" --> up to 25% of the members in the group will be upgraded at the same time.',
  ).nullish(),
  "memberSelector": MemberSelectorInput.describe(
    "Select the members of the group.\n  * If specified, label-based selection will override group name based selection,\n    and Name is only used as an identifier.\n  * If not specified, group name based selection will be used, and Name must match a\n    group name of an existing fleet member. Set at create; cannot change.",
  ).nullish(),
  "beforeGates": z.array(GateConfigurationInput).describe(
    "A list of Gates that will be created before this Group is executed.",
  ).nullish(),
  "afterGates": z.array(GateConfigurationInput).describe(
    "A list of Gates that will be created after this Group is executed.",
  ).nullish(),
});

const UpdateStageInput: z.ZodType = z.object({
  "name": z.string().describe(
    "The name of the stage. Must be unique within the UpdateRun.",
  ),
  "groups": z.array(UpdateGroupInput).describe(
    "Defines the groups to be executed in parallel in this stage. Duplicate groups are not allowed. Min size: 1.",
  ).nullish(),
  "memberSelector": MemberSelectorInput.describe(
    "Select the members of the stage.\n  * If specified without UpdateGroup, one implicit group containing the selected members will be created.\n  * If specified with UpdateGroup, members will be pre-filtered before group-level selection logic is applied.\n  * If not specified, group-level selection logic will be used. Set at create; cannot change.",
  ).nullish(),
  "afterStageWaitInSeconds": z.number().int().describe(
    "The time in seconds to wait at the end of this stage before starting the next one. Defaults to 0 seconds if unspecified.",
  ).nullish(),
  "maxAllowedFailures": z.string().describe(
    'Limits the number of member (cluster) upgrade failures tolerated within this stage.\nFailures are evaluated over all members within all groups within this stage. \nAccepts either:\n  • A fixed count n, where n >= 0\n  • A percentage p%, where 0 <= p <= 100\n    Percentage resolves at stage start using: resolvedThreshold = ceil(p * N), \n    where p is the percentage as a decimal and N is the number of members in this stage at scope start.\nExamples:\n  • "3"   --> up to 3 member upgrade failures are tolerated within this stage. The 4th failure would cause the entire stage to fail.\n  • "25%" --> up to 25% of the members in this stage can fail their upgrade before the stage is considered failed.',
  ).nullish(),
  "maxConcurrency": z.string().describe(
    'The max number of upgrades that can run concurrently across all groups in this stage.\nActs as a ceiling (and not a quota) for the number of concurrent upgrades within the stage you want to tolerate at a time.\nActual concurrency may be lower depending on group-level concurrency limits or individual member conditions.\nStage maxConcurrency has a min value of "1".\nAccepts either:\n    • A fixed count, e.g., "3"\n    • A percentage, e.g., "25%" (range 1–100). Percentage is of the total number of clusters across all groups in the stage.\n      Fractional results are rounded down. A minimum of 1 upgrade is enforced.\nExamples:\n    • "3"     --> up to 3 clusters from this stage upgrade at once (across all groups).\n    • "100%"  --> “all at once”; up to all clusters in this stage upgrade at the same time.\n    • "25%"   --> up to 25% of the stage’s total clusters upgrade at the same time.',
  ).nullish(),
  "beforeGates": z.array(GateConfigurationInput).describe(
    "A list of Gates that will be created before this Stage is executed.",
  ).nullish(),
  "afterGates": z.array(GateConfigurationInput).describe(
    "A list of Gates that will be created after this Stage is executed.",
  ).nullish(),
});

const UpdateRunStrategyInput: z.ZodType = z.object({
  "stages": z.array(UpdateStageInput).describe(
    "The list of stages that compose this update run. Min size: 1.",
  ),
});

const ManagedClusterUpgradeSpecInput: z.ZodType = z.object({
  "type": z.string().describe(
    "ManagedClusterUpgradeType is the type of upgrade to be applied. Known values: Full, NodeImageOnly, ControlPlaneOnly.",
  ),
  "kubernetesVersion": z.string().describe(
    "The Kubernetes version to upgrade the member clusters to.",
  ).nullish(),
});

const NodeImageVersionInput: z.ZodType = z.object({});

const NodeImageSelectionInput: z.ZodType = z.object({
  "type": z.string().describe(
    "The node image upgrade type. Known values: Latest, Consistent, Custom. Set at create; cannot change.",
  ),
  "customNodeImageVersions": z.array(NodeImageVersionInput).describe(
    "Custom node image versions to upgrade the nodes to. This field is required if node image selection type is Custom. Otherwise, it must be empty. For each node image family (e.g., 'AKSUbuntu-1804gen2containerd'), this field can contain at most one version (e.g., only one of 'AKSUbuntu-1804gen2containerd-2023.01.12' or 'AKSUbuntu-1804gen2containerd-2023.02.12', not both). If the nodes belong to a family without a matching image version in this field, they are not upgraded.",
  ).nullish(),
});

const ManagedClusterUpdateInput: z.ZodType = z.object({
  "upgrade": ManagedClusterUpgradeSpecInput.describe(
    "The upgrade to apply to the ManagedClusters.",
  ),
  "nodeImageSelection": NodeImageSelectionInput.describe(
    "The node image upgrade to be applied to the target nodes in update run. Set at create; cannot change.",
  ).nullish(),
});

const UpdateRunPropertiesInput: z.ZodType = z.object({
  "updateStrategyId": z.string().describe(
    'The resource id of the FleetUpdateStrategy resource to reference.\n\nWhen creating a new run, there are three ways to define a strategy for the run:\n1. Define a new strategy in place: Set the "strategy" field.\n2. Use an existing strategy: Set the "updateStrategyId" field. (since 2023-08-15-preview)\n3. Use the default strategy to update all the members one by one: Leave both "updateStrategyId" and "strategy" unset. (since 2023-08-15-preview)\n\nSetting both "updateStrategyId" and "strategy" is invalid.\n\nUpdateRuns created by "updateStrategyId" snapshot the referenced UpdateStrategy at the time of creation and store it in the "strategy" field. \nSubsequent changes to the referenced FleetUpdateStrategy resource do not propagate.\nUpdateRunStrategy changes can be made directly on the "strategy" field before launching the UpdateRun.',
  ).nullish(),
  "strategy": UpdateRunStrategyInput.describe(
    "The strategy defines the order in which the clusters will be updated.\nIf not set, all members will be updated sequentially. The UpdateRun status will show a single UpdateStage and a single UpdateGroup targeting all members.\nThe strategy of the UpdateRun can be modified until the run is started.",
  ).nullish(),
  "managedClusterUpdate": ManagedClusterUpdateInput.describe(
    "The update to be applied to all clusters in the UpdateRun. The managedClusterUpdate can be modified until the run is started.",
  ),
});

const MemberSelectorCreate: z.ZodType = z.object({
  "byLabel": z.string().nullish(),
});

const ScheduledStartConfigurationCreate: z.ZodType = z.object({
  "startDay": z.string().nullish(),
  "startTime": z.string().nullish(),
  "utcOffset": z.string().nullish(),
});

const GateConfigurationCreate: z.ZodType = z.object({
  "displayName": z.string().nullish(),
  "type": z.string().nullish(),
  "scheduledStartConfiguration": ScheduledStartConfigurationCreate.nullish(),
});

const UpdateGroupCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "maxAllowedFailures": z.string().nullish(),
  "maxConcurrency": z.string().nullish(),
  "memberSelector": MemberSelectorCreate.nullish(),
  "beforeGates": z.array(GateConfigurationCreate).nullish(),
  "afterGates": z.array(GateConfigurationCreate).nullish(),
});

const UpdateStageCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "groups": z.array(UpdateGroupCreate).nullish(),
  "memberSelector": MemberSelectorCreate.nullish(),
  "afterStageWaitInSeconds": z.number().int().nullish(),
  "maxAllowedFailures": z.string().nullish(),
  "maxConcurrency": z.string().nullish(),
  "beforeGates": z.array(GateConfigurationCreate).nullish(),
  "afterGates": z.array(GateConfigurationCreate).nullish(),
});

const UpdateRunStrategyCreate: z.ZodType = z.object({
  "stages": z.array(UpdateStageCreate).nullish(),
});

const ManagedClusterUpgradeSpecCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "kubernetesVersion": z.string().nullish(),
});

const NodeImageVersionCreate: z.ZodType = z.object({});

const NodeImageSelectionCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "customNodeImageVersions": z.array(NodeImageVersionCreate).nullish(),
});

const ManagedClusterUpdateCreate: z.ZodType = z.object({
  "upgrade": ManagedClusterUpgradeSpecCreate.nullish(),
  "nodeImageSelection": NodeImageSelectionCreate.nullish(),
});

const UpdateRunPropertiesCreate: z.ZodType = z.object({
  "updateStrategyId": z.string().nullish(),
  "strategy": UpdateRunStrategyCreate.nullish(),
  "managedClusterUpdate": ManagedClusterUpdateCreate.nullish(),
});

const SkipTargetInput: z.ZodType = z.object({
  "type": z.string().describe(
    "The skip target type. Known values: Member, Group, Stage, AfterStageWait.",
  ),
  "name": z.string().describe(
    "The skip target's name. \nTo skip a member/group/stage, use the member/group/stage's name;\nTp skip an after stage wait, use the parent stage's name.",
  ),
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

const MemberSelector: z.ZodType = z.looseObject({
  "byLabel": z.string().describe(
    "Kubernetes-style label selector for selecting Fleet members, e.g. `env=production`.",
  ).nullish(),
});

const ScheduledStartConfiguration: z.ZodType = z.looseObject({
  "startDay": z.string().describe(
    "The day of the week when the scheduled start occurs.",
  ).nullish(),
  "startTime": z.string().describe(
    "The local time of day when the scheduled start occurs in 24-hour (HH:mm) format.",
  ).nullish(),
  "utcOffset": z.string().describe(
    "The UTC offset for the scheduled time in HH:mm format, -14:00 to +14:00",
  ).nullish(),
});

const GateConfiguration: z.ZodType = z.looseObject({
  "displayName": z.string().describe(
    "The human-readable display name of the Gate.",
  ).nullish(),
  "type": z.string().describe(
    "The type of the Gate determines how it is completed.",
  ).nullish(),
  "scheduledStartConfiguration": ScheduledStartConfiguration.describe(
    "Scheduled start configuration for gates of type ScheduledStart.",
  ).nullish(),
});

const UpdateGroup: z.ZodType = z.looseObject({
  "name": z.string().describe(
    "Name of the group.\nIt must match a group name of an existing fleet member.",
  ).nullish(),
  "maxAllowedFailures": z.string().describe(
    'Limits the number of member (cluster) upgrade failures tolerated within this group.\nFailures are evaluated over members within this group only. \nAccepts either:\n  • A fixed count n, where n >= 0\n  • A percentage p%, where 0 <= p <= 100\n    Percentage resolves at stage start using: resolvedThreshold = ceil(p * N), \n    where p is the percentage as a decimal and N is the number of members in this group at scope start.\nExamples:\n  • "3"   --> up to 3 member upgrade failures are tolerated within this group. The 4th failure causes the group to fail.\n  • "25%" --> up to 25% of the members in this group can fail their upgrade before the group is considered failed.',
  ).nullish(),
  "maxConcurrency": z.string().describe(
    'The max number of upgrades that can run concurrently in this specific group.\nActs as a ceiling (and not a quota) for the number of concurrent upgrades within the group you want to tolerate at a time.\nActual concurrency may be lower depending on stage-level concurrency limits or individual member conditions.\nGroup maxConcurrency has a min value of "1". The max value is min(number of clusters in the group, the stage maxConcurrency).\nIf no value is provided, defaults to 1.\nAccepts either:\n    • A fixed count, e.g. "3"\n    • A percentage, e.g. "25%" (range 1–100). Percentage is of the number of clusters in the group. \n      Fractional results are rounded down. A minimum of 1 upgrade is enforced.\nExamples:\n    • "3" --> up to 3 members from this group upgrade at once.\n    • "100%" --> “all at once”, up to all members for this group upgrade at the same time.\n    • "25%" --> up to 25% of the members in the group will be upgraded at the same time.',
  ).nullish(),
  "memberSelector": MemberSelector.describe(
    "Select the members of the group.\n  * If specified, label-based selection will override group name based selection,\n    and Name is only used as an identifier.\n  * If not specified, group name based selection will be used, and Name must match a\n    group name of an existing fleet member.",
  ).nullish(),
  "beforeGates": z.array(GateConfiguration).describe(
    "A list of Gates that will be created before this Group is executed.",
  ).nullish(),
  "afterGates": z.array(GateConfiguration).describe(
    "A list of Gates that will be created after this Group is executed.",
  ).nullish(),
});

const UpdateStage: z.ZodType = z.looseObject({
  "name": z.string().describe(
    "The name of the stage. Must be unique within the UpdateRun.",
  ).nullish(),
  "groups": z.array(UpdateGroup).describe(
    "Defines the groups to be executed in parallel in this stage. Duplicate groups are not allowed. Min size: 1.",
  ).nullish(),
  "memberSelector": MemberSelector.describe(
    "Select the members of the stage.\n  * If specified without UpdateGroup, one implicit group containing the selected members will be created.\n  * If specified with UpdateGroup, members will be pre-filtered before group-level selection logic is applied.\n  * If not specified, group-level selection logic will be used.",
  ).nullish(),
  "afterStageWaitInSeconds": z.number().int().describe(
    "The time in seconds to wait at the end of this stage before starting the next one. Defaults to 0 seconds if unspecified.",
  ).nullish(),
  "maxAllowedFailures": z.string().describe(
    'Limits the number of member (cluster) upgrade failures tolerated within this stage.\nFailures are evaluated over all members within all groups within this stage. \nAccepts either:\n  • A fixed count n, where n >= 0\n  • A percentage p%, where 0 <= p <= 100\n    Percentage resolves at stage start using: resolvedThreshold = ceil(p * N), \n    where p is the percentage as a decimal and N is the number of members in this stage at scope start.\nExamples:\n  • "3"   --> up to 3 member upgrade failures are tolerated within this stage. The 4th failure would cause the entire stage to fail.\n  • "25%" --> up to 25% of the members in this stage can fail their upgrade before the stage is considered failed.',
  ).nullish(),
  "maxConcurrency": z.string().describe(
    'The max number of upgrades that can run concurrently across all groups in this stage.\nActs as a ceiling (and not a quota) for the number of concurrent upgrades within the stage you want to tolerate at a time.\nActual concurrency may be lower depending on group-level concurrency limits or individual member conditions.\nStage maxConcurrency has a min value of "1".\nAccepts either:\n    • A fixed count, e.g., "3"\n    • A percentage, e.g., "25%" (range 1–100). Percentage is of the total number of clusters across all groups in the stage.\n      Fractional results are rounded down. A minimum of 1 upgrade is enforced.\nExamples:\n    • "3"     --> up to 3 clusters from this stage upgrade at once (across all groups).\n    • "100%"  --> “all at once”; up to all clusters in this stage upgrade at the same time.\n    • "25%"   --> up to 25% of the stage’s total clusters upgrade at the same time.',
  ).nullish(),
  "beforeGates": z.array(GateConfiguration).describe(
    "A list of Gates that will be created before this Stage is executed.",
  ).nullish(),
  "afterGates": z.array(GateConfiguration).describe(
    "A list of Gates that will be created after this Stage is executed.",
  ).nullish(),
});

const UpdateRunStrategy: z.ZodType = z.looseObject({
  "stages": z.array(UpdateStage).describe(
    "The list of stages that compose this update run. Min size: 1.",
  ).nullish(),
});

const ManagedClusterUpgradeSpec: z.ZodType = z.looseObject({
  "type": z.string().describe(
    "ManagedClusterUpgradeType is the type of upgrade to be applied.",
  ).nullish(),
  "kubernetesVersion": z.string().describe(
    "The Kubernetes version to upgrade the member clusters to.",
  ).nullish(),
});

const NodeImageVersion: z.ZodType = z.looseObject({
  "version": z.string().describe(
    "The image version to upgrade the nodes to (e.g., 'AKSUbuntu-1804gen2containerd-2022.12.13').",
  ).nullish(),
});

const NodeImageSelection: z.ZodType = z.looseObject({
  "type": z.string().describe("The node image upgrade type.").nullish(),
  "customNodeImageVersions": z.array(NodeImageVersion).describe(
    "Custom node image versions to upgrade the nodes to. This field is required if node image selection type is Custom. Otherwise, it must be empty. For each node image family (e.g., 'AKSUbuntu-1804gen2containerd'), this field can contain at most one version (e.g., only one of 'AKSUbuntu-1804gen2containerd-2023.01.12' or 'AKSUbuntu-1804gen2containerd-2023.02.12', not both). If the nodes belong to a family without a matching image version in this field, they are not upgraded.",
  ).nullish(),
});

const ManagedClusterUpdate: z.ZodType = z.looseObject({
  "upgrade": ManagedClusterUpgradeSpec.describe(
    "The upgrade to apply to the ManagedClusters.",
  ).nullish(),
  "nodeImageSelection": NodeImageSelection.describe(
    "The node image upgrade to be applied to the target nodes in update run.",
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

const UpdateStatus: z.ZodType = z.looseObject({
  "startTime": z.string().describe(
    "The time the operation or group was started.",
  ).nullish(),
  "completedTime": z.string().describe(
    "The time the operation or group was completed.",
  ).nullish(),
  "state": z.string().describe("The State of the operation or group.")
    .nullish(),
  "error": ErrorDetail.describe(
    "The error details when a failure is encountered.",
  ).nullish(),
});

const MemberUpdateStatus: z.ZodType = z.looseObject({
  "status": UpdateStatus.describe("The status of the MemberUpdate operation.")
    .nullish(),
  "name": z.string().describe("The name of the FleetMember.").nullish(),
  "clusterResourceId": z.string().describe(
    "The Azure resource id of the target Kubernetes cluster.",
  ).nullish(),
  "operationId": z.string().describe(
    "The operation resource id of the latest attempt to perform the operation.",
  ).nullish(),
  "message": z.string().describe(
    "The status message after processing the member update operation.",
  ).nullish(),
});

const UpdateRunGateStatus: z.ZodType = z.looseObject({
  "displayName": z.string().describe(
    "The human-readable display name of the Gate.",
  ).nullish(),
  "gateId": z.string().describe("The resource id of the Gate.").nullish(),
  "status": UpdateStatus.describe("The status of the Gate.").nullish(),
});

const UpdateGroupStatus: z.ZodType = z.looseObject({
  "status": UpdateStatus.describe("The status of the UpdateGroup.").nullish(),
  "name": z.string().describe("The name of the UpdateGroup.").nullish(),
  "failureCount": z.number().int().describe(
    "The total member upgrade failures within the group.",
  ).nullish(),
  "maxAllowedFailures": z.number().int().describe(
    "The max number of member upgrade failures allowed within this group, resolved from the UpdateStrategy.UpdateGroup.maxAllowedFailures value.",
  ).nullish(),
  "maxConcurrency": z.number().int().describe(
    '  The max number of upgrades that can run concurrently in this group, resolved from the UpdateStrategy.UpdateGroup.maxConcurrency value. If no value was provided, this value defaults to "1".',
  ).nullish(),
  "members": z.array(MemberUpdateStatus).describe(
    "The list of member this UpdateGroup updates.",
  ).nullish(),
  "beforeGates": z.array(UpdateRunGateStatus).describe(
    "The list of Gates that will run before this UpdateGroup.",
  ).nullish(),
  "afterGates": z.array(UpdateRunGateStatus).describe(
    "The list of Gates that will run after this UpdateGroup.",
  ).nullish(),
});

const WaitStatus: z.ZodType = z.looseObject({
  "status": UpdateStatus.describe("The status of the wait duration.").nullish(),
  "waitDurationInSeconds": z.number().int().describe(
    "The wait duration configured in seconds.",
  ).nullish(),
});

const UpdateStageStatus: z.ZodType = z.looseObject({
  "status": UpdateStatus.describe("The status of the UpdateStage.").nullish(),
  "name": z.string().describe("The name of the UpdateStage.").nullish(),
  "failureCount": z.number().int().describe(
    "The total member upgrade failures within the stage.",
  ).nullish(),
  "maxAllowedFailures": z.number().int().describe(
    "The max number of member upgrade failures allowed within this stage, resolved from the UpdateStrategy.UpdateStage.maxAllowedFailures value.",
  ).nullish(),
  "maxConcurrency": z.number().int().describe(
    "The max number of upgrades that can run concurrently across all groups in this stage, resolved from the UpdateStrategy.UpdateStage.maxConcurrency value.",
  ).nullish(),
  "groups": z.array(UpdateGroupStatus).describe(
    "The list of groups to be updated as part of this UpdateStage.",
  ).nullish(),
  "beforeGates": z.array(UpdateRunGateStatus).describe(
    "The list of Gates that will run before this UpdateStage.",
  ).nullish(),
  "afterGates": z.array(UpdateRunGateStatus).describe(
    "The list of Gates that will run after this UpdateStage.",
  ).nullish(),
  "afterStageWaitStatus": WaitStatus.describe(
    "The status of the wait period configured on the UpdateStage.",
  ).nullish(),
});

const NodeImageSelectionStatus: z.ZodType = z.looseObject({
  "selectedNodeImageVersions": z.array(NodeImageVersion).describe(
    "The image versions to upgrade the nodes to.",
  ).nullish(),
});

const UpdateRunStatus: z.ZodType = z.looseObject({
  "status": UpdateStatus.describe("The status of the UpdateRun.").nullish(),
  "stages": z.array(UpdateStageStatus).describe(
    "The stages composing an update run. Stages are run sequentially withing an UpdateRun.",
  ).nullish(),
  "nodeImageSelection": NodeImageSelectionStatus.describe(
    "The node image upgrade specs for the update run. It is only set in update run when `NodeImageSelection.type` is `Consistent`.",
  ).nullish(),
  "failureCount": z.number().int().describe(
    "Total member upgrade failures across the entire UpdateRun.",
  ).nullish(),
});

const UpdateRunProperties: z.ZodType = z.looseObject({
  "provisioningState": z.union([z.string(), z.string()]).describe(
    "The provisioning state of the UpdateRun resource.",
  ).nullish(),
  "updateStrategyId": z.string().describe(
    'The resource id of the FleetUpdateStrategy resource to reference.\n\nWhen creating a new run, there are three ways to define a strategy for the run:\n1. Define a new strategy in place: Set the "strategy" field.\n2. Use an existing strategy: Set the "updateStrategyId" field. (since 2023-08-15-preview)\n3. Use the default strategy to update all the members one by one: Leave both "updateStrategyId" and "strategy" unset. (since 2023-08-15-preview)\n\nSetting both "updateStrategyId" and "strategy" is invalid.\n\nUpdateRuns created by "updateStrategyId" snapshot the referenced UpdateStrategy at the time of creation and store it in the "strategy" field. \nSubsequent changes to the referenced FleetUpdateStrategy resource do not propagate.\nUpdateRunStrategy changes can be made directly on the "strategy" field before launching the UpdateRun.',
  ).nullish(),
  "strategy": UpdateRunStrategy.describe(
    "The strategy defines the order in which the clusters will be updated.\nIf not set, all members will be updated sequentially. The UpdateRun status will show a single UpdateStage and a single UpdateGroup targeting all members.\nThe strategy of the UpdateRun can be modified until the run is started.",
  ).nullish(),
  "managedClusterUpdate": ManagedClusterUpdate.describe(
    "The update to be applied to all clusters in the UpdateRun. The managedClusterUpdate can be modified until the run is started.",
  ).nullish(),
  "status": UpdateRunStatus.describe("The status of the UpdateRun.").nullish(),
  "autoUpgradeProfileId": z.string().describe(
    "AutoUpgradeProfileId is the id of an auto upgrade profile resource.",
  ).nullish(),
});

const UpdateRun: z.ZodType = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the UpdateRun resource.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": UpdateRunProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
  "eTag": z.string().describe(
    "If eTag is provided in the response body, it may also be provided as a header per the normal etag convention.  Entity tags are used for comparing two or more entities from the same requested resource. HTTP/1.1 uses entity tags in the etag (section 14.19), If-Match (section 14.24), If-None-Match (section 14.26), and If-Range (section 14.27) header fields.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": UpdateRunPropertiesCreate.nullish(),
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
  "resourceGroupName": z.string().describe("Path parameter resourceGroupName.")
    .optional(),
  "fleetName": z.string().describe("Path parameter fleetName.").optional(),
  "name": z.string().describe(
    "Name of the fleet-update-run (path parameter updateRunName).",
  ).optional(),
  "properties": UpdateRunPropertiesInput.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.ContainerService/fleets/updateRuns. Registered at `@swamp/azure/containerservice/fleet-update-run`. */
export const model = {
  type: "@swamp/azure/containerservice/fleet-update-run",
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
      description:
        "Microsoft.ContainerService/fleets/updateRuns as last read from Azure",
      schema: UpdateRun,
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
      description: "A fleet-update-run found by list, named from its ARM ID",
      schema: UpdateRun,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the fleet-update-run, or converge it to the definition (PUT is idempotent).",
      arguments: z.object({
        "If-Match": z.string().describe(
          "The request should only proceed if an entity matches this string.",
        ).optional(),
        "If-None-Match": z.string().describe(
          "The request should only proceed if no entity matches this string.",
        ).optional(),
      }),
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
      description: "Get a UpdateRun",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the fleet-update-run is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Delete a UpdateRun",
      arguments: z.object({
        "If-Match": z.string().describe(
          "The request should only proceed if an entity matches this string.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List fleet-update-run resources; each is stored as an item named from its ARM ID. Operations: listByFleet.",
      arguments: z.object({
        listOperation: z.enum(["listByFleet"]).default("listByFleet")
          .describe("Which list operation to call"),
        "$top": z.number().int().describe(
          "The number of result items to return.",
        ).optional(),
        "$skipToken": z.string().describe(
          "The page-continuation token to use with a paged version of this API.",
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
    "start": {
      description: "Starts an UpdateRun.",
      arguments: z.object({
        "If-Match": z.string().describe(
          "The request should only proceed if an entity matches this string.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["start"], "start", args, true),
    },
    "stop": {
      description: "Stops an UpdateRun.",
      arguments: z.object({
        "If-Match": z.string().describe(
          "The request should only proceed if an entity matches this string.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["stop"], "stop", args, true),
    },
    "skip": {
      description:
        "Skips one or a combination of member/group/stage/afterStageWait(s) of an update run.",
      arguments: z.object({
        "If-Match": z.string().describe(
          "The request should only proceed if an entity matches this string.",
        ).optional(),
        "targets": z.array(SkipTargetInput).describe("The targets to skip.")
          .nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["skip"], "skip", args, true),
    },
  },
};
