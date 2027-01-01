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

// Auto-generated extension model for @swamp/azure/devcenter/devcenter-project-policy
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.DevCenter/devcenters/projectPolicies.
 *
 * Represents an project policy resource.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DevCenter/devcenters/{devCenterName}/projectPolicies/{projectPolicyName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-01-01-preview",
      "2025-10-01-preview",
      "2025-07-01-preview",
      "2025-04-01-preview",
      "2025-02-01",
      "2024-10-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DevCenter/devcenters/{devCenterName}/projectPolicies/{projectPolicyName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-01-01-preview",
      "2025-10-01-preview",
      "2025-07-01-preview",
      "2025-04-01-preview",
      "2025-02-01",
      "2024-10-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DevCenter/devcenters/{devCenterName}/projectPolicies/{projectPolicyName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-01-01-preview",
      "2025-10-01-preview",
      "2025-07-01-preview",
      "2025-04-01-preview",
      "2025-02-01",
      "2024-10-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DevCenter/devcenters/{devCenterName}/projectPolicies/{projectPolicyName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-01-01-preview",
      "2025-10-01-preview",
      "2025-07-01-preview",
      "2025-04-01-preview",
      "2025-02-01",
      "2024-10-01-preview",
    ],
  },
  "list:listByDevCenter": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DevCenter/devcenters/{devCenterName}/projectPolicies",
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
      "2026-01-01-preview",
      "2025-10-01-preview",
      "2025-07-01-preview",
      "2025-04-01-preview",
      "2025-02-01",
      "2024-10-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.DevCenter",
    "resourceType": "devcenters/projectPolicies",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DevCenter/devcenters/{devCenterName}/projectPolicies/{projectPolicyName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "devCenterName": "devCenterName",
      "projectPolicyName": "name",
    },
    "knownApiVersions": [
      "2026-01-01-preview",
      "2025-10-01-preview",
      "2025-07-01-preview",
      "2025-04-01-preview",
      "2025-02-01",
      "2024-10-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-07-01-preview",
        null,
      ],
      [
        "properties",
        "2025-02-01",
        null,
      ],
      [
        "properties.resourcePolicies",
        "2025-02-01",
        null,
      ],
      [
        "properties.resourcePolicies[].resources",
        "2025-02-01",
        null,
      ],
      [
        "properties.resourcePolicies[].filter",
        "2025-02-01",
        null,
      ],
      [
        "properties.resourcePolicies[].action",
        "2025-02-01",
        null,
      ],
      [
        "properties.resourcePolicies[].resourceType",
        "2025-02-01",
        null,
      ],
      [
        "properties.scopes",
        "2025-02-01",
        null,
      ],
      [
        "properties.configurationPolicies",
        "2025-10-01-preview",
        null,
      ],
      [
        "properties.configurationPolicies.azureAiServicesFeatureStatus",
        "2025-07-01-preview",
        null,
      ],
      [
        "properties.configurationPolicies.azureAiServicesFeatureStatus.statusModifiable",
        "2025-07-01-preview",
        null,
      ],
      [
        "properties.configurationPolicies.azureAiServicesFeatureStatus.valuesModifiable",
        "2025-07-01-preview",
        null,
      ],
      [
        "properties.configurationPolicies.azureAiServicesFeatureStatus.defaultStatus",
        "2025-07-01-preview",
        null,
      ],
      [
        "properties.configurationPolicies.azureAiServicesFeatureStatus.defaultValues",
        "2025-07-01-preview",
        null,
      ],
      [
        "properties.configurationPolicies.azureAiServicesFeatureStatus.defaultValues[].name",
        "2025-07-01-preview",
        null,
      ],
      [
        "properties.configurationPolicies.azureAiServicesFeatureStatus.defaultValues[].value",
        "2025-07-01-preview",
        null,
      ],
      [
        "properties.configurationPolicies.devBoxScheduleDeleteFeatureStatus",
        "2025-07-01-preview",
        null,
      ],
      [
        "properties.configurationPolicies.devBoxScheduleDeleteFeatureStatus.statusModifiable",
        "2025-07-01-preview",
        null,
      ],
      [
        "properties.configurationPolicies.devBoxScheduleDeleteFeatureStatus.valuesModifiable",
        "2025-07-01-preview",
        null,
      ],
      [
        "properties.configurationPolicies.devBoxScheduleDeleteFeatureStatus.defaultStatus",
        "2025-07-01-preview",
        null,
      ],
      [
        "properties.configurationPolicies.devBoxScheduleDeleteFeatureStatus.defaultValues",
        "2025-07-01-preview",
        null,
      ],
      [
        "properties.configurationPolicies.devBoxScheduleDeleteFeatureStatus.defaultValues[].name",
        "2025-07-01-preview",
        null,
      ],
      [
        "properties.configurationPolicies.devBoxScheduleDeleteFeatureStatus.defaultValues[].value",
        "2025-07-01-preview",
        null,
      ],
      [
        "properties.configurationPolicies.devBoxLimitsFeatureStatus",
        "2025-07-01-preview",
        null,
      ],
      [
        "properties.configurationPolicies.devBoxLimitsFeatureStatus.statusModifiable",
        "2025-07-01-preview",
        null,
      ],
      [
        "properties.configurationPolicies.devBoxLimitsFeatureStatus.valuesModifiable",
        "2025-07-01-preview",
        null,
      ],
      [
        "properties.configurationPolicies.devBoxLimitsFeatureStatus.defaultStatus",
        "2025-07-01-preview",
        null,
      ],
      [
        "properties.configurationPolicies.devBoxLimitsFeatureStatus.defaultValues",
        "2025-07-01-preview",
        null,
      ],
      [
        "properties.configurationPolicies.devBoxLimitsFeatureStatus.defaultValues[].name",
        "2025-07-01-preview",
        null,
      ],
      [
        "properties.configurationPolicies.devBoxLimitsFeatureStatus.defaultValues[].value",
        "2025-07-01-preview",
        null,
      ],
      [
        "properties.configurationPolicies.displayNameFeatureStatus",
        "2025-07-01-preview",
        null,
      ],
      [
        "properties.configurationPolicies.displayNameFeatureStatus.statusModifiable",
        "2025-07-01-preview",
        null,
      ],
      [
        "properties.configurationPolicies.displayNameFeatureStatus.valuesModifiable",
        "2025-07-01-preview",
        null,
      ],
      [
        "properties.configurationPolicies.displayNameFeatureStatus.defaultStatus",
        "2025-07-01-preview",
        null,
      ],
      [
        "properties.configurationPolicies.displayNameFeatureStatus.defaultValues",
        "2025-07-01-preview",
        null,
      ],
      [
        "properties.configurationPolicies.displayNameFeatureStatus.defaultValues[].name",
        "2025-07-01-preview",
        null,
      ],
      [
        "properties.configurationPolicies.displayNameFeatureStatus.defaultValues[].value",
        "2025-07-01-preview",
        null,
      ],
      [
        "properties.configurationPolicies.devBoxTunnelFeatureStatus",
        "2025-07-01-preview",
        null,
      ],
      [
        "properties.configurationPolicies.devBoxTunnelFeatureStatus.statusModifiable",
        "2025-07-01-preview",
        null,
      ],
      [
        "properties.configurationPolicies.devBoxTunnelFeatureStatus.valuesModifiable",
        "2025-07-01-preview",
        null,
      ],
      [
        "properties.configurationPolicies.devBoxTunnelFeatureStatus.defaultStatus",
        "2025-07-01-preview",
        null,
      ],
      [
        "properties.configurationPolicies.devBoxTunnelFeatureStatus.defaultValues",
        "2025-07-01-preview",
        null,
      ],
      [
        "properties.configurationPolicies.devBoxTunnelFeatureStatus.defaultValues[].name",
        "2025-07-01-preview",
        null,
      ],
      [
        "properties.configurationPolicies.devBoxTunnelFeatureStatus.defaultValues[].value",
        "2025-07-01-preview",
        null,
      ],
      [
        "properties.configurationPolicies.projectCatalogFeatureStatus",
        "2025-07-01-preview",
        null,
      ],
      [
        "properties.configurationPolicies.projectCatalogFeatureStatus.statusModifiable",
        "2025-07-01-preview",
        null,
      ],
      [
        "properties.configurationPolicies.projectCatalogFeatureStatus.valuesModifiable",
        "2025-07-01-preview",
        null,
      ],
      [
        "properties.configurationPolicies.projectCatalogFeatureStatus.defaultStatus",
        "2025-07-01-preview",
        null,
      ],
      [
        "properties.configurationPolicies.projectCatalogFeatureStatus.defaultValues",
        "2025-07-01-preview",
        null,
      ],
      [
        "properties.configurationPolicies.projectCatalogFeatureStatus.defaultValues[].name",
        "2025-07-01-preview",
        null,
      ],
      [
        "properties.configurationPolicies.projectCatalogFeatureStatus.defaultValues[].value",
        "2025-07-01-preview",
        null,
      ],
      [
        "properties.configurationPolicies.serverlessGpuSessionsFeatureStatus",
        "2025-07-01-preview",
        null,
      ],
      [
        "properties.configurationPolicies.serverlessGpuSessionsFeatureStatus.statusModifiable",
        "2025-07-01-preview",
        null,
      ],
      [
        "properties.configurationPolicies.serverlessGpuSessionsFeatureStatus.valuesModifiable",
        "2025-07-01-preview",
        null,
      ],
      [
        "properties.configurationPolicies.serverlessGpuSessionsFeatureStatus.defaultStatus",
        "2025-07-01-preview",
        null,
      ],
      [
        "properties.configurationPolicies.serverlessGpuSessionsFeatureStatus.defaultValues",
        "2025-07-01-preview",
        null,
      ],
      [
        "properties.configurationPolicies.serverlessGpuSessionsFeatureStatus.defaultValues[].name",
        "2025-07-01-preview",
        null,
      ],
      [
        "properties.configurationPolicies.serverlessGpuSessionsFeatureStatus.defaultValues[].value",
        "2025-07-01-preview",
        null,
      ],
      [
        "properties.configurationPolicies.userCustomizationsFeatureStatus",
        "2025-07-01-preview",
        null,
      ],
      [
        "properties.configurationPolicies.userCustomizationsFeatureStatus.statusModifiable",
        "2025-07-01-preview",
        null,
      ],
      [
        "properties.configurationPolicies.userCustomizationsFeatureStatus.valuesModifiable",
        "2025-07-01-preview",
        null,
      ],
      [
        "properties.configurationPolicies.userCustomizationsFeatureStatus.defaultStatus",
        "2025-07-01-preview",
        null,
      ],
      [
        "properties.configurationPolicies.userCustomizationsFeatureStatus.defaultValues",
        "2025-07-01-preview",
        null,
      ],
      [
        "properties.configurationPolicies.userCustomizationsFeatureStatus.defaultValues[].name",
        "2025-07-01-preview",
        null,
      ],
      [
        "properties.configurationPolicies.userCustomizationsFeatureStatus.defaultValues[].value",
        "2025-07-01-preview",
        null,
      ],
      [
        "properties.configurationPolicies.workspaceStorageFeatureStatus",
        "2025-07-01-preview",
        null,
      ],
      [
        "properties.configurationPolicies.workspaceStorageFeatureStatus.statusModifiable",
        "2025-07-01-preview",
        null,
      ],
      [
        "properties.configurationPolicies.workspaceStorageFeatureStatus.valuesModifiable",
        "2025-07-01-preview",
        null,
      ],
      [
        "properties.configurationPolicies.workspaceStorageFeatureStatus.defaultStatus",
        "2025-07-01-preview",
        null,
      ],
      [
        "properties.configurationPolicies.workspaceStorageFeatureStatus.defaultValues",
        "2025-07-01-preview",
        null,
      ],
      [
        "properties.configurationPolicies.workspaceStorageFeatureStatus.defaultValues[].name",
        "2025-07-01-preview",
        null,
      ],
      [
        "properties.configurationPolicies.workspaceStorageFeatureStatus.defaultValues[].value",
        "2025-07-01-preview",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const ResourcePolicyInput = z.object({
  "resources": z.string().describe(
    "Resources that are included and shared as a part of a project policy.",
  ).nullish(),
  "filter": z.string().describe(
    "Optional. When specified, this expression is used to filter the resources.",
  ).nullish(),
  "action": z.string().describe(
    "Policy action to be taken on the resources. This is optional, and defaults to allow Known values: Allow, Deny.",
  ).nullish(),
  "resourceType": z.string().describe(
    "Optional. The resource type being restricted or allowed by a project policy. Used with a given action to restrict or allow access to a resource type. Known values: Images, AttachedNetworks, Skus.",
  ).nullish(),
});

const DefaultValueInput = z.object({
  "name": z.string().describe("The name of the feature property.").nullish(),
  "value": z.string().describe(
    "The default value to be applied for the given property.",
  ).nullish(),
});

const FeatureStateInput = z.object({
  "statusModifiable": z.string().describe(
    "Indicates whether the feature's status, Enabled or Disabled, is configurable at the Project scope. Known values: NotModifiable, Modifiable.",
  ).nullish(),
  "valuesModifiable": z.string().describe(
    "Indicates whether the feature values are configurable at the Project scope. Known values: NotModifiable, Modifiable.",
  ).nullish(),
  "defaultStatus": z.string().describe(
    "Indicates the default status of the feature. Known values: Enabled, Disabled, AutoDeploy.",
  ).nullish(),
  "defaultValues": z.array(DefaultValueInput).describe(
    "The default values of the feature.",
  ).nullish(),
});

const ConfigurationPoliciesInput = z.object({
  "azureAiServicesFeatureStatus": FeatureStateInput.describe(
    "The property indicates the Azure AI services settings on a project.",
  ).nullish(),
  "devBoxScheduleDeleteFeatureStatus": FeatureStateInput.describe(
    "Indicates whether the setting is configurable at Project scope.",
  ).nullish(),
  "devBoxLimitsFeatureStatus": FeatureStateInput.describe(
    "Indicates whether DevBox limits are configurable at Project scope.",
  ).nullish(),
  "displayNameFeatureStatus": FeatureStateInput.describe(
    "Indicates whether project display name is configurable at Project scope.",
  ).nullish(),
  "devBoxTunnelFeatureStatus": FeatureStateInput.describe(
    "Indicates whether DevBox tunnel settings are configurable at Pool scope.",
  ).nullish(),
  "projectCatalogFeatureStatus": FeatureStateInput.describe(
    "Indicates whether project catalogs are configurable at Project scope.",
  ).nullish(),
  "serverlessGpuSessionsFeatureStatus": FeatureStateInput.describe(
    "Indicates whether serverless GPU sessions are configurable at Project scope.",
  ).nullish(),
  "userCustomizationsFeatureStatus": FeatureStateInput.describe(
    "Indicates whether user customizations is configurable at Project scope.",
  ).nullish(),
  "workspaceStorageFeatureStatus": FeatureStateInput.describe(
    "Indicates whether workspace storage is configurable at Project scope.",
  ).nullish(),
});

const ResourcePolicyCreate: z.ZodType = z.object({
  "resources": z.string().nullish(),
  "filter": z.string().nullish(),
  "action": z.string().nullish(),
  "resourceType": z.string().nullish(),
});

const DefaultValueCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "value": z.string().nullish(),
});

const FeatureStateCreate: z.ZodType = z.object({
  "statusModifiable": z.string().nullish(),
  "valuesModifiable": z.string().nullish(),
  "defaultStatus": z.string().nullish(),
  "defaultValues": z.array(DefaultValueCreate).nullish(),
});

const ConfigurationPoliciesCreate: z.ZodType = z.object({
  "azureAiServicesFeatureStatus": FeatureStateCreate.nullish(),
  "devBoxScheduleDeleteFeatureStatus": FeatureStateCreate.nullish(),
  "devBoxLimitsFeatureStatus": FeatureStateCreate.nullish(),
  "displayNameFeatureStatus": FeatureStateCreate.nullish(),
  "devBoxTunnelFeatureStatus": FeatureStateCreate.nullish(),
  "projectCatalogFeatureStatus": FeatureStateCreate.nullish(),
  "serverlessGpuSessionsFeatureStatus": FeatureStateCreate.nullish(),
  "userCustomizationsFeatureStatus": FeatureStateCreate.nullish(),
  "workspaceStorageFeatureStatus": FeatureStateCreate.nullish(),
});

const ProjectPolicyPropertiesCreate: z.ZodType = z.object({
  "resourcePolicies": z.array(ResourcePolicyCreate).nullish(),
  "scopes": z.array(z.string()).nullish(),
  "configurationPolicies": ConfigurationPoliciesCreate.nullish(),
});

const ResourcePolicyUpdate: z.ZodType = z.object({
  "resources": z.string().nullish(),
  "filter": z.string().nullish(),
  "action": z.string().nullish(),
  "resourceType": z.string().nullish(),
});

const DefaultValueUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "value": z.string().nullish(),
});

const FeatureStateUpdate: z.ZodType = z.object({
  "statusModifiable": z.string().nullish(),
  "valuesModifiable": z.string().nullish(),
  "defaultStatus": z.string().nullish(),
  "defaultValues": z.array(DefaultValueUpdate).nullish(),
});

const ConfigurationPoliciesUpdate: z.ZodType = z.object({
  "azureAiServicesFeatureStatus": FeatureStateUpdate.nullish(),
  "devBoxScheduleDeleteFeatureStatus": FeatureStateUpdate.nullish(),
  "devBoxLimitsFeatureStatus": FeatureStateUpdate.nullish(),
  "displayNameFeatureStatus": FeatureStateUpdate.nullish(),
  "devBoxTunnelFeatureStatus": FeatureStateUpdate.nullish(),
  "projectCatalogFeatureStatus": FeatureStateUpdate.nullish(),
  "serverlessGpuSessionsFeatureStatus": FeatureStateUpdate.nullish(),
  "userCustomizationsFeatureStatus": FeatureStateUpdate.nullish(),
  "workspaceStorageFeatureStatus": FeatureStateUpdate.nullish(),
});

const ProjectPolicyUpdatePropertiesUpdate: z.ZodType = z.object({
  "resourcePolicies": z.array(ResourcePolicyUpdate).nullish(),
  "scopes": z.array(z.string()).nullish(),
  "configurationPolicies": ConfigurationPoliciesUpdate.nullish(),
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

const ResourcePolicy = z.looseObject({
  "resources": z.string().describe(
    "Resources that are included and shared as a part of a project policy.",
  ).nullish(),
  "filter": z.string().describe(
    "Optional. When specified, this expression is used to filter the resources.",
  ).nullish(),
  "action": z.string().describe(
    "Policy action to be taken on the resources. This is optional, and defaults to allow",
  ).nullish(),
  "resourceType": z.string().describe(
    "Optional. The resource type being restricted or allowed by a project policy. Used with a given action to restrict or allow access to a resource type.",
  ).nullish(),
});

const DefaultValue = z.looseObject({
  "name": z.string().describe("The name of the feature property.").nullish(),
  "value": z.string().describe(
    "The default value to be applied for the given property.",
  ).nullish(),
});

const FeatureState = z.looseObject({
  "statusModifiable": z.string().describe(
    "Indicates whether the feature's status, Enabled or Disabled, is configurable at the Project scope.",
  ).nullish(),
  "valuesModifiable": z.string().describe(
    "Indicates whether the feature values are configurable at the Project scope.",
  ).nullish(),
  "defaultStatus": z.string().describe(
    "Indicates the default status of the feature.",
  ).nullish(),
  "defaultValues": z.array(DefaultValue).describe(
    "The default values of the feature.",
  ).nullish(),
});

const ConfigurationPolicies = z.looseObject({
  "azureAiServicesFeatureStatus": FeatureState.describe(
    "The property indicates the Azure AI services settings on a project.",
  ).nullish(),
  "devBoxScheduleDeleteFeatureStatus": FeatureState.describe(
    "Indicates whether the setting is configurable at Project scope.",
  ).nullish(),
  "devBoxLimitsFeatureStatus": FeatureState.describe(
    "Indicates whether DevBox limits are configurable at Project scope.",
  ).nullish(),
  "displayNameFeatureStatus": FeatureState.describe(
    "Indicates whether project display name is configurable at Project scope.",
  ).nullish(),
  "devBoxTunnelFeatureStatus": FeatureState.describe(
    "Indicates whether DevBox tunnel settings are configurable at Pool scope.",
  ).nullish(),
  "projectCatalogFeatureStatus": FeatureState.describe(
    "Indicates whether project catalogs are configurable at Project scope.",
  ).nullish(),
  "serverlessGpuSessionsFeatureStatus": FeatureState.describe(
    "Indicates whether serverless GPU sessions are configurable at Project scope.",
  ).nullish(),
  "userCustomizationsFeatureStatus": FeatureState.describe(
    "Indicates whether user customizations is configurable at Project scope.",
  ).nullish(),
  "workspaceStorageFeatureStatus": FeatureState.describe(
    "Indicates whether workspace storage is configurable at Project scope.",
  ).nullish(),
});

const ProjectPolicyProperties = z.looseObject({
  "resourcePolicies": z.array(ResourcePolicy).describe(
    "Resource policies that are a part of this project policy.",
  ).nullish(),
  "scopes": z.array(z.string()).describe(
    "Resources that have access to the shared resources that are a part of this project policy.",
  ).nullish(),
  "configurationPolicies": ConfigurationPolicies.describe(
    "Configuration Policies part of this project policy.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the resource.",
  ).nullish(),
});

const ProjectPolicy = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the project policy.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": ProjectPolicyProperties.describe(
    "Properties of an project policy.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": ProjectPolicyPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": ProjectPolicyUpdatePropertiesUpdate.nullish(),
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
  "devCenterName": z.string().describe("Path parameter devCenterName.")
    .optional(),
  "name": z.string().describe(
    "Name of the devcenter-project-policy (path parameter projectPolicyName).",
  ).optional(),
  "properties": z.object({
    "resourcePolicies": z.array(ResourcePolicyInput).describe(
      "Resource policies that are a part of this project policy.",
    ).nullish(),
    "scopes": z.array(z.string()).describe(
      "Resources that have access to the shared resources that are a part of this project policy.",
    ).nullish(),
    "configurationPolicies": ConfigurationPoliciesInput.describe(
      "Configuration Policies part of this project policy.",
    ).nullish(),
  }).describe("Properties of an project policy.").nullish(),
});

/** Swamp extension model for Microsoft.DevCenter/devcenters/projectPolicies. Registered at `@swamp/azure/devcenter/devcenter-project-policy`. */
export const model = {
  type: "@swamp/azure/devcenter/devcenter-project-policy",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, devCenterName, name, properties",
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
        "Microsoft.DevCenter/devcenters/projectPolicies as last read from Azure",
      schema: ProjectPolicy,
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
        "A devcenter-project-policy found by list, named from its ARM ID",
      schema: ProjectPolicy,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the devcenter-project-policy, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets a specific project policy.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the devcenter-project-policy is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Partially updates an project policy.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes an project policy.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List devcenter-project-policy resources; each is stored as an item named from its ARM ID. Operations: listByDevCenter.",
      arguments: z.object({
        listOperation: z.enum(["listByDevCenter"]).default("listByDevCenter")
          .describe("Which list operation to call"),
        "$top": z.number().int().describe(
          "The maximum number of resources to return from the operation. Example: '$top=10'.",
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
