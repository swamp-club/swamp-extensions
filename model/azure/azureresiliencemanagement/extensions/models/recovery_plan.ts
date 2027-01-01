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

// Auto-generated extension model for @swamp/azure/azureresiliencemanagement/recovery-plan
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.AzureResilienceManagement/recoveryPlans.
 *
 * Represents a recovery orchestration plan resource in the Azure Resilience Management provider namespace.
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
      "/providers/Microsoft.Management/serviceGroups/{serviceGroupName}/providers/Microsoft.AzureResilienceManagement/recoveryPlans/{recoveryPlanName}",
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
      "/providers/Microsoft.Management/serviceGroups/{serviceGroupName}/providers/Microsoft.AzureResilienceManagement/recoveryPlans/{recoveryPlanName}",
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
      "/providers/Microsoft.Management/serviceGroups/{serviceGroupName}/providers/Microsoft.AzureResilienceManagement/recoveryPlans/{recoveryPlanName}",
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
      "/providers/Microsoft.Management/serviceGroups/{serviceGroupName}/providers/Microsoft.AzureResilienceManagement/recoveryPlans/{recoveryPlanName}",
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
      "/providers/Microsoft.Management/serviceGroups/{serviceGroupName}/providers/Microsoft.AzureResilienceManagement/recoveryPlans",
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
  "list:recoveryPlansList": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.Management/serviceGroups/{serviceGroupName}/providers/Microsoft.AzureResilienceManagement/recoveryPlans",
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
  "finalize": {
    "verb": "POST",
    "path":
      "/providers/Microsoft.Management/serviceGroups/{serviceGroupName}/providers/Microsoft.AzureResilienceManagement/recoveryPlans/{recoveryPlanName}/finalize",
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
    "headers": [
      {
        "arg": "operation-id",
        "wire": "operation-id",
      },
    ],
  },
  "updateResources": {
    "verb": "POST",
    "path":
      "/providers/Microsoft.Management/serviceGroups/{serviceGroupName}/providers/Microsoft.AzureResilienceManagement/recoveryPlans/{recoveryPlanName}/updateResources",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "resourcesToUpdate",
        "wire": "resourcesToUpdate",
      },
      {
        "arg": "resourcesToRemove",
        "wire": "resourcesToRemove",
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
  "validateForOperation": {
    "verb": "POST",
    "path":
      "/providers/Microsoft.Management/serviceGroups/{serviceGroupName}/providers/Microsoft.AzureResilienceManagement/recoveryPlans/{recoveryPlanName}/validateForOperation",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "operationName",
        "wire": "operationName",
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
  "validateForFailover": {
    "verb": "POST",
    "path":
      "/providers/Microsoft.Management/serviceGroups/{serviceGroupName}/providers/Microsoft.AzureResilienceManagement/recoveryPlans/{recoveryPlanName}/validateForFailover",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "failoverDirection",
        "wire": "failoverDirection",
      },
      {
        "arg": "failoverRequestProperties",
        "wire": "failoverRequestProperties",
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
  "validateForFailoverCommit": {
    "verb": "POST",
    "path":
      "/providers/Microsoft.Management/serviceGroups/{serviceGroupName}/providers/Microsoft.AzureResilienceManagement/recoveryPlans/{recoveryPlanName}/validateForFailoverCommit",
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
    "headers": [
      {
        "arg": "operation-id",
        "wire": "operation-id",
      },
    ],
  },
  "validateForTestFailover": {
    "verb": "POST",
    "path":
      "/providers/Microsoft.Management/serviceGroups/{serviceGroupName}/providers/Microsoft.AzureResilienceManagement/recoveryPlans/{recoveryPlanName}/validateForTestFailover",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "failoverDirection",
        "wire": "failoverDirection",
      },
      {
        "arg": "failoverRequestProperties",
        "wire": "failoverRequestProperties",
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
  "validateForTestFailoverCleanup": {
    "verb": "POST",
    "path":
      "/providers/Microsoft.Management/serviceGroups/{serviceGroupName}/providers/Microsoft.AzureResilienceManagement/recoveryPlans/{recoveryPlanName}/validateForTestFailoverCleanup",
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
    "headers": [
      {
        "arg": "operation-id",
        "wire": "operation-id",
      },
    ],
  },
  "validateForReprotect": {
    "verb": "POST",
    "path":
      "/providers/Microsoft.Management/serviceGroups/{serviceGroupName}/providers/Microsoft.AzureResilienceManagement/recoveryPlans/{recoveryPlanName}/validateForReprotect",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "reprotectRequestProperties",
        "wire": "reprotectRequestProperties",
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
  "checkReadiness": {
    "verb": "POST",
    "path":
      "/providers/Microsoft.Management/serviceGroups/{serviceGroupName}/providers/Microsoft.AzureResilienceManagement/recoveryPlans/{recoveryPlanName}/checkReadiness",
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
    "headers": [
      {
        "arg": "operation-id",
        "wire": "operation-id",
      },
    ],
  },
  "failover": {
    "verb": "POST",
    "path":
      "/providers/Microsoft.Management/serviceGroups/{serviceGroupName}/providers/Microsoft.AzureResilienceManagement/recoveryPlans/{recoveryPlanName}/failover",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "failoverDirection",
        "wire": "failoverDirection",
      },
      {
        "arg": "failoverRequestProperties",
        "wire": "failoverRequestProperties",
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
  "failoverCommit": {
    "verb": "POST",
    "path":
      "/providers/Microsoft.Management/serviceGroups/{serviceGroupName}/providers/Microsoft.AzureResilienceManagement/recoveryPlans/{recoveryPlanName}/failoverCommit",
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
    "headers": [
      {
        "arg": "operation-id",
        "wire": "operation-id",
      },
    ],
  },
  "reprotect": {
    "verb": "POST",
    "path":
      "/providers/Microsoft.Management/serviceGroups/{serviceGroupName}/providers/Microsoft.AzureResilienceManagement/recoveryPlans/{recoveryPlanName}/reprotect",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "reprotectRequestProperties",
        "wire": "reprotectRequestProperties",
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
  "testFailover": {
    "verb": "POST",
    "path":
      "/providers/Microsoft.Management/serviceGroups/{serviceGroupName}/providers/Microsoft.AzureResilienceManagement/recoveryPlans/{recoveryPlanName}/testFailover",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "failoverDirection",
        "wire": "failoverDirection",
      },
      {
        "arg": "failoverRequestProperties",
        "wire": "failoverRequestProperties",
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
  "testFailoverCleanup": {
    "verb": "POST",
    "path":
      "/providers/Microsoft.Management/serviceGroups/{serviceGroupName}/providers/Microsoft.AzureResilienceManagement/recoveryPlans/{recoveryPlanName}/testFailoverCleanup",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "comments",
        "wire": "comments",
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
  "recoveryPlanActionsFinalize": {
    "verb": "POST",
    "path":
      "/providers/Microsoft.Management/serviceGroups/{serviceGroupName}/providers/Microsoft.AzureResilienceManagement/recoveryPlans/{recoveryPlanName}/finalize",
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
    "headers": [
      {
        "arg": "operation-id",
        "wire": "operation-id",
      },
    ],
  },
  "recoveryPlanActionsUpdateResources": {
    "verb": "POST",
    "path":
      "/providers/Microsoft.Management/serviceGroups/{serviceGroupName}/providers/Microsoft.AzureResilienceManagement/recoveryPlans/{recoveryPlanName}/updateResources",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "resourcesToUpdate",
        "wire": "resourcesToUpdate",
      },
      {
        "arg": "resourcesToRemove",
        "wire": "resourcesToRemove",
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
  "recoveryPlanActionsValidateForOperation": {
    "verb": "POST",
    "path":
      "/providers/Microsoft.Management/serviceGroups/{serviceGroupName}/providers/Microsoft.AzureResilienceManagement/recoveryPlans/{recoveryPlanName}/validateForOperation",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "operationName",
        "wire": "operationName",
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
  "recoveryPlanActionsValidateForFailover": {
    "verb": "POST",
    "path":
      "/providers/Microsoft.Management/serviceGroups/{serviceGroupName}/providers/Microsoft.AzureResilienceManagement/recoveryPlans/{recoveryPlanName}/validateForFailover",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "failoverDirection",
        "wire": "failoverDirection",
      },
      {
        "arg": "failoverRequestProperties",
        "wire": "failoverRequestProperties",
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
  "recoveryPlanActionsValidateForFailoverCommit": {
    "verb": "POST",
    "path":
      "/providers/Microsoft.Management/serviceGroups/{serviceGroupName}/providers/Microsoft.AzureResilienceManagement/recoveryPlans/{recoveryPlanName}/validateForFailoverCommit",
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
    "headers": [
      {
        "arg": "operation-id",
        "wire": "operation-id",
      },
    ],
  },
  "recoveryPlanActionsValidateForTestFailover": {
    "verb": "POST",
    "path":
      "/providers/Microsoft.Management/serviceGroups/{serviceGroupName}/providers/Microsoft.AzureResilienceManagement/recoveryPlans/{recoveryPlanName}/validateForTestFailover",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "failoverDirection",
        "wire": "failoverDirection",
      },
      {
        "arg": "failoverRequestProperties",
        "wire": "failoverRequestProperties",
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
  "recoveryPlanActionsValidateForTestFailoverCleanup": {
    "verb": "POST",
    "path":
      "/providers/Microsoft.Management/serviceGroups/{serviceGroupName}/providers/Microsoft.AzureResilienceManagement/recoveryPlans/{recoveryPlanName}/validateForTestFailoverCleanup",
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
    "headers": [
      {
        "arg": "operation-id",
        "wire": "operation-id",
      },
    ],
  },
  "recoveryPlanActionsValidateForReprotect": {
    "verb": "POST",
    "path":
      "/providers/Microsoft.Management/serviceGroups/{serviceGroupName}/providers/Microsoft.AzureResilienceManagement/recoveryPlans/{recoveryPlanName}/validateForReprotect",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "reprotectRequestProperties",
        "wire": "reprotectRequestProperties",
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
  "recoveryPlanActionsCheckReadiness": {
    "verb": "POST",
    "path":
      "/providers/Microsoft.Management/serviceGroups/{serviceGroupName}/providers/Microsoft.AzureResilienceManagement/recoveryPlans/{recoveryPlanName}/checkReadiness",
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
    "headers": [
      {
        "arg": "operation-id",
        "wire": "operation-id",
      },
    ],
  },
  "validateForRestore": {
    "verb": "POST",
    "path":
      "/providers/Microsoft.Management/serviceGroups/{serviceGroupName}/providers/Microsoft.AzureResilienceManagement/recoveryPlans/{recoveryPlanName}/validateForRestore",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "resourceFilter",
        "wire": "resourceFilter",
      },
      {
        "arg": "recoveryPointPolicy",
        "wire": "recoveryPointPolicy",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-12-31-preview",
      "2026-12-30-preview",
    ],
    "headers": [
      {
        "arg": "operation-id",
        "wire": "operation-id",
      },
    ],
  },
  "restore": {
    "verb": "POST",
    "path":
      "/providers/Microsoft.Management/serviceGroups/{serviceGroupName}/providers/Microsoft.AzureResilienceManagement/recoveryPlans/{recoveryPlanName}/restore",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "resourceFilter",
        "wire": "resourceFilter",
      },
      {
        "arg": "recoveryPointPolicy",
        "wire": "recoveryPointPolicy",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-12-31-preview",
      "2026-12-30-preview",
    ],
    "headers": [
      {
        "arg": "operation-id",
        "wire": "operation-id",
      },
    ],
  },
  "fetchRecoveryPoints": {
    "verb": "POST",
    "path":
      "/providers/Microsoft.Management/serviceGroups/{serviceGroupName}/providers/Microsoft.AzureResilienceManagement/recoveryPlans/{recoveryPlanName}/fetchRecoveryPoints",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "recoveryPointPolicy",
        "wire": "recoveryPointPolicy",
      },
      {
        "arg": "recoveryGroups",
        "wire": "recoveryGroups",
      },
      {
        "arg": "recoveryResources",
        "wire": "recoveryResources",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-12-31-preview",
      "2026-12-30-preview",
    ],
    "headers": [
      {
        "arg": "operation-id",
        "wire": "operation-id",
      },
    ],
  },
  "recoveryPlanActionsFailover": {
    "verb": "POST",
    "path":
      "/providers/Microsoft.Management/serviceGroups/{serviceGroupName}/providers/Microsoft.AzureResilienceManagement/recoveryPlans/{recoveryPlanName}/failover",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "failoverDirection",
        "wire": "failoverDirection",
      },
      {
        "arg": "failoverRequestProperties",
        "wire": "failoverRequestProperties",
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
  "recoveryPlanActionsFailoverCommit": {
    "verb": "POST",
    "path":
      "/providers/Microsoft.Management/serviceGroups/{serviceGroupName}/providers/Microsoft.AzureResilienceManagement/recoveryPlans/{recoveryPlanName}/failoverCommit",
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
    "headers": [
      {
        "arg": "operation-id",
        "wire": "operation-id",
      },
    ],
  },
  "recoveryPlanActionsReprotect": {
    "verb": "POST",
    "path":
      "/providers/Microsoft.Management/serviceGroups/{serviceGroupName}/providers/Microsoft.AzureResilienceManagement/recoveryPlans/{recoveryPlanName}/reprotect",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "reprotectRequestProperties",
        "wire": "reprotectRequestProperties",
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
  "recoveryPlanActionsTestFailover": {
    "verb": "POST",
    "path":
      "/providers/Microsoft.Management/serviceGroups/{serviceGroupName}/providers/Microsoft.AzureResilienceManagement/recoveryPlans/{recoveryPlanName}/testFailover",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "failoverDirection",
        "wire": "failoverDirection",
      },
      {
        "arg": "failoverRequestProperties",
        "wire": "failoverRequestProperties",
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
  "recoveryPlanActionsTestFailoverCleanup": {
    "verb": "POST",
    "path":
      "/providers/Microsoft.Management/serviceGroups/{serviceGroupName}/providers/Microsoft.AzureResilienceManagement/recoveryPlans/{recoveryPlanName}/testFailoverCleanup",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "comments",
        "wire": "comments",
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
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.AzureResilienceManagement",
    "resourceType": "recoveryPlans",
    "instancePath":
      "/providers/Microsoft.Management/serviceGroups/{serviceGroupName}/providers/Microsoft.AzureResilienceManagement/recoveryPlans/{recoveryPlanName}",
    "pathParams": {
      "serviceGroupName": "serviceGroupName",
      "recoveryPlanName": "name",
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
        "properties.recoveryGroupsSetting.defaultGroup.properties.resiliencyGroupProperties",
        "2026-11-30-preview",
        null,
      ],
      [
        "properties.recoveryGroupsSetting.defaultGroup.properties.resiliencyGroupProperties.resiliencyType",
        "2026-11-30-preview",
        null,
      ],
      [
        "properties.recoveryGroupsSetting.additionalGroups[].properties.resiliencyGroupProperties",
        "2026-11-30-preview",
        null,
      ],
      [
        "properties.recoveryGroupsSetting.additionalGroups[].properties.resiliencyGroupProperties.resiliencyType",
        "2026-11-30-preview",
        null,
      ],
      [
        "properties.resiliencyPlanProperties",
        "2026-11-30-preview",
        null,
      ],
      [
        "properties.resiliencyPlanProperties.resiliencyType",
        "2026-11-30-preview",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const RecoveryGroupBaseActionInput: z.ZodType = z.looseObject({
  "name": z.string().describe(
    "The name of the recovery orchestration group action.",
  ),
  "description": z.string().describe(
    "A description of the recovery orchestration group action, containing the instructions to be performed during this action.",
  ).nullish(),
  "type": z.string().describe(
    "The type of the recovery orchestration group action. Known values: ManualAction, CustomRunbook.",
  ),
  "timeoutInMinutes": z.number().int().describe(
    "The maximum amount of time, in minutes, allowed for the action to complete before it times out.",
  ),
});

const RecoveryGroupResiliencyPropertiesInput: z.ZodType = z.looseObject({
  "resiliencyType": z.string().describe(
    "The resiliency type represented by these properties. Known values: InfrastructureResiliency, CyberResiliency.",
  ),
});

const RecoveryGroupPropertiesInput: z.ZodType = z.object({
  "groupUniqueId": z.string().describe(
    "A unique id for the recovery orchestration group, which is a GUID.",
  ),
  "orderId": z.number().int().describe(
    "The order ID of the recovery orchestration group.",
  ),
  "description": z.string().describe(
    "A description of the recovery orchestration group.",
  ),
  "preActions": z.array(RecoveryGroupBaseActionInput).describe(
    "Pre-actions for the recovery orchestration group.",
  ).nullish(),
  "postActions": z.array(RecoveryGroupBaseActionInput).describe(
    "Post-actions for the recovery orchestration group.",
  ).nullish(),
  "resiliencyGroupProperties": RecoveryGroupResiliencyPropertiesInput.describe(
    "Resiliency-specific properties for the recovery orchestration group.",
  ).nullish(),
});

const RecoveryGroupInput: z.ZodType = z.object({
  "name": z.string().describe(
    "The unique name (GUID) of the recovery orchestration group.",
  ).nullish(),
  "properties": RecoveryGroupPropertiesInput.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

const RecoveryGroupsSettingInput: z.ZodType = z.object({
  "defaultGroup": RecoveryGroupInput.describe(
    "The default recovery orchestration group setting. Every recovery orchestration plan has a default recovery orchestration group.",
  ),
  "additionalGroups": z.array(RecoveryGroupInput).describe(
    "Additional recovery orchestration group settings.",
  ).nullish(),
});

const RecoveryPlanResiliencyPropertiesInput: z.ZodType = z.looseObject({
  "resiliencyType": z.string().describe(
    "The resiliency type represented by these properties. Known values: InfrastructureResiliency, CyberResiliency.",
  ),
});

const RecoveryPlanPropertiesInput: z.ZodType = z.object({
  "planType": z.string().describe(
    "The type of the recovery orchestration plan, which can be set during creation but cannot be changed afterward. Known values: Regional, Zonal, CyberRecovery. Set at create; cannot change.",
  ),
  "planDescription": z.string().describe(
    "A description of the recovery orchestration plan.",
  ),
  "recoveryGroupsSetting": RecoveryGroupsSettingInput.describe(
    "Settings for the recovery orchestration groups associated with the recovery orchestration plan.",
  ),
  "resiliencyPlanProperties": RecoveryPlanResiliencyPropertiesInput.describe(
    "Resiliency-specific properties for the recovery plan.",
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

const RecoveryGroupManualActionCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "description": z.string().nullish(),
  "type": z.literal("ManualAction"),
  "timeoutInMinutes": z.number().int().nullish(),
});

const AssociatedIdentityCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentity": z.string().nullish(),
});

const RecoveryGroupCustomRunbookActionCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "description": z.string().nullish(),
  "type": z.literal("CustomRunbook"),
  "timeoutInMinutes": z.number().int().nullish(),
  "actionResourceId": z.string().nullish(),
  "parameters": z.record(z.string(), z.string().nullable()).nullish(),
  "associatedIdentity": AssociatedIdentityCreate.nullish(),
});

const RecoveryGroupBaseActionCreate: z.ZodType = z.union([
  RecoveryGroupManualActionCreate,
  RecoveryGroupCustomRunbookActionCreate,
  z.object({
    "name": z.string().nullish(),
    "description": z.string().nullish(),
    "type": z.string().nullish(),
    "timeoutInMinutes": z.number().int().nullish(),
  }),
]);

const InfrastructureResiliencyGroupPropertiesCreate: z.ZodType = z.object({
  "resiliencyType": z.literal("InfrastructureResiliency"),
});

const RecoveryConfigProfileAssociationCreate: z.ZodType = z.object({
  "workloadType": z.string().nullish(),
  "recoveryConfigProfileId": z.string().nullish(),
});

const CyberResiliencyGroupPropertiesCreate: z.ZodType = z.object({
  "resiliencyType": z.literal("CyberResiliency"),
  "recoveryConfigProfileAssociations": z.array(
    RecoveryConfigProfileAssociationCreate,
  ).nullish(),
});

const RecoveryGroupResiliencyPropertiesCreate: z.ZodType = z.union([
  InfrastructureResiliencyGroupPropertiesCreate,
  CyberResiliencyGroupPropertiesCreate,
  z.object({
    "resiliencyType": z.string().nullish(),
  }),
]);

const RecoveryGroupPropertiesCreate: z.ZodType = z.object({
  "groupUniqueId": z.string().nullish(),
  "orderId": z.number().int().nullish(),
  "description": z.string().nullish(),
  "preActions": z.array(RecoveryGroupBaseActionCreate).nullish(),
  "postActions": z.array(RecoveryGroupBaseActionCreate).nullish(),
  "resiliencyGroupProperties": RecoveryGroupResiliencyPropertiesCreate
    .nullish(),
});

const RecoveryGroupCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "properties": RecoveryGroupPropertiesCreate.nullish(),
});

const RecoveryGroupsSettingCreate: z.ZodType = z.object({
  "defaultGroup": RecoveryGroupCreate.nullish(),
  "additionalGroups": z.array(RecoveryGroupCreate).nullish(),
});

const InfrastructureResiliencyPlanPropertiesCreate: z.ZodType = z.object({
  "resiliencyType": z.literal("InfrastructureResiliency"),
});

const TargetEnvironmentCreate: z.ZodType = z.object({
  "targetSubscriptionIds": z.array(z.string()).nullish(),
  "targetLocations": z.array(z.string()).nullish(),
});

const CyberResiliencyPlanPropertiesCreate: z.ZodType = z.object({
  "resiliencyType": z.literal("CyberResiliency"),
  "targetEnvironment": TargetEnvironmentCreate.nullish(),
});

const RecoveryPlanResiliencyPropertiesCreate: z.ZodType = z.union([
  InfrastructureResiliencyPlanPropertiesCreate,
  CyberResiliencyPlanPropertiesCreate,
  z.object({
    "resiliencyType": z.string().nullish(),
  }),
]);

const RecoveryPlanPropertiesCreate: z.ZodType = z.object({
  "planType": z.string().nullish(),
  "planDescription": z.string().nullish(),
  "recoveryGroupsSetting": RecoveryGroupsSettingCreate.nullish(),
  "resiliencyPlanProperties": RecoveryPlanResiliencyPropertiesCreate.nullish(),
});

const UserAssignedIdentityCreate: z.ZodType = z.object({});

const ManagedServiceIdentityCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityCreate.nullable().nullable(),
  ).nullish(),
});

const RecoveryGroupManualActionUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "description": z.string().nullish(),
  "type": z.literal("ManualAction"),
  "timeoutInMinutes": z.number().int().nullish(),
});

const AssociatedIdentityUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentity": z.string().nullish(),
});

const RecoveryGroupCustomRunbookActionUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "description": z.string().nullish(),
  "type": z.literal("CustomRunbook"),
  "timeoutInMinutes": z.number().int().nullish(),
  "actionResourceId": z.string().nullish(),
  "parameters": z.record(z.string(), z.string().nullable()).nullish(),
  "associatedIdentity": AssociatedIdentityUpdate.nullish(),
});

const RecoveryGroupBaseActionUpdate: z.ZodType = z.union([
  RecoveryGroupManualActionUpdate,
  RecoveryGroupCustomRunbookActionUpdate,
  z.object({
    "name": z.string().nullish(),
    "description": z.string().nullish(),
    "type": z.string().nullish(),
    "timeoutInMinutes": z.number().int().nullish(),
  }),
]);

const InfrastructureResiliencyGroupPropertiesUpdate: z.ZodType = z.object({
  "resiliencyType": z.literal("InfrastructureResiliency"),
});

const RecoveryConfigProfileAssociationUpdate: z.ZodType = z.object({
  "workloadType": z.string().nullish(),
  "recoveryConfigProfileId": z.string().nullish(),
});

const CyberResiliencyGroupPropertiesUpdate: z.ZodType = z.object({
  "resiliencyType": z.literal("CyberResiliency"),
  "recoveryConfigProfileAssociations": z.array(
    RecoveryConfigProfileAssociationUpdate,
  ).nullish(),
});

const RecoveryGroupResiliencyPropertiesUpdate: z.ZodType = z.union([
  InfrastructureResiliencyGroupPropertiesUpdate,
  CyberResiliencyGroupPropertiesUpdate,
  z.object({
    "resiliencyType": z.string().nullish(),
  }),
]);

const RecoveryGroupPropertiesUpdate: z.ZodType = z.object({
  "groupUniqueId": z.string().nullish(),
  "orderId": z.number().int().nullish(),
  "description": z.string().nullish(),
  "preActions": z.array(RecoveryGroupBaseActionUpdate).nullish(),
  "postActions": z.array(RecoveryGroupBaseActionUpdate).nullish(),
  "resiliencyGroupProperties": RecoveryGroupResiliencyPropertiesUpdate
    .nullish(),
});

const RecoveryGroupUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "properties": RecoveryGroupPropertiesUpdate.nullish(),
});

const RecoveryGroupsSettingUpdate: z.ZodType = z.object({
  "defaultGroup": RecoveryGroupUpdate.nullish(),
  "additionalGroups": z.array(RecoveryGroupUpdate).nullish(),
});

const InfrastructureResiliencyPlanPropertiesUpdate: z.ZodType = z.object({
  "resiliencyType": z.literal("InfrastructureResiliency"),
});

const TargetEnvironmentUpdate: z.ZodType = z.object({
  "targetSubscriptionIds": z.array(z.string()).nullish(),
  "targetLocations": z.array(z.string()).nullish(),
});

const CyberResiliencyPlanPropertiesUpdate: z.ZodType = z.object({
  "resiliencyType": z.literal("CyberResiliency"),
  "targetEnvironment": TargetEnvironmentUpdate.nullish(),
});

const RecoveryPlanResiliencyPropertiesUpdate: z.ZodType = z.union([
  InfrastructureResiliencyPlanPropertiesUpdate,
  CyberResiliencyPlanPropertiesUpdate,
  z.object({
    "resiliencyType": z.string().nullish(),
  }),
]);

const RecoveryPlanPropertiesUpdate: z.ZodType = z.object({
  "planDescription": z.string().nullish(),
  "recoveryGroupsSetting": RecoveryGroupsSettingUpdate.nullish(),
  "resiliencyPlanProperties": RecoveryPlanResiliencyPropertiesUpdate.nullish(),
});

const UserAssignedIdentityUpdate: z.ZodType = z.object({});

const ManagedServiceIdentityUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityUpdate.nullable().nullable(),
  ).nullish(),
});

const ResourceBaseProtectionSolutionSettingInput: z.ZodType = z.looseObject({
  "protectionSolutionType": z.string().describe(
    "A setting that indicates the resource protected with which recovery solution. Known values: None, AzureNative, AzureSiteRecovery, CrossZoneVMRecovery, CustomRunbook, AzureTemplate, AzureStorageAccount, AzureServiceBus, AzureNetAppFiles, AzureCosmosDB, AzureBackupRecoveryServices, AzureBackupDataProtection.",
  ),
});

const AssociatedIdentityInput: z.ZodType = z.object({
  "type": z.string().describe(
    "Identity type linked with the resource Known values: None, SystemAssigned, UserAssigned, SystemAssigned,UserAssigned, SystemAssigned, UserAssigned.",
  ),
  "userAssignedIdentity": z.string().describe(
    "User assigned identity id linked with the resource",
  ).nullish(),
});

const RecoveryResourceResiliencyPropertiesInput: z.ZodType = z.looseObject({
  "resiliencyType": z.string().describe(
    "The resiliency type represented by these properties. Known values: InfrastructureResiliency, CyberResiliency.",
  ),
});

const RecoveryResourcePropertiesInput: z.ZodType = z.object({
  "recoveryResourceUniqueId": z.string().describe(
    "A unique id for the recovery resource, which is a GUID.",
  ),
  "inclusionState": z.string().describe(
    "A state that indicates the resource status with respect to the recovery orchestration plan. Known values: Included, Excluded.",
  ).nullish(),
  "selectedProtectionSolutionType": z.string().describe(
    "A setting that indicates the protection solution selected. Known values: None, AzureNative, AzureSiteRecovery, CrossZoneVMRecovery, CustomRunbook, AzureTemplate, AzureStorageAccount, AzureServiceBus, AzureNetAppFiles, AzureCosmosDB, AzureBackupRecoveryServices, AzureBackupDataProtection.",
  ).nullish(),
  "selectedProtectionSolutionSetting":
    ResourceBaseProtectionSolutionSettingInput.describe(
      "Resource protection solution settings of the protection solutions recovery orchestration resource is protected with.",
    ).nullish(),
  "recoveryGroupId": z.string().describe(
    "The recovery orchestration group id associated with the recovery resources.",
  ).nullish(),
  "associatedIdentity": AssociatedIdentityInput.describe(
    "Identity details associated to the resource, which will be used for performing any operations on it",
  ).nullish(),
  "resiliencyResourceProperties": RecoveryResourceResiliencyPropertiesInput
    .describe("Resiliency-specific properties for the recovery resource.")
    .nullish(),
});

const RecoveryResourceInput: z.ZodType = z.object({
  "name": z.string().describe("The unique name (Guid) of the recovery resource")
    .nullish(),
  "properties": RecoveryResourcePropertiesInput.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

const ExecutionConfigurationsInput: z.ZodType = z.object({
  "userConsent": z.string().describe(
    "User consent for performing recovery action. Known values: Unspecified, Allowed.",
  ),
});

const FailoverRequestPropertiesInput: z.ZodType = z.object({
  "sourceLocations": z.array(z.string()).describe(
    "Source locations from where resources to be failed-over.",
  ),
  "selectedResourceIds": z.array(z.string()).describe(
    "Selected recovery resource Ids to be processed. If not provided, all qualified resources based on the source location(s) will be processed.",
  ).nullish(),
  "executionConfigurations": ExecutionConfigurationsInput.describe(
    "Execution configurations for the recovery action.",
  ).nullish(),
});

const ReprotectRequestPropertiesInput: z.ZodType = z.object({
  "selectedResourceIds": z.array(z.string()).describe(
    "Selected recovery resource Ids to be processed. If not provided, all qualified resources will be processed.",
  ).nullish(),
});

const RecoveryResourcesInputInput: z.ZodType = z.object({
  "recoveryResourceId": z.string().describe(
    "The GUID identifying the recovery resource within the selected recovery plan. This is not an Azure resource ID or a backup protected item ID.",
  ),
  "recoveryPointId": z.string().describe(
    "An optional recovery point name or full recovery point Azure resource ID. The service verifies ownership against the selected resource's backup protected items. Mutually exclusive with pointInTime and not allowed in Exclude filters.",
  ).nullish(),
  "pointInTime": z.string().describe(
    "An optional UTC timestamp for point-in-time recovery of the selected resource. Mutually exclusive with recoveryPointId and not allowed in Exclude filters. The service validates that the resource supports point-in-time recovery and that the timestamp is recoverable.",
  ).nullish(),
});

const RecoveryPointPolicyInput: z.ZodType = z.object({
  "type": z.string().describe(
    "The recovery point selection policy type. Known values: Latest, Random.",
  ),
  "startTime": z.string().describe(
    "The inclusive lower time bound. Required with endTime for Random selection when lookbackDuration is omitted; optional for Latest selection. Mutually exclusive with lookbackDuration.",
  ).nullish(),
  "endTime": z.string().describe(
    "The inclusive upper time bound. Required with startTime for Random selection when lookbackDuration is omitted; optional for Latest selection. Mutually exclusive with lookbackDuration.",
  ).nullish(),
  "lookbackDuration": z.string().describe(
    "A positive, fixed ISO 8601 duration for relative Random selection, such as P10D or PT12H. Only days, hours, minutes, and seconds are supported; calendar-dependent months and years are not supported. Mutually exclusive with startTime and endTime. The service resolves the duration to absolute bounds at execution time without modifying the saved profile.",
  ).nullish(),
  "backupType": z.array(z.string()).describe(
    "The explicit, non-empty list of unique backup mechanisms to consider. Random selection cannot include a backup type that contains log backups, even when other mechanisms are also selected.",
  ),
  "recoveryPointHealthStatus": z.string().describe(
    "The health filter for discrete recovery points. Omission means All. Log and point-in-time recovery candidates are not health-filtered. Known values: HealthyOnly, HealthyAndUnknown, All.",
  ).nullish(),
});

const RecoveryGroupsInputInput: z.ZodType = z.object({
  "recoveryGroupId": z.string().describe(
    "The GUID identifying the recovery group within the recovery plan.",
  ),
  "recoveryPointPolicy": RecoveryPointPolicyInput.describe(
    "A request-only recovery point policy for the selected recovery group. An explicit resource recovery point selection takes precedence; this policy overrides operation and profile defaults. Restore and ValidateForRestore Exclude filters cannot specify a recovery group policy.",
  ).nullish(),
});

const RestoreResourceFilterInput: z.ZodType = z.object({
  "filterType": z.string().describe(
    "Whether matching resources are included in or excluded from the request. Known values: Include, Exclude.",
  ),
  "recoveryResources": z.array(RecoveryResourcesInputInput).describe(
    "Recovery resource GUID selectors with optional per-resource recovery point IDs or point-in-time selections. Duplicate recoveryResourceId values are not allowed.",
  ).nullish(),
  "workloadTypes": z.array(z.string()).describe(
    "Workload selectors combined with the recovery resource and recovery group selectors by union.",
  ).nullish(),
  "recoveryGroups": z.array(RecoveryGroupsInputInput).describe(
    "Recovery group selectors and optional request-only recovery point policy overrides. Duplicate recoveryGroupId values are not allowed.",
  ).nullish(),
});

const RecoveryResourcePolicySetInput: z.ZodType = z.object({
  "recoveryResourceIds": z.array(z.string()).describe(
    "GUIDs identifying recovery resources within the recovery plan.",
  ),
  "recoveryPointPolicy": RecoveryPointPolicyInput.describe(
    "The recovery point policy override shared by the recovery resources in this set.",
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

const RecoveryGroupBaseAction: z.ZodType = z.looseObject({
  "name": z.string().describe(
    "The name of the recovery orchestration group action.",
  ).nullish(),
  "description": z.string().describe(
    "A description of the recovery orchestration group action, containing the instructions to be performed during this action.",
  ).nullish(),
  "type": z.string().describe(
    "The type of the recovery orchestration group action.",
  ).nullish(),
  "timeoutInMinutes": z.number().int().describe(
    "The maximum amount of time, in minutes, allowed for the action to complete before it times out.",
  ).nullish(),
});

const RecoveryGroupResiliencyProperties: z.ZodType = z.looseObject({
  "resiliencyType": z.string().describe(
    "The resiliency type represented by these properties.",
  ).nullish(),
});

const RecoveryGroupProperties: z.ZodType = z.looseObject({
  "groupUniqueId": z.string().describe(
    "A unique id for the recovery orchestration group, which is a GUID.",
  ).nullish(),
  "orderId": z.number().int().describe(
    "The order ID of the recovery orchestration group.",
  ).nullish(),
  "description": z.string().describe(
    "A description of the recovery orchestration group.",
  ).nullish(),
  "preActions": z.array(RecoveryGroupBaseAction).describe(
    "Pre-actions for the recovery orchestration group.",
  ).nullish(),
  "postActions": z.array(RecoveryGroupBaseAction).describe(
    "Post-actions for the recovery orchestration group.",
  ).nullish(),
  "resiliencyGroupProperties": RecoveryGroupResiliencyProperties.describe(
    "Resiliency-specific properties for the recovery orchestration group.",
  ).nullish(),
});

const RecoveryGroup: z.ZodType = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe(
    "The unique name (GUID) of the recovery orchestration group.",
  ).nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": RecoveryGroupProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

const RecoveryGroupsSetting: z.ZodType = z.looseObject({
  "defaultGroup": RecoveryGroup.describe(
    "The default recovery orchestration group setting. Every recovery orchestration plan has a default recovery orchestration group.",
  ).nullish(),
  "additionalGroups": z.array(RecoveryGroup).describe(
    "Additional recovery orchestration group settings.",
  ).nullish(),
});

const RecoveryPlanResiliencyProperties: z.ZodType = z.looseObject({
  "resiliencyType": z.string().describe(
    "The resiliency type represented by these properties.",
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

const RecoveryPlanFailoverOperationStatus: z.ZodType = z.looseObject({
  "lastExecutedAt": z.string().describe(
    "The most recent execution time of the recovery orchestration plan in UTC.",
  ).nullish(),
  "operationStatus": z.string().describe(
    "The status of the most recent execution of the recovery orchestration plan.",
  ).nullish(),
  "errorDetails": ErrorDetail.describe(
    "Error details for the most recent execution of the recovery orchestration plan.",
  ).nullish(),
  "recoveryTimeActual": z.string().describe(
    "The actual recovery time of the most recent recovery orchestration plan.",
  ).nullish(),
});

const RecoveryPlanOperationStatus: z.ZodType = z.looseObject({
  "lastExecutedAt": z.string().describe(
    "The most recent execution time of the recovery orchestration plan in UTC.",
  ).nullish(),
  "operationStatus": z.string().describe(
    "The status of the most recent execution of the recovery orchestration plan.",
  ).nullish(),
  "errorDetails": ErrorDetail.describe(
    "Error details for the most recent execution of the recovery orchestration plan.",
  ).nullish(),
});

const RecoveryPlanProperties: z.ZodType = z.looseObject({
  "provisioningState": z.union([
    z.string(),
    z.literal("Provisioning"),
    z.literal("Updating"),
    z.literal("Deleting"),
    z.literal("Accepted"),
    z.literal("NeedsAttention"),
  ]).describe("The provisioning state of the recovery orchestration plan.")
    .nullish(),
  "planType": z.string().describe(
    "The type of the recovery orchestration plan, which can be set during creation but cannot be changed afterward.",
  ).nullish(),
  "planState": z.string().describe(
    "The current state of the recovery orchestration plan.",
  ).nullish(),
  "planDescription": z.string().describe(
    "A description of the recovery orchestration plan.",
  ).nullish(),
  "recoveryGroupsSetting": RecoveryGroupsSetting.describe(
    "Settings for the recovery orchestration groups associated with the recovery orchestration plan.",
  ).nullish(),
  "resiliencyPlanProperties": RecoveryPlanResiliencyProperties.describe(
    "Resiliency-specific properties for the recovery plan.",
  ).nullish(),
  "latestFailoverStatus": RecoveryPlanFailoverOperationStatus.describe(
    "The status of the most recent failover operation executed.",
  ).nullish(),
  "latestValidationStatus": RecoveryPlanOperationStatus.describe(
    "The status of the most recent validation performed.",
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

const RecoveryPlan: z.ZodType = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the recovery orchestration plan.")
    .nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": RecoveryPlanProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
  "identity": ManagedServiceIdentity.describe(
    "The managed service identities assigned to this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": RecoveryPlanPropertiesCreate.nullish(),
  "identity": ManagedServiceIdentityCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": RecoveryPlanPropertiesUpdate.nullish(),
  "identity": ManagedServiceIdentityUpdate.nullish(),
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
  "name": z.string().describe(
    "Name of the recovery-plan (path parameter recoveryPlanName).",
  ).optional(),
  "properties": RecoveryPlanPropertiesInput.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
  "identity": ManagedServiceIdentityInput.describe(
    "The managed service identities assigned to this resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.AzureResilienceManagement/recoveryPlans. Registered at `@swamp/azure/azureresiliencemanagement/recovery-plan`. */
export const model = {
  type: "@swamp/azure/azureresiliencemanagement/recovery-plan",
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
        "Microsoft.AzureResilienceManagement/recoveryPlans as last read from Azure",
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
      description: "A recovery-plan found by list, named from its ARM ID",
      schema: RecoveryPlan,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the recovery-plan, or converge it to the definition (PUT is idempotent).",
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
        "Get a RecoveryPlan Deprecated: API versions 2025-02-01-preview through 2026-08-31-preview are deprecated. Use 2026-09-30-preview or a later supported API version.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the recovery-plan is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "Update a RecoveryPlan Deprecated: API versions 2025-02-01-preview through 2026-08-31-preview are deprecated. Use 2026-09-30-preview or a later supported API version.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description:
        "Delete a RecoveryPlan Deprecated: API versions 2025-02-01-preview through 2026-08-31-preview are deprecated. Use 2026-09-30-preview or a later supported API version.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List recovery-plan resources; each is stored as an item named from its ARM ID. Operations: list, recoveryPlansList.",
      arguments: z.object({
        listOperation: z.enum(["list", "recoveryPlansList"]).default("list")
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
    "finalize": {
      description:
        "This action finalizes the recovery orchestration plan, ensuring all necessary configurations are in place. Deprecated: API versions 2025-02-01-preview through 2026-08-31-preview are deprecated. Use 2026-09-30-preview or a later supported API version.",
      arguments: z.object({
        "operation-id": z.string().describe(
          "A GUID that represents the Long Running OperationId.",
        ),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["finalize"], "finalize", args, true),
    },
    "updateResources": {
      description:
        "This action adds or updates the resources to be included in the recovery orchestration plan. Deprecated: API versions 2025-02-01-preview through 2026-08-31-preview are deprecated. Use 2026-09-30-preview or a later supported API version.",
      arguments: z.object({
        "operation-id": z.string().describe(
          "A GUID that represents the Long Running OperationId.",
        ),
        "resourcesToUpdate": z.array(RecoveryResourceInput).describe(
          "A list of recovery orchestration resources whose properties need to be updated.",
        ).nullish(),
        "resourcesToRemove": z.array(z.string()).describe(
          "A list of recovery orchestration resources that need to be removed from the recovery orchestration plan.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["updateResources"],
          "updateResources",
          args,
          true,
        ),
    },
    "validateForOperation": {
      description:
        "This action checks if the recovery orchestration plan is eligible for operations like failover and reprotect, ensuring it meets the necessary criteria. Deprecated: API versions 2025-02-01-preview through 2026-08-31-preview are deprecated. Use 2026-09-30-preview or a later supported API version.",
      arguments: z.object({
        "operation-id": z.string().describe(
          "A GUID that represents the Long Running OperationId.",
        ),
        "operationName": z.string().describe(
          "Operation Name to validate. Known values: Failover, FailoverCommit, Reprotect, TestFailover, TestFailoverCleanup.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["validateForOperation"],
          "validateForOperation",
          args,
          true,
        ),
    },
    "validateForFailover": {
      description:
        "This action checks if the recovery orchestration plan is eligible for failover operation, ensuring it meets the necessary criteria and provides a list of qualified and unqualified resources. Deprecated: API versions 2025-02-01-preview through 2026-08-31-preview are deprecated. Use 2026-09-30-preview or a later supported API version.",
      arguments: z.object({
        "operation-id": z.string().describe(
          "A GUID that represents the Long Running OperationId.",
        ),
        "failoverDirection": z.string().describe(
          "Type of Failover direction. Known values: FromSpecificLocations.",
        ).nullish(),
        "failoverRequestProperties": FailoverRequestPropertiesInput.describe(
          "Additional properties for Failover.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["validateForFailover"],
          "validateForFailover",
          args,
          true,
        ),
    },
    "validateForFailoverCommit": {
      description:
        "This action checks if the recovery orchestration plan is eligible for failover commit operation, ensuring it meets the necessary criteria and provides a list of qualified and unqualified resources. Deprecated: API versions 2025-02-01-preview through 2026-08-31-preview are deprecated. Use 2026-09-30-preview or a later supported API version.",
      arguments: z.object({
        "operation-id": z.string().describe(
          "A GUID that represents the Long Running OperationId.",
        ),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["validateForFailoverCommit"],
          "validateForFailoverCommit",
          args,
          true,
        ),
    },
    "validateForTestFailover": {
      description:
        "This action checks if the recovery orchestration plan is eligible for test failover operation, ensuring it meets the necessary criteria and provides a list of qualified and unqualified resources. Deprecated: API versions 2025-02-01-preview through 2026-08-31-preview are deprecated. Use 2026-09-30-preview or a later supported API version.",
      arguments: z.object({
        "operation-id": z.string().describe(
          "A GUID that represents the Long Running OperationId.",
        ),
        "failoverDirection": z.string().describe(
          "Type of Failover direction. Known values: FromSpecificLocations.",
        ).nullish(),
        "failoverRequestProperties": FailoverRequestPropertiesInput.describe(
          "Additional properties for Failover.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["validateForTestFailover"],
          "validateForTestFailover",
          args,
          true,
        ),
    },
    "validateForTestFailoverCleanup": {
      description:
        "This action checks if the recovery orchestration plan is eligible for test failover cleanup operation, ensuring it meets the necessary criteria and provides a list of qualified and unqualified resources. Deprecated: API versions 2025-02-01-preview through 2026-08-31-preview are deprecated. Use 2026-09-30-preview or a later supported API version.",
      arguments: z.object({
        "operation-id": z.string().describe(
          "A GUID that represents the Long Running OperationId.",
        ),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["validateForTestFailoverCleanup"],
          "validateForTestFailoverCleanup",
          args,
          true,
        ),
    },
    "validateForReprotect": {
      description:
        "This action checks if the recovery orchestration plan is eligible for reprotect operation, ensuring it meets the necessary criteria and provides a list of qualified and unqualified resources. Deprecated: API versions 2025-02-01-preview through 2026-08-31-preview are deprecated. Use 2026-09-30-preview or a later supported API version.",
      arguments: z.object({
        "operation-id": z.string().describe(
          "A GUID that represents the Long Running OperationId.",
        ),
        "reprotectRequestProperties": ReprotectRequestPropertiesInput.describe(
          "Additional properties for Reprotect.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["validateForReprotect"],
          "validateForReprotect",
          args,
          true,
        ),
    },
    "checkReadiness": {
      description:
        "This action performs the necessary readiness check on the recovery orchestration plan to ensure it is in the desired state and eligible for all recovery actions, including all protected resources. Deprecated: API versions 2025-02-01-preview through 2026-08-31-preview are deprecated. Use 2026-09-30-preview or a later supported API version.",
      arguments: z.object({
        "operation-id": z.string().describe(
          "A GUID that represents the Long Running OperationId.",
        ),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["checkReadiness"],
          "checkReadiness",
          args,
          true,
        ),
    },
    "failover": {
      description:
        "This action triggers the failover operation on the recovery orchestration plan for the qualified resources. Deprecated: API versions 2025-02-01-preview through 2026-08-31-preview are deprecated. Use 2026-09-30-preview or a later supported API version.",
      arguments: z.object({
        "operation-id": z.string().describe(
          "A GUID that represents the Long Running OperationId.",
        ),
        "failoverDirection": z.string().describe(
          "Type of Failover direction. Known values: FromSpecificLocations.",
        ).nullish(),
        "failoverRequestProperties": FailoverRequestPropertiesInput.describe(
          "Additional properties for Failover.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["failover"], "failover", args, true),
    },
    "failoverCommit": {
      description:
        "This action triggers the failover commit operation on the recovery orchestration plan for the qualified resources. Deprecated: API versions 2025-02-01-preview through 2026-08-31-preview are deprecated. Use 2026-09-30-preview or a later supported API version.",
      arguments: z.object({
        "operation-id": z.string().describe(
          "A GUID that represents the Long Running OperationId.",
        ),
      }),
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
    "reprotect": {
      description:
        "This action triggers the reprotect operation on the recovery orchestration plan for the qualified resources. Deprecated: API versions 2025-02-01-preview through 2026-08-31-preview are deprecated. Use 2026-09-30-preview or a later supported API version.",
      arguments: z.object({
        "operation-id": z.string().describe(
          "A GUID that represents the Long Running OperationId.",
        ),
        "reprotectRequestProperties": ReprotectRequestPropertiesInput.describe(
          "Additional properties for Reprotect.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["reprotect"], "reprotect", args, true),
    },
    "testFailover": {
      description:
        "This action triggers the test failover operation on the recovery orchestration plan for the qualified resources. Deprecated: API versions 2025-02-01-preview through 2026-08-31-preview are deprecated. Use 2026-09-30-preview or a later supported API version.",
      arguments: z.object({
        "operation-id": z.string().describe(
          "A GUID that represents the Long Running OperationId.",
        ),
        "failoverDirection": z.string().describe(
          "Type of Failover direction. Known values: FromSpecificLocations.",
        ).nullish(),
        "failoverRequestProperties": FailoverRequestPropertiesInput.describe(
          "Additional properties for Failover.",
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
      description:
        "This action triggers the test failover cleanup operation on the recovery orchestration plan for the qualified resources. Deprecated: API versions 2025-02-01-preview through 2026-08-31-preview are deprecated. Use 2026-09-30-preview or a later supported API version.",
      arguments: z.object({
        "operation-id": z.string().describe(
          "A GUID that represents the Long Running OperationId.",
        ),
        "comments": z.string().describe("Comments for test failover cleanup.")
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
    "recoveryPlanActionsFinalize": {
      description:
        "This action finalizes the recovery orchestration plan, ensuring all necessary configurations are in place.",
      arguments: z.object({
        "operation-id": z.string().describe(
          "A GUID that represents the Long Running OperationId.",
        ),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["recoveryPlanActionsFinalize"],
          "recoveryPlanActionsFinalize",
          args,
          true,
        ),
    },
    "recoveryPlanActionsUpdateResources": {
      description:
        "This action adds or updates the resources to be included in the recovery orchestration plan.",
      arguments: z.object({
        "operation-id": z.string().describe(
          "A GUID that represents the Long Running OperationId.",
        ),
        "resourcesToUpdate": z.array(RecoveryResourceInput).describe(
          "A list of recovery orchestration resources whose properties need to be updated.",
        ).nullish(),
        "resourcesToRemove": z.array(z.string()).describe(
          "A list of recovery orchestration resources that need to be removed from the recovery orchestration plan.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["recoveryPlanActionsUpdateResources"],
          "recoveryPlanActionsUpdateResources",
          args,
          true,
        ),
    },
    "recoveryPlanActionsValidateForOperation": {
      description:
        "This action checks if the recovery orchestration plan is eligible for operations like failover and reprotect, ensuring it meets the necessary criteria.",
      arguments: z.object({
        "operation-id": z.string().describe(
          "A GUID that represents the Long Running OperationId.",
        ),
        "operationName": z.string().describe(
          "Operation Name to validate. Known values: Failover, FailoverCommit, Reprotect, TestFailover, TestFailoverCleanup.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["recoveryPlanActionsValidateForOperation"],
          "recoveryPlanActionsValidateForOperation",
          args,
          true,
        ),
    },
    "recoveryPlanActionsValidateForFailover": {
      description:
        "This action checks if the recovery orchestration plan is eligible for failover operation, ensuring it meets the necessary criteria and provides a list of qualified and unqualified resources.",
      arguments: z.object({
        "operation-id": z.string().describe(
          "A GUID that represents the Long Running OperationId.",
        ),
        "failoverDirection": z.string().describe(
          "Type of Failover direction. Known values: FromSpecificLocations.",
        ).nullish(),
        "failoverRequestProperties": FailoverRequestPropertiesInput.describe(
          "Additional properties for Failover.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["recoveryPlanActionsValidateForFailover"],
          "recoveryPlanActionsValidateForFailover",
          args,
          true,
        ),
    },
    "recoveryPlanActionsValidateForFailoverCommit": {
      description:
        "This action checks if the recovery orchestration plan is eligible for failover commit operation, ensuring it meets the necessary criteria and provides a list of qualified and unqualified resources.",
      arguments: z.object({
        "operation-id": z.string().describe(
          "A GUID that represents the Long Running OperationId.",
        ),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["recoveryPlanActionsValidateForFailoverCommit"],
          "recoveryPlanActionsValidateForFailoverCommit",
          args,
          true,
        ),
    },
    "recoveryPlanActionsValidateForTestFailover": {
      description:
        "This action checks if the recovery orchestration plan is eligible for test failover operation, ensuring it meets the necessary criteria and provides a list of qualified and unqualified resources.",
      arguments: z.object({
        "operation-id": z.string().describe(
          "A GUID that represents the Long Running OperationId.",
        ),
        "failoverDirection": z.string().describe(
          "Type of Failover direction. Known values: FromSpecificLocations.",
        ).nullish(),
        "failoverRequestProperties": FailoverRequestPropertiesInput.describe(
          "Additional properties for Failover.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["recoveryPlanActionsValidateForTestFailover"],
          "recoveryPlanActionsValidateForTestFailover",
          args,
          true,
        ),
    },
    "recoveryPlanActionsValidateForTestFailoverCleanup": {
      description:
        "This action checks if the recovery orchestration plan is eligible for test failover cleanup operation, ensuring it meets the necessary criteria and provides a list of qualified and unqualified resources.",
      arguments: z.object({
        "operation-id": z.string().describe(
          "A GUID that represents the Long Running OperationId.",
        ),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["recoveryPlanActionsValidateForTestFailoverCleanup"],
          "recoveryPlanActionsValidateForTestFailoverCleanup",
          args,
          true,
        ),
    },
    "recoveryPlanActionsValidateForReprotect": {
      description:
        "This action checks if the recovery orchestration plan is eligible for reprotect operation, ensuring it meets the necessary criteria and provides a list of qualified and unqualified resources.",
      arguments: z.object({
        "operation-id": z.string().describe(
          "A GUID that represents the Long Running OperationId.",
        ),
        "reprotectRequestProperties": ReprotectRequestPropertiesInput.describe(
          "Additional properties for Reprotect.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["recoveryPlanActionsValidateForReprotect"],
          "recoveryPlanActionsValidateForReprotect",
          args,
          true,
        ),
    },
    "recoveryPlanActionsCheckReadiness": {
      description:
        "This action performs the necessary readiness check on the recovery orchestration plan to ensure it is in the desired state and eligible for all recovery actions, including all protected resources.",
      arguments: z.object({
        "operation-id": z.string().describe(
          "A GUID that represents the Long Running OperationId.",
        ),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["recoveryPlanActionsCheckReadiness"],
          "recoveryPlanActionsCheckReadiness",
          args,
          true,
        ),
    },
    "validateForRestore": {
      description:
        "Starts a job to validate restore readiness for the selected included recovery resources. Returns a job acknowledgement, not qualification results. Readiness failures are reported through the job, task, and job resource error details. Omitted request content selects all included resources using policy defaults; request overrides do not modify saved profiles.",
      arguments: z.object({
        "operation-id": z.string().describe(
          "A GUID that represents the Long Running OperationId.",
        ),
        "resourceFilter": RestoreResourceFilterInput.describe(
          "An optional filter over the recovery plan's included resource catalog. Omission selects all included resources.",
        ).nullish(),
        "recoveryPointPolicy": RecoveryPointPolicyInput.describe(
          "The operation-wide recovery point policy. An explicit resource recoveryPointId or pointInTime takes precedence, followed by a recovery group policy, this operation policy, the associated profile policy, and finally Latest. All overrides are transient and do not modify saved profiles.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["validateForRestore"],
          "validateForRestore",
          args,
          true,
        ),
    },
    "restore": {
      description:
        "Starts a restore job for the selected included recovery resources. Omitted request content selects all included resources using policy defaults. Recovery point selections and policy overrides apply only to this request and do not modify saved profiles.",
      arguments: z.object({
        "operation-id": z.string().describe(
          "A GUID that represents the Long Running OperationId.",
        ),
        "resourceFilter": RestoreResourceFilterInput.describe(
          "An optional filter over the recovery plan's included resource catalog. Omission selects all included resources.",
        ).nullish(),
        "recoveryPointPolicy": RecoveryPointPolicyInput.describe(
          "The operation-wide recovery point policy. An explicit resource recoveryPointId or pointInTime takes precedence, followed by a recovery group policy, this operation policy, the associated profile policy, and finally Latest. All overrides are transient and do not modify saved profiles.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["restore"], "restore", args, true),
    },
    "fetchRecoveryPoints": {
      description:
        "Fetches the recovery point selected for each selected recovery resource using the effective recovery point policy. Request policy overrides apply only to this request and do not modify saved profiles. The final result of the long-running operation contains the selected recovery points.",
      arguments: z.object({
        "operation-id": z.string().describe(
          "A GUID that represents the Long Running OperationId.",
        ),
        "recoveryPointPolicy": RecoveryPointPolicyInput.describe(
          "The request-wide recovery point policy override.",
        ).nullish(),
        "recoveryGroups": z.array(RecoveryGroupsInputInput).describe(
          "Selected recovery groups and their optional recovery point policy overrides.",
        ).nullish(),
        "recoveryResources": z.array(RecoveryResourcePolicySetInput).describe(
          "Selected sets of recovery resources, each with an optional shared recovery point policy override.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["fetchRecoveryPoints"],
          "fetchRecoveryPoints",
          args,
          true,
        ),
    },
    "recoveryPlanActionsFailover": {
      description:
        "This action triggers the failover operation on the recovery orchestration plan for the qualified resources.",
      arguments: z.object({
        "operation-id": z.string().describe(
          "A GUID that represents the Long Running OperationId.",
        ),
        "failoverDirection": z.string().describe(
          "Type of Failover direction. Known values: FromSpecificLocations.",
        ).nullish(),
        "failoverRequestProperties": FailoverRequestPropertiesInput.describe(
          "Additional properties for Failover.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["recoveryPlanActionsFailover"],
          "recoveryPlanActionsFailover",
          args,
          true,
        ),
    },
    "recoveryPlanActionsFailoverCommit": {
      description:
        "This action triggers the failover commit operation on the recovery orchestration plan for the qualified resources.",
      arguments: z.object({
        "operation-id": z.string().describe(
          "A GUID that represents the Long Running OperationId.",
        ),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["recoveryPlanActionsFailoverCommit"],
          "recoveryPlanActionsFailoverCommit",
          args,
          true,
        ),
    },
    "recoveryPlanActionsReprotect": {
      description:
        "This action triggers the reprotect operation on the recovery orchestration plan for the qualified resources.",
      arguments: z.object({
        "operation-id": z.string().describe(
          "A GUID that represents the Long Running OperationId.",
        ),
        "reprotectRequestProperties": ReprotectRequestPropertiesInput.describe(
          "Additional properties for Reprotect.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["recoveryPlanActionsReprotect"],
          "recoveryPlanActionsReprotect",
          args,
          true,
        ),
    },
    "recoveryPlanActionsTestFailover": {
      description:
        "This action triggers the test failover operation on the recovery orchestration plan for the qualified resources.",
      arguments: z.object({
        "operation-id": z.string().describe(
          "A GUID that represents the Long Running OperationId.",
        ),
        "failoverDirection": z.string().describe(
          "Type of Failover direction. Known values: FromSpecificLocations.",
        ).nullish(),
        "failoverRequestProperties": FailoverRequestPropertiesInput.describe(
          "Additional properties for Failover.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["recoveryPlanActionsTestFailover"],
          "recoveryPlanActionsTestFailover",
          args,
          true,
        ),
    },
    "recoveryPlanActionsTestFailoverCleanup": {
      description:
        "This action triggers the test failover cleanup operation on the recovery orchestration plan for the qualified resources.",
      arguments: z.object({
        "operation-id": z.string().describe(
          "A GUID that represents the Long Running OperationId.",
        ),
        "comments": z.string().describe("Comments for test failover cleanup.")
          .nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["recoveryPlanActionsTestFailoverCleanup"],
          "recoveryPlanActionsTestFailoverCleanup",
          args,
          true,
        ),
    },
  },
};
