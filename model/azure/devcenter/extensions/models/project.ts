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

// Auto-generated extension model for @swamp/azure/devcenter/project
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.DevCenter/projects.
 *
 * Represents a project resource.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DevCenter/projects/{projectName}",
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
      "2024-08-01-preview",
      "2024-07-01-preview",
      "2024-06-01-preview",
      "2024-05-01-preview",
      "2024-02-01",
      "2023-10-01-preview",
      "2023-08-01-preview",
      "2023-04-01",
      "2023-01-01-preview",
      "2022-11-11-preview",
      "2022-10-12-preview",
      "2022-09-01-preview",
      "2022-08-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DevCenter/projects/{projectName}",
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
      "2024-08-01-preview",
      "2024-07-01-preview",
      "2024-06-01-preview",
      "2024-05-01-preview",
      "2024-02-01",
      "2023-10-01-preview",
      "2023-08-01-preview",
      "2023-04-01",
      "2023-01-01-preview",
      "2022-11-11-preview",
      "2022-10-12-preview",
      "2022-09-01-preview",
      "2022-08-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DevCenter/projects/{projectName}",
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
      "2024-08-01-preview",
      "2024-07-01-preview",
      "2024-06-01-preview",
      "2024-05-01-preview",
      "2024-02-01",
      "2023-10-01-preview",
      "2023-08-01-preview",
      "2023-04-01",
      "2023-01-01-preview",
      "2022-11-11-preview",
      "2022-10-12-preview",
      "2022-09-01-preview",
      "2022-08-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DevCenter/projects/{projectName}",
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
      "2024-08-01-preview",
      "2024-07-01-preview",
      "2024-06-01-preview",
      "2024-05-01-preview",
      "2024-02-01",
      "2023-10-01-preview",
      "2023-08-01-preview",
      "2023-04-01",
      "2023-01-01-preview",
      "2022-11-11-preview",
      "2022-10-12-preview",
      "2022-09-01-preview",
      "2022-08-01-preview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DevCenter/projects",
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
      "2024-08-01-preview",
      "2024-07-01-preview",
      "2024-06-01-preview",
      "2024-05-01-preview",
      "2024-02-01",
      "2023-10-01-preview",
      "2023-08-01-preview",
      "2023-04-01",
      "2023-01-01-preview",
      "2022-11-11-preview",
      "2022-10-12-preview",
      "2022-09-01-preview",
      "2022-08-01-preview",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.DevCenter/projects",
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
      "2024-08-01-preview",
      "2024-07-01-preview",
      "2024-06-01-preview",
      "2024-05-01-preview",
      "2024-02-01",
      "2023-10-01-preview",
      "2023-08-01-preview",
      "2023-04-01",
      "2023-01-01-preview",
      "2022-11-11-preview",
      "2022-10-12-preview",
      "2022-09-01-preview",
      "2022-08-01-preview",
    ],
  },
  "getInheritedSettings": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DevCenter/projects/{projectName}/getInheritedSettings",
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
      "2024-08-01-preview",
      "2024-07-01-preview",
      "2024-06-01-preview",
      "2024-05-01-preview",
    ],
  },
  "listByProject": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DevCenter/projects/{projectName}/listSkus",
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
      "2024-08-01-preview",
      "2024-07-01-preview",
      "2024-06-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.DevCenter",
    "resourceType": "projects",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DevCenter/projects/{projectName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "projectName": "name",
    },
    "knownApiVersions": [
      "2026-01-01-preview",
      "2025-10-01-preview",
      "2025-07-01-preview",
      "2025-04-01-preview",
      "2025-02-01",
      "2024-10-01-preview",
      "2024-08-01-preview",
      "2024-07-01-preview",
      "2024-06-01-preview",
      "2024-05-01-preview",
      "2024-02-01",
      "2023-10-01-preview",
      "2023-08-01-preview",
      "2023-04-01",
      "2023-01-01-preview",
      "2022-11-11-preview",
      "2022-10-12-preview",
      "2022-09-01-preview",
      "2022-08-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-07-01-preview",
        null,
      ],
      [
        "tags",
        "2023-04-01",
        null,
      ],
      [
        "location",
        "2023-04-01",
        null,
      ],
      [
        "properties",
        "2023-04-01",
        null,
      ],
      [
        "properties.devCenterId",
        "2023-04-01",
        null,
      ],
      [
        "properties.description",
        "2023-04-01",
        null,
      ],
      [
        "properties.maxDevBoxesPerUser",
        "2023-04-01",
        null,
      ],
      [
        "properties.displayName",
        "2024-02-01",
        null,
      ],
      [
        "properties.catalogSettings",
        "2024-02-01",
        null,
      ],
      [
        "properties.catalogSettings.catalogItemSyncTypes",
        "2024-02-01",
        null,
      ],
      [
        "properties.customizationSettings",
        "2025-04-01-preview",
        null,
      ],
      [
        "properties.customizationSettings.identities",
        "2025-04-01-preview",
        null,
      ],
      [
        "properties.customizationSettings.identities[].identityType",
        "2025-04-01-preview",
        null,
      ],
      [
        "properties.customizationSettings.identities[].identityResourceId",
        "2025-04-01-preview",
        null,
      ],
      [
        "properties.customizationSettings.userCustomizationsEnableStatus",
        "2025-04-01-preview",
        null,
      ],
      [
        "properties.devBoxAutoDeleteSettings",
        "2025-04-01-preview",
        "2025-10-01-preview",
      ],
      [
        "properties.devBoxAutoDeleteSettings.deleteMode",
        "2025-04-01-preview",
        null,
      ],
      [
        "properties.devBoxAutoDeleteSettings.inactiveThreshold",
        "2025-04-01-preview",
        null,
      ],
      [
        "properties.devBoxAutoDeleteSettings.gracePeriod",
        "2025-04-01-preview",
        null,
      ],
      [
        "properties.devBoxScheduleDeleteSettings",
        "2025-10-01-preview",
        null,
      ],
      [
        "properties.devBoxScheduleDeleteSettings.deleteMode",
        "2025-07-01-preview",
        null,
      ],
      [
        "properties.devBoxScheduleDeleteSettings.inactiveThreshold",
        "2025-07-01-preview",
        null,
      ],
      [
        "properties.devBoxScheduleDeleteSettings.gracePeriod",
        "2025-07-01-preview",
        null,
      ],
      [
        "properties.devBoxScheduleDeleteSettings.cancelOnConnectEnableStatus",
        "2025-07-01-preview",
        null,
      ],
      [
        "properties.azureAiServicesSettings",
        "2025-04-01-preview",
        null,
      ],
      [
        "properties.azureAiServicesSettings.azureAiServicesMode",
        "2025-04-01-preview",
        null,
      ],
      [
        "properties.serverlessGpuSessionsSettings",
        "2025-04-01-preview",
        null,
      ],
      [
        "properties.serverlessGpuSessionsSettings.serverlessGpuSessionsMode",
        "2025-04-01-preview",
        null,
      ],
      [
        "properties.serverlessGpuSessionsSettings.maxConcurrentSessionsPerProject",
        "2025-04-01-preview",
        null,
      ],
      [
        "properties.workspaceStorageSettings",
        "2025-04-01-preview",
        null,
      ],
      [
        "properties.workspaceStorageSettings.workspaceStorageMode",
        "2025-04-01-preview",
        null,
      ],
      [
        "properties.assignedGroups",
        "2025-10-01-preview",
        null,
      ],
      [
        "properties.assignedGroups[].objectId",
        "2025-07-01-preview",
        null,
      ],
      [
        "properties.assignedGroups[].scope",
        "2025-07-01-preview",
        null,
      ],
      [
        "identity",
        "2024-02-01",
        null,
      ],
      [
        "identity.type",
        "2024-02-01",
        null,
      ],
      [
        "identity.userAssignedIdentities",
        "2024-02-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const ProjectCatalogSettingsInput = z.object({
  "catalogItemSyncTypes": z.array(z.string()).describe(
    "Indicates catalog item types that can be synced.",
  ).nullish(),
});

const ProjectCustomizationManagedIdentityInput = z.object({
  "identityType": z.string().describe(
    "Values can be systemAssignedIdentity or userAssignedIdentity. Known values: systemAssignedIdentity, userAssignedIdentity.",
  ).nullish(),
  "identityResourceId": z.string().describe(
    "Ex: /subscriptions/fa5fc227-a624-475e-b696-cdd604c735bc/resourceGroups/<resource group>/providers/Microsoft.ManagedIdentity/userAssignedIdentities/myId. Mutually exclusive with identityType systemAssignedIdentity.",
  ).nullish(),
});

const ProjectCustomizationSettingsInput = z.object({
  "identities": z.array(ProjectCustomizationManagedIdentityInput).describe(
    "The identities that can to be used in customization scenarios; e.g., to clone a repository.",
  ).nullish(),
  "userCustomizationsEnableStatus": z.string().describe(
    "Indicates whether user customizations are enabled. Known values: Disabled, Enabled.",
  ).nullish(),
});

const DevBoxAutoDeleteSettingsInput = z.object({
  "deleteMode": z.string().describe(
    "Indicates the delete mode for Dev Boxes within this project. Known values: Manual, Auto.",
  ).nullish(),
  "inactiveThreshold": z.string().describe(
    "ISO8601 duration required for the dev box to not be inactive prior to it being scheduled for deletion.  ISO8601 format PT[n]H[n]M[n]S.",
  ).nullish(),
  "gracePeriod": z.string().describe(
    "ISO8601 duration required for the dev box to be marked for deletion prior to it being deleted. ISO8601 format PT[n]H[n]M[n]S.",
  ).nullish(),
});

const DevBoxScheduleDeleteSettingsInput = z.object({
  "deleteMode": z.string().describe(
    "Indicates the delete mode for Dev Boxes within this project. Known values: Manual, Auto.",
  ).nullish(),
  "inactiveThreshold": z.string().describe(
    "ISO8601 duration required for the dev box to not be inactive prior to it being scheduled for deletion.  ISO8601 format PT[n]H[n]M[n]S.",
  ).nullish(),
  "gracePeriod": z.string().describe(
    "ISO8601 duration required for the dev box to be marked for deletion prior to it being deleted. ISO8601 format PT[n]H[n]M[n]S.",
  ).nullish(),
  "cancelOnConnectEnableStatus": z.string().describe(
    "Indicates whether scheduled deletion should be canceled when a user connects to the dev box. Known values: Enabled, Disabled.",
  ).nullish(),
});

const AzureAiServicesSettingsInput = z.object({
  "azureAiServicesMode": z.string().describe(
    "The property indicates whether Azure AI services is enabled. Known values: Disabled, AutoDeploy.",
  ).nullish(),
});

const ServerlessGpuSessionsSettingsInput = z.object({
  "serverlessGpuSessionsMode": z.string().describe(
    "The property indicates whether serverless GPU access is enabled on the project. Known values: Disabled, AutoDeploy.",
  ).nullish(),
  "maxConcurrentSessionsPerProject": z.number().int().describe(
    "When specified, limits the maximum number of concurrent sessions across all pools in the project.",
  ).nullish(),
});

const WorkspaceStorageSettingsInput = z.object({
  "workspaceStorageMode": z.string().describe(
    "Indicates whether workspace storage is enabled. Known values: Disabled, AutoDeploy.",
  ).nullish(),
});

const AssignedGroupInput = z.object({
  "objectId": z.string().describe("The Entra group object ID (GUID).")
    .nullish(),
  "scope": z.string().describe(
    "The scope of the assignment. Known values: DevBox.",
  ).nullish(),
});

const ProjectPropertiesInput = z.object({
  "devCenterId": z.string().describe("Resource Id of an associated DevCenter.")
    .nullish(),
  "description": z.string().describe("Description of the project.").nullish(),
  "maxDevBoxesPerUser": z.number().int().describe(
    "When specified, limits the maximum number of Dev Boxes a single user can create across all pools in the project. This will have no effect on existing Dev Boxes when reduced.",
  ).nullish(),
  "displayName": z.string().describe("The display name of the project.")
    .nullish(),
  "catalogSettings": ProjectCatalogSettingsInput.describe(
    "Settings to be used when associating a project with a catalog.",
  ).nullish(),
  "customizationSettings": ProjectCustomizationSettingsInput.describe(
    "Settings to be used for customizations.",
  ).nullish(),
  "devBoxAutoDeleteSettings": DevBoxAutoDeleteSettingsInput.describe(
    "Dev Box Auto Delete settings.",
  ).nullish(),
  "devBoxScheduleDeleteSettings": DevBoxScheduleDeleteSettingsInput.describe(
    "Dev Box Schedule Delete settings.",
  ).nullish(),
  "azureAiServicesSettings": AzureAiServicesSettingsInput.describe(
    "Indicates whether Azure AI services are enabled for a project.",
  ).nullish(),
  "serverlessGpuSessionsSettings": ServerlessGpuSessionsSettingsInput.describe(
    "Settings to be used for serverless GPU.",
  ).nullish(),
  "workspaceStorageSettings": WorkspaceStorageSettingsInput.describe(
    "Settings to be used for workspace storage.",
  ).nullish(),
  "assignedGroups": z.array(AssignedGroupInput).describe(
    "List of Entra ID group assignments associated with this project.",
  ).nullish(),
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

const ProjectCatalogSettingsCreate: z.ZodType = z.object({
  "catalogItemSyncTypes": z.array(z.string()).nullish(),
});

const ProjectCustomizationManagedIdentityCreate: z.ZodType = z.object({
  "identityType": z.string().nullish(),
  "identityResourceId": z.string().nullish(),
});

const ProjectCustomizationSettingsCreate: z.ZodType = z.object({
  "identities": z.array(ProjectCustomizationManagedIdentityCreate).nullish(),
  "userCustomizationsEnableStatus": z.string().nullish(),
});

const DevBoxAutoDeleteSettingsCreate: z.ZodType = z.object({
  "deleteMode": z.string().nullish(),
  "inactiveThreshold": z.string().nullish(),
  "gracePeriod": z.string().nullish(),
});

const DevBoxScheduleDeleteSettingsCreate: z.ZodType = z.object({
  "deleteMode": z.string().nullish(),
  "inactiveThreshold": z.string().nullish(),
  "gracePeriod": z.string().nullish(),
  "cancelOnConnectEnableStatus": z.string().nullish(),
});

const AzureAiServicesSettingsCreate: z.ZodType = z.object({
  "azureAiServicesMode": z.string().nullish(),
});

const ServerlessGpuSessionsSettingsCreate: z.ZodType = z.object({
  "serverlessGpuSessionsMode": z.string().nullish(),
  "maxConcurrentSessionsPerProject": z.number().int().nullish(),
});

const WorkspaceStorageSettingsCreate: z.ZodType = z.object({
  "workspaceStorageMode": z.string().nullish(),
});

const AssignedGroupCreate: z.ZodType = z.object({
  "objectId": z.string().nullish(),
  "scope": z.string().nullish(),
});

const ProjectPropertiesCreate: z.ZodType = z.object({
  "devCenterId": z.string().nullish(),
  "description": z.string().nullish(),
  "maxDevBoxesPerUser": z.number().int().nullish(),
  "displayName": z.string().nullish(),
  "catalogSettings": ProjectCatalogSettingsCreate.nullish(),
  "customizationSettings": ProjectCustomizationSettingsCreate.nullish(),
  "devBoxAutoDeleteSettings": DevBoxAutoDeleteSettingsCreate.nullish(),
  "devBoxScheduleDeleteSettings": DevBoxScheduleDeleteSettingsCreate.nullish(),
  "azureAiServicesSettings": AzureAiServicesSettingsCreate.nullish(),
  "serverlessGpuSessionsSettings": ServerlessGpuSessionsSettingsCreate
    .nullish(),
  "workspaceStorageSettings": WorkspaceStorageSettingsCreate.nullish(),
  "assignedGroups": z.array(AssignedGroupCreate).nullish(),
});

const UserAssignedIdentityCreate: z.ZodType = z.object({});

const ManagedServiceIdentityCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityCreate.nullable().nullable(),
  ).nullish(),
});

const ProjectCatalogSettingsUpdate: z.ZodType = z.object({
  "catalogItemSyncTypes": z.array(z.string()).nullish(),
});

const ProjectCustomizationManagedIdentityUpdate: z.ZodType = z.object({
  "identityType": z.string().nullish(),
  "identityResourceId": z.string().nullish(),
});

const ProjectCustomizationSettingsUpdate: z.ZodType = z.object({
  "identities": z.array(ProjectCustomizationManagedIdentityUpdate).nullish(),
  "userCustomizationsEnableStatus": z.string().nullish(),
});

const DevBoxAutoDeleteSettingsUpdate: z.ZodType = z.object({
  "deleteMode": z.string().nullish(),
  "inactiveThreshold": z.string().nullish(),
  "gracePeriod": z.string().nullish(),
});

const DevBoxScheduleDeleteSettingsUpdate: z.ZodType = z.object({
  "deleteMode": z.string().nullish(),
  "inactiveThreshold": z.string().nullish(),
  "gracePeriod": z.string().nullish(),
  "cancelOnConnectEnableStatus": z.string().nullish(),
});

const AzureAiServicesSettingsUpdate: z.ZodType = z.object({
  "azureAiServicesMode": z.string().nullish(),
});

const ServerlessGpuSessionsSettingsUpdate: z.ZodType = z.object({
  "serverlessGpuSessionsMode": z.string().nullish(),
  "maxConcurrentSessionsPerProject": z.number().int().nullish(),
});

const WorkspaceStorageSettingsUpdate: z.ZodType = z.object({
  "workspaceStorageMode": z.string().nullish(),
});

const AssignedGroupUpdate: z.ZodType = z.object({
  "objectId": z.string().nullish(),
  "scope": z.string().nullish(),
});

const ProjectUpdatePropertiesUpdate: z.ZodType = z.object({
  "devCenterId": z.string().nullish(),
  "description": z.string().nullish(),
  "maxDevBoxesPerUser": z.number().int().nullish(),
  "displayName": z.string().nullish(),
  "catalogSettings": ProjectCatalogSettingsUpdate.nullish(),
  "customizationSettings": ProjectCustomizationSettingsUpdate.nullish(),
  "devBoxAutoDeleteSettings": DevBoxAutoDeleteSettingsUpdate.nullish(),
  "devBoxScheduleDeleteSettings": DevBoxScheduleDeleteSettingsUpdate.nullish(),
  "azureAiServicesSettings": AzureAiServicesSettingsUpdate.nullish(),
  "serverlessGpuSessionsSettings": ServerlessGpuSessionsSettingsUpdate
    .nullish(),
  "workspaceStorageSettings": WorkspaceStorageSettingsUpdate.nullish(),
  "assignedGroups": z.array(AssignedGroupUpdate).nullish(),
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

const ProjectCatalogSettings = z.looseObject({
  "catalogItemSyncTypes": z.array(z.string()).describe(
    "Indicates catalog item types that can be synced.",
  ).nullish(),
});

const ProjectCustomizationManagedIdentity = z.looseObject({
  "identityType": z.string().describe(
    "Values can be systemAssignedIdentity or userAssignedIdentity.",
  ).nullish(),
  "identityResourceId": z.string().describe(
    "Ex: /subscriptions/fa5fc227-a624-475e-b696-cdd604c735bc/resourceGroups/<resource group>/providers/Microsoft.ManagedIdentity/userAssignedIdentities/myId. Mutually exclusive with identityType systemAssignedIdentity.",
  ).nullish(),
});

const ProjectCustomizationSettings = z.looseObject({
  "identities": z.array(ProjectCustomizationManagedIdentity).describe(
    "The identities that can to be used in customization scenarios; e.g., to clone a repository.",
  ).nullish(),
  "userCustomizationsEnableStatus": z.string().describe(
    "Indicates whether user customizations are enabled.",
  ).nullish(),
});

const DevBoxAutoDeleteSettings = z.looseObject({
  "deleteMode": z.string().describe(
    "Indicates the delete mode for Dev Boxes within this project.",
  ).nullish(),
  "inactiveThreshold": z.string().describe(
    "ISO8601 duration required for the dev box to not be inactive prior to it being scheduled for deletion.  ISO8601 format PT[n]H[n]M[n]S.",
  ).nullish(),
  "gracePeriod": z.string().describe(
    "ISO8601 duration required for the dev box to be marked for deletion prior to it being deleted. ISO8601 format PT[n]H[n]M[n]S.",
  ).nullish(),
});

const DevBoxScheduleDeleteSettings = z.looseObject({
  "deleteMode": z.string().describe(
    "Indicates the delete mode for Dev Boxes within this project.",
  ).nullish(),
  "inactiveThreshold": z.string().describe(
    "ISO8601 duration required for the dev box to not be inactive prior to it being scheduled for deletion.  ISO8601 format PT[n]H[n]M[n]S.",
  ).nullish(),
  "gracePeriod": z.string().describe(
    "ISO8601 duration required for the dev box to be marked for deletion prior to it being deleted. ISO8601 format PT[n]H[n]M[n]S.",
  ).nullish(),
  "cancelOnConnectEnableStatus": z.string().describe(
    "Indicates whether scheduled deletion should be canceled when a user connects to the dev box.",
  ).nullish(),
});

const AzureAiServicesSettings = z.looseObject({
  "azureAiServicesMode": z.string().describe(
    "The property indicates whether Azure AI services is enabled.",
  ).nullish(),
});

const ServerlessGpuSessionsSettings = z.looseObject({
  "serverlessGpuSessionsMode": z.string().describe(
    "The property indicates whether serverless GPU access is enabled on the project.",
  ).nullish(),
  "maxConcurrentSessionsPerProject": z.number().int().describe(
    "When specified, limits the maximum number of concurrent sessions across all pools in the project.",
  ).nullish(),
});

const WorkspaceStorageSettings = z.looseObject({
  "workspaceStorageMode": z.string().describe(
    "Indicates whether workspace storage is enabled.",
  ).nullish(),
});

const AssignedGroup = z.looseObject({
  "objectId": z.string().describe("The Entra group object ID (GUID).")
    .nullish(),
  "scope": z.string().describe("The scope of the assignment.").nullish(),
});

const ProjectProperties = z.looseObject({
  "devCenterId": z.string().describe("Resource Id of an associated DevCenter.")
    .nullish(),
  "description": z.string().describe("Description of the project.").nullish(),
  "maxDevBoxesPerUser": z.number().int().describe(
    "When specified, limits the maximum number of Dev Boxes a single user can create across all pools in the project. This will have no effect on existing Dev Boxes when reduced.",
  ).nullish(),
  "displayName": z.string().describe("The display name of the project.")
    .nullish(),
  "catalogSettings": ProjectCatalogSettings.describe(
    "Settings to be used when associating a project with a catalog.",
  ).nullish(),
  "customizationSettings": ProjectCustomizationSettings.describe(
    "Settings to be used for customizations.",
  ).nullish(),
  "devBoxAutoDeleteSettings": DevBoxAutoDeleteSettings.describe(
    "Dev Box Auto Delete settings.",
  ).nullish(),
  "devBoxScheduleDeleteSettings": DevBoxScheduleDeleteSettings.describe(
    "Dev Box Schedule Delete settings.",
  ).nullish(),
  "azureAiServicesSettings": AzureAiServicesSettings.describe(
    "Indicates whether Azure AI services are enabled for a project.",
  ).nullish(),
  "serverlessGpuSessionsSettings": ServerlessGpuSessionsSettings.describe(
    "Settings to be used for serverless GPU.",
  ).nullish(),
  "workspaceStorageSettings": WorkspaceStorageSettings.describe(
    "Settings to be used for workspace storage.",
  ).nullish(),
  "assignedGroups": z.array(AssignedGroup).describe(
    "List of Entra ID group assignments associated with this project.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the resource.",
  ).nullish(),
  "devCenterUri": z.string().describe(
    "The URI of the Dev Center resource this project is associated with.",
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
    "The type of managed identity assigned to this resource.",
  ).nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentity.nullable().nullable(),
  ).describe("The identities assigned to this resource by the user.").nullish(),
});

const Project = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the project.").nullish(),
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
  "properties": ProjectProperties.describe("Properties of a project.")
    .nullish(),
  "identity": ManagedServiceIdentity.describe("Managed identity properties.")
    .nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": ProjectPropertiesCreate.nullish(),
  "identity": ManagedServiceIdentityCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": ProjectUpdatePropertiesUpdate.nullish(),
  "identity": ManagedServiceIdentityUpdate.nullish(),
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
    "Name of the project (path parameter projectName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": z.object({
    "devCenterId": z.string().describe(
      "Resource Id of an associated DevCenter.",
    ).nullish(),
    "description": z.string().describe("Description of the project.").nullish(),
    "maxDevBoxesPerUser": z.number().int().describe(
      "When specified, limits the maximum number of Dev Boxes a single user can create across all pools in the project. This will have no effect on existing Dev Boxes when reduced.",
    ).nullish(),
    "displayName": z.string().describe("The display name of the project.")
      .nullish(),
    "catalogSettings": ProjectCatalogSettingsInput.describe(
      "Settings to be used when associating a project with a catalog.",
    ).nullish(),
    "customizationSettings": ProjectCustomizationSettingsInput.describe(
      "Settings to be used for customizations.",
    ).nullish(),
    "devBoxAutoDeleteSettings": DevBoxAutoDeleteSettingsInput.describe(
      "Dev Box Auto Delete settings.",
    ).nullish(),
    "devBoxScheduleDeleteSettings": DevBoxScheduleDeleteSettingsInput.describe(
      "Dev Box Schedule Delete settings.",
    ).nullish(),
    "azureAiServicesSettings": AzureAiServicesSettingsInput.describe(
      "Indicates whether Azure AI services are enabled for a project.",
    ).nullish(),
    "serverlessGpuSessionsSettings": ServerlessGpuSessionsSettingsInput
      .describe("Settings to be used for serverless GPU.").nullish(),
    "workspaceStorageSettings": WorkspaceStorageSettingsInput.describe(
      "Settings to be used for workspace storage.",
    ).nullish(),
    "assignedGroups": z.array(AssignedGroupInput).describe(
      "List of Entra ID group assignments associated with this project.",
    ).nullish(),
  }).describe("Properties of a project.").nullish(),
  "identity": ManagedServiceIdentityInput.describe(
    "Managed identity properties.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.DevCenter/projects. Registered at `@swamp/azure/devcenter/project`. */
export const model = {
  type: "@swamp/azure/devcenter/project",
  version: "2026.12.17.1",
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description: "Microsoft.DevCenter/projects as last read from Azure",
      schema: Project,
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
      description: "A project found by list, named from its ARM ID",
      schema: Project,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the project, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets a specific project.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the project is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Partially updates a project.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes a project resource.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List project resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
      arguments: z.object({
        listOperation: z.enum(["listByResourceGroup", "listBySubscription"])
          .default("listByResourceGroup")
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
    "getInheritedSettings": {
      description: "Gets applicable inherited settings for this project.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getInheritedSettings"],
          "getInheritedSettings",
          args,
          false,
        ),
    },
    "listByProject": {
      description: "Lists SKUs available to the project.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listByProject"],
          "listByProject",
          args,
          false,
        ),
    },
  },
};
