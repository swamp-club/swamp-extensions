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

// Auto-generated extension model for @swamp/azure/healthcareapis/workspace-dicomservice
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.HealthcareApis/workspaces/dicomservices.
 *
 * The description of Dicom Service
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
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HealthcareApis/workspaces/{workspaceName}/dicomservices/{dicomServiceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-04-01-preview",
      "2025-03-01-preview",
      "2024-03-31",
      "2024-03-01",
      "2023-12-01",
      "2023-11-01",
      "2023-09-06",
      "2023-02-28",
      "2022-12-01",
      "2022-10-01-preview",
      "2022-06-01",
      "2022-05-15",
      "2022-01-31-preview",
      "2021-11-01",
      "2021-06-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HealthcareApis/workspaces/{workspaceName}/dicomservices/{dicomServiceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-04-01-preview",
      "2025-03-01-preview",
      "2024-03-31",
      "2024-03-01",
      "2023-12-01",
      "2023-11-01",
      "2023-09-06",
      "2023-02-28",
      "2022-12-01",
      "2022-10-01-preview",
      "2022-06-01",
      "2022-05-15",
      "2022-01-31-preview",
      "2021-11-01",
      "2021-06-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HealthcareApis/workspaces/{workspaceName}/dicomservices/{dicomServiceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-04-01-preview",
      "2025-03-01-preview",
      "2024-03-31",
      "2024-03-01",
      "2023-12-01",
      "2023-11-01",
      "2023-09-06",
      "2023-02-28",
      "2022-12-01",
      "2022-10-01-preview",
      "2022-06-01",
      "2022-05-15",
      "2022-01-31-preview",
      "2021-11-01",
      "2021-06-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HealthcareApis/workspaces/{workspaceName}/dicomservices/{dicomServiceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2025-04-01-preview",
      "2025-03-01-preview",
      "2024-03-31",
      "2024-03-01",
      "2023-12-01",
      "2023-11-01",
      "2023-09-06",
      "2023-02-28",
      "2022-12-01",
      "2022-10-01-preview",
      "2022-06-01",
      "2022-05-15",
      "2022-01-31-preview",
      "2021-11-01",
      "2021-06-01-preview",
    ],
  },
  "list:listByWorkspace": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HealthcareApis/workspaces/{workspaceName}/dicomservices",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-04-01-preview",
      "2025-03-01-preview",
      "2024-03-31",
      "2024-03-01",
      "2023-12-01",
      "2023-11-01",
      "2023-09-06",
      "2023-02-28",
      "2022-12-01",
      "2022-10-01-preview",
      "2022-06-01",
      "2022-05-15",
      "2022-01-31-preview",
      "2021-11-01",
      "2021-06-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.HealthcareApis",
    "resourceType": "workspaces/dicomservices",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HealthcareApis/workspaces/{workspaceName}/dicomservices/{dicomServiceName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "workspaceName": "workspaceName",
      "dicomServiceName": "name",
    },
    "knownApiVersions": [
      "2025-04-01-preview",
      "2025-03-01-preview",
      "2024-03-31",
      "2024-03-01",
      "2023-12-01",
      "2023-11-01",
      "2023-09-06",
      "2023-02-28",
      "2022-12-01",
      "2022-10-01-preview",
      "2022-06-01",
      "2022-05-15",
      "2022-01-31-preview",
      "2021-11-01",
      "2021-06-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-04-01-preview",
        null,
      ],
      [
        "properties",
        "2021-11-01",
        null,
      ],
      [
        "properties.authenticationConfiguration",
        "2021-11-01",
        null,
      ],
      [
        "properties.corsConfiguration",
        "2022-05-15",
        null,
      ],
      [
        "properties.corsConfiguration.origins",
        "2022-05-15",
        null,
      ],
      [
        "properties.corsConfiguration.headers",
        "2022-05-15",
        null,
      ],
      [
        "properties.corsConfiguration.methods",
        "2022-05-15",
        null,
      ],
      [
        "properties.corsConfiguration.maxAge",
        "2022-05-15",
        null,
      ],
      [
        "properties.corsConfiguration.allowCredentials",
        "2022-05-15",
        null,
      ],
      [
        "properties.publicNetworkAccess",
        "2025-04-01-preview",
        null,
      ],
      [
        "properties.encryption",
        "2023-11-01",
        null,
      ],
      [
        "properties.encryption.customerManagedKeyEncryption",
        "2023-11-01",
        null,
      ],
      [
        "properties.encryption.customerManagedKeyEncryption.keyEncryptionKeyUrl",
        "2023-11-01",
        null,
      ],
      [
        "properties.storageConfiguration",
        "2024-03-01",
        null,
      ],
      [
        "properties.storageConfiguration.storageResourceId",
        "2024-03-01",
        null,
      ],
      [
        "properties.storageConfiguration.fileSystemName",
        "2024-03-01",
        null,
      ],
      [
        "properties.storageConfiguration.storageIndexingConfiguration",
        "2025-04-01-preview",
        null,
      ],
      [
        "properties.storageConfiguration.storageIndexingConfiguration.storageEventQueueName",
        "2025-04-01-preview",
        null,
      ],
      [
        "properties.enableDataPartitions",
        "2024-03-31",
        null,
      ],
      [
        "tags",
        "2021-11-01",
        null,
      ],
      [
        "location",
        "2021-11-01",
        null,
      ],
      [
        "etag",
        "2021-11-01",
        null,
      ],
      [
        "identity",
        "2021-11-01",
        null,
      ],
      [
        "identity.type",
        "2021-11-01",
        null,
      ],
      [
        "identity.userAssignedIdentities",
        "2021-11-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const DicomServiceAuthenticationConfigurationInput = z.object({});

const CorsConfigurationInput = z.object({
  "origins": z.array(z.string()).describe("The origins to be allowed via CORS.")
    .nullish(),
  "headers": z.array(z.string()).describe("The headers to be allowed via CORS.")
    .nullish(),
  "methods": z.array(z.string()).describe("The methods to be allowed via CORS.")
    .nullish(),
  "maxAge": z.number().int().describe("The max age to be allowed via CORS.")
    .nullish(),
  "allowCredentials": z.boolean().describe(
    "If credentials are allowed via CORS.",
  ).nullish(),
});

const EncryptionCustomerManagedKeyEncryptionInput = z.object({
  "keyEncryptionKeyUrl": z.string().describe(
    "The URL of the key to use for encryption",
  ).nullish(),
});

const EncryptionInput = z.object({
  "customerManagedKeyEncryption": EncryptionCustomerManagedKeyEncryptionInput
    .describe("The encryption settings for the customer-managed key").nullish(),
});

const StorageIndexingConfigurationInput = z.object({
  "storageEventQueueName": z.string().describe(
    "The name of the queue that contains storage cloud events.",
  ).nullish(),
});

const StorageConfigurationInput = z.object({
  "storageResourceId": z.string().describe(
    "The resource id of connected storage account.",
  ).nullish(),
  "fileSystemName": z.string().describe(
    "The filesystem name of connected storage account.",
  ).nullish(),
  "storageIndexingConfiguration": StorageIndexingConfigurationInput.describe(
    "The configuration for indexing the connected storage.",
  ).nullish(),
});

const DicomServicePropertiesInput = z.object({
  "authenticationConfiguration": DicomServiceAuthenticationConfigurationInput
    .describe("Dicom Service authentication configuration.").nullish(),
  "corsConfiguration": CorsConfigurationInput.describe(
    "Dicom Service Cors configuration.",
  ).nullish(),
  "publicNetworkAccess": z.string().describe(
    "Control permission for data plane traffic coming from public networks while private endpoint is enabled. Known values: Enabled, Disabled.",
  ).nullish(),
  "encryption": EncryptionInput.describe(
    "The encryption settings of the DICOM service",
  ).nullish(),
  "storageConfiguration": StorageConfigurationInput.describe(
    "The configuration of external storage account",
  ).nullish(),
  "enableDataPartitions": z.boolean().describe(
    "If data partitions is enabled or not.",
  ).nullish(),
});

const UserAssignedIdentityInput = z.object({});

const ServiceManagedIdentityIdentityInput = z.object({
  "type": z.string().describe(
    "Type of identity being specified, currently SystemAssigned and None are allowed. Known values: None, SystemAssigned, UserAssigned, SystemAssigned,UserAssigned.",
  ),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityInput.nullable(),
  ).describe(
    "The set of user assigned identities associated with the resource. The userAssignedIdentities dictionary keys will be ARM resource ids in the form: '/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedIdentity/userAssignedIdentities/{identityName}. The dictionary values can be empty objects ({}) in requests.",
  ).nullish(),
});

const DicomServiceAuthenticationConfigurationCreate: z.ZodType = z.object({});

const CorsConfigurationCreate: z.ZodType = z.object({
  "origins": z.array(z.string()).nullish(),
  "headers": z.array(z.string()).nullish(),
  "methods": z.array(z.string()).nullish(),
  "maxAge": z.number().int().nullish(),
  "allowCredentials": z.boolean().nullish(),
});

const EncryptionCustomerManagedKeyEncryptionCreate: z.ZodType = z.object({
  "keyEncryptionKeyUrl": z.string().nullish(),
});

const EncryptionCreate: z.ZodType = z.object({
  "customerManagedKeyEncryption": EncryptionCustomerManagedKeyEncryptionCreate
    .nullish(),
});

const StorageIndexingConfigurationCreate: z.ZodType = z.object({
  "storageEventQueueName": z.string().nullish(),
});

const StorageConfigurationCreate: z.ZodType = z.object({
  "storageResourceId": z.string().nullish(),
  "fileSystemName": z.string().nullish(),
  "storageIndexingConfiguration": StorageIndexingConfigurationCreate.nullish(),
});

const DicomServicePropertiesCreate: z.ZodType = z.object({
  "authenticationConfiguration": DicomServiceAuthenticationConfigurationCreate
    .nullish(),
  "corsConfiguration": CorsConfigurationCreate.nullish(),
  "publicNetworkAccess": z.string().nullish(),
  "encryption": EncryptionCreate.nullish(),
  "storageConfiguration": StorageConfigurationCreate.nullish(),
  "enableDataPartitions": z.boolean().nullish(),
});

const UserAssignedIdentityCreate: z.ZodType = z.object({});

const ServiceManagedIdentityIdentityCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityCreate.nullable(),
  ).nullish(),
});

const UserAssignedIdentityUpdate: z.ZodType = z.object({});

const ServiceManagedIdentityIdentityUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityUpdate.nullable(),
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

const DicomServiceAuthenticationConfiguration = z.looseObject({
  "authority": z.string().describe("The authority url for the service")
    .nullish(),
  "audiences": z.array(z.string()).describe("The audiences for the service")
    .nullish(),
});

const CorsConfiguration = z.looseObject({
  "origins": z.array(z.string()).describe("The origins to be allowed via CORS.")
    .nullish(),
  "headers": z.array(z.string()).describe("The headers to be allowed via CORS.")
    .nullish(),
  "methods": z.array(z.string()).describe("The methods to be allowed via CORS.")
    .nullish(),
  "maxAge": z.number().int().describe("The max age to be allowed via CORS.")
    .nullish(),
  "allowCredentials": z.boolean().describe(
    "If credentials are allowed via CORS.",
  ).nullish(),
});

const PrivateEndpoint = z.looseObject({
  "id": z.string().describe("The resource identifier of the private endpoint")
    .nullish(),
});

const PrivateLinkServiceConnectionState = z.looseObject({
  "status": z.string().describe(
    "Indicates whether the connection has been Approved/Rejected/Removed by the owner of the service.",
  ).nullish(),
  "description": z.string().describe(
    "The reason for approval/rejection of the connection.",
  ).nullish(),
  "actionsRequired": z.string().describe(
    "A message indicating if changes on the service provider require any updates on the consumer.",
  ).nullish(),
});

const PrivateEndpointConnectionProperties = z.looseObject({
  "groupIds": z.array(z.string()).describe(
    "The group ids for the private endpoint resource.",
  ).nullish(),
  "privateEndpoint": PrivateEndpoint.describe("The private endpoint resource.")
    .nullish(),
  "privateLinkServiceConnectionState": PrivateLinkServiceConnectionState
    .describe(
      "A collection of information about the state of the connection between service consumer and provider.",
    ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the private endpoint connection resource.",
  ).nullish(),
});

const PrivateEndpointConnection = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the resource").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": PrivateEndpointConnectionProperties.describe(
    "The private endpoint connection properties",
  ).nullish(),
});

const EncryptionCustomerManagedKeyEncryption = z.looseObject({
  "keyEncryptionKeyUrl": z.string().describe(
    "The URL of the key to use for encryption",
  ).nullish(),
});

const Encryption = z.looseObject({
  "customerManagedKeyEncryption": EncryptionCustomerManagedKeyEncryption
    .describe("The encryption settings for the customer-managed key").nullish(),
});

const StorageIndexingConfiguration = z.looseObject({
  "storageEventQueueName": z.string().describe(
    "The name of the queue that contains storage cloud events.",
  ).nullish(),
});

const StorageConfiguration = z.looseObject({
  "storageResourceId": z.string().describe(
    "The resource id of connected storage account.",
  ).nullish(),
  "fileSystemName": z.string().describe(
    "The filesystem name of connected storage account.",
  ).nullish(),
  "storageIndexingConfiguration": StorageIndexingConfiguration.describe(
    "The configuration for indexing the connected storage.",
  ).nullish(),
});

const DicomServiceProperties = z.looseObject({
  "provisioningState": z.string().describe("The provisioning state.").nullish(),
  "authenticationConfiguration": DicomServiceAuthenticationConfiguration
    .describe("Dicom Service authentication configuration.").nullish(),
  "corsConfiguration": CorsConfiguration.describe(
    "Dicom Service Cors configuration.",
  ).nullish(),
  "serviceUrl": z.string().describe("The url of the Dicom Services.").nullish(),
  "privateEndpointConnections": z.array(PrivateEndpointConnection).describe(
    "The list of private endpoint connections that are set up for this resource.",
  ).nullish(),
  "publicNetworkAccess": z.string().describe(
    "Control permission for data plane traffic coming from public networks while private endpoint is enabled.",
  ).nullish(),
  "eventState": z.string().describe("DICOM Service event support status.")
    .nullish(),
  "encryption": Encryption.describe(
    "The encryption settings of the DICOM service",
  ).nullish(),
  "storageConfiguration": StorageConfiguration.describe(
    "The configuration of external storage account",
  ).nullish(),
  "enableDataPartitions": z.boolean().describe(
    "If data partitions is enabled or not.",
  ).nullish(),
});

const UserAssignedIdentity = z.looseObject({
  "principalId": z.string().describe(
    "The principal ID of the assigned identity.",
  ).nullish(),
  "clientId": z.string().describe("The client ID of the assigned identity.")
    .nullish(),
});

const ServiceManagedIdentityIdentity = z.looseObject({
  "type": z.string().describe(
    "Type of identity being specified, currently SystemAssigned and None are allowed.",
  ).nullish(),
  "principalId": z.string().describe(
    "The service principal ID of the system assigned identity. This property will only be provided for a system assigned identity.",
  ).nullish(),
  "tenantId": z.string().describe(
    "The tenant ID of the system assigned identity. This property will only be provided for a system assigned identity.",
  ).nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentity.nullable(),
  ).describe(
    "The set of user assigned identities associated with the resource. The userAssignedIdentities dictionary keys will be ARM resource ids in the form: '/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedIdentity/userAssignedIdentities/{identityName}. The dictionary values can be empty objects ({}) in requests.",
  ).nullish(),
});

const DicomService = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of DICOM Service resource.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": DicomServiceProperties.describe("Dicom Service configuration.")
    .nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "The common properties of tracked resources in the service.",
  ).nullish(),
  "location": z.string().describe(
    "The common properties for any location based resource, tracked or proxy.",
  ).nullish(),
  "etag": z.string().describe(
    "An etag associated with the resource, used for optimistic concurrency when editing it.",
  ).nullish(),
  "identity": ServiceManagedIdentityIdentity.describe(
    "Setting indicating whether the service has a managed identity associated with it.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": DicomServicePropertiesCreate.nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "etag": z.string().nullish(),
  "identity": ServiceManagedIdentityIdentityCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "identity": ServiceManagedIdentityIdentityUpdate.nullish(),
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
  "workspaceName": z.string().describe("Path parameter workspaceName.")
    .optional(),
  "name": z.string().describe(
    "Name of the workspace-dicomservice (path parameter dicomServiceName).",
  ).optional(),
  "properties": DicomServicePropertiesInput.describe(
    "Dicom Service configuration.",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "The common properties of tracked resources in the service.",
  ).nullish(),
  "location": z.string().describe(
    "The common properties for any location based resource, tracked or proxy.",
  ).nullish(),
  "etag": z.string().describe(
    "An etag associated with the resource, used for optimistic concurrency when editing it.",
  ).nullish(),
  "identity": ServiceManagedIdentityIdentityInput.describe(
    "Setting indicating whether the service has a managed identity associated with it.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.HealthcareApis/workspaces/dicomservices. Registered at `@swamp/azure/healthcareapis/workspace-dicomservice`. */
export const model = {
  type: "@swamp/azure/healthcareapis/workspace-dicomservice",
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
        "Microsoft.HealthcareApis/workspaces/dicomservices as last read from Azure",
      schema: DicomService,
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
        "A workspace-dicomservice found by list, named from its ARM ID",
      schema: DicomService,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the workspace-dicomservice, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets the properties of the specified DICOM Service.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the workspace-dicomservice is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Patch DICOM Service details.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes a DICOM Service.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List workspace-dicomservice resources; each is stored as an item named from its ARM ID. Operations: listByWorkspace.",
      arguments: z.object({
        listOperation: z.enum(["listByWorkspace"]).default("listByWorkspace")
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
