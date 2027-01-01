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

// Auto-generated extension model for @swamp/azure/recoveryservices/vault-replication-recovery-plan
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.RecoveryServices/vaults/replicationRecoveryPlans.
 *
 * Recovery plan details.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{resourceName}/replicationRecoveryPlans/{recoveryPlanName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
      "2026-10-31-preview",
      "2026-08-31-preview",
      "2026-07-01",
      "2026-05-31-preview",
      "2026-05-01",
      "2026-03-31-preview",
      "2026-02-01",
      "2026-01-01",
      "2025-08-01",
      "2025-02-01",
      "2025-01-01",
      "2024-10-01",
      "2024-04-01",
      "2024-02-01",
      "2024-01-01",
      "2023-08-01",
      "2023-06-01",
      "2023-04-01",
      "2023-02-01",
      "2023-01-01",
      "2022-10-01",
      "2022-09-10",
      "2022-08-01",
      "2022-05-01",
      "2022-04-01",
      "2022-03-01",
      "2022-02-01",
      "2022-01-01",
      "2021-12-01",
      "2021-11-01",
      "2021-10-01",
      "2021-08-01",
      "2021-07-01",
      "2021-06-01",
      "2021-04-01",
      "2021-03-01",
      "2021-02-10",
      "2018-07-10",
      "2018-01-10",
      "2016-08-10",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{resourceName}/replicationRecoveryPlans/{recoveryPlanName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
      "2026-10-31-preview",
      "2026-08-31-preview",
      "2026-07-01",
      "2026-05-31-preview",
      "2026-05-01",
      "2026-03-31-preview",
      "2026-02-01",
      "2026-01-01",
      "2025-08-01",
      "2025-02-01",
      "2025-01-01",
      "2024-10-01",
      "2024-04-01",
      "2024-02-01",
      "2024-01-01",
      "2023-08-01",
      "2023-06-01",
      "2023-04-01",
      "2023-02-01",
      "2023-01-01",
      "2022-10-01",
      "2022-09-10",
      "2022-08-01",
      "2022-05-01",
      "2022-04-01",
      "2022-03-01",
      "2022-02-01",
      "2022-01-01",
      "2021-12-01",
      "2021-11-01",
      "2021-10-01",
      "2021-08-01",
      "2021-07-01",
      "2021-06-01",
      "2021-04-01",
      "2021-03-01",
      "2021-02-10",
      "2018-07-10",
      "2018-01-10",
      "2016-08-10",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{resourceName}/replicationRecoveryPlans/{recoveryPlanName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
      "2026-10-31-preview",
      "2026-08-31-preview",
      "2026-07-01",
      "2026-05-31-preview",
      "2026-05-01",
      "2026-03-31-preview",
      "2026-02-01",
      "2026-01-01",
      "2025-08-01",
      "2025-02-01",
      "2025-01-01",
      "2024-10-01",
      "2024-04-01",
      "2024-02-01",
      "2024-01-01",
      "2023-08-01",
      "2023-06-01",
      "2023-04-01",
      "2023-02-01",
      "2023-01-01",
      "2022-10-01",
      "2022-09-10",
      "2022-08-01",
      "2022-05-01",
      "2022-04-01",
      "2022-03-01",
      "2022-02-01",
      "2022-01-01",
      "2021-12-01",
      "2021-11-01",
      "2021-10-01",
      "2021-08-01",
      "2021-07-01",
      "2021-06-01",
      "2021-04-01",
      "2021-03-01",
      "2021-02-10",
      "2018-07-10",
      "2018-01-10",
      "2016-08-10",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{resourceName}/replicationRecoveryPlans/{recoveryPlanName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-11-01",
      "2026-10-31-preview",
      "2026-08-31-preview",
      "2026-07-01",
      "2026-05-31-preview",
      "2026-05-01",
      "2026-03-31-preview",
      "2026-02-01",
      "2026-01-01",
      "2025-08-01",
      "2025-02-01",
      "2025-01-01",
      "2024-10-01",
      "2024-04-01",
      "2024-02-01",
      "2024-01-01",
      "2023-08-01",
      "2023-06-01",
      "2023-04-01",
      "2023-02-01",
      "2023-01-01",
      "2022-10-01",
      "2022-09-10",
      "2022-08-01",
      "2022-05-01",
      "2022-04-01",
      "2022-03-01",
      "2022-02-01",
      "2022-01-01",
      "2021-12-01",
      "2021-11-01",
      "2021-10-01",
      "2021-08-01",
      "2021-07-01",
      "2021-06-01",
      "2021-04-01",
      "2021-03-01",
      "2021-02-10",
      "2018-07-10",
      "2018-01-10",
      "2016-08-10",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{resourceName}/replicationRecoveryPlans",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
      "2026-10-31-preview",
      "2026-08-31-preview",
      "2026-07-01",
      "2026-05-31-preview",
      "2026-05-01",
      "2026-03-31-preview",
      "2026-02-01",
      "2026-01-01",
      "2025-08-01",
      "2025-02-01",
      "2025-01-01",
      "2024-10-01",
      "2024-04-01",
      "2024-02-01",
      "2024-01-01",
      "2023-08-01",
      "2023-06-01",
      "2023-04-01",
      "2023-02-01",
      "2023-01-01",
      "2022-10-01",
      "2022-09-10",
      "2022-08-01",
      "2022-05-01",
      "2022-04-01",
      "2022-03-01",
      "2022-02-01",
      "2022-01-01",
      "2021-12-01",
      "2021-11-01",
      "2021-10-01",
      "2021-08-01",
      "2021-07-01",
      "2021-06-01",
      "2021-04-01",
      "2021-03-01",
      "2021-02-10",
      "2018-07-10",
      "2018-01-10",
      "2016-08-10",
    ],
  },
  "failoverCancel": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{resourceName}/replicationRecoveryPlans/{recoveryPlanName}/failoverCancel",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
      "2026-10-31-preview",
      "2026-08-31-preview",
      "2026-07-01",
      "2026-05-31-preview",
      "2026-05-01",
      "2026-03-31-preview",
      "2026-02-01",
      "2026-01-01",
      "2025-08-01",
      "2025-02-01",
      "2025-01-01",
      "2024-10-01",
      "2024-04-01",
      "2024-02-01",
      "2024-01-01",
      "2023-08-01",
      "2023-06-01",
      "2023-04-01",
      "2023-02-01",
      "2023-01-01",
      "2022-10-01",
      "2022-09-10",
      "2022-08-01",
      "2022-05-01",
      "2022-04-01",
      "2022-03-01",
      "2022-02-01",
      "2022-01-01",
      "2021-12-01",
      "2021-11-01",
      "2021-10-01",
      "2021-08-01",
      "2021-07-01",
      "2021-06-01",
      "2021-04-01",
      "2021-02-10",
    ],
  },
  "failoverCommit": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{resourceName}/replicationRecoveryPlans/{recoveryPlanName}/failoverCommit",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
      "2026-10-31-preview",
      "2026-08-31-preview",
      "2026-07-01",
      "2026-05-31-preview",
      "2026-05-01",
      "2026-03-31-preview",
      "2026-02-01",
      "2026-01-01",
      "2025-08-01",
      "2025-02-01",
      "2025-01-01",
      "2024-10-01",
      "2024-04-01",
      "2024-02-01",
      "2024-01-01",
      "2023-08-01",
      "2023-06-01",
      "2023-04-01",
      "2023-02-01",
      "2023-01-01",
      "2022-10-01",
      "2022-09-10",
      "2022-08-01",
      "2022-05-01",
      "2022-04-01",
      "2022-03-01",
      "2022-02-01",
      "2022-01-01",
      "2021-12-01",
      "2021-11-01",
      "2021-10-01",
      "2021-08-01",
      "2021-07-01",
      "2021-06-01",
      "2021-04-01",
      "2021-03-01",
      "2021-02-10",
      "2018-07-10",
      "2018-01-10",
      "2016-08-10",
    ],
  },
  "plannedFailover": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{resourceName}/replicationRecoveryPlans/{recoveryPlanName}/plannedFailover",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "propertiesArg",
        "wire": "properties",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
      "2026-10-31-preview",
      "2026-08-31-preview",
      "2026-07-01",
      "2026-05-31-preview",
      "2026-05-01",
      "2026-03-31-preview",
      "2026-02-01",
      "2026-01-01",
      "2025-08-01",
      "2025-02-01",
      "2025-01-01",
      "2024-10-01",
      "2024-04-01",
      "2024-02-01",
      "2024-01-01",
      "2023-08-01",
      "2023-06-01",
      "2023-04-01",
      "2023-02-01",
      "2023-01-01",
      "2022-10-01",
      "2022-09-10",
      "2022-08-01",
      "2022-05-01",
      "2022-04-01",
      "2022-03-01",
      "2022-02-01",
      "2022-01-01",
      "2021-12-01",
      "2021-11-01",
      "2021-10-01",
      "2021-08-01",
      "2021-07-01",
      "2021-06-01",
      "2021-04-01",
      "2021-03-01",
      "2021-02-10",
      "2018-07-10",
      "2018-01-10",
      "2016-08-10",
    ],
  },
  "reprotect": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{resourceName}/replicationRecoveryPlans/{recoveryPlanName}/reProtect",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
      "2026-10-31-preview",
      "2026-08-31-preview",
      "2026-07-01",
      "2026-05-31-preview",
      "2026-05-01",
      "2026-03-31-preview",
      "2026-02-01",
      "2026-01-01",
      "2025-08-01",
      "2025-02-01",
      "2025-01-01",
      "2024-10-01",
      "2024-04-01",
      "2024-02-01",
      "2024-01-01",
      "2023-08-01",
      "2023-06-01",
      "2023-04-01",
      "2023-02-01",
      "2023-01-01",
      "2022-10-01",
      "2022-09-10",
      "2022-08-01",
      "2022-05-01",
      "2022-04-01",
      "2022-03-01",
      "2022-02-01",
      "2022-01-01",
      "2021-12-01",
      "2021-11-01",
      "2021-10-01",
      "2021-08-01",
      "2021-07-01",
      "2021-06-01",
      "2021-04-01",
      "2021-03-01",
      "2021-02-10",
      "2018-07-10",
      "2018-01-10",
      "2016-08-10",
    ],
  },
  "testFailover": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{resourceName}/replicationRecoveryPlans/{recoveryPlanName}/testFailover",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "propertiesArg",
        "wire": "properties",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
      "2026-10-31-preview",
      "2026-08-31-preview",
      "2026-07-01",
      "2026-05-31-preview",
      "2026-05-01",
      "2026-03-31-preview",
      "2026-02-01",
      "2026-01-01",
      "2025-08-01",
      "2025-02-01",
      "2025-01-01",
      "2024-10-01",
      "2024-04-01",
      "2024-02-01",
      "2024-01-01",
      "2023-08-01",
      "2023-06-01",
      "2023-04-01",
      "2023-02-01",
      "2023-01-01",
      "2022-10-01",
      "2022-09-10",
      "2022-08-01",
      "2022-05-01",
      "2022-04-01",
      "2022-03-01",
      "2022-02-01",
      "2022-01-01",
      "2021-12-01",
      "2021-11-01",
      "2021-10-01",
      "2021-08-01",
      "2021-07-01",
      "2021-06-01",
      "2021-04-01",
      "2021-03-01",
      "2021-02-10",
      "2018-07-10",
      "2018-01-10",
      "2016-08-10",
    ],
  },
  "testFailoverCleanup": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{resourceName}/replicationRecoveryPlans/{recoveryPlanName}/testFailoverCleanup",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "propertiesArg",
        "wire": "properties",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
      "2026-10-31-preview",
      "2026-08-31-preview",
      "2026-07-01",
      "2026-05-31-preview",
      "2026-05-01",
      "2026-03-31-preview",
      "2026-02-01",
      "2026-01-01",
      "2025-08-01",
      "2025-02-01",
      "2025-01-01",
      "2024-10-01",
      "2024-04-01",
      "2024-02-01",
      "2024-01-01",
      "2023-08-01",
      "2023-06-01",
      "2023-04-01",
      "2023-02-01",
      "2023-01-01",
      "2022-10-01",
      "2022-09-10",
      "2022-08-01",
      "2022-05-01",
      "2022-04-01",
      "2022-03-01",
      "2022-02-01",
      "2022-01-01",
      "2021-12-01",
      "2021-11-01",
      "2021-10-01",
      "2021-08-01",
      "2021-07-01",
      "2021-06-01",
      "2021-04-01",
      "2021-03-01",
      "2021-02-10",
      "2018-07-10",
      "2018-01-10",
      "2016-08-10",
    ],
  },
  "unplannedFailover": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{resourceName}/replicationRecoveryPlans/{recoveryPlanName}/unplannedFailover",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "propertiesArg",
        "wire": "properties",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
      "2026-10-31-preview",
      "2026-08-31-preview",
      "2026-07-01",
      "2026-05-31-preview",
      "2026-05-01",
      "2026-03-31-preview",
      "2026-02-01",
      "2026-01-01",
      "2025-08-01",
      "2025-02-01",
      "2025-01-01",
      "2024-10-01",
      "2024-04-01",
      "2024-02-01",
      "2024-01-01",
      "2023-08-01",
      "2023-06-01",
      "2023-04-01",
      "2023-02-01",
      "2023-01-01",
      "2022-10-01",
      "2022-09-10",
      "2022-08-01",
      "2022-05-01",
      "2022-04-01",
      "2022-03-01",
      "2022-02-01",
      "2022-01-01",
      "2021-12-01",
      "2021-11-01",
      "2021-10-01",
      "2021-08-01",
      "2021-07-01",
      "2021-06-01",
      "2021-04-01",
      "2021-03-01",
      "2021-02-10",
      "2018-07-10",
      "2018-01-10",
      "2016-08-10",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.RecoveryServices",
    "resourceType": "vaults/replicationRecoveryPlans",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{resourceName}/replicationRecoveryPlans/{recoveryPlanName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "resourceName": "resourceName",
      "recoveryPlanName": "name",
    },
    "knownApiVersions": [
      "2026-11-01",
      "2026-10-31-preview",
      "2026-08-31-preview",
      "2026-07-01",
      "2026-05-31-preview",
      "2026-05-01",
      "2026-03-31-preview",
      "2026-02-01",
      "2026-01-01",
      "2025-08-01",
      "2025-02-01",
      "2025-01-01",
      "2024-10-01",
      "2024-04-01",
      "2024-02-01",
      "2024-01-01",
      "2023-08-01",
      "2023-06-01",
      "2023-04-01",
      "2023-02-01",
      "2023-01-01",
      "2022-10-01",
      "2022-09-10",
      "2022-08-01",
      "2022-05-01",
      "2022-04-01",
      "2022-03-01",
      "2022-02-01",
      "2022-01-01",
      "2021-12-01",
      "2021-11-01",
      "2021-10-01",
      "2021-08-01",
      "2021-07-01",
      "2021-06-01",
      "2021-04-01",
      "2021-03-01",
      "2021-02-10",
      "2018-07-10",
      "2018-01-10",
      "2016-08-10",
    ],
    "fieldVersions": [
      [
        "properties.groups[].startGroupActions[].customDetails.instanceType",
        "2021-06-01",
        null,
      ],
      [
        "properties.groups[].endGroupActions[].customDetails.instanceType",
        "2021-06-01",
        null,
      ],
      [
        "properties.providerSpecificInput",
        "2018-07-10",
        null,
      ],
      [
        "properties.providerSpecificInput[].instanceType",
        "2018-07-10",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const RecoveryPlanProtectedItemInput = z.object({
  "id": z.string().describe("The ARM Id of the recovery plan protected item.")
    .nullish(),
  "virtualMachineId": z.string().describe("The virtual machine Id.").nullish(),
});

const RecoveryPlanActionDetailsInput = z.looseObject({
  "instanceType": z.string().describe(
    "Gets the type of action details (see RecoveryPlanActionDetailsTypes enum for possible values).",
  ),
});

const RecoveryPlanActionInput = z.object({
  "actionName": z.string().describe("The action name."),
  "failoverTypes": z.array(z.string()).describe("The list of failover types."),
  "failoverDirections": z.array(z.string()).describe(
    "The list of failover directions.",
  ),
  "customDetails": RecoveryPlanActionDetailsInput.describe(
    "The custom details.",
  ),
});

const RecoveryPlanGroupInput = z.object({
  "groupType": z.string().describe(
    "The group type. Known values: Shutdown, Boot, Failover.",
  ),
  "replicationProtectedItems": z.array(RecoveryPlanProtectedItemInput).describe(
    "The list of protected items.",
  ).nullish(),
  "startGroupActions": z.array(RecoveryPlanActionInput).describe(
    "The start group actions.",
  ).nullish(),
  "endGroupActions": z.array(RecoveryPlanActionInput).describe(
    "The end group actions.",
  ).nullish(),
});

const RecoveryPlanProviderSpecificInputInput = z.looseObject({
  "instanceType": z.string().describe("Gets the Instance type."),
});

const RecoveryPlanProtectedItemCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "virtualMachineId": z.string().nullish(),
});

const RecoveryPlanAutomationRunbookActionDetailsCreate: z.ZodType = z.object({
  "instanceType": z.literal("AutomationRunbookActionDetails"),
  "runbookId": z.string().nullish(),
  "timeout": z.string().nullish(),
  "fabricLocation": z.string().nullish(),
});

const RecoveryPlanManualActionDetailsCreate: z.ZodType = z.object({
  "instanceType": z.literal("ManualActionDetails"),
  "description": z.string().nullish(),
});

const RecoveryPlanScriptActionDetailsCreate: z.ZodType = z.object({
  "instanceType": z.literal("ScriptActionDetails"),
  "path": z.string().nullish(),
  "timeout": z.string().nullish(),
  "fabricLocation": z.string().nullish(),
});

const RecoveryPlanActionDetailsCreate: z.ZodType = z.union([
  RecoveryPlanAutomationRunbookActionDetailsCreate,
  RecoveryPlanManualActionDetailsCreate,
  RecoveryPlanScriptActionDetailsCreate,
  z.object({
    "instanceType": z.string().nullish(),
  }),
]);

const RecoveryPlanActionCreate: z.ZodType = z.object({
  "actionName": z.string().nullish(),
  "failoverTypes": z.array(z.string()).nullish(),
  "failoverDirections": z.array(z.string()).nullish(),
  "customDetails": RecoveryPlanActionDetailsCreate.nullish(),
});

const RecoveryPlanGroupCreate: z.ZodType = z.object({
  "groupType": z.string().nullish(),
  "replicationProtectedItems": z.array(RecoveryPlanProtectedItemCreate)
    .nullish(),
  "startGroupActions": z.array(RecoveryPlanActionCreate).nullish(),
  "endGroupActions": z.array(RecoveryPlanActionCreate).nullish(),
});

const ExtendedLocationCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "type": z.string().nullish(),
});

const RecoveryPlanA2AInputCreate: z.ZodType = z.object({
  "instanceType": z.literal("A2A"),
  "primaryZone": z.string().nullish(),
  "recoveryZone": z.string().nullish(),
  "primaryExtendedLocation": ExtendedLocationCreate.nullish(),
  "recoveryExtendedLocation": ExtendedLocationCreate.nullish(),
});

const RecoveryPlanProviderSpecificInputCreate: z.ZodType = z.union([
  RecoveryPlanA2AInputCreate,
  z.object({
    "instanceType": z.string().nullish(),
  }),
]);

const CreateRecoveryPlanInputPropertiesCreate: z.ZodType = z.object({
  "primaryFabricId": z.string().nullish(),
  "recoveryFabricId": z.string().nullish(),
  "failoverDeploymentModel": z.string().nullish(),
  "groups": z.array(RecoveryPlanGroupCreate).nullish(),
  "providerSpecificInput": z.array(RecoveryPlanProviderSpecificInputCreate)
    .nullish(),
});

const RecoveryPlanProtectedItemUpdate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "virtualMachineId": z.string().nullish(),
});

const RecoveryPlanAutomationRunbookActionDetailsUpdate: z.ZodType = z.object({
  "instanceType": z.literal("AutomationRunbookActionDetails"),
  "runbookId": z.string().nullish(),
  "timeout": z.string().nullish(),
  "fabricLocation": z.string().nullish(),
});

const RecoveryPlanManualActionDetailsUpdate: z.ZodType = z.object({
  "instanceType": z.literal("ManualActionDetails"),
  "description": z.string().nullish(),
});

const RecoveryPlanScriptActionDetailsUpdate: z.ZodType = z.object({
  "instanceType": z.literal("ScriptActionDetails"),
  "path": z.string().nullish(),
  "timeout": z.string().nullish(),
  "fabricLocation": z.string().nullish(),
});

const RecoveryPlanActionDetailsUpdate: z.ZodType = z.union([
  RecoveryPlanAutomationRunbookActionDetailsUpdate,
  RecoveryPlanManualActionDetailsUpdate,
  RecoveryPlanScriptActionDetailsUpdate,
  z.object({
    "instanceType": z.string().nullish(),
  }),
]);

const RecoveryPlanActionUpdate: z.ZodType = z.object({
  "actionName": z.string().nullish(),
  "failoverTypes": z.array(z.string()).nullish(),
  "failoverDirections": z.array(z.string()).nullish(),
  "customDetails": RecoveryPlanActionDetailsUpdate.nullish(),
});

const RecoveryPlanGroupUpdate: z.ZodType = z.object({
  "groupType": z.string().nullish(),
  "replicationProtectedItems": z.array(RecoveryPlanProtectedItemUpdate)
    .nullish(),
  "startGroupActions": z.array(RecoveryPlanActionUpdate).nullish(),
  "endGroupActions": z.array(RecoveryPlanActionUpdate).nullish(),
});

const UpdateRecoveryPlanInputPropertiesUpdate: z.ZodType = z.object({
  "groups": z.array(RecoveryPlanGroupUpdate).nullish(),
});

const RecoveryPlanProviderSpecificFailoverInputInput = z.looseObject({
  "instanceType": z.string().describe("The class type."),
});

const RecoveryPlanPlannedFailoverInputPropertiesInput = z.object({
  "failoverDirection": z.string().describe(
    "The failover direction. Known values: PrimaryToRecovery, RecoveryToPrimary.",
  ),
  "providerSpecificDetails": z.array(
    RecoveryPlanProviderSpecificFailoverInputInput,
  ).describe("The provider specific properties.").nullish(),
});

const RecoveryPlanTestFailoverInputPropertiesInput = z.object({
  "failoverDirection": z.string().describe(
    "The failover direction. Known values: PrimaryToRecovery, RecoveryToPrimary.",
  ),
  "networkType": z.string().describe(
    "The network type to be used for test failover.",
  ),
  "networkId": z.string().describe(
    "The Id of the network to be used for test failover.",
  ).nullish(),
  "providerSpecificDetails": z.array(
    RecoveryPlanProviderSpecificFailoverInputInput,
  ).describe("The provider specific properties.").nullish(),
});

const RecoveryPlanTestFailoverCleanupInputPropertiesInput = z.object({
  "comments": z.string().describe("The test failover cleanup comments.")
    .nullish(),
});

const RecoveryPlanUnplannedFailoverInputPropertiesInput = z.object({
  "failoverDirection": z.string().describe(
    "The failover direction. Known values: PrimaryToRecovery, RecoveryToPrimary.",
  ),
  "sourceSiteOperations": z.string().describe(
    "A value indicating whether source site operations are required. Known values: Required, NotRequired.",
  ),
  "providerSpecificDetails": z.array(
    RecoveryPlanProviderSpecificFailoverInputInput,
  ).describe("The provider specific properties.").nullish(),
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

const CurrentScenarioDetails = z.looseObject({
  "scenarioName": z.string().describe("Scenario name.").nullish(),
  "jobId": z.string().describe("ARM Id of the job being executed.").nullish(),
  "startTime": z.string().describe("Start time of the workflow.").nullish(),
});

const RecoveryPlanProtectedItem = z.looseObject({
  "id": z.string().describe("The ARM Id of the recovery plan protected item.")
    .nullish(),
  "virtualMachineId": z.string().describe("The virtual machine Id.").nullish(),
});

const RecoveryPlanActionDetails = z.looseObject({
  "instanceType": z.string().describe(
    "Gets the type of action details (see RecoveryPlanActionDetailsTypes enum for possible values).",
  ).nullish(),
});

const RecoveryPlanAction = z.looseObject({
  "actionName": z.string().describe("The action name.").nullish(),
  "failoverTypes": z.array(z.string()).describe("The list of failover types.")
    .nullish(),
  "failoverDirections": z.array(z.string()).describe(
    "The list of failover directions.",
  ).nullish(),
  "customDetails": RecoveryPlanActionDetails.describe("The custom details.")
    .nullish(),
});

const RecoveryPlanGroup = z.looseObject({
  "groupType": z.string().describe("The group type.").nullish(),
  "replicationProtectedItems": z.array(RecoveryPlanProtectedItem).describe(
    "The list of protected items.",
  ).nullish(),
  "startGroupActions": z.array(RecoveryPlanAction).describe(
    "The start group actions.",
  ).nullish(),
  "endGroupActions": z.array(RecoveryPlanAction).describe(
    "The end group actions.",
  ).nullish(),
});

const RecoveryPlanProviderSpecificDetails = z.looseObject({
  "instanceType": z.string().describe("Gets the Instance type.").nullish(),
});

const RecoveryPlanProperties = z.looseObject({
  "friendlyName": z.string().describe("The friendly name.").nullish(),
  "primaryFabricId": z.string().describe("The primary fabric Id.").nullish(),
  "primaryFabricFriendlyName": z.string().describe(
    "The primary fabric friendly name.",
  ).nullish(),
  "recoveryFabricId": z.string().describe("The recovery fabric Id.").nullish(),
  "recoveryFabricFriendlyName": z.string().describe(
    "The recovery fabric friendly name.",
  ).nullish(),
  "failoverDeploymentModel": z.string().describe(
    "The failover deployment model.",
  ).nullish(),
  "replicationProviders": z.array(z.string()).describe(
    "The list of replication providers.",
  ).nullish(),
  "allowedOperations": z.array(z.string()).describe(
    "The list of allowed operations.",
  ).nullish(),
  "lastPlannedFailoverTime": z.string().describe(
    "The start time of the last planned failover.",
  ).nullish(),
  "lastUnplannedFailoverTime": z.string().describe(
    "The start time of the last unplanned failover.",
  ).nullish(),
  "lastTestFailoverTime": z.string().describe(
    "The start time of the last test failover.",
  ).nullish(),
  "currentScenario": CurrentScenarioDetails.describe(
    "The current scenario details.",
  ).nullish(),
  "currentScenarioStatus": z.string().describe("The recovery plan status.")
    .nullish(),
  "currentScenarioStatusDescription": z.string().describe(
    "The recovery plan status description.",
  ).nullish(),
  "groups": z.array(RecoveryPlanGroup).describe("The recovery plan groups.")
    .nullish(),
  "providerSpecificDetails": z.array(RecoveryPlanProviderSpecificDetails)
    .describe("The provider id and provider specific details.").nullish(),
});

const RecoveryPlan = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Name of the recovery plan.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": RecoveryPlanProperties.describe("The custom details.")
    .nullish(),
  "location": z.string().describe("Resource Location").nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": CreateRecoveryPlanInputPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": UpdateRecoveryPlanInputPropertiesUpdate.nullish(),
});

const REQUIRED: string[] = ["properties"];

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
  "subscriptionId": z.string().describe(
    "Subscription ID; defaults to AZURE_SUBSCRIPTION_ID.",
  ).optional(),
  "resourceGroupName": z.string().describe("Path parameter resourceGroupName.")
    .optional(),
  "resourceName": z.string().describe("Path parameter resourceName.")
    .optional(),
  "name": z.string().describe(
    "Name of the vault-replication-recovery-plan (path parameter recoveryPlanName).",
  ).optional(),
  "properties": z.object({
    "primaryFabricId": z.string().describe("The primary fabric Id.").nullish(),
    "recoveryFabricId": z.string().describe("The recovery fabric Id.")
      .nullish(),
    "failoverDeploymentModel": z.string().describe(
      "The failover deployment model. Known values: NotApplicable, Classic, ResourceManager.",
    ).nullish(),
    "groups": z.array(RecoveryPlanGroupInput).describe(
      "The recovery plan groups.",
    ).nullish(),
    "providerSpecificInput": z.array(RecoveryPlanProviderSpecificInputInput)
      .describe("The provider specific input.").nullish(),
  }).describe("Recovery plan creation properties.").nullish(),
});

/** Swamp extension model for Microsoft.RecoveryServices/vaults/replicationRecoveryPlans. Registered at `@swamp/azure/recoveryservices/vault-replication-recovery-plan`. */
export const model = {
  type: "@swamp/azure/recoveryservices/vault-replication-recovery-plan",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, resourceName, name, properties",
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
        "Microsoft.RecoveryServices/vaults/replicationRecoveryPlans as last read from Azure",
      schema: RecoveryPlan,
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
        "A vault-replication-recovery-plan found by list, named from its ARM ID",
      schema: RecoveryPlan,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the vault-replication-recovery-plan, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets the details of the recovery plan.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the vault-replication-recovery-plan is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "The operation to update a recovery plan.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete a recovery plan.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List vault-replication-recovery-plan resources; each is stored as an item named from its ARM ID. Operations: list.",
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
    "failoverCancel": {
      description: "The operation to cancel the failover of a recovery plan.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["failoverCancel"],
          "failoverCancel",
          args,
          true,
        ),
    },
    "failoverCommit": {
      description: "The operation to commit the failover of a recovery plan.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["failoverCommit"],
          "failoverCommit",
          args,
          true,
        ),
    },
    "plannedFailover": {
      description:
        "The operation to start the planned failover of a recovery plan.",
      arguments: z.object({
        "propertiesArg": RecoveryPlanPlannedFailoverInputPropertiesInput
          .describe("The recovery plan planned failover input properties.")
          .nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["plannedFailover"],
          "plannedFailover",
          args,
          true,
        ),
    },
    "reprotect": {
      description:
        "The operation to reprotect(reverse replicate) a recovery plan. This api is for deprecated scenarios and no longer works.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["reprotect"], "reprotect", args, true),
    },
    "testFailover": {
      description:
        "The operation to start the test failover of a recovery plan.",
      arguments: z.object({
        "propertiesArg": RecoveryPlanTestFailoverInputPropertiesInput.describe(
          "The recovery plan test failover input properties.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["testFailover"],
          "testFailover",
          args,
          true,
        ),
    },
    "testFailoverCleanup": {
      description: "The operation to cleanup test failover of a recovery plan.",
      arguments: z.object({
        "propertiesArg": RecoveryPlanTestFailoverCleanupInputPropertiesInput
          .describe("The recovery plan test failover cleanup input properties.")
          .nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["testFailoverCleanup"],
          "testFailoverCleanup",
          args,
          true,
        ),
    },
    "unplannedFailover": {
      description:
        "The operation to start the unplanned failover of a recovery plan.",
      arguments: z.object({
        "propertiesArg": RecoveryPlanUnplannedFailoverInputPropertiesInput
          .describe("The recovery plan unplanned failover input properties.")
          .nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["unplannedFailover"],
          "unplannedFailover",
          args,
          true,
        ),
    },
  },
};
