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

// Auto-generated extension model for @swamp/azure/logic/integration-service-environment-managed-api
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Logic/integrationServiceEnvironments/managedApis.
 *
 * Gets the integration service environment managed Api.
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
  readState,
  type ResourceDescriptor,
  runAction,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.Logic/integrationServiceEnvironments/{integrationServiceEnvironmentName}/managedApis/{apiName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2019-05-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.Logic/integrationServiceEnvironments/{integrationServiceEnvironmentName}/managedApis/{apiName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2019-05-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.Logic/integrationServiceEnvironments/{integrationServiceEnvironmentName}/managedApis/{apiName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2019-05-01",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.Logic/integrationServiceEnvironments/{integrationServiceEnvironmentName}/managedApis",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2019-05-01",
    ],
  },
  "integrationServiceEnvironmentManagedApiOperationsList": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.Logic/integrationServiceEnvironments/{integrationServiceEnvironmentName}/managedApis/{apiName}/apiOperations",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2019-05-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Logic",
    "resourceType": "integrationServiceEnvironments/managedApis",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.Logic/integrationServiceEnvironments/{integrationServiceEnvironmentName}/managedApis/{apiName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroup": "resourceGroup",
      "integrationServiceEnvironmentName": "integrationServiceEnvironmentName",
      "apiName": "name",
    },
    "knownApiVersions": [
      "2019-05-01",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const ResourceReferenceInput = z.object({
  "id": z.string().describe("The resource id.").nullish(),
});

const ContentLinkInput = z.object({
  "uri": z.string().describe("The content link URI.").nullish(),
});

const IntegrationServiceEnvironmentManagedApiDeploymentParametersInput = z
  .object({
    "contentLinkDefinition": ContentLinkInput.describe(
      "The integration service environment managed api content link for deployment.",
    ).nullish(),
  });

const IntegrationServiceEnvironmentManagedApiPropertiesInput = z.object({
  "integrationServiceEnvironment": ResourceReferenceInput.describe(
    "The integration service environment reference.",
  ).nullish(),
  "deploymentParameters":
    IntegrationServiceEnvironmentManagedApiDeploymentParametersInput.describe(
      "The integration service environment managed api deployment parameters.",
    ).nullish(),
});

const ResourceReferenceCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const ContentLinkCreate: z.ZodType = z.object({
  "uri": z.string().nullish(),
});

const IntegrationServiceEnvironmentManagedApiDeploymentParametersCreate:
  z.ZodType = z.object({
    "contentLinkDefinition": ContentLinkCreate.nullish(),
  });

const IntegrationServiceEnvironmentManagedApiPropertiesCreate: z.ZodType = z
  .object({
    "integrationServiceEnvironment": ResourceReferenceCreate.nullish(),
    "deploymentParameters":
      IntegrationServiceEnvironmentManagedApiDeploymentParametersCreate
        .nullish(),
  });

const WsdlService = z.looseObject({
  "qualifiedName": z.string().describe("The qualified name.").nullish(),
  "EndpointQualifiedNames": z.array(z.string()).describe(
    "The list of endpoints' qualified names.",
  ).nullish(),
});

const ApiDeploymentParameterMetadata = z.looseObject({
  "type": z.string().describe("The type.").nullish(),
  "isRequired": z.boolean().describe("Indicates whether its required.")
    .nullish(),
  "displayName": z.string().describe("The display name.").nullish(),
  "description": z.string().describe("The description.").nullish(),
  "visibility": z.string().describe("The visibility.").nullish(),
});

const ApiDeploymentParameterMetadataSet = z.looseObject({
  "packageContentLink": ApiDeploymentParameterMetadata.describe(
    "The package content link parameter.",
  ).nullish(),
  "redisCacheConnectionString": ApiDeploymentParameterMetadata.describe(
    "The package content link parameter.",
  ).nullish(),
});

const ApiResourceMetadata = z.looseObject({
  "source": z.string().describe("The source.").nullish(),
  "brandColor": z.string().describe("The brand color.").nullish(),
  "hideKey": z.string().describe("The hide key.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("The tags.")
    .nullish(),
  "ApiType": z.string().describe("The api type.").nullish(),
  "wsdlService": WsdlService.describe("The WSDL service.").nullish(),
  "wsdlImportMethod": z.string().describe("The WSDL import method.").nullish(),
  "connectionType": z.string().describe("The connection type.").nullish(),
  "provisioningState": z.string().describe("The provisioning state.").nullish(),
  "deploymentParameters": ApiDeploymentParameterMetadataSet.describe(
    "The connector deployment parameters metadata.",
  ).nullish(),
});

const ApiResourceGeneralInformation = z.looseObject({
  "iconUrl": z.string().describe("The icon url.").nullish(),
  "displayName": z.string().describe("The display name.").nullish(),
  "description": z.string().describe("The description.").nullish(),
  "termsOfUseUrl": z.string().describe("The terms of use url.").nullish(),
  "releaseTag": z.string().describe("The release tag.").nullish(),
  "tier": z.string().describe("The tier.").nullish(),
});

const ApiResourceBackendService = z.looseObject({
  "serviceUrl": z.string().describe("The service URL.").nullish(),
});

const ApiResourcePolicies = z.looseObject({
  "content": z.string().describe(
    "The API level only policies XML as embedded content.",
  ).nullish(),
  "contentLink": z.string().describe("The content link to the policies.")
    .nullish(),
});

const ApiResourceDefinitions = z.looseObject({
  "originalSwaggerUrl": z.string().describe("The original swagger url.")
    .nullish(),
  "modifiedSwaggerUrl": z.string().describe("The modified swagger url.")
    .nullish(),
});

const ResourceReference = z.looseObject({
  "id": z.string().describe("The resource id.").nullish(),
  "name": z.string().describe("Gets the resource name.").nullish(),
  "type": z.string().describe("Gets the resource type.").nullish(),
});

const ContentHash = z.looseObject({
  "algorithm": z.string().describe("The algorithm of the content hash.")
    .nullish(),
  "value": z.string().describe("The value of the content hash.").nullish(),
});

const ContentLink = z.looseObject({
  "uri": z.string().describe("The content link URI.").nullish(),
  "contentVersion": z.string().describe("The content version.").nullish(),
  "contentSize": z.number().int().describe("The content size.").nullish(),
  "contentHash": ContentHash.describe("The content hash.").nullish(),
  "metadata": z.unknown().describe("The metadata.").nullish(),
});

const IntegrationServiceEnvironmentManagedApiDeploymentParameters = z
  .looseObject({
    "contentLinkDefinition": ContentLink.describe(
      "The integration service environment managed api content link for deployment.",
    ).nullish(),
  });

const IntegrationServiceEnvironmentManagedApiProperties = z.looseObject({
  "name": z.string().describe("The name").nullish(),
  "connectionParameters": z.record(z.string(), z.unknown().nullable()).describe(
    "The connection parameters.",
  ).nullish(),
  "metadata": ApiResourceMetadata.describe("The metadata.").nullish(),
  "runtimeUrls": z.array(z.string()).describe("The runtime urls.").nullish(),
  "generalInformation": ApiResourceGeneralInformation.describe(
    "The api general information.",
  ).nullish(),
  "capabilities": z.array(z.string()).describe("The capabilities.").nullish(),
  "backendService": ApiResourceBackendService.describe("The backend service.")
    .nullish(),
  "policies": ApiResourcePolicies.describe("The policies for the API.")
    .nullish(),
  "apiDefinitionUrl": z.string().describe("The API definition.").nullish(),
  "apiDefinitions": ApiResourceDefinitions.describe("The api definitions.")
    .nullish(),
  "integrationServiceEnvironment": ResourceReference.describe(
    "The integration service environment reference.",
  ).nullish(),
  "provisioningState": z.string().describe("The provisioning state.").nullish(),
  "category": z.string().describe("The category.").nullish(),
  "deploymentParameters":
    IntegrationServiceEnvironmentManagedApiDeploymentParameters.describe(
      "The integration service environment managed api deployment parameters.",
    ).nullish(),
});

const IntegrationServiceEnvironmentManagedApi = z.looseObject({
  "id": z.string().describe("The resource id.").nullish(),
  "name": z.string().describe("Gets the resource name.").nullish(),
  "type": z.string().describe("Gets the resource type.").nullish(),
  "location": z.string().describe("The resource location.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "The resource tags.",
  ).nullish(),
  "properties": IntegrationServiceEnvironmentManagedApiProperties.describe(
    "The integration service environment managed api properties.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "location": z.string().nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": IntegrationServiceEnvironmentManagedApiPropertiesCreate
    .nullish(),
});

const REQUIRED: string[] = [];

/** The PUT body: the Create-visible fields of the global arguments. */
const CREATE_BODY: BodySpec = { schema: CreateBodySchema };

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
  "resourceGroup": z.string().describe("Path parameter resourceGroup.")
    .optional(),
  "integrationServiceEnvironmentName": z.string().describe(
    "Path parameter integrationServiceEnvironmentName.",
  ).optional(),
  "name": z.string().describe(
    "Name of the integration-service-environment-managed-api (path parameter apiName).",
  ).optional(),
  "location": z.string().describe("The resource location.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "The resource tags.",
  ).nullish(),
  "properties": IntegrationServiceEnvironmentManagedApiPropertiesInput.describe(
    "The integration service environment managed api properties.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Logic/integrationServiceEnvironments/managedApis. Registered at `@swamp/azure/logic/integration-service-environment-managed-api`. */
export const model = {
  type: "@swamp/azure/logic/integration-service-environment-managed-api",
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
        "Microsoft.Logic/integrationServiceEnvironments/managedApis as last read from Azure",
      schema: IntegrationServiceEnvironmentManagedApi,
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
        "A integration-service-environment-managed-api found by list, named from its ARM ID",
      schema: IntegrationServiceEnvironmentManagedApi,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the integration-service-environment-managed-api, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets the integration service environment managed Api.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the integration-service-environment-managed-api is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Deletes the integration service environment managed Api.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List integration-service-environment-managed-api resources; each is stored as an item named from its ARM ID. Operations: list.",
      arguments: z.object({
        listOperation: z.enum(["list"]).default("list")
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
    "integrationServiceEnvironmentManagedApiOperationsList": {
      description: "Gets the managed Api operations.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["integrationServiceEnvironmentManagedApiOperationsList"],
          "integrationServiceEnvironmentManagedApiOperationsList",
          args,
          false,
        ),
    },
  },
};
