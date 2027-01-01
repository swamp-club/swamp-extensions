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

// Auto-generated extension model for @swamp/azure/web/location-static-sites-operation-status
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Web/locations/staticSitesOperationStatuses.
 *
 * Gets the status of a static site async operation.
 *
 * One definition manages one resource; identity and desired state are global
 * arguments. The API version is chosen at run time from the target cloud.
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";
import {
  type ModelContext,
  type OpDescriptor,
  readState,
  type ResourceDescriptor,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Web/locations/{location}/staticSitesOperationStatuses/{operationId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
      "2026-03-15",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Web",
    "resourceType": "locations/staticSitesOperationStatuses",
    "instancePath":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Web/locations/{location}/staticSitesOperationStatuses/{operationId}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "location": "location",
      "operationId": "name",
    },
    "knownApiVersions": [
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
      "2026-03-15",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const StaticSiteBuildProperties: z.ZodType = z.looseObject({
  "appLocation": z.string().describe(
    "The path to the app code within the repository.",
  ).nullish(),
  "apiLocation": z.string().describe(
    "The path to the api code within the repository.",
  ).nullish(),
  "appArtifactLocation": z.string().describe(
    "Deprecated: The path of the app artifacts after building (deprecated in favor of OutputLocation)",
  ).nullish(),
  "outputLocation": z.string().describe(
    "The output path of the app after building.",
  ).nullish(),
  "appBuildCommand": z.string().describe(
    "A custom command to run during deployment of the static content application.",
  ).nullish(),
  "apiBuildCommand": z.string().describe(
    "A custom command to run during deployment of the Azure Functions API application.",
  ).nullish(),
  "skipGithubActionWorkflowGeneration": z.boolean().describe(
    "Skip Github Action workflow generation.",
  ).nullish(),
  "githubActionSecretNameOverride": z.string().describe(
    "Github Action secret name override.",
  ).nullish(),
});

const ArmPlan: z.ZodType = z.looseObject({
  "name": z.string().describe("The name.").nullish(),
  "publisher": z.string().describe("The publisher.").nullish(),
  "product": z.string().describe("The product.").nullish(),
  "promotionCode": z.string().describe("The promotion code.").nullish(),
  "version": z.string().describe("Version of product.").nullish(),
});

const ArmIdWrapper: z.ZodType = z.looseObject({
  "id": z.string().nullish(),
});

const PrivateLinkConnectionState: z.ZodType = z.looseObject({
  "status": z.string().describe("Status of a private link connection")
    .nullish(),
  "description": z.string().describe("Description of a private link connection")
    .nullish(),
  "actionsRequired": z.string().describe(
    "ActionsRequired for a private link connection",
  ).nullish(),
});

const RemotePrivateEndpointConnectionProperties: z.ZodType = z.looseObject({
  "provisioningState": z.string().nullish(),
  "privateEndpoint": ArmIdWrapper.describe(
    "PrivateEndpoint of a remote private endpoint connection",
  ).nullish(),
  "privateLinkServiceConnectionState": PrivateLinkConnectionState.describe(
    "The state of a private link connection",
  ).nullish(),
  "ipAddresses": z.array(z.string()).describe(
    "Private IPAddresses mapped to the remote private endpoint",
  ).nullish(),
});

const RemotePrivateEndpointConnection: z.ZodType = z.looseObject({
  "id": z.string().describe("Resource Id.").nullish(),
  "name": z.string().describe("Resource Name.").nullish(),
  "kind": z.string().describe("Kind of resource.").nullish(),
  "type": z.string().describe("Resource type.").nullish(),
  "properties": RemotePrivateEndpointConnectionProperties.describe(
    "RemotePrivateEndpointConnection resource specific properties",
  ).nullish(),
});

const SkuCapacity: z.ZodType = z.looseObject({
  "minimum": z.number().int().describe(
    "Minimum number of workers for this App Service plan SKU.",
  ).nullish(),
  "maximum": z.number().int().describe(
    "Maximum number of workers for this App Service plan SKU.",
  ).nullish(),
  "elasticMaximum": z.number().int().describe(
    "Maximum number of Elastic workers for this App Service plan SKU.",
  ).nullish(),
  "default": z.number().int().describe(
    "Default number of workers for this App Service plan SKU.",
  ).nullish(),
  "scaleType": z.string().describe(
    "Available scale configurations for an App Service plan.",
  ).nullish(),
});

const Capability: z.ZodType = z.looseObject({
  "name": z.string().describe("Name of the SKU capability.").nullish(),
  "value": z.string().describe("Value of the SKU capability.").nullish(),
  "reason": z.string().describe("Reason of the SKU capability.").nullish(),
});

const SkuDescription: z.ZodType = z.looseObject({
  "name": z.string().describe("Name of the resource SKU.").nullish(),
  "tier": z.string().describe("Service tier of the resource SKU.").nullish(),
  "size": z.string().describe("Size specifier of the resource SKU.").nullish(),
  "family": z.string().describe("Family code of the resource SKU.").nullish(),
  "capacity": z.number().int().describe(
    "Current number of instances assigned to the resource.",
  ).nullish(),
  "skuCapacity": SkuCapacity.describe(
    "Min, max, and default scale values of the SKU.",
  ).nullish(),
  "locations": z.array(z.string()).describe("Locations of the SKU.").nullish(),
  "capabilities": z.array(Capability).describe(
    "Capabilities of the SKU, e.g., is traffic manager enabled?",
  ).nullish(),
});

const ErrorEntity: z.ZodType = z.looseObject({
  "extendedCode": z.string().describe("Type of error.").nullish(),
  "messageTemplate": z.string().describe("Message template.").nullish(),
  "parameters": z.array(z.string()).describe("Parameters for the template.")
    .nullish(),
  "innerErrors": z.array(z.lazy(() => ErrorEntity)).describe("Inner errors.")
    .nullish(),
  "details": z.array(z.lazy(() => ErrorEntity)).describe("Error Details.")
    .nullish(),
  "target": z.string().describe("The error target.").nullish(),
  "code": z.string().describe("Basic error code.").nullish(),
  "message": z.string().describe("Any details of the error.").nullish(),
});

const UserAssignedIdentity: z.ZodType = z.looseObject({
  "principalId": z.string().describe("Principal Id of user assigned identity")
    .nullish(),
  "clientId": z.string().describe("Client Id of user assigned identity")
    .nullish(),
});

const ManagedServiceIdentity: z.ZodType = z.looseObject({
  "type": z.string().describe("Type of managed service identity.").nullish(),
  "tenantId": z.string().describe("Tenant of managed service identity.")
    .nullish(),
  "principalId": z.string().describe(
    "Principal Id of managed service identity.",
  ).nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentity.nullable(),
  ).describe(
    "The list of user assigned identities associated with the resource. The user identity dictionary key references will be ARM resource ids in the form: '/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedIdentity/userAssignedIdentities/{identityName}",
  ).nullish(),
});

const ResponseMessageEnvelopeRemotePrivateEndpointConnection: z.ZodType = z
  .looseObject({
    "id": z.string().describe(
      "Resource Id. Typically ID is populated only for responses to GET requests. Caller is responsible for passing in this\nvalue for GET requests only.\nFor example: /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupId}/providers/Microsoft.Web/sites/{sitename}",
    ).nullish(),
    "name": z.string().describe("Name of resource.").nullish(),
    "type": z.string().describe('Type of resource e.g "Microsoft.Web/sites".')
      .nullish(),
    "location": z.string().describe(
      "Geographical region resource belongs to e.g. SouthCentralUS, SouthEastAsia.",
    ).nullish(),
    "tags": z.record(z.string(), z.string().nullable()).describe(
      "Tags associated with resource.",
    ).nullish(),
    "plan": ArmPlan.describe("Azure resource manager plan.").nullish(),
    "properties": RemotePrivateEndpointConnection.describe(
      "Resource specific properties.",
    ).nullish(),
    "sku": SkuDescription.describe("SKU description of the resource.")
      .nullish(),
    "status": z.string().describe("Azure-AsyncOperation Status info.")
      .nullish(),
    "error": ErrorEntity.describe("Azure-AsyncOperation Error info.").nullish(),
    "identity": ManagedServiceIdentity.describe("MSI resource").nullish(),
    "zones": z.array(z.string()).describe(
      "Logical Availability Zones the service is hosted in",
    ).nullish(),
  });

const StaticSiteTemplateOptions: z.ZodType = z.looseObject({
  "templateRepositoryUrl": z.string().describe(
    "URL of the template repository. The newly generated repository will be based on this one.",
  ).nullish(),
  "owner": z.string().describe("Owner of the newly generated repository.")
    .nullish(),
  "repositoryName": z.string().describe(
    "Name of the newly generated repository.",
  ).nullish(),
  "description": z.string().describe(
    "Description of the newly generated repository.",
  ).nullish(),
  "isPrivate": z.boolean().describe(
    "Whether or not the newly generated repository is a private repository. Defaults to false (i.e. public).",
  ).nullish(),
});

const StaticSiteUserProvidedFunctionAppProperties: z.ZodType = z.looseObject({
  "functionAppResourceId": z.string().describe(
    "The resource id of the function app registered with the static site",
  ).nullish(),
  "functionAppRegion": z.string().describe(
    "The region of the function app registered with the static site",
  ).nullish(),
  "createdOn": z.string().describe(
    "The date and time on which the function app was registered with the static site.",
  ).nullish(),
});

const StaticSiteUserProvidedFunctionApp: z.ZodType = z.looseObject({
  "id": z.string().describe("Resource Id.").nullish(),
  "name": z.string().describe("Resource Name.").nullish(),
  "kind": z.string().describe("Kind of resource.").nullish(),
  "type": z.string().describe("Resource type.").nullish(),
  "properties": StaticSiteUserProvidedFunctionAppProperties.describe(
    "StaticSiteUserProvidedFunctionApp resource specific properties",
  ).nullish(),
});

const StaticSiteLinkedBackend: z.ZodType = z.looseObject({
  "backendResourceId": z.string().describe(
    "The resource id of the backend linked to the static site",
  ).nullish(),
  "region": z.string().describe(
    "The region of the backend linked to the static site",
  ).nullish(),
  "createdOn": z.string().describe(
    "The date and time on which the backend was linked to the static site.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the linking process.",
  ).nullish(),
});

const StaticSiteDatabaseConnectionConfigurationFileOverview: z.ZodType = z
  .looseObject({
    "fileName": z.string().describe("The name of the configuration file.")
      .nullish(),
    "contents": z.string().describe("The Base64 encoding of the file contents.")
      .nullish(),
    "type": z.string().describe("The type of configuration file.").nullish(),
  });

const DatabaseConnectionOverview: z.ZodType = z.looseObject({
  "resourceId": z.string().describe("The resource id of the database.")
    .nullish(),
  "connectionIdentity": z.string().describe(
    "If present, the identity is used in conjunction with connection string to connect to the database. Use of the system-assigned managed identity is indicated with the string 'SystemAssigned', while use of a user-assigned managed identity is indicated with the resource id of the managed identity resource.",
  ).nullish(),
  "region": z.string().describe("The region of the database resource.")
    .nullish(),
  "configurationFiles": z.array(
    StaticSiteDatabaseConnectionConfigurationFileOverview,
  ).describe(
    "A list of configuration files associated with this database connection.",
  ).nullish(),
  "name": z.string().describe(
    "If present, the name of this database connection resource.",
  ).nullish(),
});

const StaticSite: z.ZodType = z.looseObject({
  "defaultHostname": z.string().describe(
    "The default autogenerated hostname for the static site.",
  ).nullish(),
  "repositoryUrl": z.string().describe(
    "URL for the repository of the static site.",
  ).nullish(),
  "branch": z.string().describe("The target branch in the repository.")
    .nullish(),
  "customDomains": z.array(z.string()).describe(
    "The custom domains associated with this static site.",
  ).nullish(),
  "repositoryToken": z.string().meta({ sensitive: true }).describe(
    "A user's github repository token. This is used to setup the Github Actions workflow file and API secrets.",
  ).nullish(),
  "buildProperties": StaticSiteBuildProperties.describe(
    "Build properties to configure on the repository.",
  ).nullish(),
  "privateEndpointConnections": z.array(
    ResponseMessageEnvelopeRemotePrivateEndpointConnection,
  ).describe("Private endpoint connections").nullish(),
  "stagingEnvironmentPolicy": z.string().describe(
    "State indicating whether staging environments are allowed or not allowed for a static web app.",
  ).nullish(),
  "allowConfigFileUpdates": z.boolean().describe(
    "<code>false</code> if config file is locked for this static web app; otherwise, <code>true</code>.",
  ).nullish(),
  "templateProperties": StaticSiteTemplateOptions.describe(
    "Template options for generating a new repository.",
  ).nullish(),
  "contentDistributionEndpoint": z.string().describe(
    "The content distribution endpoint for the static site.",
  ).nullish(),
  "keyVaultReferenceIdentity": z.string().describe(
    "Identity to use for Key Vault Reference authentication.",
  ).nullish(),
  "userProvidedFunctionApps": z.array(StaticSiteUserProvidedFunctionApp)
    .describe("User provided function apps registered with the static site")
    .nullish(),
  "linkedBackends": z.array(StaticSiteLinkedBackend).describe(
    "Backends linked to the static side",
  ).nullish(),
  "provider": z.string().describe(
    "The provider that submitted the last deployment to the primary environment of the static site.",
  ).nullish(),
  "enterpriseGradeCdnStatus": z.string().describe(
    "State indicating the status of the enterprise grade CDN serving traffic to the static web app.",
  ).nullish(),
  "publicNetworkAccess": z.string().describe(
    "State indicating whether public traffic are allowed or not for a static web app. Allowed Values: 'Enabled', 'Disabled' or an empty string.",
  ).nullish(),
  "databaseConnections": z.array(DatabaseConnectionOverview).describe(
    "Database connections for the static site",
  ).nullish(),
});

const ErrorProperties: z.ZodType = z.looseObject({
  "code": z.string().describe("Error code.").nullish(),
  "message": z.string().describe(
    "Error message indicating why the operation failed.",
  ).nullish(),
});

const ErrorResponse: z.ZodType = z.looseObject({
  "error": ErrorProperties.describe("The error properties.").nullish(),
});

const StaticSitesOperationStatusProperties: z.ZodType = z.looseObject({
  "status": z.string().describe(
    "The current status of the asynchronous operation performed. For example, Running, Succeeded, Failed",
  ).nullish(),
  "startTime": z.string().describe(
    "The start time of the asynchronous operation.",
  ).nullish(),
  "endTime": z.string().describe("The end time of the asynchronous operation.")
    .nullish(),
  "staticSiteProperties": StaticSite.describe(
    "The generic properties of a staticSite.",
  ).nullish(),
  "error": ErrorResponse.describe(
    "Error details for the asynchronous operation, if any.",
  ).nullish(),
});

const StaticSitesOperationStatus: z.ZodType = z.looseObject({
  "id": z.string().describe(
    "The fully qualified ID for the staticSitesOperationStatus.  For example, /subscriptions/{subscriptionId}/providers/Microsoft.Web/staticSitesOperationStatuses/{operationId}",
  ).nullish(),
  "type": z.string().describe(
    "The type of the resource.  For example, Microsoft.Web/staticSitesOperationStatuses",
  ).nullish(),
  "name": z.string().describe(
    "The name of the staticSitesOperationStatus. For example, a1f6e015-a5de-468f-ad54-9c75638d7134",
  ).nullish(),
  "properties": StaticSitesOperationStatusProperties.describe(
    "Properties of the async operation status.",
  ).nullish(),
});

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
  "location": z.string().describe("Path parameter location.").optional(),
  "name": z.string().describe(
    "Name of the location-static-sites-operation-status (path parameter operationId).",
  ).optional(),
});

/** Swamp extension model for Microsoft.Web/locations/staticSitesOperationStatuses. Registered at `@swamp/azure/web/location-static-sites-operation-status`. */
export const model = {
  type: "@swamp/azure/web/location-static-sites-operation-status",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description: "Added: subscriptionId, location, name",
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
        "Microsoft.Web/locations/staticSitesOperationStatuses as last read from Azure",
      schema: StaticSitesOperationStatus,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
    result: {
      description: "Response body of an action",
      schema: z.looseObject({}),
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description: "Gets the status of a static site async operation.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the location-static-sites-operation-status is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
  },
};
