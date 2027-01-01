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

// Auto-generated extension model for @swamp/azure/hdinsight/cluster
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.HDInsight/clusters.
 *
 * The HDInsight cluster.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HDInsight/clusters/{clusterName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-01-15-preview",
      "2024-08-01-preview",
      "2023-08-15-preview",
      "2023-04-15-preview",
      "2021-06-01",
      "2018-06-01-preview",
      "2015-03-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HDInsight/clusters/{clusterName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-01-15-preview",
      "2024-08-01-preview",
      "2023-08-15-preview",
      "2023-04-15-preview",
      "2021-06-01",
      "2018-06-01-preview",
      "2015-03-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HDInsight/clusters/{clusterName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-01-15-preview",
      "2024-08-01-preview",
      "2023-08-15-preview",
      "2023-04-15-preview",
      "2021-06-01",
      "2018-06-01-preview",
      "2015-03-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HDInsight/clusters/{clusterName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2025-01-15-preview",
      "2024-08-01-preview",
      "2023-08-15-preview",
      "2023-04-15-preview",
      "2021-06-01",
      "2018-06-01-preview",
      "2015-03-01-preview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HDInsight/clusters",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-01-15-preview",
      "2024-08-01-preview",
      "2023-08-15-preview",
      "2023-04-15-preview",
      "2021-06-01",
      "2018-06-01-preview",
      "2015-03-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.HDInsight/clusters",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-01-15-preview",
      "2024-08-01-preview",
      "2023-08-15-preview",
      "2023-04-15-preview",
      "2021-06-01",
      "2018-06-01-preview",
      "2015-03-01-preview",
    ],
  },
  "resize": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HDInsight/clusters/{clusterName}/roles/{roleName}/resize",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "targetInstanceCount",
        "wire": "targetInstanceCount",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2025-01-15-preview",
      "2024-08-01-preview",
      "2023-08-15-preview",
      "2023-04-15-preview",
      "2021-06-01",
      "2018-06-01-preview",
      "2015-03-01-preview",
    ],
    "pathArgs": {
      "roleName": "roleName",
    },
  },
  "updateAutoScaleConfiguration": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HDInsight/clusters/{clusterName}/roles/{roleName}/autoscale",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "autoscale",
        "wire": "autoscale",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2025-01-15-preview",
      "2024-08-01-preview",
      "2023-08-15-preview",
      "2023-04-15-preview",
      "2021-06-01",
      "2018-06-01-preview",
      "2015-03-01-preview",
    ],
    "pathArgs": {
      "roleName": "roleName",
    },
  },
  "rotateDiskEncryptionKey": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HDInsight/clusters/{clusterName}/rotatediskencryptionkey",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "vaultUri",
        "wire": "vaultUri",
      },
      {
        "arg": "keyName",
        "wire": "keyName",
      },
      {
        "arg": "keyVersion",
        "wire": "keyVersion",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2025-01-15-preview",
      "2024-08-01-preview",
      "2023-08-15-preview",
      "2023-04-15-preview",
      "2021-06-01",
      "2018-06-01-preview",
      "2015-03-01-preview",
    ],
  },
  "getGatewaySettings": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HDInsight/clusters/{clusterName}/getGatewaySettings",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-01-15-preview",
      "2024-08-01-preview",
      "2023-08-15-preview",
      "2023-04-15-preview",
      "2021-06-01",
      "2018-06-01-preview",
      "2015-03-01-preview",
    ],
  },
  "updateGatewaySettings": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HDInsight/clusters/{clusterName}/updateGatewaySettings",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "restAuthCredential.isEnabled",
        "wire": "restAuthCredential.isEnabled",
      },
      {
        "arg": "restAuthCredential.username",
        "wire": "restAuthCredential.username",
      },
      {
        "arg": "restAuthCredential.password",
        "wire": "restAuthCredential.password",
      },
      {
        "arg": "restAuthEntraUsers",
        "wire": "restAuthEntraUsers",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2025-01-15-preview",
      "2024-08-01-preview",
      "2023-08-15-preview",
      "2023-04-15-preview",
      "2021-06-01",
      "2018-06-01-preview",
      "2015-03-01-preview",
    ],
  },
  "updateIdentityCertificate": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HDInsight/clusters/{clusterName}/updateClusterIdentityCertificate",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "applicationId",
        "wire": "applicationId",
      },
      {
        "arg": "certificate",
        "wire": "certificate",
      },
      {
        "arg": "certificatePassword",
        "wire": "certificatePassword",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2025-01-15-preview",
      "2024-08-01-preview",
      "2023-08-15-preview",
      "2023-04-15-preview",
      "2021-06-01",
      "2018-06-01-preview",
      "2015-03-01-preview",
    ],
  },
  "executeScriptActions": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HDInsight/clusters/{clusterName}/executeScriptActions",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "scriptActions",
        "wire": "scriptActions",
      },
      {
        "arg": "persistOnSuccess",
        "wire": "persistOnSuccess",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2025-01-15-preview",
      "2024-08-01-preview",
      "2023-08-15-preview",
      "2023-04-15-preview",
      "2021-06-01",
      "2018-06-01-preview",
      "2015-03-01-preview",
    ],
  },
  "configurationsList": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HDInsight/clusters/{clusterName}/configurations",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-01-15-preview",
      "2024-08-01-preview",
      "2023-08-15-preview",
      "2023-04-15-preview",
      "2021-06-01",
      "2018-06-01-preview",
      "2015-03-01-preview",
    ],
  },
  "enableMonitoring": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HDInsight/clusters/{clusterName}/extensions/clustermonitoring",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "workspaceId",
        "wire": "workspaceId",
      },
      {
        "arg": "primaryKey",
        "wire": "primaryKey",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2025-01-15-preview",
      "2024-08-01-preview",
      "2023-08-15-preview",
      "2023-04-15-preview",
      "2021-06-01",
      "2018-06-01-preview",
      "2015-03-01-preview",
    ],
  },
  "getMonitoringStatus": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HDInsight/clusters/{clusterName}/extensions/clustermonitoring",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-01-15-preview",
      "2024-08-01-preview",
      "2023-08-15-preview",
      "2023-04-15-preview",
      "2021-06-01",
      "2018-06-01-preview",
      "2015-03-01-preview",
    ],
  },
  "disableMonitoring": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HDInsight/clusters/{clusterName}/extensions/clustermonitoring",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2025-01-15-preview",
      "2024-08-01-preview",
      "2023-08-15-preview",
      "2023-04-15-preview",
      "2021-06-01",
      "2018-06-01-preview",
      "2015-03-01-preview",
    ],
  },
  "enableAzureMonitor": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HDInsight/clusters/{clusterName}/extensions/azureMonitor",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "workspaceId",
        "wire": "workspaceId",
      },
      {
        "arg": "primaryKey",
        "wire": "primaryKey",
      },
      {
        "arg": "selectedConfigurations",
        "wire": "selectedConfigurations",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2025-01-15-preview",
      "2024-08-01-preview",
      "2023-08-15-preview",
      "2023-04-15-preview",
      "2021-06-01",
      "2018-06-01-preview",
      "2015-03-01-preview",
    ],
  },
  "getAzureMonitorStatus": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HDInsight/clusters/{clusterName}/extensions/azureMonitor",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-01-15-preview",
      "2024-08-01-preview",
      "2023-08-15-preview",
      "2023-04-15-preview",
      "2021-06-01",
      "2018-06-01-preview",
      "2015-03-01-preview",
    ],
  },
  "disableAzureMonitor": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HDInsight/clusters/{clusterName}/extensions/azureMonitor",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2025-01-15-preview",
      "2024-08-01-preview",
      "2023-08-15-preview",
      "2023-04-15-preview",
      "2021-06-01",
      "2018-06-01-preview",
      "2015-03-01-preview",
    ],
  },
  "enableAzureMonitorAgent": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HDInsight/clusters/{clusterName}/extensions/azureMonitorAgent",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "workspaceId",
        "wire": "workspaceId",
      },
      {
        "arg": "primaryKey",
        "wire": "primaryKey",
      },
      {
        "arg": "selectedConfigurations",
        "wire": "selectedConfigurations",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2025-01-15-preview",
      "2024-08-01-preview",
    ],
  },
  "getAzureMonitorAgentStatus": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HDInsight/clusters/{clusterName}/extensions/azureMonitorAgent",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-01-15-preview",
      "2024-08-01-preview",
    ],
  },
  "disableAzureMonitorAgent": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HDInsight/clusters/{clusterName}/extensions/azureMonitorAgent",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2025-01-15-preview",
      "2024-08-01-preview",
    ],
  },
  "listByCluster": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HDInsight/clusters/{clusterName}/scriptActions",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-01-15-preview",
      "2024-08-01-preview",
      "2023-08-15-preview",
      "2023-04-15-preview",
      "2021-06-01",
      "2018-06-01-preview",
      "2015-03-01-preview",
    ],
  },
  "scriptExecutionHistoryListByCluster": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HDInsight/clusters/{clusterName}/scriptExecutionHistory",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-01-15-preview",
      "2024-08-01-preview",
      "2023-08-15-preview",
      "2023-04-15-preview",
      "2021-06-01",
      "2018-06-01-preview",
      "2015-03-01-preview",
    ],
  },
  "promote": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HDInsight/clusters/{clusterName}/scriptExecutionHistory/{scriptExecutionId}/promote",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2025-01-15-preview",
      "2024-08-01-preview",
      "2023-08-15-preview",
      "2023-04-15-preview",
      "2021-06-01",
      "2018-06-01-preview",
      "2015-03-01-preview",
    ],
    "pathArgs": {
      "scriptExecutionId": "scriptExecutionId",
    },
  },
  "listHosts": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HDInsight/clusters/{clusterName}/listHosts",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-01-15-preview",
      "2024-08-01-preview",
      "2023-08-15-preview",
      "2023-04-15-preview",
      "2021-06-01",
      "2018-06-01-preview",
      "2015-03-01-preview",
    ],
  },
  "restartHosts": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HDInsight/clusters/{clusterName}/restartHosts",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": "body",
    "returnsBody": false,
    "versions": [
      "2025-01-15-preview",
      "2024-08-01-preview",
      "2023-08-15-preview",
      "2023-04-15-preview",
      "2021-06-01",
      "2018-06-01-preview",
      "2015-03-01-preview",
    ],
  },
  "scriptActionsDelete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HDInsight/clusters/{clusterName}/scriptActions/{scriptName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2025-01-15-preview",
      "2024-08-01-preview",
      "2023-08-15-preview",
      "2023-04-15-preview",
      "2021-06-01",
      "2018-06-01-preview",
      "2015-03-01-preview",
    ],
    "pathArgs": {
      "scriptName": "scriptName",
    },
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.HDInsight",
    "resourceType": "clusters",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HDInsight/clusters/{clusterName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "clusterName": "name",
    },
    "knownApiVersions": [
      "2025-01-15-preview",
      "2024-08-01-preview",
      "2023-08-15-preview",
      "2023-04-15-preview",
      "2021-06-01",
      "2018-06-01-preview",
      "2015-03-01-preview",
    ],
    "fieldVersions": [
      [
        "location",
        "2021-06-01",
        null,
      ],
      [
        "tags",
        "2021-06-01",
        null,
      ],
      [
        "zones",
        "2021-06-01",
        null,
      ],
      [
        "properties",
        "2021-06-01",
        null,
      ],
      [
        "properties.clusterVersion",
        "2021-06-01",
        null,
      ],
      [
        "properties.osType",
        "2021-06-01",
        null,
      ],
      [
        "properties.tier",
        "2021-06-01",
        null,
      ],
      [
        "properties.clusterDefinition",
        "2021-06-01",
        null,
      ],
      [
        "properties.clusterDefinition.blueprint",
        "2021-06-01",
        null,
      ],
      [
        "properties.clusterDefinition.kind",
        "2021-06-01",
        null,
      ],
      [
        "properties.clusterDefinition.componentVersion",
        "2021-06-01",
        null,
      ],
      [
        "properties.clusterDefinition.configurations",
        "2021-06-01",
        null,
      ],
      [
        "properties.kafkaRestProperties",
        "2021-06-01",
        null,
      ],
      [
        "properties.kafkaRestProperties.clientGroupInfo",
        "2021-06-01",
        null,
      ],
      [
        "properties.kafkaRestProperties.clientGroupInfo.groupName",
        "2021-06-01",
        null,
      ],
      [
        "properties.kafkaRestProperties.clientGroupInfo.groupId",
        "2021-06-01",
        null,
      ],
      [
        "properties.kafkaRestProperties.configurationOverride",
        "2021-06-01",
        null,
      ],
      [
        "properties.securityProfile",
        "2021-06-01",
        null,
      ],
      [
        "properties.securityProfile.directoryType",
        "2021-06-01",
        null,
      ],
      [
        "properties.securityProfile.domain",
        "2021-06-01",
        null,
      ],
      [
        "properties.securityProfile.organizationalUnitDN",
        "2021-06-01",
        null,
      ],
      [
        "properties.securityProfile.ldapsUrls",
        "2021-06-01",
        null,
      ],
      [
        "properties.securityProfile.domainUsername",
        "2021-06-01",
        null,
      ],
      [
        "properties.securityProfile.domainUserPassword",
        "2021-06-01",
        null,
      ],
      [
        "properties.securityProfile.clusterUsersGroupDNs",
        "2021-06-01",
        null,
      ],
      [
        "properties.securityProfile.aaddsResourceId",
        "2021-06-01",
        null,
      ],
      [
        "properties.securityProfile.msiResourceId",
        "2021-06-01",
        null,
      ],
      [
        "properties.computeProfile",
        "2021-06-01",
        null,
      ],
      [
        "properties.computeProfile.roles",
        "2021-06-01",
        null,
      ],
      [
        "properties.computeProfile.roles[].name",
        "2021-06-01",
        null,
      ],
      [
        "properties.computeProfile.roles[].minInstanceCount",
        "2021-06-01",
        null,
      ],
      [
        "properties.computeProfile.roles[].targetInstanceCount",
        "2021-06-01",
        null,
      ],
      [
        "properties.computeProfile.roles[].VMGroupName",
        "2021-06-01",
        null,
      ],
      [
        "properties.computeProfile.roles[].autoscale",
        "2021-06-01",
        null,
      ],
      [
        "properties.computeProfile.roles[].autoscale.capacity",
        "2021-06-01",
        null,
      ],
      [
        "properties.computeProfile.roles[].autoscale.capacity.minInstanceCount",
        "2021-06-01",
        null,
      ],
      [
        "properties.computeProfile.roles[].autoscale.capacity.maxInstanceCount",
        "2021-06-01",
        null,
      ],
      [
        "properties.computeProfile.roles[].autoscale.recurrence",
        "2021-06-01",
        null,
      ],
      [
        "properties.computeProfile.roles[].autoscale.recurrence.timeZone",
        "2021-06-01",
        null,
      ],
      [
        "properties.computeProfile.roles[].autoscale.recurrence.schedule",
        "2021-06-01",
        null,
      ],
      [
        "properties.computeProfile.roles[].autoscale.recurrence.schedule[].days",
        "2021-06-01",
        null,
      ],
      [
        "properties.computeProfile.roles[].autoscale.recurrence.schedule[].timeAndCapacity",
        "2021-06-01",
        null,
      ],
      [
        "properties.computeProfile.roles[].autoscale.recurrence.schedule[].timeAndCapacity.time",
        "2021-06-01",
        null,
      ],
      [
        "properties.computeProfile.roles[].autoscale.recurrence.schedule[].timeAndCapacity.minInstanceCount",
        "2021-06-01",
        null,
      ],
      [
        "properties.computeProfile.roles[].autoscale.recurrence.schedule[].timeAndCapacity.maxInstanceCount",
        "2021-06-01",
        null,
      ],
      [
        "properties.computeProfile.roles[].hardwareProfile",
        "2021-06-01",
        null,
      ],
      [
        "properties.computeProfile.roles[].hardwareProfile.vmSize",
        "2021-06-01",
        null,
      ],
      [
        "properties.computeProfile.roles[].osProfile",
        "2021-06-01",
        null,
      ],
      [
        "properties.computeProfile.roles[].osProfile.linuxOperatingSystemProfile",
        "2021-06-01",
        null,
      ],
      [
        "properties.computeProfile.roles[].osProfile.linuxOperatingSystemProfile.username",
        "2021-06-01",
        null,
      ],
      [
        "properties.computeProfile.roles[].osProfile.linuxOperatingSystemProfile.password",
        "2021-06-01",
        null,
      ],
      [
        "properties.computeProfile.roles[].osProfile.linuxOperatingSystemProfile.sshProfile",
        "2021-06-01",
        null,
      ],
      [
        "properties.computeProfile.roles[].osProfile.linuxOperatingSystemProfile.sshProfile.publicKeys",
        "2021-06-01",
        null,
      ],
      [
        "properties.computeProfile.roles[].osProfile.linuxOperatingSystemProfile.sshProfile.publicKeys[].certificateData",
        "2021-06-01",
        null,
      ],
      [
        "properties.computeProfile.roles[].virtualNetworkProfile",
        "2021-06-01",
        null,
      ],
      [
        "properties.computeProfile.roles[].virtualNetworkProfile.id",
        "2021-06-01",
        null,
      ],
      [
        "properties.computeProfile.roles[].virtualNetworkProfile.subnet",
        "2021-06-01",
        null,
      ],
      [
        "properties.computeProfile.roles[].dataDisksGroups",
        "2021-06-01",
        null,
      ],
      [
        "properties.computeProfile.roles[].dataDisksGroups[].disksPerNode",
        "2021-06-01",
        null,
      ],
      [
        "properties.computeProfile.roles[].scriptActions",
        "2021-06-01",
        null,
      ],
      [
        "properties.computeProfile.roles[].scriptActions[].name",
        "2021-06-01",
        null,
      ],
      [
        "properties.computeProfile.roles[].scriptActions[].uri",
        "2021-06-01",
        null,
      ],
      [
        "properties.computeProfile.roles[].scriptActions[].parameters",
        "2021-06-01",
        null,
      ],
      [
        "properties.computeProfile.roles[].encryptDataDisks",
        "2021-06-01",
        null,
      ],
      [
        "properties.storageProfile",
        "2021-06-01",
        null,
      ],
      [
        "properties.storageProfile.storageaccounts",
        "2021-06-01",
        null,
      ],
      [
        "properties.storageProfile.storageaccounts[].name",
        "2021-06-01",
        null,
      ],
      [
        "properties.storageProfile.storageaccounts[].isDefault",
        "2021-06-01",
        null,
      ],
      [
        "properties.storageProfile.storageaccounts[].container",
        "2021-06-01",
        null,
      ],
      [
        "properties.storageProfile.storageaccounts[].fileSystem",
        "2021-06-01",
        null,
      ],
      [
        "properties.storageProfile.storageaccounts[].key",
        "2021-06-01",
        null,
      ],
      [
        "properties.storageProfile.storageaccounts[].resourceId",
        "2021-06-01",
        null,
      ],
      [
        "properties.storageProfile.storageaccounts[].msiResourceId",
        "2021-06-01",
        null,
      ],
      [
        "properties.storageProfile.storageaccounts[].saskey",
        "2021-06-01",
        null,
      ],
      [
        "properties.storageProfile.storageaccounts[].fileshare",
        "2021-06-01",
        null,
      ],
      [
        "properties.storageProfile.storageaccounts[].enableSecureChannel",
        "2023-04-15-preview",
        null,
      ],
      [
        "properties.diskEncryptionProperties",
        "2021-06-01",
        null,
      ],
      [
        "properties.diskEncryptionProperties.vaultUri",
        "2021-06-01",
        null,
      ],
      [
        "properties.diskEncryptionProperties.keyName",
        "2021-06-01",
        null,
      ],
      [
        "properties.diskEncryptionProperties.keyVersion",
        "2021-06-01",
        null,
      ],
      [
        "properties.diskEncryptionProperties.encryptionAlgorithm",
        "2021-06-01",
        null,
      ],
      [
        "properties.diskEncryptionProperties.msiResourceId",
        "2021-06-01",
        null,
      ],
      [
        "properties.diskEncryptionProperties.encryptionAtHost",
        "2021-06-01",
        null,
      ],
      [
        "properties.encryptionInTransitProperties",
        "2021-06-01",
        null,
      ],
      [
        "properties.encryptionInTransitProperties.isEncryptionInTransitEnabled",
        "2021-06-01",
        null,
      ],
      [
        "properties.minSupportedTlsVersion",
        "2021-06-01",
        null,
      ],
      [
        "properties.networkProperties",
        "2021-06-01",
        null,
      ],
      [
        "properties.networkProperties.outboundDependenciesManagedType",
        "2023-08-15-preview",
        null,
      ],
      [
        "properties.networkProperties.resourceProviderConnection",
        "2021-06-01",
        null,
      ],
      [
        "properties.networkProperties.privateLink",
        "2021-06-01",
        null,
      ],
      [
        "properties.networkProperties.publicIpTag",
        "2024-08-01-preview",
        null,
      ],
      [
        "properties.networkProperties.publicIpTag.ipTagType",
        "2024-08-01-preview",
        null,
      ],
      [
        "properties.networkProperties.publicIpTag.tag",
        "2024-08-01-preview",
        null,
      ],
      [
        "properties.computeIsolationProperties",
        "2021-06-01",
        null,
      ],
      [
        "properties.computeIsolationProperties.enableComputeIsolation",
        "2021-06-01",
        null,
      ],
      [
        "properties.computeIsolationProperties.hostSku",
        "2021-06-01",
        null,
      ],
      [
        "properties.privateLinkConfigurations",
        "2021-06-01",
        null,
      ],
      [
        "properties.privateLinkConfigurations[].name",
        "2021-06-01",
        null,
      ],
      [
        "properties.privateLinkConfigurations[].properties",
        "2021-06-01",
        null,
      ],
      [
        "properties.privateLinkConfigurations[].properties.groupId",
        "2021-06-01",
        null,
      ],
      [
        "properties.privateLinkConfigurations[].properties.ipConfigurations",
        "2021-06-01",
        null,
      ],
      [
        "properties.privateLinkConfigurations[].properties.ipConfigurations[].name",
        "2021-06-01",
        null,
      ],
      [
        "properties.privateLinkConfigurations[].properties.ipConfigurations[].properties",
        "2021-06-01",
        null,
      ],
      [
        "properties.privateLinkConfigurations[].properties.ipConfigurations[].properties.primary",
        "2021-06-01",
        null,
      ],
      [
        "properties.privateLinkConfigurations[].properties.ipConfigurations[].properties.privateIPAddress",
        "2021-06-01",
        null,
      ],
      [
        "properties.privateLinkConfigurations[].properties.ipConfigurations[].properties.privateIPAllocationMethod",
        "2021-06-01",
        null,
      ],
      [
        "properties.privateLinkConfigurations[].properties.ipConfigurations[].properties.subnet",
        "2021-06-01",
        null,
      ],
      [
        "properties.privateLinkConfigurations[].properties.ipConfigurations[].properties.subnet.id",
        "2021-06-01",
        null,
      ],
      [
        "identity",
        "2021-06-01",
        null,
      ],
      [
        "identity.type",
        "2021-06-01",
        null,
      ],
      [
        "identity.userAssignedIdentities",
        "2021-06-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const ClusterDefinitionInput = z.object({
  "blueprint": z.string().describe("The link to the blueprint.").nullish(),
  "kind": z.string().describe("The type of cluster.").nullish(),
  "componentVersion": z.record(z.string(), z.string().nullable()).describe(
    "The versions of different services in the cluster. Set at create; cannot change.",
  ).nullish(),
  "configurations": z.unknown().meta({ sensitive: true }).describe(
    "The cluster configurations.",
  ).nullish(),
});

const ClientGroupInfoInput = z.object({
  "groupName": z.string().describe("The AAD security group name.").nullish(),
  "groupId": z.string().describe("The AAD security group id.").nullish(),
});

const KafkaRestPropertiesInput = z.object({
  "clientGroupInfo": ClientGroupInfoInput.describe(
    "The information of AAD security group.",
  ).nullish(),
  "configurationOverride": z.record(z.string(), z.string().nullable()).describe(
    "The configurations that need to be overriden.",
  ).nullish(),
});

const SecurityProfileInput = z.object({
  "directoryType": z.string().describe(
    "The directory type. Known values: ActiveDirectory.",
  ).nullish(),
  "domain": z.string().describe("The organization's active directory domain.")
    .nullish(),
  "organizationalUnitDN": z.string().describe(
    "The organizational unit within the Active Directory to place the cluster and service accounts. Set at create; cannot change.",
  ).nullish(),
  "ldapsUrls": z.array(z.string()).describe(
    "The LDAPS protocol URLs to communicate with the Active Directory.",
  ).nullish(),
  "domainUsername": z.string().describe(
    "The domain user account that will have admin privileges on the cluster.",
  ).nullish(),
  "domainUserPassword": z.string().meta({ sensitive: true }).describe(
    "The domain admin password.",
  ).nullish(),
  "clusterUsersGroupDNs": z.array(z.string()).describe(
    "Optional. The Distinguished Names for cluster user groups",
  ).nullish(),
  "aaddsResourceId": z.string().describe(
    "The resource ID of the user's Azure Active Directory Domain Service.",
  ).nullish(),
  "msiResourceId": z.string().describe(
    "User assigned identity that has permissions to read and create cluster-related artifacts in the user's AADDS.",
  ).nullish(),
});

const AutoscaleCapacityInput = z.object({
  "minInstanceCount": z.number().int().describe(
    "The minimum instance count of the cluster",
  ).nullish(),
  "maxInstanceCount": z.number().int().describe(
    "The maximum instance count of the cluster",
  ).nullish(),
});

const AutoscaleTimeAndCapacityInput = z.object({
  "time": z.string().describe("24-hour time in the form xx:xx").nullish(),
  "minInstanceCount": z.number().int().describe(
    "The minimum instance count of the cluster",
  ).nullish(),
  "maxInstanceCount": z.number().int().describe(
    "The maximum instance count of the cluster",
  ).nullish(),
});

const AutoscaleScheduleInput = z.object({
  "days": z.array(z.string()).describe(
    "Days of the week for a schedule-based autoscale rule",
  ).nullish(),
  "timeAndCapacity": AutoscaleTimeAndCapacityInput.describe(
    "Time and capacity for a schedule-based autoscale rule",
  ).nullish(),
});

const AutoscaleRecurrenceInput = z.object({
  "timeZone": z.string().describe(
    "The time zone for the autoscale schedule times",
  ).nullish(),
  "schedule": z.array(AutoscaleScheduleInput).describe(
    "Array of schedule-based autoscale rules",
  ).nullish(),
});

const AutoscaleInput = z.object({
  "capacity": AutoscaleCapacityInput.describe(
    "Parameters for load-based autoscale",
  ).nullish(),
  "recurrence": AutoscaleRecurrenceInput.describe(
    "Parameters for schedule-based autoscale",
  ).nullish(),
});

const HardwareProfileInput = z.object({
  "vmSize": z.string().describe("The size of the VM").nullish(),
});

const SshPublicKeyInput = z.object({
  "certificateData": z.string().describe("The certificate for SSH.").nullish(),
});

const SshProfileInput = z.object({
  "publicKeys": z.array(SshPublicKeyInput).describe(
    "The list of SSH public keys.",
  ).nullish(),
});

const LinuxOperatingSystemProfileInput = z.object({
  "username": z.string().describe("The username.").nullish(),
  "password": z.string().meta({ sensitive: true }).describe("The password.")
    .nullish(),
  "sshProfile": SshProfileInput.describe("The SSH profile.").nullish(),
});

const OsProfileInput = z.object({
  "linuxOperatingSystemProfile": LinuxOperatingSystemProfileInput.describe(
    "The Linux OS profile.",
  ).nullish(),
});

const VirtualNetworkProfileInput = z.object({
  "id": z.string().describe("The ID of the virtual network.").nullish(),
  "subnet": z.string().describe("The name of the subnet.").nullish(),
});

const DataDisksGroupsInput = z.object({
  "disksPerNode": z.number().int().describe("The number of disks per node.")
    .nullish(),
});

const ScriptActionInput = z.object({
  "name": z.string().describe("The name of the script action."),
  "uri": z.string().describe("The URI to the script."),
  "parameters": z.string().describe("The parameters for the script provided."),
});

const RoleInput = z.object({
  "name": z.string().describe("The name of the role.").nullish(),
  "minInstanceCount": z.number().int().meta({ sensitive: true }).describe(
    "The minimum instance count of the cluster.",
  ).nullish(),
  "targetInstanceCount": z.number().int().describe(
    "The instance count of the cluster.",
  ).nullish(),
  "VMGroupName": z.string().describe(
    "The name of the virtual machine group. Set at create; cannot change.",
  ).nullish(),
  "autoscale": AutoscaleInput.describe("The autoscale configurations.")
    .nullish(),
  "hardwareProfile": HardwareProfileInput.describe("The hardware profile.")
    .nullish(),
  "osProfile": OsProfileInput.describe("The operating system profile.")
    .nullish(),
  "virtualNetworkProfile": VirtualNetworkProfileInput.describe(
    "The virtual network profile.",
  ).nullish(),
  "dataDisksGroups": z.array(DataDisksGroupsInput).describe(
    "The data disks groups for the role.",
  ).nullish(),
  "scriptActions": z.array(ScriptActionInput).describe(
    "The list of script actions on the role.",
  ).nullish(),
  "encryptDataDisks": z.boolean().describe(
    "Indicates whether encrypt the data disks.",
  ).nullish(),
});

const ComputeProfileInput = z.object({
  "roles": z.array(RoleInput).describe("The list of roles in the cluster.")
    .nullish(),
});

const StorageAccountInput = z.object({
  "name": z.string().describe("The name of the storage account.").nullish(),
  "isDefault": z.boolean().describe(
    "Whether or not the storage account is the default storage account.",
  ).nullish(),
  "container": z.string().describe(
    "The container in the storage account, only to be specified for WASB storage accounts.",
  ).nullish(),
  "fileSystem": z.string().describe(
    "The filesystem, only to be specified for Azure Data Lake Storage Gen 2.",
  ).nullish(),
  "key": z.string().describe("The storage account access key.").nullish(),
  "resourceId": z.string().describe(
    "The resource ID of storage account, only to be specified for Azure Data Lake Storage Gen 2.",
  ).nullish(),
  "msiResourceId": z.string().describe(
    "The managed identity (MSI) that is allowed to access the storage account, only to be specified for Azure Data Lake Storage Gen 2.",
  ).nullish(),
  "saskey": z.string().describe("The shared access signature key.").nullish(),
  "fileshare": z.string().describe("The file share name.").nullish(),
  "enableSecureChannel": z.boolean().describe(
    "Enable secure channel or not, it's an optional field. Default value is false when cluster version < 5.1 and true when cluster version >= 5.1 ,",
  ).nullish(),
});

const StorageProfileInput = z.object({
  "storageaccounts": z.array(StorageAccountInput).describe(
    "The list of storage accounts in the cluster.",
  ).nullish(),
});

const DiskEncryptionPropertiesInput = z.object({
  "vaultUri": z.string().describe(
    "Base key vault URI where the customers key is located eg. https://myvault.vault.azure.net",
  ).nullish(),
  "keyName": z.string().describe(
    "Key name that is used for enabling disk encryption.",
  ).nullish(),
  "keyVersion": z.string().describe(
    "Specific key version that is used for enabling disk encryption.",
  ).nullish(),
  "encryptionAlgorithm": z.string().describe(
    "Algorithm identifier for encryption, default RSA-OAEP. Known values: RSA-OAEP, RSA-OAEP-256, RSA1_5.",
  ).nullish(),
  "msiResourceId": z.string().describe(
    "Resource ID of Managed Identity that is used to access the key vault.",
  ).nullish(),
  "encryptionAtHost": z.boolean().describe(
    "Indicates whether or not resource disk encryption is enabled.",
  ).nullish(),
});

const EncryptionInTransitPropertiesInput = z.object({
  "isEncryptionInTransitEnabled": z.boolean().describe(
    "Indicates whether or not inter cluster node communication is encrypted in transit.",
  ).nullish(),
});

const IpTagInput = z.object({
  "ipTagType": z.string().describe(
    "Gets or sets the ipTag type: Example FirstPartyUsage.",
  ),
  "tag": z.string().describe(
    "Gets or sets value of the IpTag associated with the public IP. Example HDInsight, SQL, Storage etc",
  ),
});

const NetworkPropertiesInput = z.object({
  "outboundDependenciesManagedType": z.string().describe(
    "A value to describe how the outbound dependencies of a HDInsight cluster are managed. 'Managed' means that the outbound dependencies are managed by the HDInsight service. 'External' means that the outbound dependencies are managed by a customer specific solution. Known values: Managed, External.",
  ).nullish(),
  "resourceProviderConnection": z.string().describe(
    "The direction for the resource provider connection. Known values: Inbound, Outbound.",
  ).nullish(),
  "privateLink": z.string().describe(
    "Indicates whether or not private link is enabled. Known values: Disabled, Enabled.",
  ).nullish(),
  "publicIpTag": IpTagInput.describe(
    "Gets or sets the IP tag for the public IPs created along with the HDInsight Clusters.",
  ).nullish(),
});

const ComputeIsolationPropertiesInput = z.object({
  "enableComputeIsolation": z.boolean().describe(
    "The flag indicates whether enable compute isolation or not.",
  ).nullish(),
  "hostSku": z.string().describe("The host sku.").nullish(),
});

const ResourceIdInput = z.object({
  "id": z.string().describe("The azure resource id.").nullish(),
});

const IPConfigurationPropertiesInput = z.object({
  "primary": z.boolean().describe(
    "Indicates whether this IP configuration is primary for the corresponding NIC.",
  ).nullish(),
  "privateIPAddress": z.string().describe("The IP address.").nullish(),
  "privateIPAllocationMethod": z.string().describe(
    "The method that private IP address is allocated. Known values: dynamic, static.",
  ).nullish(),
  "subnet": ResourceIdInput.describe("The subnet resource id.").nullish(),
});

const IPConfigurationInput = z.object({
  "name": z.string().describe("The name of private link IP configuration."),
  "properties": IPConfigurationPropertiesInput.describe(
    "The private link ip configuration properties.",
  ).nullish(),
});

const PrivateLinkConfigurationPropertiesInput = z.object({
  "groupId": z.string().describe(
    "The HDInsight private linkable sub-resource name to apply the private link configuration to. For example, 'headnode', 'gateway', 'edgenode'.",
  ),
  "ipConfigurations": z.array(IPConfigurationInput).describe(
    "The IP configurations for the private link service.",
  ),
});

const PrivateLinkConfigurationInput = z.object({
  "name": z.string().describe("The name of private link configuration."),
  "properties": PrivateLinkConfigurationPropertiesInput.describe(
    "The private link configuration properties.",
  ),
});

const ClusterCreatePropertiesInput = z.object({
  "clusterVersion": z.string().describe("The version of the cluster.")
    .nullish(),
  "osType": z.string().describe(
    "The type of operating system. Known values: Windows, Linux.",
  ).nullish(),
  "tier": z.string().describe(
    "The cluster tier. Known values: Standard, Premium. Set at create; cannot change.",
  ).nullish(),
  "clusterDefinition": ClusterDefinitionInput.describe(
    "The cluster definition.",
  ).nullish(),
  "kafkaRestProperties": KafkaRestPropertiesInput.describe(
    "The cluster kafka rest proxy configuration.",
  ).nullish(),
  "securityProfile": SecurityProfileInput.describe("The security profile.")
    .nullish(),
  "computeProfile": ComputeProfileInput.describe("The compute profile.")
    .nullish(),
  "storageProfile": StorageProfileInput.describe("The storage profile.")
    .nullish(),
  "diskEncryptionProperties": DiskEncryptionPropertiesInput.describe(
    "The disk encryption properties.",
  ).nullish(),
  "encryptionInTransitProperties": EncryptionInTransitPropertiesInput.describe(
    "The encryption-in-transit properties.",
  ).nullish(),
  "minSupportedTlsVersion": z.string().describe(
    "The minimal supported tls version.",
  ).nullish(),
  "networkProperties": NetworkPropertiesInput.describe(
    "The network properties.",
  ).nullish(),
  "computeIsolationProperties": ComputeIsolationPropertiesInput.describe(
    "The compute isolation properties.",
  ).nullish(),
  "privateLinkConfigurations": z.array(PrivateLinkConfigurationInput).describe(
    "The private link configurations.",
  ).nullish(),
});

const UserAssignedIdentityInput = z.object({
  "tenantId": z.string().describe("The tenant id of user assigned identity.")
    .nullish(),
});

const ClusterIdentityInput = z.object({
  "type": z.string().describe(
    "The type of identity used for the cluster. The type 'SystemAssigned, UserAssigned' includes both an implicitly created identity and a set of user assigned identities. Known values: SystemAssigned, UserAssigned, SystemAssigned, UserAssigned, None.",
  ).nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityInput.nullable(),
  ).describe(
    "The list of user identities associated with the cluster. The user identity dictionary key references will be ARM resource ids in the form: '/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedIdentity/userAssignedIdentities/{identityName}'.",
  ).nullish(),
});

const ClusterDefinitionCreate: z.ZodType = z.object({
  "blueprint": z.string().nullish(),
  "kind": z.string().nullish(),
  "componentVersion": z.record(z.string(), z.string().nullable()).nullish(),
  "configurations": z.unknown().nullish(),
});

const ClientGroupInfoCreate: z.ZodType = z.object({
  "groupName": z.string().nullish(),
  "groupId": z.string().nullish(),
});

const KafkaRestPropertiesCreate: z.ZodType = z.object({
  "clientGroupInfo": ClientGroupInfoCreate.nullish(),
  "configurationOverride": z.record(z.string(), z.string().nullable())
    .nullish(),
});

const SecurityProfileCreate: z.ZodType = z.object({
  "directoryType": z.string().nullish(),
  "domain": z.string().nullish(),
  "organizationalUnitDN": z.string().nullish(),
  "ldapsUrls": z.array(z.string()).nullish(),
  "domainUsername": z.string().nullish(),
  "domainUserPassword": z.string().nullish(),
  "clusterUsersGroupDNs": z.array(z.string()).nullish(),
  "aaddsResourceId": z.string().nullish(),
  "msiResourceId": z.string().nullish(),
});

const AutoscaleCapacityCreate: z.ZodType = z.object({
  "minInstanceCount": z.number().int().nullish(),
  "maxInstanceCount": z.number().int().nullish(),
});

const AutoscaleTimeAndCapacityCreate: z.ZodType = z.object({
  "time": z.string().nullish(),
  "minInstanceCount": z.number().int().nullish(),
  "maxInstanceCount": z.number().int().nullish(),
});

const AutoscaleScheduleCreate: z.ZodType = z.object({
  "days": z.array(z.string()).nullish(),
  "timeAndCapacity": AutoscaleTimeAndCapacityCreate.nullish(),
});

const AutoscaleRecurrenceCreate: z.ZodType = z.object({
  "timeZone": z.string().nullish(),
  "schedule": z.array(AutoscaleScheduleCreate).nullish(),
});

const AutoscaleCreate: z.ZodType = z.object({
  "capacity": AutoscaleCapacityCreate.nullish(),
  "recurrence": AutoscaleRecurrenceCreate.nullish(),
});

const HardwareProfileCreate: z.ZodType = z.object({
  "vmSize": z.string().nullish(),
});

const SshPublicKeyCreate: z.ZodType = z.object({
  "certificateData": z.string().nullish(),
});

const SshProfileCreate: z.ZodType = z.object({
  "publicKeys": z.array(SshPublicKeyCreate).nullish(),
});

const LinuxOperatingSystemProfileCreate: z.ZodType = z.object({
  "username": z.string().nullish(),
  "password": z.string().nullish(),
  "sshProfile": SshProfileCreate.nullish(),
});

const OsProfileCreate: z.ZodType = z.object({
  "linuxOperatingSystemProfile": LinuxOperatingSystemProfileCreate.nullish(),
});

const VirtualNetworkProfileCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "subnet": z.string().nullish(),
});

const DataDisksGroupsCreate: z.ZodType = z.object({
  "disksPerNode": z.number().int().nullish(),
});

const ScriptActionCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "uri": z.string().nullish(),
  "parameters": z.string().nullish(),
});

const RoleCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "minInstanceCount": z.number().int().nullish(),
  "targetInstanceCount": z.number().int().nullish(),
  "VMGroupName": z.string().nullish(),
  "autoscale": AutoscaleCreate.nullish(),
  "hardwareProfile": HardwareProfileCreate.nullish(),
  "osProfile": OsProfileCreate.nullish(),
  "virtualNetworkProfile": VirtualNetworkProfileCreate.nullish(),
  "dataDisksGroups": z.array(DataDisksGroupsCreate).nullish(),
  "scriptActions": z.array(ScriptActionCreate).nullish(),
  "encryptDataDisks": z.boolean().nullish(),
});

const ComputeProfileCreate: z.ZodType = z.object({
  "roles": z.array(RoleCreate).nullish(),
});

const StorageAccountCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "isDefault": z.boolean().nullish(),
  "container": z.string().nullish(),
  "fileSystem": z.string().nullish(),
  "key": z.string().nullish(),
  "resourceId": z.string().nullish(),
  "msiResourceId": z.string().nullish(),
  "saskey": z.string().nullish(),
  "fileshare": z.string().nullish(),
  "enableSecureChannel": z.boolean().nullish(),
});

const StorageProfileCreate: z.ZodType = z.object({
  "storageaccounts": z.array(StorageAccountCreate).nullish(),
});

const DiskEncryptionPropertiesCreate: z.ZodType = z.object({
  "vaultUri": z.string().nullish(),
  "keyName": z.string().nullish(),
  "keyVersion": z.string().nullish(),
  "encryptionAlgorithm": z.string().nullish(),
  "msiResourceId": z.string().nullish(),
  "encryptionAtHost": z.boolean().nullish(),
});

const EncryptionInTransitPropertiesCreate: z.ZodType = z.object({
  "isEncryptionInTransitEnabled": z.boolean().nullish(),
});

const IpTagCreate: z.ZodType = z.object({
  "ipTagType": z.string().nullish(),
  "tag": z.string().nullish(),
});

const NetworkPropertiesCreate: z.ZodType = z.object({
  "outboundDependenciesManagedType": z.string().nullish(),
  "resourceProviderConnection": z.string().nullish(),
  "privateLink": z.string().nullish(),
  "publicIpTag": IpTagCreate.nullish(),
});

const ComputeIsolationPropertiesCreate: z.ZodType = z.object({
  "enableComputeIsolation": z.boolean().nullish(),
  "hostSku": z.string().nullish(),
});

const ResourceIdCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const IPConfigurationPropertiesCreate: z.ZodType = z.object({
  "primary": z.boolean().nullish(),
  "privateIPAddress": z.string().nullish(),
  "privateIPAllocationMethod": z.string().nullish(),
  "subnet": ResourceIdCreate.nullish(),
});

const IPConfigurationCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "properties": IPConfigurationPropertiesCreate.nullish(),
});

const PrivateLinkConfigurationPropertiesCreate: z.ZodType = z.object({
  "groupId": z.string().nullish(),
  "ipConfigurations": z.array(IPConfigurationCreate).nullish(),
});

const PrivateLinkConfigurationCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "properties": PrivateLinkConfigurationPropertiesCreate.nullish(),
});

const ClusterCreatePropertiesCreate: z.ZodType = z.object({
  "clusterVersion": z.string().nullish(),
  "osType": z.string().nullish(),
  "tier": z.string().nullish(),
  "clusterDefinition": ClusterDefinitionCreate.nullish(),
  "kafkaRestProperties": KafkaRestPropertiesCreate.nullish(),
  "securityProfile": SecurityProfileCreate.nullish(),
  "computeProfile": ComputeProfileCreate.nullish(),
  "storageProfile": StorageProfileCreate.nullish(),
  "diskEncryptionProperties": DiskEncryptionPropertiesCreate.nullish(),
  "encryptionInTransitProperties": EncryptionInTransitPropertiesCreate
    .nullish(),
  "minSupportedTlsVersion": z.string().nullish(),
  "networkProperties": NetworkPropertiesCreate.nullish(),
  "computeIsolationProperties": ComputeIsolationPropertiesCreate.nullish(),
  "privateLinkConfigurations": z.array(PrivateLinkConfigurationCreate)
    .nullish(),
});

const UserAssignedIdentityCreate: z.ZodType = z.object({
  "tenantId": z.string().nullish(),
});

const ClusterIdentityCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityCreate.nullable(),
  ).nullish(),
});

const UserAssignedIdentityUpdate: z.ZodType = z.object({
  "tenantId": z.string().nullish(),
});

const ClusterIdentityUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityUpdate.nullable(),
  ).nullish(),
});

const EntraUserInfoInput = z.object({
  "objectId": z.string().describe(
    "The unique object ID of the Entra user or client ID of the enterprise applications.",
  ).nullish(),
  "displayName": z.string().describe("The display name of the Entra user.")
    .nullish(),
  "upn": z.string().describe(
    "The User Principal Name (UPN) of the Entra user. It may be empty in certain cases, such as for enterprise applications.",
  ).nullish(),
});

const RuntimeScriptActionInput = z.object({
  "name": z.string().describe("The name of the script action."),
  "uri": z.string().describe("The URI to the script."),
  "parameters": z.string().describe("The parameters for the script").nullish(),
  "roles": z.array(z.string()).describe(
    "The list of roles where script will be executed.",
  ),
});

const AzureMonitorTableConfigurationInput = z.object({
  "name": z.string().describe("The name.").nullish(),
});

const AzureMonitorSelectedConfigurationsInput = z.object({
  "configurationVersion": z.string().describe("The configuration version.")
    .nullish(),
  "globalConfigurations": z.record(z.string(), z.string().nullable()).describe(
    "The global configurations of selected configurations.",
  ).nullish(),
  "tableList": z.array(AzureMonitorTableConfigurationInput).describe(
    "The table list.",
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

const ClusterDefinition = z.looseObject({
  "blueprint": z.string().describe("The link to the blueprint.").nullish(),
  "kind": z.string().describe("The type of cluster.").nullish(),
  "componentVersion": z.record(z.string(), z.string().nullable()).describe(
    "The versions of different services in the cluster.",
  ).nullish(),
  "configurations": z.unknown().meta({ sensitive: true }).describe(
    "The cluster configurations.",
  ).nullish(),
});

const ClientGroupInfo = z.looseObject({
  "groupName": z.string().describe("The AAD security group name.").nullish(),
  "groupId": z.string().describe("The AAD security group id.").nullish(),
});

const KafkaRestProperties = z.looseObject({
  "clientGroupInfo": ClientGroupInfo.describe(
    "The information of AAD security group.",
  ).nullish(),
  "configurationOverride": z.record(z.string(), z.string().nullable()).describe(
    "The configurations that need to be overriden.",
  ).nullish(),
});

const SecurityProfile = z.looseObject({
  "directoryType": z.string().describe("The directory type.").nullish(),
  "domain": z.string().describe("The organization's active directory domain.")
    .nullish(),
  "organizationalUnitDN": z.string().describe(
    "The organizational unit within the Active Directory to place the cluster and service accounts.",
  ).nullish(),
  "ldapsUrls": z.array(z.string()).describe(
    "The LDAPS protocol URLs to communicate with the Active Directory.",
  ).nullish(),
  "domainUsername": z.string().describe(
    "The domain user account that will have admin privileges on the cluster.",
  ).nullish(),
  "domainUserPassword": z.string().meta({ sensitive: true }).describe(
    "The domain admin password.",
  ).nullish(),
  "clusterUsersGroupDNs": z.array(z.string()).describe(
    "Optional. The Distinguished Names for cluster user groups",
  ).nullish(),
  "aaddsResourceId": z.string().describe(
    "The resource ID of the user's Azure Active Directory Domain Service.",
  ).nullish(),
  "msiResourceId": z.string().describe(
    "User assigned identity that has permissions to read and create cluster-related artifacts in the user's AADDS.",
  ).nullish(),
});

const AutoscaleCapacity = z.looseObject({
  "minInstanceCount": z.number().int().describe(
    "The minimum instance count of the cluster",
  ).nullish(),
  "maxInstanceCount": z.number().int().describe(
    "The maximum instance count of the cluster",
  ).nullish(),
});

const AutoscaleTimeAndCapacity = z.looseObject({
  "time": z.string().describe("24-hour time in the form xx:xx").nullish(),
  "minInstanceCount": z.number().int().describe(
    "The minimum instance count of the cluster",
  ).nullish(),
  "maxInstanceCount": z.number().int().describe(
    "The maximum instance count of the cluster",
  ).nullish(),
});

const AutoscaleSchedule = z.looseObject({
  "days": z.array(z.string()).describe(
    "Days of the week for a schedule-based autoscale rule",
  ).nullish(),
  "timeAndCapacity": AutoscaleTimeAndCapacity.describe(
    "Time and capacity for a schedule-based autoscale rule",
  ).nullish(),
});

const AutoscaleRecurrence = z.looseObject({
  "timeZone": z.string().describe(
    "The time zone for the autoscale schedule times",
  ).nullish(),
  "schedule": z.array(AutoscaleSchedule).describe(
    "Array of schedule-based autoscale rules",
  ).nullish(),
});

const Autoscale = z.looseObject({
  "capacity": AutoscaleCapacity.describe("Parameters for load-based autoscale")
    .nullish(),
  "recurrence": AutoscaleRecurrence.describe(
    "Parameters for schedule-based autoscale",
  ).nullish(),
});

const HardwareProfile = z.looseObject({
  "vmSize": z.string().describe("The size of the VM").nullish(),
});

const SshPublicKey = z.looseObject({
  "certificateData": z.string().describe("The certificate for SSH.").nullish(),
});

const SshProfile = z.looseObject({
  "publicKeys": z.array(SshPublicKey).describe("The list of SSH public keys.")
    .nullish(),
});

const LinuxOperatingSystemProfile = z.looseObject({
  "username": z.string().describe("The username.").nullish(),
  "password": z.string().meta({ sensitive: true }).describe("The password.")
    .nullish(),
  "sshProfile": SshProfile.describe("The SSH profile.").nullish(),
});

const OsProfile = z.looseObject({
  "linuxOperatingSystemProfile": LinuxOperatingSystemProfile.describe(
    "The Linux OS profile.",
  ).nullish(),
});

const VirtualNetworkProfile = z.looseObject({
  "id": z.string().describe("The ID of the virtual network.").nullish(),
  "subnet": z.string().describe("The name of the subnet.").nullish(),
});

const DataDisksGroups = z.looseObject({
  "disksPerNode": z.number().int().describe("The number of disks per node.")
    .nullish(),
  "storageAccountType": z.string().describe(
    "ReadOnly. The storage account type. Do not set this value.",
  ).nullish(),
  "diskSizeGB": z.number().int().describe(
    "ReadOnly. The DiskSize in GB. Do not set this value.",
  ).nullish(),
});

const ScriptAction = z.looseObject({
  "name": z.string().describe("The name of the script action.").nullish(),
  "uri": z.string().describe("The URI to the script.").nullish(),
  "parameters": z.string().describe("The parameters for the script provided.")
    .nullish(),
});

const Role = z.looseObject({
  "name": z.string().describe("The name of the role.").nullish(),
  "minInstanceCount": z.number().int().meta({ sensitive: true }).describe(
    "The minimum instance count of the cluster.",
  ).nullish(),
  "targetInstanceCount": z.number().int().describe(
    "The instance count of the cluster.",
  ).nullish(),
  "VMGroupName": z.string().describe("The name of the virtual machine group.")
    .nullish(),
  "autoscale": Autoscale.describe("The autoscale configurations.").nullish(),
  "hardwareProfile": HardwareProfile.describe("The hardware profile.")
    .nullish(),
  "osProfile": OsProfile.describe("The operating system profile.").nullish(),
  "virtualNetworkProfile": VirtualNetworkProfile.describe(
    "The virtual network profile.",
  ).nullish(),
  "dataDisksGroups": z.array(DataDisksGroups).describe(
    "The data disks groups for the role.",
  ).nullish(),
  "scriptActions": z.array(ScriptAction).describe(
    "The list of script actions on the role.",
  ).nullish(),
  "encryptDataDisks": z.boolean().describe(
    "Indicates whether encrypt the data disks.",
  ).nullish(),
});

const ComputeProfile = z.looseObject({
  "roles": z.array(Role).describe("The list of roles in the cluster.")
    .nullish(),
});

const QuotaInfo = z.looseObject({
  "coresUsed": z.number().int().describe("The cores used by the cluster.")
    .nullish(),
});

const Errors = z.looseObject({
  "code": z.string().describe("The error code.").nullish(),
  "message": z.string().describe("The error message.").nullish(),
});

const ConnectivityEndpoint = z.looseObject({
  "name": z.string().describe("The name of the endpoint.").nullish(),
  "protocol": z.string().describe("The protocol of the endpoint.").nullish(),
  "location": z.string().describe("The location of the endpoint.").nullish(),
  "port": z.number().int().describe("The port to connect to.").nullish(),
  "privateIPAddress": z.string().describe(
    "The private ip address of the endpoint.",
  ).nullish(),
});

const DiskEncryptionProperties = z.looseObject({
  "vaultUri": z.string().describe(
    "Base key vault URI where the customers key is located eg. https://myvault.vault.azure.net",
  ).nullish(),
  "keyName": z.string().describe(
    "Key name that is used for enabling disk encryption.",
  ).nullish(),
  "keyVersion": z.string().describe(
    "Specific key version that is used for enabling disk encryption.",
  ).nullish(),
  "encryptionAlgorithm": z.string().describe(
    "Algorithm identifier for encryption, default RSA-OAEP.",
  ).nullish(),
  "msiResourceId": z.string().describe(
    "Resource ID of Managed Identity that is used to access the key vault.",
  ).nullish(),
  "encryptionAtHost": z.boolean().describe(
    "Indicates whether or not resource disk encryption is enabled.",
  ).nullish(),
});

const EncryptionInTransitProperties = z.looseObject({
  "isEncryptionInTransitEnabled": z.boolean().describe(
    "Indicates whether or not inter cluster node communication is encrypted in transit.",
  ).nullish(),
});

const StorageAccount = z.looseObject({
  "name": z.string().describe("The name of the storage account.").nullish(),
  "isDefault": z.boolean().describe(
    "Whether or not the storage account is the default storage account.",
  ).nullish(),
  "container": z.string().describe(
    "The container in the storage account, only to be specified for WASB storage accounts.",
  ).nullish(),
  "fileSystem": z.string().describe(
    "The filesystem, only to be specified for Azure Data Lake Storage Gen 2.",
  ).nullish(),
  "key": z.string().describe("The storage account access key.").nullish(),
  "resourceId": z.string().describe(
    "The resource ID of storage account, only to be specified for Azure Data Lake Storage Gen 2.",
  ).nullish(),
  "msiResourceId": z.string().describe(
    "The managed identity (MSI) that is allowed to access the storage account, only to be specified for Azure Data Lake Storage Gen 2.",
  ).nullish(),
  "saskey": z.string().describe("The shared access signature key.").nullish(),
  "fileshare": z.string().describe("The file share name.").nullish(),
  "enableSecureChannel": z.boolean().describe(
    "Enable secure channel or not, it's an optional field. Default value is false when cluster version < 5.1 and true when cluster version >= 5.1 ,",
  ).nullish(),
});

const StorageProfile = z.looseObject({
  "storageaccounts": z.array(StorageAccount).describe(
    "The list of storage accounts in the cluster.",
  ).nullish(),
});

const ExcludedServicesConfig = z.looseObject({
  "excludedServicesConfigId": z.string().describe(
    "The config id of excluded services.",
  ).nullish(),
  "excludedServicesList": z.string().describe("The list of excluded services.")
    .nullish(),
});

const IpTag = z.looseObject({
  "ipTagType": z.string().describe(
    "Gets or sets the ipTag type: Example FirstPartyUsage.",
  ).nullish(),
  "tag": z.string().describe(
    "Gets or sets value of the IpTag associated with the public IP. Example HDInsight, SQL, Storage etc",
  ).nullish(),
});

const NetworkProperties = z.looseObject({
  "outboundDependenciesManagedType": z.string().describe(
    "A value to describe how the outbound dependencies of a HDInsight cluster are managed. 'Managed' means that the outbound dependencies are managed by the HDInsight service. 'External' means that the outbound dependencies are managed by a customer specific solution.",
  ).nullish(),
  "resourceProviderConnection": z.string().describe(
    "The direction for the resource provider connection.",
  ).nullish(),
  "privateLink": z.string().describe(
    "Indicates whether or not private link is enabled.",
  ).nullish(),
  "publicIpTag": IpTag.describe(
    "Gets or sets the IP tag for the public IPs created along with the HDInsight Clusters.",
  ).nullish(),
});

const ComputeIsolationProperties = z.looseObject({
  "enableComputeIsolation": z.boolean().describe(
    "The flag indicates whether enable compute isolation or not.",
  ).nullish(),
  "hostSku": z.string().describe("The host sku.").nullish(),
});

const ResourceId = z.looseObject({
  "id": z.string().describe("The azure resource id.").nullish(),
});

const IPConfigurationProperties = z.looseObject({
  "provisioningState": z.string().describe(
    "The private link configuration provisioning state, which only appears in the response.",
  ).nullish(),
  "primary": z.boolean().describe(
    "Indicates whether this IP configuration is primary for the corresponding NIC.",
  ).nullish(),
  "privateIPAddress": z.string().describe("The IP address.").nullish(),
  "privateIPAllocationMethod": z.string().describe(
    "The method that private IP address is allocated.",
  ).nullish(),
  "subnet": ResourceId.describe("The subnet resource id.").nullish(),
});

const IPConfiguration = z.looseObject({
  "id": z.string().describe("The private link IP configuration id.").nullish(),
  "name": z.string().describe("The name of private link IP configuration.")
    .nullish(),
  "type": z.string().describe("The type of the private link IP configuration.")
    .nullish(),
  "properties": IPConfigurationProperties.describe(
    "The private link ip configuration properties.",
  ).nullish(),
});

const PrivateLinkConfigurationProperties = z.looseObject({
  "groupId": z.string().describe(
    "The HDInsight private linkable sub-resource name to apply the private link configuration to. For example, 'headnode', 'gateway', 'edgenode'.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The private link configuration provisioning state, which only appears in the response.",
  ).nullish(),
  "ipConfigurations": z.array(IPConfiguration).describe(
    "The IP configurations for the private link service.",
  ).nullish(),
});

const PrivateLinkConfiguration = z.looseObject({
  "id": z.string().describe("The private link configuration id.").nullish(),
  "name": z.string().describe("The name of private link configuration.")
    .nullish(),
  "type": z.string().describe("The type of the private link configuration.")
    .nullish(),
  "properties": PrivateLinkConfigurationProperties.describe(
    "The private link configuration properties.",
  ).nullish(),
});

const PrivateEndpoint = z.looseObject({
  "id": z.string().describe("The private endpoint id.").nullish(),
});

const PrivateLinkServiceConnectionState = z.looseObject({
  "status": z.string().describe("The concrete private link service connection.")
    .nullish(),
  "description": z.string().describe("The optional description of the status.")
    .nullish(),
  "actionsRequired": z.string().describe("Whether there is further actions.")
    .nullish(),
});

const PrivateEndpointConnectionProperties = z.looseObject({
  "privateEndpoint": PrivateEndpoint.describe(
    "The private endpoint of the private endpoint connection",
  ).nullish(),
  "privateLinkServiceConnectionState": PrivateLinkServiceConnectionState
    .describe("The private link service connection state.").nullish(),
  "linkIdentifier": z.string().describe("The link identifier.").nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state, which only appears in the response.",
  ).nullish(),
});

const PrivateEndpointConnection = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the private endpoint connection.")
    .nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": PrivateEndpointConnectionProperties.describe(
    "The private endpoint connection properties.",
  ).nullish(),
});

const ClusterGetProperties = z.looseObject({
  "clusterVersion": z.string().describe("The version of the cluster.")
    .nullish(),
  "clusterHdpVersion": z.string().describe("The hdp version of the cluster.")
    .nullish(),
  "osType": z.string().describe("The type of operating system.").nullish(),
  "tier": z.string().describe("The cluster tier.").nullish(),
  "clusterId": z.string().describe("The cluster id.").nullish(),
  "clusterDefinition": ClusterDefinition.describe("The cluster definition.")
    .nullish(),
  "kafkaRestProperties": KafkaRestProperties.describe(
    "The cluster kafka rest proxy configuration.",
  ).nullish(),
  "securityProfile": SecurityProfile.describe("The security profile.")
    .nullish(),
  "computeProfile": ComputeProfile.describe("The compute profile.").nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state, which only appears in the response.",
  ).nullish(),
  "createdDate": z.string().describe(
    "The date on which the cluster was created.",
  ).nullish(),
  "clusterState": z.string().describe("The state of the cluster.").nullish(),
  "quotaInfo": QuotaInfo.describe("The quota information.").nullish(),
  "errors": z.array(Errors).describe("The list of errors.").nullish(),
  "connectivityEndpoints": z.array(ConnectivityEndpoint).describe(
    "The list of connectivity endpoints.",
  ).nullish(),
  "diskEncryptionProperties": DiskEncryptionProperties.describe(
    "The disk encryption properties.",
  ).nullish(),
  "encryptionInTransitProperties": EncryptionInTransitProperties.describe(
    "The encryption-in-transit properties.",
  ).nullish(),
  "storageProfile": StorageProfile.describe("The storage profile.").nullish(),
  "minSupportedTlsVersion": z.string().describe(
    "The minimal supported tls version.",
  ).nullish(),
  "excludedServicesConfig": ExcludedServicesConfig.describe(
    "The excluded services config.",
  ).nullish(),
  "networkProperties": NetworkProperties.describe("The network properties.")
    .nullish(),
  "computeIsolationProperties": ComputeIsolationProperties.describe(
    "The compute isolation properties.",
  ).nullish(),
  "privateLinkConfigurations": z.array(PrivateLinkConfiguration).describe(
    "The private link configurations.",
  ).nullish(),
  "privateEndpointConnections": z.array(PrivateEndpointConnection).describe(
    "The list of private endpoint connections.",
  ).nullish(),
});

const UserAssignedIdentity = z.looseObject({
  "principalId": z.string().describe(
    "The principal id of user assigned identity.",
  ).nullish(),
  "clientId": z.string().describe("The client id of user assigned identity.")
    .nullish(),
  "tenantId": z.string().describe("The tenant id of user assigned identity.")
    .nullish(),
});

const ClusterIdentity = z.looseObject({
  "principalId": z.string().describe(
    "The principal id of cluster identity. This property will only be provided for a system assigned identity.",
  ).nullish(),
  "tenantId": z.string().describe(
    "The tenant id associated with the cluster. This property will only be provided for a system assigned identity.",
  ).nullish(),
  "type": z.string().describe(
    "The type of identity used for the cluster. The type 'SystemAssigned, UserAssigned' includes both an implicitly created identity and a set of user assigned identities.",
  ).nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentity.nullable(),
  ).describe(
    "The list of user identities associated with the cluster. The user identity dictionary key references will be ARM resource ids in the form: '/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedIdentity/userAssignedIdentities/{identityName}'.",
  ).nullish(),
});

const Cluster = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the cluster.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe("The geo-location where the resource lives")
    .nullish(),
  "properties": ClusterGetProperties.describe("The properties of the cluster.")
    .nullish(),
  "etag": z.string().describe("The ETag for the resource").nullish(),
  "zones": z.array(z.string()).describe("The availability zones.").nullish(),
  "identity": ClusterIdentity.describe(
    "The identity of the cluster, if configured.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "location": z.string().nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "zones": z.array(z.string()).nullish(),
  "properties": ClusterCreatePropertiesCreate.nullish(),
  "identity": ClusterIdentityCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullable().nullish(),
  "identity": ClusterIdentityUpdate.nullish(),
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
    "Name of the cluster (path parameter clusterName).",
  ).optional(),
  "location": z.string().describe("The location of the cluster.").nullish(),
  "tags": z.union([
    z.record(z.string(), z.string().nullable()),
    z.record(z.string(), z.string().nullable()).nullable(),
  ]).describe("The resource tags.").nullish(),
  "zones": z.array(z.string()).describe("The availability zones.").nullish(),
  "properties": ClusterCreatePropertiesInput.describe(
    "The cluster create parameters.",
  ).nullish(),
  "identity": ClusterIdentityInput.describe(
    "The identity of the cluster, if configured.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.HDInsight/clusters. Registered at `@swamp/azure/hdinsight/cluster`. */
export const model = {
  type: "@swamp/azure/hdinsight/cluster",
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
      description: "Methods added: scriptActionsDelete",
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
      description: "Microsoft.HDInsight/clusters as last read from Azure",
      schema: Cluster,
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
      description: "A cluster found by list, named from its ARM ID",
      schema: Cluster,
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
        "Create the cluster, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets the specified cluster.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the cluster is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Patch HDInsight cluster with the specified parameters.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes the specified HDInsight cluster.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List cluster resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, list.",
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
    "resize": {
      description:
        "Resizes the specified HDInsight cluster to the specified size.",
      arguments: z.object({
        "roleName": z.string().describe("Path parameter roleName."),
        "targetInstanceCount": z.number().int().describe(
          "The target instance count for the operation.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["resize"], "resize", args, true),
    },
    "updateAutoScaleConfiguration": {
      description: "Updates the Autoscale Configuration for HDInsight cluster.",
      arguments: z.object({
        "roleName": z.string().describe("Path parameter roleName."),
        "autoscale": AutoscaleInput.describe("The autoscale configuration.")
          .nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["updateAutoScaleConfiguration"],
          "updateAutoScaleConfiguration",
          args,
          true,
        ),
    },
    "rotateDiskEncryptionKey": {
      description:
        "Rotate disk encryption key of the specified HDInsight cluster.",
      arguments: z.object({
        "vaultUri": z.string().describe(
          "Base key vault URI where the customers key is located eg. https://myvault.vault.azure.net",
        ).nullish(),
        "keyName": z.string().describe(
          "Key name that is used for enabling disk encryption.",
        ).nullish(),
        "keyVersion": z.string().describe(
          "Specific key version that is used for enabling disk encryption.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["rotateDiskEncryptionKey"],
          "rotateDiskEncryptionKey",
          args,
          true,
        ),
    },
    "getGatewaySettings": {
      description: "Gets the gateway settings for the specified cluster.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getGatewaySettings"],
          "getGatewaySettings",
          args,
          false,
          "secretResult",
        ),
    },
    "updateGatewaySettings": {
      description: "Configures the gateway settings on the specified cluster.",
      arguments: z.object({
        "restAuthCredential.isEnabled": z.boolean().describe(
          "Indicates whether or not the gateway settings based authorization is enabled.",
        ).nullish(),
        "restAuthCredential.username": z.string().describe(
          "The gateway settings user name.",
        ).nullish(),
        "restAuthCredential.password": z.string().meta({ sensitive: true })
          .describe("The gateway settings user password.").nullish(),
        "restAuthEntraUsers": z.array(EntraUserInfoInput).describe(
          "List of Entra users for gateway access.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["updateGatewaySettings"],
          "updateGatewaySettings",
          args,
          true,
        ),
    },
    "updateIdentityCertificate": {
      description: "Updates the cluster identity certificate.",
      arguments: z.object({
        "applicationId": z.string().describe("The application id.").nullish(),
        "certificate": z.string().describe(
          "The certificate in base64 encoded format.",
        ).nullish(),
        "certificatePassword": z.string().meta({ sensitive: true }).describe(
          "The password of the certificate.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["updateIdentityCertificate"],
          "updateIdentityCertificate",
          args,
          true,
        ),
    },
    "executeScriptActions": {
      description:
        "Executes script actions on the specified HDInsight cluster.",
      arguments: z.object({
        "scriptActions": z.array(RuntimeScriptActionInput).describe(
          "The list of run time script actions.",
        ).nullish(),
        "persistOnSuccess": z.boolean().describe(
          "Gets or sets if the scripts needs to be persisted.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["executeScriptActions"],
          "executeScriptActions",
          args,
          true,
        ),
    },
    "configurationsList": {
      description: "Gets all configuration information for an HDI cluster.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["configurationsList"],
          "configurationsList",
          args,
          false,
        ),
    },
    "enableMonitoring": {
      description:
        "Enables the Operations Management Suite (OMS) on the HDInsight cluster.",
      arguments: z.object({
        "workspaceId": z.string().describe("The cluster monitor workspace ID.")
          .nullish(),
        "primaryKey": z.string().meta({ sensitive: true }).describe(
          "The cluster monitor workspace key.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["enableMonitoring"],
          "enableMonitoring",
          args,
          true,
        ),
    },
    "getMonitoringStatus": {
      description:
        "Gets the status of Operations Management Suite (OMS) on the HDInsight cluster.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getMonitoringStatus"],
          "getMonitoringStatus",
          args,
          false,
        ),
    },
    "disableMonitoring": {
      description:
        "Disables the Operations Management Suite (OMS) on the HDInsight cluster.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["disableMonitoring"],
          "disableMonitoring",
          args,
          true,
        ),
    },
    "enableAzureMonitor": {
      description: "Enables the Azure Monitor on the HDInsight cluster.",
      arguments: z.object({
        "workspaceId": z.string().describe("The Log Analytics workspace ID.")
          .nullish(),
        "primaryKey": z.string().meta({ sensitive: true }).describe(
          "The Log Analytics workspace key.",
        ).nullish(),
        "selectedConfigurations": AzureMonitorSelectedConfigurationsInput
          .describe("The selected configurations.").nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["enableAzureMonitor"],
          "enableAzureMonitor",
          args,
          true,
        ),
    },
    "getAzureMonitorStatus": {
      description: "Gets the status of Azure Monitor on the HDInsight cluster.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getAzureMonitorStatus"],
          "getAzureMonitorStatus",
          args,
          false,
        ),
    },
    "disableAzureMonitor": {
      description: "Disables the Azure Monitor on the HDInsight cluster.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["disableAzureMonitor"],
          "disableAzureMonitor",
          args,
          true,
        ),
    },
    "enableAzureMonitorAgent": {
      description: "Enables the Azure Monitor Agent on the HDInsight cluster.",
      arguments: z.object({
        "workspaceId": z.string().describe("The Log Analytics workspace ID.")
          .nullish(),
        "primaryKey": z.string().meta({ sensitive: true }).describe(
          "The Log Analytics workspace key.",
        ).nullish(),
        "selectedConfigurations": AzureMonitorSelectedConfigurationsInput
          .describe("The selected configurations.").nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["enableAzureMonitorAgent"],
          "enableAzureMonitorAgent",
          args,
          true,
        ),
    },
    "getAzureMonitorAgentStatus": {
      description:
        "Gets the status of Azure Monitor Agent on the HDInsight cluster.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getAzureMonitorAgentStatus"],
          "getAzureMonitorAgentStatus",
          args,
          false,
        ),
    },
    "disableAzureMonitorAgent": {
      description: "Disables the Azure Monitor Agent on the HDInsight cluster.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["disableAzureMonitorAgent"],
          "disableAzureMonitorAgent",
          args,
          true,
        ),
    },
    "listByCluster": {
      description:
        "Lists all the persisted script actions for the specified cluster.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listByCluster"],
          "listByCluster",
          args,
          false,
        ),
    },
    "scriptExecutionHistoryListByCluster": {
      description:
        "Lists all scripts' execution history for the specified cluster.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["scriptExecutionHistoryListByCluster"],
          "scriptExecutionHistoryListByCluster",
          args,
          false,
        ),
    },
    "promote": {
      description:
        "Promotes the specified ad-hoc script execution to a persisted script.",
      arguments: z.object({
        "scriptExecutionId": z.string().describe(
          "Path parameter scriptExecutionId.",
        ),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["promote"], "promote", args, true),
    },
    "listHosts": {
      description: "Lists the HDInsight clusters hosts",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listHosts"],
          "listHosts",
          args,
          false,
        ),
    },
    "restartHosts": {
      description: "Restarts the specified HDInsight cluster hosts.",
      arguments: z.object({
        "body": z.array(z.string()).describe("Request body").optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["restartHosts"],
          "restartHosts",
          args,
          true,
        ),
    },
    "scriptActionsDelete": {
      description:
        "Deletes a specified persisted script action of the cluster.",
      arguments: z.object({
        "scriptName": z.string().describe("Path parameter scriptName."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["scriptActionsDelete"],
          "scriptActionsDelete",
          args,
          true,
        ),
    },
  },
};
