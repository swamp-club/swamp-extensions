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

// Auto-generated extension model for @swamp/azure/resources/deployment
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Resources/deployments.
 *
 * Deployment information.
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
      "/{scope}/providers/Microsoft.Resources/deployments/{deploymentName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-01",
      "2025-04-01",
      "2025-03-01",
      "2024-11-01",
      "2024-07-01",
      "2024-03-01",
      "2023-07-01",
      "2022-09-01",
      "2021-04-01",
      "2021-01-01",
      "2020-10-01",
      "2020-08-01",
      "2020-06-01",
      "2019-10-01",
      "2019-08-01",
      "2019-07-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/{scope}/providers/Microsoft.Resources/deployments/{deploymentName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-01",
      "2025-04-01",
      "2025-03-01",
      "2024-11-01",
      "2024-07-01",
      "2024-03-01",
      "2023-07-01",
      "2022-09-01",
      "2021-04-01",
      "2021-01-01",
      "2020-10-01",
      "2020-08-01",
      "2020-06-01",
      "2019-10-01",
      "2019-08-01",
      "2019-07-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/{scope}/providers/Microsoft.Resources/deployments/{deploymentName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-06-01",
      "2025-04-01",
      "2025-03-01",
      "2024-11-01",
      "2024-07-01",
      "2024-03-01",
      "2023-07-01",
      "2022-09-01",
      "2021-04-01",
      "2021-01-01",
      "2020-10-01",
      "2020-08-01",
      "2020-06-01",
      "2019-10-01",
      "2019-08-01",
      "2019-07-01",
    ],
  },
  "list:listAtScope": {
    "verb": "GET",
    "path": "/{scope}/providers/Microsoft.Resources/deployments",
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
      "2026-06-01",
      "2025-04-01",
    ],
  },
  "cancelAtScope": {
    "verb": "POST",
    "path":
      "/{scope}/providers/Microsoft.Resources/deployments/{deploymentName}/cancel",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-06-01",
      "2025-04-01",
      "2025-03-01",
      "2024-11-01",
      "2024-07-01",
      "2024-03-01",
      "2023-07-01",
      "2022-09-01",
      "2021-04-01",
      "2021-01-01",
      "2020-10-01",
      "2020-08-01",
      "2020-06-01",
      "2019-10-01",
      "2019-08-01",
      "2019-07-01",
    ],
  },
  "validateAtScope": {
    "verb": "POST",
    "path":
      "/{scope}/providers/Microsoft.Resources/deployments/{deploymentName}/validate",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "locationArg",
        "wire": "location",
      },
      {
        "arg": "propertiesArg",
        "wire": "properties",
      },
      {
        "arg": "tagsArg",
        "wire": "tags",
      },
      {
        "arg": "identityArg",
        "wire": "identity",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-01",
      "2025-04-01",
      "2025-03-01",
      "2024-11-01",
      "2024-07-01",
      "2024-03-01",
      "2023-07-01",
      "2022-09-01",
      "2021-04-01",
      "2021-01-01",
      "2020-10-01",
      "2020-08-01",
      "2020-06-01",
      "2019-10-01",
      "2019-08-01",
      "2019-07-01",
    ],
  },
  "exportTemplateAtScope": {
    "verb": "POST",
    "path":
      "/{scope}/providers/Microsoft.Resources/deployments/{deploymentName}/exportTemplate",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-01",
      "2025-04-01",
      "2025-03-01",
      "2024-11-01",
      "2024-07-01",
      "2024-03-01",
      "2023-07-01",
      "2022-09-01",
      "2021-04-01",
      "2021-01-01",
      "2020-10-01",
      "2020-08-01",
      "2020-06-01",
      "2019-10-01",
      "2019-08-01",
      "2019-07-01",
    ],
  },
  "deploymentOperationsGetAtScope": {
    "verb": "GET",
    "path":
      "/{scope}/providers/Microsoft.Resources/deployments/{deploymentName}/operations/{operationId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-01",
      "2025-04-01",
      "2025-03-01",
      "2024-11-01",
      "2024-07-01",
      "2024-03-01",
      "2023-07-01",
      "2022-09-01",
      "2021-04-01",
      "2021-01-01",
      "2020-10-01",
      "2020-08-01",
      "2020-06-01",
      "2019-10-01",
      "2019-08-01",
      "2019-07-01",
    ],
    "pathArgs": {
      "operationId": "operationId",
    },
  },
  "deploymentOperationsListAtScope": {
    "verb": "GET",
    "path":
      "/{scope}/providers/Microsoft.Resources/deployments/{deploymentName}/operations",
    "lro": false,
    "query": [
      {
        "arg": "$top",
        "wire": "$top",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-01",
      "2025-04-01",
      "2025-03-01",
      "2024-11-01",
      "2024-07-01",
      "2024-03-01",
      "2023-07-01",
      "2022-09-01",
      "2021-04-01",
      "2021-01-01",
      "2020-10-01",
      "2020-08-01",
      "2020-06-01",
      "2019-10-01",
      "2019-08-01",
      "2019-07-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Resources",
    "resourceType": "deployments",
    "instancePath":
      "/{scope}/providers/Microsoft.Resources/deployments/{deploymentName}",
    "pathParams": {
      "scope": "scope",
      "deploymentName": "name",
    },
    "knownApiVersions": [
      "2026-06-01",
      "2025-04-01",
      "2025-03-01",
      "2024-11-01",
      "2024-07-01",
      "2024-03-01",
      "2023-07-01",
      "2022-09-01",
      "2021-04-01",
      "2021-01-01",
      "2020-10-01",
      "2020-08-01",
      "2020-06-01",
      "2019-10-01",
      "2019-08-01",
      "2019-07-01",
    ],
    "fieldVersions": [
      [
        "properties.templateLink.id",
        "2020-06-01",
        null,
      ],
      [
        "properties.templateLink.relativePath",
        "2020-06-01",
        null,
      ],
      [
        "properties.templateLink.queryString",
        "2020-10-01",
        null,
      ],
      [
        "properties.externalInputs",
        "2025-04-01",
        null,
      ],
      [
        "properties.externalInputDefinitions",
        "2025-04-01",
        null,
      ],
      [
        "properties.extensionConfigs",
        "2025-03-01",
        null,
      ],
      [
        "properties.expressionEvaluationOptions",
        "2020-06-01",
        null,
      ],
      [
        "properties.expressionEvaluationOptions.scope",
        "2020-06-01",
        null,
      ],
      [
        "properties.validationLevel",
        "2024-11-01",
        null,
      ],
      [
        "tags",
        "2019-10-01",
        null,
      ],
      [
        "identity",
        "2025-04-01",
        null,
      ],
      [
        "identity.type",
        "2025-04-01",
        null,
      ],
      [
        "identity.userAssignedIdentities",
        "2025-04-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const TemplateLinkInput: z.ZodType = z.object({
  "uri": z.string().describe(
    "The URI of the template to deploy. Use either the uri or id property, but not both.",
  ).nullish(),
  "id": z.string().describe(
    "The resource id of a Template Spec. Use either the id or uri property, but not both.",
  ).nullish(),
  "relativePath": z.string().describe(
    "The relativePath property can be used to deploy a linked template at a location relative to the parent. If the parent template was linked with a TemplateSpec, this will reference an artifact in the TemplateSpec.  If the parent was linked with a URI, the child deployment will be a combination of the parent and relativePath URIs",
  ).nullish(),
  "contentVersion": z.string().describe(
    "If included, must match the ContentVersion in the template.",
  ).nullish(),
  "queryString": z.string().describe(
    "The query string (for example, a SAS token) to be used with the templateLink URI.",
  ).nullish(),
});

const KeyVaultReferenceInput: z.ZodType = z.object({
  "id": z.string().describe("Azure Key Vault resource id."),
});

const KeyVaultParameterReferenceInput: z.ZodType = z.object({
  "keyVault": KeyVaultReferenceInput.describe("Azure Key Vault reference."),
  "secretName": z.string().describe("Azure Key Vault secret name."),
  "secretVersion": z.string().describe("Azure Key Vault secret version.")
    .nullish(),
});

const DeploymentParameterInput: z.ZodType = z.object({
  "value": z.unknown().describe("Input value to the parameter .").nullish(),
  "reference": KeyVaultParameterReferenceInput.describe(
    "Azure Key Vault parameter reference.",
  ).nullish(),
  "expression": z.string().describe("Input expression to the parameter.")
    .nullish(),
});

const DeploymentExternalInputInput: z.ZodType = z.object({
  "value": z.unknown().describe("External input value."),
});

const DeploymentExternalInputDefinitionInput: z.ZodType = z.object({
  "kind": z.string().describe("The kind of external input."),
  "config": z.unknown().describe("Configuration for the external input.")
    .nullish(),
});

const ParametersLinkInput: z.ZodType = z.object({
  "uri": z.string().describe("The URI of the parameters file."),
  "contentVersion": z.string().describe(
    "If included, must match the ContentVersion in the template.",
  ).nullish(),
});

const DeploymentExtensionConfigItemInput: z.ZodType = z.object({
  "value": z.unknown().describe("The value of the extension config property.")
    .nullish(),
  "keyVaultReference": KeyVaultParameterReferenceInput.describe(
    "The Azure Key Vault reference used to retrieve the secret value of the extension config property.",
  ).nullish(),
});

const DebugSettingInput: z.ZodType = z.object({
  "detailLevel": z.string().describe(
    "Specifies the type of information to log for debugging. The permitted values are none, requestContent, responseContent, or both requestContent and responseContent separated by a comma. The default is none. When setting this value, carefully consider the type of information you are passing in during deployment. By logging information about the request or response, you could potentially expose sensitive data that is retrieved through the deployment operations.",
  ).nullish(),
});

const OnErrorDeploymentInput: z.ZodType = z.object({
  "type": z.enum(["LastSuccessful", "SpecificDeployment"]).describe(
    "The deployment on error behavior type. Possible values are LastSuccessful and SpecificDeployment.",
  ).nullish(),
  "deploymentName": z.string().describe(
    "The deployment to be used on error case.",
  ).nullish(),
});

const ExpressionEvaluationOptionsInput: z.ZodType = z.object({
  "scope": z.string().describe(
    "The scope to be used for evaluation of parameters, variables and functions in a nested template. Known values: NotSpecified, Outer, Inner.",
  ).nullish(),
});

const DeploymentPropertiesInput: z.ZodType = z.object({
  "template": z.unknown().describe(
    "The template content. You use this element when you want to pass the template syntax directly in the request rather than link to an existing template. It can be a JObject or well-formed JSON string. Use either the templateLink property or the template property, but not both.",
  ).nullish(),
  "templateLink": TemplateLinkInput.describe(
    "The URI of the template. Use either the templateLink property or the template property, but not both.",
  ).nullish(),
  "parameters": z.record(z.string(), DeploymentParameterInput.nullable())
    .describe(
      "Name and value pairs that define the deployment parameters for the template. You use this element when you want to provide the parameter values directly in the request rather than link to an existing parameter file. Use either the parametersLink property or the parameters property, but not both. It can be a JObject or a well formed JSON string.",
    ).nullish(),
  "externalInputs": z.record(
    z.string(),
    DeploymentExternalInputInput.nullable(),
  ).describe(
    "External input values, used by external tooling for parameter evaluation.",
  ).nullish(),
  "externalInputDefinitions": z.record(
    z.string(),
    DeploymentExternalInputDefinitionInput.nullable(),
  ).describe(
    "External input definitions, used by external tooling to define expected external input values.",
  ).nullish(),
  "parametersLink": ParametersLinkInput.describe(
    "The URI of parameters file. You use this element to link to an existing parameters file. Use either the parametersLink property or the parameters property, but not both.",
  ).nullish(),
  "extensionConfigs": z.record(
    z.string(),
    z.record(z.string(), DeploymentExtensionConfigItemInput.nullable())
      .nullable(),
  ).describe(
    "The configurations to use for deployment extensions. The keys of this object are deployment extension aliases as defined in the deployment template.",
  ).nullish(),
  "mode": z.enum(["Incremental", "Complete"]).describe(
    "The mode that is used to deploy resources. This value can be either Incremental or Complete. In Incremental mode, resources are deployed without deleting existing resources that are not included in the template. In Complete mode, resources are deployed and existing resources in the resource group that are not included in the template are deleted. Be careful when using Complete mode as you may unintentionally delete resources.",
  ),
  "debugSetting": DebugSettingInput.describe(
    "The debug setting of the deployment.",
  ).nullish(),
  "onErrorDeployment": OnErrorDeploymentInput.describe(
    "The deployment on error behavior.",
  ).nullish(),
  "expressionEvaluationOptions": ExpressionEvaluationOptionsInput.describe(
    "Specifies whether template expressions are evaluated within the scope of the parent template or nested template. Only applicable to nested templates. If not specified, default value is outer.",
  ).nullish(),
  "validationLevel": z.string().describe(
    "The validation level of the deployment Known values: Template, Provider, ProviderNoRbac.",
  ).nullish(),
});

const UserAssignedIdentityInput: z.ZodType = z.object({});

const DeploymentIdentityInput: z.ZodType = z.object({
  "type": z.string().describe(
    "The identity type. Known values: None, UserAssigned.",
  ),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityInput.nullable(),
  ).describe(
    "The set of user assigned identities associated with the resource.",
  ).nullish(),
});

const TemplateLinkCreate: z.ZodType = z.object({
  "uri": z.string().nullish(),
  "id": z.string().nullish(),
  "relativePath": z.string().nullish(),
  "contentVersion": z.string().nullish(),
  "queryString": z.string().nullish(),
});

const KeyVaultReferenceCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const KeyVaultParameterReferenceCreate: z.ZodType = z.object({
  "keyVault": KeyVaultReferenceCreate.nullish(),
  "secretName": z.string().nullish(),
  "secretVersion": z.string().nullish(),
});

const DeploymentParameterCreate: z.ZodType = z.object({
  "value": z.unknown().nullish(),
  "reference": KeyVaultParameterReferenceCreate.nullish(),
  "expression": z.string().nullish(),
});

const DeploymentExternalInputCreate: z.ZodType = z.object({
  "value": z.unknown().nullish(),
});

const DeploymentExternalInputDefinitionCreate: z.ZodType = z.object({
  "kind": z.string().nullish(),
  "config": z.unknown().nullish(),
});

const ParametersLinkCreate: z.ZodType = z.object({
  "uri": z.string().nullish(),
  "contentVersion": z.string().nullish(),
});

const DeploymentExtensionConfigItemCreate: z.ZodType = z.object({
  "value": z.unknown().nullish(),
  "keyVaultReference": KeyVaultParameterReferenceCreate.nullish(),
});

const DebugSettingCreate: z.ZodType = z.object({
  "detailLevel": z.string().nullish(),
});

const OnErrorDeploymentCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "deploymentName": z.string().nullish(),
});

const ExpressionEvaluationOptionsCreate: z.ZodType = z.object({
  "scope": z.string().nullish(),
});

const DeploymentPropertiesCreate: z.ZodType = z.object({
  "template": z.unknown().nullish(),
  "templateLink": TemplateLinkCreate.nullish(),
  "parameters": z.record(z.string(), DeploymentParameterCreate.nullable())
    .nullish(),
  "externalInputs": z.record(
    z.string(),
    DeploymentExternalInputCreate.nullable(),
  ).nullish(),
  "externalInputDefinitions": z.record(
    z.string(),
    DeploymentExternalInputDefinitionCreate.nullable(),
  ).nullish(),
  "parametersLink": ParametersLinkCreate.nullish(),
  "extensionConfigs": z.record(
    z.string(),
    z.record(z.string(), DeploymentExtensionConfigItemCreate.nullable())
      .nullable(),
  ).nullish(),
  "mode": z.string().nullish(),
  "debugSetting": DebugSettingCreate.nullish(),
  "onErrorDeployment": OnErrorDeploymentCreate.nullish(),
  "expressionEvaluationOptions": ExpressionEvaluationOptionsCreate.nullish(),
  "validationLevel": z.string().nullish(),
});

const UserAssignedIdentityCreate: z.ZodType = z.object({});

const DeploymentIdentityCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityCreate.nullable(),
  ).nullish(),
});

const SystemData: z.ZodType = z.looseObject({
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

const ProviderExtendedLocation: z.ZodType = z.looseObject({
  "location": z.string().describe("The azure location.").nullish(),
  "type": z.string().describe("The extended location type.").nullish(),
  "extendedLocations": z.array(z.string()).describe(
    "The extended locations for the azure location.",
  ).nullish(),
});

const AliasPattern: z.ZodType = z.looseObject({
  "phrase": z.string().describe("The alias pattern phrase.").nullish(),
  "variable": z.string().describe("The alias pattern variable.").nullish(),
  "type": z.string().describe("The type of alias pattern").nullish(),
});

const AliasPathMetadata: z.ZodType = z.looseObject({
  "type": z.string().describe(
    "The type of the token that the alias path is referring to.",
  ).nullish(),
  "attributes": z.string().describe(
    "The attributes of the token that the alias path is referring to.",
  ).nullish(),
});

const AliasPath: z.ZodType = z.looseObject({
  "path": z.string().describe("The path of an alias.").nullish(),
  "apiVersions": z.array(z.string()).describe("The API versions.").nullish(),
  "pattern": AliasPattern.describe("The pattern for an alias path.").nullish(),
  "metadata": AliasPathMetadata.describe(
    "The metadata of the alias path. If missing, fall back to the default metadata of the alias.",
  ).nullish(),
});

const Alias: z.ZodType = z.looseObject({
  "name": z.string().describe("The alias name.").nullish(),
  "paths": z.array(AliasPath).describe("The paths for an alias.").nullish(),
  "type": z.string().describe("The type of the alias.").nullish(),
  "defaultPath": z.string().describe("The default path for an alias.")
    .nullish(),
  "defaultPattern": AliasPattern.describe("The default pattern for an alias.")
    .nullish(),
  "defaultMetadata": AliasPathMetadata.describe(
    "The default alias path metadata. Applies to the default path and to any alias path that doesn't have metadata",
  ).nullish(),
});

const ZoneMapping: z.ZodType = z.looseObject({
  "location": z.string().describe("The location of the zone mapping.")
    .nullish(),
  "zones": z.array(z.string()).nullish(),
});

const ApiProfile: z.ZodType = z.looseObject({
  "profileVersion": z.string().describe("The profile version.").nullish(),
  "apiVersion": z.string().describe("The API version.").nullish(),
});

const ProviderResourceType: z.ZodType = z.looseObject({
  "resourceType": z.string().describe("The resource type.").nullish(),
  "locations": z.array(z.string()).describe(
    "The collection of locations where this resource type can be created.",
  ).nullish(),
  "locationMappings": z.array(ProviderExtendedLocation).describe(
    "The location mappings that are supported by this resource type.",
  ).nullish(),
  "aliases": z.array(Alias).describe(
    "The aliases that are supported by this resource type.",
  ).nullish(),
  "apiVersions": z.array(z.string()).describe("The API version.").nullish(),
  "defaultApiVersion": z.string().describe("The default API version.")
    .nullish(),
  "zoneMappings": z.array(ZoneMapping).nullish(),
  "apiProfiles": z.array(ApiProfile).describe(
    "The API profiles for the resource provider.",
  ).nullish(),
  "capabilities": z.string().describe(
    "The additional capabilities offered by this resource type.",
  ).nullish(),
  "properties": z.record(z.string(), z.string().nullable()).describe(
    "The properties.",
  ).nullish(),
});

const Provider: z.ZodType = z.looseObject({
  "id": z.string().describe("The provider ID.").nullish(),
  "namespace": z.string().describe("The namespace of the resource provider.")
    .nullish(),
  "registrationState": z.string().describe(
    "The registration state of the resource provider.",
  ).nullish(),
  "registrationPolicy": z.string().describe(
    "The registration policy of the resource provider.",
  ).nullish(),
  "resourceTypes": z.array(ProviderResourceType).describe(
    "The collection of provider resource types.",
  ).nullish(),
  "providerAuthorizationConsentState": z.string().describe(
    "The provider authorization consent state.",
  ).nullish(),
});

const BasicDependency: z.ZodType = z.looseObject({
  "id": z.string().describe("The ID of the dependency.").nullish(),
  "resourceType": z.string().describe("The dependency resource type.")
    .nullish(),
  "resourceName": z.string().describe("The dependency resource name.")
    .nullish(),
});

const Dependency: z.ZodType = z.looseObject({
  "dependsOn": z.array(BasicDependency).describe("The list of dependencies.")
    .nullish(),
  "id": z.string().describe("The ID of the dependency.").nullish(),
  "resourceType": z.string().describe("The dependency resource type.")
    .nullish(),
  "resourceName": z.string().describe("The dependency resource name.")
    .nullish(),
});

const TemplateLink: z.ZodType = z.looseObject({
  "uri": z.string().describe(
    "The URI of the template to deploy. Use either the uri or id property, but not both.",
  ).nullish(),
  "id": z.string().describe(
    "The resource id of a Template Spec. Use either the id or uri property, but not both.",
  ).nullish(),
  "relativePath": z.string().describe(
    "The relativePath property can be used to deploy a linked template at a location relative to the parent. If the parent template was linked with a TemplateSpec, this will reference an artifact in the TemplateSpec.  If the parent was linked with a URI, the child deployment will be a combination of the parent and relativePath URIs",
  ).nullish(),
  "contentVersion": z.string().describe(
    "If included, must match the ContentVersion in the template.",
  ).nullish(),
  "queryString": z.string().describe(
    "The query string (for example, a SAS token) to be used with the templateLink URI.",
  ).nullish(),
});

const ParametersLink: z.ZodType = z.looseObject({
  "uri": z.string().describe("The URI of the parameters file.").nullish(),
  "contentVersion": z.string().describe(
    "If included, must match the ContentVersion in the template.",
  ).nullish(),
});

const KeyVaultReference: z.ZodType = z.looseObject({
  "id": z.string().describe("Azure Key Vault resource id.").nullish(),
});

const KeyVaultParameterReference: z.ZodType = z.looseObject({
  "keyVault": KeyVaultReference.describe("Azure Key Vault reference.")
    .nullish(),
  "secretName": z.string().describe("Azure Key Vault secret name.").nullish(),
  "secretVersion": z.string().describe("Azure Key Vault secret version.")
    .nullish(),
});

const DeploymentExtensionConfigItem: z.ZodType = z.looseObject({
  "type": z.string().describe(
    "The value type of the extension config property.",
  ).nullish(),
  "value": z.unknown().describe("The value of the extension config property.")
    .nullish(),
  "keyVaultReference": KeyVaultParameterReference.describe(
    "The Azure Key Vault reference used to retrieve the secret value of the extension config property.",
  ).nullish(),
});

const DeploymentExtensionDefinition: z.ZodType = z.looseObject({
  "alias": z.string().describe(
    "The alias of the extension as defined in the deployment template.",
  ).nullish(),
  "name": z.string().describe("The extension name.").nullish(),
  "version": z.string().describe("The extension version.").nullish(),
  "configId": z.string().describe(
    "The extension configuration ID. It uniquely identifies a deployment target within an extension.",
  ).nullish(),
  "configHash": z.string().describe(
    "The extension configuration hash. Can be used to distinguish different configurations that have the same config ID.",
  ).nullish(),
  "config": z.record(z.string(), DeploymentExtensionConfigItem.nullable())
    .describe("The extension configuration.").nullish(),
});

const DebugSetting: z.ZodType = z.looseObject({
  "detailLevel": z.string().describe(
    "Specifies the type of information to log for debugging. The permitted values are none, requestContent, responseContent, or both requestContent and responseContent separated by a comma. The default is none. When setting this value, carefully consider the type of information you are passing in during deployment. By logging information about the request or response, you could potentially expose sensitive data that is retrieved through the deployment operations.",
  ).nullish(),
});

const OnErrorDeploymentExtended: z.ZodType = z.looseObject({
  "provisioningState": z.string().describe(
    "The state of the provisioning for the on error deployment.",
  ).nullish(),
  "type": z.string().describe(
    "The deployment on error behavior type. Possible values are LastSuccessful and SpecificDeployment.",
  ).nullish(),
  "deploymentName": z.string().describe(
    "The deployment to be used on error case.",
  ).nullish(),
});

const ResourceReference: z.ZodType = z.looseObject({
  "id": z.string().describe("The fully qualified Azure resource ID.").nullish(),
  "extension": DeploymentExtensionDefinition.describe(
    "The extension the resource was deployed with.",
  ).nullish(),
  "resourceType": z.string().describe("The resource type.").nullish(),
  "identifiers": z.unknown().describe("The extensible resource identifiers.")
    .nullish(),
  "apiVersion": z.string().describe(
    "The API version the resource was deployed with.",
  ).nullish(),
  "symbolicNamePath": z.array(z.string()).describe(
    "The symbolic name path to the resource in the deployment template, including nested deployment(s) and extension if applicable.",
  ).nullish(),
});

const ErrorAdditionalInfo: z.ZodType = z.looseObject({
  "type": z.string().describe("The additional info type.").nullish(),
  "info": z.unknown().describe("The additional info.").nullish(),
});

const ErrorResponse: z.ZodType = z.looseObject({
  "code": z.string().describe("The error code.").nullish(),
  "message": z.string().describe("The error message.").nullish(),
  "target": z.string().describe("The error target.").nullish(),
  "details": z.array(z.lazy(() => ErrorResponse)).describe("The error details.")
    .nullish(),
  "additionalInfo": z.array(ErrorAdditionalInfo).describe(
    "The error additional info.",
  ).nullish(),
});

const DeploymentDiagnosticsDefinition: z.ZodType = z.looseObject({
  "level": z.string().describe("Denotes the additional response level.")
    .nullish(),
  "code": z.string().describe("The error code.").nullish(),
  "message": z.string().describe("The error message.").nullish(),
  "target": z.string().describe("The error target.").nullish(),
  "additionalInfo": z.array(ErrorAdditionalInfo).describe(
    "The error additional info.",
  ).nullish(),
});

const DeploymentPropertiesExtended: z.ZodType = z.looseObject({
  "provisioningState": z.string().describe("Denotes the state of provisioning.")
    .nullish(),
  "correlationId": z.string().describe("The correlation ID of the deployment.")
    .nullish(),
  "timestamp": z.string().describe("The timestamp of the template deployment.")
    .nullish(),
  "duration": z.string().describe("The duration of the template deployment.")
    .nullish(),
  "outputs": z.unknown().describe(
    "Key/value pairs that represent deployment output.",
  ).nullish(),
  "providers": z.array(Provider).describe(
    "The list of resource providers needed for the deployment.",
  ).nullish(),
  "dependencies": z.array(Dependency).describe(
    "The list of deployment dependencies.",
  ).nullish(),
  "templateLink": TemplateLink.describe("The URI referencing the template.")
    .nullish(),
  "parameters": z.unknown().describe("Deployment parameters.").nullish(),
  "parametersLink": ParametersLink.describe(
    "The URI referencing the parameters.",
  ).nullish(),
  "extensions": z.array(DeploymentExtensionDefinition).describe(
    "The extensions used in this deployment.",
  ).nullish(),
  "mode": z.string().describe(
    "The deployment mode. Possible values are Incremental and Complete.",
  ).nullish(),
  "debugSetting": DebugSetting.describe("The debug setting of the deployment.")
    .nullish(),
  "onErrorDeployment": OnErrorDeploymentExtended.describe(
    "The deployment on error behavior.",
  ).nullish(),
  "templateHash": z.string().describe("The hash produced for the template.")
    .nullish(),
  "outputResources": z.array(ResourceReference).describe(
    "Array of provisioned resources.",
  ).nullish(),
  "validatedResources": z.array(ResourceReference).describe(
    "Array of validated resources.",
  ).nullish(),
  "error": ErrorResponse.describe("The deployment error.").nullish(),
  "diagnostics": z.array(DeploymentDiagnosticsDefinition).describe(
    "Contains diagnostic information collected during validation process.",
  ).nullish(),
  "validationLevel": z.string().describe(
    "The validation level of the deployment",
  ).nullish(),
});

const DeploymentExtended: z.ZodType = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the deployment.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": DeploymentPropertiesExtended.describe("Deployment properties.")
    .nullish(),
  "location": z.string().describe("the location of the deployment.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "Deployment tags",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "location": z.string().nullish(),
  "properties": DeploymentPropertiesCreate.nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "identity": DeploymentIdentityCreate.nullish(),
});

const REQUIRED: string[] = ["properties"];

/** The PUT body: the Create-visible fields of the global arguments. */
const CREATE_BODY: BodySpec = { schema: CreateBodySchema };

const GlobalArgsSchema = z.object({
  accessToken: z.string().meta({ sensitive: true }).describe(
    "ARM bearer token; overrides AZURE_ACCESS_TOKEN. Wire with a vault.get(...) expression.",
  ).optional(),
  endpoint: z.string().describe(
    "ARM endpoint; selects the cloud and so the API version. Defaults to AZURE_ARM_ENDPOINT, AZURE_RESOURCE_MANAGER_ENDPOINT, then https://management.azure.com.",
  ).optional(),
  "scope": z.string().describe(
    "Resource ID this deployment applies to (path parameter scope).",
  ).optional(),
  "name": z.string().describe(
    "Name of the deployment (path parameter deploymentName).",
  ).optional(),
  "location": z.string().describe("The location to store the deployment data.")
    .nullish(),
  "properties": DeploymentPropertiesInput.describe("The deployment properties.")
    .nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "Deployment tags",
  ).nullish(),
  "identity": DeploymentIdentityInput.describe(
    "The Managed Identity configuration for a deployment.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Resources/deployments. Registered at `@swamp/azure/resources/deployment`. */
export const model = {
  type: "@swamp/azure/resources/deployment",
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
      description: "Microsoft.Resources/deployments as last read from Azure",
      schema: DeploymentExtended,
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
      description: "A deployment found by list, named from its ARM ID",
      schema: DeploymentExtended,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the deployment, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets a deployment.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the deployment is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description:
        "A template deployment that is currently running cannot be deleted. Deleting a template deployment removes the associated deployment operations. This is an asynchronous operation that returns a status of 202 until the template deployment is successfully deleted. The Location response header contains the URI that is used to obtain the status of the process. While the process is running, a call to the URI in the Location header returns a status of 202. When the process finishes, the URI in the Location header returns a status of 204 on success. If the asynchronous request failed, the URI in the Location header returns an error-level status code.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List deployment resources; each is stored as an item named from its ARM ID. Operations: listAtScope.",
      arguments: z.object({
        listOperation: z.enum(["listAtScope"]).default("listAtScope")
          .describe("Which list operation to call"),
        "$filter": z.string().describe(
          "The filter to apply on the operation. For example, you can use $filter=provisioningState eq '{state}'.",
        ).optional(),
        "$top": z.number().int().describe(
          "The number of results to get. If null is passed, returns all deployments.",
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
    "cancelAtScope": {
      description:
        "You can cancel a deployment only if the provisioningState is Accepted or Running. After the deployment is canceled, the provisioningState is set to Canceled. Canceling a template deployment stops the currently running template deployment and leaves the resources partially deployed.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["cancelAtScope"],
          "cancelAtScope",
          args,
          true,
        ),
    },
    "validateAtScope": {
      description:
        "Validates whether the specified template is syntactically correct and will be accepted by Azure Resource Manager..",
      arguments: z.object({
        "locationArg": z.string().describe(
          "The location to store the deployment data.",
        ).nullish(),
        "propertiesArg": DeploymentPropertiesInput.describe(
          "The deployment properties.",
        ).nullish(),
        "tagsArg": z.record(z.string(), z.string().nullable()).describe(
          "Deployment tags",
        ).nullish(),
        "identityArg": DeploymentIdentityInput.describe(
          "The Managed Identity configuration for a deployment.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["validateAtScope"],
          "validateAtScope",
          args,
          true,
        ),
    },
    "exportTemplateAtScope": {
      description: "Exports the template used for specified deployment.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["exportTemplateAtScope"],
          "exportTemplateAtScope",
          args,
          true,
        ),
    },
    "deploymentOperationsGetAtScope": {
      description: "Gets a deployments operation.",
      arguments: z.object({
        "operationId": z.string().describe("Path parameter operationId."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["deploymentOperationsGetAtScope"],
          "deploymentOperationsGetAtScope",
          args,
          false,
        ),
    },
    "deploymentOperationsListAtScope": {
      description: "Gets all deployments operations for a deployment.",
      arguments: z.object({
        "$top": z.number().int().describe("The number of results to return.")
          .optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["deploymentOperationsListAtScope"],
          "deploymentOperationsListAtScope",
          args,
          false,
        ),
    },
  },
};
