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

// Auto-generated extension model for @swamp/azure/eventgrid/system-topic
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.EventGrid/systemTopics.
 *
 * EventGrid System Topic.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.EventGrid/systemTopics/{systemTopicName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-15-preview",
      "2025-11-15-preview",
      "2025-07-15-preview",
      "2025-04-01-preview",
      "2025-02-15",
      "2024-12-15-preview",
      "2024-06-01-preview",
      "2023-12-15-preview",
      "2023-06-01-preview",
      "2022-06-15",
      "2021-12-01",
      "2021-10-15-preview",
      "2021-06-01-preview",
      "2020-10-15-preview",
      "2020-04-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.EventGrid/systemTopics/{systemTopicName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-15-preview",
      "2025-11-15-preview",
      "2025-07-15-preview",
      "2025-04-01-preview",
      "2025-02-15",
      "2024-12-15-preview",
      "2024-06-01-preview",
      "2023-12-15-preview",
      "2023-06-01-preview",
      "2022-06-15",
      "2021-12-01",
      "2021-10-15-preview",
      "2021-06-01-preview",
      "2020-10-15-preview",
      "2020-04-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.EventGrid/systemTopics/{systemTopicName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-15-preview",
      "2025-11-15-preview",
      "2025-07-15-preview",
      "2025-04-01-preview",
      "2025-02-15",
      "2024-12-15-preview",
      "2024-06-01-preview",
      "2023-12-15-preview",
      "2023-06-01-preview",
      "2022-06-15",
      "2021-12-01",
      "2021-10-15-preview",
      "2021-06-01-preview",
      "2020-10-15-preview",
      "2020-04-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.EventGrid/systemTopics/{systemTopicName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-06-15-preview",
      "2025-11-15-preview",
      "2025-07-15-preview",
      "2025-04-01-preview",
      "2025-02-15",
      "2024-12-15-preview",
      "2024-06-01-preview",
      "2023-12-15-preview",
      "2023-06-01-preview",
      "2022-06-15",
      "2021-12-01",
      "2021-10-15-preview",
      "2021-06-01-preview",
      "2020-10-15-preview",
      "2020-04-01-preview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.EventGrid/systemTopics",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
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
      "2026-06-15-preview",
      "2025-11-15-preview",
      "2025-07-15-preview",
      "2025-04-01-preview",
      "2025-02-15",
      "2024-12-15-preview",
      "2024-06-01-preview",
      "2023-12-15-preview",
      "2023-06-01-preview",
      "2022-06-15",
      "2021-12-01",
      "2021-10-15-preview",
      "2021-06-01-preview",
      "2020-10-15-preview",
      "2020-04-01-preview",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.EventGrid/systemTopics",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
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
      "2026-06-15-preview",
      "2025-11-15-preview",
      "2025-07-15-preview",
      "2025-04-01-preview",
      "2025-02-15",
      "2024-12-15-preview",
      "2024-06-01-preview",
      "2023-12-15-preview",
      "2023-06-01-preview",
      "2022-06-15",
      "2021-12-01",
      "2021-10-15-preview",
      "2021-06-01-preview",
      "2020-10-15-preview",
      "2020-04-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.EventGrid",
    "resourceType": "systemTopics",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.EventGrid/systemTopics/{systemTopicName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "systemTopicName": "name",
    },
    "knownApiVersions": [
      "2026-06-15-preview",
      "2025-11-15-preview",
      "2025-07-15-preview",
      "2025-04-01-preview",
      "2025-02-15",
      "2024-12-15-preview",
      "2024-06-01-preview",
      "2023-12-15-preview",
      "2023-06-01-preview",
      "2022-06-15",
      "2021-12-01",
      "2021-10-15-preview",
      "2021-06-01-preview",
      "2020-10-15-preview",
      "2020-04-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-11-15-preview",
        null,
      ],
      [
        "tags",
        "2021-12-01",
        null,
      ],
      [
        "location",
        "2021-12-01",
        null,
      ],
      [
        "properties",
        "2021-12-01",
        null,
      ],
      [
        "properties.source",
        "2021-12-01",
        null,
      ],
      [
        "properties.topicType",
        "2021-12-01",
        null,
      ],
      [
        "properties.encryption",
        "2025-07-15-preview",
        null,
      ],
      [
        "properties.encryption.customerManagedKeyEncryption",
        "2025-07-15-preview",
        null,
      ],
      [
        "properties.encryption.customerManagedKeyEncryption[].keyEncryptionKeyUrl",
        "2025-07-15-preview",
        null,
      ],
      [
        "properties.encryption.customerManagedKeyEncryption[].keyEncryptionKeyIdentity",
        "2025-07-15-preview",
        null,
      ],
      [
        "properties.encryption.customerManagedKeyEncryption[].keyEncryptionKeyIdentity.type",
        "2025-07-15-preview",
        null,
      ],
      [
        "properties.encryption.customerManagedKeyEncryption[].keyEncryptionKeyIdentity.userAssignedIdentityResourceId",
        "2025-07-15-preview",
        null,
      ],
      [
        "properties.platformCapabilities",
        "2025-07-15-preview",
        null,
      ],
      [
        "properties.platformCapabilities.confidentialCompute",
        "2025-07-15-preview",
        null,
      ],
      [
        "properties.platformCapabilities.confidentialCompute.mode",
        "2025-07-15-preview",
        null,
      ],
      [
        "identity",
        "2021-12-01",
        null,
      ],
      [
        "identity.type",
        "2021-12-01",
        null,
      ],
      [
        "identity.principalId",
        "2021-12-01",
        null,
      ],
      [
        "identity.tenantId",
        "2021-12-01",
        null,
      ],
      [
        "identity.userAssignedIdentities",
        "2021-12-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const KeyEncryptionKeyIdentityInput = z.object({
  "type": z.string().describe(
    "The type of managed identity used. Only UserAssigned or SystemAssigned Identity are supported. Known values: SystemAssigned, UserAssigned.",
  ),
  "userAssignedIdentityResourceId": z.string().describe(
    "Azure Resource fully qualified Id for the user-assigned identity associated with the resource. The resource Id takes the following format:\n'/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedIdentity/userAssignedIdentities/{identityName}'.",
  ).nullish(),
});

const CustomerManagedKeyEncryptionInput = z.object({
  "keyEncryptionKeyUrl": z.string().describe(
    "Key encryption key URL. This URL can be either versioned (e.g., https://contosovault.vault.azure.net/keys/contosokek/562a4bb76b524a1493a6afe8e536ee78), or unversioned (e.g.,\nhttps://contosovault.vault.azure.net/keys/contosokek. When versioned URL is used, this version of the key will be used by Event Grid Runtime even if it is rotated. It is user\nresponsibility to update the URL with the new version by updating the namespace resource. When URL without version is used, Event Grid will query and get latest version and will\nbe used automatically.",
  ),
  "keyEncryptionKeyIdentity": KeyEncryptionKeyIdentityInput.describe(
    "All identity configuration for Customer-managed key settings defining which identity should be used to auth to Key Vault. This is an optional property.\nWhen not specified, the SystemAssigned identity will be used.",
  ).nullish(),
});

const KeyEncryptionInput = z.object({
  "customerManagedKeyEncryption": z.array(CustomerManagedKeyEncryptionInput)
    .describe(
      "List of all customer-managed key encryption properties for the resource. However only one key is supported at a time.",
    ),
});

const ConfidentialComputeInput = z.object({
  "mode": z.string().describe(
    "This property specifies the mode of the Azure Confidential Compute configuration.\nPossible values are 'Disabled' or 'Enabled'.\nThis is an immutable property set at the time of resource creation and cannot be modified later.\nEnabling this property ensures that messages are processed and stored in a Azure Confidential Compute environment. Known values: Disabled, Enabled.",
  ),
});

const PlatformCapabilitiesInput = z.object({
  "confidentialCompute": ConfidentialComputeInput.describe(
    "Represents the Azure Confidential Compute properties of the resource.",
  ).nullish(),
});

const SystemTopicPropertiesInput = z.object({
  "source": z.string().describe("Source for the system topic.").nullish(),
  "topicType": z.string().describe("TopicType for the system topic.").nullish(),
  "encryption": KeyEncryptionInput.describe(
    "Key encryption configuration properties of the system topic resource. This is an optional property. When not specified, no key encryption is used.",
  ).nullish(),
  "platformCapabilities": PlatformCapabilitiesInput.describe(
    "Represents the platform capabilities of the resource, including Azure Confidential Compute related properties.",
  ).nullish(),
});

const UserIdentityPropertiesInput = z.object({
  "principalId": z.string().describe(
    "The principal id of user assigned identity.",
  ).nullish(),
  "clientId": z.string().describe("The client id of user assigned identity.")
    .nullish(),
});

const IdentityInfoInput = z.object({
  "type": z.string().describe(
    "The type of managed identity used. The type 'SystemAssigned, UserAssigned' includes both an implicitly created identity and a set of user-assigned identities. The type 'None' will remove any identity. Known values: None, SystemAssigned, UserAssigned, SystemAssigned, UserAssigned.",
  ).nullish(),
  "principalId": z.string().describe("The principal ID of resource identity.")
    .nullish(),
  "tenantId": z.string().describe("The tenant ID of resource.").nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserIdentityPropertiesInput.nullable(),
  ).describe(
    "The list of user identities associated with the resource. The user identity dictionary key references will be ARM resource ids in the form:\n'/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedIdentity/userAssignedIdentities/{identityName}'.\nThis property is currently not used and reserved for future usage.",
  ).nullish(),
});

const KeyEncryptionKeyIdentityCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentityResourceId": z.string().nullish(),
});

const CustomerManagedKeyEncryptionCreate: z.ZodType = z.object({
  "keyEncryptionKeyUrl": z.string().nullish(),
  "keyEncryptionKeyIdentity": KeyEncryptionKeyIdentityCreate.nullish(),
});

const KeyEncryptionCreate: z.ZodType = z.object({
  "customerManagedKeyEncryption": z.array(CustomerManagedKeyEncryptionCreate)
    .nullish(),
});

const ConfidentialComputeCreate: z.ZodType = z.object({
  "mode": z.string().nullish(),
});

const PlatformCapabilitiesCreate: z.ZodType = z.object({
  "confidentialCompute": ConfidentialComputeCreate.nullish(),
});

const SystemTopicPropertiesCreate: z.ZodType = z.object({
  "source": z.string().nullish(),
  "topicType": z.string().nullish(),
  "encryption": KeyEncryptionCreate.nullish(),
  "platformCapabilities": PlatformCapabilitiesCreate.nullish(),
});

const UserIdentityPropertiesCreate: z.ZodType = z.object({
  "principalId": z.string().nullish(),
  "clientId": z.string().nullish(),
});

const IdentityInfoCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "principalId": z.string().nullish(),
  "tenantId": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserIdentityPropertiesCreate.nullable(),
  ).nullish(),
});

const UserIdentityPropertiesUpdate: z.ZodType = z.object({
  "principalId": z.string().nullish(),
  "clientId": z.string().nullish(),
});

const IdentityInfoUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "principalId": z.string().nullish(),
  "tenantId": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserIdentityPropertiesUpdate.nullable(),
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

const KeyEncryptionKeyIdentity = z.looseObject({
  "type": z.string().describe(
    "The type of managed identity used. Only UserAssigned or SystemAssigned Identity are supported.",
  ).nullish(),
  "userAssignedIdentityResourceId": z.string().describe(
    "Azure Resource fully qualified Id for the user-assigned identity associated with the resource. The resource Id takes the following format:\n'/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedIdentity/userAssignedIdentities/{identityName}'.",
  ).nullish(),
});

const CustomerManagedKeyEncryption = z.looseObject({
  "keyEncryptionKeyUrl": z.string().describe(
    "Key encryption key URL. This URL can be either versioned (e.g., https://contosovault.vault.azure.net/keys/contosokek/562a4bb76b524a1493a6afe8e536ee78), or unversioned (e.g.,\nhttps://contosovault.vault.azure.net/keys/contosokek. When versioned URL is used, this version of the key will be used by Event Grid Runtime even if it is rotated. It is user\nresponsibility to update the URL with the new version by updating the namespace resource. When URL without version is used, Event Grid will query and get latest version and will\nbe used automatically.",
  ).nullish(),
  "keyEncryptionKeyIdentity": KeyEncryptionKeyIdentity.describe(
    "All identity configuration for Customer-managed key settings defining which identity should be used to auth to Key Vault. This is an optional property.\nWhen not specified, the SystemAssigned identity will be used.",
  ).nullish(),
  "keyEncryptionKeyStatus": z.string().describe(
    "The state of the Customer Managed Key (CMK) encryption. This is a read-only property which determines if the associated key is active and valid and used\nactively by runtime as expected. When the associated CMK becomes invalid (e.g., if it is deleted, or if versioned CMK is not current anymore), Event Grid\nService will set this state to disabled to indicate that this key is not valid anymore and requires action from user.",
  ).nullish(),
  "keyEncryptionKeyStatusFriendlyDescription": z.string().describe(
    "Friendly description about the Customer Managed Key (CMK) encryption state. This is a read-only property which determines why the associated key is revoked which\nwill help user to mitigate the issue and re-enable the CMK key.",
  ).nullish(),
});

const KeyEncryption = z.looseObject({
  "customerManagedKeyEncryption": z.array(CustomerManagedKeyEncryption)
    .describe(
      "List of all customer-managed key encryption properties for the resource. However only one key is supported at a time.",
    ).nullish(),
});

const ConfidentialCompute = z.looseObject({
  "mode": z.string().describe(
    "This property specifies the mode of the Azure Confidential Compute configuration.\nPossible values are 'Disabled' or 'Enabled'.\nThis is an immutable property set at the time of resource creation and cannot be modified later.\nEnabling this property ensures that messages are processed and stored in a Azure Confidential Compute environment.",
  ).nullish(),
});

const PlatformCapabilities = z.looseObject({
  "confidentialCompute": ConfidentialCompute.describe(
    "Represents the Azure Confidential Compute properties of the resource.",
  ).nullish(),
});

const SystemTopicProperties = z.looseObject({
  "provisioningState": z.string().describe(
    "Provisioning state of the system topic.",
  ).nullish(),
  "source": z.string().describe("Source for the system topic.").nullish(),
  "topicType": z.string().describe("TopicType for the system topic.").nullish(),
  "metricResourceId": z.string().describe(
    "Metric resource id for the system topic.",
  ).nullish(),
  "encryption": KeyEncryption.describe(
    "Key encryption configuration properties of the system topic resource. This is an optional property. When not specified, no key encryption is used.",
  ).nullish(),
  "platformCapabilities": PlatformCapabilities.describe(
    "Represents the platform capabilities of the resource, including Azure Confidential Compute related properties.",
  ).nullish(),
});

const UserIdentityProperties = z.looseObject({
  "principalId": z.string().describe(
    "The principal id of user assigned identity.",
  ).nullish(),
  "clientId": z.string().describe("The client id of user assigned identity.")
    .nullish(),
});

const IdentityInfo = z.looseObject({
  "type": z.string().describe(
    "The type of managed identity used. The type 'SystemAssigned, UserAssigned' includes both an implicitly created identity and a set of user-assigned identities. The type 'None' will remove any identity.",
  ).nullish(),
  "principalId": z.string().describe("The principal ID of resource identity.")
    .nullish(),
  "tenantId": z.string().describe("The tenant ID of resource.").nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserIdentityProperties.nullable(),
  ).describe(
    "The list of user identities associated with the resource. The user identity dictionary key references will be ARM resource ids in the form:\n'/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedIdentity/userAssignedIdentities/{identityName}'.\nThis property is currently not used and reserved for future usage.",
  ).nullish(),
});

const SystemTopic = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Name of the system topic.").nullish(),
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
  "properties": SystemTopicProperties.describe(
    "Properties of the system topic.",
  ).nullish(),
  "identity": IdentityInfo.describe("Identity information for the resource.")
    .nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": SystemTopicPropertiesCreate.nullish(),
  "identity": IdentityInfoCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "identity": IdentityInfoUpdate.nullish(),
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
    "Name of the system-topic (path parameter systemTopicName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": SystemTopicPropertiesInput.describe(
    "Properties of the system topic.",
  ).nullish(),
  "identity": IdentityInfoInput.describe(
    "Identity information for the resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.EventGrid/systemTopics. Registered at `@swamp/azure/eventgrid/system-topic`. */
export const model = {
  type: "@swamp/azure/eventgrid/system-topic",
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
      description: "Microsoft.EventGrid/systemTopics as last read from Azure",
      schema: SystemTopic,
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
      description: "A system-topic found by list, named from its ARM ID",
      schema: SystemTopic,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the system-topic, or converge it to the definition (PUT is idempotent).",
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
      description: "Get properties of a system topic.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the system-topic is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "Asynchronously updates a system topic with the specified parameters.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete existing system topic.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List system-topic resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
      arguments: z.object({
        listOperation: z.enum(["listByResourceGroup", "listBySubscription"])
          .default("listByResourceGroup")
          .describe("Which list operation to call"),
        "$filter": z.string().describe(
          "The query used to filter the search results using OData syntax. Filtering is permitted on the 'name' property only and with limited number of OData operations. These operations are: the 'contains' function as well as the following logical operations: not, and, or, eq (for equal), and ne (for not equal). No arithmetic operations are supported. The following is a valid filter example: $filter=contains(namE, 'PATTERN') and name ne 'PATTERN-1'. The following is not a valid filter example: $filter=location eq 'westus'.",
        ).optional(),
        "$top": z.number().int().describe(
          "The number of results to return per page for the list operation. Valid range for top parameter is 1 to 100. If not specified, the default number of results to be returned is 20 items per page.",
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
  },
};
