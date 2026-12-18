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

// Auto-generated extension model for @swamp/azure/agricultureplatform/agri-service
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.AgriculturePlatform/agriServices.
 *
 * Get a AgriServiceResource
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AgriculturePlatform/agriServices/{agriServiceResourceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-06-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AgriculturePlatform/agriServices/{agriServiceResourceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-06-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AgriculturePlatform/agriServices/{agriServiceResourceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-06-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AgriculturePlatform/agriServices/{agriServiceResourceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2024-06-01-preview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AgriculturePlatform/agriServices",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-06-01-preview",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.AgriculturePlatform/agriServices",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-06-01-preview",
    ],
  },
  "listAvailableSolutions": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AgriculturePlatform/agriServices/{agriServiceResourceName}/listAvailableSolutions",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-06-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.AgriculturePlatform",
    "resourceType": "agriServices",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AgriculturePlatform/agriServices/{agriServiceResourceName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "agriServiceResourceName": "name",
    },
    "knownApiVersions": [
      "2024-06-01-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const AgriServiceConfigInput = z.object({});

const DataConnectorCredentialsInput = z.object({
  "kind": z.string().describe(
    "Type of credential. Known values: OAuthClientCredentials, ApiKeyAuthCredentials.",
  ).nullish(),
  "clientId": z.string().describe(
    "Client Id associated with the provider, if type of credentials is OAuthClientCredentials.",
  ).nullish(),
  "keyVaultUri": z.string().describe("Uri of the key vault").nullish(),
  "keyName": z.string().describe("Name of the key vault key.").nullish(),
  "keyVersion": z.string().describe("Version of the key vault key.").nullish(),
});

const DataConnectorCredentialMapInput = z.object({
  "key": z.string().describe("The key representing the credential."),
  "value": DataConnectorCredentialsInput.describe(
    "The data connector credential value.",
  ),
});

const SolutionInput = z.object({
  "applicationName": z.string().describe("Application name of the solution.")
    .nullish(),
  "partnerId": z.string().describe("Partner Id.").nullish(),
  "marketPlacePublisherId": z.string().describe("Marketplace publisher Id.")
    .nullish(),
  "saasSubscriptionId": z.string().describe("Saas subscription Id.").nullish(),
  "saasSubscriptionName": z.string().describe("Saas subscription name.")
    .nullish(),
  "planId": z.string().describe("Plan Id.").nullish(),
});

const InstalledSolutionMapInput = z.object({
  "key": z.string().describe("The key representing the installed solution."),
  "value": SolutionInput.describe("The installed solution value."),
});

const AgriServiceResourcePropertiesInput = z.object({
  "config": AgriServiceConfigInput.describe(
    "Config of the AgriService instance.",
  ).nullish(),
  "dataConnectorCredentials": z.array(DataConnectorCredentialMapInput).describe(
    "Data connector credentials of AgriService instance.",
  ).nullish(),
  "installedSolutions": z.array(InstalledSolutionMapInput).describe(
    "AgriService installed solutions.",
  ).nullish(),
});

const UserAssignedIdentityInput = z.object({});

const ManagedServiceIdentityInput = z.object({
  "type": z.string().describe(
    "Type of managed service identity (where both SystemAssigned and UserAssigned types are allowed). Known values: None, SystemAssigned, UserAssigned, SystemAssigned,UserAssigned.",
  ),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityInput.nullable(),
  ).describe(
    "The set of user assigned identities associated with the resource. The userAssignedIdentities dictionary keys will be ARM resource ids in the form: '/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedIdentity/userAssignedIdentities/{identityName}. The dictionary values can be empty objects ({}) in requests.",
  ).nullish(),
});

const SkuInput = z.object({
  "name": z.string().describe(
    "The name of the SKU. E.g. P3. It is typically a letter+number code",
  ),
  "tier": z.enum(["Free", "Basic", "Standard", "Premium"]).describe(
    "This field is required to be implemented by the Resource Provider if the service has more than one tier, but is not required on a PUT.",
  ).nullish(),
  "size": z.string().describe(
    "The SKU size. When the name field is the combination of tier and some other value, this would be the standalone code. ",
  ).nullish(),
  "family": z.string().describe(
    "If the service has different generations of hardware, for the same SKU, then that can be captured here.",
  ).nullish(),
  "capacity": z.number().int().describe(
    "If the SKU supports scale out/in then the capacity integer should be included. If scale out/in is not possible for the resource this may be omitted.",
  ).nullish(),
});

const AgriServiceConfigCreate: z.ZodType = z.object({});

const DataConnectorCredentialsCreate: z.ZodType = z.object({
  "kind": z.string().nullish(),
  "clientId": z.string().nullish(),
  "keyVaultUri": z.string().nullish(),
  "keyName": z.string().nullish(),
  "keyVersion": z.string().nullish(),
});

const DataConnectorCredentialMapCreate: z.ZodType = z.object({
  "key": z.string().nullish(),
  "value": DataConnectorCredentialsCreate.nullish(),
});

const SolutionCreate: z.ZodType = z.object({
  "applicationName": z.string().nullish(),
  "partnerId": z.string().nullish(),
  "marketPlacePublisherId": z.string().nullish(),
  "saasSubscriptionId": z.string().nullish(),
  "saasSubscriptionName": z.string().nullish(),
  "planId": z.string().nullish(),
});

const InstalledSolutionMapCreate: z.ZodType = z.object({
  "key": z.string().nullish(),
  "value": SolutionCreate.nullish(),
});

const AgriServiceResourcePropertiesCreate: z.ZodType = z.object({
  "config": AgriServiceConfigCreate.nullish(),
  "dataConnectorCredentials": z.array(DataConnectorCredentialMapCreate)
    .nullish(),
  "installedSolutions": z.array(InstalledSolutionMapCreate).nullish(),
});

const UserAssignedIdentityCreate: z.ZodType = z.object({});

const ManagedServiceIdentityCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityCreate.nullable(),
  ).nullish(),
});

const SkuCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "tier": z.string().nullish(),
  "size": z.string().nullish(),
  "family": z.string().nullish(),
  "capacity": z.number().int().nullish(),
});

const UserAssignedIdentityUpdate: z.ZodType = z.object({});

const AzureResourceManagerCommonTypesManagedServiceIdentityUpdateUpdate:
  z.ZodType = z.object({
    "type": z.string().nullish(),
    "userAssignedIdentities": z.record(
      z.string(),
      UserAssignedIdentityUpdate.nullable(),
    ).nullish(),
  });

const AzureResourceManagerCommonTypesSkuUpdateUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "tier": z.string().nullish(),
  "size": z.string().nullish(),
  "family": z.string().nullish(),
  "capacity": z.number().int().nullish(),
});

const AgriServiceConfigUpdate: z.ZodType = z.object({});

const DataConnectorCredentialsUpdate: z.ZodType = z.object({
  "kind": z.string().nullish(),
  "clientId": z.string().nullish(),
  "keyVaultUri": z.string().nullish(),
  "keyName": z.string().nullish(),
  "keyVersion": z.string().nullish(),
});

const DataConnectorCredentialMapUpdate: z.ZodType = z.object({
  "key": z.string().nullish(),
  "value": DataConnectorCredentialsUpdate.nullish(),
});

const SolutionUpdate: z.ZodType = z.object({
  "applicationName": z.string().nullish(),
  "partnerId": z.string().nullish(),
  "marketPlacePublisherId": z.string().nullish(),
  "saasSubscriptionId": z.string().nullish(),
  "saasSubscriptionName": z.string().nullish(),
  "planId": z.string().nullish(),
});

const InstalledSolutionMapUpdate: z.ZodType = z.object({
  "key": z.string().nullish(),
  "value": SolutionUpdate.nullish(),
});

const AgriServiceResourceUpdatePropertiesUpdate: z.ZodType = z.object({
  "config": AgriServiceConfigUpdate.nullish(),
  "dataConnectorCredentials": z.array(DataConnectorCredentialMapUpdate)
    .nullish(),
  "installedSolutions": z.array(InstalledSolutionMapUpdate).nullish(),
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

const AgriServiceConfig = z.looseObject({
  "instanceUri": z.string().describe(
    "Instance URI of the AgriService instance.",
  ).nullish(),
  "version": z.string().describe("Version of AgriService instance.").nullish(),
  "appServiceResourceId": z.string().describe("App service resource Id.")
    .nullish(),
  "cosmosDbResourceId": z.string().describe("Cosmos Db resource Id.").nullish(),
  "storageAccountResourceId": z.string().describe(
    "Storage account resource Id.",
  ).nullish(),
  "keyVaultResourceId": z.string().describe("Key vault resource Id.").nullish(),
  "redisCacheResourceId": z.string().describe("Redis cache resource Id.")
    .nullish(),
});

const MoboBrokerResource = z.looseObject({
  "id": z.string().describe(
    "The fully qualified resource ID of the MoboBroker resource.\nExample: `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}`",
  ).nullish(),
});

const ManagedOnBehalfOfConfiguration = z.looseObject({
  "moboBrokerResources": z.array(MoboBrokerResource).describe(
    "Associated MoboBrokerResources.",
  ).nullish(),
});

const DataConnectorCredentials = z.looseObject({
  "kind": z.string().describe("Type of credential.").nullish(),
  "clientId": z.string().describe(
    "Client Id associated with the provider, if type of credentials is OAuthClientCredentials.",
  ).nullish(),
  "keyVaultUri": z.string().describe("Uri of the key vault").nullish(),
  "keyName": z.string().describe("Name of the key vault key.").nullish(),
  "keyVersion": z.string().describe("Version of the key vault key.").nullish(),
});

const DataConnectorCredentialMap = z.looseObject({
  "key": z.string().describe("The key representing the credential.").nullish(),
  "value": DataConnectorCredentials.describe(
    "The data connector credential value.",
  ).nullish(),
});

const Solution = z.looseObject({
  "applicationName": z.string().describe("Application name of the solution.")
    .nullish(),
  "partnerId": z.string().describe("Partner Id.").nullish(),
  "marketPlacePublisherId": z.string().describe("Marketplace publisher Id.")
    .nullish(),
  "saasSubscriptionId": z.string().describe("Saas subscription Id.").nullish(),
  "saasSubscriptionName": z.string().describe("Saas subscription name.")
    .nullish(),
  "planId": z.string().describe("Plan Id.").nullish(),
});

const InstalledSolutionMap = z.looseObject({
  "key": z.string().describe("The key representing the installed solution.")
    .nullish(),
  "value": Solution.describe("The installed solution value.").nullish(),
});

const AgriServiceResourceProperties = z.looseObject({
  "provisioningState": z.string().describe("The status of the last operation.")
    .nullish(),
  "config": AgriServiceConfig.describe("Config of the AgriService instance.")
    .nullish(),
  "managedOnBehalfOfConfiguration": ManagedOnBehalfOfConfiguration.describe(
    "Managed On Behalf Of Configuration.",
  ).nullish(),
  "dataConnectorCredentials": z.array(DataConnectorCredentialMap).describe(
    "Data connector credentials of AgriService instance.",
  ).nullish(),
  "installedSolutions": z.array(InstalledSolutionMap).describe(
    "AgriService installed solutions.",
  ).nullish(),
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
    "Type of managed service identity (where both SystemAssigned and UserAssigned types are allowed).",
  ).nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentity.nullable(),
  ).describe(
    "The set of user assigned identities associated with the resource. The userAssignedIdentities dictionary keys will be ARM resource ids in the form: '/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedIdentity/userAssignedIdentities/{identityName}. The dictionary values can be empty objects ({}) in requests.",
  ).nullish(),
});

const Sku = z.looseObject({
  "name": z.string().describe(
    "The name of the SKU. E.g. P3. It is typically a letter+number code",
  ).nullish(),
  "tier": z.string().describe(
    "This field is required to be implemented by the Resource Provider if the service has more than one tier, but is not required on a PUT.",
  ).nullish(),
  "size": z.string().describe(
    "The SKU size. When the name field is the combination of tier and some other value, this would be the standalone code. ",
  ).nullish(),
  "family": z.string().describe(
    "If the service has different generations of hardware, for the same SKU, then that can be captured here.",
  ).nullish(),
  "capacity": z.number().int().describe(
    "If the SKU supports scale out/in then the capacity integer should be included. If scale out/in is not possible for the resource this may be omitted.",
  ).nullish(),
});

const AgriServiceResource = z.looseObject({
  "id": z.string().describe(
    'Fully qualified resource ID for the resource. E.g. "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}"',
  ).nullish(),
  "name": z.string().describe("The name of the resource").nullish(),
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
  "properties": AgriServiceResourceProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
  "identity": ManagedServiceIdentity.describe(
    "The managed service identities assigned to this resource.",
  ).nullish(),
  "sku": Sku.describe("The SKU (Stock Keeping Unit) assigned to this resource.")
    .nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": AgriServiceResourcePropertiesCreate.nullish(),
  "identity": ManagedServiceIdentityCreate.nullish(),
  "sku": SkuCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "identity": AzureResourceManagerCommonTypesManagedServiceIdentityUpdateUpdate
    .nullish(),
  "sku": AzureResourceManagerCommonTypesSkuUpdateUpdate.nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": AgriServiceResourceUpdatePropertiesUpdate.nullish(),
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
    "Name of the agri-service (path parameter agriServiceResourceName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": z.object({
    "config": AgriServiceConfigInput.describe(
      "Config of the AgriService instance.",
    ).nullish(),
    "dataConnectorCredentials": z.array(DataConnectorCredentialMapInput)
      .describe("Data connector credentials of AgriService instance.")
      .nullish(),
    "installedSolutions": z.array(InstalledSolutionMapInput).describe(
      "AgriService installed solutions.",
    ).nullish(),
  }).describe("The resource-specific properties for this resource.").nullish(),
  "identity": z.object({
    "type": z.string().describe(
      "Type of managed service identity (where both SystemAssigned and UserAssigned types are allowed). Known values: None, SystemAssigned, UserAssigned, SystemAssigned,UserAssigned.",
    ).nullish(),
    "userAssignedIdentities": z.record(
      z.string(),
      UserAssignedIdentityInput.nullable(),
    ).describe(
      "The set of user assigned identities associated with the resource. The userAssignedIdentities dictionary keys will be ARM resource ids in the form: '/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedIdentity/userAssignedIdentities/{identityName}. The dictionary values can be empty objects ({}) in requests.",
    ).nullish(),
  }).describe("The managed service identities assigned to this resource.")
    .nullish(),
  "sku": z.object({
    "name": z.string().describe(
      "The name of the SKU. E.g. P3. It is typically a letter+number code",
    ).nullish(),
    "tier": z.enum(["Free", "Basic", "Standard", "Premium"]).describe(
      "This field is required to be implemented by the Resource Provider if the service has more than one tier, but is not required on a PUT.",
    ).nullish(),
    "size": z.string().describe(
      "The SKU size. When the name field is the combination of tier and some other value, this would be the standalone code. ",
    ).nullish(),
    "family": z.string().describe(
      "If the service has different generations of hardware, for the same SKU, then that can be captured here.",
    ).nullish(),
    "capacity": z.number().int().describe(
      "If the SKU supports scale out/in then the capacity integer should be included. If scale out/in is not possible for the resource this may be omitted.",
    ).nullish(),
  }).describe("The SKU (Stock Keeping Unit) assigned to this resource.")
    .nullish(),
});

/** Swamp extension model for Microsoft.AgriculturePlatform/agriServices. Registered at `@swamp/azure/agricultureplatform/agri-service`. */
export const model = {
  type: "@swamp/azure/agricultureplatform/agri-service",
  version: "2026.12.17.1",
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description:
        "Microsoft.AgriculturePlatform/agriServices as last read from Azure",
      schema: AgriServiceResource,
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
      description: "A agri-service found by list, named from its ARM ID",
      schema: AgriServiceResource,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the agri-service, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a AgriServiceResource",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the agri-service is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update a AgriServiceResource",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete a AgriServiceResource",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List agri-service resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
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
    "listAvailableSolutions": {
      description: "Returns the list of available agri solutions.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listAvailableSolutions"],
          "listAvailableSolutions",
          args,
          false,
        ),
    },
  },
};
