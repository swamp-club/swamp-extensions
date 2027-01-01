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

// Auto-generated extension model for @swamp/azure/azuredatatransfer/connection
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.AzureDataTransfer/connections.
 *
 * The connection resource definition.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureDataTransfer/connections/{connectionName}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureDataTransfer/connections/{connectionName}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureDataTransfer/connections/{connectionName}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureDataTransfer/connections/{connectionName}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureDataTransfer/connections",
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
      "/subscriptions/{subscriptionId}/providers/Microsoft.AzureDataTransfer/connections",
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
  "link": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureDataTransfer/connections/{connectionName}/link",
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
  "connectionsList": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureDataTransfer/connections/{connectionName}/listPendingConnections",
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
  "listPendingFlowsList": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureDataTransfer/connections/{connectionName}/listPendingFlows",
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
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.AzureDataTransfer",
    "resourceType": "connections",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureDataTransfer/connections/{connectionName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "connectionName": "name",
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
        "properties.pipeline",
        "2024-01-25",
        null,
      ],
      [
        "properties.direction",
        "2024-01-25",
        null,
      ],
      [
        "properties.justification",
        "2024-01-25",
        null,
      ],
      [
        "properties.flowTypes",
        "2024-01-25",
        null,
      ],
      [
        "properties.flowProfileList",
        "2025-05-30-preview",
        null,
      ],
      [
        "properties.flowProfileList[].pipeline",
        "2025-05-21",
        null,
      ],
      [
        "properties.flowProfileList[].name",
        "2025-05-21",
        null,
      ],
      [
        "properties.flowProfileList[].replicationScenario",
        "2025-05-21",
        null,
      ],
      [
        "properties.flowProfileList[].flowProfileId",
        "2025-05-21",
        null,
      ],
      [
        "properties.flowProfileList[].status",
        "2025-05-21",
        null,
      ],
      [
        "properties.flowProfileList[].description",
        "2025-05-21",
        null,
      ],
      [
        "properties.requirementId",
        "2024-01-25",
        null,
      ],
      [
        "properties.remoteSubscriptionId",
        "2024-01-25",
        null,
      ],
      [
        "properties.pin",
        "2024-01-25",
        null,
      ],
      [
        "properties.primaryContact",
        "2024-01-25",
        null,
      ],
      [
        "properties.secondaryContacts",
        "2024-01-25",
        null,
      ],
      [
        "properties.policies",
        "2024-01-25",
        null,
      ],
      [
        "properties.schemas",
        "2024-01-25",
        null,
      ],
      [
        "properties.schemas[].id",
        "2024-01-25",
        null,
      ],
      [
        "properties.schemas[].connectionId",
        "2024-01-25",
        null,
      ],
      [
        "properties.schemas[].status",
        "2024-01-25",
        null,
      ],
      [
        "properties.schemas[].name",
        "2024-01-25",
        null,
      ],
      [
        "properties.schemas[].content",
        "2024-01-25",
        null,
      ],
      [
        "properties.schemas[].direction",
        "2024-05-07",
        null,
      ],
      [
        "properties.schemas[].schemaUri",
        "2024-09-11",
        null,
      ],
      [
        "properties.schemas[].schemaType",
        "2024-09-11",
        null,
      ],
      [
        "properties.schemaUris",
        "2024-09-11",
        null,
      ],
      [
        "properties.apiHostname",
        "2025-05-30-preview",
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

const ConnectionPropertiesInput = z.object({
  "pipeline": z.string().describe("Pipeline to use to transfer data"),
  "direction": z.string().describe(
    "Direction of data movement Known values: Send, Receive.",
  ).nullish(),
  "justification": z.string().describe(
    "Justification for the connection request",
  ).nullish(),
  "flowTypes": z.array(z.string()).describe(
    "The flow types being requested for this connection. This FlowType property has reached end of life support starting version 2025-05-30-preview. Please create a FlowProfile resource instead.",
  ).nullish(),
  "flowProfileList": z.array(FlowProfileMetadataInput).describe(
    "Provides a list of FlowProfiles .",
  ).nullish(),
  "requirementId": z.string().describe("Requirement ID of the connection")
    .nullish(),
  "remoteSubscriptionId": z.string().describe(
    "Subscription ID to link cloud subscriptions together",
  ).nullish(),
  "pin": z.string().describe("PIN to link requests together").nullish(),
  "primaryContact": z.string().describe(
    "The primary contact for this connection request",
  ).nullish(),
  "secondaryContacts": z.array(z.string()).describe(
    "The secondary contacts for this connection request",
  ).nullish(),
  "policies": z.array(z.string()).describe(
    "The policies for this connection. The policies property has reached end of life support starting version 2025-05-30-preview. Please create and use a FlowProfile resource instead.",
  ).nullish(),
  "schemas": z.array(SchemaInput).describe(
    "The schemas for this connection. The schemas property has reached end of life support starting version 2025-05-30-preview. Please create and use a FlowProfile resource instead.",
  ).nullish(),
  "schemaUris": z.array(z.string()).describe(
    "The schema URIs for this connection. The schemaUris property has reached end of life support starting version 2025-05-30-preview. Please create and use a FlowProfile resource instead.",
  ).nullish(),
  "apiHostname": z.string().describe("Hostname specific to API Flows")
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

const ConnectionPropertiesCreate: z.ZodType = z.object({
  "pipeline": z.string().nullish(),
  "direction": z.string().nullish(),
  "justification": z.string().nullish(),
  "flowTypes": z.array(z.string()).nullish(),
  "flowProfileList": z.array(FlowProfileMetadataCreate).nullish(),
  "requirementId": z.string().nullish(),
  "remoteSubscriptionId": z.string().nullish(),
  "pin": z.string().nullish(),
  "primaryContact": z.string().nullish(),
  "secondaryContacts": z.array(z.string()).nullish(),
  "policies": z.array(z.string()).nullish(),
  "schemas": z.array(SchemaCreate).nullish(),
  "schemaUris": z.array(z.string()).nullish(),
  "apiHostname": z.string().nullish(),
});

const UserAssignedIdentityCreate: z.ZodType = z.object({});

const ManagedServiceIdentityCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityCreate.nullable().nullable(),
  ).nullish(),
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

const ConnectionProperties = z.looseObject({
  "pipeline": z.string().describe("Pipeline to use to transfer data").nullish(),
  "direction": z.string().describe("Direction of data movement").nullish(),
  "justification": z.string().describe(
    "Justification for the connection request",
  ).nullish(),
  "status": z.string().describe("Status of the connection").nullish(),
  "forceDisabledStatus": z.array(z.string()).describe(
    "Force disablement status of the current connection",
  ).nullish(),
  "statusReason": z.string().describe("Reason for status").nullish(),
  "linkStatus": z.string().describe("Link status of the current connection")
    .nullish(),
  "linkedConnectionId": z.string().describe(
    "Resource ID of the linked connection",
  ).nullish(),
  "flowTypes": z.array(z.string()).describe(
    "The flow types being requested for this connection. This FlowType property has reached end of life support starting version 2025-05-30-preview. Please create a FlowProfile resource instead.",
  ).nullish(),
  "flowProfileList": z.array(FlowProfileMetadata).describe(
    "Provides a list of FlowProfiles .",
  ).nullish(),
  "requirementId": z.string().describe("Requirement ID of the connection")
    .nullish(),
  "remoteSubscriptionId": z.string().describe(
    "Subscription ID to link cloud subscriptions together",
  ).nullish(),
  "approver": z.string().describe("Approver of this connection request")
    .nullish(),
  "pin": z.string().describe("PIN to link requests together").nullish(),
  "dateSubmitted": z.string().describe(
    "The timestamp that this connection request was submitted at",
  ).nullish(),
  "primaryContact": z.string().describe(
    "The primary contact for this connection request",
  ).nullish(),
  "secondaryContacts": z.array(z.string()).describe(
    "The secondary contacts for this connection request",
  ).nullish(),
  "provisioningState": z.string().describe(
    "Provisioning state of the connection",
  ).nullish(),
  "policies": z.array(z.string()).describe(
    "The policies for this connection. The policies property has reached end of life support starting version 2025-05-30-preview. Please create and use a FlowProfile resource instead.",
  ).nullish(),
  "schemas": z.array(Schema).describe(
    "The schemas for this connection. The schemas property has reached end of life support starting version 2025-05-30-preview. Please create and use a FlowProfile resource instead.",
  ).nullish(),
  "schemaUris": z.array(z.string()).describe(
    "The schema URIs for this connection. The schemaUris property has reached end of life support starting version 2025-05-30-preview. Please create and use a FlowProfile resource instead.",
  ).nullish(),
  "apiHostname": z.string().describe("Hostname specific to API Flows")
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

const Connection = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe(
    "The name for the connection to perform the operation on.",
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
  "properties": ConnectionProperties.describe("Properties of connection")
    .nullish(),
  "identity": ManagedServiceIdentity.describe(
    "The managed service identities assigned to this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": ConnectionPropertiesCreate.nullish(),
  "identity": ManagedServiceIdentityCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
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
  "name": z.string().describe(
    "Name of the connection (path parameter connectionName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": ConnectionPropertiesInput.describe("Properties of connection")
    .nullish(),
  "identity": ManagedServiceIdentityInput.describe(
    "The managed service identities assigned to this resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.AzureDataTransfer/connections. Registered at `@swamp/azure/azuredatatransfer/connection`. */
export const model = {
  type: "@swamp/azure/azuredatatransfer/connection",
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
        "Microsoft.AzureDataTransfer/connections as last read from Azure",
      schema: Connection,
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
      description: "A connection found by list, named from its ARM ID",
      schema: Connection,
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
        "Create the connection, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets connection resource.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the connection is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Updates the connection resource.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes the connection resource.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List connection resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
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
    "link": {
      description: "Links the connection to its pending connection.",
      arguments: z.object({
        "id": z.string().describe("ID of the resource.").nullish(),
        "statusReason": z.string().describe("Reason for resource operation.")
          .nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["link"], "link", args, true),
    },
    "connectionsList": {
      description:
        "Lists all pending remote connections that are linkable to this connection.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["connectionsList"],
          "connectionsList",
          args,
          false,
        ),
    },
    "listPendingFlowsList": {
      description:
        "Lists all remote flows that have not yet been linked to local flows",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listPendingFlowsList"],
          "listPendingFlowsList",
          args,
          false,
          "secretResult",
        ),
    },
  },
};
