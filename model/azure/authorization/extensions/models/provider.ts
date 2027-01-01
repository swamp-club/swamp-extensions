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

// Auto-generated extension model for @swamp/azure/authorization/provider
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Authorization operations with no resource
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
  "eligibleChildResourcesGet": {
    "verb": "GET",
    "path": "/{scope}/providers/Microsoft.Authorization/eligibleChildResources",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-09-01-preview",
      "2024-02-01-preview",
      "2021-12-01-preview",
      "2020-10-01-preview",
      "2020-10-01",
    ],
    "pathArgs": {
      "scope": "scope",
    },
  },
  "refreshAll": {
    "verb": "POST",
    "path":
      "/{scope}/providers/Microsoft.Authorization/roleManagementAlerts/refresh",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2022-08-01-preview",
      "2021-12-01-preview",
    ],
    "pathArgs": {
      "scope": "scope",
    },
  },
  "listForMyApproval": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.Authorization/accessReviewScheduleDefinitions",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-12-01-preview",
      "2021-11-16-preview",
      "2021-07-01-preview",
      "2021-03-01-preview",
      "2018-05-01-preview",
    ],
  },
  "elevateAccess": {
    "verb": "POST",
    "path": "/providers/Microsoft.Authorization/elevateAccess",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2021-12-01-preview",
      "2015-07-01",
    ],
  },
  "listAllBuiltins": {
    "verb": "POST",
    "path": "/providers/Microsoft.Authorization/listPolicyDefinitionVersions",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01",
      "2026-06-01",
      "2026-01-01-preview",
      "2025-12-01-preview",
      "2025-11-01",
      "2025-03-01",
      "2025-01-01",
      "2024-05-01",
      "2023-04-01",
    ],
  },
  "policySetDefinitionVersionsListAllBuiltins": {
    "verb": "POST",
    "path":
      "/providers/Microsoft.Authorization/listPolicySetDefinitionVersions",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01",
      "2026-06-01",
      "2026-01-01-preview",
      "2025-12-01-preview",
      "2025-11-01",
      "2025-03-01",
      "2025-01-01",
      "2024-05-01",
      "2023-04-01",
    ],
  },
  "privilegedResourceFavoritesList": {
    "verb": "GET",
    "path": "/providers/Microsoft.Authorization/privilegedResourceFavorites",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-01-preview",
      "2021-12-01-preview",
    ],
  },
  "privilegedResourcesList": {
    "verb": "GET",
    "path": "/providers/Microsoft.Authorization/privilegedResources",
    "lro": false,
    "query": [
      {
        "arg": "accessScope",
        "wire": "accessScope",
      },
      {
        "arg": "maxpagesize",
        "wire": "maxpagesize",
      },
      {
        "arg": "$filter",
        "wire": "$filter",
      },
      {
        "arg": "$orderby",
        "wire": "$orderby",
      },
      {
        "arg": "$count",
        "wire": "$count",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-01-preview",
      "2021-12-01-preview",
    ],
  },
  "listRelatedResources": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.Authorization/privilegedResources/{privilegedResourceId}/relatedResources",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-01-preview",
      "2021-12-01-preview",
    ],
    "pathArgs": {
      "privilegedResourceId": "privilegedResourceId",
    },
  },
  "providerOperationsMetadataList": {
    "verb": "GET",
    "path": "/providers/Microsoft.Authorization/providerOperations",
    "lro": false,
    "query": [
      {
        "arg": "$expand",
        "wire": "$expand",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2022-04-01",
      "2021-12-01-preview",
      "2018-01-01-preview",
      "2015-07-01",
    ],
  },
  "privateLinkAssociationList": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.Management/managementGroups/{groupId}/providers/Microsoft.Authorization/privateLinkAssociations",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2020-05-01",
    ],
    "pathArgs": {
      "groupId": "groupId",
    },
  },
  "listForManagementGroup": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.Management/managementGroups/{managementGroupId}/providers/Microsoft.Authorization/policyAssignments",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
      {
        "arg": "$expand",
        "wire": "$expand",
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
      "2026-07-01",
      "2026-06-01",
      "2026-01-01-preview",
      "2025-12-01-preview",
      "2025-11-01",
      "2025-03-01",
      "2025-01-01",
      "2024-05-01",
      "2024-04-01",
      "2023-04-01",
      "2022-06-01",
      "2021-06-01",
      "2020-09-01",
      "2020-03-01",
      "2019-09-01",
    ],
    "pathArgs": {
      "managementGroupId": "managementGroupId",
    },
  },
  "policyEnrollmentsListForManagementGroup": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.Management/managementGroups/{managementGroupId}/providers/Microsoft.Authorization/policyEnrollments",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-01-01-preview",
    ],
    "pathArgs": {
      "managementGroupId": "managementGroupId",
    },
  },
  "policyExemptionsListForManagementGroup": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.Management/managementGroups/{managementGroupId}/providers/Microsoft.Authorization/policyExemptions",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-01-01-preview",
      "2025-12-01-preview",
      "2024-12-01-preview",
      "2022-07-01-preview",
      "2020-07-01-preview",
    ],
    "pathArgs": {
      "managementGroupId": "managementGroupId",
    },
  },
  "acquireAtManagementGroup": {
    "verb": "POST",
    "path":
      "/providers/Microsoft.Management/managementGroups/{managementGroupName}/providers/Microsoft.Authorization/acquirePolicyToken",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "operation",
        "wire": "operation",
      },
      {
        "arg": "changeReference",
        "wire": "changeReference",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01",
      "2026-06-01",
      "2026-01-01-preview",
      "2025-12-01-preview",
      "2025-11-01",
      "2025-03-01",
    ],
    "pathArgs": {
      "managementGroupName": "managementGroupName",
    },
  },
  "listAllAtManagementGroup": {
    "verb": "POST",
    "path":
      "/providers/Microsoft.Management/managementGroups/{managementGroupName}/providers/Microsoft.Authorization/listPolicyDefinitionVersions",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01",
      "2026-06-01",
      "2026-01-01-preview",
      "2025-12-01-preview",
      "2025-11-01",
      "2025-03-01",
      "2025-01-01",
      "2024-05-01",
      "2023-04-01",
    ],
    "pathArgs": {
      "managementGroupName": "managementGroupName",
    },
  },
  "policySetDefinitionVersionsListAllAtManagementGroup": {
    "verb": "POST",
    "path":
      "/providers/Microsoft.Management/managementGroups/{managementGroupName}/providers/Microsoft.Authorization/listPolicySetDefinitionVersions",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01",
      "2026-06-01",
      "2026-01-01-preview",
      "2025-12-01-preview",
      "2025-11-01",
      "2025-03-01",
      "2025-01-01",
      "2024-05-01",
      "2023-04-01",
    ],
    "pathArgs": {
      "managementGroupName": "managementGroupName",
    },
  },
  "acquire": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Authorization/acquirePolicyToken",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "operation",
        "wire": "operation",
      },
      {
        "arg": "changeReference",
        "wire": "changeReference",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01",
      "2026-06-01",
      "2026-01-01-preview",
      "2025-12-01-preview",
      "2025-11-01",
      "2025-03-01",
    ],
  },
  "classicAdministratorsList": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Authorization/classicAdministrators",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-12-01-preview",
      "2015-07-01",
      "2015-06-01",
    ],
  },
  "denyAssignmentsList": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Authorization/denyAssignments",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-07-01-preview",
      "2022-04-01",
      "2021-12-01-preview",
      "2018-07-01-preview",
    ],
  },
  "listAll": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Authorization/listPolicyDefinitionVersions",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01",
      "2026-06-01",
      "2026-01-01-preview",
      "2025-12-01-preview",
      "2025-11-01",
      "2025-03-01",
      "2025-01-01",
      "2024-05-01",
      "2023-04-01",
    ],
  },
  "policySetDefinitionVersionsListAll": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Authorization/listPolicySetDefinitionVersions",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01",
      "2026-06-01",
      "2026-01-01-preview",
      "2025-12-01-preview",
      "2025-11-01",
      "2025-03-01",
      "2025-01-01",
      "2024-05-01",
      "2023-04-01",
    ],
  },
  "policyAssignmentsList": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Authorization/policyAssignments",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
      {
        "arg": "$expand",
        "wire": "$expand",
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
      "2026-07-01",
      "2026-06-01",
      "2026-01-01-preview",
      "2025-12-01-preview",
      "2025-11-01",
      "2025-03-01",
      "2025-01-01",
      "2024-05-01",
      "2024-04-01",
      "2023-04-01",
      "2022-06-01",
      "2021-06-01",
      "2020-09-01",
      "2020-03-01",
      "2019-09-01",
      "2019-06-01",
      "2019-01-01",
      "2018-05-01",
      "2018-03-01",
      "2017-06-01-preview",
      "2016-12-01",
      "2016-04-01",
      "2015-11-01",
      "2015-10-01-preview",
    ],
  },
  "policyEnrollmentsList": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Authorization/policyEnrollments",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-01-01-preview",
    ],
  },
  "policyExemptionsList": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Authorization/policyExemptions",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-01-01-preview",
      "2025-12-01-preview",
      "2024-12-01-preview",
      "2022-07-01-preview",
      "2020-07-01-preview",
    ],
  },
  "resourceManagementPrivateLinkList": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Authorization/resourceManagementPrivateLinks",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2020-05-01",
    ],
  },
  "listForSubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Authorization/roleAssignments",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
      {
        "arg": "tenantId",
        "wire": "tenantId",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2022-04-01",
      "2021-12-01-preview",
      "2020-10-01-preview",
      "2020-08-01-preview",
      "2020-04-01-preview",
      "2020-03-01-preview",
      "2018-09-01-preview",
      "2018-01-01-preview",
      "2017-10-01-preview",
      "2015-07-01",
    ],
  },
  "getMetricsForSubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Authorization/roleAssignmentsUsageMetrics",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2019-08-01-preview",
    ],
  },
  "listForResource": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{parentResourcePath}/{resourceType}/{resourceName}/providers/Microsoft.Authorization/denyAssignments",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-07-01-preview",
      "2022-04-01",
      "2021-12-01-preview",
      "2018-07-01-preview",
    ],
    "pathArgs": {
      "resourceGroupName": "resourceGroupName",
      "resourceProviderNamespace": "resourceProviderNamespace",
      "parentResourcePath": "parentResourcePath",
      "resourceType": "resourceType",
      "resourceName": "resourceName",
    },
    "spanArgs": [
      "parentResourcePath",
      "resourceType",
    ],
  },
  "permissionsListForResource": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{parentResourcePath}/{resourceType}/{resourceName}/providers/Microsoft.Authorization/permissions",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2022-05-01-preview",
      "2022-04-01",
      "2021-12-01-preview",
      "2018-01-01-preview",
      "2015-07-01",
    ],
    "pathArgs": {
      "resourceGroupName": "resourceGroupName",
      "resourceProviderNamespace": "resourceProviderNamespace",
      "parentResourcePath": "parentResourcePath",
      "resourceType": "resourceType",
      "resourceName": "resourceName",
    },
    "spanArgs": [
      "parentResourcePath",
      "resourceType",
    ],
  },
  "policyAssignmentsListForResource": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{parentResourcePath}/{resourceType}/{resourceName}/providers/Microsoft.Authorization/policyAssignments",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
      {
        "arg": "$expand",
        "wire": "$expand",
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
      "2026-07-01",
      "2026-06-01",
      "2026-01-01-preview",
      "2025-12-01-preview",
      "2025-11-01",
      "2025-03-01",
      "2025-01-01",
      "2024-05-01",
      "2024-04-01",
      "2023-04-01",
      "2022-06-01",
      "2021-06-01",
      "2020-09-01",
      "2020-03-01",
      "2019-09-01",
      "2019-06-01",
      "2019-01-01",
      "2018-05-01",
      "2018-03-01",
      "2017-06-01-preview",
      "2016-12-01",
      "2016-04-01",
      "2015-10-01-preview",
    ],
    "pathArgs": {
      "resourceGroupName": "resourceGroupName",
      "resourceProviderNamespace": "resourceProviderNamespace",
      "parentResourcePath": "parentResourcePath",
      "resourceType": "resourceType",
      "resourceName": "resourceName",
    },
    "spanArgs": [
      "parentResourcePath",
      "resourceType",
    ],
  },
  "policyEnrollmentsListForResource": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{parentResourcePath}/{resourceType}/{resourceName}/providers/Microsoft.Authorization/policyEnrollments",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-01-01-preview",
    ],
    "pathArgs": {
      "resourceGroupName": "resourceGroupName",
      "resourceProviderNamespace": "resourceProviderNamespace",
      "parentResourcePath": "parentResourcePath",
      "resourceType": "resourceType",
      "resourceName": "resourceName",
    },
    "spanArgs": [
      "parentResourcePath",
      "resourceType",
    ],
  },
  "policyExemptionsListForResource": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{parentResourcePath}/{resourceType}/{resourceName}/providers/Microsoft.Authorization/policyExemptions",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-01-01-preview",
      "2025-12-01-preview",
      "2024-12-01-preview",
      "2022-07-01-preview",
      "2020-07-01-preview",
    ],
    "pathArgs": {
      "resourceGroupName": "resourceGroupName",
      "resourceProviderNamespace": "resourceProviderNamespace",
      "parentResourcePath": "parentResourcePath",
      "resourceType": "resourceType",
      "resourceName": "resourceName",
    },
    "spanArgs": [
      "parentResourcePath",
      "resourceType",
    ],
  },
  "roleAssignmentsListForResource": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourcegroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{parentResourcePath}/{resourceType}/{resourceName}/providers/Microsoft.Authorization/roleAssignments",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
      {
        "arg": "tenantId",
        "wire": "tenantId",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2020-04-01-preview",
      "2018-09-01-preview",
      "2018-01-01-preview",
      "2017-10-01-preview",
      "2015-07-01",
    ],
    "pathArgs": {
      "resourceGroupName": "resourceGroupName",
      "resourceProviderNamespace": "resourceProviderNamespace",
      "parentResourcePath": "parentResourcePath",
      "resourceType": "resourceType",
      "resourceName": "resourceName",
    },
    "spanArgs": [
      "parentResourcePath",
      "resourceType",
    ],
  },
  "roleAssignmentsListForResource2": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}/providers/Microsoft.Authorization/roleAssignments",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
      {
        "arg": "tenantId",
        "wire": "tenantId",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2022-04-01",
      "2021-12-01-preview",
      "2020-10-01-preview",
      "2020-08-01-preview",
      "2020-03-01-preview",
    ],
    "pathArgs": {
      "resourceGroupName": "resourceGroupName",
      "resourceProviderNamespace": "resourceProviderNamespace",
      "resourceType": "resourceType",
      "resourceName": "resourceName",
    },
    "spanArgs": [
      "resourceType",
    ],
  },
  "acquireAtResourceGroup": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Authorization/acquirePolicyToken",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "operation",
        "wire": "operation",
      },
      {
        "arg": "changeReference",
        "wire": "changeReference",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01",
    ],
    "pathArgs": {
      "resourceGroupName": "resourceGroupName",
    },
  },
  "listForResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Authorization/denyAssignments",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-07-01-preview",
      "2022-04-01",
      "2021-12-01-preview",
      "2018-07-01-preview",
    ],
    "pathArgs": {
      "resourceGroupName": "resourceGroupName",
    },
  },
  "permissionsListForResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Authorization/permissions",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2022-05-01-preview",
      "2022-04-01",
      "2021-12-01-preview",
      "2018-01-01-preview",
      "2015-07-01",
    ],
    "pathArgs": {
      "resourceGroupName": "resourceGroupName",
    },
  },
  "policyAssignmentsListForResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Authorization/policyAssignments",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
      {
        "arg": "$expand",
        "wire": "$expand",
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
      "2026-07-01",
      "2026-06-01",
      "2026-01-01-preview",
      "2025-12-01-preview",
      "2025-11-01",
      "2025-03-01",
      "2025-01-01",
      "2024-05-01",
      "2024-04-01",
      "2023-04-01",
      "2022-06-01",
      "2021-06-01",
      "2020-09-01",
      "2020-03-01",
      "2019-09-01",
      "2019-06-01",
      "2019-01-01",
      "2018-05-01",
      "2018-03-01",
      "2017-06-01-preview",
      "2016-12-01",
      "2016-04-01",
      "2015-11-01",
      "2015-10-01-preview",
    ],
    "pathArgs": {
      "resourceGroupName": "resourceGroupName",
    },
  },
  "policyEnrollmentsListForResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Authorization/policyEnrollments",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-01-01-preview",
    ],
    "pathArgs": {
      "resourceGroupName": "resourceGroupName",
    },
  },
  "policyExemptionsListForResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Authorization/policyExemptions",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-01-01-preview",
      "2025-12-01-preview",
      "2024-12-01-preview",
      "2022-07-01-preview",
      "2020-07-01-preview",
    ],
    "pathArgs": {
      "resourceGroupName": "resourceGroupName",
    },
  },
  "listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Authorization/resourceManagementPrivateLinks",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2020-05-01",
    ],
    "pathArgs": {
      "resourceGroupName": "resourceGroupName",
    },
  },
  "roleAssignmentsListForResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Authorization/roleAssignments",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
      {
        "arg": "tenantId",
        "wire": "tenantId",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2022-04-01",
      "2021-12-01-preview",
      "2020-10-01-preview",
      "2020-08-01-preview",
      "2020-04-01-preview",
      "2020-03-01-preview",
      "2018-09-01-preview",
      "2018-01-01-preview",
      "2017-10-01-preview",
      "2015-07-01",
    ],
    "pathArgs": {
      "resourceGroupName": "resourceGroupName",
    },
  },
};

/** One descriptor per method: the provider and the type its path names. */
const RES: Record<string, ResourceDescriptor> = {
  "eligibleChildResourcesGet": {
    "provider": "Microsoft.Authorization",
    "resourceType": "eligibleChildResources",
    "instancePath": "/providers/Microsoft.Authorization/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2024-09-01-preview",
      "2024-02-01-preview",
      "2021-12-01-preview",
      "2020-10-01-preview",
      "2020-10-01",
    ],
    "fieldVersions": [],
  },
  "refreshAll": {
    "provider": "Microsoft.Authorization",
    "resourceType": "roleManagementAlerts/refresh",
    "instancePath": "/providers/Microsoft.Authorization/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2022-08-01-preview",
      "2021-12-01-preview",
    ],
    "fieldVersions": [],
  },
  "listForMyApproval": {
    "provider": "Microsoft.Authorization",
    "resourceType": "accessReviewScheduleDefinitions",
    "instancePath": "/providers/Microsoft.Authorization/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2021-12-01-preview",
      "2021-11-16-preview",
      "2021-07-01-preview",
      "2021-03-01-preview",
      "2018-05-01-preview",
    ],
    "fieldVersions": [],
  },
  "elevateAccess": {
    "provider": "Microsoft.Authorization",
    "resourceType": "elevateAccess",
    "instancePath": "/providers/Microsoft.Authorization/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2021-12-01-preview",
      "2015-07-01",
    ],
    "fieldVersions": [],
  },
  "listAllBuiltins": {
    "provider": "Microsoft.Authorization",
    "resourceType": "listPolicyDefinitionVersions",
    "instancePath": "/providers/Microsoft.Authorization/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-07-01",
      "2026-06-01",
      "2026-01-01-preview",
      "2025-12-01-preview",
      "2025-11-01",
      "2025-03-01",
      "2025-01-01",
      "2024-05-01",
      "2023-04-01",
    ],
    "fieldVersions": [],
  },
  "policySetDefinitionVersionsListAllBuiltins": {
    "provider": "Microsoft.Authorization",
    "resourceType": "listPolicySetDefinitionVersions",
    "instancePath": "/providers/Microsoft.Authorization/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-07-01",
      "2026-06-01",
      "2026-01-01-preview",
      "2025-12-01-preview",
      "2025-11-01",
      "2025-03-01",
      "2025-01-01",
      "2024-05-01",
      "2023-04-01",
    ],
    "fieldVersions": [],
  },
  "privilegedResourceFavoritesList": {
    "provider": "Microsoft.Authorization",
    "resourceType": "privilegedResourceFavorites",
    "instancePath": "/providers/Microsoft.Authorization/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-06-01-preview",
      "2021-12-01-preview",
    ],
    "fieldVersions": [],
  },
  "privilegedResourcesList": {
    "provider": "Microsoft.Authorization",
    "resourceType": "privilegedResources",
    "instancePath": "/providers/Microsoft.Authorization/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-06-01-preview",
      "2021-12-01-preview",
    ],
    "fieldVersions": [],
  },
  "listRelatedResources": {
    "provider": "Microsoft.Authorization",
    "resourceType": "privilegedResources/relatedResources",
    "instancePath": "/providers/Microsoft.Authorization/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-06-01-preview",
      "2021-12-01-preview",
    ],
    "fieldVersions": [],
  },
  "providerOperationsMetadataList": {
    "provider": "Microsoft.Authorization",
    "resourceType": "providerOperations",
    "instancePath": "/providers/Microsoft.Authorization/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2022-04-01",
      "2021-12-01-preview",
      "2018-01-01-preview",
      "2015-07-01",
    ],
    "fieldVersions": [],
  },
  "privateLinkAssociationList": {
    "provider": "Microsoft.Authorization",
    "resourceType": "privateLinkAssociations",
    "instancePath": "/providers/Microsoft.Authorization/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2020-05-01",
    ],
    "fieldVersions": [],
  },
  "listForManagementGroup": {
    "provider": "Microsoft.Authorization",
    "resourceType": "policyAssignments",
    "instancePath": "/providers/Microsoft.Authorization/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-07-01",
      "2026-06-01",
      "2026-01-01-preview",
      "2025-12-01-preview",
      "2025-11-01",
      "2025-03-01",
      "2025-01-01",
      "2024-05-01",
      "2024-04-01",
      "2023-04-01",
      "2022-06-01",
      "2021-06-01",
      "2020-09-01",
      "2020-03-01",
      "2019-09-01",
    ],
    "fieldVersions": [],
  },
  "policyEnrollmentsListForManagementGroup": {
    "provider": "Microsoft.Authorization",
    "resourceType": "policyEnrollments",
    "instancePath": "/providers/Microsoft.Authorization/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-01-01-preview",
    ],
    "fieldVersions": [],
  },
  "policyExemptionsListForManagementGroup": {
    "provider": "Microsoft.Authorization",
    "resourceType": "policyExemptions",
    "instancePath": "/providers/Microsoft.Authorization/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-01-01-preview",
      "2025-12-01-preview",
      "2024-12-01-preview",
      "2022-07-01-preview",
      "2020-07-01-preview",
    ],
    "fieldVersions": [],
  },
  "acquireAtManagementGroup": {
    "provider": "Microsoft.Authorization",
    "resourceType": "acquirePolicyToken",
    "instancePath": "/providers/Microsoft.Authorization/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-07-01",
      "2026-06-01",
      "2026-01-01-preview",
      "2025-12-01-preview",
      "2025-11-01",
      "2025-03-01",
    ],
    "fieldVersions": [],
  },
  "listAllAtManagementGroup": {
    "provider": "Microsoft.Authorization",
    "resourceType": "listPolicyDefinitionVersions",
    "instancePath": "/providers/Microsoft.Authorization/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-07-01",
      "2026-06-01",
      "2026-01-01-preview",
      "2025-12-01-preview",
      "2025-11-01",
      "2025-03-01",
      "2025-01-01",
      "2024-05-01",
      "2023-04-01",
    ],
    "fieldVersions": [],
  },
  "policySetDefinitionVersionsListAllAtManagementGroup": {
    "provider": "Microsoft.Authorization",
    "resourceType": "listPolicySetDefinitionVersions",
    "instancePath": "/providers/Microsoft.Authorization/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-07-01",
      "2026-06-01",
      "2026-01-01-preview",
      "2025-12-01-preview",
      "2025-11-01",
      "2025-03-01",
      "2025-01-01",
      "2024-05-01",
      "2023-04-01",
    ],
    "fieldVersions": [],
  },
  "acquire": {
    "provider": "Microsoft.Authorization",
    "resourceType": "acquirePolicyToken",
    "instancePath": "/providers/Microsoft.Authorization/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-07-01",
      "2026-06-01",
      "2026-01-01-preview",
      "2025-12-01-preview",
      "2025-11-01",
      "2025-03-01",
    ],
    "fieldVersions": [],
  },
  "classicAdministratorsList": {
    "provider": "Microsoft.Authorization",
    "resourceType": "classicAdministrators",
    "instancePath": "/providers/Microsoft.Authorization/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2021-12-01-preview",
      "2015-07-01",
      "2015-06-01",
    ],
    "fieldVersions": [],
  },
  "denyAssignmentsList": {
    "provider": "Microsoft.Authorization",
    "resourceType": "denyAssignments",
    "instancePath": "/providers/Microsoft.Authorization/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2024-07-01-preview",
      "2022-04-01",
      "2021-12-01-preview",
      "2018-07-01-preview",
    ],
    "fieldVersions": [],
  },
  "listAll": {
    "provider": "Microsoft.Authorization",
    "resourceType": "listPolicyDefinitionVersions",
    "instancePath": "/providers/Microsoft.Authorization/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-07-01",
      "2026-06-01",
      "2026-01-01-preview",
      "2025-12-01-preview",
      "2025-11-01",
      "2025-03-01",
      "2025-01-01",
      "2024-05-01",
      "2023-04-01",
    ],
    "fieldVersions": [],
  },
  "policySetDefinitionVersionsListAll": {
    "provider": "Microsoft.Authorization",
    "resourceType": "listPolicySetDefinitionVersions",
    "instancePath": "/providers/Microsoft.Authorization/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-07-01",
      "2026-06-01",
      "2026-01-01-preview",
      "2025-12-01-preview",
      "2025-11-01",
      "2025-03-01",
      "2025-01-01",
      "2024-05-01",
      "2023-04-01",
    ],
    "fieldVersions": [],
  },
  "policyAssignmentsList": {
    "provider": "Microsoft.Authorization",
    "resourceType": "policyAssignments",
    "instancePath": "/providers/Microsoft.Authorization/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-07-01",
      "2026-06-01",
      "2026-01-01-preview",
      "2025-12-01-preview",
      "2025-11-01",
      "2025-03-01",
      "2025-01-01",
      "2024-05-01",
      "2024-04-01",
      "2023-04-01",
      "2022-06-01",
      "2021-06-01",
      "2020-09-01",
      "2020-03-01",
      "2019-09-01",
      "2019-06-01",
      "2019-01-01",
      "2018-05-01",
      "2018-03-01",
      "2017-06-01-preview",
      "2016-12-01",
      "2016-04-01",
      "2015-11-01",
      "2015-10-01-preview",
    ],
    "fieldVersions": [],
  },
  "policyEnrollmentsList": {
    "provider": "Microsoft.Authorization",
    "resourceType": "policyEnrollments",
    "instancePath": "/providers/Microsoft.Authorization/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-01-01-preview",
    ],
    "fieldVersions": [],
  },
  "policyExemptionsList": {
    "provider": "Microsoft.Authorization",
    "resourceType": "policyExemptions",
    "instancePath": "/providers/Microsoft.Authorization/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-01-01-preview",
      "2025-12-01-preview",
      "2024-12-01-preview",
      "2022-07-01-preview",
      "2020-07-01-preview",
    ],
    "fieldVersions": [],
  },
  "resourceManagementPrivateLinkList": {
    "provider": "Microsoft.Authorization",
    "resourceType": "resourceManagementPrivateLinks",
    "instancePath": "/providers/Microsoft.Authorization/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2020-05-01",
    ],
    "fieldVersions": [],
  },
  "listForSubscription": {
    "provider": "Microsoft.Authorization",
    "resourceType": "roleAssignments",
    "instancePath": "/providers/Microsoft.Authorization/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2022-04-01",
      "2021-12-01-preview",
      "2020-10-01-preview",
      "2020-08-01-preview",
      "2020-04-01-preview",
      "2020-03-01-preview",
      "2018-09-01-preview",
      "2018-01-01-preview",
      "2017-10-01-preview",
      "2015-07-01",
    ],
    "fieldVersions": [],
  },
  "getMetricsForSubscription": {
    "provider": "Microsoft.Authorization",
    "resourceType": "roleAssignmentsUsageMetrics",
    "instancePath": "/providers/Microsoft.Authorization/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2019-08-01-preview",
    ],
    "fieldVersions": [],
  },
  "listForResource": {
    "provider": "Microsoft.Authorization",
    "resourceType": "denyAssignments",
    "instancePath": "/providers/Microsoft.Authorization/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2024-07-01-preview",
      "2022-04-01",
      "2021-12-01-preview",
      "2018-07-01-preview",
    ],
    "fieldVersions": [],
  },
  "permissionsListForResource": {
    "provider": "Microsoft.Authorization",
    "resourceType": "permissions",
    "instancePath": "/providers/Microsoft.Authorization/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2022-05-01-preview",
      "2022-04-01",
      "2021-12-01-preview",
      "2018-01-01-preview",
      "2015-07-01",
    ],
    "fieldVersions": [],
  },
  "policyAssignmentsListForResource": {
    "provider": "Microsoft.Authorization",
    "resourceType": "policyAssignments",
    "instancePath": "/providers/Microsoft.Authorization/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-07-01",
      "2026-06-01",
      "2026-01-01-preview",
      "2025-12-01-preview",
      "2025-11-01",
      "2025-03-01",
      "2025-01-01",
      "2024-05-01",
      "2024-04-01",
      "2023-04-01",
      "2022-06-01",
      "2021-06-01",
      "2020-09-01",
      "2020-03-01",
      "2019-09-01",
      "2019-06-01",
      "2019-01-01",
      "2018-05-01",
      "2018-03-01",
      "2017-06-01-preview",
      "2016-12-01",
      "2016-04-01",
      "2015-10-01-preview",
    ],
    "fieldVersions": [],
  },
  "policyEnrollmentsListForResource": {
    "provider": "Microsoft.Authorization",
    "resourceType": "policyEnrollments",
    "instancePath": "/providers/Microsoft.Authorization/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-01-01-preview",
    ],
    "fieldVersions": [],
  },
  "policyExemptionsListForResource": {
    "provider": "Microsoft.Authorization",
    "resourceType": "policyExemptions",
    "instancePath": "/providers/Microsoft.Authorization/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-01-01-preview",
      "2025-12-01-preview",
      "2024-12-01-preview",
      "2022-07-01-preview",
      "2020-07-01-preview",
    ],
    "fieldVersions": [],
  },
  "roleAssignmentsListForResource": {
    "provider": "Microsoft.Authorization",
    "resourceType": "roleAssignments",
    "instancePath": "/providers/Microsoft.Authorization/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2020-04-01-preview",
      "2018-09-01-preview",
      "2018-01-01-preview",
      "2017-10-01-preview",
      "2015-07-01",
    ],
    "fieldVersions": [],
  },
  "roleAssignmentsListForResource2": {
    "provider": "Microsoft.Authorization",
    "resourceType": "roleAssignments",
    "instancePath": "/providers/Microsoft.Authorization/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2022-04-01",
      "2021-12-01-preview",
      "2020-10-01-preview",
      "2020-08-01-preview",
      "2020-03-01-preview",
    ],
    "fieldVersions": [],
  },
  "acquireAtResourceGroup": {
    "provider": "Microsoft.Authorization",
    "resourceType": "acquirePolicyToken",
    "instancePath": "/providers/Microsoft.Authorization/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-07-01",
    ],
    "fieldVersions": [],
  },
  "listForResourceGroup": {
    "provider": "Microsoft.Authorization",
    "resourceType": "denyAssignments",
    "instancePath": "/providers/Microsoft.Authorization/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2024-07-01-preview",
      "2022-04-01",
      "2021-12-01-preview",
      "2018-07-01-preview",
    ],
    "fieldVersions": [],
  },
  "permissionsListForResourceGroup": {
    "provider": "Microsoft.Authorization",
    "resourceType": "permissions",
    "instancePath": "/providers/Microsoft.Authorization/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2022-05-01-preview",
      "2022-04-01",
      "2021-12-01-preview",
      "2018-01-01-preview",
      "2015-07-01",
    ],
    "fieldVersions": [],
  },
  "policyAssignmentsListForResourceGroup": {
    "provider": "Microsoft.Authorization",
    "resourceType": "policyAssignments",
    "instancePath": "/providers/Microsoft.Authorization/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-07-01",
      "2026-06-01",
      "2026-01-01-preview",
      "2025-12-01-preview",
      "2025-11-01",
      "2025-03-01",
      "2025-01-01",
      "2024-05-01",
      "2024-04-01",
      "2023-04-01",
      "2022-06-01",
      "2021-06-01",
      "2020-09-01",
      "2020-03-01",
      "2019-09-01",
      "2019-06-01",
      "2019-01-01",
      "2018-05-01",
      "2018-03-01",
      "2017-06-01-preview",
      "2016-12-01",
      "2016-04-01",
      "2015-11-01",
      "2015-10-01-preview",
    ],
    "fieldVersions": [],
  },
  "policyEnrollmentsListForResourceGroup": {
    "provider": "Microsoft.Authorization",
    "resourceType": "policyEnrollments",
    "instancePath": "/providers/Microsoft.Authorization/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-01-01-preview",
    ],
    "fieldVersions": [],
  },
  "policyExemptionsListForResourceGroup": {
    "provider": "Microsoft.Authorization",
    "resourceType": "policyExemptions",
    "instancePath": "/providers/Microsoft.Authorization/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-01-01-preview",
      "2025-12-01-preview",
      "2024-12-01-preview",
      "2022-07-01-preview",
      "2020-07-01-preview",
    ],
    "fieldVersions": [],
  },
  "listByResourceGroup": {
    "provider": "Microsoft.Authorization",
    "resourceType": "resourceManagementPrivateLinks",
    "instancePath": "/providers/Microsoft.Authorization/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2020-05-01",
    ],
    "fieldVersions": [],
  },
  "roleAssignmentsListForResourceGroup": {
    "provider": "Microsoft.Authorization",
    "resourceType": "roleAssignments",
    "instancePath": "/providers/Microsoft.Authorization/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2022-04-01",
      "2021-12-01-preview",
      "2020-10-01-preview",
      "2020-08-01-preview",
      "2020-04-01-preview",
      "2020-03-01-preview",
      "2018-09-01-preview",
      "2018-01-01-preview",
      "2017-10-01-preview",
      "2015-07-01",
    ],
    "fieldVersions": [],
  },
};

const PolicyTokenOperationInput = z.object({
  "uri": z.string().describe("The request URI of the resource operation."),
  "httpMethod": z.string().describe(
    "The http method of the resource operation.",
  ),
  "content": z.unknown().describe("The payload of the resource operation.")
    .nullish(),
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
});

/** Swamp extension model for Microsoft.Authorization operations. Registered at `@swamp/azure/authorization/provider`. */
export const model = {
  type: "@swamp/azure/authorization/provider",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.21.2",
      description: "Methods added: listRelatedResources",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.21.3",
      description:
        "Methods added: listForResource, permissionsListForResource, policyAssignmentsListForResource, policyEnrollmentsListForResource, policyExemptionsListForResource, roleAssignmentsListForResource, roleAssignmentsListForResource2",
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
    "eligibleChildResourcesGet": {
      description:
        "Get the child resources of a resource on which user has eligible access",
      arguments: z.object({
        "scope": z.string().describe("Path parameter scope."),
        "$filter": z.string().describe(
          "The filter to apply on the operation. Use $filter=resourceType+eq+'Subscription' to filter on only resource of type = 'Subscription'. Use $filter=resourceType+eq+'subscription'+or+resourceType+eq+'resourcegroup' to filter on resource of type = 'Subscription' or 'ResourceGroup'",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["eligibleChildResourcesGet"],
          OPS["eligibleChildResourcesGet"],
          "eligibleChildResourcesGet",
          args,
          false,
        ),
    },
    "refreshAll": {
      description: "Refresh all alerts for a resource scope.",
      arguments: z.object({
        "scope": z.string().describe("Path parameter scope."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["refreshAll"],
          OPS["refreshAll"],
          "refreshAll",
          args,
          false,
        ),
    },
    "listForMyApproval": {
      description: "Get access review instances assigned for my approval.",
      arguments: z.object({
        "$filter": z.string().describe(
          "The filter to apply on the operation. One custom filter option is supported : 'assignedToMeToReview()'. When specified $filter=assignedToMeToReview(), only items that are assigned to the calling user to review are returned",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["listForMyApproval"],
          OPS["listForMyApproval"],
          "listForMyApproval",
          args,
          false,
        ),
    },
    "elevateAccess": {
      description: "Elevates access for a Global Administrator.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["elevateAccess"],
          OPS["elevateAccess"],
          "elevateAccess",
          args,
          false,
        ),
    },
    "listAllBuiltins": {
      description:
        "This operation lists all the built-in policy definition versions for all built-in policy definitions.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["listAllBuiltins"],
          OPS["listAllBuiltins"],
          "listAllBuiltins",
          args,
          false,
        ),
    },
    "policySetDefinitionVersionsListAllBuiltins": {
      description:
        "This operation lists all the built-in policy set definition versions for all built-in policy set definitions.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["policySetDefinitionVersionsListAllBuiltins"],
          OPS["policySetDefinitionVersionsListAllBuiltins"],
          "policySetDefinitionVersionsListAllBuiltins",
          args,
          false,
        ),
    },
    "privilegedResourceFavoritesList": {
      description: "List the calling user's favorites.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["privilegedResourceFavoritesList"],
          OPS["privilegedResourceFavoritesList"],
          "privilegedResourceFavoritesList",
          args,
          false,
        ),
    },
    "privilegedResourcesList": {
      description: "List the calling user's privileged Azure resources.",
      arguments: z.object({
        "accessScope": z.string().describe(
          "Controls whether the response is scoped to subscriptions the caller has\nPIM assignments on, or expanded to all readable subscriptions. Allowed\nvalues today: `pimOnly` (default — only subscriptions with PIM\nassignments) and `allAccessible` (any subscription the caller can read).\n\nModeled as an extensible string so future scope expansions can be\nadded without a breaking change; clients should tolerate unknown values. Known values: pimOnly, allAccessible.",
        ).optional(),
        "maxpagesize": z.number().int().describe(
          "Advisory maximum page-size hint. The server may return fewer items than\n`maxpagesize` and still include a `nextLink`. Accepted range: 1 through\n1000. Name follows the standard Azure pagination convention\n(`maxpagesize`) rather than the strict-maximum `$top` to signal the\nadvisory semantics.",
        ).optional(),
        "$filter": z.string().describe(
          "OData `$filter` expression that selects resource rows. Flat, lowercase\n`and` expression only — `or`, `not`, and grouping are rejected.\nSupported predicates:\n\n- `type` — `eq` or `in`, e.g.\n`type eq 'microsoft.compute/virtualmachines'` or\n`type in ('microsoft.compute/virtualmachines','microsoft.desktopvirtualization/hostpools')`.\nEvery value must be a supported primary resource type.\n- `scope` — `eq` or `in`, using exact, case-insensitive ARM-ID\nmembership.\n- `subscriptionId` — `eq`, `ne`, or `in`. It is an exact resource GUID,\nso `contains` / `startswith` are rejected.\n- `subscriptionName` — `eq`, `ne`, `contains`, or `startswith`. The\nhuman-readable subscription display name (distinct from the\n`subscriptionId` GUID).\n- `resourceGroup` — `eq`, `ne`, `contains`, `startswith`, or `in`.\nMatches by name across every subscription the caller can see; because\nresource-group names are not globally unique, combine it with\n`subscriptionId` to disambiguate.\n- `tags.<key>` (dynamic) — `eq`, `ne`, `contains`, or `startswith`.\nA tag predicate addresses a single key with dotted syntax\n(e.g. `tags.environment eq 'prod'`); the whole remainder after\n`tags.` is the key, matched case-insensitively. An empty key\n(`tags.`) is rejected.\n- `displayName` and `location` — `eq`, `ne`, and function-form\n`startswith(field,'value')` / `contains(field,'value')`.\n- Role assignment status:\n`roles/any(r: r/assignmentStatus eq 'active'|'eligible')`.\n\nFavorite-state predicates that reference `isFavorite` are not supported\nin this API version and return `400 InvalidFilterField` until favorite\nfiltering is implemented.\n\nThe `in` membership operator is limited to `type`, `scope`,\n`subscriptionId`, and `resourceGroup`; all other fields accept only the\ninfix (`eq` / `ne`) and function (`contains` / `startswith`) forms.\n`endswith` is not supported. Values inside one `in` clause are\nOR-composed and matched case-insensitively; separate clauses remain\nAND-composed.\n\nThe decoded expression cannot exceed 4096 characters, and each decoded\nstring literal cannot exceed 1024 characters. The combined resource-type,\nscope, and predicate input count cannot exceed 50.\n\nA role assignment status predicate selects resource rows that have at\nleast one matching role; it does not filter the contents of `roles`.\nEvery matching resource returns its complete roles collection.",
        ).optional(),
        "$orderby": z.string().describe(
          "Sort expression. Supported values: `displayName`, `displayName asc`, or\n`displayName desc`. Ordering is applied to the complete filtered set\nbefore pagination, with `scope` as the deterministic tie-breaker.\nInvalid expressions return `400 InvalidOrderBy`.",
        ).optional(),
        "$count": z.boolean().describe(
          "When `true`, the response includes the full post-filter row count in the\noptional `count` field — the cardinality of the complete filtered set\nbefore the page slice. Absent or `false` omits `count`. Any other value\nreturns `400 InvalidCount`.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["privilegedResourcesList"],
          OPS["privilegedResourcesList"],
          "privilegedResourcesList",
          args,
          false,
        ),
    },
    "listRelatedResources": {
      description:
        "List the connect-enablement related resources for a privileged resource.",
      arguments: z.object({
        "privilegedResourceId": z.string().describe(
          "Path parameter privilegedResourceId.",
        ),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["listRelatedResources"],
          OPS["listRelatedResources"],
          "listRelatedResources",
          args,
          false,
        ),
    },
    "providerOperationsMetadataList": {
      description:
        "Gets provider operations metadata for all resource providers.",
      arguments: z.object({
        "$expand": z.string().describe(
          "Specifies whether to expand the values.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["providerOperationsMetadataList"],
          OPS["providerOperationsMetadataList"],
          "providerOperationsMetadataList",
          args,
          false,
        ),
    },
    "privateLinkAssociationList": {
      description:
        "Get a private link association for a management group scope",
      arguments: z.object({
        "groupId": z.string().describe("Path parameter groupId."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["privateLinkAssociationList"],
          OPS["privateLinkAssociationList"],
          "privateLinkAssociationList",
          args,
          false,
        ),
    },
    "listForManagementGroup": {
      description:
        "This operation retrieves the list of all policy assignments applicable to the management group that match the given $filter. Valid values for $filter are: 'atScope()', 'atExactScope()' or 'policyDefinitionId eq '{value}''. If $filter=atScope() is provided, the returned list includes all policy assignments that are assigned to the management group or the management group's ancestors. If $filter=atExactScope() is provided, the returned list only includes all policy assignments that at the management group. If $filter=policyDefinitionId eq '{value}' is provided, the returned list includes all policy assignments of the policy definition whose id is {value} that apply to the management group.",
      arguments: z.object({
        "managementGroupId": z.string().describe(
          "Path parameter managementGroupId.",
        ),
        "$filter": z.string().describe(
          "The filter to apply on the operation. Valid values for $filter are: 'atScope()', 'atExactScope()' or 'policyDefinitionId eq '{value}''. If $filter is not provided, no filtering is performed. If $filter=atScope() is provided, the returned list only includes all policy assignments that apply to the scope, which is everything in the unfiltered list except those applied to sub scopes contained within the given scope. If $filter=atExactScope() is provided, the returned list only includes all policy assignments that at the given scope. If $filter=policyDefinitionId eq '{value}' is provided, the returned list includes all policy assignments of the policy definition whose id is {value}.",
        ).optional(),
        "$expand": z.string().describe(
          "Comma-separated list of additional properties to be included in the response. Supported values are 'LatestDefinitionVersion, EffectiveDefinitionVersion'.",
        ).optional(),
        "$top": z.number().int().describe(
          "Maximum number of records to return. When the $top filter is not provided, it will return 500 records.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["listForManagementGroup"],
          OPS["listForManagementGroup"],
          "listForManagementGroup",
          args,
          false,
        ),
    },
    "policyEnrollmentsListForManagementGroup": {
      description:
        "This operation retrieves the list of all policy enrollments applicable to the management group that match the given $filter. Valid values for $filter are: 'atScope()' or 'atExactScope()'. If $filter=atScope() is provided, the returned list includes all policy enrollments that are assigned to the management group or the management group's ancestors.",
      arguments: z.object({
        "managementGroupId": z.string().describe(
          "Path parameter managementGroupId.",
        ),
        "$filter": z.string().describe(
          "The filter to apply on the operation. Valid values for $filter are: 'atScope()' or 'atExactScope()'. If $filter is not provided, no filtering is performed. If $filter is not provided, the unfiltered list includes all policy enrollments associated with the scope, including those that apply directly or from containing scopes. If $filter=atScope() is provided, the returned list includes all policy enrollments that apply to the scope, which is everything in the unfiltered list except those applied to sub-scopes contained within the given scope. If $filter=atExactScope() is provided, the returned list only includes all policy enrollments that apply at the given scope.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["policyEnrollmentsListForManagementGroup"],
          OPS["policyEnrollmentsListForManagementGroup"],
          "policyEnrollmentsListForManagementGroup",
          args,
          false,
        ),
    },
    "policyExemptionsListForManagementGroup": {
      description:
        "This operation retrieves the list of all policy exemptions applicable to the management group that match the given $filter. Valid values for $filter are: 'atScope()', 'atExactScope()', 'excludeExpired()' or 'policyAssignmentId eq '{value}''. If $filter=atScope() is provided, the returned list includes all policy exemptions that are assigned to the management group or the management group's ancestors.",
      arguments: z.object({
        "managementGroupId": z.string().describe(
          "Path parameter managementGroupId.",
        ),
        "$filter": z.string().describe(
          "The filter to apply on the operation. Valid values for $filter are: 'atScope()', 'atExactScope()', 'excludeExpired()' or 'policyAssignmentId eq '{value}''. If $filter is not provided, no filtering is performed. If $filter is not provided, the unfiltered list includes all policy exemptions associated with the scope, including those that apply directly or apply from containing scopes. If $filter=atScope() is provided, the returned list only includes all policy exemptions that apply to the scope, which is everything in the unfiltered list except those applied to sub scopes contained within the given scope. If $filter=atExactScope() is provided, the returned list only includes all policy exemptions that at the given scope. If $filter=excludeExpired() is provided, the returned list only includes all policy exemptions that either haven't expired or didn't set expiration date. If $filter=policyAssignmentId eq '{value}' is provided. the returned list only includes all policy exemptions that are associated with the give policyAssignmentId.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["policyExemptionsListForManagementGroup"],
          OPS["policyExemptionsListForManagementGroup"],
          "policyExemptionsListForManagementGroup",
          args,
          false,
        ),
    },
    "acquireAtManagementGroup": {
      description:
        "This operation acquires a policy token in the given management group for the given request body.",
      arguments: z.object({
        "managementGroupName": z.string().describe(
          "Path parameter managementGroupName.",
        ),
        "operation": PolicyTokenOperationInput.describe(
          "The resource operation to acquire a token for.",
        ).nullish(),
        "changeReference": z.string().describe("The change reference.")
          .nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["acquireAtManagementGroup"],
          OPS["acquireAtManagementGroup"],
          "acquireAtManagementGroup",
          args,
          false,
        ),
    },
    "listAllAtManagementGroup": {
      description:
        "This operation lists all the policy definition versions for all policy definitions at the management group scope.",
      arguments: z.object({
        "managementGroupName": z.string().describe(
          "Path parameter managementGroupName.",
        ),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["listAllAtManagementGroup"],
          OPS["listAllAtManagementGroup"],
          "listAllAtManagementGroup",
          args,
          false,
        ),
    },
    "policySetDefinitionVersionsListAllAtManagementGroup": {
      description:
        "This operation lists all the policy set definition versions for all policy set definitions at the management group scope.",
      arguments: z.object({
        "managementGroupName": z.string().describe(
          "Path parameter managementGroupName.",
        ),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["policySetDefinitionVersionsListAllAtManagementGroup"],
          OPS["policySetDefinitionVersionsListAllAtManagementGroup"],
          "policySetDefinitionVersionsListAllAtManagementGroup",
          args,
          false,
        ),
    },
    "acquire": {
      description:
        "This operation acquires a policy token in the given subscription for the given request body.",
      arguments: z.object({
        "operation": PolicyTokenOperationInput.describe(
          "The resource operation to acquire a token for.",
        ).nullish(),
        "changeReference": z.string().describe("The change reference.")
          .nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["acquire"],
          OPS["acquire"],
          "acquire",
          args,
          false,
        ),
    },
    "classicAdministratorsList": {
      description:
        "Gets service administrator, account administrator, and co-administrators for the subscription.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["classicAdministratorsList"],
          OPS["classicAdministratorsList"],
          "classicAdministratorsList",
          args,
          false,
        ),
    },
    "denyAssignmentsList": {
      description: "Gets all deny assignments for the subscription.",
      arguments: z.object({
        "$filter": z.string().describe(
          "The filter to apply on the operation. Use $filter=atScope() to return all deny assignments at or above the scope. Use $filter=denyAssignmentName eq '{name}' to search deny assignments by name at specified scope. Use $filter=principalId eq '{id}' to return all deny assignments at, above and below the scope for the specified principal. Use $filter=gdprExportPrincipalId eq '{id}' to return all deny assignments at, above and below the scope for the specified principal. This filter is different from the principalId filter as it returns not only those deny assignments that contain the specified principal is the Principals list but also those deny assignments that contain the specified principal is the ExcludePrincipals list. Additionally, when gdprExportPrincipalId filter is used, only the deny assignment name and description properties are returned.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["denyAssignmentsList"],
          OPS["denyAssignmentsList"],
          "denyAssignmentsList",
          args,
          false,
        ),
    },
    "listAll": {
      description:
        "This operation lists all the policy definition versions for all policy definitions within a subscription.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["listAll"],
          OPS["listAll"],
          "listAll",
          args,
          false,
        ),
    },
    "policySetDefinitionVersionsListAll": {
      description:
        "This operation lists all the policy set definition versions for all policy set definitions within a subscription.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["policySetDefinitionVersionsListAll"],
          OPS["policySetDefinitionVersionsListAll"],
          "policySetDefinitionVersionsListAll",
          args,
          false,
        ),
    },
    "policyAssignmentsList": {
      description:
        "This operation retrieves the list of all policy assignments associated with the given subscription that match the optional given $filter. Valid values for $filter are: 'atScope()', 'atExactScope()' or 'policyDefinitionId eq '{value}''. If $filter is not provided, the unfiltered list includes all policy assignments associated with the subscription, including those that apply directly or from management groups that contain the given subscription, as well as any applied to objects contained within the subscription. If $filter=atScope() is provided, the returned list includes all policy assignments that apply to the subscription, which is everything in the unfiltered list except those applied to objects contained within the subscription. If $filter=atExactScope() is provided, the returned list only includes all policy assignments that at the subscription. If $filter=policyDefinitionId eq '{value}' is provided, the returned list includes all policy assignments of the policy definition whose id is {value}.",
      arguments: z.object({
        "$filter": z.string().describe(
          "The filter to apply on the operation. Valid values for $filter are: 'atScope()', 'atExactScope()' or 'policyDefinitionId eq '{value}''. If $filter is not provided, no filtering is performed. If $filter=atScope() is provided, the returned list only includes all policy assignments that apply to the scope, which is everything in the unfiltered list except those applied to sub scopes contained within the given scope. If $filter=atExactScope() is provided, the returned list only includes all policy assignments that at the given scope. If $filter=policyDefinitionId eq '{value}' is provided, the returned list includes all policy assignments of the policy definition whose id is {value}.",
        ).optional(),
        "$expand": z.string().describe(
          "Comma-separated list of additional properties to be included in the response. Supported values are 'LatestDefinitionVersion, EffectiveDefinitionVersion'.",
        ).optional(),
        "$top": z.number().int().describe(
          "Maximum number of records to return. When the $top filter is not provided, it will return 500 records.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["policyAssignmentsList"],
          OPS["policyAssignmentsList"],
          "policyAssignmentsList",
          args,
          false,
        ),
    },
    "policyEnrollmentsList": {
      description:
        "This operation retrieves the list of all policy enrollments associated with the given subscription that match the optional given $filter. Valid values for $filter are: 'atScope()' or 'atExactScope()'. If $filter is not provided, the unfiltered list includes all policy enrollments associated with the subscription, including those that apply directly or from management groups that contain the given subscription, as well as any applied to objects contained within the subscription.",
      arguments: z.object({
        "$filter": z.string().describe(
          "The filter to apply on the operation. Valid values for $filter are: 'atScope()' or 'atExactScope()'. If $filter is not provided, no filtering is performed. If $filter is not provided, the unfiltered list includes all policy enrollments associated with the scope, including those that apply directly or from containing scopes. If $filter=atScope() is provided, the returned list includes all policy enrollments that apply to the scope, which is everything in the unfiltered list except those applied to sub-scopes contained within the given scope. If $filter=atExactScope() is provided, the returned list only includes all policy enrollments that apply at the given scope.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["policyEnrollmentsList"],
          OPS["policyEnrollmentsList"],
          "policyEnrollmentsList",
          args,
          false,
        ),
    },
    "policyExemptionsList": {
      description:
        "This operation retrieves the list of all policy exemptions associated with the given subscription that match the optional given $filter. Valid values for $filter are: 'atScope()', 'atExactScope()', 'excludeExpired()' or 'policyAssignmentId eq '{value}''. If $filter is not provided, the unfiltered list includes all policy exemptions associated with the subscription, including those that apply directly or from management groups that contain the given subscription, as well as any applied to objects contained within the subscription.",
      arguments: z.object({
        "$filter": z.string().describe(
          "The filter to apply on the operation. Valid values for $filter are: 'atScope()', 'atExactScope()', 'excludeExpired()' or 'policyAssignmentId eq '{value}''. If $filter is not provided, no filtering is performed. If $filter is not provided, the unfiltered list includes all policy exemptions associated with the scope, including those that apply directly or apply from containing scopes. If $filter=atScope() is provided, the returned list only includes all policy exemptions that apply to the scope, which is everything in the unfiltered list except those applied to sub scopes contained within the given scope. If $filter=atExactScope() is provided, the returned list only includes all policy exemptions that at the given scope. If $filter=excludeExpired() is provided, the returned list only includes all policy exemptions that either haven't expired or didn't set expiration date. If $filter=policyAssignmentId eq '{value}' is provided. the returned list only includes all policy exemptions that are associated with the give policyAssignmentId.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["policyExemptionsList"],
          OPS["policyExemptionsList"],
          "policyExemptionsList",
          args,
          false,
        ),
    },
    "resourceManagementPrivateLinkList": {
      description:
        "Get all the resource management private links in a subscription.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["resourceManagementPrivateLinkList"],
          OPS["resourceManagementPrivateLinkList"],
          "resourceManagementPrivateLinkList",
          args,
          false,
        ),
    },
    "listForSubscription": {
      description: "List all role assignments that apply to a subscription.",
      arguments: z.object({
        "$filter": z.string().describe(
          "The filter to apply on the operation. Use $filter=atScope() to return all role assignments at or above the scope. Use $filter=principalId eq {id} to return all role assignments at, above or below the scope for the specified principal.",
        ).optional(),
        "tenantId": z.string().describe("Tenant ID for cross-tenant request")
          .optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["listForSubscription"],
          OPS["listForSubscription"],
          "listForSubscription",
          args,
          false,
        ),
    },
    "getMetricsForSubscription": {
      description: "Get role assignment usage metrics for a subscription",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["getMetricsForSubscription"],
          OPS["getMetricsForSubscription"],
          "getMetricsForSubscription",
          args,
          false,
        ),
    },
    "listForResource": {
      description: "Gets deny assignments for a resource.",
      arguments: z.object({
        "resourceGroupName": z.string().describe(
          "Path parameter resourceGroupName.",
        ),
        "resourceProviderNamespace": z.string().describe(
          "Path parameter resourceProviderNamespace.",
        ),
        "parentResourcePath": z.string().describe(
          "Path parameter parentResourcePath; may contain / (servers/myserver) or be empty.",
        ),
        "resourceType": z.string().describe(
          "Path parameter resourceType; may contain / (servers/databases).",
        ),
        "resourceName": z.string().describe("Path parameter resourceName."),
        "$filter": z.string().describe(
          "The filter to apply on the operation. Use $filter=atScope() to return all deny assignments at or above the scope. Use $filter=denyAssignmentName eq '{name}' to search deny assignments by name at specified scope. Use $filter=principalId eq '{id}' to return all deny assignments at, above and below the scope for the specified principal. Use $filter=gdprExportPrincipalId eq '{id}' to return all deny assignments at, above and below the scope for the specified principal. This filter is different from the principalId filter as it returns not only those deny assignments that contain the specified principal is the Principals list but also those deny assignments that contain the specified principal is the ExcludePrincipals list. Additionally, when gdprExportPrincipalId filter is used, only the deny assignment name and description properties are returned.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["listForResource"],
          OPS["listForResource"],
          "listForResource",
          args,
          false,
        ),
    },
    "permissionsListForResource": {
      description: "Gets all permissions the caller has for a resource.",
      arguments: z.object({
        "resourceGroupName": z.string().describe(
          "Path parameter resourceGroupName.",
        ),
        "resourceProviderNamespace": z.string().describe(
          "Path parameter resourceProviderNamespace.",
        ),
        "parentResourcePath": z.string().describe(
          "Path parameter parentResourcePath; may contain / (servers/myserver) or be empty.",
        ),
        "resourceType": z.string().describe(
          "Path parameter resourceType; may contain / (servers/databases).",
        ),
        "resourceName": z.string().describe("Path parameter resourceName."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["permissionsListForResource"],
          OPS["permissionsListForResource"],
          "permissionsListForResource",
          args,
          false,
        ),
    },
    "policyAssignmentsListForResource": {
      description:
        "This operation retrieves the list of all policy assignments associated with the specified resource in the given resource group and subscription that match the optional given $filter. Valid values for $filter are: 'atScope()', 'atExactScope()' or 'policyDefinitionId eq '{value}''. If $filter is not provided, the unfiltered list includes all policy assignments associated with the resource, including those that apply directly or from all containing scopes, as well as any applied to resources contained within the resource. If $filter=atScope() is provided, the returned list includes all policy assignments that apply to the resource, which is everything in the unfiltered list except those applied to resources contained within the resource. If $filter=atExactScope() is provided, the returned list only includes all policy assignments that at the resource level. If $filter=policyDefinitionId eq '{value}' is provided, the returned list includes all policy assignments of the policy definition whose id is {value} that apply to the resource. Three parameters plus the resource name are used to identify a specific resource. If the resource is not part of a parent resource (the more common case), the parent resource path should not be provided (or provided as ''). For example a web app could be specified as ({resourceProviderNamespace} == 'Microsoft.Web', {parentResourcePath} == '', {resourceType} == 'sites', {resourceName} == 'MyWebApp'). If the resource is part of a parent resource, then all parameters should be provided. For example a virtual machine DNS name could be specified as ({resourceProviderNamespace} == 'Microsoft.Compute', {parentResourcePath} == 'virtualMachines/MyVirtualMachine', {resourceType} == 'domainNames', {resourceName} == 'MyComputerName'). A convenient alternative to providing the namespace and type name separately is to provide both in the {resourceType} parameter, format: ({resourceProviderNamespace} == '', {parentResourcePath} == '', {resourceType} == 'Microsoft.Web/sites', {resourceName} == 'MyWebApp').",
      arguments: z.object({
        "resourceGroupName": z.string().describe(
          "Path parameter resourceGroupName.",
        ),
        "resourceProviderNamespace": z.string().describe(
          "Path parameter resourceProviderNamespace.",
        ),
        "parentResourcePath": z.string().describe(
          "Path parameter parentResourcePath; may contain / (servers/myserver) or be empty.",
        ),
        "resourceType": z.string().describe(
          "Path parameter resourceType; may contain / (servers/databases).",
        ),
        "resourceName": z.string().describe("Path parameter resourceName."),
        "$filter": z.string().describe(
          "The filter to apply on the operation. Valid values for $filter are: 'atScope()', 'atExactScope()' or 'policyDefinitionId eq '{value}''. If $filter is not provided, no filtering is performed. If $filter=atScope() is provided, the returned list only includes all policy assignments that apply to the scope, which is everything in the unfiltered list except those applied to sub scopes contained within the given scope. If $filter=atExactScope() is provided, the returned list only includes all policy assignments that at the given scope. If $filter=policyDefinitionId eq '{value}' is provided, the returned list includes all policy assignments of the policy definition whose id is {value}.",
        ).optional(),
        "$expand": z.string().describe(
          "Comma-separated list of additional properties to be included in the response. Supported values are 'LatestDefinitionVersion, EffectiveDefinitionVersion'.",
        ).optional(),
        "$top": z.number().int().describe(
          "Maximum number of records to return. When the $top filter is not provided, it will return 500 records.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["policyAssignmentsListForResource"],
          OPS["policyAssignmentsListForResource"],
          "policyAssignmentsListForResource",
          args,
          false,
        ),
    },
    "policyEnrollmentsListForResource": {
      description:
        "This operation retrieves the list of all policy enrollments associated with the specified resource in the given resource group and subscription that match the optional given $filter. Valid values for $filter are: 'atScope()' or 'atExactScope()'. If $filter is not provided, the unfiltered list includes all policy enrollments associated with the resource, including those that apply directly or from all containing scopes, as well as any applied to resources contained within the resource. Three parameters plus the resource name are used to identify a specific resource. If the resource is not part of a parent resource (the more common case), the parent resource path should not be provided (or provided as ''). For example a web app could be specified as ({resourceProviderNamespace} == 'Microsoft.Web', {parentResourcePath} == '', {resourceType} == 'sites', {resourceName} == 'MyWebApp'). If the resource is part of a parent resource, then all parameters should be provided. For example a virtual machine DNS name could be specified as ({resourceProviderNamespace} == 'Microsoft.Compute', {parentResourcePath} == 'virtualMachines/MyVirtualMachine', {resourceType} == 'domainNames', {resourceName} == 'MyComputerName'). A convenient alternative to providing the namespace and type name separately is to provide both in the {resourceType} parameter, format: ({resourceProviderNamespace} == '', {parentResourcePath} == '', {resourceType} == 'Microsoft.Web/sites', {resourceName} == 'MyWebApp').",
      arguments: z.object({
        "resourceGroupName": z.string().describe(
          "Path parameter resourceGroupName.",
        ),
        "resourceProviderNamespace": z.string().describe(
          "Path parameter resourceProviderNamespace.",
        ),
        "parentResourcePath": z.string().describe(
          "Path parameter parentResourcePath; may contain / (servers/myserver) or be empty.",
        ),
        "resourceType": z.string().describe(
          "Path parameter resourceType; may contain / (servers/databases).",
        ),
        "resourceName": z.string().describe("Path parameter resourceName."),
        "$filter": z.string().describe(
          "The filter to apply on the operation. Valid values for $filter are: 'atScope()' or 'atExactScope()'. If $filter is not provided, no filtering is performed. If $filter is not provided, the unfiltered list includes all policy enrollments associated with the scope, including those that apply directly or from containing scopes. If $filter=atScope() is provided, the returned list includes all policy enrollments that apply to the scope, which is everything in the unfiltered list except those applied to sub-scopes contained within the given scope. If $filter=atExactScope() is provided, the returned list only includes all policy enrollments that apply at the given scope.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["policyEnrollmentsListForResource"],
          OPS["policyEnrollmentsListForResource"],
          "policyEnrollmentsListForResource",
          args,
          false,
        ),
    },
    "policyExemptionsListForResource": {
      description:
        "This operation retrieves the list of all policy exemptions associated with the specified resource in the given resource group and subscription that match the optional given $filter. Valid values for $filter are: 'atScope()', 'atExactScope()', 'excludeExpired()' or 'policyAssignmentId eq '{value}''. If $filter is not provided, the unfiltered list includes all policy exemptions associated with the resource, including those that apply directly or from all containing scopes, as well as any applied to resources contained within the resource. Three parameters plus the resource name are used to identify a specific resource. If the resource is not part of a parent resource (the more common case), the parent resource path should not be provided (or provided as ''). For example a web app could be specified as ({resourceProviderNamespace} == 'Microsoft.Web', {parentResourcePath} == '', {resourceType} == 'sites', {resourceName} == 'MyWebApp'). If the resource is part of a parent resource, then all parameters should be provided. For example a virtual machine DNS name could be specified as ({resourceProviderNamespace} == 'Microsoft.Compute', {parentResourcePath} == 'virtualMachines/MyVirtualMachine', {resourceType} == 'domainNames', {resourceName} == 'MyComputerName'). A convenient alternative to providing the namespace and type name separately is to provide both in the {resourceType} parameter, format: ({resourceProviderNamespace} == '', {parentResourcePath} == '', {resourceType} == 'Microsoft.Web/sites', {resourceName} == 'MyWebApp').",
      arguments: z.object({
        "resourceGroupName": z.string().describe(
          "Path parameter resourceGroupName.",
        ),
        "resourceProviderNamespace": z.string().describe(
          "Path parameter resourceProviderNamespace.",
        ),
        "parentResourcePath": z.string().describe(
          "Path parameter parentResourcePath; may contain / (servers/myserver) or be empty.",
        ),
        "resourceType": z.string().describe(
          "Path parameter resourceType; may contain / (servers/databases).",
        ),
        "resourceName": z.string().describe("Path parameter resourceName."),
        "$filter": z.string().describe(
          "The filter to apply on the operation. Valid values for $filter are: 'atScope()', 'atExactScope()', 'excludeExpired()' or 'policyAssignmentId eq '{value}''. If $filter is not provided, no filtering is performed. If $filter is not provided, the unfiltered list includes all policy exemptions associated with the scope, including those that apply directly or apply from containing scopes. If $filter=atScope() is provided, the returned list only includes all policy exemptions that apply to the scope, which is everything in the unfiltered list except those applied to sub scopes contained within the given scope. If $filter=atExactScope() is provided, the returned list only includes all policy exemptions that at the given scope. If $filter=excludeExpired() is provided, the returned list only includes all policy exemptions that either haven't expired or didn't set expiration date. If $filter=policyAssignmentId eq '{value}' is provided. the returned list only includes all policy exemptions that are associated with the give policyAssignmentId.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["policyExemptionsListForResource"],
          OPS["policyExemptionsListForResource"],
          "policyExemptionsListForResource",
          args,
          false,
        ),
    },
    "roleAssignmentsListForResource": {
      description: "List role assignments for a resource.",
      arguments: z.object({
        "resourceGroupName": z.string().describe(
          "Path parameter resourceGroupName.",
        ),
        "resourceProviderNamespace": z.string().describe(
          "Path parameter resourceProviderNamespace.",
        ),
        "parentResourcePath": z.string().describe(
          "Path parameter parentResourcePath; may contain / (servers/myserver) or be empty.",
        ),
        "resourceType": z.string().describe(
          "Path parameter resourceType; may contain / (servers/databases).",
        ),
        "resourceName": z.string().describe("Path parameter resourceName."),
        "$filter": z.string().describe(
          "The filter to apply on the operation. Use $filter=atScope() to return all role assignments at or above the scope. Use $filter=principalId eq {id} to return all role assignments at, above or below the scope for the specified principal.",
        ).optional(),
        "tenantId": z.string().describe("Tenant ID for cross-tenant request")
          .optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["roleAssignmentsListForResource"],
          OPS["roleAssignmentsListForResource"],
          "roleAssignmentsListForResource",
          args,
          false,
        ),
    },
    "roleAssignmentsListForResource2": {
      description: "List all role assignments that apply to a resource.",
      arguments: z.object({
        "resourceGroupName": z.string().describe(
          "Path parameter resourceGroupName.",
        ),
        "resourceProviderNamespace": z.string().describe(
          "Path parameter resourceProviderNamespace.",
        ),
        "resourceType": z.string().describe(
          "Path parameter resourceType; may contain / (servers/databases).",
        ),
        "resourceName": z.string().describe("Path parameter resourceName."),
        "$filter": z.string().describe(
          "The filter to apply on the operation. Use $filter=atScope() to return all role assignments at or above the scope. Use $filter=principalId eq {id} to return all role assignments at, above or below the scope for the specified principal.",
        ).optional(),
        "tenantId": z.string().describe("Tenant ID for cross-tenant request")
          .optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["roleAssignmentsListForResource2"],
          OPS["roleAssignmentsListForResource2"],
          "roleAssignmentsListForResource2",
          args,
          false,
        ),
    },
    "acquireAtResourceGroup": {
      description:
        "This operation acquires a policy token in the given resource group for the given request body.",
      arguments: z.object({
        "resourceGroupName": z.string().describe(
          "Path parameter resourceGroupName.",
        ),
        "operation": PolicyTokenOperationInput.describe(
          "The resource operation to acquire a token for.",
        ).nullish(),
        "changeReference": z.string().describe("The change reference.")
          .nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["acquireAtResourceGroup"],
          OPS["acquireAtResourceGroup"],
          "acquireAtResourceGroup",
          args,
          false,
        ),
    },
    "listForResourceGroup": {
      description: "Gets deny assignments for a resource group.",
      arguments: z.object({
        "resourceGroupName": z.string().describe(
          "Path parameter resourceGroupName.",
        ),
        "$filter": z.string().describe(
          "The filter to apply on the operation. Use $filter=atScope() to return all deny assignments at or above the scope. Use $filter=denyAssignmentName eq '{name}' to search deny assignments by name at specified scope. Use $filter=principalId eq '{id}' to return all deny assignments at, above and below the scope for the specified principal. Use $filter=gdprExportPrincipalId eq '{id}' to return all deny assignments at, above and below the scope for the specified principal. This filter is different from the principalId filter as it returns not only those deny assignments that contain the specified principal is the Principals list but also those deny assignments that contain the specified principal is the ExcludePrincipals list. Additionally, when gdprExportPrincipalId filter is used, only the deny assignment name and description properties are returned.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["listForResourceGroup"],
          OPS["listForResourceGroup"],
          "listForResourceGroup",
          args,
          false,
        ),
    },
    "permissionsListForResourceGroup": {
      description: "Gets all permissions the caller has for a resource group.",
      arguments: z.object({
        "resourceGroupName": z.string().describe(
          "Path parameter resourceGroupName.",
        ),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["permissionsListForResourceGroup"],
          OPS["permissionsListForResourceGroup"],
          "permissionsListForResourceGroup",
          args,
          false,
        ),
    },
    "policyAssignmentsListForResourceGroup": {
      description:
        "This operation retrieves the list of all policy assignments associated with the given resource group in the given subscription that match the optional given $filter. Valid values for $filter are: 'atScope()', 'atExactScope()' or 'policyDefinitionId eq '{value}''. If $filter is not provided, the unfiltered list includes all policy assignments associated with the resource group, including those that apply directly or apply from containing scopes, as well as any applied to resources contained within the resource group. If $filter=atScope() is provided, the returned list includes all policy assignments that apply to the resource group, which is everything in the unfiltered list except those applied to resources contained within the resource group. If $filter=atExactScope() is provided, the returned list only includes all policy assignments that at the resource group. If $filter=policyDefinitionId eq '{value}' is provided, the returned list includes all policy assignments of the policy definition whose id is {value} that apply to the resource group.",
      arguments: z.object({
        "resourceGroupName": z.string().describe(
          "Path parameter resourceGroupName.",
        ),
        "$filter": z.string().describe(
          "The filter to apply on the operation. Valid values for $filter are: 'atScope()', 'atExactScope()' or 'policyDefinitionId eq '{value}''. If $filter is not provided, no filtering is performed. If $filter=atScope() is provided, the returned list only includes all policy assignments that apply to the scope, which is everything in the unfiltered list except those applied to sub scopes contained within the given scope. If $filter=atExactScope() is provided, the returned list only includes all policy assignments that at the given scope. If $filter=policyDefinitionId eq '{value}' is provided, the returned list includes all policy assignments of the policy definition whose id is {value}.",
        ).optional(),
        "$expand": z.string().describe(
          "Comma-separated list of additional properties to be included in the response. Supported values are 'LatestDefinitionVersion, EffectiveDefinitionVersion'.",
        ).optional(),
        "$top": z.number().int().describe(
          "Maximum number of records to return. When the $top filter is not provided, it will return 500 records.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["policyAssignmentsListForResourceGroup"],
          OPS["policyAssignmentsListForResourceGroup"],
          "policyAssignmentsListForResourceGroup",
          args,
          false,
        ),
    },
    "policyEnrollmentsListForResourceGroup": {
      description:
        "This operation retrieves the list of all policy enrollments associated with the given resource group in the given subscription that match the optional given $filter. Valid values for $filter are: 'atScope()' or 'atExactScope()'. If $filter is not provided, the unfiltered list includes all policy enrollments associated with the resource group, including those that apply directly or apply from containing scopes, as well as any applied to resources contained within the resource group.",
      arguments: z.object({
        "resourceGroupName": z.string().describe(
          "Path parameter resourceGroupName.",
        ),
        "$filter": z.string().describe(
          "The filter to apply on the operation. Valid values for $filter are: 'atScope()' or 'atExactScope()'. If $filter is not provided, no filtering is performed. If $filter is not provided, the unfiltered list includes all policy enrollments associated with the scope, including those that apply directly or from containing scopes. If $filter=atScope() is provided, the returned list includes all policy enrollments that apply to the scope, which is everything in the unfiltered list except those applied to sub-scopes contained within the given scope. If $filter=atExactScope() is provided, the returned list only includes all policy enrollments that apply at the given scope.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["policyEnrollmentsListForResourceGroup"],
          OPS["policyEnrollmentsListForResourceGroup"],
          "policyEnrollmentsListForResourceGroup",
          args,
          false,
        ),
    },
    "policyExemptionsListForResourceGroup": {
      description:
        "This operation retrieves the list of all policy exemptions associated with the given resource group in the given subscription that match the optional given $filter. Valid values for $filter are: 'atScope()', 'atExactScope()', 'excludeExpired()' or 'policyAssignmentId eq '{value}''. If $filter is not provided, the unfiltered list includes all policy exemptions associated with the resource group, including those that apply directly or apply from containing scopes, as well as any applied to resources contained within the resource group.",
      arguments: z.object({
        "resourceGroupName": z.string().describe(
          "Path parameter resourceGroupName.",
        ),
        "$filter": z.string().describe(
          "The filter to apply on the operation. Valid values for $filter are: 'atScope()', 'atExactScope()', 'excludeExpired()' or 'policyAssignmentId eq '{value}''. If $filter is not provided, no filtering is performed. If $filter is not provided, the unfiltered list includes all policy exemptions associated with the scope, including those that apply directly or apply from containing scopes. If $filter=atScope() is provided, the returned list only includes all policy exemptions that apply to the scope, which is everything in the unfiltered list except those applied to sub scopes contained within the given scope. If $filter=atExactScope() is provided, the returned list only includes all policy exemptions that at the given scope. If $filter=excludeExpired() is provided, the returned list only includes all policy exemptions that either haven't expired or didn't set expiration date. If $filter=policyAssignmentId eq '{value}' is provided. the returned list only includes all policy exemptions that are associated with the give policyAssignmentId.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["policyExemptionsListForResourceGroup"],
          OPS["policyExemptionsListForResourceGroup"],
          "policyExemptionsListForResourceGroup",
          args,
          false,
        ),
    },
    "listByResourceGroup": {
      description:
        "Get all the resource management private links in a resource group.",
      arguments: z.object({
        "resourceGroupName": z.string().describe(
          "Path parameter resourceGroupName.",
        ),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["listByResourceGroup"],
          OPS["listByResourceGroup"],
          "listByResourceGroup",
          args,
          false,
        ),
    },
    "roleAssignmentsListForResourceGroup": {
      description: "List all role assignments that apply to a resource group.",
      arguments: z.object({
        "resourceGroupName": z.string().describe(
          "Path parameter resourceGroupName.",
        ),
        "$filter": z.string().describe(
          "The filter to apply on the operation. Use $filter=atScope() to return all role assignments at or above the scope. Use $filter=principalId eq {id} to return all role assignments at, above or below the scope for the specified principal.",
        ).optional(),
        "tenantId": z.string().describe("Tenant ID for cross-tenant request")
          .optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["roleAssignmentsListForResourceGroup"],
          OPS["roleAssignmentsListForResourceGroup"],
          "roleAssignmentsListForResourceGroup",
          args,
          false,
        ),
    },
  },
};
