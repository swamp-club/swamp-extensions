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

// Auto-generated extension model for @swamp/azure/azuredatatransfer/connection-flow
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.AzureDataTransfer/connections/flows.
 *
 * The flow resource definition.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureDataTransfer/connections/{connectionName}/flows/{flowName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-29-preview",
      "2026-02-06-preview",
      "2025-10-10-preview",
      "2025-05-30-preview",
      "2025-05-21",
      "2025-04-11-preview",
      "2025-03-01-preview",
      "2024-09-27",
      "2024-09-11",
      "2024-05-07",
      "2024-01-25",
      "2023-10-11-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureDataTransfer/connections/{connectionName}/flows/{flowName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-29-preview",
      "2026-02-06-preview",
      "2025-10-10-preview",
      "2025-05-30-preview",
      "2025-05-21",
      "2025-04-11-preview",
      "2025-03-01-preview",
      "2024-09-27",
      "2024-09-11",
      "2024-05-07",
      "2024-01-25",
      "2023-10-11-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureDataTransfer/connections/{connectionName}/flows/{flowName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-29-preview",
      "2026-02-06-preview",
      "2025-10-10-preview",
      "2025-05-30-preview",
      "2025-05-21",
      "2025-04-11-preview",
      "2025-03-01-preview",
      "2024-09-27",
      "2024-09-11",
      "2024-05-07",
      "2024-01-25",
      "2023-10-11-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureDataTransfer/connections/{connectionName}/flows/{flowName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-06-29-preview",
      "2026-02-06-preview",
      "2025-10-10-preview",
      "2025-05-30-preview",
      "2025-05-21",
      "2025-04-11-preview",
      "2025-03-01-preview",
      "2024-09-27",
      "2024-09-11",
      "2024-05-07",
      "2024-01-25",
      "2023-10-11-preview",
    ],
  },
  "list:listByConnection": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureDataTransfer/connections/{connectionName}/flows",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-29-preview",
      "2026-02-06-preview",
      "2025-10-10-preview",
      "2025-05-30-preview",
      "2025-05-21",
      "2025-04-11-preview",
      "2025-03-01-preview",
      "2024-09-27",
      "2024-09-11",
      "2024-05-07",
      "2024-01-25",
      "2023-10-11-preview",
    ],
  },
  "disable": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureDataTransfer/connections/{connectionName}/flows/{flowName}/disable",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-29-preview",
      "2026-02-06-preview",
      "2025-10-10-preview",
      "2025-05-30-preview",
      "2025-05-21",
      "2025-04-11-preview",
      "2025-03-01-preview",
      "2024-09-27",
      "2024-09-11",
      "2024-05-07",
      "2024-01-25",
      "2023-10-11-preview",
    ],
  },
  "enable": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureDataTransfer/connections/{connectionName}/flows/{flowName}/enable",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-29-preview",
      "2026-02-06-preview",
      "2025-10-10-preview",
      "2025-05-30-preview",
      "2025-05-21",
      "2025-04-11-preview",
      "2025-03-01-preview",
      "2024-09-27",
      "2024-09-11",
      "2024-05-07",
      "2024-01-25",
      "2023-10-11-preview",
    ],
  },
  "generatePassphrase": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureDataTransfer/connections/{connectionName}/flows/{flowName}/generatePassphrase",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-29-preview",
      "2026-02-06-preview",
      "2025-10-10-preview",
      "2025-05-30-preview",
      "2025-05-21",
      "2025-04-11-preview",
      "2025-03-01-preview",
      "2024-09-27",
    ],
  },
  "getDestinationEndpointPorts": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureDataTransfer/connections/{connectionName}/flows/{flowName}/getDestinationEndpointPorts",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-29-preview",
      "2026-02-06-preview",
      "2025-10-10-preview",
      "2025-05-30-preview",
      "2025-05-21",
      "2025-04-11-preview",
      "2025-03-01-preview",
      "2024-09-27",
    ],
  },
  "getDestinationEndpoints": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureDataTransfer/connections/{connectionName}/flows/{flowName}/getDestinationEndpoints",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-29-preview",
      "2026-02-06-preview",
      "2025-10-10-preview",
      "2025-05-30-preview",
      "2025-05-21",
      "2025-04-11-preview",
      "2025-03-01-preview",
      "2024-09-27",
    ],
  },
  "getSourceAddresses": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureDataTransfer/connections/{connectionName}/flows/{flowName}/getSourceAddresses",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-29-preview",
      "2026-02-06-preview",
      "2025-10-10-preview",
      "2025-05-30-preview",
      "2025-05-21",
      "2025-04-11-preview",
      "2025-03-01-preview",
      "2024-09-27",
    ],
  },
  "getStreamConnectionString": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureDataTransfer/connections/{connectionName}/flows/{flowName}/getStreamConnectionString",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-29-preview",
      "2026-02-06-preview",
      "2025-10-10-preview",
      "2025-05-30-preview",
      "2025-05-21",
      "2025-04-11-preview",
      "2025-03-01-preview",
      "2024-09-27",
    ],
  },
  "link": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureDataTransfer/connections/{connectionName}/flows/{flowName}/link",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "id",
        "wire": "id",
      },
      {
        "arg": "statusReason",
        "wire": "statusReason",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-29-preview",
      "2026-02-06-preview",
      "2025-10-10-preview",
      "2025-05-30-preview",
      "2025-05-21",
      "2025-04-11-preview",
      "2025-03-01-preview",
      "2024-09-27",
      "2024-09-11",
      "2024-05-07",
      "2024-01-25",
      "2023-10-11-preview",
    ],
  },
  "setDestinationEndpointPorts": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureDataTransfer/connections/{connectionName}/flows/{flowName}/setDestinationEndpointPorts",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "ports",
        "wire": "ports",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-29-preview",
      "2026-02-06-preview",
      "2025-10-10-preview",
      "2025-05-30-preview",
      "2025-05-21",
      "2025-04-11-preview",
      "2025-03-01-preview",
      "2024-09-27",
    ],
  },
  "setDestinationEndpoints": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureDataTransfer/connections/{connectionName}/flows/{flowName}/setDestinationEndpoints",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "endpoints",
        "wire": "endpoints",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-29-preview",
      "2026-02-06-preview",
      "2025-10-10-preview",
      "2025-05-30-preview",
      "2025-05-21",
      "2025-04-11-preview",
      "2025-03-01-preview",
      "2024-09-27",
    ],
  },
  "setPassphrase": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureDataTransfer/connections/{connectionName}/flows/{flowName}/setPassphrase",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "value",
        "wire": "value",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-29-preview",
      "2026-02-06-preview",
      "2025-10-10-preview",
      "2025-05-30-preview",
      "2025-05-21",
      "2025-04-11-preview",
      "2025-03-01-preview",
      "2024-09-27",
    ],
  },
  "setSourceAddresses": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureDataTransfer/connections/{connectionName}/flows/{flowName}/setSourceAddresses",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "values",
        "wire": "values",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-29-preview",
      "2026-02-06-preview",
      "2025-10-10-preview",
      "2025-05-30-preview",
      "2025-05-21",
      "2025-04-11-preview",
      "2025-03-01-preview",
      "2024-09-27",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.AzureDataTransfer",
    "resourceType": "connections/flows",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureDataTransfer/connections/{connectionName}/flows/{flowName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "connectionName": "connectionName",
      "flowName": "name",
    },
    "knownApiVersions": [
      "2026-06-29-preview",
      "2026-02-06-preview",
      "2025-10-10-preview",
      "2025-05-30-preview",
      "2025-05-21",
      "2025-04-11-preview",
      "2025-03-01-preview",
      "2024-09-27",
      "2024-09-11",
      "2024-05-07",
      "2024-01-25",
      "2023-10-11-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-05-21",
        null,
      ],
      [
        "tags",
        "2024-01-25",
        null,
      ],
      [
        "location",
        "2024-01-25",
        null,
      ],
      [
        "properties",
        "2024-01-25",
        null,
      ],
      [
        "properties.connection",
        "2024-01-25",
        null,
      ],
      [
        "properties.connection.name",
        "2024-01-25",
        null,
      ],
      [
        "properties.connection.id",
        "2024-01-25",
        null,
      ],
      [
        "properties.connection.location",
        "2024-01-25",
        null,
      ],
      [
        "properties.connection.subscriptionName",
        "2024-01-25",
        null,
      ],
      [
        "properties.keyVaultUri",
        "2024-01-25",
        null,
      ],
      [
        "properties.status",
        "2024-01-25",
        null,
      ],
      [
        "properties.storageAccountName",
        "2024-01-25",
        null,
      ],
      [
        "properties.storageAccountId",
        "2024-01-25",
        null,
      ],
      [
        "properties.storageContainerName",
        "2024-01-25",
        null,
      ],
      [
        "properties.storageTableName",
        "2025-05-21",
        null,
      ],
      [
        "properties.serviceBusQueueId",
        "2024-01-25",
        null,
      ],
      [
        "properties.flowProfile",
        "2025-05-30-preview",
        null,
      ],
      [
        "properties.flowProfile.pipeline",
        "2025-05-21",
        null,
      ],
      [
        "properties.flowProfile.name",
        "2025-05-21",
        null,
      ],
      [
        "properties.flowProfile.replicationScenario",
        "2025-05-21",
        null,
      ],
      [
        "properties.flowProfile.flowProfileId",
        "2025-05-21",
        null,
      ],
      [
        "properties.flowProfile.status",
        "2025-05-21",
        null,
      ],
      [
        "properties.flowProfile.description",
        "2025-05-21",
        null,
      ],
      [
        "properties.flowDataType",
        "2025-05-30-preview",
        null,
      ],
      [
        "properties.flowType",
        "2024-01-25",
        null,
      ],
      [
        "properties.dataType",
        "2024-01-25",
        null,
      ],
      [
        "properties.policies",
        "2024-01-25",
        null,
      ],
      [
        "properties.schema",
        "2024-01-25",
        null,
      ],
      [
        "properties.schema.id",
        "2024-01-25",
        null,
      ],
      [
        "properties.schema.connectionId",
        "2024-01-25",
        null,
      ],
      [
        "properties.schema.status",
        "2024-01-25",
        null,
      ],
      [
        "properties.schema.name",
        "2024-01-25",
        null,
      ],
      [
        "properties.schema.content",
        "2024-01-25",
        null,
      ],
      [
        "properties.schema.direction",
        "2024-05-07",
        null,
      ],
      [
        "properties.schema.schemaUri",
        "2024-09-11",
        null,
      ],
      [
        "properties.schema.schemaType",
        "2024-09-11",
        null,
      ],
      [
        "properties.messagingOptions",
        "2024-01-25",
        null,
      ],
      [
        "properties.messagingOptions.billingTier",
        "2024-01-25",
        null,
      ],
      [
        "properties.messagingOptions.performancePriority",
        "2025-05-30-preview",
        null,
      ],
      [
        "properties.apiFlowOptions",
        "2025-05-21",
        null,
      ],
      [
        "properties.apiFlowOptions.remoteEndpoint",
        "2025-05-21",
        null,
      ],
      [
        "properties.apiFlowOptions.cname",
        "2025-05-21",
        null,
      ],
      [
        "properties.apiFlowOptions.apiMode",
        "2025-05-21",
        null,
      ],
      [
        "properties.apiFlowOptions.identityTranslation",
        "2025-05-21",
        null,
      ],
      [
        "properties.apiFlowOptions.senderClientId",
        "2025-05-21",
        null,
      ],
      [
        "properties.apiFlowOptions.remoteCallingModeClientId",
        "2025-05-21",
        null,
      ],
      [
        "properties.apiFlowOptions.audienceOverride",
        "2025-05-21",
        null,
      ],
      [
        "properties.apiFlowOptions.authentication",
        "2025-05-30-preview",
        null,
      ],
      [
        "properties.apiFlowOptions.authentication[].type",
        "2025-05-21",
        null,
      ],
      [
        "properties.apiFlowOptions.authentication[].instance",
        "2025-05-21",
        null,
      ],
      [
        "properties.apiFlowOptions.authentication[].tenantId",
        "2025-05-21",
        null,
      ],
      [
        "properties.apiFlowOptions.authentication[].authority",
        "2025-05-21",
        null,
      ],
      [
        "properties.apiFlowOptions.authentication[].applicationIds",
        "2025-05-21",
        null,
      ],
      [
        "properties.apiFlowOptions.authentication[].audience",
        "2025-05-21",
        null,
      ],
      [
        "properties.apiFlowOptions.authentication[].clientIdOverride",
        "2025-05-21",
        null,
      ],
      [
        "properties.apiFlowOptions.authentication[].identityTranslation",
        "2025-05-21",
        null,
      ],
      [
        "properties.apiFlowOptions.remoteEndpointSettings",
        "2025-05-30-preview",
        null,
      ],
      [
        "properties.apiFlowOptions.remoteEndpointSettings.endpoint",
        "2025-05-21",
        null,
      ],
      [
        "properties.apiFlowOptions.remoteEndpointSettings.authentication",
        "2025-05-21",
        null,
      ],
      [
        "properties.apiFlowOptions.remoteEndpointSettings.authentication[].type",
        "2025-05-21",
        null,
      ],
      [
        "properties.apiFlowOptions.remoteEndpointSettings.authentication[].instance",
        "2025-05-21",
        null,
      ],
      [
        "properties.apiFlowOptions.remoteEndpointSettings.authentication[].tenantId",
        "2025-05-21",
        null,
      ],
      [
        "properties.apiFlowOptions.remoteEndpointSettings.authentication[].authority",
        "2025-05-21",
        null,
      ],
      [
        "properties.apiFlowOptions.remoteEndpointSettings.authentication[].applicationIds",
        "2025-05-21",
        null,
      ],
      [
        "properties.apiFlowOptions.remoteEndpointSettings.authentication[].audience",
        "2025-05-21",
        null,
      ],
      [
        "properties.apiFlowOptions.remoteEndpointSettings.authentication[].clientIdOverride",
        "2025-05-21",
        null,
      ],
      [
        "properties.apiFlowOptions.remoteEndpointSettings.authentication[].identityTranslation",
        "2025-05-21",
        null,
      ],
      [
        "properties.customerManagedKeyVaultUri",
        "2024-09-11",
        null,
      ],
      [
        "properties.streamId",
        "2024-09-27",
        null,
      ],
      [
        "properties.streamProtocol",
        "2024-09-27",
        null,
      ],
      [
        "properties.streamLatency",
        "2024-09-27",
        null,
      ],
      [
        "properties.passphrase",
        "2024-09-27",
        null,
      ],
      [
        "properties.sourceAddresses",
        "2024-09-27",
        null,
      ],
      [
        "properties.sourceAddresses.sourceAddresses",
        "2024-09-27",
        null,
      ],
      [
        "properties.destinationEndpoints",
        "2024-09-27",
        null,
      ],
      [
        "properties.destinationEndpointPorts",
        "2024-09-27",
        null,
      ],
      [
        "properties.eventHubId",
        "2025-05-21",
        null,
      ],
      [
        "properties.consumerGroup",
        "2025-05-21",
        null,
      ],
      [
        "plan",
        "2024-01-25",
        null,
      ],
      [
        "plan.name",
        "2024-01-25",
        null,
      ],
      [
        "plan.publisher",
        "2024-01-25",
        null,
      ],
      [
        "plan.product",
        "2024-01-25",
        null,
      ],
      [
        "plan.promotionCode",
        "2024-01-25",
        null,
      ],
      [
        "plan.version",
        "2024-01-25",
        null,
      ],
      [
        "identity",
        "2024-01-25",
        null,
      ],
      [
        "identity.type",
        "2024-01-25",
        null,
      ],
      [
        "identity.userAssignedIdentities",
        "2024-01-25",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const SelectedResourceInput = z.object({
  "name": z.string().describe("Name of the connection").nullish(),
  "id": z.string().describe("Id of the connection"),
  "location": z.string().describe(
    "Location of the connection Set at create; cannot change.",
  ).nullish(),
  "subscriptionName": z.string().describe(
    "Name of the subscription with the connection",
  ).nullish(),
});

const FlowProfileMetadataInput = z.object({
  "pipeline": z.string().describe(
    "The name of the parent Pipeline Azure resource associated with this FlowProfile.",
  ),
  "name": z.string().describe("The name of the FlowProfile."),
  "replicationScenario": z.string().describe(
    "The data replication scenario handled by this FlowProfile. Please note, that this value cannot be updated after creation. See the FlowProfilePatchProperties to see updateable properties. Known values: Messaging, API, Stream, Files, SoftwareArtifacts, Complex.",
  ),
  "flowProfileId": z.string().describe(
    "A guid represented as a string for the FlowProfile resource, assigned by the system.",
  ),
  "status": z.string().describe(
    "The operational status of the FlowProfile. Known values: Obsolete, Enabled, Disabled.",
  ),
  "description": z.string().describe(
    "A description of the FlowProfile and its rulesets. The description should describe the flowprofile's purpose and rulesets applied.",
  ),
});

const SchemaInput = z.object({
  "id": z.string().describe("ID associated with this schema").nullish(),
  "connectionId": z.string().describe(
    "Connection ID associated with this schema",
  ).nullish(),
  "status": z.string().describe(
    "Status of the schema Known values: New, Approved.",
  ).nullish(),
  "name": z.string().describe("Name of the schema").nullish(),
  "content": z.string().describe("Content of the schema").nullish(),
  "direction": z.string().describe(
    "The direction of the schema. Known values: Send, Receive.",
  ).nullish(),
  "schemaUri": z.string().describe(
    "Uri containing SAS token for the zipped schema",
  ).nullish(),
  "schemaType": z.string().describe("The Schema Type Known values: Xsd, Zip.")
    .nullish(),
});

const MessagingOptionsInput = z.object({
  "billingTier": z.string().describe(
    "Billing tier for this messaging flow Known values: BlobTransport, Standard, Premium.",
  ).nullish(),
  "performancePriority": z.string().describe(
    "Field indicating whether to enable guaranteed delivery on the flow or not. The default disabled option chooses speed over consistency. When enabled, messages are delivered with minimal delay, but delivery is not guaranteed under all conditions Known values: Enabled, Disabled.",
  ).nullish(),
});

const AuthenticationInput = z.object({
  "type": z.string().describe(
    "Type of authentication mechanism. JWT by default. Known values: JWT, None.",
  ).nullish(),
  "instance": z.string().describe(
    "The identity provider's token service instance.",
  ).nullish(),
  "tenantId": z.string().describe(
    "A unique identifier representing the tenant of the identity provider's token service.",
  ).nullish(),
  "authority": z.string().describe(
    "The full URL endpoint used to acquire tokens, typically combining the instance and tenant ID to target a specific authentication context.",
  ).nullish(),
  "applicationIds": z.array(z.string()).describe(
    "List of applicationIds allowed to authorize to this flow. This is used as an alternative to the RBAC authorization check.",
  ).nullish(),
  "audience": z.string().describe(
    "Audience of the identity of the remote endpoint service. By default, remoteEndpointSettings.endpoint will be used if a value is not provided.",
  ).nullish(),
  "clientIdOverride": z.string().describe(
    "The Flow can use an Entra app identity that is provided by the Flow user to obtain the token to call the remote endpoint. This field specifies the user provided app's clientId.",
  ).nullish(),
  "identityTranslation": z.string().describe(
    "Determines which identity to use for extracting the user token for Azure Data Transfer API Flow. Known values: UserIdentity, ServiceIdentity.",
  ).nullish(),
});

const RemoteEndpointSettingsInput = z.object({
  "endpoint": z.string().describe("The remote endpoint uri all API calls."),
  "authentication": z.array(AuthenticationInput).describe(
    "Optional and for advanced used only. A list of authentication methods to use when accessing the remote endpoint. If not provided, the default S2S authentication using Entra (API Flow Managed Identity) and RBAC will be applied.",
  ).nullish(),
});

const ApiFlowOptionsInput = z.object({
  "remoteEndpoint": z.string().describe(
    "Remote host to which communication needs to be made. The property has reached end of life support starting version 2025-05-30-preview. Please create and use the remoteEndpointSettings.endpoint property instead.",
  ).nullish(),
  "cname": z.string().describe(
    "Unique CNAME to represent the Azure Data Transfer API Flow instance",
  ).nullish(),
  "apiMode": z.string().describe(
    "Remote Calling Mode in the Azure Data Transfer API Flow, which describes how the API Flow will be invoked Known values: SDK, Endpoint.",
  ).nullish(),
  "identityTranslation": z.string().describe(
    "Determines which identity to use for extracting the user token for Azure Data Transfer API Flow. The property has reached end of life support starting version 2025-05-30-preview. Please create and use the authentication property instead. Known values: UserIdentity, ServiceIdentity.",
  ).nullish(),
  "senderClientId": z.string().describe(
    "Sender's app user assigned Manage Identity client ID. The property has reached end of life support starting version 2025-05-30-preview. Please create and use the authentication property instead.",
  ).nullish(),
  "remoteCallingModeClientId": z.string().describe(
    "Remote stub app registration Client ID. The property has reached end of life support starting version 2025-05-30-preview. Please create and use the authentication property instead.",
  ).nullish(),
  "audienceOverride": z.string().describe(
    "Optional field to override the audience of the remote endpoint. The property has reached end of life support starting version 2025-05-30-preview. Please create and use the authentication property instead.",
  ).nullish(),
  "authentication": z.array(AuthenticationInput).describe(
    "Optional and for advanced used only. A list of authentication methods to use when accessing the Azure Data Transfer API Flow. If not provided, the default S2S authentication using Entra (API Flow Managed Identity) and RBAC will be applied.",
  ).nullish(),
  "remoteEndpointSettings": RemoteEndpointSettingsInput.describe(
    "Defines the destination remote endpoint for the API calls.",
  ).nullish(),
});

const StreamSourceAddressesInput = z.object({
  "sourceAddresses": z.array(z.string()).describe(
    "A source IP address or CIDR range",
  ).nullish(),
});

const FlowPropertiesInput = z.object({
  "connection": SelectedResourceInput.describe(
    "The connection associated with this flow",
  ).nullish(),
  "keyVaultUri": z.string().describe(
    "URI to a Key Vault Secret containing a SAS token.",
  ).nullish(),
  "status": z.string().describe(
    "Status of the current flow Known values: Enabled, Disabled.",
  ).nullish(),
  "storageAccountName": z.string().describe("Storage Account").nullish(),
  "storageAccountId": z.string().describe("Storage Account ID").nullish(),
  "storageContainerName": z.string().describe("Storage Container Name")
    .nullish(),
  "storageTableName": z.string().describe("Storage Table Name").nullish(),
  "serviceBusQueueId": z.string().describe("Service Bus Queue ID").nullish(),
  "flowProfile": FlowProfileMetadataInput.describe(
    "Type of FlowProfile to use for transfer via the flow.",
  ).nullish(),
  "flowDataType": z.string().describe(
    "The Flow's data class. Known values: ServiceBus, EventHub, ApiEndpoint, ApiSDK, Video, Blob, Table.",
  ).nullish(),
  "flowType": z.string().describe(
    "The flow type for this flow. The property has reached end of life support starting version 2025-05-30-preview. Please create and use a FlowProfile resource instead. Known values: Unknown, Complex, DevSecOps, Messaging, Mission, MicrosoftInternal, BasicFiles, Data, Standard, StreamingVideo, Opaque, MissionOpaqueXML, DiskImages, API.",
  ).nullish(),
  "dataType": z.string().describe(
    "Type of data to transfer via the flow. The property has reached end of life support starting version 2025-05-30-preview. Please create and use a FlowProfile resource instead. Known values: Blob, Table.",
  ).nullish(),
  "policies": z.array(z.string()).describe(
    "The policies for this flow. The property has reached end of life support starting version 2025-05-30-preview. Please create and use a FlowProfile resource instead.",
  ).nullish(),
  "schema": SchemaInput.describe(
    "The selected schema for this flow. The property has reached end of life support starting version 2025-05-30-preview. Please create and use a FlowProfile resource instead.",
  ).nullish(),
  "messagingOptions": MessagingOptionsInput.describe(
    "The messaging options for this flow",
  ).nullish(),
  "apiFlowOptions": ApiFlowOptionsInput.describe(
    "The API Flow configuration options for Azure Data Transfer API Flow type.",
  ).nullish(),
  "customerManagedKeyVaultUri": z.string().describe(
    "The URI to the customer managed key for this flow",
  ).nullish(),
  "streamId": z.string().describe("The flow stream identifier").nullish(),
  "streamProtocol": z.string().describe(
    "The protocol of the stream Known values: UDP, SRT, RTP.",
  ).nullish(),
  "streamLatency": z.number().int().describe(
    "The latency of the stream in milliseconds",
  ).nullish(),
  "passphrase": z.string().meta({ sensitive: true }).describe(
    "The passphrase used for SRT streams",
  ).nullish(),
  "sourceAddresses": StreamSourceAddressesInput.describe(
    "The source IP address and CIDR ranges of the stream",
  ).nullish(),
  "destinationEndpoints": z.array(z.string()).describe(
    "The destination endpoints of the stream",
  ).nullish(),
  "destinationEndpointPorts": z.array(z.number().int()).describe(
    "The destination endpoint ports of the stream",
  ).nullish(),
  "eventHubId": z.string().describe("Event Hub ID").nullish(),
  "consumerGroup": z.string().describe("Event Hub Consumer Group").nullish(),
});

const PlanInput = z.object({
  "name": z.string().describe(
    "A user defined name of the 3rd Party Artifact that is being procured.",
  ),
  "publisher": z.string().describe(
    "The publisher of the 3rd Party Artifact that is being bought. E.g. NewRelic",
  ),
  "product": z.string().describe(
    "The 3rd Party artifact that is being procured. E.g. NewRelic. Product maps to the OfferID specified for the artifact at the time of Data Market onboarding.",
  ),
  "promotionCode": z.string().describe(
    "A publisher provided promotion code as provisioned in Data Market for the said product/artifact.",
  ).nullish(),
  "version": z.string().describe("The version of the desired product/artifact.")
    .nullish(),
});

const UserAssignedIdentityInput = z.object({});

const ManagedServiceIdentityInput = z.object({
  "type": z.string().describe(
    "The type of managed identity assigned to this resource. Known values: None, SystemAssigned, UserAssigned, SystemAssigned,UserAssigned, SystemAssigned, UserAssigned.",
  ),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityInput.nullable().nullable(),
  ).describe("The identities assigned to this resource by the user.").nullish(),
});

const SelectedResourceCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "id": z.string().nullish(),
  "location": z.string().nullish(),
  "subscriptionName": z.string().nullish(),
});

const FlowProfileMetadataCreate: z.ZodType = z.object({
  "pipeline": z.string().nullish(),
  "name": z.string().nullish(),
  "replicationScenario": z.string().nullish(),
  "flowProfileId": z.string().nullish(),
  "status": z.string().nullish(),
  "description": z.string().nullish(),
});

const SchemaCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "connectionId": z.string().nullish(),
  "status": z.string().nullish(),
  "name": z.string().nullish(),
  "content": z.string().nullish(),
  "direction": z.string().nullish(),
  "schemaUri": z.string().nullish(),
  "schemaType": z.string().nullish(),
});

const MessagingOptionsCreate: z.ZodType = z.object({
  "billingTier": z.string().nullish(),
  "performancePriority": z.string().nullish(),
});

const AuthenticationCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "instance": z.string().nullish(),
  "tenantId": z.string().nullish(),
  "authority": z.string().nullish(),
  "applicationIds": z.array(z.string()).nullish(),
  "audience": z.string().nullish(),
  "clientIdOverride": z.string().nullish(),
  "identityTranslation": z.string().nullish(),
});

const RemoteEndpointSettingsCreate: z.ZodType = z.object({
  "endpoint": z.string().nullish(),
  "authentication": z.array(AuthenticationCreate).nullish(),
});

const ApiFlowOptionsCreate: z.ZodType = z.object({
  "remoteEndpoint": z.string().nullish(),
  "cname": z.string().nullish(),
  "apiMode": z.string().nullish(),
  "identityTranslation": z.string().nullish(),
  "senderClientId": z.string().nullish(),
  "remoteCallingModeClientId": z.string().nullish(),
  "audienceOverride": z.string().nullish(),
  "authentication": z.array(AuthenticationCreate).nullish(),
  "remoteEndpointSettings": RemoteEndpointSettingsCreate.nullish(),
});

const StreamSourceAddressesCreate: z.ZodType = z.object({
  "sourceAddresses": z.array(z.string()).nullish(),
});

const FlowPropertiesCreate: z.ZodType = z.object({
  "connection": SelectedResourceCreate.nullish(),
  "keyVaultUri": z.string().nullish(),
  "status": z.string().nullish(),
  "storageAccountName": z.string().nullish(),
  "storageAccountId": z.string().nullish(),
  "storageContainerName": z.string().nullish(),
  "storageTableName": z.string().nullish(),
  "serviceBusQueueId": z.string().nullish(),
  "flowProfile": FlowProfileMetadataCreate.nullish(),
  "flowDataType": z.string().nullish(),
  "flowType": z.string().nullish(),
  "dataType": z.string().nullish(),
  "policies": z.array(z.string()).nullish(),
  "schema": SchemaCreate.nullish(),
  "messagingOptions": MessagingOptionsCreate.nullish(),
  "apiFlowOptions": ApiFlowOptionsCreate.nullish(),
  "customerManagedKeyVaultUri": z.string().nullish(),
  "streamId": z.string().nullish(),
  "streamProtocol": z.string().nullish(),
  "streamLatency": z.number().int().nullish(),
  "passphrase": z.string().nullish(),
  "sourceAddresses": StreamSourceAddressesCreate.nullish(),
  "destinationEndpoints": z.array(z.string()).nullish(),
  "destinationEndpointPorts": z.array(z.number().int()).nullish(),
  "eventHubId": z.string().nullish(),
  "consumerGroup": z.string().nullish(),
});

const PlanCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "publisher": z.string().nullish(),
  "product": z.string().nullish(),
  "promotionCode": z.string().nullish(),
  "version": z.string().nullish(),
});

const UserAssignedIdentityCreate: z.ZodType = z.object({});

const ManagedServiceIdentityCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityCreate.nullable().nullable(),
  ).nullish(),
});

const FlowsPatchPropertiesUpdate: z.ZodType = z.object({
  "streamProtocol": z.string().nullish(),
  "passphrase": z.string().nullish(),
  "streamId": z.string().nullish(),
  "streamLatency": z.number().int().nullish(),
});

const UserAssignedIdentityUpdate: z.ZodType = z.object({});

const ManagedServiceIdentityUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityUpdate.nullable().nullable(),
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

const SelectedResource = z.looseObject({
  "name": z.string().describe("Name of the connection").nullish(),
  "id": z.string().describe("Id of the connection").nullish(),
  "location": z.string().describe("Location of the connection").nullish(),
  "subscriptionName": z.string().describe(
    "Name of the subscription with the connection",
  ).nullish(),
});

const FlowProfileMetadata = z.looseObject({
  "pipeline": z.string().describe(
    "The name of the parent Pipeline Azure resource associated with this FlowProfile.",
  ).nullish(),
  "name": z.string().describe("The name of the FlowProfile.").nullish(),
  "replicationScenario": z.string().describe(
    "The data replication scenario handled by this FlowProfile. Please note, that this value cannot be updated after creation. See the FlowProfilePatchProperties to see updateable properties.",
  ).nullish(),
  "flowProfileId": z.string().describe(
    "A guid represented as a string for the FlowProfile resource, assigned by the system.",
  ).nullish(),
  "status": z.string().describe("The operational status of the FlowProfile.")
    .nullish(),
  "description": z.string().describe(
    "A description of the FlowProfile and its rulesets. The description should describe the flowprofile's purpose and rulesets applied.",
  ).nullish(),
});

const Schema = z.looseObject({
  "id": z.string().describe("ID associated with this schema").nullish(),
  "connectionId": z.string().describe(
    "Connection ID associated with this schema",
  ).nullish(),
  "status": z.string().describe("Status of the schema").nullish(),
  "name": z.string().describe("Name of the schema").nullish(),
  "content": z.string().describe("Content of the schema").nullish(),
  "direction": z.string().describe("The direction of the schema.").nullish(),
  "schemaUri": z.string().describe(
    "Uri containing SAS token for the zipped schema",
  ).nullish(),
  "schemaType": z.string().describe("The Schema Type").nullish(),
});

const MessagingOptions = z.looseObject({
  "billingTier": z.string().describe("Billing tier for this messaging flow")
    .nullish(),
  "performancePriority": z.string().describe(
    "Field indicating whether to enable guaranteed delivery on the flow or not. The default disabled option chooses speed over consistency. When enabled, messages are delivered with minimal delay, but delivery is not guaranteed under all conditions",
  ).nullish(),
});

const Authentication = z.looseObject({
  "type": z.string().describe(
    "Type of authentication mechanism. JWT by default.",
  ).nullish(),
  "instance": z.string().describe(
    "The identity provider's token service instance.",
  ).nullish(),
  "tenantId": z.string().describe(
    "A unique identifier representing the tenant of the identity provider's token service.",
  ).nullish(),
  "authority": z.string().describe(
    "The full URL endpoint used to acquire tokens, typically combining the instance and tenant ID to target a specific authentication context.",
  ).nullish(),
  "applicationIds": z.array(z.string()).describe(
    "List of applicationIds allowed to authorize to this flow. This is used as an alternative to the RBAC authorization check.",
  ).nullish(),
  "audience": z.string().describe(
    "Audience of the identity of the remote endpoint service. By default, remoteEndpointSettings.endpoint will be used if a value is not provided.",
  ).nullish(),
  "clientIdOverride": z.string().describe(
    "The Flow can use an Entra app identity that is provided by the Flow user to obtain the token to call the remote endpoint. This field specifies the user provided app's clientId.",
  ).nullish(),
  "identityTranslation": z.string().describe(
    "Determines which identity to use for extracting the user token for Azure Data Transfer API Flow.",
  ).nullish(),
});

const RemoteEndpointSettings = z.looseObject({
  "endpoint": z.string().describe("The remote endpoint uri all API calls.")
    .nullish(),
  "authentication": z.array(Authentication).describe(
    "Optional and for advanced used only. A list of authentication methods to use when accessing the remote endpoint. If not provided, the default S2S authentication using Entra (API Flow Managed Identity) and RBAC will be applied.",
  ).nullish(),
});

const ApiFlowOptions = z.looseObject({
  "remoteEndpoint": z.string().describe(
    "Remote host to which communication needs to be made. The property has reached end of life support starting version 2025-05-30-preview. Please create and use the remoteEndpointSettings.endpoint property instead.",
  ).nullish(),
  "cname": z.string().describe(
    "Unique CNAME to represent the Azure Data Transfer API Flow instance",
  ).nullish(),
  "apiMode": z.string().describe(
    "Remote Calling Mode in the Azure Data Transfer API Flow, which describes how the API Flow will be invoked",
  ).nullish(),
  "identityTranslation": z.string().describe(
    "Determines which identity to use for extracting the user token for Azure Data Transfer API Flow. The property has reached end of life support starting version 2025-05-30-preview. Please create and use the authentication property instead.",
  ).nullish(),
  "senderClientId": z.string().describe(
    "Sender's app user assigned Manage Identity client ID. The property has reached end of life support starting version 2025-05-30-preview. Please create and use the authentication property instead.",
  ).nullish(),
  "remoteCallingModeClientId": z.string().describe(
    "Remote stub app registration Client ID. The property has reached end of life support starting version 2025-05-30-preview. Please create and use the authentication property instead.",
  ).nullish(),
  "audienceOverride": z.string().describe(
    "Optional field to override the audience of the remote endpoint. The property has reached end of life support starting version 2025-05-30-preview. Please create and use the authentication property instead.",
  ).nullish(),
  "authentication": z.array(Authentication).describe(
    "Optional and for advanced used only. A list of authentication methods to use when accessing the Azure Data Transfer API Flow. If not provided, the default S2S authentication using Entra (API Flow Managed Identity) and RBAC will be applied.",
  ).nullish(),
  "remoteEndpointSettings": RemoteEndpointSettings.describe(
    "Defines the destination remote endpoint for the API calls.",
  ).nullish(),
});

const StreamSourceAddresses = z.looseObject({
  "sourceAddresses": z.array(z.string()).describe(
    "A source IP address or CIDR range",
  ).nullish(),
});

const FlowProperties = z.looseObject({
  "connection": SelectedResource.describe(
    "The connection associated with this flow",
  ).nullish(),
  "flowId": z.string().describe("Dataflow GUID associated with this flow")
    .nullish(),
  "keyVaultUri": z.string().describe(
    "URI to a Key Vault Secret containing a SAS token.",
  ).nullish(),
  "linkStatus": z.string().describe("Link status of the current flow")
    .nullish(),
  "linkedFlowId": z.string().describe("Resource ID of the linked flow")
    .nullish(),
  "status": z.string().describe("Status of the current flow").nullish(),
  "forceDisabledStatus": z.array(z.string()).describe(
    "Force disablement status of the current flow",
  ).nullish(),
  "storageAccountName": z.string().describe("Storage Account").nullish(),
  "storageAccountId": z.string().describe("Storage Account ID").nullish(),
  "storageContainerName": z.string().describe("Storage Container Name")
    .nullish(),
  "storageTableName": z.string().describe("Storage Table Name").nullish(),
  "serviceBusQueueId": z.string().describe("Service Bus Queue ID").nullish(),
  "flowProfile": FlowProfileMetadata.describe(
    "Type of FlowProfile to use for transfer via the flow.",
  ).nullish(),
  "flowDataType": z.string().describe("The Flow's data class.").nullish(),
  "flowType": z.string().describe(
    "The flow type for this flow. The property has reached end of life support starting version 2025-05-30-preview. Please create and use a FlowProfile resource instead.",
  ).nullish(),
  "dataType": z.string().describe(
    "Type of data to transfer via the flow. The property has reached end of life support starting version 2025-05-30-preview. Please create and use a FlowProfile resource instead.",
  ).nullish(),
  "provisioningState": z.string().describe("Provisioning state of the flow")
    .nullish(),
  "policies": z.array(z.string()).describe(
    "The policies for this flow. The property has reached end of life support starting version 2025-05-30-preview. Please create and use a FlowProfile resource instead.",
  ).nullish(),
  "schema": Schema.describe(
    "The selected schema for this flow. The property has reached end of life support starting version 2025-05-30-preview. Please create and use a FlowProfile resource instead.",
  ).nullish(),
  "messagingOptions": MessagingOptions.describe(
    "The messaging options for this flow",
  ).nullish(),
  "apiFlowOptions": ApiFlowOptions.describe(
    "The API Flow configuration options for Azure Data Transfer API Flow type.",
  ).nullish(),
  "customerManagedKeyVaultUri": z.string().describe(
    "The URI to the customer managed key for this flow",
  ).nullish(),
  "streamId": z.string().describe("The flow stream identifier").nullish(),
  "streamProtocol": z.string().describe("The protocol of the stream").nullish(),
  "streamLatency": z.number().int().describe(
    "The latency of the stream in milliseconds",
  ).nullish(),
  "passphrase": z.string().meta({ sensitive: true }).describe(
    "The passphrase used for SRT streams",
  ).nullish(),
  "sourceAddresses": StreamSourceAddresses.describe(
    "The source IP address and CIDR ranges of the stream",
  ).nullish(),
  "destinationEndpoints": z.array(z.string()).describe(
    "The destination endpoints of the stream",
  ).nullish(),
  "destinationEndpointPorts": z.array(z.number().int()).describe(
    "The destination endpoint ports of the stream",
  ).nullish(),
  "eventHubId": z.string().describe("Event Hub ID").nullish(),
  "consumerGroup": z.string().describe("Event Hub Consumer Group").nullish(),
});

const Plan = z.looseObject({
  "name": z.string().describe(
    "A user defined name of the 3rd Party Artifact that is being procured.",
  ).nullish(),
  "publisher": z.string().describe(
    "The publisher of the 3rd Party Artifact that is being bought. E.g. NewRelic",
  ).nullish(),
  "product": z.string().describe(
    "The 3rd Party artifact that is being procured. E.g. NewRelic. Product maps to the OfferID specified for the artifact at the time of Data Market onboarding.",
  ).nullish(),
  "promotionCode": z.string().describe(
    "A publisher provided promotion code as provisioned in Data Market for the said product/artifact.",
  ).nullish(),
  "version": z.string().describe("The version of the desired product/artifact.")
    .nullish(),
});

const UserAssignedIdentity = z.looseObject({
  "principalId": z.string().describe(
    "The principal ID of the assigned identity.",
  ).nullish(),
  "clientId": z.string().describe("The client ID of the assigned identity.")
    .nullish(),
});

const ManagedServiceIdentity = z.looseObject({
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

const Flow = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe(
    "The name for the flow to perform the operation on.",
  ).nullish(),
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
  "properties": FlowProperties.describe("Properties of flow").nullish(),
  "plan": Plan.describe("Details of the resource plan.").nullish(),
  "identity": ManagedServiceIdentity.describe(
    "The managed service identities assigned to this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": FlowPropertiesCreate.nullish(),
  "plan": PlanCreate.nullish(),
  "identity": ManagedServiceIdentityCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": FlowsPatchPropertiesUpdate.nullish(),
  "identity": ManagedServiceIdentityUpdate.nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
});

const REQUIRED: string[] = ["location"];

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
  "connectionName": z.string().describe("Path parameter connectionName.")
    .optional(),
  "name": z.string().describe(
    "Name of the connection-flow (path parameter flowName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": z.object({
    "connection": SelectedResourceInput.describe(
      "The connection associated with this flow",
    ).nullish(),
    "keyVaultUri": z.string().describe(
      "URI to a Key Vault Secret containing a SAS token.",
    ).nullish(),
    "status": z.string().describe(
      "Status of the current flow Known values: Enabled, Disabled.",
    ).nullish(),
    "storageAccountName": z.string().describe("Storage Account").nullish(),
    "storageAccountId": z.string().describe("Storage Account ID").nullish(),
    "storageContainerName": z.string().describe("Storage Container Name")
      .nullish(),
    "storageTableName": z.string().describe("Storage Table Name").nullish(),
    "serviceBusQueueId": z.string().describe("Service Bus Queue ID").nullish(),
    "flowProfile": FlowProfileMetadataInput.describe(
      "Type of FlowProfile to use for transfer via the flow.",
    ).nullish(),
    "flowDataType": z.string().describe(
      "The Flow's data class. Known values: ServiceBus, EventHub, ApiEndpoint, ApiSDK, Video, Blob, Table.",
    ).nullish(),
    "flowType": z.string().describe(
      "The flow type for this flow. The property has reached end of life support starting version 2025-05-30-preview. Please create and use a FlowProfile resource instead. Known values: Unknown, Complex, DevSecOps, Messaging, Mission, MicrosoftInternal, BasicFiles, Data, Standard, StreamingVideo, Opaque, MissionOpaqueXML, DiskImages, API.",
    ).nullish(),
    "dataType": z.string().describe(
      "Type of data to transfer via the flow. The property has reached end of life support starting version 2025-05-30-preview. Please create and use a FlowProfile resource instead. Known values: Blob, Table.",
    ).nullish(),
    "policies": z.array(z.string()).describe(
      "The policies for this flow. The property has reached end of life support starting version 2025-05-30-preview. Please create and use a FlowProfile resource instead.",
    ).nullish(),
    "schema": SchemaInput.describe(
      "The selected schema for this flow. The property has reached end of life support starting version 2025-05-30-preview. Please create and use a FlowProfile resource instead.",
    ).nullish(),
    "messagingOptions": MessagingOptionsInput.describe(
      "The messaging options for this flow",
    ).nullish(),
    "apiFlowOptions": ApiFlowOptionsInput.describe(
      "The API Flow configuration options for Azure Data Transfer API Flow type.",
    ).nullish(),
    "customerManagedKeyVaultUri": z.string().describe(
      "The URI to the customer managed key for this flow",
    ).nullish(),
    "streamId": z.string().describe("The flow stream identifier").nullish(),
    "streamProtocol": z.string().describe(
      "The protocol of the stream Known values: UDP, SRT, RTP.",
    ).nullish(),
    "streamLatency": z.number().int().describe(
      "The latency of the stream in milliseconds",
    ).nullish(),
    "passphrase": z.string().meta({ sensitive: true }).describe(
      "The passphrase used for SRT streams",
    ).nullish(),
    "sourceAddresses": StreamSourceAddressesInput.describe(
      "The source IP address and CIDR ranges of the stream",
    ).nullish(),
    "destinationEndpoints": z.array(z.string()).describe(
      "The destination endpoints of the stream",
    ).nullish(),
    "destinationEndpointPorts": z.array(z.number().int()).describe(
      "The destination endpoint ports of the stream",
    ).nullish(),
    "eventHubId": z.string().describe("Event Hub ID").nullish(),
    "consumerGroup": z.string().describe("Event Hub Consumer Group").nullish(),
  }).describe("Properties of flow").nullish(),
  "plan": PlanInput.describe("Details of the resource plan.").nullish(),
  "identity": ManagedServiceIdentityInput.describe(
    "The managed service identities assigned to this resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.AzureDataTransfer/connections/flows. Registered at `@swamp/azure/azuredatatransfer/connection-flow`. */
export const model = {
  type: "@swamp/azure/azuredatatransfer/connection-flow",
  version: "2026.12.17.1",
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description:
        "Microsoft.AzureDataTransfer/connections/flows as last read from Azure",
      schema: Flow,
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
      description: "A connection-flow found by list, named from its ARM ID",
      schema: Flow,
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
        "Create the connection-flow, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets flow resource.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the connection-flow is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Updates the flow resource.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes the flow resource.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List connection-flow resources; each is stored as an item named from its ARM ID. Operations: listByConnection.",
      arguments: z.object({
        listOperation: z.enum(["listByConnection"]).default("listByConnection")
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
    "disable": {
      description: "Disables the specified flow",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["disable"],
          "disable",
          args,
          true,
          "secretResult",
        ),
    },
    "enable": {
      description: "Enables the specified flow.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["enable"],
          "enable",
          args,
          true,
          "secretResult",
        ),
    },
    "generatePassphrase": {
      description: "Generate a compliant passphrase for the specified flow.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["generatePassphrase"],
          "generatePassphrase",
          args,
          true,
          "secretResult",
        ),
    },
    "getDestinationEndpointPorts": {
      description: "Get the destination endpoint ports for the specified flow.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getDestinationEndpointPorts"],
          "getDestinationEndpointPorts",
          args,
          false,
        ),
    },
    "getDestinationEndpoints": {
      description: "Get the destination endpoints for the specified flow.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getDestinationEndpoints"],
          "getDestinationEndpoints",
          args,
          false,
        ),
    },
    "getSourceAddresses": {
      description: "Get the source addresses for the specified flow.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getSourceAddresses"],
          "getSourceAddresses",
          args,
          false,
        ),
    },
    "getStreamConnectionString": {
      description: "Get the connection string for the specified flow.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getStreamConnectionString"],
          "getStreamConnectionString",
          args,
          false,
          "secretResult",
        ),
    },
    "link": {
      description: "Links the specified flow.",
      arguments: z.object({
        "id": z.string().describe("ID of the resource.").nullish(),
        "statusReason": z.string().describe("Reason for resource operation.")
          .nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["link"],
          "link",
          args,
          true,
          "secretResult",
        ),
    },
    "setDestinationEndpointPorts": {
      description: "Set the destination endpoint ports for the specified flow.",
      arguments: z.object({
        "ports": z.array(z.number().int()).describe(
          "The specified flow destination endpoint ports",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["setDestinationEndpointPorts"],
          "setDestinationEndpointPorts",
          args,
          true,
          "secretResult",
        ),
    },
    "setDestinationEndpoints": {
      description: "Set the destination endpoints for the specified flow.",
      arguments: z.object({
        "endpoints": z.array(z.string()).describe(
          "The specified flow destination endpoints.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["setDestinationEndpoints"],
          "setDestinationEndpoints",
          args,
          true,
          "secretResult",
        ),
    },
    "setPassphrase": {
      description: "Sets the passphrase of the specified flow.",
      arguments: z.object({
        "value": z.string().meta({ sensitive: true }).describe(
          "The passphrase used for SRT streams",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["setPassphrase"],
          "setPassphrase",
          args,
          true,
          "secretResult",
        ),
    },
    "setSourceAddresses": {
      description: "Set the source addresses for the specified flow.",
      arguments: z.object({
        "values": z.array(z.string()).describe("Source addresses").nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["setSourceAddresses"],
          "setSourceAddresses",
          args,
          true,
          "secretResult",
        ),
    },
  },
};
