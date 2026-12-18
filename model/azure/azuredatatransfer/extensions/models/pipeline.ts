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

// Auto-generated extension model for @swamp/azure/azuredatatransfer/pipeline
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.AzureDataTransfer/pipelines.
 *
 * The pipeline resource definition. A Pipeline defines the scope and identity under which data replication scenarios are managed.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureDataTransfer/pipelines/{pipelineName}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureDataTransfer/pipelines/{pipelineName}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureDataTransfer/pipelines/{pipelineName}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureDataTransfer/pipelines/{pipelineName}",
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
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureDataTransfer/pipelines",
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
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.AzureDataTransfer/pipelines",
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
  "approveConnection": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureDataTransfer/pipelines/{pipelineName}/approveConnection",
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
  "approveTransferFlow": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureDataTransfer/pipelines/{pipelineName}/approveTransferFlow",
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
    ],
  },
  "executeAction": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureDataTransfer/pipelines/{pipelineName}/executeAction",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "actionType",
        "wire": "actionType",
      },
      {
        "arg": "targetType",
        "wire": "targetType",
      },
      {
        "arg": "targets",
        "wire": "targets",
      },
      {
        "arg": "justification",
        "wire": "justification",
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
    ],
  },
  "pipelinesList": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureDataTransfer/pipelines/{pipelineName}/listFlows",
    "lro": false,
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
    ],
  },
  "listTransferFlows": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureDataTransfer/pipelines/{pipelineName}/listTransferFlows",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "flows",
        "wire": "flows",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-29-preview",
    ],
  },
  "listSchemasList": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureDataTransfer/pipelines/{pipelineName}/listSchemas",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "id",
        "wire": "id",
      },
      {
        "arg": "connectionId",
        "wire": "connectionId",
      },
      {
        "arg": "status",
        "wire": "status",
      },
      {
        "arg": "nameArg",
        "wire": "name",
      },
      {
        "arg": "content",
        "wire": "content",
      },
      {
        "arg": "direction",
        "wire": "direction",
      },
      {
        "arg": "schemaUri",
        "wire": "schemaUri",
      },
      {
        "arg": "schemaType",
        "wire": "schemaType",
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
  "rejectConnection": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureDataTransfer/pipelines/{pipelineName}/rejectConnection",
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
  "rejectTransferFlow": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureDataTransfer/pipelines/{pipelineName}/rejectTransferFlow",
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
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.AzureDataTransfer",
    "resourceType": "pipelines",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureDataTransfer/pipelines/{pipelineName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "pipelineName": "name",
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
        "properties.remoteCloud",
        "2024-01-25",
        null,
      ],
      [
        "properties.displayName",
        "2024-01-25",
        null,
      ],
      [
        "properties.subscribers",
        "2024-01-25",
        null,
      ],
      [
        "properties.subscribers[].email",
        "2024-01-25",
        null,
      ],
      [
        "properties.subscribers[].notifications",
        "2024-01-25",
        null,
      ],
      [
        "properties.policies",
        "2024-01-25",
        null,
      ],
      [
        "properties.flowTypes",
        "2024-01-25",
        null,
      ],
      [
        "properties.disabledFlowTypes",
        "2025-05-21",
        null,
      ],
      [
        "properties.disabledDataClass",
        "2025-05-30-preview",
        null,
      ],
      [
        "properties.quarantineDownloadStorageAccount",
        "2025-05-21",
        null,
      ],
      [
        "properties.quarantineDownloadStorageContainer",
        "2025-05-21",
        null,
      ],
      [
        "properties.status",
        "2025-05-21",
        null,
      ],
      [
        "identity",
        "2025-05-21",
        null,
      ],
      [
        "identity.type",
        "2025-05-21",
        null,
      ],
      [
        "identity.userAssignedIdentities",
        "2025-05-21",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const SubscriberInput = z.object({
  "email": z.string().describe("Email of the subscriber").nullish(),
  "notifications": z.number().int().describe(
    "Number specifying what notifications to receive",
  ).nullish(),
});

const PipelinePropertiesInput = z.object({
  "remoteCloud": z.string().describe(
    "Remote cloud of the data to be transferred or received",
  ),
  "displayName": z.string().describe("Display name of this pipeline").nullish(),
  "subscribers": z.array(SubscriberInput).describe(
    "Subscribers of this resource",
  ).nullish(),
  "policies": z.array(z.string()).describe(
    "The policies for this pipeline. The policies property has reached end of life support starting version 2025-05-30-preview. Please create and use a FlowProfile resource instead.",
  ).nullish(),
  "flowTypes": z.array(z.string()).describe(
    "The flow type for this flow. The flowTypes property has reached end of life support starting version 2025-05-30-preview. Please create and use a FlowProfile resource instead.",
  ).nullish(),
  "disabledFlowTypes": z.array(z.string()).describe(
    "The flow types that are disabled for this pipeline",
  ).nullish(),
  "disabledDataClass": z.array(z.string()).describe(
    "The DataClasses that are disabled for this pipeline",
  ).nullish(),
  "quarantineDownloadStorageAccount": z.string().describe(
    "Quarantine Download Storage Account",
  ).nullish(),
  "quarantineDownloadStorageContainer": z.string().describe(
    "Quarantine Download Storage Container",
  ).nullish(),
  "status": z.string().describe(
    "Status of the current pipeline Known values: Enabled, Disabled.",
  ).nullish(),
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

const SubscriberCreate: z.ZodType = z.object({
  "email": z.string().nullish(),
  "notifications": z.number().int().nullish(),
});

const PipelinePropertiesCreate: z.ZodType = z.object({
  "remoteCloud": z.string().nullish(),
  "displayName": z.string().nullish(),
  "subscribers": z.array(SubscriberCreate).nullish(),
  "policies": z.array(z.string()).nullish(),
  "flowTypes": z.array(z.string()).nullish(),
  "disabledFlowTypes": z.array(z.string()).nullish(),
  "disabledDataClass": z.array(z.string()).nullish(),
  "quarantineDownloadStorageAccount": z.string().nullish(),
  "quarantineDownloadStorageContainer": z.string().nullish(),
  "status": z.string().nullish(),
});

const UserAssignedIdentityCreate: z.ZodType = z.object({});

const ManagedServiceIdentityCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityCreate.nullable().nullable(),
  ).nullish(),
});

const PipelinesPatchPropertiesUpdate: z.ZodType = z.object({
  "flowTypes": z.array(z.string()).nullish(),
});

const UserAssignedIdentityUpdate: z.ZodType = z.object({});

const ManagedServiceIdentityUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityUpdate.nullable().nullable(),
  ).nullish(),
});

const ListTransferFlowsRequestBodyInput = z.object({
  "status": z.string().describe(
    "Status of the resource(s). If null, all statuses are considered. Known values: AwaitingApproval, ApprovedWaitingToBeLinked, Enabled, Disabled, Rejected.",
  ).nullish(),
  "dataClassTypes": z.array(z.string()).describe(
    "Data class types of the resource(s). If null, all data class types are considered.",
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

const OperationStatusProperties = z.looseObject({
  "status": z.string().describe(
    "Operation status for the last patch request for this connection.",
  ).nullish(),
  "id": z.string().describe(
    "Operation status ID of the last patch request for this connection.",
  ).nullish(),
  "message": z.string().describe(
    "Message for the operation for the last patch request for this connection.",
  ).nullish(),
});

const InternalMetadataProperties = z.looseObject({
  "operationStatus": OperationStatusProperties.describe(
    "Operation status associated with the last patch request",
  ).nullish(),
  "statusSetBy": z.string().describe(
    "User that last set the approved status for this connection",
  ).nullish(),
});

const PipelineConnectionProperties = z.looseObject({
  "internalMetadata": InternalMetadataProperties.describe(
    "Internal metadata of the connection inside pipeline.",
  ).nullish(),
});

const ReadPipelineConnection = z.looseObject({
  "id": z.string().describe("Connection id inside pipeline").nullish(),
  "name": z.string().describe("Connection name inside pipeline").nullish(),
  "type": z.string().describe("Connection type inside pipeline").nullish(),
  "location": z.string().describe("Connection location inside pipeline")
    .nullish(),
  "etag": z.string().describe("Connection etag inside pipeline").nullish(),
  "systemData": SystemData.describe(
    "Metadata pertaining to creation and last modification of the resource.",
  ).nullish(),
  "properties": PipelineConnectionProperties.describe(
    "Connection properties inside pipeline",
  ).nullish(),
});

const Subscriber = z.looseObject({
  "email": z.string().describe("Email of the subscriber").nullish(),
  "notifications": z.number().int().describe(
    "Number specifying what notifications to receive",
  ).nullish(),
});

const PipelineProperties = z.looseObject({
  "remoteCloud": z.string().describe(
    "Remote cloud of the data to be transferred or received",
  ).nullish(),
  "displayName": z.string().describe("Display name of this pipeline").nullish(),
  "connections": z.array(ReadPipelineConnection).describe(
    "Connections associated with pipeline",
  ).nullish(),
  "subscribers": z.array(Subscriber).describe("Subscribers of this resource")
    .nullish(),
  "provisioningState": z.string().describe("Provisioning state of the pipeline")
    .nullish(),
  "policies": z.array(z.string()).describe(
    "The policies for this pipeline. The policies property has reached end of life support starting version 2025-05-30-preview. Please create and use a FlowProfile resource instead.",
  ).nullish(),
  "flowTypes": z.array(z.string()).describe(
    "The flow type for this flow. The flowTypes property has reached end of life support starting version 2025-05-30-preview. Please create and use a FlowProfile resource instead.",
  ).nullish(),
  "disabledFlowTypes": z.array(z.string()).describe(
    "The flow types that are disabled for this pipeline",
  ).nullish(),
  "disabledDataClass": z.array(z.string()).describe(
    "The DataClasses that are disabled for this pipeline",
  ).nullish(),
  "quarantineDownloadStorageAccount": z.string().describe(
    "Quarantine Download Storage Account",
  ).nullish(),
  "quarantineDownloadStorageContainer": z.string().describe(
    "Quarantine Download Storage Container",
  ).nullish(),
  "status": z.string().describe("Status of the current pipeline").nullish(),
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

const Pipeline = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the pipeline on which to operate.")
    .nullish(),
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
  "properties": PipelineProperties.describe(
    "The set of configurable properties for the Pipeline resource.",
  ).nullish(),
  "identity": ManagedServiceIdentity.describe(
    "The managed service identities assigned to this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": PipelinePropertiesCreate.nullish(),
  "identity": ManagedServiceIdentityCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": PipelinesPatchPropertiesUpdate.nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "identity": ManagedServiceIdentityUpdate.nullish(),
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
  "name": z.string().describe(
    "Name of the pipeline (path parameter pipelineName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": z.object({
    "remoteCloud": z.string().describe(
      "Remote cloud of the data to be transferred or received",
    ).nullish(),
    "displayName": z.string().describe("Display name of this pipeline")
      .nullish(),
    "subscribers": z.array(SubscriberInput).describe(
      "Subscribers of this resource",
    ).nullish(),
    "policies": z.array(z.string()).describe(
      "The policies for this pipeline. The policies property has reached end of life support starting version 2025-05-30-preview. Please create and use a FlowProfile resource instead.",
    ).nullish(),
    "flowTypes": z.array(z.string()).describe(
      "The flow type for this flow. The flowTypes property has reached end of life support starting version 2025-05-30-preview. Please create and use a FlowProfile resource instead.",
    ).nullish(),
    "disabledFlowTypes": z.array(z.string()).describe(
      "The flow types that are disabled for this pipeline",
    ).nullish(),
    "disabledDataClass": z.array(z.string()).describe(
      "The DataClasses that are disabled for this pipeline",
    ).nullish(),
    "quarantineDownloadStorageAccount": z.string().describe(
      "Quarantine Download Storage Account",
    ).nullish(),
    "quarantineDownloadStorageContainer": z.string().describe(
      "Quarantine Download Storage Container",
    ).nullish(),
    "status": z.string().describe(
      "Status of the current pipeline Known values: Enabled, Disabled.",
    ).nullish(),
  }).describe("The set of configurable properties for the Pipeline resource.")
    .nullish(),
  "identity": ManagedServiceIdentityInput.describe(
    "The managed service identities assigned to this resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.AzureDataTransfer/pipelines. Registered at `@swamp/azure/azuredatatransfer/pipeline`. */
export const model = {
  type: "@swamp/azure/azuredatatransfer/pipeline",
  version: "2026.12.17.1",
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description:
        "Microsoft.AzureDataTransfer/pipelines as last read from Azure",
      schema: Pipeline,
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
      description: "A pipeline found by list, named from its ARM ID",
      schema: Pipeline,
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
        "Create the pipeline, or converge it to the definition (PUT is idempotent).",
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
      description: "Retrieves the specified Pipeline resource.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the pipeline is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "Applies partial updates to an existing Pipeline resource. This operation supports patch semantics and returns the updated Pipeline.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes the specified Pipeline resource.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List pipeline resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
      arguments: z.object({
        listOperation: z.enum(["listByResourceGroup", "listBySubscription"])
          .default("listByResourceGroup")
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
    "approveConnection": {
      description:
        "Approves a pending connection request associated with the specified Pipeline.",
      arguments: z.object({
        "id": z.string().describe("ID of the resource.").nullish(),
        "statusReason": z.string().describe("Reason for resource operation.")
          .nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["approveConnection"],
          "approveConnection",
          args,
          true,
        ),
    },
    "approveTransferFlow": {
      description:
        "Approves pending flow request(s) associated with the specified Pipeline.",
      arguments: z.object({
        "id": z.array(z.string()).describe(
          "ARM resource IDs of the transfer flows to approve or reject.",
        ).nullish(),
        "statusReason": z.string().describe("Reason for resource operation.")
          .nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["approveTransferFlow"],
          "approveTransferFlow",
          args,
          true,
        ),
    },
    "executeAction": {
      description:
        "Executes a privileged or administrative action on the specified Pipeline.",
      arguments: z.object({
        "actionType": z.string().describe(
          "Type of action to be executed Known values: AllowUpdates, ForceDisable.",
        ).nullish(),
        "targetType": z.string().describe(
          "Type of target to execute the action on Known values: Pipeline, Connection, FlowType, StorageTransferFlow, MessagingTransferFlow, FlowProfile.",
        ).nullish(),
        "targets": z.array(z.string()).describe("Targets for the action")
          .nullish(),
        "justification": z.string().describe(
          "Business justification for the action",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["executeAction"],
          "executeAction",
          args,
          true,
        ),
    },
    "pipelinesList": {
      description: "Lists all Flows associated with the specified Pipeline.",
      arguments: z.object({
        "value": z.array(z.string()).describe("Connection ID to target")
          .nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["pipelinesList"],
          "pipelinesList",
          args,
          false,
          "secretResult",
        ),
    },
    "listTransferFlows": {
      description:
        "Lists the storage and messaging transfer flows that use the specified Pipeline, across all subscriptions and tenants that use it. This is the pipeline approver view; it differs from the subscription and resource group list operations, which only return the caller's own transfer flows. Results do not cross clouds; the remote side of each flow is referenced only through remoteTransferFlowResourceId.",
      arguments: z.object({
        "flows": ListTransferFlowsRequestBodyInput.describe(
          "Filters applied to the storage and messaging transfer flows returned.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listTransferFlows"],
          "listTransferFlows",
          args,
          false,
        ),
    },
    "listSchemasList": {
      description:
        "Lists the schemas associated with a specific connection in the Pipeline. This operation has reached end of life support starting version 2025-05-30-preview. For schema support please create and use a FlowProfile resource.",
      arguments: z.object({
        "id": z.string().describe("ID associated with this schema").nullish(),
        "connectionId": z.string().describe(
          "Connection ID associated with this schema",
        ).nullish(),
        "status": z.string().describe(
          "Status of the schema Known values: New, Approved.",
        ).nullish(),
        "nameArg": z.string().describe("Name of the schema").nullish(),
        "content": z.string().describe("Content of the schema").nullish(),
        "direction": z.string().describe(
          "The direction of the schema. Known values: Send, Receive.",
        ).nullish(),
        "schemaUri": z.string().describe(
          "Uri containing SAS token for the zipped schema",
        ).nullish(),
        "schemaType": z.string().describe(
          "The Schema Type Known values: Xsd, Zip.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listSchemasList"],
          "listSchemasList",
          args,
          false,
        ),
    },
    "rejectConnection": {
      description:
        "Rejects a pending connection request associated with the specified Pipeline.",
      arguments: z.object({
        "id": z.string().describe("ID of the resource.").nullish(),
        "statusReason": z.string().describe("Reason for resource operation.")
          .nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["rejectConnection"],
          "rejectConnection",
          args,
          true,
        ),
    },
    "rejectTransferFlow": {
      description:
        "Rejects pending flow request(s) associated with the specified Pipeline.",
      arguments: z.object({
        "id": z.array(z.string()).describe(
          "ARM resource IDs of the transfer flows to approve or reject.",
        ).nullish(),
        "statusReason": z.string().describe("Reason for resource operation.")
          .nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["rejectTransferFlow"],
          "rejectTransferFlow",
          args,
          true,
        ),
    },
  },
};
