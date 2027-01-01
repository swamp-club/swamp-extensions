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

// Auto-generated extension model for @swamp/azure/resources/deployment-stacks-what-if-result
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Resources/deploymentStacksWhatIfResults.
 *
 * Deployment stack object.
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
      "/{scope}/providers/Microsoft.Resources/deploymentStacksWhatIfResults/{deploymentStacksWhatIfResultName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-07-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/{scope}/providers/Microsoft.Resources/deploymentStacksWhatIfResults/{deploymentStacksWhatIfResultName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-07-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/{scope}/providers/Microsoft.Resources/deploymentStacksWhatIfResults/{deploymentStacksWhatIfResultName}",
    "lro": false,
    "query": [
      {
        "arg": "unmanageAction.Resources",
        "wire": "unmanageAction.Resources",
      },
      {
        "arg": "unmanageAction.ResourceGroups",
        "wire": "unmanageAction.ResourceGroups",
      },
      {
        "arg": "unmanageAction.ManagementGroups",
        "wire": "unmanageAction.ManagementGroups",
      },
      {
        "arg": "unmanageAction.ResourcesWithoutDeleteSupport",
        "wire": "unmanageAction.ResourcesWithoutDeleteSupport",
      },
      {
        "arg": "bypassStackOutOfSyncError",
        "wire": "bypassStackOutOfSyncError",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2025-07-01",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/{scope}/providers/Microsoft.Resources/deploymentStacksWhatIfResults",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-07-01",
    ],
  },
  "whatIf": {
    "verb": "POST",
    "path":
      "/{scope}/providers/Microsoft.Resources/deploymentStacksWhatIfResults/{deploymentStacksWhatIfResultName}/whatIf",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-07-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Resources",
    "resourceType": "deploymentStacksWhatIfResults",
    "instancePath":
      "/{scope}/providers/Microsoft.Resources/deploymentStacksWhatIfResults/{deploymentStacksWhatIfResultName}",
    "pathParams": {
      "scope": "scope",
      "deploymentStacksWhatIfResultName": "name",
    },
    "knownApiVersions": [
      "2025-07-01",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const DeploymentStacksTemplateLinkInput: z.ZodType = z.object({
  "uri": z.string().describe(
    "The URI of the template to deploy. Use either the uri or id property, but not both.",
  ).nullish(),
  "id": z.string().describe(
    "The resourceId of a Template Spec. Use either the id or uri property, but not both.",
  ).nullish(),
  "relativePath": z.string().describe(
    "The relativePath property can be used to deploy a linked template at a location relative to the parent. If the parent template was linked with a TemplateSpec, this will reference an artifact in the TemplateSpec.  If the parent was linked with a URI, the child deployment will be a combination of the parent and relativePath URIs.",
  ).nullish(),
  "queryString": z.string().describe(
    "The query string (for example, a SAS token) to be used with the templateLink URI.",
  ).nullish(),
  "contentVersion": z.string().describe(
    "If included, must match the ContentVersion in the template.",
  ).nullish(),
});

const KeyVaultReferenceInput: z.ZodType = z.object({
  "id": z.string().describe("Azure Key Vault resourceId."),
});

const KeyVaultParameterReferenceInput: z.ZodType = z.object({
  "keyVault": KeyVaultReferenceInput.describe("Azure Key Vault reference."),
  "secretName": z.string().describe("Azure Key Vault secret name."),
  "secretVersion": z.string().describe("Azure Key Vault secret version.")
    .nullish(),
});

const DeploymentParameterInput: z.ZodType = z.object({
  "value": z.unknown().describe("Input value to the parameter.").nullish(),
  "type": z.string().describe("Type of the value.").nullish(),
  "reference": KeyVaultParameterReferenceInput.describe(
    "Azure Key Vault parameter reference.",
  ).nullish(),
  "expression": z.string().describe("Input expression to the parameter.")
    .nullish(),
});

const DeploymentStacksParametersLinkInput: z.ZodType = z.object({
  "uri": z.string().describe("The URI of the parameters file."),
  "contentVersion": z.string().describe(
    "If included, must match the ContentVersion in the template.",
  ).nullish(),
});

const DeploymentExtensionConfigItemInput: z.ZodType = z.object({
  "value": z.unknown().describe(
    "The value of the config item. The type is determined by the extension config schema.",
  ).nullish(),
  "keyVaultReference": KeyVaultParameterReferenceInput.describe(
    "The key vault reference of the config item.",
  ).nullish(),
});

const DeploymentExternalInputInput: z.ZodType = z.object({
  "value": z.unknown().describe("External input value."),
});

const DeploymentExternalInputDefinitionInput: z.ZodType = z.object({
  "kind": z.string().describe("The kind of external input."),
  "config": z.unknown().describe("Configuration for the external input.")
    .nullish(),
});

const ActionOnUnmanageInput: z.ZodType = z.object({
  "resources": z.string().describe(
    "Specifies an action for a newly unmanaged resource. Known values: delete, detach.",
  ),
  "resourceGroups": z.string().describe(
    "Specifies an action for a newly unmanaged resource group. Known values: delete, detach.",
  ).nullish(),
  "managementGroups": z.string().describe(
    "Specifies an action for a newly unmanaged resource management group. Known values: delete, detach.",
  ).nullish(),
  "resourcesWithoutDeleteSupport": z.string().describe(
    "Some resources do not support deletion.  This flag will denote how the stack should handle those resources. Known values: detach, fail.",
  ).nullish(),
});

const DeploymentStacksDebugSettingInput: z.ZodType = z.object({
  "detailLevel": z.string().describe(
    "Specifies the type of information to log for debugging. The permitted values are none, requestContent, responseContent, or both requestContent and responseContent separated by a comma. The default is none. When setting this value, carefully consider the type of information that is being passed in during deployment. By logging information about the request or response, sensitive data that is retrieved through the deployment operations could potentially be exposed.",
  ).nullish(),
});

const DenySettingsInput: z.ZodType = z.object({
  "mode": z.string().describe(
    "denySettings Mode that defines denied actions. Known values: denyDelete, denyWriteAndDelete, none.",
  ),
  "excludedPrincipals": z.array(z.string()).describe(
    "List of AAD principal IDs excluded from the lock. Up to 5 principals are permitted.",
  ).nullish(),
  "excludedActions": z.array(z.string()).describe(
    "List of role-based management operations that are excluded from the denySettings. Up to 200 actions are permitted. If the denySetting mode is set to 'denyWriteAndDelete', then the following actions are automatically appended to 'excludedActions': '*\\/read' and 'Microsoft.Authorization/locks/delete'. If the denySetting mode is set to 'denyDelete', then the following actions are automatically appended to 'excludedActions': 'Microsoft.Authorization/locks/delete'. Duplicate actions will be removed.",
  ).nullish(),
  "applyToChildScopes": z.boolean().describe(
    "DenySettings will be applied to child resource scopes of every managed resource with a deny assignment.",
  ).nullish(),
});

const DeploymentStacksWhatIfResultPropertiesInput: z.ZodType = z.object({
  "template": z.record(z.string(), z.unknown().nullable()).describe(
    "The template content. You use this element when you want to pass the template syntax directly in the request rather than link to an existing template. It can be a JObject or well-formed JSON string. Use either the templateLink property or the template property, but not both.",
  ).nullish(),
  "templateLink": DeploymentStacksTemplateLinkInput.describe(
    "The URI of the template. Use either the templateLink property or the template property, but not both.",
  ).nullish(),
  "parameters": z.record(z.string(), DeploymentParameterInput.nullable())
    .describe(
      "Name and value pairs that define the deployment parameters for the template. Use this element when providing the parameter values directly in the request, rather than linking to an existing parameter file. Use either the parametersLink property or the parameters property, but not both.",
    ).nullish(),
  "parametersLink": DeploymentStacksParametersLinkInput.describe(
    "The URI of parameters file. Use this element to link to an existing parameters file. Use either the parametersLink property or the parameters property, but not both.",
  ).nullish(),
  "extensionConfigs": z.record(
    z.string(),
    z.record(z.string(), DeploymentExtensionConfigItemInput.nullable())
      .nullable(),
  ).describe(
    "The deployment extension configs. Keys of this object are extension aliases as defined in the deployment template.",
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
  "actionOnUnmanage": ActionOnUnmanageInput.describe(
    "Defines the behavior of resources that are no longer managed after the Deployment stack is updated or deleted.",
  ),
  "debugSetting": DeploymentStacksDebugSettingInput.describe(
    "The debug setting of the deployment.",
  ).nullish(),
  "deploymentScope": z.string().describe(
    "The scope at which the initial deployment should be created. If a scope is not specified, it will default to the scope of the deployment stack. Valid scopes are: management group (format: '/providers/Microsoft.Management/managementGroups/{managementGroupId}'), subscription (format: '/subscriptions/{subscriptionId}'), resource group (format: '/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}').",
  ).nullish(),
  "description": z.string().describe(
    "Deployment stack description. Max length of 4096 characters.",
  ).nullish(),
  "denySettings": DenySettingsInput.describe(
    "Defines how resources deployed by the stack are locked.",
  ),
  "validationLevel": z.string().describe(
    "The validation level of the deployment stack Known values: Template, Provider, ProviderNoRbac.",
  ).nullish(),
  "deploymentStackResourceId": z.string().describe(
    "The deployment stack id to use as the basis for comparison.",
  ),
  "retentionInterval": z.string().describe(
    "The interval to persist the deployment stack what-if result in ISO 8601 format.",
  ),
});

const DeploymentStacksTemplateLinkCreate: z.ZodType = z.object({
  "uri": z.string().nullish(),
  "id": z.string().nullish(),
  "relativePath": z.string().nullish(),
  "queryString": z.string().nullish(),
  "contentVersion": z.string().nullish(),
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
  "type": z.string().nullish(),
  "reference": KeyVaultParameterReferenceCreate.nullish(),
  "expression": z.string().nullish(),
});

const DeploymentStacksParametersLinkCreate: z.ZodType = z.object({
  "uri": z.string().nullish(),
  "contentVersion": z.string().nullish(),
});

const DeploymentExtensionConfigItemCreate: z.ZodType = z.object({
  "value": z.unknown().nullish(),
  "keyVaultReference": KeyVaultParameterReferenceCreate.nullish(),
});

const DeploymentExternalInputCreate: z.ZodType = z.object({
  "value": z.unknown().nullish(),
});

const DeploymentExternalInputDefinitionCreate: z.ZodType = z.object({
  "kind": z.string().nullish(),
  "config": z.unknown().nullish(),
});

const ActionOnUnmanageCreate: z.ZodType = z.object({
  "resources": z.string().nullish(),
  "resourceGroups": z.string().nullish(),
  "managementGroups": z.string().nullish(),
  "resourcesWithoutDeleteSupport": z.string().nullish(),
});

const DeploymentStacksDebugSettingCreate: z.ZodType = z.object({
  "detailLevel": z.string().nullish(),
});

const DenySettingsCreate: z.ZodType = z.object({
  "mode": z.string().nullish(),
  "excludedPrincipals": z.array(z.string()).nullish(),
  "excludedActions": z.array(z.string()).nullish(),
  "applyToChildScopes": z.boolean().nullish(),
});

const DeploymentStacksWhatIfResultPropertiesCreate: z.ZodType = z.object({
  "template": z.record(z.string(), z.unknown().nullable()).nullish(),
  "templateLink": DeploymentStacksTemplateLinkCreate.nullish(),
  "parameters": z.record(z.string(), DeploymentParameterCreate.nullable())
    .nullish(),
  "parametersLink": DeploymentStacksParametersLinkCreate.nullish(),
  "extensionConfigs": z.record(
    z.string(),
    z.record(z.string(), DeploymentExtensionConfigItemCreate.nullable())
      .nullable(),
  ).nullish(),
  "externalInputs": z.record(
    z.string(),
    DeploymentExternalInputCreate.nullable(),
  ).nullish(),
  "externalInputDefinitions": z.record(
    z.string(),
    DeploymentExternalInputDefinitionCreate.nullable(),
  ).nullish(),
  "actionOnUnmanage": ActionOnUnmanageCreate.nullish(),
  "debugSetting": DeploymentStacksDebugSettingCreate.nullish(),
  "deploymentScope": z.string().nullish(),
  "description": z.string().nullish(),
  "denySettings": DenySettingsCreate.nullish(),
  "validationLevel": z.string().nullish(),
  "deploymentStackResourceId": z.string().nullish(),
  "retentionInterval": z.string().nullish(),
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

const ErrorAdditionalInfo: z.ZodType = z.looseObject({
  "type": z.string().describe("The additional info type.").nullish(),
  "info": z.unknown().describe("The additional info.").nullish(),
});

const ErrorDetail: z.ZodType = z.looseObject({
  "code": z.string().describe("The error code.").nullish(),
  "message": z.string().describe("The error message.").nullish(),
  "target": z.string().describe("The error target.").nullish(),
  "details": z.array(z.lazy(() => ErrorDetail)).describe("The error details.")
    .nullish(),
  "additionalInfo": z.array(ErrorAdditionalInfo).describe(
    "The error additional info.",
  ).nullish(),
});

const DeploymentStacksTemplateLink: z.ZodType = z.looseObject({
  "uri": z.string().describe(
    "The URI of the template to deploy. Use either the uri or id property, but not both.",
  ).nullish(),
  "id": z.string().describe(
    "The resourceId of a Template Spec. Use either the id or uri property, but not both.",
  ).nullish(),
  "relativePath": z.string().describe(
    "The relativePath property can be used to deploy a linked template at a location relative to the parent. If the parent template was linked with a TemplateSpec, this will reference an artifact in the TemplateSpec.  If the parent was linked with a URI, the child deployment will be a combination of the parent and relativePath URIs.",
  ).nullish(),
  "queryString": z.string().describe(
    "The query string (for example, a SAS token) to be used with the templateLink URI.",
  ).nullish(),
  "contentVersion": z.string().describe(
    "If included, must match the ContentVersion in the template.",
  ).nullish(),
});

const KeyVaultReference: z.ZodType = z.looseObject({
  "id": z.string().describe("Azure Key Vault resourceId.").nullish(),
});

const KeyVaultParameterReference: z.ZodType = z.looseObject({
  "keyVault": KeyVaultReference.describe("Azure Key Vault reference.")
    .nullish(),
  "secretName": z.string().describe("Azure Key Vault secret name.").nullish(),
  "secretVersion": z.string().describe("Azure Key Vault secret version.")
    .nullish(),
});

const DeploymentParameter: z.ZodType = z.looseObject({
  "value": z.unknown().describe("Input value to the parameter.").nullish(),
  "type": z.string().describe("Type of the value.").nullish(),
  "reference": KeyVaultParameterReference.describe(
    "Azure Key Vault parameter reference.",
  ).nullish(),
  "expression": z.string().describe("Input expression to the parameter.")
    .nullish(),
});

const DeploymentStacksParametersLink: z.ZodType = z.looseObject({
  "uri": z.string().describe("The URI of the parameters file.").nullish(),
  "contentVersion": z.string().describe(
    "If included, must match the ContentVersion in the template.",
  ).nullish(),
});

const DeploymentExtensionConfigItem: z.ZodType = z.looseObject({
  "type": z.string().describe("The type of the value.").nullish(),
  "value": z.unknown().describe(
    "The value of the config item. The type is determined by the extension config schema.",
  ).nullish(),
  "keyVaultReference": KeyVaultParameterReference.describe(
    "The key vault reference of the config item.",
  ).nullish(),
});

const DeploymentExternalInput: z.ZodType = z.looseObject({
  "value": z.unknown().describe("External input value.").nullish(),
});

const DeploymentExternalInputDefinition: z.ZodType = z.looseObject({
  "kind": z.string().describe("The kind of external input.").nullish(),
  "config": z.unknown().describe("Configuration for the external input.")
    .nullish(),
});

const ActionOnUnmanage: z.ZodType = z.looseObject({
  "resources": z.string().describe(
    "Specifies an action for a newly unmanaged resource.",
  ).nullish(),
  "resourceGroups": z.string().describe(
    "Specifies an action for a newly unmanaged resource group.",
  ).nullish(),
  "managementGroups": z.string().describe(
    "Specifies an action for a newly unmanaged resource management group.",
  ).nullish(),
  "resourcesWithoutDeleteSupport": z.string().describe(
    "Some resources do not support deletion.  This flag will denote how the stack should handle those resources.",
  ).nullish(),
});

const DeploymentStacksDebugSetting: z.ZodType = z.looseObject({
  "detailLevel": z.string().describe(
    "Specifies the type of information to log for debugging. The permitted values are none, requestContent, responseContent, or both requestContent and responseContent separated by a comma. The default is none. When setting this value, carefully consider the type of information that is being passed in during deployment. By logging information about the request or response, sensitive data that is retrieved through the deployment operations could potentially be exposed.",
  ).nullish(),
});

const DenySettings: z.ZodType = z.looseObject({
  "mode": z.string().describe("denySettings Mode that defines denied actions.")
    .nullish(),
  "excludedPrincipals": z.array(z.string()).describe(
    "List of AAD principal IDs excluded from the lock. Up to 5 principals are permitted.",
  ).nullish(),
  "excludedActions": z.array(z.string()).describe(
    "List of role-based management operations that are excluded from the denySettings. Up to 200 actions are permitted. If the denySetting mode is set to 'denyWriteAndDelete', then the following actions are automatically appended to 'excludedActions': '*\\/read' and 'Microsoft.Authorization/locks/delete'. If the denySetting mode is set to 'denyDelete', then the following actions are automatically appended to 'excludedActions': 'Microsoft.Authorization/locks/delete'. Duplicate actions will be removed.",
  ).nullish(),
  "applyToChildScopes": z.boolean().describe(
    "DenySettings will be applied to child resource scopes of every managed resource with a deny assignment.",
  ).nullish(),
});

const DeploymentExtension: z.ZodType = z.looseObject({
  "name": z.string().describe("The extension name.").nullish(),
  "version": z.string().describe("The extension version.").nullish(),
  "configId": z.string().describe(
    "The configuration ID of the extension usage. It uniquely identifies a target the extension deploys to.",
  ).nullish(),
  "config": z.record(z.string(), DeploymentExtensionConfigItem.nullable())
    .describe(
      "The configuration used for deployment. The keys of this object should align with the extension config schema.",
    ).nullish(),
});

const DeploymentStacksChangeBase: z.ZodType = z.looseObject({
  "before": z.string().describe(
    "The predicted value before the deployment is executed.",
  ).nullish(),
  "after": z.string().describe(
    "The predicted value after the deployment is executed.",
  ).nullish(),
});

const DeploymentStacksChangeBase2: z.ZodType = z.looseObject({
  "before": z.string().describe(
    "The predicted value before the deployment is executed.",
  ).nullish(),
  "after": z.string().describe(
    "The predicted value after the deployment is executed.",
  ).nullish(),
});

const DeploymentStacksWhatIfPropertyChange: z.ZodType = z.looseObject({
  "before": z.unknown().describe(
    "The predicted value before the deployment is executed.",
  ).nullish(),
  "after": z.unknown().describe(
    "The predicted value after the deployment is executed.",
  ).nullish(),
  "path": z.string().describe(
    "Type of change that will be made to the resource when the deployment is executed.",
  ).nullish(),
  "changeType": z.string().describe(
    "Type of change that will be made to the resource when the deployment is executed.",
  ).nullish(),
  "children": z.array(z.lazy(() => DeploymentStacksWhatIfPropertyChange))
    .describe("Nested property changes.").nullish(),
});

const DeploymentStacksChangeDelta: z.ZodType = z.looseObject({
  "before": z.record(z.string(), z.unknown().nullable()).describe(
    "The predicted value before the deployment is executed.",
  ).nullish(),
  "after": z.record(z.string(), z.unknown().nullable()).describe(
    "The predicted value after the deployment is executed.",
  ).nullish(),
  "delta": z.array(DeploymentStacksWhatIfPropertyChange).describe(
    'The predicted changes to the properties."',
  ).nullish(),
});

const DeploymentStacksWhatIfResourceChange: z.ZodType = z.looseObject({
  "id": z.string().describe(
    "The ARM Resource ID of a resource managed by the deployment stack.",
  ).nullish(),
  "extension": DeploymentExtension.describe(
    "The extension the resource was deployed with.",
  ).nullish(),
  "type": z.string().describe("The resource type.").nullish(),
  "identifiers": z.record(z.string(), z.unknown().nullable()).describe(
    "The extensible resource identifiers.",
  ).nullish(),
  "apiVersion": z.string().describe(
    "The API version the resource was deployed with",
  ).nullish(),
  "deploymentId": z.string().describe(
    "The resource id of the Deployment responsible for this change.",
  ).nullish(),
  "symbolicName": z.string().describe(
    "The symbolic name of the resource being changed.",
  ).nullish(),
  "changeType": z.string().describe(
    "Type of change that will be made to the resource when the deployment is executed.",
  ).nullish(),
  "changeCertainty": z.string().describe(
    "The confidence level of the predicted change.",
  ).nullish(),
  "managementStatusChange": DeploymentStacksChangeBase.describe(
    "The predicted changes to the deployment stack management status of the resource.",
  ).nullish(),
  "denyStatusChange": DeploymentStacksChangeBase2.describe(
    "The predicted changes to the deployment stack deny status of the resource.",
  ).nullish(),
  "unsupportedReason": z.string().describe(
    "The explanation about why the resource is unsupported by What-If.",
  ).nullish(),
  "resourceConfigurationChanges": DeploymentStacksChangeDelta.describe(
    "The predicted changes to the resource configuration.",
  ).nullish(),
});

const DeploymentStacksChangeDelta2: z.ZodType = z.looseObject({
  "before": DenySettings.describe(
    "The predicted value before the deployment is executed.",
  ).nullish(),
  "after": DenySettings.describe(
    "The predicted value after the deployment is executed.",
  ).nullish(),
  "delta": z.array(DeploymentStacksWhatIfPropertyChange).describe(
    'The predicted changes to the properties."',
  ).nullish(),
});

const DeploymentStacksChangeBase3: z.ZodType = z.looseObject({
  "before": z.string().describe(
    "The predicted value before the deployment is executed.",
  ).nullish(),
  "after": z.string().describe(
    "The predicted value after the deployment is executed.",
  ).nullish(),
});

const DeploymentStacksWhatIfChange: z.ZodType = z.looseObject({
  "resourceChanges": z.array(DeploymentStacksWhatIfResourceChange).describe(
    "List of resource changes predicted by What-If operation.",
  ).nullish(),
  "denySettingsChange": DeploymentStacksChangeDelta2.describe(
    "Predicted changes to the deployment stack deny settings.",
  ).nullish(),
  "deploymentScopeChange": DeploymentStacksChangeBase3.describe(
    "Predicted changes to the deployment scope for the deployment stack.",
  ).nullish(),
});

const DeploymentStacksDiagnostic: z.ZodType = z.looseObject({
  "level": z.string().describe("Denotes the additional response level.")
    .nullish(),
  "code": z.string().describe("The error code.").nullish(),
  "message": z.string().describe("The error message.").nullish(),
  "target": z.string().describe("The error target.").nullish(),
  "additionalInfo": z.array(ErrorAdditionalInfo).describe(
    "Additional error information.",
  ).nullish(),
});

const DeploymentStacksWhatIfResultProperties: z.ZodType = z.looseObject({
  "error": ErrorDetail.describe("The error detail.").nullish(),
  "template": z.record(z.string(), z.unknown().nullable()).describe(
    "The template content. You use this element when you want to pass the template syntax directly in the request rather than link to an existing template. It can be a JObject or well-formed JSON string. Use either the templateLink property or the template property, but not both.",
  ).nullish(),
  "templateLink": DeploymentStacksTemplateLink.describe(
    "The URI of the template. Use either the templateLink property or the template property, but not both.",
  ).nullish(),
  "parameters": z.record(z.string(), DeploymentParameter.nullable()).describe(
    "Name and value pairs that define the deployment parameters for the template. Use this element when providing the parameter values directly in the request, rather than linking to an existing parameter file. Use either the parametersLink property or the parameters property, but not both.",
  ).nullish(),
  "parametersLink": DeploymentStacksParametersLink.describe(
    "The URI of parameters file. Use this element to link to an existing parameters file. Use either the parametersLink property or the parameters property, but not both.",
  ).nullish(),
  "extensionConfigs": z.record(
    z.string(),
    z.record(z.string(), DeploymentExtensionConfigItem.nullable()).nullable(),
  ).describe(
    "The deployment extension configs. Keys of this object are extension aliases as defined in the deployment template.",
  ).nullish(),
  "externalInputs": z.record(z.string(), DeploymentExternalInput.nullable())
    .describe(
      "External input values, used by external tooling for parameter evaluation.",
    ).nullish(),
  "externalInputDefinitions": z.record(
    z.string(),
    DeploymentExternalInputDefinition.nullable(),
  ).describe(
    "External input definitions, used by external tooling to define expected external input values.",
  ).nullish(),
  "actionOnUnmanage": ActionOnUnmanage.describe(
    "Defines the behavior of resources that are no longer managed after the Deployment stack is updated or deleted.",
  ).nullish(),
  "debugSetting": DeploymentStacksDebugSetting.describe(
    "The debug setting of the deployment.",
  ).nullish(),
  "deploymentScope": z.string().describe(
    "The scope at which the initial deployment should be created. If a scope is not specified, it will default to the scope of the deployment stack. Valid scopes are: management group (format: '/providers/Microsoft.Management/managementGroups/{managementGroupId}'), subscription (format: '/subscriptions/{subscriptionId}'), resource group (format: '/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}').",
  ).nullish(),
  "description": z.string().describe(
    "Deployment stack description. Max length of 4096 characters.",
  ).nullish(),
  "denySettings": DenySettings.describe(
    "Defines how resources deployed by the stack are locked.",
  ).nullish(),
  "provisioningState": z.string().describe("State of the deployment stack.")
    .nullish(),
  "correlationId": z.string().describe(
    "The correlation id of the last Deployment stack upsert or delete operation. It is in GUID format and is used for tracing.",
  ).nullish(),
  "validationLevel": z.string().describe(
    "The validation level of the deployment stack",
  ).nullish(),
  "deploymentStackResourceId": z.string().describe(
    "The deployment stack id to use as the basis for comparison.",
  ).nullish(),
  "deploymentStackLastModified": z.string().describe(
    "The timestamp for when the deployment stack was last modified. This can be used to determine if the what-if data is still current.",
  ).nullish(),
  "retentionInterval": z.string().describe(
    "The interval to persist the deployment stack what-if result in ISO 8601 format.",
  ).nullish(),
  "changes": DeploymentStacksWhatIfChange.describe(
    "All of the changes predicted by the deployment stack what-if operation.",
  ).nullish(),
  "diagnostics": z.array(DeploymentStacksDiagnostic).describe(
    "List of resource diagnostics detected by What-If operation.",
  ).nullish(),
});

const DeploymentStacksWhatIfResult: z.ZodType = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Name of the deployment stack what-if result.")
    .nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": DeploymentStacksWhatIfResultProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives. Required for subscription and management group scoped stacks. The location is inherited from the resource group for resource group scoped stacks.",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": DeploymentStacksWhatIfResultPropertiesCreate.nullish(),
  "location": z.string().nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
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
  "scope": z.string().describe(
    "Resource ID this deployment-stacks-what-if-result applies to (path parameter scope).",
  ).optional(),
  "name": z.string().describe(
    "Name of the deployment-stacks-what-if-result (path parameter deploymentStacksWhatIfResultName).",
  ).optional(),
  "properties": DeploymentStacksWhatIfResultPropertiesInput.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives. Required for subscription and management group scoped stacks. The location is inherited from the resource group for resource group scoped stacks. Set at create; cannot change.",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
});

/** Swamp extension model for Microsoft.Resources/deploymentStacksWhatIfResults. Registered at `@swamp/azure/resources/deployment-stacks-what-if-result`. */
export const model = {
  type: "@swamp/azure/resources/deployment-stacks-what-if-result",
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
        "Microsoft.Resources/deploymentStacksWhatIfResults as last read from Azure",
      schema: DeploymentStacksWhatIfResult,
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
        "A deployment-stacks-what-if-result found by list, named from its ARM ID",
      schema: DeploymentStacksWhatIfResult,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the deployment-stacks-what-if-result, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets the Deployment stack with the given name.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the deployment-stacks-what-if-result is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description:
        "Deletes a Deployment stack by name at the specified scope. When operation completes, status code 200 returned without content.",
      arguments: z.object({
        "unmanageAction.Resources": z.string().describe(
          "Flag to indicate delete rather than detach for unmanaged resources. Known values: delete, detach.",
        ).optional(),
        "unmanageAction.ResourceGroups": z.string().describe(
          "Flag to indicate delete rather than detach for unmanaged resource groups. Known values: delete, detach.",
        ).optional(),
        "unmanageAction.ManagementGroups": z.string().describe(
          "Flag to indicate delete rather than detach for unmanaged management groups. Known values: delete, detach.",
        ).optional(),
        "unmanageAction.ResourcesWithoutDeleteSupport": z.string().describe(
          "Some resources do not support deletion.  This flag will denote how the stack should handle those resources. Known values: detach, fail.",
        ).optional(),
        "bypassStackOutOfSyncError": z.boolean().describe(
          "Flag to bypass service errors that indicate the stack resource list is not correctly synchronized.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List deployment-stacks-what-if-result resources; each is stored as an item named from its ARM ID. Operations: list.",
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
    "whatIf": {
      description:
        "Returns property-level changes that will be made by the deployment if executed.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["whatIf"], "whatIf", args, true),
    },
  },
};
