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

// Auto-generated extension model for @swamp/azure/cognitiveservices/account-rai-policy
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.CognitiveServices/accounts/raiPolicies.
 *
 * Cognitive Services RaiPolicy.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.CognitiveServices/accounts/{accountName}/raiPolicies/{raiPolicyName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-15-preview",
      "2026-11-01",
      "2026-09-15-preview",
      "2026-09-01",
      "2026-07-15-preview",
      "2026-07-01",
      "2026-05-15-preview",
      "2026-05-01",
      "2026-03-15-preview",
      "2026-03-01",
      "2026-01-15-preview",
      "2025-12-01",
      "2025-10-01-preview",
      "2025-09-01",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-04-01-preview",
      "2024-10-01",
      "2024-06-01-preview",
      "2024-04-01-preview",
      "2023-10-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.CognitiveServices/accounts/{accountName}/raiPolicies/{raiPolicyName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-15-preview",
      "2026-11-01",
      "2026-09-15-preview",
      "2026-09-01",
      "2026-07-15-preview",
      "2026-07-01",
      "2026-05-15-preview",
      "2026-05-01",
      "2026-03-15-preview",
      "2026-03-01",
      "2026-01-15-preview",
      "2025-12-01",
      "2025-10-01-preview",
      "2025-09-01",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-04-01-preview",
      "2024-10-01",
      "2024-06-01-preview",
      "2024-04-01-preview",
      "2023-10-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.CognitiveServices/accounts/{accountName}/raiPolicies/{raiPolicyName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-11-15-preview",
      "2026-11-01",
      "2026-09-15-preview",
      "2026-09-01",
      "2026-07-15-preview",
      "2026-07-01",
      "2026-05-15-preview",
      "2026-05-01",
      "2026-03-15-preview",
      "2026-03-01",
      "2026-01-15-preview",
      "2025-12-01",
      "2025-10-01-preview",
      "2025-09-01",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-04-01-preview",
      "2024-10-01",
      "2024-06-01-preview",
      "2024-04-01-preview",
      "2023-10-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.CognitiveServices/accounts/{accountName}/raiPolicies",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-15-preview",
      "2026-11-01",
      "2026-09-15-preview",
      "2026-09-01",
      "2026-07-15-preview",
      "2026-07-01",
      "2026-05-15-preview",
      "2026-05-01",
      "2026-03-15-preview",
      "2026-03-01",
      "2026-01-15-preview",
      "2025-12-01",
      "2025-10-01-preview",
      "2025-09-01",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-04-01-preview",
      "2024-10-01",
      "2024-06-01-preview",
      "2024-04-01-preview",
      "2023-10-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.CognitiveServices",
    "resourceType": "accounts/raiPolicies",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.CognitiveServices/accounts/{accountName}/raiPolicies/{raiPolicyName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "accountName": "accountName",
      "raiPolicyName": "name",
    },
    "knownApiVersions": [
      "2026-11-15-preview",
      "2026-11-01",
      "2026-09-15-preview",
      "2026-09-01",
      "2026-07-15-preview",
      "2026-07-01",
      "2026-05-15-preview",
      "2026-05-01",
      "2026-03-15-preview",
      "2026-03-01",
      "2026-01-15-preview",
      "2025-12-01",
      "2025-10-01-preview",
      "2025-09-01",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-04-01-preview",
      "2024-10-01",
      "2024-06-01-preview",
      "2024-04-01-preview",
      "2023-10-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-12-01",
        null,
      ],
      [
        "properties",
        "2024-10-01",
        null,
      ],
      [
        "properties.format",
        "2026-11-01",
        null,
      ],
      [
        "properties.acs",
        "2026-11-01",
        null,
      ],
      [
        "properties.acs.agentControlSpecificationVersion",
        "2025-12-01",
        null,
      ],
      [
        "properties.acs.metadata",
        "2025-12-01",
        null,
      ],
      [
        "properties.acs.policies",
        "2025-12-01",
        null,
      ],
      [
        "properties.acs.interventionPoints",
        "2025-12-01",
        null,
      ],
      [
        "properties.acs.interventionPoints.agentStartup",
        "2026-11-15-preview",
        null,
      ],
      [
        "properties.acs.interventionPoints.agentStartup.policyTarget",
        "2025-12-01",
        null,
      ],
      [
        "properties.acs.interventionPoints.agentStartup.policyTargetKind",
        "2025-12-01",
        null,
      ],
      [
        "properties.acs.interventionPoints.agentStartup.policy",
        "2025-12-01",
        null,
      ],
      [
        "properties.acs.interventionPoints.agentStartup.policy.id",
        "2025-12-01",
        null,
      ],
      [
        "properties.acs.interventionPoints.agentStartup.policy.query",
        "2025-12-01",
        null,
      ],
      [
        "properties.acs.interventionPoints.agentStartup.policy.aacsModeration",
        "2025-12-01",
        null,
      ],
      [
        "properties.acs.interventionPoints.agentStartup.policy.aacsModeration.subjectFormat",
        "2025-12-01",
        null,
      ],
      [
        "properties.acs.interventionPoints.agentStartup.policy.aacsModeration.harmConfigs",
        "2025-12-01",
        null,
      ],
      [
        "properties.acs.interventionPoints.agentStartup.policy.aacsModeration.harmConfigs[].category",
        "2025-12-01",
        null,
      ],
      [
        "properties.acs.interventionPoints.agentStartup.policy.aacsModeration.harmConfigs[].harmConfigId",
        "2025-12-01",
        null,
      ],
      [
        "properties.acs.interventionPoints.agentStartup.legacyAnnotations",
        "2026-11-01",
        "2026-11-01",
      ],
      [
        "properties.acs.interventionPoints.agentStartup.annotations",
        "2026-11-15-preview",
        null,
      ],
      [
        "properties.acs.interventionPoints.input",
        "2025-12-01",
        null,
      ],
      [
        "properties.acs.interventionPoints.input.policyTarget",
        "2025-12-01",
        null,
      ],
      [
        "properties.acs.interventionPoints.input.policyTargetKind",
        "2025-12-01",
        null,
      ],
      [
        "properties.acs.interventionPoints.input.policy",
        "2025-12-01",
        null,
      ],
      [
        "properties.acs.interventionPoints.input.policy.id",
        "2025-12-01",
        null,
      ],
      [
        "properties.acs.interventionPoints.input.policy.query",
        "2025-12-01",
        null,
      ],
      [
        "properties.acs.interventionPoints.input.policy.aacsModeration",
        "2025-12-01",
        null,
      ],
      [
        "properties.acs.interventionPoints.input.policy.aacsModeration.subjectFormat",
        "2025-12-01",
        null,
      ],
      [
        "properties.acs.interventionPoints.input.policy.aacsModeration.harmConfigs",
        "2025-12-01",
        null,
      ],
      [
        "properties.acs.interventionPoints.input.policy.aacsModeration.harmConfigs[].category",
        "2025-12-01",
        null,
      ],
      [
        "properties.acs.interventionPoints.input.policy.aacsModeration.harmConfigs[].harmConfigId",
        "2025-12-01",
        null,
      ],
      [
        "properties.acs.interventionPoints.input.legacyAnnotations",
        "2026-11-01",
        "2026-11-01",
      ],
      [
        "properties.acs.interventionPoints.input.annotations",
        "2026-11-15-preview",
        null,
      ],
      [
        "properties.acs.interventionPoints.preModelCall",
        "2026-11-15-preview",
        null,
      ],
      [
        "properties.acs.interventionPoints.preModelCall.policyTarget",
        "2025-12-01",
        null,
      ],
      [
        "properties.acs.interventionPoints.preModelCall.policyTargetKind",
        "2025-12-01",
        null,
      ],
      [
        "properties.acs.interventionPoints.preModelCall.policy",
        "2025-12-01",
        null,
      ],
      [
        "properties.acs.interventionPoints.preModelCall.policy.id",
        "2025-12-01",
        null,
      ],
      [
        "properties.acs.interventionPoints.preModelCall.policy.query",
        "2025-12-01",
        null,
      ],
      [
        "properties.acs.interventionPoints.preModelCall.policy.aacsModeration",
        "2025-12-01",
        null,
      ],
      [
        "properties.acs.interventionPoints.preModelCall.policy.aacsModeration.subjectFormat",
        "2025-12-01",
        null,
      ],
      [
        "properties.acs.interventionPoints.preModelCall.policy.aacsModeration.harmConfigs",
        "2025-12-01",
        null,
      ],
      [
        "properties.acs.interventionPoints.preModelCall.policy.aacsModeration.harmConfigs[].category",
        "2025-12-01",
        null,
      ],
      [
        "properties.acs.interventionPoints.preModelCall.policy.aacsModeration.harmConfigs[].harmConfigId",
        "2025-12-01",
        null,
      ],
      [
        "properties.acs.interventionPoints.preModelCall.legacyAnnotations",
        "2026-11-01",
        "2026-11-01",
      ],
      [
        "properties.acs.interventionPoints.preModelCall.annotations",
        "2026-11-15-preview",
        null,
      ],
      [
        "properties.acs.interventionPoints.postModelCall",
        "2026-11-15-preview",
        null,
      ],
      [
        "properties.acs.interventionPoints.postModelCall.policyTarget",
        "2025-12-01",
        null,
      ],
      [
        "properties.acs.interventionPoints.postModelCall.policyTargetKind",
        "2025-12-01",
        null,
      ],
      [
        "properties.acs.interventionPoints.postModelCall.policy",
        "2025-12-01",
        null,
      ],
      [
        "properties.acs.interventionPoints.postModelCall.policy.id",
        "2025-12-01",
        null,
      ],
      [
        "properties.acs.interventionPoints.postModelCall.policy.query",
        "2025-12-01",
        null,
      ],
      [
        "properties.acs.interventionPoints.postModelCall.policy.aacsModeration",
        "2025-12-01",
        null,
      ],
      [
        "properties.acs.interventionPoints.postModelCall.policy.aacsModeration.subjectFormat",
        "2025-12-01",
        null,
      ],
      [
        "properties.acs.interventionPoints.postModelCall.policy.aacsModeration.harmConfigs",
        "2025-12-01",
        null,
      ],
      [
        "properties.acs.interventionPoints.postModelCall.policy.aacsModeration.harmConfigs[].category",
        "2025-12-01",
        null,
      ],
      [
        "properties.acs.interventionPoints.postModelCall.policy.aacsModeration.harmConfigs[].harmConfigId",
        "2025-12-01",
        null,
      ],
      [
        "properties.acs.interventionPoints.postModelCall.legacyAnnotations",
        "2026-11-01",
        "2026-11-01",
      ],
      [
        "properties.acs.interventionPoints.postModelCall.annotations",
        "2026-11-15-preview",
        null,
      ],
      [
        "properties.acs.interventionPoints.preToolCall",
        "2025-12-01",
        null,
      ],
      [
        "properties.acs.interventionPoints.preToolCall.policyTarget",
        "2025-12-01",
        null,
      ],
      [
        "properties.acs.interventionPoints.preToolCall.policyTargetKind",
        "2025-12-01",
        null,
      ],
      [
        "properties.acs.interventionPoints.preToolCall.policy",
        "2025-12-01",
        null,
      ],
      [
        "properties.acs.interventionPoints.preToolCall.policy.id",
        "2025-12-01",
        null,
      ],
      [
        "properties.acs.interventionPoints.preToolCall.policy.query",
        "2025-12-01",
        null,
      ],
      [
        "properties.acs.interventionPoints.preToolCall.policy.aacsModeration",
        "2025-12-01",
        null,
      ],
      [
        "properties.acs.interventionPoints.preToolCall.policy.aacsModeration.subjectFormat",
        "2025-12-01",
        null,
      ],
      [
        "properties.acs.interventionPoints.preToolCall.policy.aacsModeration.harmConfigs",
        "2025-12-01",
        null,
      ],
      [
        "properties.acs.interventionPoints.preToolCall.policy.aacsModeration.harmConfigs[].category",
        "2025-12-01",
        null,
      ],
      [
        "properties.acs.interventionPoints.preToolCall.policy.aacsModeration.harmConfigs[].harmConfigId",
        "2025-12-01",
        null,
      ],
      [
        "properties.acs.interventionPoints.preToolCall.legacyAnnotations",
        "2026-11-01",
        "2026-11-01",
      ],
      [
        "properties.acs.interventionPoints.preToolCall.annotations",
        "2026-11-15-preview",
        null,
      ],
      [
        "properties.acs.interventionPoints.preToolCall.toolNameFrom",
        "2025-12-01",
        null,
      ],
      [
        "properties.acs.interventionPoints.postToolCall",
        "2025-12-01",
        null,
      ],
      [
        "properties.acs.interventionPoints.postToolCall.policyTarget",
        "2025-12-01",
        null,
      ],
      [
        "properties.acs.interventionPoints.postToolCall.policyTargetKind",
        "2025-12-01",
        null,
      ],
      [
        "properties.acs.interventionPoints.postToolCall.policy",
        "2025-12-01",
        null,
      ],
      [
        "properties.acs.interventionPoints.postToolCall.policy.id",
        "2025-12-01",
        null,
      ],
      [
        "properties.acs.interventionPoints.postToolCall.policy.query",
        "2025-12-01",
        null,
      ],
      [
        "properties.acs.interventionPoints.postToolCall.policy.aacsModeration",
        "2025-12-01",
        null,
      ],
      [
        "properties.acs.interventionPoints.postToolCall.policy.aacsModeration.subjectFormat",
        "2025-12-01",
        null,
      ],
      [
        "properties.acs.interventionPoints.postToolCall.policy.aacsModeration.harmConfigs",
        "2025-12-01",
        null,
      ],
      [
        "properties.acs.interventionPoints.postToolCall.policy.aacsModeration.harmConfigs[].category",
        "2025-12-01",
        null,
      ],
      [
        "properties.acs.interventionPoints.postToolCall.policy.aacsModeration.harmConfigs[].harmConfigId",
        "2025-12-01",
        null,
      ],
      [
        "properties.acs.interventionPoints.postToolCall.legacyAnnotations",
        "2026-11-01",
        "2026-11-01",
      ],
      [
        "properties.acs.interventionPoints.postToolCall.annotations",
        "2026-11-15-preview",
        null,
      ],
      [
        "properties.acs.interventionPoints.postToolCall.toolNameFrom",
        "2025-12-01",
        null,
      ],
      [
        "properties.acs.interventionPoints.output",
        "2025-12-01",
        null,
      ],
      [
        "properties.acs.interventionPoints.output.policyTarget",
        "2025-12-01",
        null,
      ],
      [
        "properties.acs.interventionPoints.output.policyTargetKind",
        "2025-12-01",
        null,
      ],
      [
        "properties.acs.interventionPoints.output.policy",
        "2025-12-01",
        null,
      ],
      [
        "properties.acs.interventionPoints.output.policy.id",
        "2025-12-01",
        null,
      ],
      [
        "properties.acs.interventionPoints.output.policy.query",
        "2025-12-01",
        null,
      ],
      [
        "properties.acs.interventionPoints.output.policy.aacsModeration",
        "2025-12-01",
        null,
      ],
      [
        "properties.acs.interventionPoints.output.policy.aacsModeration.subjectFormat",
        "2025-12-01",
        null,
      ],
      [
        "properties.acs.interventionPoints.output.policy.aacsModeration.harmConfigs",
        "2025-12-01",
        null,
      ],
      [
        "properties.acs.interventionPoints.output.policy.aacsModeration.harmConfigs[].category",
        "2025-12-01",
        null,
      ],
      [
        "properties.acs.interventionPoints.output.policy.aacsModeration.harmConfigs[].harmConfigId",
        "2025-12-01",
        null,
      ],
      [
        "properties.acs.interventionPoints.output.legacyAnnotations",
        "2026-11-01",
        "2026-11-01",
      ],
      [
        "properties.acs.interventionPoints.output.annotations",
        "2026-11-15-preview",
        null,
      ],
      [
        "properties.acs.interventionPoints.agentShutdown",
        "2026-11-15-preview",
        null,
      ],
      [
        "properties.acs.interventionPoints.agentShutdown.policyTarget",
        "2025-12-01",
        null,
      ],
      [
        "properties.acs.interventionPoints.agentShutdown.policyTargetKind",
        "2025-12-01",
        null,
      ],
      [
        "properties.acs.interventionPoints.agentShutdown.policy",
        "2025-12-01",
        null,
      ],
      [
        "properties.acs.interventionPoints.agentShutdown.policy.id",
        "2025-12-01",
        null,
      ],
      [
        "properties.acs.interventionPoints.agentShutdown.policy.query",
        "2025-12-01",
        null,
      ],
      [
        "properties.acs.interventionPoints.agentShutdown.policy.aacsModeration",
        "2025-12-01",
        null,
      ],
      [
        "properties.acs.interventionPoints.agentShutdown.policy.aacsModeration.subjectFormat",
        "2025-12-01",
        null,
      ],
      [
        "properties.acs.interventionPoints.agentShutdown.policy.aacsModeration.harmConfigs",
        "2025-12-01",
        null,
      ],
      [
        "properties.acs.interventionPoints.agentShutdown.policy.aacsModeration.harmConfigs[].category",
        "2025-12-01",
        null,
      ],
      [
        "properties.acs.interventionPoints.agentShutdown.policy.aacsModeration.harmConfigs[].harmConfigId",
        "2025-12-01",
        null,
      ],
      [
        "properties.acs.interventionPoints.agentShutdown.legacyAnnotations",
        "2026-11-01",
        "2026-11-01",
      ],
      [
        "properties.acs.interventionPoints.agentShutdown.annotations",
        "2026-11-15-preview",
        null,
      ],
      [
        "properties.acs.tools",
        "2025-12-01",
        null,
      ],
      [
        "properties.acs.legacyAnnotators",
        "2026-11-01",
        "2026-11-01",
      ],
      [
        "properties.acs.annotators",
        "2026-11-15-preview",
        null,
      ],
      [
        "properties.acsRegos",
        "2026-11-01",
        null,
      ],
      [
        "properties.acsRegos[].regoName",
        "2025-12-01",
        null,
      ],
      [
        "properties.mode",
        "2024-10-01",
        null,
      ],
      [
        "properties.basePolicyName",
        "2024-10-01",
        null,
      ],
      [
        "properties.contentFilters",
        "2024-10-01",
        null,
      ],
      [
        "properties.contentFilters[].name",
        "2024-10-01",
        null,
      ],
      [
        "properties.contentFilters[].enabled",
        "2024-10-01",
        null,
      ],
      [
        "properties.contentFilters[].severityThreshold",
        "2024-10-01",
        null,
      ],
      [
        "properties.contentFilters[].blocking",
        "2024-10-01",
        null,
      ],
      [
        "properties.contentFilters[].source",
        "2024-10-01",
        null,
      ],
      [
        "properties.contentFilters[].action",
        "2025-12-01",
        null,
      ],
      [
        "properties.customBlocklists",
        "2024-10-01",
        null,
      ],
      [
        "properties.customBlocklists[].blocklistName",
        "2024-10-01",
        null,
      ],
      [
        "properties.customBlocklists[].blocking",
        "2024-10-01",
        null,
      ],
      [
        "properties.customBlocklists[].source",
        "2024-10-01",
        null,
      ],
      [
        "properties.customTopics",
        "2025-12-01",
        "2025-12-01",
      ],
      [
        "properties.customTopics[].topicName",
        "2025-12-01",
        null,
      ],
      [
        "properties.customTopics[].blocking",
        "2025-12-01",
        null,
      ],
      [
        "properties.customTopics[].source",
        "2025-12-01",
        null,
      ],
      [
        "properties.safetyProviders",
        "2025-12-01",
        null,
      ],
      [
        "properties.safetyProviders[].safetyProviderName",
        "2025-12-01",
        null,
      ],
      [
        "properties.safetyProviders[].blocking",
        "2025-12-01",
        null,
      ],
      [
        "properties.safetyProviders[].source",
        "2025-12-01",
        null,
      ],
      [
        "properties.customExternalSafetyProviders",
        "2026-11-01",
        null,
      ],
      [
        "properties.customExternalSafetyProviders[].externalSafetyProviderName",
        "2025-12-01",
        null,
      ],
      [
        "properties.customExternalSafetyProviders[].managedIdentityResourceId",
        "2025-12-01",
        null,
      ],
      [
        "properties.customExternalSafetyProviders[].source",
        "2025-12-01",
        null,
      ],
      [
        "properties.customExternalSafetyProviders[].blocking",
        "2025-12-01",
        null,
      ],
      [
        "properties.egressPolicy",
        "2026-07-01",
        null,
      ],
      [
        "properties.egressPolicy.mode",
        "2025-12-01",
        null,
      ],
      [
        "properties.egressPolicy.defaultAction",
        "2025-12-01",
        null,
      ],
      [
        "properties.egressPolicy.description",
        "2025-12-01",
        null,
      ],
      [
        "properties.egressPolicy.rules",
        "2025-12-01",
        null,
      ],
      [
        "properties.egressPolicy.rules[].name",
        "2025-12-01",
        null,
      ],
      [
        "properties.egressPolicy.rules[].description",
        "2025-12-01",
        null,
      ],
      [
        "properties.egressPolicy.rules[].ruleType",
        "2025-12-01",
        null,
      ],
      [
        "properties.egressPolicy.rules[].match",
        "2025-12-01",
        null,
      ],
      [
        "properties.egressPolicy.rules[].match.host",
        "2025-12-01",
        null,
      ],
      [
        "properties.egressPolicy.rules[].match.path",
        "2025-12-01",
        null,
      ],
      [
        "properties.egressPolicy.rules[].action",
        "2025-12-01",
        null,
      ],
      [
        "properties.egressPolicy.rules[].action.actionType",
        "2025-12-01",
        null,
      ],
      [
        "properties.egressPolicy.rules[].action.headers",
        "2025-12-01",
        null,
      ],
      [
        "properties.egressPolicy.rules[].action.headers[].operation",
        "2025-12-01",
        null,
      ],
      [
        "properties.egressPolicy.rules[].action.headers[].name",
        "2025-12-01",
        null,
      ],
      [
        "properties.egressPolicy.rules[].action.headers[].value",
        "2025-12-01",
        null,
      ],
      [
        "properties.egressPolicy.rules[].action.headers[].valueRef",
        "2025-12-01",
        null,
      ],
      [
        "properties.egressPolicy.rules[].action.headers[].valueRef.secretRef",
        "2025-12-01",
        null,
      ],
      [
        "properties.egressPolicy.rules[].action.headers[].valueRef.secretRef.secretId",
        "2025-12-01",
        null,
      ],
      [
        "properties.egressPolicy.rules[].action.headers[].valueRef.secretRef.secretKey",
        "2025-12-01",
        null,
      ],
      [
        "properties.egressPolicy.rules[].action.headers[].valueRef.secretRef.format",
        "2025-12-01",
        null,
      ],
      [
        "properties.egressPolicy.rules[].action.headers[].valueRef.managedIdentityRef",
        "2025-12-01",
        null,
      ],
      [
        "properties.egressPolicy.rules[].action.headers[].valueRef.managedIdentityRef.resource",
        "2025-12-01",
        null,
      ],
      [
        "properties.egressPolicy.rules[].action.headers[].valueRef.managedIdentityRef.format",
        "2025-12-01",
        null,
      ],
      [
        "properties.egressPolicy.rules[].action.rewrite",
        "2025-12-01",
        null,
      ],
      [
        "properties.egressPolicy.rules[].action.rewrite.scheme",
        "2025-12-01",
        null,
      ],
      [
        "properties.egressPolicy.rules[].action.rewrite.host",
        "2025-12-01",
        null,
      ],
      [
        "properties.egressPolicy.rules[].action.rewrite.path",
        "2025-12-01",
        null,
      ],
      [
        "tags",
        "2024-10-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const RaiAcsRegoPolicyDefinitionInput = z.object({
  "type": z.string().describe(
    "The policy language. This profile supports only Rego. Known values: rego.",
  ),
  "query": z.string().describe(
    "The fully qualified Rego query evaluated for this policy.",
  ),
});

const RaiAcsHarmConfigurationInput = z.object({
  "category": z.string().describe(
    "The logical harm category exposed under input.snapshot.moderation.harm. Known values: Hate, SelfHarm, Sexual, Violence, PromptInjection, ProtectedMaterialText, ProtectedMaterialCode.",
  ),
  "harmConfigId": z.string().describe(
    "The Azure AI Content Safety detector configuration identifier. When supplied, it must be the\nconfiguration supported for the selected category.",
  ).nullish(),
});

const RaiAcsModerationBindingExtensionInput = z.object({
  "subjectFormat": z.string().describe(
    "How the selected policy target is represented to moderation capabilities. Known values: text, canonical_json.",
  ),
  "harmConfigs": z.array(RaiAcsHarmConfigurationInput).describe(
    "Harm signals requested for this intervention point.",
  ),
});

const RaiAcsPolicyBindingInput = z.object({
  "id": z.string().describe("The logical policy identifier."),
  "query": z.string().describe(
    "An optional intervention-specific Rego query override.",
  ).nullish(),
  "aacsModeration": RaiAcsModerationBindingExtensionInput.describe(
    "Optional Azure AI Content Safety moderation capabilities invoked before Rego evaluation.",
  ).nullish(),
});

const RaiAcsAnnotationBindingInput = z.looseObject({
  "from": z.string().describe(
    "The Agent Control Specification path selecting the subject passed to the annotator.",
  ),
});

const RaiAcsAgentStartupInterventionPointInput = z.object({
  "policyTarget": z.literal("$snap.agent_init").describe(
    "The canonical Agent Hooks snapshot path projected as the policy target.",
  ),
  "policyTargetKind": z.literal("agent_init").describe(
    "The semantic kind of the projected policy target.",
  ),
  "policy": RaiAcsPolicyBindingInput.describe(
    "The logical policy evaluated at this intervention point.",
  ),
  "legacyAnnotations": z.unknown().describe(
    "Standard Agent Control Specification annotation bindings are disabled; when present, this object must be empty.",
  ).nullish(),
  "annotations": z.record(z.string(), RaiAcsAnnotationBindingInput.nullable())
    .describe(
      "Optional annotator bindings keyed by declaration name. Results are available to Rego as input.annotations.<name>.",
    ).nullish(),
});

const RaiAcsInterventionPointInput = z.object({
  "policyTarget": z.string().describe(
    "The canonical Agent Hooks snapshot path projected as the policy target. Known values: $snap.agent_init, $snap.input, $snap.messages, $snap.response, $snap.output, $snap.tool_call.args, $snap.tool_result.value, $snap.summary.",
  ),
  "policyTargetKind": z.string().describe(
    "The semantic kind of the projected policy target. Known values: agent_init, user_input, messages, model_response, assistant_output, tool_args, tool_result, agent_summary.",
  ),
  "policy": RaiAcsPolicyBindingInput.describe(
    "The logical policy evaluated at this intervention point.",
  ),
  "legacyAnnotations": z.unknown().describe(
    "Standard Agent Control Specification annotation bindings are disabled; when present, this object must be empty.",
  ).nullish(),
  "annotations": z.record(z.string(), RaiAcsAnnotationBindingInput.nullable())
    .describe(
      "Optional annotator bindings keyed by declaration name. Results are available to Rego as input.annotations.<name>.",
    ).nullish(),
});

const RaiAcsPreModelCallInterventionPointInput = z.object({
  "policyTarget": z.literal("$snap.messages").describe(
    "The canonical Agent Hooks snapshot path projected as the policy target.",
  ),
  "policyTargetKind": z.literal("messages").describe(
    "The semantic kind of the projected policy target.",
  ),
  "policy": RaiAcsPolicyBindingInput.describe(
    "The logical policy evaluated at this intervention point.",
  ),
  "legacyAnnotations": z.unknown().describe(
    "Standard Agent Control Specification annotation bindings are disabled; when present, this object must be empty.",
  ).nullish(),
  "annotations": z.record(z.string(), RaiAcsAnnotationBindingInput.nullable())
    .describe(
      "Optional annotator bindings keyed by declaration name. Results are available to Rego as input.annotations.<name>.",
    ).nullish(),
});

const RaiAcsPostModelCallInterventionPointInput = z.object({
  "policyTarget": z.literal("$snap.response").describe(
    "The canonical Agent Hooks snapshot path projected as the policy target.",
  ),
  "policyTargetKind": z.literal("model_response").describe(
    "The semantic kind of the projected policy target.",
  ),
  "policy": RaiAcsPolicyBindingInput.describe(
    "The logical policy evaluated at this intervention point.",
  ),
  "legacyAnnotations": z.unknown().describe(
    "Standard Agent Control Specification annotation bindings are disabled; when present, this object must be empty.",
  ).nullish(),
  "annotations": z.record(z.string(), RaiAcsAnnotationBindingInput.nullable())
    .describe(
      "Optional annotator bindings keyed by declaration name. Results are available to Rego as input.annotations.<name>.",
    ).nullish(),
});

const RaiAcsToolInterventionPointInput = z.object({
  "policyTarget": z.string().describe(
    "The canonical Agent Hooks snapshot path projected as the policy target. Known values: $snap.agent_init, $snap.input, $snap.messages, $snap.response, $snap.output, $snap.tool_call.args, $snap.tool_result.value, $snap.summary.",
  ),
  "policyTargetKind": z.string().describe(
    "The semantic kind of the projected policy target. Known values: agent_init, user_input, messages, model_response, assistant_output, tool_args, tool_result, agent_summary.",
  ),
  "policy": RaiAcsPolicyBindingInput.describe(
    "The logical policy evaluated at this intervention point.",
  ),
  "legacyAnnotations": z.unknown().describe(
    "Standard Agent Control Specification annotation bindings are disabled; when present, this object must be empty.",
  ).nullish(),
  "annotations": z.record(z.string(), RaiAcsAnnotationBindingInput.nullable())
    .describe(
      "Optional annotator bindings keyed by declaration name. Results are available to Rego as input.annotations.<name>.",
    ).nullish(),
  "toolNameFrom": z.string().describe(
    "Selects the tool catalog key from the raw Agent Hooks snapshot using an extensible snapshot path. Known values: $snap.tool_call.name, $.tool_call.name.",
  ).nullish(),
});

const RaiAcsAgentShutdownInterventionPointInput = z.object({
  "policyTarget": z.literal("$snap.summary").describe(
    "The canonical Agent Hooks snapshot path projected as the policy target.",
  ),
  "policyTargetKind": z.literal("agent_summary").describe(
    "The semantic kind of the projected policy target.",
  ),
  "policy": RaiAcsPolicyBindingInput.describe(
    "The logical policy evaluated at this intervention point.",
  ),
  "legacyAnnotations": z.unknown().describe(
    "Standard Agent Control Specification annotation bindings are disabled; when present, this object must be empty.",
  ).nullish(),
  "annotations": z.record(z.string(), RaiAcsAnnotationBindingInput.nullable())
    .describe(
      "Optional annotator bindings keyed by declaration name. Results are available to Rego as input.annotations.<name>.",
    ).nullish(),
});

const RaiAcsInterventionPointsInput = z.object({
  "agentStartup": RaiAcsAgentStartupInterventionPointInput.describe(
    "The policy evaluated when the agent execution session starts.",
  ).nullish(),
  "input": RaiAcsInterventionPointInput.describe(
    "The policy evaluated for user input.",
  ).nullish(),
  "preModelCall": RaiAcsPreModelCallInterventionPointInput.describe(
    "The policy evaluated before a model call.",
  ).nullish(),
  "postModelCall": RaiAcsPostModelCallInterventionPointInput.describe(
    "The policy evaluated after a model call.",
  ).nullish(),
  "preToolCall": RaiAcsToolInterventionPointInput.describe(
    "The policy evaluated before a tool call.",
  ).nullish(),
  "postToolCall": RaiAcsToolInterventionPointInput.describe(
    "The policy evaluated after a tool call.",
  ).nullish(),
  "output": RaiAcsInterventionPointInput.describe(
    "The policy evaluated for final output.",
  ).nullish(),
  "agentShutdown": RaiAcsAgentShutdownInterventionPointInput.describe(
    "The policy evaluated when the agent execution session shuts down.",
  ).nullish(),
});

const RaiAcsToolDefinitionInput = z.looseObject({
  "id": z.string().describe(
    "Optional host-defined tool identifier. The catalog map key, not this value, controls tool lookup.",
  ).nullish(),
  "type": z.string().describe("Optional host-defined tool type.").nullish(),
  "description": z.string().describe("Human-readable policy metadata.")
    .nullish(),
  "securityLabels": z.array(z.string()).describe(
    "Labels describing the sink or capability.",
  ).nullish(),
  "clearance": z.string().describe(
    "Maximum sensitivity or host-defined clearance metadata.",
  ).nullish(),
});

const RaiAcsAnnotatorDefinitionInput = z.looseObject({
  "type": z.string().describe(
    "The dispatcher kind. Supported configuration is determined by the evaluation host. Known values: classifier, llm, endpoint.",
  ),
});

const RaiAcsManifestInput = z.object({
  "agentControlSpecificationVersion": z.string().describe(
    "The declared Agent Control Specification manifest version.",
  ),
  "metadata": z.record(z.string(), z.unknown().nullable()).describe(
    "Non-policy manifest metadata.",
  ).nullish(),
  "policies": z.record(z.string(), RaiAcsRegoPolicyDefinitionInput.nullable())
    .describe("Named Rego policies in this manifest."),
  "interventionPoints": RaiAcsInterventionPointsInput.describe(
    "Agent Control Specification intervention-point bindings. At least one intervention point is required.",
  ),
  "tools": z.record(z.string(), RaiAcsToolDefinitionInput.nullable()).describe(
    "Static tool catalog keyed by canonical tool name. The catalog may be omitted or empty when no\ntool selector is configured. A tool selector requires a non-empty catalog, and an unknown\nselected key fails closed.",
  ).nullish(),
  "legacyAnnotators": z.unknown().describe(
    "Standard Agent Control Specification annotator dispatch is disabled; when present, this object must be empty.",
  ).nullish(),
  "annotators": z.record(z.string(), RaiAcsAnnotatorDefinitionInput.nullable())
    .describe(
      "Optional annotator declarations keyed by name. Omitted or empty maps request no annotator declarations.",
    ).nullish(),
});

const RaiRegoReferenceInput = z.object({
  "regoName": z.string().describe("The same-account Rego resource name."),
});

const RaiPolicyContentFilterInput = z.object({
  "name": z.string().describe("Name of ContentFilter.").nullish(),
  "enabled": z.boolean().describe("If the ContentFilter is enabled.").nullish(),
  "severityThreshold": z.string().describe(
    "Level at which content is filtered. Known values: Low, Medium, High.",
  ).nullish(),
  "blocking": z.boolean().describe("If blocking would occur.").nullish(),
  "source": z.string().describe(
    "Content source to apply the Content Filters. Known values: Prompt, Completion, PreToolCall, PostToolCall, PreRun, PostRun, AgentStartup, PreModelCall, PostModelCall, AgentShutdown.",
  ).nullish(),
  "action": z.string().describe(
    "The action types to apply to the content filters Known values: None, BLOCKING, ANNOTATING, HITL, RETRY.",
  ).nullish(),
});

const CustomBlocklistConfigInput = z.object({
  "blocklistName": z.string().describe("Name of ContentFilter.").nullish(),
  "blocking": z.boolean().describe("If blocking would occur.").nullish(),
  "source": z.string().describe(
    "Content source to apply the Content Filters. Known values: Prompt, Completion, PreToolCall, PostToolCall, PreRun, PostRun, AgentStartup, PreModelCall, PostModelCall, AgentShutdown.",
  ).nullish(),
});

const CustomTopicConfigInput = z.object({
  "topicName": z.string().describe("Name of RAI topic.").nullish(),
  "blocking": z.boolean().describe("If blocking would occur.").nullish(),
  "source": z.string().describe(
    "Content source to apply the Content Filters. Known values: Prompt, Completion, PreToolCall, PostToolCall, PreRun, PostRun, AgentStartup, PreModelCall, PostModelCall, AgentShutdown.",
  ).nullish(),
});

const SafetyProviderConfigInput = z.object({
  "safetyProviderName": z.string().describe("Name of RAI Safety Provider.")
    .nullish(),
  "blocking": z.boolean().describe("If blocking would occur.").nullish(),
  "source": z.string().describe(
    "Content source to apply the Content Filters. Known values: Prompt, Completion, PreToolCall, PostToolCall, PreRun, PostRun, AgentStartup, PreModelCall, PostModelCall, AgentShutdown.",
  ).nullish(),
});

const RaiPolicyCustomExternalSafetyProviderReferenceInput = z.object({
  "externalSafetyProviderName": z.string().describe(
    "The registered external safety-provider name.",
  ),
  "managedIdentityResourceId": z.string().describe(
    "Optional managed identity used when invoking the external safety provider.",
  ).nullish(),
  "source": z.string().describe(
    "The request stage at which the provider runs. Known values: Prompt, Completion, PreToolCall, PostToolCall, PreRun, PostRun, AgentStartup, PreModelCall, PostModelCall, AgentShutdown.",
  ),
  "blocking": z.boolean().describe(
    "Whether a provider rejection blocks the request.",
  ).nullish(),
});

const RaiEgressRuleMatchInput = z.object({
  "host": z.string().describe(
    'Host pattern to match using DNS wildcard syntax (e.g., "\\*.openai.com").\nA leading "\\*." matches any subdomain. Omit to match all hosts.',
  ).nullish(),
  "path": z.string().describe(
    'Path pattern to match using URI prefix matching.\nAn asterisk serves as a single-segment wildcard.\nFor example, "/v1/\\*" matches "/v1/chat". Omit to match all paths.',
  ).nullish(),
});

const RaiEgressSecretRefInput = z.object({
  "secretId": z.string().describe("Identifier of the secret to inject."),
  "secretKey": z.string().meta({ sensitive: true }).describe(
    "Optional key within the secret.",
  ).nullish(),
  "format": z.string().describe(
    'Optional format for the resolved value; "{value}" is the placeholder, e.g. "Bearer {value}".',
  ).nullish(),
});

const RaiEgressManagedIdentityRefInput = z.object({
  "resource": z.string().describe(
    "The resource/audience the token is requested for.",
  ),
  "format": z.string().describe(
    'Optional format for the resolved token; "{value}" is the placeholder, e.g. "Bearer {value}".',
  ).nullish(),
});

const RaiEgressHeaderValueRefInput = z.object({
  "secretRef": RaiEgressSecretRefInput.describe(
    "Resolve the value from a stored secret.",
  ).nullish(),
  "managedIdentityRef": RaiEgressManagedIdentityRefInput.describe(
    "Resolve the value from a managed-identity token.",
  ).nullish(),
});

const RaiEgressHeaderTransformInput = z.object({
  "operation": z.string().describe(
    "The operation to perform on this header. Known values: Set, Insert, Remove.",
  ),
  "name": z.string().describe(
    'The HTTP header name (e.g., "Authorization", "X-Custom-Auth").',
  ),
  "value": z.string().meta({ sensitive: true }).describe(
    "A static header value. Write-only: accepted on create/update, never returned on read.\nIf omitted on update, the existing value is preserved. Use this for non-sensitive values;\nfor credentials, use valueRef instead.",
  ).nullish(),
  "valueRef": RaiEgressHeaderValueRefInput.describe(
    "A dynamic header value resolved at request time from a secret or managed identity.",
  ).nullish(),
});

const RaiEgressRewriteTargetInput = z.object({
  "scheme": z.string().describe(
    "Target scheme. Original scheme is kept if omitted. Known values: http, https.",
  ).nullish(),
  "host": z.string().describe("Target host. Original host is kept if omitted.")
    .nullish(),
  "path": z.string().describe(
    "Target path (literal string). Original path (and query) is kept if omitted.",
  ).nullish(),
});

const RaiEgressRuleActionInput = z.object({
  "actionType": z.string().describe(
    "The kind of action. Known values: Allow, Deny, Transform, Rewrite.",
  ),
  "headers": z.array(RaiEgressHeaderTransformInput).describe(
    "Header transforms to apply. Required for Transform; optional for Rewrite;\nnot allowed for Allow or Deny.",
  ).nullish(),
  "rewrite": RaiEgressRewriteTargetInput.describe(
    "Destination override. Required for Rewrite; not allowed otherwise.",
  ).nullish(),
});

const RaiEgressRuleInput = z.object({
  "name": z.string().describe(
    "Name of the rule. Must be unique within the policy.",
  ),
  "description": z.string().describe("Description of the rule.").nullish(),
  "ruleType": z.string().describe(
    "The type of rule (e.g., Fqdn). Determines how match criteria are interpreted. Known values: Fqdn.",
  ),
  "match": RaiEgressRuleMatchInput.describe("The match criteria for this rule.")
    .nullish(),
  "action": RaiEgressRuleActionInput.describe(
    "The action to take when this rule matches, including the action type and any\ntype-specific configuration (headers for Transform, rewrite target for Rewrite).",
  ),
});

const RaiEgressPolicyConfigInput = z.object({
  "mode": z.string().describe(
    "The enforcement mode for egress rules.\nIf omitted on create, the server defaults to Enforced. On subsequent GET\nrequests, the server always returns the effective mode. Known values: Enforced, Audit.",
  ).nullish(),
  "defaultAction": z.string().describe(
    "The default action when no user-defined rules match.\nDeny blocks unmatched traffic; Allow permits it. Transform and Rewrite rules\nare always applied to their matched traffic regardless of this setting —\ndefaultAction only governs traffic that does not match any rule.\nIf omitted on create, the server defaults to Deny (fail-closed). On subsequent\nGET requests, the server always returns the effective value. Known values: Allow, Deny.",
  ).nullish(),
  "description": z.string().describe("Description of the egress policy.")
    .nullish(),
  "rules": z.array(RaiEgressRuleInput).describe(
    "Ordered list of egress rules. First matching rule wins.\nRules are evaluated in declaration order; the first rule whose match criteria\nare satisfied determines the action taken on the request.",
  ).nullish(),
});

const RaiPolicyPropertiesInput = z.object({
  "format": z.string().describe(
    "The policy representation. Omission selects ContentFilters when creating a policy. ACS policy\ncreation and replacement require ACS. Known values: ContentFilters, ACS.",
  ).nullish(),
  "acs": RaiAcsManifestInput.describe(
    "The ACS manifest. Required by service validation when format is ACS.",
  ).nullish(),
  "acsRegos": z.array(RaiRegoReferenceInput).describe(
    "Reusable same-account Rego resources loaded with the ACS manifest.",
  ).nullish(),
  "mode": z.string().describe(
    "Rai policy mode. The enum value mapping is as below: Default = 0, Deferred=1, Blocking=2, Asynchronous_filter =3. Please use 'Asynchronous_filter' after 2025-06-01. It is the same as 'Deferred' in previous version. Known values: Default, Deferred, Blocking, Asynchronous_filter.",
  ).nullish(),
  "basePolicyName": z.string().describe("Name of Rai policy.").nullish(),
  "contentFilters": z.array(RaiPolicyContentFilterInput).describe(
    "The list of Content Filters.",
  ).nullish(),
  "customBlocklists": z.array(CustomBlocklistConfigInput).describe(
    "The list of custom Blocklist.",
  ).nullish(),
  "customTopics": z.array(CustomTopicConfigInput).describe(
    "The list of custom rai topics.",
  ).nullish(),
  "safetyProviders": z.array(SafetyProviderConfigInput).describe(
    "The list of Safety Providers.",
  ).nullish(),
  "customExternalSafetyProviders": z.array(
    RaiPolicyCustomExternalSafetyProviderReferenceInput,
  ).describe(
    "Optional external safety-provider references used by this policy.",
  ).nullish(),
  "egressPolicy": RaiEgressPolicyConfigInput.describe(
    "Egress (outbound network) policy controlling which external endpoints sandboxed\nagents can reach. Includes rules with Allow/Deny/Transform/Rewrite actions.",
  ).nullish(),
});

const RaiAcsRegoPolicyDefinitionCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "query": z.string().nullish(),
});

const RaiAcsHarmConfigurationCreate: z.ZodType = z.object({
  "category": z.string().nullish(),
  "harmConfigId": z.string().nullish(),
});

const RaiAcsModerationBindingExtensionCreate: z.ZodType = z.object({
  "subjectFormat": z.string().nullish(),
  "harmConfigs": z.array(RaiAcsHarmConfigurationCreate).nullish(),
});

const RaiAcsPolicyBindingCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "query": z.string().nullish(),
  "aacsModeration": RaiAcsModerationBindingExtensionCreate.nullish(),
});

const RaiAcsAnnotationBindingCreate: z.ZodType = z.looseObject({
  "from": z.string().nullish(),
});

const RaiAcsAgentStartupInterventionPointCreate: z.ZodType = z.object({
  "policyTarget": z.literal("$snap.agent_init").nullish(),
  "policyTargetKind": z.literal("agent_init").nullish(),
  "policy": RaiAcsPolicyBindingCreate.nullish(),
  "legacyAnnotations": z.unknown().nullish(),
  "annotations": z.record(z.string(), RaiAcsAnnotationBindingCreate.nullable())
    .nullish(),
});

const RaiAcsInterventionPointCreate: z.ZodType = z.object({
  "policyTarget": z.string().nullish(),
  "policyTargetKind": z.string().nullish(),
  "policy": RaiAcsPolicyBindingCreate.nullish(),
  "legacyAnnotations": z.unknown().nullish(),
  "annotations": z.record(z.string(), RaiAcsAnnotationBindingCreate.nullable())
    .nullish(),
});

const RaiAcsPreModelCallInterventionPointCreate: z.ZodType = z.object({
  "policyTarget": z.literal("$snap.messages").nullish(),
  "policyTargetKind": z.literal("messages").nullish(),
  "policy": RaiAcsPolicyBindingCreate.nullish(),
  "legacyAnnotations": z.unknown().nullish(),
  "annotations": z.record(z.string(), RaiAcsAnnotationBindingCreate.nullable())
    .nullish(),
});

const RaiAcsPostModelCallInterventionPointCreate: z.ZodType = z.object({
  "policyTarget": z.literal("$snap.response").nullish(),
  "policyTargetKind": z.literal("model_response").nullish(),
  "policy": RaiAcsPolicyBindingCreate.nullish(),
  "legacyAnnotations": z.unknown().nullish(),
  "annotations": z.record(z.string(), RaiAcsAnnotationBindingCreate.nullable())
    .nullish(),
});

const RaiAcsToolInterventionPointCreate: z.ZodType = z.object({
  "policyTarget": z.string().nullish(),
  "policyTargetKind": z.string().nullish(),
  "policy": RaiAcsPolicyBindingCreate.nullish(),
  "legacyAnnotations": z.unknown().nullish(),
  "annotations": z.record(z.string(), RaiAcsAnnotationBindingCreate.nullable())
    .nullish(),
  "toolNameFrom": z.string().nullish(),
});

const RaiAcsAgentShutdownInterventionPointCreate: z.ZodType = z.object({
  "policyTarget": z.literal("$snap.summary").nullish(),
  "policyTargetKind": z.literal("agent_summary").nullish(),
  "policy": RaiAcsPolicyBindingCreate.nullish(),
  "legacyAnnotations": z.unknown().nullish(),
  "annotations": z.record(z.string(), RaiAcsAnnotationBindingCreate.nullable())
    .nullish(),
});

const RaiAcsInterventionPointsCreate: z.ZodType = z.object({
  "agentStartup": RaiAcsAgentStartupInterventionPointCreate.nullish(),
  "input": RaiAcsInterventionPointCreate.nullish(),
  "preModelCall": RaiAcsPreModelCallInterventionPointCreate.nullish(),
  "postModelCall": RaiAcsPostModelCallInterventionPointCreate.nullish(),
  "preToolCall": RaiAcsToolInterventionPointCreate.nullish(),
  "postToolCall": RaiAcsToolInterventionPointCreate.nullish(),
  "output": RaiAcsInterventionPointCreate.nullish(),
  "agentShutdown": RaiAcsAgentShutdownInterventionPointCreate.nullish(),
});

const RaiAcsToolDefinitionCreate: z.ZodType = z.looseObject({
  "id": z.string().nullish(),
  "type": z.string().nullish(),
  "description": z.string().nullish(),
  "securityLabels": z.array(z.string()).nullish(),
  "clearance": z.string().nullish(),
});

const RaiAcsAnnotatorDefinitionCreate: z.ZodType = z.looseObject({
  "type": z.string().nullish(),
});

const RaiAcsManifestCreate: z.ZodType = z.object({
  "agentControlSpecificationVersion": z.string().nullish(),
  "metadata": z.record(z.string(), z.unknown().nullable()).nullish(),
  "policies": z.record(z.string(), RaiAcsRegoPolicyDefinitionCreate.nullable())
    .nullish(),
  "interventionPoints": RaiAcsInterventionPointsCreate.nullish(),
  "tools": z.record(z.string(), RaiAcsToolDefinitionCreate.nullable())
    .nullish(),
  "legacyAnnotators": z.unknown().nullish(),
  "annotators": z.record(z.string(), RaiAcsAnnotatorDefinitionCreate.nullable())
    .nullish(),
});

const RaiRegoReferenceCreate: z.ZodType = z.object({
  "regoName": z.string().nullish(),
});

const RaiPolicyContentFilterCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "enabled": z.boolean().nullish(),
  "severityThreshold": z.string().nullish(),
  "blocking": z.boolean().nullish(),
  "source": z.string().nullish(),
  "action": z.string().nullish(),
});

const CustomBlocklistConfigCreate: z.ZodType = z.object({
  "blocklistName": z.string().nullish(),
  "blocking": z.boolean().nullish(),
  "source": z.string().nullish(),
});

const CustomTopicConfigCreate: z.ZodType = z.object({
  "topicName": z.string().nullish(),
  "blocking": z.boolean().nullish(),
  "source": z.string().nullish(),
});

const SafetyProviderConfigCreate: z.ZodType = z.object({
  "safetyProviderName": z.string().nullish(),
  "blocking": z.boolean().nullish(),
  "source": z.string().nullish(),
});

const RaiPolicyCustomExternalSafetyProviderReferenceCreate: z.ZodType = z
  .object({
    "externalSafetyProviderName": z.string().nullish(),
    "managedIdentityResourceId": z.string().nullish(),
    "source": z.string().nullish(),
    "blocking": z.boolean().nullish(),
  });

const RaiEgressRuleMatchCreate: z.ZodType = z.object({
  "host": z.string().nullish(),
  "path": z.string().nullish(),
});

const RaiEgressSecretRefCreate: z.ZodType = z.object({
  "secretId": z.string().nullish(),
  "secretKey": z.string().nullish(),
  "format": z.string().nullish(),
});

const RaiEgressManagedIdentityRefCreate: z.ZodType = z.object({
  "resource": z.string().nullish(),
  "format": z.string().nullish(),
});

const RaiEgressHeaderValueRefCreate: z.ZodType = z.object({
  "secretRef": RaiEgressSecretRefCreate.nullish(),
  "managedIdentityRef": RaiEgressManagedIdentityRefCreate.nullish(),
});

const RaiEgressHeaderTransformCreate: z.ZodType = z.object({
  "operation": z.string().nullish(),
  "name": z.string().nullish(),
  "value": z.string().nullish(),
  "valueRef": RaiEgressHeaderValueRefCreate.nullish(),
});

const RaiEgressRewriteTargetCreate: z.ZodType = z.object({
  "scheme": z.string().nullish(),
  "host": z.string().nullish(),
  "path": z.string().nullish(),
});

const RaiEgressRuleActionCreate: z.ZodType = z.object({
  "actionType": z.string().nullish(),
  "headers": z.array(RaiEgressHeaderTransformCreate).nullish(),
  "rewrite": RaiEgressRewriteTargetCreate.nullish(),
});

const RaiEgressRuleCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "description": z.string().nullish(),
  "ruleType": z.string().nullish(),
  "match": RaiEgressRuleMatchCreate.nullish(),
  "action": RaiEgressRuleActionCreate.nullish(),
});

const RaiEgressPolicyConfigCreate: z.ZodType = z.object({
  "mode": z.string().nullish(),
  "defaultAction": z.string().nullish(),
  "description": z.string().nullish(),
  "rules": z.array(RaiEgressRuleCreate).nullish(),
});

const RaiPolicyPropertiesCreate: z.ZodType = z.object({
  "format": z.string().nullish(),
  "acs": RaiAcsManifestCreate.nullish(),
  "acsRegos": z.array(RaiRegoReferenceCreate).nullish(),
  "mode": z.string().nullish(),
  "basePolicyName": z.string().nullish(),
  "contentFilters": z.array(RaiPolicyContentFilterCreate).nullish(),
  "customBlocklists": z.array(CustomBlocklistConfigCreate).nullish(),
  "customTopics": z.array(CustomTopicConfigCreate).nullish(),
  "safetyProviders": z.array(SafetyProviderConfigCreate).nullish(),
  "customExternalSafetyProviders": z.array(
    RaiPolicyCustomExternalSafetyProviderReferenceCreate,
  ).nullish(),
  "egressPolicy": RaiEgressPolicyConfigCreate.nullish(),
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

const RaiAcsRegoPolicyDefinition = z.looseObject({
  "type": z.string().describe(
    "The policy language. This profile supports only Rego.",
  ).nullish(),
  "query": z.string().describe(
    "The fully qualified Rego query evaluated for this policy.",
  ).nullish(),
});

const RaiAcsHarmConfiguration = z.looseObject({
  "category": z.string().describe(
    "The logical harm category exposed under input.snapshot.moderation.harm.",
  ).nullish(),
  "harmConfigId": z.string().describe(
    "The Azure AI Content Safety detector configuration identifier. When supplied, it must be the\nconfiguration supported for the selected category.",
  ).nullish(),
});

const RaiAcsModerationBindingExtension = z.looseObject({
  "subjectFormat": z.string().describe(
    "How the selected policy target is represented to moderation capabilities.",
  ).nullish(),
  "harmConfigs": z.array(RaiAcsHarmConfiguration).describe(
    "Harm signals requested for this intervention point.",
  ).nullish(),
});

const RaiAcsPolicyBinding = z.looseObject({
  "id": z.string().describe("The logical policy identifier.").nullish(),
  "query": z.string().describe(
    "An optional intervention-specific Rego query override.",
  ).nullish(),
  "aacsModeration": RaiAcsModerationBindingExtension.describe(
    "Optional Azure AI Content Safety moderation capabilities invoked before Rego evaluation.",
  ).nullish(),
});

const RaiAcsAnnotationBinding = z.looseObject({
  "from": z.string().describe(
    "The Agent Control Specification path selecting the subject passed to the annotator.",
  ).nullish(),
});

const RaiAcsAgentStartupInterventionPoint = z.looseObject({
  "policyTarget": z.literal("$snap.agent_init").describe(
    "The canonical Agent Hooks snapshot path projected as the policy target.",
  ).nullish(),
  "policyTargetKind": z.literal("agent_init").describe(
    "The semantic kind of the projected policy target.",
  ).nullish(),
  "policy": RaiAcsPolicyBinding.describe(
    "The logical policy evaluated at this intervention point.",
  ).nullish(),
  "legacyAnnotations": z.unknown().describe(
    "Standard Agent Control Specification annotation bindings are disabled; when present, this object must be empty.",
  ).nullish(),
  "annotations": z.record(z.string(), RaiAcsAnnotationBinding.nullable())
    .describe(
      "Optional annotator bindings keyed by declaration name. Results are available to Rego as input.annotations.<name>.",
    ).nullish(),
});

const RaiAcsInterventionPoint = z.looseObject({
  "policyTarget": z.string().describe(
    "The canonical Agent Hooks snapshot path projected as the policy target.",
  ).nullish(),
  "policyTargetKind": z.string().describe(
    "The semantic kind of the projected policy target.",
  ).nullish(),
  "policy": RaiAcsPolicyBinding.describe(
    "The logical policy evaluated at this intervention point.",
  ).nullish(),
  "legacyAnnotations": z.unknown().describe(
    "Standard Agent Control Specification annotation bindings are disabled; when present, this object must be empty.",
  ).nullish(),
  "annotations": z.record(z.string(), RaiAcsAnnotationBinding.nullable())
    .describe(
      "Optional annotator bindings keyed by declaration name. Results are available to Rego as input.annotations.<name>.",
    ).nullish(),
});

const RaiAcsPreModelCallInterventionPoint = z.looseObject({
  "policyTarget": z.literal("$snap.messages").describe(
    "The canonical Agent Hooks snapshot path projected as the policy target.",
  ).nullish(),
  "policyTargetKind": z.literal("messages").describe(
    "The semantic kind of the projected policy target.",
  ).nullish(),
  "policy": RaiAcsPolicyBinding.describe(
    "The logical policy evaluated at this intervention point.",
  ).nullish(),
  "legacyAnnotations": z.unknown().describe(
    "Standard Agent Control Specification annotation bindings are disabled; when present, this object must be empty.",
  ).nullish(),
  "annotations": z.record(z.string(), RaiAcsAnnotationBinding.nullable())
    .describe(
      "Optional annotator bindings keyed by declaration name. Results are available to Rego as input.annotations.<name>.",
    ).nullish(),
});

const RaiAcsPostModelCallInterventionPoint = z.looseObject({
  "policyTarget": z.literal("$snap.response").describe(
    "The canonical Agent Hooks snapshot path projected as the policy target.",
  ).nullish(),
  "policyTargetKind": z.literal("model_response").describe(
    "The semantic kind of the projected policy target.",
  ).nullish(),
  "policy": RaiAcsPolicyBinding.describe(
    "The logical policy evaluated at this intervention point.",
  ).nullish(),
  "legacyAnnotations": z.unknown().describe(
    "Standard Agent Control Specification annotation bindings are disabled; when present, this object must be empty.",
  ).nullish(),
  "annotations": z.record(z.string(), RaiAcsAnnotationBinding.nullable())
    .describe(
      "Optional annotator bindings keyed by declaration name. Results are available to Rego as input.annotations.<name>.",
    ).nullish(),
});

const RaiAcsToolInterventionPoint = z.looseObject({
  "policyTarget": z.string().describe(
    "The canonical Agent Hooks snapshot path projected as the policy target.",
  ).nullish(),
  "policyTargetKind": z.string().describe(
    "The semantic kind of the projected policy target.",
  ).nullish(),
  "policy": RaiAcsPolicyBinding.describe(
    "The logical policy evaluated at this intervention point.",
  ).nullish(),
  "legacyAnnotations": z.unknown().describe(
    "Standard Agent Control Specification annotation bindings are disabled; when present, this object must be empty.",
  ).nullish(),
  "annotations": z.record(z.string(), RaiAcsAnnotationBinding.nullable())
    .describe(
      "Optional annotator bindings keyed by declaration name. Results are available to Rego as input.annotations.<name>.",
    ).nullish(),
  "toolNameFrom": z.string().describe(
    "Selects the tool catalog key from the raw Agent Hooks snapshot using an extensible snapshot path.",
  ).nullish(),
});

const RaiAcsAgentShutdownInterventionPoint = z.looseObject({
  "policyTarget": z.literal("$snap.summary").describe(
    "The canonical Agent Hooks snapshot path projected as the policy target.",
  ).nullish(),
  "policyTargetKind": z.literal("agent_summary").describe(
    "The semantic kind of the projected policy target.",
  ).nullish(),
  "policy": RaiAcsPolicyBinding.describe(
    "The logical policy evaluated at this intervention point.",
  ).nullish(),
  "legacyAnnotations": z.unknown().describe(
    "Standard Agent Control Specification annotation bindings are disabled; when present, this object must be empty.",
  ).nullish(),
  "annotations": z.record(z.string(), RaiAcsAnnotationBinding.nullable())
    .describe(
      "Optional annotator bindings keyed by declaration name. Results are available to Rego as input.annotations.<name>.",
    ).nullish(),
});

const RaiAcsInterventionPoints = z.looseObject({
  "agentStartup": RaiAcsAgentStartupInterventionPoint.describe(
    "The policy evaluated when the agent execution session starts.",
  ).nullish(),
  "input": RaiAcsInterventionPoint.describe(
    "The policy evaluated for user input.",
  ).nullish(),
  "preModelCall": RaiAcsPreModelCallInterventionPoint.describe(
    "The policy evaluated before a model call.",
  ).nullish(),
  "postModelCall": RaiAcsPostModelCallInterventionPoint.describe(
    "The policy evaluated after a model call.",
  ).nullish(),
  "preToolCall": RaiAcsToolInterventionPoint.describe(
    "The policy evaluated before a tool call.",
  ).nullish(),
  "postToolCall": RaiAcsToolInterventionPoint.describe(
    "The policy evaluated after a tool call.",
  ).nullish(),
  "output": RaiAcsInterventionPoint.describe(
    "The policy evaluated for final output.",
  ).nullish(),
  "agentShutdown": RaiAcsAgentShutdownInterventionPoint.describe(
    "The policy evaluated when the agent execution session shuts down.",
  ).nullish(),
});

const RaiAcsToolDefinition = z.looseObject({
  "id": z.string().describe(
    "Optional host-defined tool identifier. The catalog map key, not this value, controls tool lookup.",
  ).nullish(),
  "type": z.string().describe("Optional host-defined tool type.").nullish(),
  "description": z.string().describe("Human-readable policy metadata.")
    .nullish(),
  "securityLabels": z.array(z.string()).describe(
    "Labels describing the sink or capability.",
  ).nullish(),
  "clearance": z.string().describe(
    "Maximum sensitivity or host-defined clearance metadata.",
  ).nullish(),
});

const RaiAcsAnnotatorDefinition = z.looseObject({
  "type": z.string().describe(
    "The dispatcher kind. Supported configuration is determined by the evaluation host.",
  ).nullish(),
});

const RaiAcsManifest = z.looseObject({
  "agentControlSpecificationVersion": z.string().describe(
    "The declared Agent Control Specification manifest version.",
  ).nullish(),
  "metadata": z.record(z.string(), z.unknown().nullable()).describe(
    "Non-policy manifest metadata.",
  ).nullish(),
  "policies": z.record(z.string(), RaiAcsRegoPolicyDefinition.nullable())
    .describe("Named Rego policies in this manifest.").nullish(),
  "interventionPoints": RaiAcsInterventionPoints.describe(
    "Agent Control Specification intervention-point bindings. At least one intervention point is required.",
  ).nullish(),
  "tools": z.record(z.string(), RaiAcsToolDefinition.nullable()).describe(
    "Static tool catalog keyed by canonical tool name. The catalog may be omitted or empty when no\ntool selector is configured. A tool selector requires a non-empty catalog, and an unknown\nselected key fails closed.",
  ).nullish(),
  "legacyAnnotators": z.unknown().describe(
    "Standard Agent Control Specification annotator dispatch is disabled; when present, this object must be empty.",
  ).nullish(),
  "annotators": z.record(z.string(), RaiAcsAnnotatorDefinition.nullable())
    .describe(
      "Optional annotator declarations keyed by name. Omitted or empty maps request no annotator declarations.",
    ).nullish(),
});

const RaiRegoReference = z.looseObject({
  "regoName": z.string().describe("The same-account Rego resource name.")
    .nullish(),
});

const RaiPolicyContentFilter = z.looseObject({
  "name": z.string().describe("Name of ContentFilter.").nullish(),
  "enabled": z.boolean().describe("If the ContentFilter is enabled.").nullish(),
  "severityThreshold": z.string().describe(
    "Level at which content is filtered.",
  ).nullish(),
  "blocking": z.boolean().describe("If blocking would occur.").nullish(),
  "source": z.string().describe("Content source to apply the Content Filters.")
    .nullish(),
  "action": z.string().describe(
    "The action types to apply to the content filters",
  ).nullish(),
});

const CustomBlocklistConfig = z.looseObject({
  "blocklistName": z.string().describe("Name of ContentFilter.").nullish(),
  "blocking": z.boolean().describe("If blocking would occur.").nullish(),
  "source": z.string().describe("Content source to apply the Content Filters.")
    .nullish(),
});

const CustomTopicConfig = z.looseObject({
  "topicName": z.string().describe("Name of RAI topic.").nullish(),
  "blocking": z.boolean().describe("If blocking would occur.").nullish(),
  "source": z.string().describe("Content source to apply the Content Filters.")
    .nullish(),
});

const SafetyProviderConfig = z.looseObject({
  "safetyProviderName": z.string().describe("Name of RAI Safety Provider.")
    .nullish(),
  "blocking": z.boolean().describe("If blocking would occur.").nullish(),
  "source": z.string().describe("Content source to apply the Content Filters.")
    .nullish(),
});

const RaiPolicyCustomExternalSafetyProviderReference = z.looseObject({
  "externalSafetyProviderName": z.string().describe(
    "The registered external safety-provider name.",
  ).nullish(),
  "managedIdentityResourceId": z.string().describe(
    "Optional managed identity used when invoking the external safety provider.",
  ).nullish(),
  "source": z.string().describe("The request stage at which the provider runs.")
    .nullish(),
  "blocking": z.boolean().describe(
    "Whether a provider rejection blocks the request.",
  ).nullish(),
});

const RaiEgressRuleMatch = z.looseObject({
  "host": z.string().describe(
    'Host pattern to match using DNS wildcard syntax (e.g., "\\*.openai.com").\nA leading "\\*." matches any subdomain. Omit to match all hosts.',
  ).nullish(),
  "path": z.string().describe(
    'Path pattern to match using URI prefix matching.\nAn asterisk serves as a single-segment wildcard.\nFor example, "/v1/\\*" matches "/v1/chat". Omit to match all paths.',
  ).nullish(),
});

const RaiEgressSecretRef = z.looseObject({
  "secretId": z.string().describe("Identifier of the secret to inject.")
    .nullish(),
  "secretKey": z.string().meta({ sensitive: true }).describe(
    "Optional key within the secret.",
  ).nullish(),
  "format": z.string().describe(
    'Optional format for the resolved value; "{value}" is the placeholder, e.g. "Bearer {value}".',
  ).nullish(),
});

const RaiEgressManagedIdentityRef = z.looseObject({
  "resource": z.string().describe(
    "The resource/audience the token is requested for.",
  ).nullish(),
  "format": z.string().describe(
    'Optional format for the resolved token; "{value}" is the placeholder, e.g. "Bearer {value}".',
  ).nullish(),
});

const RaiEgressHeaderValueRef = z.looseObject({
  "secretRef": RaiEgressSecretRef.describe(
    "Resolve the value from a stored secret.",
  ).nullish(),
  "managedIdentityRef": RaiEgressManagedIdentityRef.describe(
    "Resolve the value from a managed-identity token.",
  ).nullish(),
});

const RaiEgressHeaderTransform = z.looseObject({
  "operation": z.string().describe("The operation to perform on this header.")
    .nullish(),
  "name": z.string().describe(
    'The HTTP header name (e.g., "Authorization", "X-Custom-Auth").',
  ).nullish(),
  "value": z.string().meta({ sensitive: true }).describe(
    "A static header value. Write-only: accepted on create/update, never returned on read.\nIf omitted on update, the existing value is preserved. Use this for non-sensitive values;\nfor credentials, use valueRef instead.",
  ).nullish(),
  "valueRef": RaiEgressHeaderValueRef.describe(
    "A dynamic header value resolved at request time from a secret or managed identity.",
  ).nullish(),
});

const RaiEgressRewriteTarget = z.looseObject({
  "scheme": z.string().describe(
    "Target scheme. Original scheme is kept if omitted.",
  ).nullish(),
  "host": z.string().describe("Target host. Original host is kept if omitted.")
    .nullish(),
  "path": z.string().describe(
    "Target path (literal string). Original path (and query) is kept if omitted.",
  ).nullish(),
});

const RaiEgressRuleAction = z.looseObject({
  "actionType": z.string().describe("The kind of action.").nullish(),
  "headers": z.array(RaiEgressHeaderTransform).describe(
    "Header transforms to apply. Required for Transform; optional for Rewrite;\nnot allowed for Allow or Deny.",
  ).nullish(),
  "rewrite": RaiEgressRewriteTarget.describe(
    "Destination override. Required for Rewrite; not allowed otherwise.",
  ).nullish(),
});

const RaiEgressRule = z.looseObject({
  "name": z.string().describe(
    "Name of the rule. Must be unique within the policy.",
  ).nullish(),
  "description": z.string().describe("Description of the rule.").nullish(),
  "ruleType": z.string().describe(
    "The type of rule (e.g., Fqdn). Determines how match criteria are interpreted.",
  ).nullish(),
  "match": RaiEgressRuleMatch.describe("The match criteria for this rule.")
    .nullish(),
  "action": RaiEgressRuleAction.describe(
    "The action to take when this rule matches, including the action type and any\ntype-specific configuration (headers for Transform, rewrite target for Rewrite).",
  ).nullish(),
});

const RaiEgressPolicyConfig = z.looseObject({
  "mode": z.string().describe(
    "The enforcement mode for egress rules.\nIf omitted on create, the server defaults to Enforced. On subsequent GET\nrequests, the server always returns the effective mode.",
  ).nullish(),
  "defaultAction": z.string().describe(
    "The default action when no user-defined rules match.\nDeny blocks unmatched traffic; Allow permits it. Transform and Rewrite rules\nare always applied to their matched traffic regardless of this setting —\ndefaultAction only governs traffic that does not match any rule.\nIf omitted on create, the server defaults to Deny (fail-closed). On subsequent\nGET requests, the server always returns the effective value.",
  ).nullish(),
  "description": z.string().describe("Description of the egress policy.")
    .nullish(),
  "rules": z.array(RaiEgressRule).describe(
    "Ordered list of egress rules. First matching rule wins.\nRules are evaluated in declaration order; the first rule whose match criteria\nare satisfied determines the action taken on the request.",
  ).nullish(),
});

const RaiPolicyProperties = z.looseObject({
  "format": z.string().describe(
    "The policy representation. Omission selects ContentFilters when creating a policy. ACS policy\ncreation and replacement require ACS.",
  ).nullish(),
  "acs": RaiAcsManifest.describe(
    "The ACS manifest. Required by service validation when format is ACS.",
  ).nullish(),
  "acsRegos": z.array(RaiRegoReference).describe(
    "Reusable same-account Rego resources loaded with the ACS manifest.",
  ).nullish(),
  "type": z.string().describe("Content Filters policy type.").nullish(),
  "mode": z.string().describe(
    "Rai policy mode. The enum value mapping is as below: Default = 0, Deferred=1, Blocking=2, Asynchronous_filter =3. Please use 'Asynchronous_filter' after 2025-06-01. It is the same as 'Deferred' in previous version.",
  ).nullish(),
  "basePolicyName": z.string().describe("Name of Rai policy.").nullish(),
  "contentFilters": z.array(RaiPolicyContentFilter).describe(
    "The list of Content Filters.",
  ).nullish(),
  "customBlocklists": z.array(CustomBlocklistConfig).describe(
    "The list of custom Blocklist.",
  ).nullish(),
  "customTopics": z.array(CustomTopicConfig).describe(
    "The list of custom rai topics.",
  ).nullish(),
  "safetyProviders": z.array(SafetyProviderConfig).describe(
    "The list of Safety Providers.",
  ).nullish(),
  "customExternalSafetyProviders": z.array(
    RaiPolicyCustomExternalSafetyProviderReference,
  ).describe(
    "Optional external safety-provider references used by this policy.",
  ).nullish(),
  "egressPolicy": RaiEgressPolicyConfig.describe(
    "Egress (outbound network) policy controlling which external endpoints sandboxed\nagents can reach. Includes rules with Allow/Deny/Transform/Rewrite actions.",
  ).nullish(),
});

const RaiPolicy = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe(
    "The name of the RaiPolicy associated with the Cognitive Services Account",
  ).nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": RaiPolicyProperties.describe(
    "Properties of Cognitive Services RaiPolicy.",
  ).nullish(),
  "etag": z.string().describe("Resource Etag.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": RaiPolicyPropertiesCreate.nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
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
  "accountName": z.string().describe("Path parameter accountName.").optional(),
  "name": z.string().describe(
    "Name of the account-rai-policy (path parameter raiPolicyName).",
  ).optional(),
  "properties": RaiPolicyPropertiesInput.describe(
    "Properties of Cognitive Services RaiPolicy.",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
});

/** Swamp extension model for Microsoft.CognitiveServices/accounts/raiPolicies. Registered at `@swamp/azure/cognitiveservices/account-rai-policy`. */
export const model = {
  type: "@swamp/azure/cognitiveservices/account-rai-policy",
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
        "Microsoft.CognitiveServices/accounts/raiPolicies as last read from Azure",
      schema: RaiPolicy,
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
      description: "A account-rai-policy found by list, named from its ARM ID",
      schema: RaiPolicy,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the account-rai-policy, or converge it to the definition (PUT is idempotent).",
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
        "Gets the specified Content Filters associated with the Azure OpenAI account.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the account-rai-policy is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description:
        "Deletes the specified Content Filters associated with the Azure OpenAI account.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List account-rai-policy resources; each is stored as an item named from its ARM ID. Operations: list.",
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
