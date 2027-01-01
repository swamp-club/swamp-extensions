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

// Auto-generated extension model for @swamp/azure/securityandcompliance/private-link-services-for-o365-management-activity-api
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.SecurityAndCompliance/privateLinkServicesForO365ManagementActivityAPI.
 *
 * Get the metadata of a privateLinkServicesForO365ManagementActivityAPI resource.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.SecurityAndCompliance/privateLinkServicesForO365ManagementActivityAPI/{resourceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-03-08",
      "2021-01-11",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.SecurityAndCompliance/privateLinkServicesForO365ManagementActivityAPI/{resourceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-03-08",
      "2021-01-11",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.SecurityAndCompliance/privateLinkServicesForO365ManagementActivityAPI/{resourceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-03-08",
      "2021-01-11",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.SecurityAndCompliance/privateLinkServicesForO365ManagementActivityAPI/{resourceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2021-03-08",
      "2021-01-11",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.SecurityAndCompliance/privateLinkServicesForO365ManagementActivityAPI",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-03-08",
      "2021-01-11",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.SecurityAndCompliance/privateLinkServicesForO365ManagementActivityAPI",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-03-08",
      "2021-01-11",
    ],
  },
  "listByService": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.SecurityAndCompliance/privateLinkServicesForO365ManagementActivityAPI/{resourceName}/privateLinkResources",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-03-08",
      "2021-01-11",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.SecurityAndCompliance",
    "resourceType": "privateLinkServicesForO365ManagementActivityAPI",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.SecurityAndCompliance/privateLinkServicesForO365ManagementActivityAPI/{resourceName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "resourceName": "name",
    },
    "knownApiVersions": [
      "2021-03-08",
      "2021-01-11",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const ServiceAccessPolicyEntryInput = z.object({
  "objectId": z.string().describe(
    "An Azure AD object ID (User or Apps) that is allowed access to the FHIR service.",
  ),
});

const ServiceCosmosDbConfigurationInfoInput = z.object({
  "offerThroughput": z.number().int().describe(
    "The provisioned throughput for the backing database.",
  ).nullish(),
  "keyVaultKeyUri": z.string().describe(
    "The URI of the customer-managed key for the backing database.",
  ).nullish(),
});

const ServiceAuthenticationConfigurationInfoInput = z.object({
  "authority": z.string().describe("The authority url for the service")
    .nullish(),
  "audience": z.string().describe("The audience url for the service").nullish(),
  "smartProxyEnabled": z.boolean().describe(
    "If the SMART on FHIR proxy is enabled",
  ).nullish(),
});

const ServiceCorsConfigurationInfoInput = z.object({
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

const ServiceExportConfigurationInfoInput = z.object({
  "storageAccountName": z.string().describe(
    "The name of the default export storage account.",
  ).nullish(),
});

const PrivateEndpointInput = z.object({});

const PrivateLinkServiceConnectionStateInput = z.object({
  "status": z.string().describe(
    "Indicates whether the connection has been Approved/Rejected/Removed by the owner of the service. Known values: Pending, Approved, Rejected.",
  ).nullish(),
  "description": z.string().describe(
    "The reason for approval/rejection of the connection.",
  ).nullish(),
  "actionsRequired": z.string().describe(
    "A message indicating if changes on the service provider require any updates on the consumer.",
  ).nullish(),
});

const PrivateEndpointConnectionPropertiesInput = z.object({
  "privateEndpoint": PrivateEndpointInput.describe(
    "The resource of private end point.",
  ).nullish(),
  "privateLinkServiceConnectionState": PrivateLinkServiceConnectionStateInput
    .describe(
      "A collection of information about the state of the connection between service consumer and provider.",
    ),
});

const PrivateEndpointConnectionInput = z.object({
  "properties": PrivateEndpointConnectionPropertiesInput.describe(
    "Resource properties.",
  ).nullish(),
});

const ServiceAccessPolicyEntryCreate: z.ZodType = z.object({
  "objectId": z.string().nullish(),
});

const ServiceCosmosDbConfigurationInfoCreate: z.ZodType = z.object({
  "offerThroughput": z.number().int().nullish(),
  "keyVaultKeyUri": z.string().nullish(),
});

const ServiceAuthenticationConfigurationInfoCreate: z.ZodType = z.object({
  "authority": z.string().nullish(),
  "audience": z.string().nullish(),
  "smartProxyEnabled": z.boolean().nullish(),
});

const ServiceCorsConfigurationInfoCreate: z.ZodType = z.object({
  "origins": z.array(z.string()).nullish(),
  "headers": z.array(z.string()).nullish(),
  "methods": z.array(z.string()).nullish(),
  "maxAge": z.number().int().nullish(),
  "allowCredentials": z.boolean().nullish(),
});

const ServiceExportConfigurationInfoCreate: z.ZodType = z.object({
  "storageAccountName": z.string().nullish(),
});

const PrivateEndpointCreate: z.ZodType = z.object({});

const PrivateLinkServiceConnectionStateCreate: z.ZodType = z.object({
  "status": z.string().nullish(),
  "description": z.string().nullish(),
  "actionsRequired": z.string().nullish(),
});

const PrivateEndpointConnectionPropertiesCreate: z.ZodType = z.object({
  "privateEndpoint": PrivateEndpointCreate.nullish(),
  "privateLinkServiceConnectionState": PrivateLinkServiceConnectionStateCreate
    .nullish(),
});

const PrivateEndpointConnectionCreate: z.ZodType = z.object({
  "properties": PrivateEndpointConnectionPropertiesCreate.nullish(),
});

const ServicesPropertiesCreate: z.ZodType = z.object({
  "accessPolicies": z.array(ServiceAccessPolicyEntryCreate).nullish(),
  "cosmosDbConfiguration": ServiceCosmosDbConfigurationInfoCreate.nullish(),
  "authenticationConfiguration": ServiceAuthenticationConfigurationInfoCreate
    .nullish(),
  "corsConfiguration": ServiceCorsConfigurationInfoCreate.nullish(),
  "exportConfiguration": ServiceExportConfigurationInfoCreate.nullish(),
  "privateEndpointConnections": z.array(PrivateEndpointConnectionCreate)
    .nullish(),
  "publicNetworkAccess": z.string().nullish(),
});

const ServicesPropertiesUpdateParametersUpdate: z.ZodType = z.object({
  "publicNetworkAccess": z.string().nullish(),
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

const ServiceAccessPolicyEntry = z.looseObject({
  "objectId": z.string().describe(
    "An Azure AD object ID (User or Apps) that is allowed access to the FHIR service.",
  ).nullish(),
});

const ServiceCosmosDbConfigurationInfo = z.looseObject({
  "offerThroughput": z.number().int().describe(
    "The provisioned throughput for the backing database.",
  ).nullish(),
  "keyVaultKeyUri": z.string().describe(
    "The URI of the customer-managed key for the backing database.",
  ).nullish(),
});

const ServiceAuthenticationConfigurationInfo = z.looseObject({
  "authority": z.string().describe("The authority url for the service")
    .nullish(),
  "audience": z.string().describe("The audience url for the service").nullish(),
  "smartProxyEnabled": z.boolean().describe(
    "If the SMART on FHIR proxy is enabled",
  ).nullish(),
});

const ServiceCorsConfigurationInfo = z.looseObject({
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

const ServiceExportConfigurationInfo = z.looseObject({
  "storageAccountName": z.string().describe(
    "The name of the default export storage account.",
  ).nullish(),
});

const PrivateEndpoint = z.looseObject({
  "id": z.string().describe("The ARM identifier for Private Endpoint")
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
  "privateEndpoint": PrivateEndpoint.describe(
    "The resource of private end point.",
  ).nullish(),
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
  "systemData": SystemData.describe("Required property for system data")
    .nullish(),
  "properties": PrivateEndpointConnectionProperties.describe(
    "Resource properties.",
  ).nullish(),
});

const ServicesProperties = z.looseObject({
  "provisioningState": z.string().describe("The provisioning state.").nullish(),
  "accessPolicies": z.array(ServiceAccessPolicyEntry).describe(
    "The access policies of the service instance.",
  ).nullish(),
  "cosmosDbConfiguration": ServiceCosmosDbConfigurationInfo.describe(
    "The settings for the Cosmos DB database backing the service.",
  ).nullish(),
  "authenticationConfiguration": ServiceAuthenticationConfigurationInfo
    .describe("The authentication configuration for the service instance.")
    .nullish(),
  "corsConfiguration": ServiceCorsConfigurationInfo.describe(
    "The settings for the CORS configuration of the service instance.",
  ).nullish(),
  "exportConfiguration": ServiceExportConfigurationInfo.describe(
    "The settings for the export operation of the service instance.",
  ).nullish(),
  "privateEndpointConnections": z.array(PrivateEndpointConnection).describe(
    "The list of private endpoint connections that are set up for this resource.",
  ).nullish(),
  "publicNetworkAccess": z.string().describe(
    "Control permission for data plane traffic coming from public networks while private endpoint is enabled.",
  ).nullish(),
});

const PrivateLinkServicesForO365ManagementActivityAPIDescription = z
  .looseObject({
    "id": z.string().describe("The resource identifier.").nullish(),
    "name": z.string().describe("The resource name.").nullish(),
    "type": z.string().describe("The resource type.").nullish(),
    "systemData": SystemData.describe("Required property for system data")
      .nullish(),
    "kind": z.string().describe("The kind of the service.").nullish(),
    "location": z.string().describe("The resource location.").nullish(),
    "tags": z.record(z.string(), z.string().nullable()).describe(
      "The resource tags.",
    ).nullish(),
    "etag": z.string().describe(
      "An etag associated with the resource, used for optimistic concurrency when editing it.",
    ).nullish(),
    "identity": z.looseObject({
      "principalId": z.string().describe(
        "The principal ID of the resource identity.",
      ).nullish(),
      "tenantId": z.string().describe("The tenant ID of the resource.")
        .nullish(),
      "type": z.string().describe(
        "Type of identity being specified, currently SystemAssigned and None are allowed.",
      ).nullish(),
    }).describe(
      "Setting indicating whether the service has a managed identity associated with it.",
    ).nullish(),
    "properties": ServicesProperties.describe(
      "The common properties of a service.",
    ).nullish(),
  });

const CreateBodySchema: z.ZodType = z.object({
  "kind": z.string().nullish(),
  "location": z.string().nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "etag": z.string().nullish(),
  "identity": z.object({
    "type": z.string().nullish(),
  }).nullish(),
  "properties": ServicesPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": ServicesPropertiesUpdateParametersUpdate.nullish(),
});

const REQUIRED: string[] = ["kind", "location"];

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
    "Name of the private-link-services-for-o365-management-activity-api (path parameter resourceName).",
  ).optional(),
  "kind": z.enum(["fhir", "fhir-Stu3", "fhir-R4"]).describe(
    "The kind of the service.",
  ).nullish(),
  "location": z.string().describe(
    "The resource location. Set at create; cannot change.",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "The resource tags.",
  ).nullish(),
  "etag": z.string().describe(
    "An etag associated with the resource, used for optimistic concurrency when editing it.",
  ).nullish(),
  "identity": z.object({
    "type": z.string().describe(
      "Type of identity being specified, currently SystemAssigned and None are allowed. Known values: SystemAssigned, None.",
    ).nullish(),
  }).describe(
    "Setting indicating whether the service has a managed identity associated with it.",
  ).nullish(),
  "properties": z.object({
    "accessPolicies": z.array(ServiceAccessPolicyEntryInput).describe(
      "The access policies of the service instance.",
    ).nullish(),
    "cosmosDbConfiguration": ServiceCosmosDbConfigurationInfoInput.describe(
      "The settings for the Cosmos DB database backing the service.",
    ).nullish(),
    "authenticationConfiguration": ServiceAuthenticationConfigurationInfoInput
      .describe("The authentication configuration for the service instance.")
      .nullish(),
    "corsConfiguration": ServiceCorsConfigurationInfoInput.describe(
      "The settings for the CORS configuration of the service instance.",
    ).nullish(),
    "exportConfiguration": ServiceExportConfigurationInfoInput.describe(
      "The settings for the export operation of the service instance.",
    ).nullish(),
    "privateEndpointConnections": z.array(PrivateEndpointConnectionInput)
      .describe(
        "The list of private endpoint connections that are set up for this resource.",
      ).nullish(),
    "publicNetworkAccess": z.string().describe(
      "Control permission for data plane traffic coming from public networks while private endpoint is enabled. Known values: Enabled, Disabled.",
    ).nullish(),
  }).describe("The common properties of a service.").nullish(),
});

/** Swamp extension model for Microsoft.SecurityAndCompliance/privateLinkServicesForO365ManagementActivityAPI. Registered at `@swamp/azure/securityandcompliance/private-link-services-for-o365-management-activity-api`. */
export const model = {
  type:
    "@swamp/azure/securityandcompliance/private-link-services-for-o365-management-activity-api",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, name, kind, location, tags, etag, identity, properties",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.21.1",
      description: "The shared library changed; the model itself is unchanged",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.21.2",
      description: "Methods added: listByService",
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
      description:
        "Microsoft.SecurityAndCompliance/privateLinkServicesForO365ManagementActivityAPI as last read from Azure",
      schema: PrivateLinkServicesForO365ManagementActivityAPIDescription,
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
        "A private-link-services-for-o365-management-activity-api found by list, named from its ARM ID",
      schema: PrivateLinkServicesForO365ManagementActivityAPIDescription,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the private-link-services-for-o365-management-activity-api, or converge it to the definition (PUT is idempotent).",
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
        "Get the metadata of a privateLinkServicesForO365ManagementActivityAPI resource.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the private-link-services-for-o365-management-activity-api is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "Update the metadata of a privateLinkServicesForO365ManagementActivityAPI instance.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete a service instance.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List private-link-services-for-o365-management-activity-api resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, list.",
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
    "listByService": {
      description:
        "Gets the private link resources that need to be created for a service.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listByService"],
          "listByService",
          args,
          false,
        ),
    },
  },
};
