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

// Auto-generated extension model for @swamp/azure/datafactory/factory
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.DataFactory/factories.
 *
 * Factory resource type.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataFactory/factories/{factoryName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-06-01",
      "2017-09-01-preview",
    ],
    "headers": [
      {
        "arg": "if-match",
        "wire": "if-match",
      },
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataFactory/factories/{factoryName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-06-01",
      "2017-09-01-preview",
    ],
    "headers": [
      {
        "arg": "if-none-match",
        "wire": "if-none-match",
      },
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataFactory/factories/{factoryName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-06-01",
      "2017-09-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataFactory/factories/{factoryName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2018-06-01",
      "2017-09-01-preview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataFactory/factories",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-06-01",
      "2017-09-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.DataFactory/factories",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-06-01",
      "2017-09-01-preview",
    ],
  },
  "getGitHubAccessToken": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataFactory/factories/{factoryName}/getGitHubAccessToken",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "gitHubAccessCode",
        "wire": "gitHubAccessCode",
      },
      {
        "arg": "gitHubClientId",
        "wire": "gitHubClientId",
      },
      {
        "arg": "gitHubClientSecret",
        "wire": "gitHubClientSecret",
      },
      {
        "arg": "gitHubAccessTokenBaseUrl",
        "wire": "gitHubAccessTokenBaseUrl",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-06-01",
    ],
  },
  "getDataPlaneAccess": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataFactory/factories/{factoryName}/getDataPlaneAccess",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "permissions",
        "wire": "permissions",
      },
      {
        "arg": "accessResourcePath",
        "wire": "accessResourcePath",
      },
      {
        "arg": "profileName",
        "wire": "profileName",
      },
      {
        "arg": "startTime",
        "wire": "startTime",
      },
      {
        "arg": "expireTime",
        "wire": "expireTime",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-06-01",
    ],
  },
  "getFeatureValueByFactory": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataFactory/factories/{factoryName}/getFeatureValue",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "featureName",
        "wire": "featureName",
      },
      {
        "arg": "featureType",
        "wire": "featureType",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-06-01",
    ],
  },
  "queryFeatureValuesByFactory": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataFactory/factories/{factoryName}/queryFeaturesValue",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "exposureControlRequests",
        "wire": "exposureControlRequests",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-06-01",
    ],
  },
  "queryByFactory": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataFactory/factories/{factoryName}/queryPipelineRuns",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "continuationToken",
        "wire": "continuationToken",
      },
      {
        "arg": "lastUpdatedAfter",
        "wire": "lastUpdatedAfter",
      },
      {
        "arg": "lastUpdatedBefore",
        "wire": "lastUpdatedBefore",
      },
      {
        "arg": "filters",
        "wire": "filters",
      },
      {
        "arg": "orderBy",
        "wire": "orderBy",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-06-01",
    ],
  },
  "pipelineRunsGet": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataFactory/factories/{factoryName}/pipelineruns/{runId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-06-01",
      "2017-09-01-preview",
    ],
    "pathArgs": {
      "runId": "runId",
    },
  },
  "cancel": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataFactory/factories/{factoryName}/pipelineruns/{runId}/cancel",
    "lro": false,
    "query": [
      {
        "arg": "isRecursive",
        "wire": "isRecursive",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2018-06-01",
    ],
    "pathArgs": {
      "runId": "runId",
    },
  },
  "queryByPipelineRun": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataFactory/factories/{factoryName}/pipelineruns/{runId}/queryActivityruns",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "continuationToken",
        "wire": "continuationToken",
      },
      {
        "arg": "lastUpdatedAfter",
        "wire": "lastUpdatedAfter",
      },
      {
        "arg": "lastUpdatedBefore",
        "wire": "lastUpdatedBefore",
      },
      {
        "arg": "filters",
        "wire": "filters",
      },
      {
        "arg": "orderBy",
        "wire": "orderBy",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-06-01",
    ],
    "pathArgs": {
      "runId": "runId",
    },
  },
  "triggersQueryByFactory": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataFactory/factories/{factoryName}/querytriggers",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "continuationToken",
        "wire": "continuationToken",
      },
      {
        "arg": "parentTriggerName",
        "wire": "parentTriggerName",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-06-01",
    ],
  },
  "triggerRunsQueryByFactory": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataFactory/factories/{factoryName}/queryTriggerRuns",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "continuationToken",
        "wire": "continuationToken",
      },
      {
        "arg": "lastUpdatedAfter",
        "wire": "lastUpdatedAfter",
      },
      {
        "arg": "lastUpdatedBefore",
        "wire": "lastUpdatedBefore",
      },
      {
        "arg": "filters",
        "wire": "filters",
      },
      {
        "arg": "orderBy",
        "wire": "orderBy",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-06-01",
    ],
  },
  "factoriesCreate": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataFactory/factories/{factoryName}/createDataFlowDebugSession",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "computeType",
        "wire": "computeType",
      },
      {
        "arg": "coreCount",
        "wire": "coreCount",
      },
      {
        "arg": "timeToLive",
        "wire": "timeToLive",
      },
      {
        "arg": "integrationRuntime",
        "wire": "integrationRuntime",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-06-01",
    ],
  },
  "dataFlowDebugSessionQueryByFactory": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataFactory/factories/{factoryName}/queryDataFlowDebugSessions",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-06-01",
    ],
  },
  "addDataFlow": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataFactory/factories/{factoryName}/addDataFlowToDebugSession",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "sessionId",
        "wire": "sessionId",
      },
      {
        "arg": "dataFlow",
        "wire": "dataFlow",
      },
      {
        "arg": "dataFlows",
        "wire": "dataFlows",
      },
      {
        "arg": "datasets",
        "wire": "datasets",
      },
      {
        "arg": "linkedServices",
        "wire": "linkedServices",
      },
      {
        "arg": "staging",
        "wire": "staging",
      },
      {
        "arg": "debugSettings",
        "wire": "debugSettings",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-06-01",
    ],
  },
  "dataFlowDebugSessionDelete": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataFactory/factories/{factoryName}/deleteDataFlowDebugSession",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "sessionId",
        "wire": "sessionId",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2018-06-01",
    ],
  },
  "executeCommand": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataFactory/factories/{factoryName}/executeDataFlowDebugCommand",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "sessionId",
        "wire": "sessionId",
      },
      {
        "arg": "command",
        "wire": "command",
      },
      {
        "arg": "commandPayload",
        "wire": "commandPayload",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-06-01",
    ],
  },
  "privateLinkResourcesGet": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataFactory/factories/{factoryName}/privateLinkResources",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-06-01",
    ],
  },
  "pipelineRunsQueryByFactory": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataFactory/factories/{factoryName}/pipelineruns",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "continuationToken",
        "wire": "continuationToken",
      },
      {
        "arg": "lastUpdatedAfter",
        "wire": "lastUpdatedAfter",
      },
      {
        "arg": "lastUpdatedBefore",
        "wire": "lastUpdatedBefore",
      },
      {
        "arg": "filters",
        "wire": "filters",
      },
      {
        "arg": "orderBy",
        "wire": "orderBy",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2017-09-01-preview",
    ],
  },
  "cancelPipelineRun": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataFactory/factories/{factoryName}/cancelpipelinerun/{runId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2017-09-01-preview",
    ],
    "pathArgs": {
      "runId": "runId",
    },
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.DataFactory",
    "resourceType": "factories",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataFactory/factories/{factoryName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "factoryName": "name",
    },
    "knownApiVersions": [
      "2018-06-01",
      "2017-09-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2018-06-01",
        null,
      ],
      [
        "properties",
        "2018-06-01",
        null,
      ],
      [
        "properties.purviewConfiguration",
        "2018-06-01",
        null,
      ],
      [
        "properties.purviewConfiguration.purviewResourceId",
        "2018-06-01",
        null,
      ],
      [
        "properties.repoConfiguration",
        "2018-06-01",
        null,
      ],
      [
        "properties.repoConfiguration.type",
        "2018-06-01",
        null,
      ],
      [
        "properties.repoConfiguration.accountName",
        "2018-06-01",
        null,
      ],
      [
        "properties.repoConfiguration.repositoryName",
        "2018-06-01",
        null,
      ],
      [
        "properties.repoConfiguration.collaborationBranch",
        "2018-06-01",
        null,
      ],
      [
        "properties.repoConfiguration.rootFolder",
        "2018-06-01",
        null,
      ],
      [
        "properties.repoConfiguration.lastCommitId",
        "2018-06-01",
        null,
      ],
      [
        "properties.repoConfiguration.disablePublish",
        "2018-06-01",
        null,
      ],
      [
        "properties.globalParameters",
        "2018-06-01",
        null,
      ],
      [
        "properties.encryption",
        "2018-06-01",
        null,
      ],
      [
        "properties.encryption.keyName",
        "2018-06-01",
        null,
      ],
      [
        "properties.encryption.vaultBaseUrl",
        "2018-06-01",
        null,
      ],
      [
        "properties.encryption.keyVersion",
        "2018-06-01",
        null,
      ],
      [
        "properties.encryption.identity",
        "2018-06-01",
        null,
      ],
      [
        "properties.encryption.identity.userAssignedIdentity",
        "2018-06-01",
        null,
      ],
      [
        "properties.publicNetworkAccess",
        "2018-06-01",
        null,
      ],
      [
        "identity",
        "2018-06-01",
        null,
      ],
      [
        "identity.type",
        "2018-06-01",
        null,
      ],
      [
        "identity.userAssignedIdentities",
        "2018-06-01",
        null,
      ],
      [
        "location",
        "2018-06-01",
        null,
      ],
      [
        "tags",
        "2018-06-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const PurviewConfigurationInput = z.object({
  "purviewResourceId": z.string().describe("Purview resource id.").nullish(),
});

const GitHubClientSecretInput = z.object({
  "byoaSecretAkvUrl": z.string().describe(
    "Bring your own app client secret AKV URL.",
  ).nullish(),
  "byoaSecretName": z.string().describe(
    "Bring your own app client secret name in AKV.",
  ).nullish(),
});

const GlobalParameterSpecificationInput = z.object({
  "type": z.string().describe(
    "Global Parameter type. Known values: Object, String, Int, Float, Bool, Array.",
  ),
  "value": z.unknown().describe("Value of parameter."),
});

const CMKIdentityDefinitionInput = z.object({
  "userAssignedIdentity": z.string().describe(
    "The resource id of the user assigned identity to authenticate to customer's key vault.",
  ).nullish(),
});

const EncryptionConfigurationInput = z.object({
  "keyName": z.string().describe(
    "The name of the key in Azure Key Vault to use as Customer Managed Key.",
  ),
  "vaultBaseUrl": z.string().describe(
    "The url of the Azure Key Vault used for CMK.",
  ),
  "keyVersion": z.string().describe(
    "The version of the key used for CMK. If not provided, latest version will be used.",
  ).nullish(),
  "identity": CMKIdentityDefinitionInput.describe(
    "User assigned identity to use to authenticate to customer's key vault. If not provided Managed Service Identity will be used.",
  ).nullish(),
});

const FactoryIdentityInput = z.object({
  "type": z.string().describe(
    "The identity type. Known values: SystemAssigned, UserAssigned, SystemAssigned,UserAssigned.",
  ),
  "userAssignedIdentities": z.record(z.string(), z.unknown().nullable())
    .describe("List of user assigned identities for the factory.").nullish(),
});

const PurviewConfigurationCreate: z.ZodType = z.object({
  "purviewResourceId": z.string().nullish(),
});

const FactoryVSTSConfigurationCreate: z.ZodType = z.object({
  "type": z.literal("FactoryVSTSConfiguration"),
  "accountName": z.string().nullish(),
  "repositoryName": z.string().nullish(),
  "collaborationBranch": z.string().nullish(),
  "rootFolder": z.string().nullish(),
  "lastCommitId": z.string().nullish(),
  "disablePublish": z.boolean().nullish(),
  "projectName": z.string().nullish(),
  "tenantId": z.string().nullish(),
});

const GitHubClientSecretCreate: z.ZodType = z.object({
  "byoaSecretAkvUrl": z.string().nullish(),
  "byoaSecretName": z.string().nullish(),
});

const FactoryGitHubConfigurationCreate: z.ZodType = z.object({
  "type": z.literal("FactoryGitHubConfiguration"),
  "accountName": z.string().nullish(),
  "repositoryName": z.string().nullish(),
  "collaborationBranch": z.string().nullish(),
  "rootFolder": z.string().nullish(),
  "lastCommitId": z.string().nullish(),
  "disablePublish": z.boolean().nullish(),
  "hostName": z.string().nullish(),
  "clientId": z.string().nullish(),
  "clientSecret": GitHubClientSecretCreate.nullish(),
});

const FactoryRepoConfigurationCreate: z.ZodType = z.union([
  FactoryVSTSConfigurationCreate,
  FactoryGitHubConfigurationCreate,
  z.object({
    "type": z.string().nullish(),
    "accountName": z.string().nullish(),
    "repositoryName": z.string().nullish(),
    "collaborationBranch": z.string().nullish(),
    "rootFolder": z.string().nullish(),
    "lastCommitId": z.string().nullish(),
    "disablePublish": z.boolean().nullish(),
  }),
]);

const GlobalParameterSpecificationCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "value": z.unknown().nullish(),
});

const CMKIdentityDefinitionCreate: z.ZodType = z.object({
  "userAssignedIdentity": z.string().nullish(),
});

const EncryptionConfigurationCreate: z.ZodType = z.object({
  "keyName": z.string().nullish(),
  "vaultBaseUrl": z.string().nullish(),
  "keyVersion": z.string().nullish(),
  "identity": CMKIdentityDefinitionCreate.nullish(),
});

const FactoryPropertiesCreate: z.ZodType = z.object({
  "purviewConfiguration": PurviewConfigurationCreate.nullish(),
  "repoConfiguration": FactoryRepoConfigurationCreate.nullish(),
  "globalParameters": z.record(
    z.string(),
    GlobalParameterSpecificationCreate.nullable(),
  ).nullish(),
  "encryption": EncryptionConfigurationCreate.nullish(),
  "publicNetworkAccess": z.string().nullish(),
});

const FactoryIdentityCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(z.string(), z.unknown().nullable())
    .nullish(),
});

const FactoryIdentityUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(z.string(), z.unknown().nullable())
    .nullish(),
});

const FactoryUpdatePropertiesUpdate: z.ZodType = z.object({
  "publicNetworkAccess": z.string().nullish(),
});

const ExposureControlRequestInput = z.object({
  "featureName": z.string().describe("The feature name.").nullish(),
  "featureType": z.string().describe("The feature type.").nullish(),
});

const RunQueryFilterInput = z.object({
  "operand": z.string().describe(
    "Parameter name to be used for filter. The allowed operands to query pipeline runs are PipelineName, RunStart, RunEnd and Status; to query activity runs are ActivityName, ActivityRunStart, ActivityRunEnd, ActivityType and Status, and to query trigger runs are TriggerName, TriggerRunTimestamp and Status. Known values: PipelineName, Status, RunStart, RunEnd, ActivityName, ActivityRunStart, ActivityRunEnd, ActivityType, TriggerName, TriggerRunTimestamp, RunGroupId, LatestOnly.",
  ),
  "operator": z.string().describe(
    "Operator to be used for filter. Known values: Equals, NotEquals, In, NotIn.",
  ),
  "values": z.array(z.string()).describe("List of filter values."),
});

const RunQueryOrderByInput = z.object({
  "orderBy": z.string().describe(
    "Parameter name to be used for order by. The allowed parameters to order by for pipeline runs are PipelineName, RunStart, RunEnd and Status; for activity runs are ActivityName, ActivityRunStart, ActivityRunEnd and Status; for trigger runs are TriggerName, TriggerRunTimestamp and Status. Known values: RunStart, RunEnd, PipelineName, Status, ActivityName, ActivityRunStart, ActivityRunEnd, TriggerName, TriggerRunTimestamp.",
  ),
  "order": z.string().describe(
    "Sorting order of the parameter. Known values: ASC, DESC.",
  ),
});

const IntegrationRuntimeInput = z.looseObject({
  "type": z.string().describe(
    "Type of integration runtime. Known values: Managed, SelfHosted.",
  ),
  "description": z.string().describe("Integration runtime description.")
    .nullish(),
});

const IntegrationRuntimeDebugResourceInput = z.object({
  "name": z.string().describe("The resource name.").nullish(),
  "properties": IntegrationRuntimeInput.describe(
    "Integration runtime properties.",
  ),
});

const DataFlowFolderInput = z.object({
  "name": z.string().describe(
    "The name of the folder that this data flow is in.",
  ).nullish(),
});

const DataFlowInput = z.looseObject({
  "type": z.string().describe("Type of data flow."),
  "description": z.string().describe("The description of the data flow.")
    .nullish(),
  "annotations": z.array(z.unknown()).describe(
    "List of tags that can be used for describing the data flow.",
  ).nullish(),
  "folder": DataFlowFolderInput.describe(
    "The folder that this data flow is in. If not specified, Data flow will appear at the root level.",
  ).nullish(),
});

const DataFlowDebugResourceInput = z.object({
  "name": z.string().describe("The resource name.").nullish(),
  "properties": DataFlowInput.describe("Data flow properties."),
});

const LinkedServiceReferenceInput = z.object({
  "type": z.string().describe(
    "Linked service reference type. Known values: LinkedServiceReference.",
  ),
  "referenceName": z.string().describe("Reference LinkedService name."),
  "parameters": z.record(z.string(), z.unknown().nullable()).describe(
    "Arguments for LinkedService.",
  ).nullish(),
});

const ParameterSpecificationInput = z.object({
  "type": z.string().describe(
    "Parameter type. Known values: Object, String, Int, Float, Bool, Array, SecureString.",
  ),
  "defaultValue": z.unknown().describe("Default value of parameter.").nullish(),
});

const DatasetFolderInput = z.object({
  "name": z.string().describe("The name of the folder that this Dataset is in.")
    .nullish(),
});

const DatasetInput = z.looseObject({
  "type": z.string().describe("Type of dataset."),
  "description": z.string().describe("Dataset description.").nullish(),
  "structure": z.unknown().describe(
    "Columns that define the structure of the dataset. Type: array (or Expression with resultType array), itemType: DatasetDataElement.",
  ).nullish(),
  "schema": z.unknown().describe(
    "Columns that define the physical type schema of the dataset. Type: array (or Expression with resultType array), itemType: DatasetSchemaDataElement.",
  ).nullish(),
  "linkedServiceName": LinkedServiceReferenceInput.describe(
    "Linked service reference.",
  ),
  "parameters": z.record(z.string(), ParameterSpecificationInput.nullable())
    .describe("Parameters for dataset.").nullish(),
  "annotations": z.array(z.unknown()).describe(
    "List of tags that can be used for describing the Dataset.",
  ).nullish(),
  "folder": DatasetFolderInput.describe(
    "The folder that this Dataset is in. If not specified, Dataset will appear at the root level.",
  ).nullish(),
});

const DatasetDebugResourceInput = z.object({
  "name": z.string().describe("The resource name.").nullish(),
  "properties": DatasetInput.describe("Dataset properties."),
});

const IntegrationRuntimeReferenceInput = z.object({
  "type": z.string().describe(
    "Type of integration runtime. Known values: IntegrationRuntimeReference.",
  ),
  "referenceName": z.string().describe("Reference integration runtime name."),
  "parameters": z.record(z.string(), z.unknown().nullable()).describe(
    "Arguments for integration runtime.",
  ).nullish(),
});

const LinkedServiceInput = z.looseObject({
  "type": z.string().describe("Type of linked service."),
  "version": z.string().describe("Version of the linked service.").nullish(),
  "connectVia": IntegrationRuntimeReferenceInput.describe(
    "The integration runtime reference.",
  ).nullish(),
  "description": z.string().describe("Linked service description.").nullish(),
  "parameters": z.record(z.string(), ParameterSpecificationInput.nullable())
    .describe("Parameters for linked service.").nullish(),
  "annotations": z.array(z.unknown()).describe(
    "List of tags that can be used for describing the linked service.",
  ).nullish(),
});

const LinkedServiceDebugResourceInput = z.object({
  "name": z.string().describe("The resource name.").nullish(),
  "properties": LinkedServiceInput.describe("Properties of linked service."),
});

const DataFlowStagingInfoInput = z.object({
  "linkedService": LinkedServiceReferenceInput.describe(
    "Staging linked service reference.",
  ).nullish(),
  "folderPath": z.unknown().describe(
    "Folder path for staging blob. Type: string (or Expression with resultType string)",
  ).nullish(),
});

const DataFlowSourceSettingInput = z.looseObject({
  "sourceName": z.string().describe("The data flow source name.").nullish(),
  "rowLimit": z.number().int().describe(
    "Defines the row limit of data flow source in debug.",
  ).nullish(),
});

const DataFlowDebugPackageDebugSettingsInput = z.object({
  "sourceSettings": z.array(DataFlowSourceSettingInput).describe(
    "Source setting for data flow debug.",
  ).nullish(),
  "parameters": z.record(z.string(), z.unknown().nullable()).describe(
    "Data flow parameters.",
  ).nullish(),
  "datasetParameters": z.unknown().describe("Parameters for dataset.")
    .nullish(),
});

const DataFlowDebugCommandPayloadInput = z.object({
  "streamName": z.string().describe(
    "The stream name which is used for preview.",
  ),
  "rowLimits": z.number().int().describe("Row limits for preview response.")
    .nullish(),
  "columns": z.array(z.string()).describe("Array of column names.").nullish(),
  "expression": z.string().describe("The expression which is used for preview.")
    .nullish(),
});

const PipelineRunQueryFilterInput = z.object({
  "operand": z.string().describe(
    "Parameter name to be used for filter. Known values: PipelineName, Status, RunStart, RunEnd.",
  ),
  "operator": z.string().describe(
    "Operator to be used for filter. Known values: Equals, NotEquals, In, NotIn.",
  ),
  "values": z.array(z.string()).describe("List of filter values."),
});

const PipelineRunQueryOrderByInput = z.object({
  "orderBy": z.string().describe(
    "Parameter name to be used for order by. Known values: RunStart, RunEnd.",
  ),
  "order": z.string().describe(
    "Sorting order of the parameter. Known values: ASC, DESC.",
  ),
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

const PurviewConfiguration = z.looseObject({
  "purviewResourceId": z.string().describe("Purview resource id.").nullish(),
});

const FactoryRepoConfiguration = z.looseObject({
  "type": z.string().describe("Type of repo configuration.").nullish(),
  "accountName": z.string().describe("Account name.").nullish(),
  "repositoryName": z.string().describe("Repository name.").nullish(),
  "collaborationBranch": z.string().describe("Collaboration branch.").nullish(),
  "rootFolder": z.string().describe("Root folder.").nullish(),
  "lastCommitId": z.string().describe("Last commit id.").nullish(),
  "disablePublish": z.boolean().describe(
    "Disable manual publish operation in ADF studio to favor automated publish.",
  ).nullish(),
});

const GlobalParameterSpecification = z.looseObject({
  "type": z.string().describe("Global Parameter type.").nullish(),
  "value": z.unknown().describe("Value of parameter.").nullish(),
});

const CMKIdentityDefinition = z.looseObject({
  "userAssignedIdentity": z.string().describe(
    "The resource id of the user assigned identity to authenticate to customer's key vault.",
  ).nullish(),
});

const EncryptionConfiguration = z.looseObject({
  "keyName": z.string().describe(
    "The name of the key in Azure Key Vault to use as Customer Managed Key.",
  ).nullish(),
  "vaultBaseUrl": z.string().describe(
    "The url of the Azure Key Vault used for CMK.",
  ).nullish(),
  "keyVersion": z.string().describe(
    "The version of the key used for CMK. If not provided, latest version will be used.",
  ).nullish(),
  "identity": CMKIdentityDefinition.describe(
    "User assigned identity to use to authenticate to customer's key vault. If not provided Managed Service Identity will be used.",
  ).nullish(),
});

const FactoryProperties = z.looseObject({
  "provisioningState": z.string().describe(
    "Factory provisioning state, example Succeeded.",
  ).nullish(),
  "createTime": z.string().describe(
    "Time the factory was created in ISO8601 format.",
  ).nullish(),
  "version": z.string().describe("Version of the factory.").nullish(),
  "purviewConfiguration": PurviewConfiguration.describe(
    "Purview information of the factory.",
  ).nullish(),
  "repoConfiguration": FactoryRepoConfiguration.describe(
    "Git repo information of the factory.",
  ).nullish(),
  "globalParameters": z.record(
    z.string(),
    GlobalParameterSpecification.nullable(),
  ).describe("List of parameters for factory.").nullish(),
  "encryption": EncryptionConfiguration.describe(
    "Properties to enable Customer Managed Key for the factory.",
  ).nullish(),
  "publicNetworkAccess": z.string().describe(
    "Whether or not public network access is allowed for the data factory.",
  ).nullish(),
});

const FactoryIdentity = z.looseObject({
  "type": z.string().describe("The identity type.").nullish(),
  "principalId": z.string().describe("The principal id of the identity.")
    .nullish(),
  "tenantId": z.string().describe("The client tenant id of the identity.")
    .nullish(),
  "userAssignedIdentities": z.record(z.string(), z.unknown().nullable())
    .describe("List of user assigned identities for the factory.").nullish(),
});

const Factory = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The factory name.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": FactoryProperties.describe("Properties of the factory.")
    .nullish(),
  "identity": FactoryIdentity.describe(
    "Managed service identity of the factory.",
  ).nullish(),
  "location": z.string().describe("The resource location.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "The resource tags.",
  ).nullish(),
  "eTag": z.string().describe(
    "If eTag is provided in the response body, it may also be provided as a header per the normal etag convention.  Entity tags are used for comparing two or more entities from the same requested resource. HTTP/1.1 uses entity tags in the etag (section 14.19), If-Match (section 14.24), If-None-Match (section 14.26), and If-Range (section 14.27) header fields.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": FactoryPropertiesCreate.nullish(),
  "identity": FactoryIdentityCreate.nullish(),
  "location": z.string().nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "identity": FactoryIdentityUpdate.nullish(),
  "properties": FactoryUpdatePropertiesUpdate.nullish(),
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
  "subscriptionId": z.string().describe(
    "Subscription ID; defaults to AZURE_SUBSCRIPTION_ID.",
  ).optional(),
  "resourceGroupName": z.string().describe("Path parameter resourceGroupName.")
    .optional(),
  "name": z.string().describe(
    "Name of the factory (path parameter factoryName).",
  ).optional(),
  "properties": z.object({
    "purviewConfiguration": PurviewConfigurationInput.describe(
      "Purview information of the factory.",
    ).nullish(),
    "repoConfiguration": z.looseObject({
      "type": z.union([
        z.string(),
        z.literal("FactoryVSTSConfiguration"),
        z.literal("FactoryGitHubConfiguration"),
      ]).describe("Type of repo configuration.").nullish(),
      "accountName": z.string().describe("Account name.").nullish(),
      "repositoryName": z.string().describe("Repository name.").nullish(),
      "collaborationBranch": z.string().describe("Collaboration branch.")
        .nullish(),
      "rootFolder": z.string().describe("Root folder.").nullish(),
      "lastCommitId": z.string().describe("Last commit id.").nullish(),
      "disablePublish": z.boolean().describe(
        "Disable manual publish operation in ADF studio to favor automated publish.",
      ).nullish(),
      "projectName": z.string().describe("VSTS project name.").nullish(),
      "tenantId": z.string().describe("VSTS tenant id.").nullish(),
      "hostName": z.string().describe(
        "GitHub Enterprise host name. For example: `https://github.mydomain.com`",
      ).nullish(),
      "clientId": z.string().describe("GitHub bring your own app client id.")
        .nullish(),
      "clientSecret": GitHubClientSecretInput.describe(
        "GitHub bring your own app client secret information.",
      ).nullish(),
    }).describe("Git repo information of the factory.").nullish(),
    "globalParameters": z.record(
      z.string(),
      GlobalParameterSpecificationInput.nullable(),
    ).describe("List of parameters for factory.").nullish(),
    "encryption": EncryptionConfigurationInput.describe(
      "Properties to enable Customer Managed Key for the factory.",
    ).nullish(),
    "publicNetworkAccess": z.string().describe(
      "Whether or not public network access is allowed for the data factory. Known values: Enabled, Disabled.",
    ).nullish(),
  }).describe("Properties of the factory.").nullish(),
  "identity": FactoryIdentityInput.describe(
    "Managed service identity of the factory.",
  ).nullish(),
  "location": z.string().describe(
    "The resource location. Set at create; cannot change.",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "The resource tags.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.DataFactory/factories. Registered at `@swamp/azure/datafactory/factory`. */
export const model = {
  type: "@swamp/azure/datafactory/factory",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, name, properties, identity, location, tags",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.19.1",
      description: "Methods added: pipelineRunsQueryByFactory",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.21.1",
      description: "The shared library changed; the model itself is unchanged",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.21.2",
      description: "Methods added: cancelPipelineRun",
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
    state: {
      description: "Microsoft.DataFactory/factories as last read from Azure",
      schema: Factory,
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
      description: "A factory found by list, named from its ARM ID",
      schema: Factory,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
    secretResult: {
      description:
        "Response body of an action that can return secrets; stored in a vault",
      schema: z.looseObject({}),
      sensitiveOutput: true,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the factory, or converge it to the definition (PUT is idempotent).",
      arguments: z.object({
        "if-match": z.string().describe(
          "ETag of the factory entity. Should only be specified for update, for which it should match existing entity or can be * for unconditional update.",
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
      description: "Gets a factory.",
      arguments: z.object({
        "if-none-match": z.string().describe(
          "ETag of the factory entity. Should only be specified for get. If the ETag matches the existing entity tag, or if * was provided, then no content will be returned.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the factory is gone.",
      arguments: z.object({
        "if-none-match": z.string().describe(
          "ETag of the factory entity. Should only be specified for get. If the ETag matches the existing entity tag, or if * was provided, then no content will be returned.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Updates a factory.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes a factory.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List factory resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, list.",
      arguments: z.object({
        listOperation: z.enum(["listByResourceGroup", "list"]).default(
          "listByResourceGroup",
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
    "getGitHubAccessToken": {
      description: "Get GitHub Access Token.",
      arguments: z.object({
        "gitHubAccessCode": z.string().describe("GitHub access code.")
          .nullish(),
        "gitHubClientId": z.string().describe("GitHub application client ID.")
          .nullish(),
        "gitHubClientSecret": GitHubClientSecretInput.describe(
          "GitHub bring your own app client secret information.",
        ).nullish(),
        "gitHubAccessTokenBaseUrl": z.string().describe(
          "GitHub access token base URL.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getGitHubAccessToken"],
          "getGitHubAccessToken",
          args,
          false,
          "secretResult",
        ),
    },
    "getDataPlaneAccess": {
      description: "Get Data Plane access.",
      arguments: z.object({
        "permissions": z.string().describe(
          "The string with permissions for Data Plane access. Currently only 'r' is supported which grants read only access.",
        ).nullish(),
        "accessResourcePath": z.string().describe(
          "The resource path to get access relative to factory. Currently only empty string is supported which corresponds to the factory resource.",
        ).nullish(),
        "profileName": z.string().describe(
          "The name of the profile. Currently only the default is supported. The default value is DefaultProfile.",
        ).nullish(),
        "startTime": z.string().describe(
          "Start time for the token. If not specified the current time will be used.",
        ).nullish(),
        "expireTime": z.string().describe(
          "Expiration time for the token. Maximum duration for the token is eight hours and by default the token will expire in eight hours.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getDataPlaneAccess"],
          "getDataPlaneAccess",
          args,
          false,
        ),
    },
    "getFeatureValueByFactory": {
      description: "Get exposure control feature for specific factory.",
      arguments: z.object({
        "featureName": z.string().describe("The feature name.").nullish(),
        "featureType": z.string().describe("The feature type.").nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getFeatureValueByFactory"],
          "getFeatureValueByFactory",
          args,
          false,
        ),
    },
    "queryFeatureValuesByFactory": {
      description:
        "Get list of exposure control features for specific factory.",
      arguments: z.object({
        "exposureControlRequests": z.array(ExposureControlRequestInput)
          .describe("List of exposure control features.").nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["queryFeatureValuesByFactory"],
          "queryFeatureValuesByFactory",
          args,
          true,
        ),
    },
    "queryByFactory": {
      description:
        "Query pipeline runs in the factory based on input filter conditions.",
      arguments: z.object({
        "continuationToken": z.string().describe(
          "The continuation token for getting the next page of results. Null for first page.",
        ).nullish(),
        "lastUpdatedAfter": z.string().describe(
          "The time at or after which the run event was updated in 'ISO 8601' format.",
        ).nullish(),
        "lastUpdatedBefore": z.string().describe(
          "The time at or before which the run event was updated in 'ISO 8601' format.",
        ).nullish(),
        "filters": z.array(RunQueryFilterInput).describe("List of filters.")
          .nullish(),
        "orderBy": z.array(RunQueryOrderByInput).describe(
          "List of OrderBy option.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["queryByFactory"],
          "queryByFactory",
          args,
          true,
        ),
    },
    "pipelineRunsGet": {
      description: "Get a pipeline run by its run ID.",
      arguments: z.object({
        "runId": z.string().describe("Path parameter runId."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["pipelineRunsGet"],
          "pipelineRunsGet",
          args,
          false,
        ),
    },
    "cancel": {
      description: "Cancel a pipeline run by its run ID.",
      arguments: z.object({
        "runId": z.string().describe("Path parameter runId."),
        "isRecursive": z.boolean().describe(
          "If true, cancel all the Child pipelines that are triggered by the current pipeline.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["cancel"], "cancel", args, true),
    },
    "queryByPipelineRun": {
      description: "Query activity runs based on input filter conditions.",
      arguments: z.object({
        "runId": z.string().describe("Path parameter runId."),
        "continuationToken": z.string().describe(
          "The continuation token for getting the next page of results. Null for first page.",
        ).nullish(),
        "lastUpdatedAfter": z.string().describe(
          "The time at or after which the run event was updated in 'ISO 8601' format.",
        ).nullish(),
        "lastUpdatedBefore": z.string().describe(
          "The time at or before which the run event was updated in 'ISO 8601' format.",
        ).nullish(),
        "filters": z.array(RunQueryFilterInput).describe("List of filters.")
          .nullish(),
        "orderBy": z.array(RunQueryOrderByInput).describe(
          "List of OrderBy option.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["queryByPipelineRun"],
          "queryByPipelineRun",
          args,
          true,
        ),
    },
    "triggersQueryByFactory": {
      description: "Query triggers.",
      arguments: z.object({
        "continuationToken": z.string().describe(
          "The continuation token for getting the next page of results. Null for first page.",
        ).nullish(),
        "parentTriggerName": z.string().describe(
          "The name of the parent TumblingWindowTrigger to get the child rerun triggers",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["triggersQueryByFactory"],
          "triggersQueryByFactory",
          args,
          true,
        ),
    },
    "triggerRunsQueryByFactory": {
      description: "Query trigger runs.",
      arguments: z.object({
        "continuationToken": z.string().describe(
          "The continuation token for getting the next page of results. Null for first page.",
        ).nullish(),
        "lastUpdatedAfter": z.string().describe(
          "The time at or after which the run event was updated in 'ISO 8601' format.",
        ).nullish(),
        "lastUpdatedBefore": z.string().describe(
          "The time at or before which the run event was updated in 'ISO 8601' format.",
        ).nullish(),
        "filters": z.array(RunQueryFilterInput).describe("List of filters.")
          .nullish(),
        "orderBy": z.array(RunQueryOrderByInput).describe(
          "List of OrderBy option.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["triggerRunsQueryByFactory"],
          "triggerRunsQueryByFactory",
          args,
          true,
        ),
    },
    "factoriesCreate": {
      description: "Creates a data flow debug session.",
      arguments: z.object({
        "computeType": z.string().describe(
          "Compute type of the cluster. The value will be overwritten by the same setting in integration runtime if provided.",
        ).nullish(),
        "coreCount": z.number().int().describe(
          "Core count of the cluster. The value will be overwritten by the same setting in integration runtime if provided.",
        ).nullish(),
        "timeToLive": z.number().int().describe(
          "Time to live setting of the cluster in minutes.",
        ).nullish(),
        "integrationRuntime": IntegrationRuntimeDebugResourceInput.describe(
          "Set to use integration runtime setting for data flow debug session.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["factoriesCreate"],
          "factoriesCreate",
          args,
          true,
        ),
    },
    "dataFlowDebugSessionQueryByFactory": {
      description: "Query all active data flow debug sessions.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["dataFlowDebugSessionQueryByFactory"],
          "dataFlowDebugSessionQueryByFactory",
          args,
          true,
        ),
    },
    "addDataFlow": {
      description: "Add a data flow into debug session.",
      arguments: z.object({
        "sessionId": z.string().describe("The ID of data flow debug session.")
          .nullish(),
        "dataFlow": DataFlowDebugResourceInput.describe("Data flow instance.")
          .nullish(),
        "dataFlows": z.array(DataFlowDebugResourceInput).describe(
          "List of Data flows",
        ).nullish(),
        "datasets": z.array(DatasetDebugResourceInput).describe(
          "List of datasets.",
        ).nullish(),
        "linkedServices": z.array(LinkedServiceDebugResourceInput).describe(
          "List of linked services.",
        ).nullish(),
        "staging": DataFlowStagingInfoInput.describe(
          "Staging info for debug session.",
        ).nullish(),
        "debugSettings": DataFlowDebugPackageDebugSettingsInput.describe(
          "Data flow debug settings.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["addDataFlow"],
          "addDataFlow",
          args,
          true,
        ),
    },
    "dataFlowDebugSessionDelete": {
      description: "Deletes a data flow debug session.",
      arguments: z.object({
        "sessionId": z.string().describe("The ID of data flow debug session.")
          .nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["dataFlowDebugSessionDelete"],
          "dataFlowDebugSessionDelete",
          args,
          true,
        ),
    },
    "executeCommand": {
      description: "Execute a data flow debug command.",
      arguments: z.object({
        "sessionId": z.string().describe("The ID of data flow debug session.")
          .nullish(),
        "command": z.string().describe(
          "The command type. Known values: executePreviewQuery, executeStatisticsQuery, executeExpressionQuery.",
        ).nullish(),
        "commandPayload": DataFlowDebugCommandPayloadInput.describe(
          "The command payload object.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["executeCommand"],
          "executeCommand",
          args,
          true,
        ),
    },
    "privateLinkResourcesGet": {
      description: "Gets the private link resources",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["privateLinkResourcesGet"],
          "privateLinkResourcesGet",
          args,
          false,
        ),
    },
    "pipelineRunsQueryByFactory": {
      description:
        "Query pipeline runs in the factory based on input filter conditions.",
      arguments: z.object({
        "continuationToken": z.string().describe(
          "The continuation token for getting the next page of results. Null for first page.",
        ).nullish(),
        "lastUpdatedAfter": z.string().describe(
          "The time at or after which the pipeline run event was updated in 'ISO 8601' format.",
        ).nullish(),
        "lastUpdatedBefore": z.string().describe(
          "The time at or before which the pipeline run event was updated in 'ISO 8601' format.",
        ).nullish(),
        "filters": z.array(PipelineRunQueryFilterInput).describe(
          "List of filters.",
        ).nullish(),
        "orderBy": z.array(PipelineRunQueryOrderByInput).describe(
          "List of OrderBy option.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["pipelineRunsQueryByFactory"],
          "pipelineRunsQueryByFactory",
          args,
          true,
        ),
    },
    "cancelPipelineRun": {
      description: "Cancel a pipeline run by its run ID.",
      arguments: z.object({
        "runId": z.string().describe("Path parameter runId."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["cancelPipelineRun"],
          "cancelPipelineRun",
          args,
          true,
        ),
    },
  },
};
