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

// Auto-generated extension model for @swamp/azure/policyinsights/provider
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.PolicyInsights operations with no resource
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
  "listQueryResultsForResource": {
    "verb": "POST",
    "path":
      "/{resourceId}/providers/Microsoft.PolicyInsights/componentPolicyStates/{componentPolicyStatesResource}/queryResults",
    "lro": false,
    "query": [
      {
        "arg": "$top",
        "wire": "$top",
      },
      {
        "arg": "$orderby",
        "wire": "$orderby",
      },
      {
        "arg": "$select",
        "wire": "$select",
      },
      {
        "arg": "$from",
        "wire": "$from",
      },
      {
        "arg": "$to",
        "wire": "$to",
      },
      {
        "arg": "$filter",
        "wire": "$filter",
      },
      {
        "arg": "$apply",
        "wire": "$apply",
      },
      {
        "arg": "$expand",
        "wire": "$expand",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-10-01",
      "2022-04-01",
    ],
    "pathArgs": {
      "resourceId": "resourceId",
      "componentPolicyStatesResource": "componentPolicyStatesResource",
    },
  },
  "policyEventsListQueryResultsForResource": {
    "verb": "POST",
    "path":
      "/{resourceId}/providers/Microsoft.PolicyInsights/policyEvents/{policyEventsResource}/queryResults",
    "lro": false,
    "query": [
      {
        "arg": "$top",
        "wire": "$top",
      },
      {
        "arg": "$orderby",
        "wire": "$orderby",
      },
      {
        "arg": "$select",
        "wire": "$select",
      },
      {
        "arg": "$from",
        "wire": "$from",
      },
      {
        "arg": "$to",
        "wire": "$to",
      },
      {
        "arg": "$filter",
        "wire": "$filter",
      },
      {
        "arg": "$apply",
        "wire": "$apply",
      },
      {
        "arg": "$expand",
        "wire": "$expand",
      },
      {
        "arg": "$skiptoken",
        "wire": "$skiptoken",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-10-01",
      "2019-10-01",
      "2018-07-01-preview",
      "2018-04-04",
    ],
    "pathArgs": {
      "resourceId": "resourceId",
      "policyEventsResource": "policyEventsResource",
    },
  },
  "policyStatesListQueryResultsForResource": {
    "verb": "POST",
    "path":
      "/{resourceId}/providers/Microsoft.PolicyInsights/policyStates/{policyStatesResource}/queryResults",
    "lro": false,
    "query": [
      {
        "arg": "$top",
        "wire": "$top",
      },
      {
        "arg": "$orderby",
        "wire": "$orderby",
      },
      {
        "arg": "$select",
        "wire": "$select",
      },
      {
        "arg": "$from",
        "wire": "$from",
      },
      {
        "arg": "$to",
        "wire": "$to",
      },
      {
        "arg": "$filter",
        "wire": "$filter",
      },
      {
        "arg": "$apply",
        "wire": "$apply",
      },
      {
        "arg": "$expand",
        "wire": "$expand",
      },
      {
        "arg": "$skiptoken",
        "wire": "$skiptoken",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-10-01",
      "2019-10-01",
      "2018-07-01-preview",
      "2018-04-04",
    ],
    "pathArgs": {
      "resourceId": "resourceId",
      "policyStatesResource": "policyStatesResource",
    },
  },
  "summarizeForResource": {
    "verb": "POST",
    "path":
      "/{resourceId}/providers/Microsoft.PolicyInsights/policyStates/{policyStatesSummaryResource}/summarize",
    "lro": false,
    "query": [
      {
        "arg": "$top",
        "wire": "$top",
      },
      {
        "arg": "$from",
        "wire": "$from",
      },
      {
        "arg": "$to",
        "wire": "$to",
      },
      {
        "arg": "$filter",
        "wire": "$filter",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-10-01",
      "2019-10-01",
      "2018-07-01-preview",
      "2018-04-04",
    ],
    "pathArgs": {
      "resourceId": "resourceId",
      "policyStatesSummaryResource": "policyStatesSummaryResource",
    },
  },
  "policyTrackedResourcesListQueryResultsForResource": {
    "verb": "POST",
    "path":
      "/{resourceId}/providers/Microsoft.PolicyInsights/policyTrackedResources/{policyTrackedResourcesResource}/queryResults",
    "lro": false,
    "query": [
      {
        "arg": "$top",
        "wire": "$top",
      },
      {
        "arg": "$filter",
        "wire": "$filter",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-10-01",
      "2018-07-01-preview",
    ],
    "pathArgs": {
      "resourceId": "resourceId",
      "policyTrackedResourcesResource": "policyTrackedResourcesResource",
    },
  },
  "getMetadata": {
    "verb": "GET",
    "path":
      "/{scope}/providers/Microsoft.PolicyInsights/policyEvents/$metadata",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-04-04",
    ],
    "pathArgs": {
      "scope": "scope",
    },
  },
  "policyStatesGetMetadata": {
    "verb": "GET",
    "path":
      "/{scope}/providers/Microsoft.PolicyInsights/policyStates/$metadata",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-07-01-preview",
      "2018-04-04",
    ],
    "pathArgs": {
      "scope": "scope",
    },
  },
  "checkAtManagementGroupScope": {
    "verb": "POST",
    "path":
      "/providers/{managementGroupsNamespace}/managementGroups/{managementGroupId}/providers/Microsoft.PolicyInsights/checkPolicyRestrictions",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "resourceDetails",
        "wire": "resourceDetails",
      },
      {
        "arg": "pendingFields",
        "wire": "pendingFields",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-10-01",
      "2023-03-01",
      "2022-03-01",
    ],
    "pathArgs": {
      "managementGroupsNamespace": "managementGroupsNamespace",
      "managementGroupId": "managementGroupId",
    },
  },
  "listQueryResultsForManagementGroup": {
    "verb": "POST",
    "path":
      "/providers/{managementGroupsNamespace}/managementGroups/{managementGroupName}/providers/Microsoft.PolicyInsights/policyEvents/{policyEventsResource}/queryResults",
    "lro": false,
    "query": [
      {
        "arg": "$top",
        "wire": "$top",
      },
      {
        "arg": "$orderby",
        "wire": "$orderby",
      },
      {
        "arg": "$select",
        "wire": "$select",
      },
      {
        "arg": "$from",
        "wire": "$from",
      },
      {
        "arg": "$to",
        "wire": "$to",
      },
      {
        "arg": "$filter",
        "wire": "$filter",
      },
      {
        "arg": "$apply",
        "wire": "$apply",
      },
      {
        "arg": "$skiptoken",
        "wire": "$skiptoken",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-10-01",
      "2019-10-01",
      "2018-07-01-preview",
      "2018-04-04",
    ],
    "pathArgs": {
      "managementGroupsNamespace": "managementGroupsNamespace",
      "managementGroupName": "managementGroupName",
      "policyEventsResource": "policyEventsResource",
    },
  },
  "policyStatesListQueryResultsForManagementGroup": {
    "verb": "POST",
    "path":
      "/providers/{managementGroupsNamespace}/managementGroups/{managementGroupName}/providers/Microsoft.PolicyInsights/policyStates/{policyStatesResource}/queryResults",
    "lro": false,
    "query": [
      {
        "arg": "$top",
        "wire": "$top",
      },
      {
        "arg": "$orderby",
        "wire": "$orderby",
      },
      {
        "arg": "$select",
        "wire": "$select",
      },
      {
        "arg": "$from",
        "wire": "$from",
      },
      {
        "arg": "$to",
        "wire": "$to",
      },
      {
        "arg": "$filter",
        "wire": "$filter",
      },
      {
        "arg": "$apply",
        "wire": "$apply",
      },
      {
        "arg": "$skiptoken",
        "wire": "$skiptoken",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-10-01",
      "2019-10-01",
      "2018-07-01-preview",
      "2018-04-04",
    ],
    "pathArgs": {
      "managementGroupsNamespace": "managementGroupsNamespace",
      "managementGroupName": "managementGroupName",
      "policyStatesResource": "policyStatesResource",
    },
  },
  "summarizeForManagementGroup": {
    "verb": "POST",
    "path":
      "/providers/{managementGroupsNamespace}/managementGroups/{managementGroupName}/providers/Microsoft.PolicyInsights/policyStates/{policyStatesSummaryResource}/summarize",
    "lro": false,
    "query": [
      {
        "arg": "$top",
        "wire": "$top",
      },
      {
        "arg": "$from",
        "wire": "$from",
      },
      {
        "arg": "$to",
        "wire": "$to",
      },
      {
        "arg": "$filter",
        "wire": "$filter",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-10-01",
      "2019-10-01",
      "2018-07-01-preview",
      "2018-04-04",
    ],
    "pathArgs": {
      "managementGroupsNamespace": "managementGroupsNamespace",
      "managementGroupName": "managementGroupName",
      "policyStatesSummaryResource": "policyStatesSummaryResource",
    },
  },
  "policyTrackedResourcesListQueryResultsForManagementGroup": {
    "verb": "POST",
    "path":
      "/providers/{managementGroupsNamespace}/managementGroups/{managementGroupName}/providers/Microsoft.PolicyInsights/policyTrackedResources/{policyTrackedResourcesResource}/queryResults",
    "lro": false,
    "query": [
      {
        "arg": "$top",
        "wire": "$top",
      },
      {
        "arg": "$filter",
        "wire": "$filter",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-10-01",
      "2018-07-01-preview",
    ],
    "pathArgs": {
      "managementGroupsNamespace": "managementGroupsNamespace",
      "managementGroupName": "managementGroupName",
      "policyTrackedResourcesResource": "policyTrackedResourcesResource",
    },
  },
  "policyMetadataNonResourceList": {
    "verb": "GET",
    "path": "/providers/Microsoft.PolicyInsights/policyMetadata",
    "lro": false,
    "query": [
      {
        "arg": "$top",
        "wire": "$top",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-10-01",
      "2019-10-01",
    ],
  },
  "listQueryResultsForSubscriptionLevelPolicyAssignment": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/{authorizationNamespace}/policyAssignments/{policyAssignmentName}/providers/Microsoft.PolicyInsights/componentPolicyStates/{componentPolicyStatesResource}/queryResults",
    "lro": false,
    "query": [
      {
        "arg": "$top",
        "wire": "$top",
      },
      {
        "arg": "$orderby",
        "wire": "$orderby",
      },
      {
        "arg": "$select",
        "wire": "$select",
      },
      {
        "arg": "$from",
        "wire": "$from",
      },
      {
        "arg": "$to",
        "wire": "$to",
      },
      {
        "arg": "$filter",
        "wire": "$filter",
      },
      {
        "arg": "$apply",
        "wire": "$apply",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-10-01",
      "2022-04-01",
    ],
    "pathArgs": {
      "authorizationNamespace": "authorizationNamespace",
      "policyAssignmentName": "policyAssignmentName",
      "componentPolicyStatesResource": "componentPolicyStatesResource",
    },
  },
  "policyEventsListQueryResultsForSubscriptionLevelPolicyAssignment": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/{authorizationNamespace}/policyAssignments/{policyAssignmentName}/providers/Microsoft.PolicyInsights/policyEvents/{policyEventsResource}/queryResults",
    "lro": false,
    "query": [
      {
        "arg": "$top",
        "wire": "$top",
      },
      {
        "arg": "$orderby",
        "wire": "$orderby",
      },
      {
        "arg": "$select",
        "wire": "$select",
      },
      {
        "arg": "$from",
        "wire": "$from",
      },
      {
        "arg": "$to",
        "wire": "$to",
      },
      {
        "arg": "$filter",
        "wire": "$filter",
      },
      {
        "arg": "$apply",
        "wire": "$apply",
      },
      {
        "arg": "$skiptoken",
        "wire": "$skiptoken",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-10-01",
      "2019-10-01",
      "2018-07-01-preview",
      "2018-04-04",
    ],
    "pathArgs": {
      "authorizationNamespace": "authorizationNamespace",
      "policyAssignmentName": "policyAssignmentName",
      "policyEventsResource": "policyEventsResource",
    },
  },
  "policyStatesListQueryResultsForSubscriptionLevelPolicyAssignment": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/{authorizationNamespace}/policyAssignments/{policyAssignmentName}/providers/Microsoft.PolicyInsights/policyStates/{policyStatesResource}/queryResults",
    "lro": false,
    "query": [
      {
        "arg": "$top",
        "wire": "$top",
      },
      {
        "arg": "$orderby",
        "wire": "$orderby",
      },
      {
        "arg": "$select",
        "wire": "$select",
      },
      {
        "arg": "$from",
        "wire": "$from",
      },
      {
        "arg": "$to",
        "wire": "$to",
      },
      {
        "arg": "$filter",
        "wire": "$filter",
      },
      {
        "arg": "$apply",
        "wire": "$apply",
      },
      {
        "arg": "$skiptoken",
        "wire": "$skiptoken",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-10-01",
      "2019-10-01",
      "2018-07-01-preview",
      "2018-04-04",
    ],
    "pathArgs": {
      "authorizationNamespace": "authorizationNamespace",
      "policyAssignmentName": "policyAssignmentName",
      "policyStatesResource": "policyStatesResource",
    },
  },
  "summarizeForSubscriptionLevelPolicyAssignment": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/{authorizationNamespace}/policyAssignments/{policyAssignmentName}/providers/Microsoft.PolicyInsights/policyStates/{policyStatesSummaryResource}/summarize",
    "lro": false,
    "query": [
      {
        "arg": "$top",
        "wire": "$top",
      },
      {
        "arg": "$from",
        "wire": "$from",
      },
      {
        "arg": "$to",
        "wire": "$to",
      },
      {
        "arg": "$filter",
        "wire": "$filter",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-10-01",
      "2019-10-01",
      "2018-07-01-preview",
      "2018-04-04",
    ],
    "pathArgs": {
      "authorizationNamespace": "authorizationNamespace",
      "policyAssignmentName": "policyAssignmentName",
      "policyStatesSummaryResource": "policyStatesSummaryResource",
    },
  },
  "listQueryResultsForPolicyDefinition": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/{authorizationNamespace}/policyDefinitions/{policyDefinitionName}/providers/Microsoft.PolicyInsights/componentPolicyStates/{componentPolicyStatesResource}/queryResults",
    "lro": false,
    "query": [
      {
        "arg": "$top",
        "wire": "$top",
      },
      {
        "arg": "$orderby",
        "wire": "$orderby",
      },
      {
        "arg": "$select",
        "wire": "$select",
      },
      {
        "arg": "$from",
        "wire": "$from",
      },
      {
        "arg": "$to",
        "wire": "$to",
      },
      {
        "arg": "$filter",
        "wire": "$filter",
      },
      {
        "arg": "$apply",
        "wire": "$apply",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-10-01",
      "2022-04-01",
    ],
    "pathArgs": {
      "authorizationNamespace": "authorizationNamespace",
      "policyDefinitionName": "policyDefinitionName",
      "componentPolicyStatesResource": "componentPolicyStatesResource",
    },
  },
  "policyEventsListQueryResultsForPolicyDefinition": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/{authorizationNamespace}/policyDefinitions/{policyDefinitionName}/providers/Microsoft.PolicyInsights/policyEvents/{policyEventsResource}/queryResults",
    "lro": false,
    "query": [
      {
        "arg": "$top",
        "wire": "$top",
      },
      {
        "arg": "$orderby",
        "wire": "$orderby",
      },
      {
        "arg": "$select",
        "wire": "$select",
      },
      {
        "arg": "$from",
        "wire": "$from",
      },
      {
        "arg": "$to",
        "wire": "$to",
      },
      {
        "arg": "$filter",
        "wire": "$filter",
      },
      {
        "arg": "$apply",
        "wire": "$apply",
      },
      {
        "arg": "$skiptoken",
        "wire": "$skiptoken",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-10-01",
      "2019-10-01",
      "2018-07-01-preview",
      "2018-04-04",
    ],
    "pathArgs": {
      "authorizationNamespace": "authorizationNamespace",
      "policyDefinitionName": "policyDefinitionName",
      "policyEventsResource": "policyEventsResource",
    },
  },
  "policyStatesListQueryResultsForPolicyDefinition": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/{authorizationNamespace}/policyDefinitions/{policyDefinitionName}/providers/Microsoft.PolicyInsights/policyStates/{policyStatesResource}/queryResults",
    "lro": false,
    "query": [
      {
        "arg": "$top",
        "wire": "$top",
      },
      {
        "arg": "$orderby",
        "wire": "$orderby",
      },
      {
        "arg": "$select",
        "wire": "$select",
      },
      {
        "arg": "$from",
        "wire": "$from",
      },
      {
        "arg": "$to",
        "wire": "$to",
      },
      {
        "arg": "$filter",
        "wire": "$filter",
      },
      {
        "arg": "$apply",
        "wire": "$apply",
      },
      {
        "arg": "$skiptoken",
        "wire": "$skiptoken",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-10-01",
      "2019-10-01",
      "2018-07-01-preview",
      "2018-04-04",
    ],
    "pathArgs": {
      "authorizationNamespace": "authorizationNamespace",
      "policyDefinitionName": "policyDefinitionName",
      "policyStatesResource": "policyStatesResource",
    },
  },
  "summarizeForPolicyDefinition": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/{authorizationNamespace}/policyDefinitions/{policyDefinitionName}/providers/Microsoft.PolicyInsights/policyStates/{policyStatesSummaryResource}/summarize",
    "lro": false,
    "query": [
      {
        "arg": "$top",
        "wire": "$top",
      },
      {
        "arg": "$from",
        "wire": "$from",
      },
      {
        "arg": "$to",
        "wire": "$to",
      },
      {
        "arg": "$filter",
        "wire": "$filter",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-10-01",
      "2019-10-01",
      "2018-07-01-preview",
      "2018-04-04",
    ],
    "pathArgs": {
      "authorizationNamespace": "authorizationNamespace",
      "policyDefinitionName": "policyDefinitionName",
      "policyStatesSummaryResource": "policyStatesSummaryResource",
    },
  },
  "listQueryResultsForPolicySetDefinition": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/{authorizationNamespace}/policySetDefinitions/{policySetDefinitionName}/providers/Microsoft.PolicyInsights/policyEvents/{policyEventsResource}/queryResults",
    "lro": false,
    "query": [
      {
        "arg": "$top",
        "wire": "$top",
      },
      {
        "arg": "$orderby",
        "wire": "$orderby",
      },
      {
        "arg": "$select",
        "wire": "$select",
      },
      {
        "arg": "$from",
        "wire": "$from",
      },
      {
        "arg": "$to",
        "wire": "$to",
      },
      {
        "arg": "$filter",
        "wire": "$filter",
      },
      {
        "arg": "$apply",
        "wire": "$apply",
      },
      {
        "arg": "$skiptoken",
        "wire": "$skiptoken",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-10-01",
      "2019-10-01",
      "2018-07-01-preview",
      "2018-04-04",
    ],
    "pathArgs": {
      "authorizationNamespace": "authorizationNamespace",
      "policySetDefinitionName": "policySetDefinitionName",
      "policyEventsResource": "policyEventsResource",
    },
  },
  "policyStatesListQueryResultsForPolicySetDefinition": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/{authorizationNamespace}/policySetDefinitions/{policySetDefinitionName}/providers/Microsoft.PolicyInsights/policyStates/{policyStatesResource}/queryResults",
    "lro": false,
    "query": [
      {
        "arg": "$top",
        "wire": "$top",
      },
      {
        "arg": "$orderby",
        "wire": "$orderby",
      },
      {
        "arg": "$select",
        "wire": "$select",
      },
      {
        "arg": "$from",
        "wire": "$from",
      },
      {
        "arg": "$to",
        "wire": "$to",
      },
      {
        "arg": "$filter",
        "wire": "$filter",
      },
      {
        "arg": "$apply",
        "wire": "$apply",
      },
      {
        "arg": "$skiptoken",
        "wire": "$skiptoken",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-10-01",
      "2019-10-01",
      "2018-07-01-preview",
      "2018-04-04",
    ],
    "pathArgs": {
      "authorizationNamespace": "authorizationNamespace",
      "policySetDefinitionName": "policySetDefinitionName",
      "policyStatesResource": "policyStatesResource",
    },
  },
  "summarizeForPolicySetDefinition": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/{authorizationNamespace}/policySetDefinitions/{policySetDefinitionName}/providers/Microsoft.PolicyInsights/policyStates/{policyStatesSummaryResource}/summarize",
    "lro": false,
    "query": [
      {
        "arg": "$top",
        "wire": "$top",
      },
      {
        "arg": "$from",
        "wire": "$from",
      },
      {
        "arg": "$to",
        "wire": "$to",
      },
      {
        "arg": "$filter",
        "wire": "$filter",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-10-01",
      "2019-10-01",
      "2018-07-01-preview",
      "2018-04-04",
    ],
    "pathArgs": {
      "authorizationNamespace": "authorizationNamespace",
      "policySetDefinitionName": "policySetDefinitionName",
      "policyStatesSummaryResource": "policyStatesSummaryResource",
    },
  },
  "checkAtSubscriptionScope": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.PolicyInsights/checkPolicyRestrictions",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "resourceDetails",
        "wire": "resourceDetails",
      },
      {
        "arg": "pendingFields",
        "wire": "pendingFields",
      },
      {
        "arg": "includeAuditEffect",
        "wire": "includeAuditEffect",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-10-01",
      "2023-03-01",
      "2022-03-01",
      "2020-07-01-preview",
      "2020-07-01",
    ],
  },
  "listQueryResultsForSubscription": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.PolicyInsights/componentPolicyStates/{componentPolicyStatesResource}/queryResults",
    "lro": false,
    "query": [
      {
        "arg": "$top",
        "wire": "$top",
      },
      {
        "arg": "$orderby",
        "wire": "$orderby",
      },
      {
        "arg": "$select",
        "wire": "$select",
      },
      {
        "arg": "$from",
        "wire": "$from",
      },
      {
        "arg": "$to",
        "wire": "$to",
      },
      {
        "arg": "$filter",
        "wire": "$filter",
      },
      {
        "arg": "$apply",
        "wire": "$apply",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-10-01",
      "2022-04-01",
    ],
    "pathArgs": {
      "componentPolicyStatesResource": "componentPolicyStatesResource",
    },
  },
  "policyEventsListQueryResultsForSubscription": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.PolicyInsights/policyEvents/{policyEventsResource}/queryResults",
    "lro": false,
    "query": [
      {
        "arg": "$top",
        "wire": "$top",
      },
      {
        "arg": "$orderby",
        "wire": "$orderby",
      },
      {
        "arg": "$select",
        "wire": "$select",
      },
      {
        "arg": "$from",
        "wire": "$from",
      },
      {
        "arg": "$to",
        "wire": "$to",
      },
      {
        "arg": "$filter",
        "wire": "$filter",
      },
      {
        "arg": "$apply",
        "wire": "$apply",
      },
      {
        "arg": "$skiptoken",
        "wire": "$skiptoken",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-10-01",
      "2019-10-01",
      "2018-07-01-preview",
      "2018-04-04",
    ],
    "pathArgs": {
      "policyEventsResource": "policyEventsResource",
    },
  },
  "policyStatesListQueryResultsForSubscription": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.PolicyInsights/policyStates/{policyStatesResource}/queryResults",
    "lro": false,
    "query": [
      {
        "arg": "$top",
        "wire": "$top",
      },
      {
        "arg": "$orderby",
        "wire": "$orderby",
      },
      {
        "arg": "$select",
        "wire": "$select",
      },
      {
        "arg": "$from",
        "wire": "$from",
      },
      {
        "arg": "$to",
        "wire": "$to",
      },
      {
        "arg": "$filter",
        "wire": "$filter",
      },
      {
        "arg": "$apply",
        "wire": "$apply",
      },
      {
        "arg": "$skiptoken",
        "wire": "$skiptoken",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-10-01",
      "2019-10-01",
      "2018-07-01-preview",
      "2018-04-04",
    ],
    "pathArgs": {
      "policyStatesResource": "policyStatesResource",
    },
  },
  "summarizeForSubscription": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.PolicyInsights/policyStates/{policyStatesSummaryResource}/summarize",
    "lro": false,
    "query": [
      {
        "arg": "$top",
        "wire": "$top",
      },
      {
        "arg": "$from",
        "wire": "$from",
      },
      {
        "arg": "$to",
        "wire": "$to",
      },
      {
        "arg": "$filter",
        "wire": "$filter",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-10-01",
      "2019-10-01",
      "2018-07-01-preview",
      "2018-04-04",
    ],
    "pathArgs": {
      "policyStatesSummaryResource": "policyStatesSummaryResource",
    },
  },
  "triggerSubscriptionEvaluation": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.PolicyInsights/policyStates/latest/triggerEvaluation",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2024-10-01",
      "2019-10-01",
    ],
  },
  "policyTrackedResourcesListQueryResultsForSubscription": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.PolicyInsights/policyTrackedResources/{policyTrackedResourcesResource}/queryResults",
    "lro": false,
    "query": [
      {
        "arg": "$top",
        "wire": "$top",
      },
      {
        "arg": "$filter",
        "wire": "$filter",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-10-01",
      "2018-07-01-preview",
    ],
    "pathArgs": {
      "policyTrackedResourcesResource": "policyTrackedResourcesResource",
    },
  },
  "listQueryResultsForResourceGroupLevelPolicyAssignment": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{authorizationNamespace}/policyAssignments/{policyAssignmentName}/providers/Microsoft.PolicyInsights/componentPolicyStates/{componentPolicyStatesResource}/queryResults",
    "lro": false,
    "query": [
      {
        "arg": "$top",
        "wire": "$top",
      },
      {
        "arg": "$orderby",
        "wire": "$orderby",
      },
      {
        "arg": "$select",
        "wire": "$select",
      },
      {
        "arg": "$from",
        "wire": "$from",
      },
      {
        "arg": "$to",
        "wire": "$to",
      },
      {
        "arg": "$filter",
        "wire": "$filter",
      },
      {
        "arg": "$apply",
        "wire": "$apply",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-10-01",
      "2022-04-01",
    ],
    "pathArgs": {
      "resourceGroupName": "resourceGroupName",
      "authorizationNamespace": "authorizationNamespace",
      "policyAssignmentName": "policyAssignmentName",
      "componentPolicyStatesResource": "componentPolicyStatesResource",
    },
  },
  "policyEventsListQueryResultsForResourceGroupLevelPolicyAssignment": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourcegroups/{resourceGroupName}/providers/{authorizationNamespace}/policyAssignments/{policyAssignmentName}/providers/Microsoft.PolicyInsights/policyEvents/{policyEventsResource}/queryResults",
    "lro": false,
    "query": [
      {
        "arg": "$top",
        "wire": "$top",
      },
      {
        "arg": "$orderby",
        "wire": "$orderby",
      },
      {
        "arg": "$select",
        "wire": "$select",
      },
      {
        "arg": "$from",
        "wire": "$from",
      },
      {
        "arg": "$to",
        "wire": "$to",
      },
      {
        "arg": "$filter",
        "wire": "$filter",
      },
      {
        "arg": "$apply",
        "wire": "$apply",
      },
      {
        "arg": "$skiptoken",
        "wire": "$skiptoken",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-10-01",
      "2019-10-01",
      "2018-07-01-preview",
      "2018-04-04",
    ],
    "pathArgs": {
      "resourceGroupName": "resourceGroupName",
      "authorizationNamespace": "authorizationNamespace",
      "policyAssignmentName": "policyAssignmentName",
      "policyEventsResource": "policyEventsResource",
    },
  },
  "policyStatesListQueryResultsForResourceGroupLevelPolicyAssignment": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourcegroups/{resourceGroupName}/providers/{authorizationNamespace}/policyAssignments/{policyAssignmentName}/providers/Microsoft.PolicyInsights/policyStates/{policyStatesResource}/queryResults",
    "lro": false,
    "query": [
      {
        "arg": "$top",
        "wire": "$top",
      },
      {
        "arg": "$orderby",
        "wire": "$orderby",
      },
      {
        "arg": "$select",
        "wire": "$select",
      },
      {
        "arg": "$from",
        "wire": "$from",
      },
      {
        "arg": "$to",
        "wire": "$to",
      },
      {
        "arg": "$filter",
        "wire": "$filter",
      },
      {
        "arg": "$apply",
        "wire": "$apply",
      },
      {
        "arg": "$skiptoken",
        "wire": "$skiptoken",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-10-01",
      "2019-10-01",
      "2018-07-01-preview",
      "2018-04-04",
    ],
    "pathArgs": {
      "resourceGroupName": "resourceGroupName",
      "authorizationNamespace": "authorizationNamespace",
      "policyAssignmentName": "policyAssignmentName",
      "policyStatesResource": "policyStatesResource",
    },
  },
  "summarizeForResourceGroupLevelPolicyAssignment": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourcegroups/{resourceGroupName}/providers/{authorizationNamespace}/policyAssignments/{policyAssignmentName}/providers/Microsoft.PolicyInsights/policyStates/{policyStatesSummaryResource}/summarize",
    "lro": false,
    "query": [
      {
        "arg": "$top",
        "wire": "$top",
      },
      {
        "arg": "$from",
        "wire": "$from",
      },
      {
        "arg": "$to",
        "wire": "$to",
      },
      {
        "arg": "$filter",
        "wire": "$filter",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-10-01",
      "2019-10-01",
      "2018-07-01-preview",
      "2018-04-04",
    ],
    "pathArgs": {
      "resourceGroupName": "resourceGroupName",
      "authorizationNamespace": "authorizationNamespace",
      "policyAssignmentName": "policyAssignmentName",
      "policyStatesSummaryResource": "policyStatesSummaryResource",
    },
  },
  "checkAtResourceGroupScope": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.PolicyInsights/checkPolicyRestrictions",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "resourceDetails",
        "wire": "resourceDetails",
      },
      {
        "arg": "pendingFields",
        "wire": "pendingFields",
      },
      {
        "arg": "includeAuditEffect",
        "wire": "includeAuditEffect",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-10-01",
      "2023-03-01",
      "2022-03-01",
      "2020-07-01-preview",
      "2020-07-01",
    ],
    "pathArgs": {
      "resourceGroupName": "resourceGroupName",
    },
  },
  "listQueryResultsForResourceGroup": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.PolicyInsights/componentPolicyStates/{componentPolicyStatesResource}/queryResults",
    "lro": false,
    "query": [
      {
        "arg": "$top",
        "wire": "$top",
      },
      {
        "arg": "$orderby",
        "wire": "$orderby",
      },
      {
        "arg": "$select",
        "wire": "$select",
      },
      {
        "arg": "$from",
        "wire": "$from",
      },
      {
        "arg": "$to",
        "wire": "$to",
      },
      {
        "arg": "$filter",
        "wire": "$filter",
      },
      {
        "arg": "$apply",
        "wire": "$apply",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-10-01",
      "2022-04-01",
    ],
    "pathArgs": {
      "resourceGroupName": "resourceGroupName",
      "componentPolicyStatesResource": "componentPolicyStatesResource",
    },
  },
  "policyEventsListQueryResultsForResourceGroup": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.PolicyInsights/policyEvents/{policyEventsResource}/queryResults",
    "lro": false,
    "query": [
      {
        "arg": "$top",
        "wire": "$top",
      },
      {
        "arg": "$orderby",
        "wire": "$orderby",
      },
      {
        "arg": "$select",
        "wire": "$select",
      },
      {
        "arg": "$from",
        "wire": "$from",
      },
      {
        "arg": "$to",
        "wire": "$to",
      },
      {
        "arg": "$filter",
        "wire": "$filter",
      },
      {
        "arg": "$apply",
        "wire": "$apply",
      },
      {
        "arg": "$skiptoken",
        "wire": "$skiptoken",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-10-01",
      "2019-10-01",
      "2018-07-01-preview",
      "2018-04-04",
    ],
    "pathArgs": {
      "resourceGroupName": "resourceGroupName",
      "policyEventsResource": "policyEventsResource",
    },
  },
  "policyStatesListQueryResultsForResourceGroup": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.PolicyInsights/policyStates/{policyStatesResource}/queryResults",
    "lro": false,
    "query": [
      {
        "arg": "$top",
        "wire": "$top",
      },
      {
        "arg": "$orderby",
        "wire": "$orderby",
      },
      {
        "arg": "$select",
        "wire": "$select",
      },
      {
        "arg": "$from",
        "wire": "$from",
      },
      {
        "arg": "$to",
        "wire": "$to",
      },
      {
        "arg": "$filter",
        "wire": "$filter",
      },
      {
        "arg": "$apply",
        "wire": "$apply",
      },
      {
        "arg": "$skiptoken",
        "wire": "$skiptoken",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-10-01",
      "2019-10-01",
      "2018-07-01-preview",
      "2018-04-04",
    ],
    "pathArgs": {
      "resourceGroupName": "resourceGroupName",
      "policyStatesResource": "policyStatesResource",
    },
  },
  "summarizeForResourceGroup": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.PolicyInsights/policyStates/{policyStatesSummaryResource}/summarize",
    "lro": false,
    "query": [
      {
        "arg": "$top",
        "wire": "$top",
      },
      {
        "arg": "$from",
        "wire": "$from",
      },
      {
        "arg": "$to",
        "wire": "$to",
      },
      {
        "arg": "$filter",
        "wire": "$filter",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-10-01",
      "2019-10-01",
      "2018-07-01-preview",
      "2018-04-04",
    ],
    "pathArgs": {
      "resourceGroupName": "resourceGroupName",
      "policyStatesSummaryResource": "policyStatesSummaryResource",
    },
  },
  "triggerResourceGroupEvaluation": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.PolicyInsights/policyStates/latest/triggerEvaluation",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2024-10-01",
      "2019-10-01",
    ],
    "pathArgs": {
      "resourceGroupName": "resourceGroupName",
    },
  },
  "policyTrackedResourcesListQueryResultsForResourceGroup": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.PolicyInsights/policyTrackedResources/{policyTrackedResourcesResource}/queryResults",
    "lro": false,
    "query": [
      {
        "arg": "$top",
        "wire": "$top",
      },
      {
        "arg": "$filter",
        "wire": "$filter",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-10-01",
      "2018-07-01-preview",
    ],
    "pathArgs": {
      "resourceGroupName": "resourceGroupName",
      "policyTrackedResourcesResource": "policyTrackedResourcesResource",
    },
  },
};

/** One descriptor per method: the provider and the type its path names. */
const RES: Record<string, ResourceDescriptor> = {
  "listQueryResultsForResource": {
    "provider": "Microsoft.PolicyInsights",
    "resourceType": "componentPolicyStates/queryResults",
    "instancePath": "/providers/Microsoft.PolicyInsights/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2024-10-01",
      "2022-04-01",
    ],
    "fieldVersions": [],
  },
  "policyEventsListQueryResultsForResource": {
    "provider": "Microsoft.PolicyInsights",
    "resourceType": "policyEvents/queryResults",
    "instancePath": "/providers/Microsoft.PolicyInsights/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2024-10-01",
      "2019-10-01",
      "2018-07-01-preview",
      "2018-04-04",
    ],
    "fieldVersions": [],
  },
  "policyStatesListQueryResultsForResource": {
    "provider": "Microsoft.PolicyInsights",
    "resourceType": "policyStates/queryResults",
    "instancePath": "/providers/Microsoft.PolicyInsights/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2024-10-01",
      "2019-10-01",
      "2018-07-01-preview",
      "2018-04-04",
    ],
    "fieldVersions": [],
  },
  "summarizeForResource": {
    "provider": "Microsoft.PolicyInsights",
    "resourceType": "policyStates/summarize",
    "instancePath": "/providers/Microsoft.PolicyInsights/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2024-10-01",
      "2019-10-01",
      "2018-07-01-preview",
      "2018-04-04",
    ],
    "fieldVersions": [],
  },
  "policyTrackedResourcesListQueryResultsForResource": {
    "provider": "Microsoft.PolicyInsights",
    "resourceType": "policyTrackedResources/queryResults",
    "instancePath": "/providers/Microsoft.PolicyInsights/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2024-10-01",
      "2018-07-01-preview",
    ],
    "fieldVersions": [],
  },
  "getMetadata": {
    "provider": "Microsoft.PolicyInsights",
    "resourceType": "policyEvents/$metadata",
    "instancePath": "/providers/Microsoft.PolicyInsights/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2018-04-04",
    ],
    "fieldVersions": [],
  },
  "policyStatesGetMetadata": {
    "provider": "Microsoft.PolicyInsights",
    "resourceType": "policyStates/$metadata",
    "instancePath": "/providers/Microsoft.PolicyInsights/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2018-07-01-preview",
      "2018-04-04",
    ],
    "fieldVersions": [],
  },
  "checkAtManagementGroupScope": {
    "provider": "Microsoft.PolicyInsights",
    "resourceType": "checkPolicyRestrictions",
    "instancePath": "/providers/Microsoft.PolicyInsights/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2024-10-01",
      "2023-03-01",
      "2022-03-01",
    ],
    "fieldVersions": [],
  },
  "listQueryResultsForManagementGroup": {
    "provider": "Microsoft.PolicyInsights",
    "resourceType": "policyEvents/queryResults",
    "instancePath": "/providers/Microsoft.PolicyInsights/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2024-10-01",
      "2019-10-01",
      "2018-07-01-preview",
      "2018-04-04",
    ],
    "fieldVersions": [],
  },
  "policyStatesListQueryResultsForManagementGroup": {
    "provider": "Microsoft.PolicyInsights",
    "resourceType": "policyStates/queryResults",
    "instancePath": "/providers/Microsoft.PolicyInsights/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2024-10-01",
      "2019-10-01",
      "2018-07-01-preview",
      "2018-04-04",
    ],
    "fieldVersions": [],
  },
  "summarizeForManagementGroup": {
    "provider": "Microsoft.PolicyInsights",
    "resourceType": "policyStates/summarize",
    "instancePath": "/providers/Microsoft.PolicyInsights/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2024-10-01",
      "2019-10-01",
      "2018-07-01-preview",
      "2018-04-04",
    ],
    "fieldVersions": [],
  },
  "policyTrackedResourcesListQueryResultsForManagementGroup": {
    "provider": "Microsoft.PolicyInsights",
    "resourceType": "policyTrackedResources/queryResults",
    "instancePath": "/providers/Microsoft.PolicyInsights/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2024-10-01",
      "2018-07-01-preview",
    ],
    "fieldVersions": [],
  },
  "policyMetadataNonResourceList": {
    "provider": "Microsoft.PolicyInsights",
    "resourceType": "policyMetadata",
    "instancePath": "/providers/Microsoft.PolicyInsights/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2024-10-01",
      "2019-10-01",
    ],
    "fieldVersions": [],
  },
  "listQueryResultsForSubscriptionLevelPolicyAssignment": {
    "provider": "Microsoft.PolicyInsights",
    "resourceType": "componentPolicyStates/queryResults",
    "instancePath": "/providers/Microsoft.PolicyInsights/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2024-10-01",
      "2022-04-01",
    ],
    "fieldVersions": [],
  },
  "policyEventsListQueryResultsForSubscriptionLevelPolicyAssignment": {
    "provider": "Microsoft.PolicyInsights",
    "resourceType": "policyEvents/queryResults",
    "instancePath": "/providers/Microsoft.PolicyInsights/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2024-10-01",
      "2019-10-01",
      "2018-07-01-preview",
      "2018-04-04",
    ],
    "fieldVersions": [],
  },
  "policyStatesListQueryResultsForSubscriptionLevelPolicyAssignment": {
    "provider": "Microsoft.PolicyInsights",
    "resourceType": "policyStates/queryResults",
    "instancePath": "/providers/Microsoft.PolicyInsights/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2024-10-01",
      "2019-10-01",
      "2018-07-01-preview",
      "2018-04-04",
    ],
    "fieldVersions": [],
  },
  "summarizeForSubscriptionLevelPolicyAssignment": {
    "provider": "Microsoft.PolicyInsights",
    "resourceType": "policyStates/summarize",
    "instancePath": "/providers/Microsoft.PolicyInsights/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2024-10-01",
      "2019-10-01",
      "2018-07-01-preview",
      "2018-04-04",
    ],
    "fieldVersions": [],
  },
  "listQueryResultsForPolicyDefinition": {
    "provider": "Microsoft.PolicyInsights",
    "resourceType": "componentPolicyStates/queryResults",
    "instancePath": "/providers/Microsoft.PolicyInsights/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2024-10-01",
      "2022-04-01",
    ],
    "fieldVersions": [],
  },
  "policyEventsListQueryResultsForPolicyDefinition": {
    "provider": "Microsoft.PolicyInsights",
    "resourceType": "policyEvents/queryResults",
    "instancePath": "/providers/Microsoft.PolicyInsights/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2024-10-01",
      "2019-10-01",
      "2018-07-01-preview",
      "2018-04-04",
    ],
    "fieldVersions": [],
  },
  "policyStatesListQueryResultsForPolicyDefinition": {
    "provider": "Microsoft.PolicyInsights",
    "resourceType": "policyStates/queryResults",
    "instancePath": "/providers/Microsoft.PolicyInsights/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2024-10-01",
      "2019-10-01",
      "2018-07-01-preview",
      "2018-04-04",
    ],
    "fieldVersions": [],
  },
  "summarizeForPolicyDefinition": {
    "provider": "Microsoft.PolicyInsights",
    "resourceType": "policyStates/summarize",
    "instancePath": "/providers/Microsoft.PolicyInsights/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2024-10-01",
      "2019-10-01",
      "2018-07-01-preview",
      "2018-04-04",
    ],
    "fieldVersions": [],
  },
  "listQueryResultsForPolicySetDefinition": {
    "provider": "Microsoft.PolicyInsights",
    "resourceType": "policyEvents/queryResults",
    "instancePath": "/providers/Microsoft.PolicyInsights/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2024-10-01",
      "2019-10-01",
      "2018-07-01-preview",
      "2018-04-04",
    ],
    "fieldVersions": [],
  },
  "policyStatesListQueryResultsForPolicySetDefinition": {
    "provider": "Microsoft.PolicyInsights",
    "resourceType": "policyStates/queryResults",
    "instancePath": "/providers/Microsoft.PolicyInsights/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2024-10-01",
      "2019-10-01",
      "2018-07-01-preview",
      "2018-04-04",
    ],
    "fieldVersions": [],
  },
  "summarizeForPolicySetDefinition": {
    "provider": "Microsoft.PolicyInsights",
    "resourceType": "policyStates/summarize",
    "instancePath": "/providers/Microsoft.PolicyInsights/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2024-10-01",
      "2019-10-01",
      "2018-07-01-preview",
      "2018-04-04",
    ],
    "fieldVersions": [],
  },
  "checkAtSubscriptionScope": {
    "provider": "Microsoft.PolicyInsights",
    "resourceType": "checkPolicyRestrictions",
    "instancePath": "/providers/Microsoft.PolicyInsights/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2024-10-01",
      "2023-03-01",
      "2022-03-01",
      "2020-07-01-preview",
      "2020-07-01",
    ],
    "fieldVersions": [],
  },
  "listQueryResultsForSubscription": {
    "provider": "Microsoft.PolicyInsights",
    "resourceType": "componentPolicyStates/queryResults",
    "instancePath": "/providers/Microsoft.PolicyInsights/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2024-10-01",
      "2022-04-01",
    ],
    "fieldVersions": [],
  },
  "policyEventsListQueryResultsForSubscription": {
    "provider": "Microsoft.PolicyInsights",
    "resourceType": "policyEvents/queryResults",
    "instancePath": "/providers/Microsoft.PolicyInsights/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2024-10-01",
      "2019-10-01",
      "2018-07-01-preview",
      "2018-04-04",
    ],
    "fieldVersions": [],
  },
  "policyStatesListQueryResultsForSubscription": {
    "provider": "Microsoft.PolicyInsights",
    "resourceType": "policyStates/queryResults",
    "instancePath": "/providers/Microsoft.PolicyInsights/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2024-10-01",
      "2019-10-01",
      "2018-07-01-preview",
      "2018-04-04",
    ],
    "fieldVersions": [],
  },
  "summarizeForSubscription": {
    "provider": "Microsoft.PolicyInsights",
    "resourceType": "policyStates/summarize",
    "instancePath": "/providers/Microsoft.PolicyInsights/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2024-10-01",
      "2019-10-01",
      "2018-07-01-preview",
      "2018-04-04",
    ],
    "fieldVersions": [],
  },
  "triggerSubscriptionEvaluation": {
    "provider": "Microsoft.PolicyInsights",
    "resourceType": "policyStates/latest/triggerEvaluation",
    "instancePath": "/providers/Microsoft.PolicyInsights/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2024-10-01",
      "2019-10-01",
    ],
    "fieldVersions": [],
  },
  "policyTrackedResourcesListQueryResultsForSubscription": {
    "provider": "Microsoft.PolicyInsights",
    "resourceType": "policyTrackedResources/queryResults",
    "instancePath": "/providers/Microsoft.PolicyInsights/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2024-10-01",
      "2018-07-01-preview",
    ],
    "fieldVersions": [],
  },
  "listQueryResultsForResourceGroupLevelPolicyAssignment": {
    "provider": "Microsoft.PolicyInsights",
    "resourceType": "componentPolicyStates/queryResults",
    "instancePath": "/providers/Microsoft.PolicyInsights/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2024-10-01",
      "2022-04-01",
    ],
    "fieldVersions": [],
  },
  "policyEventsListQueryResultsForResourceGroupLevelPolicyAssignment": {
    "provider": "Microsoft.PolicyInsights",
    "resourceType": "policyEvents/queryResults",
    "instancePath": "/providers/Microsoft.PolicyInsights/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2024-10-01",
      "2019-10-01",
      "2018-07-01-preview",
      "2018-04-04",
    ],
    "fieldVersions": [],
  },
  "policyStatesListQueryResultsForResourceGroupLevelPolicyAssignment": {
    "provider": "Microsoft.PolicyInsights",
    "resourceType": "policyStates/queryResults",
    "instancePath": "/providers/Microsoft.PolicyInsights/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2024-10-01",
      "2019-10-01",
      "2018-07-01-preview",
      "2018-04-04",
    ],
    "fieldVersions": [],
  },
  "summarizeForResourceGroupLevelPolicyAssignment": {
    "provider": "Microsoft.PolicyInsights",
    "resourceType": "policyStates/summarize",
    "instancePath": "/providers/Microsoft.PolicyInsights/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2024-10-01",
      "2019-10-01",
      "2018-07-01-preview",
      "2018-04-04",
    ],
    "fieldVersions": [],
  },
  "checkAtResourceGroupScope": {
    "provider": "Microsoft.PolicyInsights",
    "resourceType": "checkPolicyRestrictions",
    "instancePath": "/providers/Microsoft.PolicyInsights/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2024-10-01",
      "2023-03-01",
      "2022-03-01",
      "2020-07-01-preview",
      "2020-07-01",
    ],
    "fieldVersions": [],
  },
  "listQueryResultsForResourceGroup": {
    "provider": "Microsoft.PolicyInsights",
    "resourceType": "componentPolicyStates/queryResults",
    "instancePath": "/providers/Microsoft.PolicyInsights/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2024-10-01",
      "2022-04-01",
    ],
    "fieldVersions": [],
  },
  "policyEventsListQueryResultsForResourceGroup": {
    "provider": "Microsoft.PolicyInsights",
    "resourceType": "policyEvents/queryResults",
    "instancePath": "/providers/Microsoft.PolicyInsights/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2024-10-01",
      "2019-10-01",
      "2018-07-01-preview",
      "2018-04-04",
    ],
    "fieldVersions": [],
  },
  "policyStatesListQueryResultsForResourceGroup": {
    "provider": "Microsoft.PolicyInsights",
    "resourceType": "policyStates/queryResults",
    "instancePath": "/providers/Microsoft.PolicyInsights/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2024-10-01",
      "2019-10-01",
      "2018-07-01-preview",
      "2018-04-04",
    ],
    "fieldVersions": [],
  },
  "summarizeForResourceGroup": {
    "provider": "Microsoft.PolicyInsights",
    "resourceType": "policyStates/summarize",
    "instancePath": "/providers/Microsoft.PolicyInsights/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2024-10-01",
      "2019-10-01",
      "2018-07-01-preview",
      "2018-04-04",
    ],
    "fieldVersions": [],
  },
  "triggerResourceGroupEvaluation": {
    "provider": "Microsoft.PolicyInsights",
    "resourceType": "policyStates/latest/triggerEvaluation",
    "instancePath": "/providers/Microsoft.PolicyInsights/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2024-10-01",
      "2019-10-01",
    ],
    "fieldVersions": [],
  },
  "policyTrackedResourcesListQueryResultsForResourceGroup": {
    "provider": "Microsoft.PolicyInsights",
    "resourceType": "policyTrackedResources/queryResults",
    "instancePath": "/providers/Microsoft.PolicyInsights/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2024-10-01",
      "2018-07-01-preview",
    ],
    "fieldVersions": [],
  },
};

const CheckRestrictionsResourceDetailsInput = z.object({
  "resourceContent": z.unknown().describe(
    "The resource content. This should include whatever properties are already known and can be a partial set of all resource properties.",
  ),
  "apiVersion": z.string().describe("The api-version of the resource content.")
    .nullish(),
  "scope": z.string().describe(
    "The scope where the resource is being created. For example, if the resource is a child resource this would be the parent resource's resource ID.",
  ).nullish(),
});

const PendingFieldInput = z.object({
  "field": z.string().describe(
    "The name of the field. This can be a top-level property like 'name' or 'type' or an Azure Policy field alias.",
  ),
  "values": z.array(z.string()).describe(
    "The list of potential values for the field that should be evaluated against Azure Policy.",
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
});

/** Swamp extension model for Microsoft.PolicyInsights operations. Registered at `@swamp/azure/policyinsights/provider`. */
export const model = {
  type: "@swamp/azure/policyinsights/provider",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.21.2",
      description:
        "API versions added: 2024-10-01, 2022-04-01. Methods added: listQueryResultsForResource, policyEventsListQueryResultsForResource, policyStatesListQueryResultsForResource, summarizeForResource, policyTrackedResourcesListQueryResultsForResource, checkAtManagementGroupScope, listQueryResultsForManagementGroup, policyStatesListQueryResultsForManagementGroup, summarizeForManagementGroup, policyTrackedResourcesListQueryResultsForManagementGroup, listQueryResultsForSubscriptionLevelPolicyAssignment, policyEventsListQueryResultsForSubscriptionLevelPolicyAssignment, policyStatesListQueryResultsForSubscriptionLevelPolicyAssignment, summarizeForSubscriptionLevelPolicyAssignment, listQueryResultsForPolicyDefinition, policyEventsListQueryResultsForPolicyDefinition, policyStatesListQueryResultsForPolicyDefinition, summarizeForPolicyDefinition, listQueryResultsForPolicySetDefinition, policyStatesListQueryResultsForPolicySetDefinition, summarizeForPolicySetDefinition, listQueryResultsForSubscription, policyEventsListQueryResultsForSubscription, policyStatesListQueryResultsForSubscription, summarizeForSubscription, policyTrackedResourcesListQueryResultsForSubscription, listQueryResultsForResourceGroupLevelPolicyAssignment, policyEventsListQueryResultsForResourceGroupLevelPolicyAssignment, policyStatesListQueryResultsForResourceGroupLevelPolicyAssignment, summarizeForResourceGroupLevelPolicyAssignment, listQueryResultsForResourceGroup, policyEventsListQueryResultsForResourceGroup, policyStatesListQueryResultsForResourceGroup, summarizeForResourceGroup, policyTrackedResourcesListQueryResultsForResourceGroup",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.21.3",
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
    "listQueryResultsForResource": {
      description: "Queries component policy states for the resource.",
      arguments: z.object({
        "resourceId": z.string().describe("Path parameter resourceId."),
        "componentPolicyStatesResource": z.string().describe(
          "Path parameter componentPolicyStatesResource.",
        ),
        "$top": z.number().int().describe(
          "Maximum number of records to return.",
        ).optional(),
        "$orderby": z.string().describe(
          'Ordering expression using OData notation. One or more comma-separated column names with an optional "desc" (the default) or "asc", e.g. "$orderby=PolicyAssignmentId, ResourceId asc".',
        ).optional(),
        "$select": z.string().describe(
          'Select expression using OData notation. Limits the columns on each record to just those requested, e.g. "$select=PolicyAssignmentId, ResourceId".',
        ).optional(),
        "$from": z.string().describe(
          "ISO 8601 formatted timestamp specifying the start time of the interval to query. When not specified, the service uses ($to - 1-day).",
        ).optional(),
        "$to": z.string().describe(
          "ISO 8601 formatted timestamp specifying the end time of the interval to query. When not specified, the service uses request time.",
        ).optional(),
        "$filter": z.string().describe("OData filter expression.").optional(),
        "$apply": z.string().describe(
          "OData apply expression for aggregations.",
        ).optional(),
        "$expand": z.string().describe("The $expand query parameter.")
          .optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["listQueryResultsForResource"],
          OPS["listQueryResultsForResource"],
          "listQueryResultsForResource",
          args,
          false,
        ),
    },
    "policyEventsListQueryResultsForResource": {
      description: "Queries policy events for the resource.",
      arguments: z.object({
        "resourceId": z.string().describe("Path parameter resourceId."),
        "policyEventsResource": z.string().describe(
          "Path parameter policyEventsResource.",
        ),
        "$top": z.number().int().describe(
          "Maximum number of records to return.",
        ).optional(),
        "$orderby": z.string().describe(
          'Ordering expression using OData notation. One or more comma-separated column names with an optional "desc" (the default) or "asc", e.g. "$orderby=PolicyAssignmentId, ResourceId asc".',
        ).optional(),
        "$select": z.string().describe(
          'Select expression using OData notation. Limits the columns on each record to just those requested, e.g. "$select=PolicyAssignmentId, ResourceId".',
        ).optional(),
        "$from": z.string().describe(
          "ISO 8601 formatted timestamp specifying the start time of the interval to query. When not specified, the service uses ($to - 1-day).",
        ).optional(),
        "$to": z.string().describe(
          "ISO 8601 formatted timestamp specifying the end time of the interval to query. When not specified, the service uses request time.",
        ).optional(),
        "$filter": z.string().describe("OData filter expression.").optional(),
        "$apply": z.string().describe(
          "OData apply expression for aggregations.",
        ).optional(),
        "$expand": z.string().describe(
          "The $expand query parameter. For example, to expand components use $expand=components",
        ).optional(),
        "$skiptoken": z.string().describe(
          "Skiptoken is only provided if a previous response returned a partial result as a part of nextLink element.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["policyEventsListQueryResultsForResource"],
          OPS["policyEventsListQueryResultsForResource"],
          "policyEventsListQueryResultsForResource",
          args,
          false,
        ),
    },
    "policyStatesListQueryResultsForResource": {
      description: "Queries policy states for the resource.",
      arguments: z.object({
        "resourceId": z.string().describe("Path parameter resourceId."),
        "policyStatesResource": z.string().describe(
          "Path parameter policyStatesResource.",
        ),
        "$top": z.number().int().describe(
          "Maximum number of records to return.",
        ).optional(),
        "$orderby": z.string().describe(
          'Ordering expression using OData notation. One or more comma-separated column names with an optional "desc" (the default) or "asc", e.g. "$orderby=PolicyAssignmentId, ResourceId asc".',
        ).optional(),
        "$select": z.string().describe(
          'Select expression using OData notation. Limits the columns on each record to just those requested, e.g. "$select=PolicyAssignmentId, ResourceId".',
        ).optional(),
        "$from": z.string().describe(
          "ISO 8601 formatted timestamp specifying the start time of the interval to query. When not specified, the service uses ($to - 1-day).",
        ).optional(),
        "$to": z.string().describe(
          "ISO 8601 formatted timestamp specifying the end time of the interval to query. When not specified, the service uses request time.",
        ).optional(),
        "$filter": z.string().describe("OData filter expression.").optional(),
        "$apply": z.string().describe(
          "OData apply expression for aggregations.",
        ).optional(),
        "$expand": z.string().describe(
          "The $expand query parameter. For example, to expand components use $expand=components",
        ).optional(),
        "$skiptoken": z.string().describe(
          "Skiptoken is only provided if a previous response returned a partial result as a part of nextLink element.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["policyStatesListQueryResultsForResource"],
          OPS["policyStatesListQueryResultsForResource"],
          "policyStatesListQueryResultsForResource",
          args,
          false,
        ),
    },
    "summarizeForResource": {
      description: "Summarizes policy states for the resource.",
      arguments: z.object({
        "resourceId": z.string().describe("Path parameter resourceId."),
        "policyStatesSummaryResource": z.string().describe(
          "Path parameter policyStatesSummaryResource.",
        ),
        "$top": z.number().int().describe(
          "Maximum number of records to return.",
        ).optional(),
        "$from": z.string().describe(
          "ISO 8601 formatted timestamp specifying the start time of the interval to query. When not specified, the service uses ($to - 1-day).",
        ).optional(),
        "$to": z.string().describe(
          "ISO 8601 formatted timestamp specifying the end time of the interval to query. When not specified, the service uses request time.",
        ).optional(),
        "$filter": z.string().describe("OData filter expression.").optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["summarizeForResource"],
          OPS["summarizeForResource"],
          "summarizeForResource",
          args,
          false,
        ),
    },
    "policyTrackedResourcesListQueryResultsForResource": {
      description: "Queries policy tracked resources under the resource.",
      arguments: z.object({
        "resourceId": z.string().describe("Path parameter resourceId."),
        "policyTrackedResourcesResource": z.string().describe(
          "Path parameter policyTrackedResourcesResource.",
        ),
        "$top": z.number().int().describe(
          "Maximum number of records to return.",
        ).optional(),
        "$filter": z.string().describe("OData filter expression.").optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["policyTrackedResourcesListQueryResultsForResource"],
          OPS["policyTrackedResourcesListQueryResultsForResource"],
          "policyTrackedResourcesListQueryResultsForResource",
          args,
          false,
        ),
    },
    "getMetadata": {
      description: "Gets OData metadata XML document.",
      arguments: z.object({
        "scope": z.string().describe("Path parameter scope."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["getMetadata"],
          OPS["getMetadata"],
          "getMetadata",
          args,
          false,
        ),
    },
    "policyStatesGetMetadata": {
      description: "Gets OData metadata XML document.",
      arguments: z.object({
        "scope": z.string().describe("Path parameter scope."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["policyStatesGetMetadata"],
          OPS["policyStatesGetMetadata"],
          "policyStatesGetMetadata",
          args,
          false,
        ),
    },
    "checkAtManagementGroupScope": {
      description:
        "Checks what restrictions Azure Policy will place on resources within a management group.",
      arguments: z.object({
        "managementGroupsNamespace": z.string().describe(
          "Path parameter managementGroupsNamespace.",
        ),
        "managementGroupId": z.string().describe(
          "Path parameter managementGroupId.",
        ),
        "resourceDetails": CheckRestrictionsResourceDetailsInput.describe(
          "The information about the resource that will be evaluated.",
        ).nullish(),
        "pendingFields": z.array(PendingFieldInput).describe(
          "The list of fields and values that should be evaluated for potential restrictions.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["checkAtManagementGroupScope"],
          OPS["checkAtManagementGroupScope"],
          "checkAtManagementGroupScope",
          args,
          false,
        ),
    },
    "listQueryResultsForManagementGroup": {
      description:
        "Queries policy events for the resources under the management group.",
      arguments: z.object({
        "managementGroupsNamespace": z.string().describe(
          "Path parameter managementGroupsNamespace.",
        ),
        "managementGroupName": z.string().describe(
          "Path parameter managementGroupName.",
        ),
        "policyEventsResource": z.string().describe(
          "Path parameter policyEventsResource.",
        ),
        "$top": z.number().int().describe(
          "Maximum number of records to return.",
        ).optional(),
        "$orderby": z.string().describe(
          'Ordering expression using OData notation. One or more comma-separated column names with an optional "desc" (the default) or "asc", e.g. "$orderby=PolicyAssignmentId, ResourceId asc".',
        ).optional(),
        "$select": z.string().describe(
          'Select expression using OData notation. Limits the columns on each record to just those requested, e.g. "$select=PolicyAssignmentId, ResourceId".',
        ).optional(),
        "$from": z.string().describe(
          "ISO 8601 formatted timestamp specifying the start time of the interval to query. When not specified, the service uses ($to - 1-day).",
        ).optional(),
        "$to": z.string().describe(
          "ISO 8601 formatted timestamp specifying the end time of the interval to query. When not specified, the service uses request time.",
        ).optional(),
        "$filter": z.string().describe("OData filter expression.").optional(),
        "$apply": z.string().describe(
          "OData apply expression for aggregations.",
        ).optional(),
        "$skiptoken": z.string().describe(
          "Skiptoken is only provided if a previous response returned a partial result as a part of nextLink element.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["listQueryResultsForManagementGroup"],
          OPS["listQueryResultsForManagementGroup"],
          "listQueryResultsForManagementGroup",
          args,
          false,
        ),
    },
    "policyStatesListQueryResultsForManagementGroup": {
      description:
        "Queries policy states for the resources under the management group.",
      arguments: z.object({
        "managementGroupsNamespace": z.string().describe(
          "Path parameter managementGroupsNamespace.",
        ),
        "managementGroupName": z.string().describe(
          "Path parameter managementGroupName.",
        ),
        "policyStatesResource": z.string().describe(
          "Path parameter policyStatesResource.",
        ),
        "$top": z.number().int().describe(
          "Maximum number of records to return.",
        ).optional(),
        "$orderby": z.string().describe(
          'Ordering expression using OData notation. One or more comma-separated column names with an optional "desc" (the default) or "asc", e.g. "$orderby=PolicyAssignmentId, ResourceId asc".',
        ).optional(),
        "$select": z.string().describe(
          'Select expression using OData notation. Limits the columns on each record to just those requested, e.g. "$select=PolicyAssignmentId, ResourceId".',
        ).optional(),
        "$from": z.string().describe(
          "ISO 8601 formatted timestamp specifying the start time of the interval to query. When not specified, the service uses ($to - 1-day).",
        ).optional(),
        "$to": z.string().describe(
          "ISO 8601 formatted timestamp specifying the end time of the interval to query. When not specified, the service uses request time.",
        ).optional(),
        "$filter": z.string().describe("OData filter expression.").optional(),
        "$apply": z.string().describe(
          "OData apply expression for aggregations.",
        ).optional(),
        "$skiptoken": z.string().describe(
          "Skiptoken is only provided if a previous response returned a partial result as a part of nextLink element.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["policyStatesListQueryResultsForManagementGroup"],
          OPS["policyStatesListQueryResultsForManagementGroup"],
          "policyStatesListQueryResultsForManagementGroup",
          args,
          false,
        ),
    },
    "summarizeForManagementGroup": {
      description:
        "Summarizes policy states for the resources under the management group.",
      arguments: z.object({
        "managementGroupsNamespace": z.string().describe(
          "Path parameter managementGroupsNamespace.",
        ),
        "managementGroupName": z.string().describe(
          "Path parameter managementGroupName.",
        ),
        "policyStatesSummaryResource": z.string().describe(
          "Path parameter policyStatesSummaryResource.",
        ),
        "$top": z.number().int().describe(
          "Maximum number of records to return.",
        ).optional(),
        "$from": z.string().describe(
          "ISO 8601 formatted timestamp specifying the start time of the interval to query. When not specified, the service uses ($to - 1-day).",
        ).optional(),
        "$to": z.string().describe(
          "ISO 8601 formatted timestamp specifying the end time of the interval to query. When not specified, the service uses request time.",
        ).optional(),
        "$filter": z.string().describe("OData filter expression.").optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["summarizeForManagementGroup"],
          OPS["summarizeForManagementGroup"],
          "summarizeForManagementGroup",
          args,
          false,
        ),
    },
    "policyTrackedResourcesListQueryResultsForManagementGroup": {
      description:
        "Queries policy tracked resources under the management group.",
      arguments: z.object({
        "managementGroupsNamespace": z.string().describe(
          "Path parameter managementGroupsNamespace.",
        ),
        "managementGroupName": z.string().describe(
          "Path parameter managementGroupName.",
        ),
        "policyTrackedResourcesResource": z.string().describe(
          "Path parameter policyTrackedResourcesResource.",
        ),
        "$top": z.number().int().describe(
          "Maximum number of records to return.",
        ).optional(),
        "$filter": z.string().describe("OData filter expression.").optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["policyTrackedResourcesListQueryResultsForManagementGroup"],
          OPS["policyTrackedResourcesListQueryResultsForManagementGroup"],
          "policyTrackedResourcesListQueryResultsForManagementGroup",
          args,
          false,
        ),
    },
    "policyMetadataNonResourceList": {
      description: "Get a list of the policy metadata resources.",
      arguments: z.object({
        "$top": z.number().int().describe(
          "Maximum number of records to return.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["policyMetadataNonResourceList"],
          OPS["policyMetadataNonResourceList"],
          "policyMetadataNonResourceList",
          args,
          false,
        ),
    },
    "listQueryResultsForSubscriptionLevelPolicyAssignment": {
      description:
        "Queries component policy states for the subscription level policy assignment.",
      arguments: z.object({
        "authorizationNamespace": z.string().describe(
          "Path parameter authorizationNamespace.",
        ),
        "policyAssignmentName": z.string().describe(
          "Path parameter policyAssignmentName.",
        ),
        "componentPolicyStatesResource": z.string().describe(
          "Path parameter componentPolicyStatesResource.",
        ),
        "$top": z.number().int().describe(
          "Maximum number of records to return.",
        ).optional(),
        "$orderby": z.string().describe(
          'Ordering expression using OData notation. One or more comma-separated column names with an optional "desc" (the default) or "asc", e.g. "$orderby=PolicyAssignmentId, ResourceId asc".',
        ).optional(),
        "$select": z.string().describe(
          'Select expression using OData notation. Limits the columns on each record to just those requested, e.g. "$select=PolicyAssignmentId, ResourceId".',
        ).optional(),
        "$from": z.string().describe(
          "ISO 8601 formatted timestamp specifying the start time of the interval to query. When not specified, the service uses ($to - 1-day).",
        ).optional(),
        "$to": z.string().describe(
          "ISO 8601 formatted timestamp specifying the end time of the interval to query. When not specified, the service uses request time.",
        ).optional(),
        "$filter": z.string().describe("OData filter expression.").optional(),
        "$apply": z.string().describe(
          "OData apply expression for aggregations.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["listQueryResultsForSubscriptionLevelPolicyAssignment"],
          OPS["listQueryResultsForSubscriptionLevelPolicyAssignment"],
          "listQueryResultsForSubscriptionLevelPolicyAssignment",
          args,
          false,
        ),
    },
    "policyEventsListQueryResultsForSubscriptionLevelPolicyAssignment": {
      description:
        "Queries policy events for the subscription level policy assignment.",
      arguments: z.object({
        "authorizationNamespace": z.string().describe(
          "Path parameter authorizationNamespace.",
        ),
        "policyAssignmentName": z.string().describe(
          "Path parameter policyAssignmentName.",
        ),
        "policyEventsResource": z.string().describe(
          "Path parameter policyEventsResource.",
        ),
        "$top": z.number().int().describe(
          "Maximum number of records to return.",
        ).optional(),
        "$orderby": z.string().describe(
          'Ordering expression using OData notation. One or more comma-separated column names with an optional "desc" (the default) or "asc", e.g. "$orderby=PolicyAssignmentId, ResourceId asc".',
        ).optional(),
        "$select": z.string().describe(
          'Select expression using OData notation. Limits the columns on each record to just those requested, e.g. "$select=PolicyAssignmentId, ResourceId".',
        ).optional(),
        "$from": z.string().describe(
          "ISO 8601 formatted timestamp specifying the start time of the interval to query. When not specified, the service uses ($to - 1-day).",
        ).optional(),
        "$to": z.string().describe(
          "ISO 8601 formatted timestamp specifying the end time of the interval to query. When not specified, the service uses request time.",
        ).optional(),
        "$filter": z.string().describe("OData filter expression.").optional(),
        "$apply": z.string().describe(
          "OData apply expression for aggregations.",
        ).optional(),
        "$skiptoken": z.string().describe(
          "Skiptoken is only provided if a previous response returned a partial result as a part of nextLink element.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES[
            "policyEventsListQueryResultsForSubscriptionLevelPolicyAssignment"
          ],
          OPS[
            "policyEventsListQueryResultsForSubscriptionLevelPolicyAssignment"
          ],
          "policyEventsListQueryResultsForSubscriptionLevelPolicyAssignment",
          args,
          false,
        ),
    },
    "policyStatesListQueryResultsForSubscriptionLevelPolicyAssignment": {
      description:
        "Queries policy states for the subscription level policy assignment.",
      arguments: z.object({
        "authorizationNamespace": z.string().describe(
          "Path parameter authorizationNamespace.",
        ),
        "policyAssignmentName": z.string().describe(
          "Path parameter policyAssignmentName.",
        ),
        "policyStatesResource": z.string().describe(
          "Path parameter policyStatesResource.",
        ),
        "$top": z.number().int().describe(
          "Maximum number of records to return.",
        ).optional(),
        "$orderby": z.string().describe(
          'Ordering expression using OData notation. One or more comma-separated column names with an optional "desc" (the default) or "asc", e.g. "$orderby=PolicyAssignmentId, ResourceId asc".',
        ).optional(),
        "$select": z.string().describe(
          'Select expression using OData notation. Limits the columns on each record to just those requested, e.g. "$select=PolicyAssignmentId, ResourceId".',
        ).optional(),
        "$from": z.string().describe(
          "ISO 8601 formatted timestamp specifying the start time of the interval to query. When not specified, the service uses ($to - 1-day).",
        ).optional(),
        "$to": z.string().describe(
          "ISO 8601 formatted timestamp specifying the end time of the interval to query. When not specified, the service uses request time.",
        ).optional(),
        "$filter": z.string().describe("OData filter expression.").optional(),
        "$apply": z.string().describe(
          "OData apply expression for aggregations.",
        ).optional(),
        "$skiptoken": z.string().describe(
          "Skiptoken is only provided if a previous response returned a partial result as a part of nextLink element.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES[
            "policyStatesListQueryResultsForSubscriptionLevelPolicyAssignment"
          ],
          OPS[
            "policyStatesListQueryResultsForSubscriptionLevelPolicyAssignment"
          ],
          "policyStatesListQueryResultsForSubscriptionLevelPolicyAssignment",
          args,
          false,
        ),
    },
    "summarizeForSubscriptionLevelPolicyAssignment": {
      description:
        "Summarizes policy states for the subscription level policy assignment.",
      arguments: z.object({
        "authorizationNamespace": z.string().describe(
          "Path parameter authorizationNamespace.",
        ),
        "policyAssignmentName": z.string().describe(
          "Path parameter policyAssignmentName.",
        ),
        "policyStatesSummaryResource": z.string().describe(
          "Path parameter policyStatesSummaryResource.",
        ),
        "$top": z.number().int().describe(
          "Maximum number of records to return.",
        ).optional(),
        "$from": z.string().describe(
          "ISO 8601 formatted timestamp specifying the start time of the interval to query. When not specified, the service uses ($to - 1-day).",
        ).optional(),
        "$to": z.string().describe(
          "ISO 8601 formatted timestamp specifying the end time of the interval to query. When not specified, the service uses request time.",
        ).optional(),
        "$filter": z.string().describe("OData filter expression.").optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["summarizeForSubscriptionLevelPolicyAssignment"],
          OPS["summarizeForSubscriptionLevelPolicyAssignment"],
          "summarizeForSubscriptionLevelPolicyAssignment",
          args,
          false,
        ),
    },
    "listQueryResultsForPolicyDefinition": {
      description:
        "Queries component policy states for the subscription level policy definition.",
      arguments: z.object({
        "authorizationNamespace": z.string().describe(
          "Path parameter authorizationNamespace.",
        ),
        "policyDefinitionName": z.string().describe(
          "Path parameter policyDefinitionName.",
        ),
        "componentPolicyStatesResource": z.string().describe(
          "Path parameter componentPolicyStatesResource.",
        ),
        "$top": z.number().int().describe(
          "Maximum number of records to return.",
        ).optional(),
        "$orderby": z.string().describe(
          'Ordering expression using OData notation. One or more comma-separated column names with an optional "desc" (the default) or "asc", e.g. "$orderby=PolicyAssignmentId, ResourceId asc".',
        ).optional(),
        "$select": z.string().describe(
          'Select expression using OData notation. Limits the columns on each record to just those requested, e.g. "$select=PolicyAssignmentId, ResourceId".',
        ).optional(),
        "$from": z.string().describe(
          "ISO 8601 formatted timestamp specifying the start time of the interval to query. When not specified, the service uses ($to - 1-day).",
        ).optional(),
        "$to": z.string().describe(
          "ISO 8601 formatted timestamp specifying the end time of the interval to query. When not specified, the service uses request time.",
        ).optional(),
        "$filter": z.string().describe("OData filter expression.").optional(),
        "$apply": z.string().describe(
          "OData apply expression for aggregations.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["listQueryResultsForPolicyDefinition"],
          OPS["listQueryResultsForPolicyDefinition"],
          "listQueryResultsForPolicyDefinition",
          args,
          false,
        ),
    },
    "policyEventsListQueryResultsForPolicyDefinition": {
      description:
        "Queries policy events for the subscription level policy definition.",
      arguments: z.object({
        "authorizationNamespace": z.string().describe(
          "Path parameter authorizationNamespace.",
        ),
        "policyDefinitionName": z.string().describe(
          "Path parameter policyDefinitionName.",
        ),
        "policyEventsResource": z.string().describe(
          "Path parameter policyEventsResource.",
        ),
        "$top": z.number().int().describe(
          "Maximum number of records to return.",
        ).optional(),
        "$orderby": z.string().describe(
          'Ordering expression using OData notation. One or more comma-separated column names with an optional "desc" (the default) or "asc", e.g. "$orderby=PolicyAssignmentId, ResourceId asc".',
        ).optional(),
        "$select": z.string().describe(
          'Select expression using OData notation. Limits the columns on each record to just those requested, e.g. "$select=PolicyAssignmentId, ResourceId".',
        ).optional(),
        "$from": z.string().describe(
          "ISO 8601 formatted timestamp specifying the start time of the interval to query. When not specified, the service uses ($to - 1-day).",
        ).optional(),
        "$to": z.string().describe(
          "ISO 8601 formatted timestamp specifying the end time of the interval to query. When not specified, the service uses request time.",
        ).optional(),
        "$filter": z.string().describe("OData filter expression.").optional(),
        "$apply": z.string().describe(
          "OData apply expression for aggregations.",
        ).optional(),
        "$skiptoken": z.string().describe(
          "Skiptoken is only provided if a previous response returned a partial result as a part of nextLink element.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["policyEventsListQueryResultsForPolicyDefinition"],
          OPS["policyEventsListQueryResultsForPolicyDefinition"],
          "policyEventsListQueryResultsForPolicyDefinition",
          args,
          false,
        ),
    },
    "policyStatesListQueryResultsForPolicyDefinition": {
      description:
        "Queries policy states for the subscription level policy definition.",
      arguments: z.object({
        "authorizationNamespace": z.string().describe(
          "Path parameter authorizationNamespace.",
        ),
        "policyDefinitionName": z.string().describe(
          "Path parameter policyDefinitionName.",
        ),
        "policyStatesResource": z.string().describe(
          "Path parameter policyStatesResource.",
        ),
        "$top": z.number().int().describe(
          "Maximum number of records to return.",
        ).optional(),
        "$orderby": z.string().describe(
          'Ordering expression using OData notation. One or more comma-separated column names with an optional "desc" (the default) or "asc", e.g. "$orderby=PolicyAssignmentId, ResourceId asc".',
        ).optional(),
        "$select": z.string().describe(
          'Select expression using OData notation. Limits the columns on each record to just those requested, e.g. "$select=PolicyAssignmentId, ResourceId".',
        ).optional(),
        "$from": z.string().describe(
          "ISO 8601 formatted timestamp specifying the start time of the interval to query. When not specified, the service uses ($to - 1-day).",
        ).optional(),
        "$to": z.string().describe(
          "ISO 8601 formatted timestamp specifying the end time of the interval to query. When not specified, the service uses request time.",
        ).optional(),
        "$filter": z.string().describe("OData filter expression.").optional(),
        "$apply": z.string().describe(
          "OData apply expression for aggregations.",
        ).optional(),
        "$skiptoken": z.string().describe(
          "Skiptoken is only provided if a previous response returned a partial result as a part of nextLink element.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["policyStatesListQueryResultsForPolicyDefinition"],
          OPS["policyStatesListQueryResultsForPolicyDefinition"],
          "policyStatesListQueryResultsForPolicyDefinition",
          args,
          false,
        ),
    },
    "summarizeForPolicyDefinition": {
      description:
        "Summarizes policy states for the subscription level policy definition.",
      arguments: z.object({
        "authorizationNamespace": z.string().describe(
          "Path parameter authorizationNamespace.",
        ),
        "policyDefinitionName": z.string().describe(
          "Path parameter policyDefinitionName.",
        ),
        "policyStatesSummaryResource": z.string().describe(
          "Path parameter policyStatesSummaryResource.",
        ),
        "$top": z.number().int().describe(
          "Maximum number of records to return.",
        ).optional(),
        "$from": z.string().describe(
          "ISO 8601 formatted timestamp specifying the start time of the interval to query. When not specified, the service uses ($to - 1-day).",
        ).optional(),
        "$to": z.string().describe(
          "ISO 8601 formatted timestamp specifying the end time of the interval to query. When not specified, the service uses request time.",
        ).optional(),
        "$filter": z.string().describe("OData filter expression.").optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["summarizeForPolicyDefinition"],
          OPS["summarizeForPolicyDefinition"],
          "summarizeForPolicyDefinition",
          args,
          false,
        ),
    },
    "listQueryResultsForPolicySetDefinition": {
      description:
        "Queries policy events for the subscription level policy set definition.",
      arguments: z.object({
        "authorizationNamespace": z.string().describe(
          "Path parameter authorizationNamespace.",
        ),
        "policySetDefinitionName": z.string().describe(
          "Path parameter policySetDefinitionName.",
        ),
        "policyEventsResource": z.string().describe(
          "Path parameter policyEventsResource.",
        ),
        "$top": z.number().int().describe(
          "Maximum number of records to return.",
        ).optional(),
        "$orderby": z.string().describe(
          'Ordering expression using OData notation. One or more comma-separated column names with an optional "desc" (the default) or "asc", e.g. "$orderby=PolicyAssignmentId, ResourceId asc".',
        ).optional(),
        "$select": z.string().describe(
          'Select expression using OData notation. Limits the columns on each record to just those requested, e.g. "$select=PolicyAssignmentId, ResourceId".',
        ).optional(),
        "$from": z.string().describe(
          "ISO 8601 formatted timestamp specifying the start time of the interval to query. When not specified, the service uses ($to - 1-day).",
        ).optional(),
        "$to": z.string().describe(
          "ISO 8601 formatted timestamp specifying the end time of the interval to query. When not specified, the service uses request time.",
        ).optional(),
        "$filter": z.string().describe("OData filter expression.").optional(),
        "$apply": z.string().describe(
          "OData apply expression for aggregations.",
        ).optional(),
        "$skiptoken": z.string().describe(
          "Skiptoken is only provided if a previous response returned a partial result as a part of nextLink element.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["listQueryResultsForPolicySetDefinition"],
          OPS["listQueryResultsForPolicySetDefinition"],
          "listQueryResultsForPolicySetDefinition",
          args,
          false,
        ),
    },
    "policyStatesListQueryResultsForPolicySetDefinition": {
      description:
        "Queries policy states for the subscription level policy set definition.",
      arguments: z.object({
        "authorizationNamespace": z.string().describe(
          "Path parameter authorizationNamespace.",
        ),
        "policySetDefinitionName": z.string().describe(
          "Path parameter policySetDefinitionName.",
        ),
        "policyStatesResource": z.string().describe(
          "Path parameter policyStatesResource.",
        ),
        "$top": z.number().int().describe(
          "Maximum number of records to return.",
        ).optional(),
        "$orderby": z.string().describe(
          'Ordering expression using OData notation. One or more comma-separated column names with an optional "desc" (the default) or "asc", e.g. "$orderby=PolicyAssignmentId, ResourceId asc".',
        ).optional(),
        "$select": z.string().describe(
          'Select expression using OData notation. Limits the columns on each record to just those requested, e.g. "$select=PolicyAssignmentId, ResourceId".',
        ).optional(),
        "$from": z.string().describe(
          "ISO 8601 formatted timestamp specifying the start time of the interval to query. When not specified, the service uses ($to - 1-day).",
        ).optional(),
        "$to": z.string().describe(
          "ISO 8601 formatted timestamp specifying the end time of the interval to query. When not specified, the service uses request time.",
        ).optional(),
        "$filter": z.string().describe("OData filter expression.").optional(),
        "$apply": z.string().describe(
          "OData apply expression for aggregations.",
        ).optional(),
        "$skiptoken": z.string().describe(
          "Skiptoken is only provided if a previous response returned a partial result as a part of nextLink element.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["policyStatesListQueryResultsForPolicySetDefinition"],
          OPS["policyStatesListQueryResultsForPolicySetDefinition"],
          "policyStatesListQueryResultsForPolicySetDefinition",
          args,
          false,
        ),
    },
    "summarizeForPolicySetDefinition": {
      description:
        "Summarizes policy states for the subscription level policy set definition.",
      arguments: z.object({
        "authorizationNamespace": z.string().describe(
          "Path parameter authorizationNamespace.",
        ),
        "policySetDefinitionName": z.string().describe(
          "Path parameter policySetDefinitionName.",
        ),
        "policyStatesSummaryResource": z.string().describe(
          "Path parameter policyStatesSummaryResource.",
        ),
        "$top": z.number().int().describe(
          "Maximum number of records to return.",
        ).optional(),
        "$from": z.string().describe(
          "ISO 8601 formatted timestamp specifying the start time of the interval to query. When not specified, the service uses ($to - 1-day).",
        ).optional(),
        "$to": z.string().describe(
          "ISO 8601 formatted timestamp specifying the end time of the interval to query. When not specified, the service uses request time.",
        ).optional(),
        "$filter": z.string().describe("OData filter expression.").optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["summarizeForPolicySetDefinition"],
          OPS["summarizeForPolicySetDefinition"],
          "summarizeForPolicySetDefinition",
          args,
          false,
        ),
    },
    "checkAtSubscriptionScope": {
      description:
        "Checks what restrictions Azure Policy will place on a resource within a subscription.",
      arguments: z.object({
        "resourceDetails": CheckRestrictionsResourceDetailsInput.describe(
          "The information about the resource that will be evaluated.",
        ).nullish(),
        "pendingFields": z.array(PendingFieldInput).describe(
          "The list of fields and values that should be evaluated for potential restrictions.",
        ).nullish(),
        "includeAuditEffect": z.boolean().describe(
          "Whether to include policies with the 'audit' effect in the results. Defaults to false.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["checkAtSubscriptionScope"],
          OPS["checkAtSubscriptionScope"],
          "checkAtSubscriptionScope",
          args,
          false,
        ),
    },
    "listQueryResultsForSubscription": {
      description: "Queries component policy states under subscription scope.",
      arguments: z.object({
        "componentPolicyStatesResource": z.string().describe(
          "Path parameter componentPolicyStatesResource.",
        ),
        "$top": z.number().int().describe(
          "Maximum number of records to return.",
        ).optional(),
        "$orderby": z.string().describe(
          'Ordering expression using OData notation. One or more comma-separated column names with an optional "desc" (the default) or "asc", e.g. "$orderby=PolicyAssignmentId, ResourceId asc".',
        ).optional(),
        "$select": z.string().describe(
          'Select expression using OData notation. Limits the columns on each record to just those requested, e.g. "$select=PolicyAssignmentId, ResourceId".',
        ).optional(),
        "$from": z.string().describe(
          "ISO 8601 formatted timestamp specifying the start time of the interval to query. When not specified, the service uses ($to - 1-day).",
        ).optional(),
        "$to": z.string().describe(
          "ISO 8601 formatted timestamp specifying the end time of the interval to query. When not specified, the service uses request time.",
        ).optional(),
        "$filter": z.string().describe("OData filter expression.").optional(),
        "$apply": z.string().describe(
          "OData apply expression for aggregations.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["listQueryResultsForSubscription"],
          OPS["listQueryResultsForSubscription"],
          "listQueryResultsForSubscription",
          args,
          false,
        ),
    },
    "policyEventsListQueryResultsForSubscription": {
      description:
        "Queries policy events for the resources under the subscription.",
      arguments: z.object({
        "policyEventsResource": z.string().describe(
          "Path parameter policyEventsResource.",
        ),
        "$top": z.number().int().describe(
          "Maximum number of records to return.",
        ).optional(),
        "$orderby": z.string().describe(
          'Ordering expression using OData notation. One or more comma-separated column names with an optional "desc" (the default) or "asc", e.g. "$orderby=PolicyAssignmentId, ResourceId asc".',
        ).optional(),
        "$select": z.string().describe(
          'Select expression using OData notation. Limits the columns on each record to just those requested, e.g. "$select=PolicyAssignmentId, ResourceId".',
        ).optional(),
        "$from": z.string().describe(
          "ISO 8601 formatted timestamp specifying the start time of the interval to query. When not specified, the service uses ($to - 1-day).",
        ).optional(),
        "$to": z.string().describe(
          "ISO 8601 formatted timestamp specifying the end time of the interval to query. When not specified, the service uses request time.",
        ).optional(),
        "$filter": z.string().describe("OData filter expression.").optional(),
        "$apply": z.string().describe(
          "OData apply expression for aggregations.",
        ).optional(),
        "$skiptoken": z.string().describe(
          "Skiptoken is only provided if a previous response returned a partial result as a part of nextLink element.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["policyEventsListQueryResultsForSubscription"],
          OPS["policyEventsListQueryResultsForSubscription"],
          "policyEventsListQueryResultsForSubscription",
          args,
          false,
        ),
    },
    "policyStatesListQueryResultsForSubscription": {
      description:
        "Queries policy states for the resources under the subscription.",
      arguments: z.object({
        "policyStatesResource": z.string().describe(
          "Path parameter policyStatesResource.",
        ),
        "$top": z.number().int().describe(
          "Maximum number of records to return.",
        ).optional(),
        "$orderby": z.string().describe(
          'Ordering expression using OData notation. One or more comma-separated column names with an optional "desc" (the default) or "asc", e.g. "$orderby=PolicyAssignmentId, ResourceId asc".',
        ).optional(),
        "$select": z.string().describe(
          'Select expression using OData notation. Limits the columns on each record to just those requested, e.g. "$select=PolicyAssignmentId, ResourceId".',
        ).optional(),
        "$from": z.string().describe(
          "ISO 8601 formatted timestamp specifying the start time of the interval to query. When not specified, the service uses ($to - 1-day).",
        ).optional(),
        "$to": z.string().describe(
          "ISO 8601 formatted timestamp specifying the end time of the interval to query. When not specified, the service uses request time.",
        ).optional(),
        "$filter": z.string().describe("OData filter expression.").optional(),
        "$apply": z.string().describe(
          "OData apply expression for aggregations.",
        ).optional(),
        "$skiptoken": z.string().describe(
          "Skiptoken is only provided if a previous response returned a partial result as a part of nextLink element.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["policyStatesListQueryResultsForSubscription"],
          OPS["policyStatesListQueryResultsForSubscription"],
          "policyStatesListQueryResultsForSubscription",
          args,
          false,
        ),
    },
    "summarizeForSubscription": {
      description:
        "Summarizes policy states for the resources under the subscription.",
      arguments: z.object({
        "policyStatesSummaryResource": z.string().describe(
          "Path parameter policyStatesSummaryResource.",
        ),
        "$top": z.number().int().describe(
          "Maximum number of records to return.",
        ).optional(),
        "$from": z.string().describe(
          "ISO 8601 formatted timestamp specifying the start time of the interval to query. When not specified, the service uses ($to - 1-day).",
        ).optional(),
        "$to": z.string().describe(
          "ISO 8601 formatted timestamp specifying the end time of the interval to query. When not specified, the service uses request time.",
        ).optional(),
        "$filter": z.string().describe("OData filter expression.").optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["summarizeForSubscription"],
          OPS["summarizeForSubscription"],
          "summarizeForSubscription",
          args,
          false,
        ),
    },
    "triggerSubscriptionEvaluation": {
      description:
        "Triggers a policy evaluation scan for all the resources under the subscription",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["triggerSubscriptionEvaluation"],
          OPS["triggerSubscriptionEvaluation"],
          "triggerSubscriptionEvaluation",
          args,
          false,
        ),
    },
    "policyTrackedResourcesListQueryResultsForSubscription": {
      description: "Queries policy tracked resources under the subscription.",
      arguments: z.object({
        "policyTrackedResourcesResource": z.string().describe(
          "Path parameter policyTrackedResourcesResource.",
        ),
        "$top": z.number().int().describe(
          "Maximum number of records to return.",
        ).optional(),
        "$filter": z.string().describe("OData filter expression.").optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["policyTrackedResourcesListQueryResultsForSubscription"],
          OPS["policyTrackedResourcesListQueryResultsForSubscription"],
          "policyTrackedResourcesListQueryResultsForSubscription",
          args,
          false,
        ),
    },
    "listQueryResultsForResourceGroupLevelPolicyAssignment": {
      description:
        "Queries component policy states for the resource group level policy assignment.",
      arguments: z.object({
        "resourceGroupName": z.string().describe(
          "Path parameter resourceGroupName.",
        ),
        "authorizationNamespace": z.string().describe(
          "Path parameter authorizationNamespace.",
        ),
        "policyAssignmentName": z.string().describe(
          "Path parameter policyAssignmentName.",
        ),
        "componentPolicyStatesResource": z.string().describe(
          "Path parameter componentPolicyStatesResource.",
        ),
        "$top": z.number().int().describe(
          "Maximum number of records to return.",
        ).optional(),
        "$orderby": z.string().describe(
          'Ordering expression using OData notation. One or more comma-separated column names with an optional "desc" (the default) or "asc", e.g. "$orderby=PolicyAssignmentId, ResourceId asc".',
        ).optional(),
        "$select": z.string().describe(
          'Select expression using OData notation. Limits the columns on each record to just those requested, e.g. "$select=PolicyAssignmentId, ResourceId".',
        ).optional(),
        "$from": z.string().describe(
          "ISO 8601 formatted timestamp specifying the start time of the interval to query. When not specified, the service uses ($to - 1-day).",
        ).optional(),
        "$to": z.string().describe(
          "ISO 8601 formatted timestamp specifying the end time of the interval to query. When not specified, the service uses request time.",
        ).optional(),
        "$filter": z.string().describe("OData filter expression.").optional(),
        "$apply": z.string().describe(
          "OData apply expression for aggregations.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["listQueryResultsForResourceGroupLevelPolicyAssignment"],
          OPS["listQueryResultsForResourceGroupLevelPolicyAssignment"],
          "listQueryResultsForResourceGroupLevelPolicyAssignment",
          args,
          false,
        ),
    },
    "policyEventsListQueryResultsForResourceGroupLevelPolicyAssignment": {
      description:
        "Queries policy events for the resource group level policy assignment.",
      arguments: z.object({
        "resourceGroupName": z.string().describe(
          "Path parameter resourceGroupName.",
        ),
        "authorizationNamespace": z.string().describe(
          "Path parameter authorizationNamespace.",
        ),
        "policyAssignmentName": z.string().describe(
          "Path parameter policyAssignmentName.",
        ),
        "policyEventsResource": z.string().describe(
          "Path parameter policyEventsResource.",
        ),
        "$top": z.number().int().describe(
          "Maximum number of records to return.",
        ).optional(),
        "$orderby": z.string().describe(
          'Ordering expression using OData notation. One or more comma-separated column names with an optional "desc" (the default) or "asc", e.g. "$orderby=PolicyAssignmentId, ResourceId asc".',
        ).optional(),
        "$select": z.string().describe(
          'Select expression using OData notation. Limits the columns on each record to just those requested, e.g. "$select=PolicyAssignmentId, ResourceId".',
        ).optional(),
        "$from": z.string().describe(
          "ISO 8601 formatted timestamp specifying the start time of the interval to query. When not specified, the service uses ($to - 1-day).",
        ).optional(),
        "$to": z.string().describe(
          "ISO 8601 formatted timestamp specifying the end time of the interval to query. When not specified, the service uses request time.",
        ).optional(),
        "$filter": z.string().describe("OData filter expression.").optional(),
        "$apply": z.string().describe(
          "OData apply expression for aggregations.",
        ).optional(),
        "$skiptoken": z.string().describe(
          "Skiptoken is only provided if a previous response returned a partial result as a part of nextLink element.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES[
            "policyEventsListQueryResultsForResourceGroupLevelPolicyAssignment"
          ],
          OPS[
            "policyEventsListQueryResultsForResourceGroupLevelPolicyAssignment"
          ],
          "policyEventsListQueryResultsForResourceGroupLevelPolicyAssignment",
          args,
          false,
        ),
    },
    "policyStatesListQueryResultsForResourceGroupLevelPolicyAssignment": {
      description:
        "Queries policy states for the resource group level policy assignment.",
      arguments: z.object({
        "resourceGroupName": z.string().describe(
          "Path parameter resourceGroupName.",
        ),
        "authorizationNamespace": z.string().describe(
          "Path parameter authorizationNamespace.",
        ),
        "policyAssignmentName": z.string().describe(
          "Path parameter policyAssignmentName.",
        ),
        "policyStatesResource": z.string().describe(
          "Path parameter policyStatesResource.",
        ),
        "$top": z.number().int().describe(
          "Maximum number of records to return.",
        ).optional(),
        "$orderby": z.string().describe(
          'Ordering expression using OData notation. One or more comma-separated column names with an optional "desc" (the default) or "asc", e.g. "$orderby=PolicyAssignmentId, ResourceId asc".',
        ).optional(),
        "$select": z.string().describe(
          'Select expression using OData notation. Limits the columns on each record to just those requested, e.g. "$select=PolicyAssignmentId, ResourceId".',
        ).optional(),
        "$from": z.string().describe(
          "ISO 8601 formatted timestamp specifying the start time of the interval to query. When not specified, the service uses ($to - 1-day).",
        ).optional(),
        "$to": z.string().describe(
          "ISO 8601 formatted timestamp specifying the end time of the interval to query. When not specified, the service uses request time.",
        ).optional(),
        "$filter": z.string().describe("OData filter expression.").optional(),
        "$apply": z.string().describe(
          "OData apply expression for aggregations.",
        ).optional(),
        "$skiptoken": z.string().describe(
          "Skiptoken is only provided if a previous response returned a partial result as a part of nextLink element.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES[
            "policyStatesListQueryResultsForResourceGroupLevelPolicyAssignment"
          ],
          OPS[
            "policyStatesListQueryResultsForResourceGroupLevelPolicyAssignment"
          ],
          "policyStatesListQueryResultsForResourceGroupLevelPolicyAssignment",
          args,
          false,
        ),
    },
    "summarizeForResourceGroupLevelPolicyAssignment": {
      description:
        "Summarizes policy states for the resource group level policy assignment.",
      arguments: z.object({
        "resourceGroupName": z.string().describe(
          "Path parameter resourceGroupName.",
        ),
        "authorizationNamespace": z.string().describe(
          "Path parameter authorizationNamespace.",
        ),
        "policyAssignmentName": z.string().describe(
          "Path parameter policyAssignmentName.",
        ),
        "policyStatesSummaryResource": z.string().describe(
          "Path parameter policyStatesSummaryResource.",
        ),
        "$top": z.number().int().describe(
          "Maximum number of records to return.",
        ).optional(),
        "$from": z.string().describe(
          "ISO 8601 formatted timestamp specifying the start time of the interval to query. When not specified, the service uses ($to - 1-day).",
        ).optional(),
        "$to": z.string().describe(
          "ISO 8601 formatted timestamp specifying the end time of the interval to query. When not specified, the service uses request time.",
        ).optional(),
        "$filter": z.string().describe("OData filter expression.").optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["summarizeForResourceGroupLevelPolicyAssignment"],
          OPS["summarizeForResourceGroupLevelPolicyAssignment"],
          "summarizeForResourceGroupLevelPolicyAssignment",
          args,
          false,
        ),
    },
    "checkAtResourceGroupScope": {
      description:
        "Checks what restrictions Azure Policy will place on a resource within a resource group. Use this when the resource group the resource will be created in is already known.",
      arguments: z.object({
        "resourceGroupName": z.string().describe(
          "Path parameter resourceGroupName.",
        ),
        "resourceDetails": CheckRestrictionsResourceDetailsInput.describe(
          "The information about the resource that will be evaluated.",
        ).nullish(),
        "pendingFields": z.array(PendingFieldInput).describe(
          "The list of fields and values that should be evaluated for potential restrictions.",
        ).nullish(),
        "includeAuditEffect": z.boolean().describe(
          "Whether to include policies with the 'audit' effect in the results. Defaults to false.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["checkAtResourceGroupScope"],
          OPS["checkAtResourceGroupScope"],
          "checkAtResourceGroupScope",
          args,
          false,
        ),
    },
    "listQueryResultsForResourceGroup": {
      description:
        "Queries component policy states under resource group scope.",
      arguments: z.object({
        "resourceGroupName": z.string().describe(
          "Path parameter resourceGroupName.",
        ),
        "componentPolicyStatesResource": z.string().describe(
          "Path parameter componentPolicyStatesResource.",
        ),
        "$top": z.number().int().describe(
          "Maximum number of records to return.",
        ).optional(),
        "$orderby": z.string().describe(
          'Ordering expression using OData notation. One or more comma-separated column names with an optional "desc" (the default) or "asc", e.g. "$orderby=PolicyAssignmentId, ResourceId asc".',
        ).optional(),
        "$select": z.string().describe(
          'Select expression using OData notation. Limits the columns on each record to just those requested, e.g. "$select=PolicyAssignmentId, ResourceId".',
        ).optional(),
        "$from": z.string().describe(
          "ISO 8601 formatted timestamp specifying the start time of the interval to query. When not specified, the service uses ($to - 1-day).",
        ).optional(),
        "$to": z.string().describe(
          "ISO 8601 formatted timestamp specifying the end time of the interval to query. When not specified, the service uses request time.",
        ).optional(),
        "$filter": z.string().describe("OData filter expression.").optional(),
        "$apply": z.string().describe(
          "OData apply expression for aggregations.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["listQueryResultsForResourceGroup"],
          OPS["listQueryResultsForResourceGroup"],
          "listQueryResultsForResourceGroup",
          args,
          false,
        ),
    },
    "policyEventsListQueryResultsForResourceGroup": {
      description:
        "Queries policy events for the resources under the resource group.",
      arguments: z.object({
        "resourceGroupName": z.string().describe(
          "Path parameter resourceGroupName.",
        ),
        "policyEventsResource": z.string().describe(
          "Path parameter policyEventsResource.",
        ),
        "$top": z.number().int().describe(
          "Maximum number of records to return.",
        ).optional(),
        "$orderby": z.string().describe(
          'Ordering expression using OData notation. One or more comma-separated column names with an optional "desc" (the default) or "asc", e.g. "$orderby=PolicyAssignmentId, ResourceId asc".',
        ).optional(),
        "$select": z.string().describe(
          'Select expression using OData notation. Limits the columns on each record to just those requested, e.g. "$select=PolicyAssignmentId, ResourceId".',
        ).optional(),
        "$from": z.string().describe(
          "ISO 8601 formatted timestamp specifying the start time of the interval to query. When not specified, the service uses ($to - 1-day).",
        ).optional(),
        "$to": z.string().describe(
          "ISO 8601 formatted timestamp specifying the end time of the interval to query. When not specified, the service uses request time.",
        ).optional(),
        "$filter": z.string().describe("OData filter expression.").optional(),
        "$apply": z.string().describe(
          "OData apply expression for aggregations.",
        ).optional(),
        "$skiptoken": z.string().describe(
          "Skiptoken is only provided if a previous response returned a partial result as a part of nextLink element.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["policyEventsListQueryResultsForResourceGroup"],
          OPS["policyEventsListQueryResultsForResourceGroup"],
          "policyEventsListQueryResultsForResourceGroup",
          args,
          false,
        ),
    },
    "policyStatesListQueryResultsForResourceGroup": {
      description:
        "Queries policy states for the resources under the resource group.",
      arguments: z.object({
        "resourceGroupName": z.string().describe(
          "Path parameter resourceGroupName.",
        ),
        "policyStatesResource": z.string().describe(
          "Path parameter policyStatesResource.",
        ),
        "$top": z.number().int().describe(
          "Maximum number of records to return.",
        ).optional(),
        "$orderby": z.string().describe(
          'Ordering expression using OData notation. One or more comma-separated column names with an optional "desc" (the default) or "asc", e.g. "$orderby=PolicyAssignmentId, ResourceId asc".',
        ).optional(),
        "$select": z.string().describe(
          'Select expression using OData notation. Limits the columns on each record to just those requested, e.g. "$select=PolicyAssignmentId, ResourceId".',
        ).optional(),
        "$from": z.string().describe(
          "ISO 8601 formatted timestamp specifying the start time of the interval to query. When not specified, the service uses ($to - 1-day).",
        ).optional(),
        "$to": z.string().describe(
          "ISO 8601 formatted timestamp specifying the end time of the interval to query. When not specified, the service uses request time.",
        ).optional(),
        "$filter": z.string().describe("OData filter expression.").optional(),
        "$apply": z.string().describe(
          "OData apply expression for aggregations.",
        ).optional(),
        "$skiptoken": z.string().describe(
          "Skiptoken is only provided if a previous response returned a partial result as a part of nextLink element.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["policyStatesListQueryResultsForResourceGroup"],
          OPS["policyStatesListQueryResultsForResourceGroup"],
          "policyStatesListQueryResultsForResourceGroup",
          args,
          false,
        ),
    },
    "summarizeForResourceGroup": {
      description:
        "Summarizes policy states for the resources under the resource group.",
      arguments: z.object({
        "resourceGroupName": z.string().describe(
          "Path parameter resourceGroupName.",
        ),
        "policyStatesSummaryResource": z.string().describe(
          "Path parameter policyStatesSummaryResource.",
        ),
        "$top": z.number().int().describe(
          "Maximum number of records to return.",
        ).optional(),
        "$from": z.string().describe(
          "ISO 8601 formatted timestamp specifying the start time of the interval to query. When not specified, the service uses ($to - 1-day).",
        ).optional(),
        "$to": z.string().describe(
          "ISO 8601 formatted timestamp specifying the end time of the interval to query. When not specified, the service uses request time.",
        ).optional(),
        "$filter": z.string().describe("OData filter expression.").optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["summarizeForResourceGroup"],
          OPS["summarizeForResourceGroup"],
          "summarizeForResourceGroup",
          args,
          false,
        ),
    },
    "triggerResourceGroupEvaluation": {
      description:
        "Triggers a policy evaluation scan for all the resources under the resource group.",
      arguments: z.object({
        "resourceGroupName": z.string().describe(
          "Path parameter resourceGroupName.",
        ),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["triggerResourceGroupEvaluation"],
          OPS["triggerResourceGroupEvaluation"],
          "triggerResourceGroupEvaluation",
          args,
          false,
        ),
    },
    "policyTrackedResourcesListQueryResultsForResourceGroup": {
      description: "Queries policy tracked resources under the resource group.",
      arguments: z.object({
        "resourceGroupName": z.string().describe(
          "Path parameter resourceGroupName.",
        ),
        "policyTrackedResourcesResource": z.string().describe(
          "Path parameter policyTrackedResourcesResource.",
        ),
        "$top": z.number().int().describe(
          "Maximum number of records to return.",
        ).optional(),
        "$filter": z.string().describe("OData filter expression.").optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["policyTrackedResourcesListQueryResultsForResourceGroup"],
          OPS["policyTrackedResourcesListQueryResultsForResourceGroup"],
          "policyTrackedResourcesListQueryResultsForResourceGroup",
          args,
          false,
        ),
    },
  },
};
