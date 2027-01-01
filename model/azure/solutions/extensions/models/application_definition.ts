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

// Auto-generated extension model for @swamp/azure/solutions/application-definition
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Solutions/applicationDefinitions.
 *
 * Gets the managed application definition.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Solutions/applicationDefinitions/{applicationDefinitionName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-12-01-preview",
      "2021-07-01",
      "2021-02-01-preview",
      "2020-08-21-preview",
      "2019-07-01",
      "2018-09-01-preview",
      "2018-06-01",
      "2018-03-01",
      "2018-02-01",
      "2017-12-01",
      "2017-09-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Solutions/applicationDefinitions/{applicationDefinitionName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-12-01-preview",
      "2021-07-01",
      "2021-02-01-preview",
      "2020-08-21-preview",
      "2019-07-01",
      "2018-09-01-preview",
      "2018-06-01",
      "2018-03-01",
      "2018-02-01",
      "2017-12-01",
      "2017-09-01",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Solutions/applicationDefinitions/{applicationDefinitionName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-12-01-preview",
      "2021-07-01",
      "2021-02-01-preview",
      "2020-08-21-preview",
      "2019-07-01",
      "2018-09-01-preview",
      "2018-06-01",
      "2018-03-01",
      "2018-02-01",
      "2017-12-01",
      "2017-09-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Solutions/applicationDefinitions/{applicationDefinitionName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2023-12-01-preview",
      "2021-07-01",
      "2021-02-01-preview",
      "2020-08-21-preview",
      "2019-07-01",
      "2018-09-01-preview",
      "2018-06-01",
      "2018-03-01",
      "2018-02-01",
      "2017-12-01",
      "2017-09-01",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Solutions/applicationDefinitions",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-12-01-preview",
      "2021-07-01",
      "2021-02-01-preview",
      "2020-08-21-preview",
      "2019-07-01",
      "2018-09-01-preview",
      "2018-06-01",
      "2018-03-01",
      "2018-02-01",
      "2017-12-01",
      "2017-09-01",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Solutions/applicationDefinitions",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-12-01-preview",
      "2021-07-01",
      "2021-02-01-preview",
      "2020-08-21-preview",
      "2019-07-01",
      "2018-09-01-preview",
      "2018-06-01",
      "2018-03-01",
      "2018-02-01",
      "2017-12-01",
      "2017-09-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Solutions",
    "resourceType": "applicationDefinitions",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Solutions/applicationDefinitions/{applicationDefinitionName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "applicationDefinitionName": "name",
    },
    "knownApiVersions": [
      "2023-12-01-preview",
      "2021-07-01",
      "2021-02-01-preview",
      "2020-08-21-preview",
      "2019-07-01",
      "2018-09-01-preview",
      "2018-06-01",
      "2018-03-01",
      "2018-02-01",
      "2017-12-01",
      "2017-09-01",
    ],
    "fieldVersions": [
      [
        "properties.storageAccountId",
        "2019-07-01",
        null,
      ],
      [
        "properties.notificationPolicy",
        "2019-07-01",
        null,
      ],
      [
        "properties.notificationPolicy.notificationEndpoints",
        "2019-07-01",
        null,
      ],
      [
        "properties.notificationPolicy.notificationEndpoints[].uri",
        "2019-07-01",
        null,
      ],
      [
        "properties.lockingPolicy",
        "2019-07-01",
        null,
      ],
      [
        "properties.lockingPolicy.allowedActions",
        "2019-07-01",
        null,
      ],
      [
        "properties.lockingPolicy.allowedDataActions",
        "2019-07-01",
        null,
      ],
      [
        "properties.deploymentPolicy",
        "2019-07-01",
        null,
      ],
      [
        "properties.deploymentPolicy.deploymentMode",
        "2019-07-01",
        null,
      ],
      [
        "properties.managementPolicy",
        "2019-07-01",
        null,
      ],
      [
        "properties.managementPolicy.mode",
        "2019-07-01",
        null,
      ],
      [
        "properties.policies",
        "2018-02-01",
        null,
      ],
      [
        "properties.policies[].name",
        "2018-02-01",
        null,
      ],
      [
        "properties.policies[].policyDefinitionId",
        "2018-02-01",
        null,
      ],
      [
        "properties.policies[].parameters",
        "2018-02-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const SkuInput = z.object({
  "name": z.string().describe("The SKU name."),
  "tier": z.string().describe("The SKU tier.").nullish(),
  "size": z.string().describe("The SKU size.").nullish(),
  "family": z.string().describe("The SKU family.").nullish(),
  "model": z.string().describe("The SKU model.").nullish(),
  "capacity": z.number().int().describe("The SKU capacity.").nullish(),
});

const ApplicationAuthorizationInput = z.object({
  "principalId": z.string().describe(
    "The provider's principal identifier. This is the identity that the provider will use to call ARM to manage the managed application resources.",
  ),
  "roleDefinitionId": z.string().describe(
    "The provider's role definition identifier. This role will define all the permissions that the provider must have on the managed application's container resource group. This role definition cannot have permission to delete the resource group.",
  ),
});

const ApplicationDefinitionArtifactInput = z.object({
  "name": z.string().describe(
    "The managed application definition artifact name. Known values: NotSpecified, ApplicationResourceTemplate, CreateUiDefinition, MainTemplateParameters.",
  ),
  "uri": z.string().describe(
    "The managed application definition artifact blob uri.",
  ),
  "type": z.enum(["NotSpecified", "Template", "Custom"]).describe(
    "The managed application definition artifact type.",
  ),
});

const ApplicationNotificationEndpointInput = z.object({
  "uri": z.string().describe(
    "The managed application notification endpoint uri.",
  ),
});

const ApplicationNotificationPolicyInput = z.object({
  "notificationEndpoints": z.array(ApplicationNotificationEndpointInput)
    .describe("The managed application notification endpoint."),
});

const ApplicationPackageLockingPolicyDefinitionInput = z.object({
  "allowedActions": z.array(z.string()).describe(
    "The deny assignment excluded actions.",
  ).nullish(),
  "allowedDataActions": z.array(z.string()).describe(
    "The deny assignment excluded data actions.",
  ).nullish(),
});

const ApplicationDeploymentPolicyInput = z.object({
  "deploymentMode": z.string().describe(
    "The managed application deployment mode. Known values: NotSpecified, Incremental, Complete.",
  ),
});

const ApplicationManagementPolicyInput = z.object({
  "mode": z.string().describe(
    "The managed application management mode. Known values: NotSpecified, Unmanaged, Managed.",
  ).nullish(),
});

const ApplicationPolicyInput = z.object({
  "name": z.string().describe("The policy name").nullish(),
  "policyDefinitionId": z.string().describe("The policy definition Id.")
    .nullish(),
  "parameters": z.string().describe("The policy parameters.").nullish(),
});

const ApplicationDefinitionPropertiesInput = z.object({
  "lockLevel": z.string().describe(
    "The managed application lock level. Known values: CanNotDelete, ReadOnly, None.",
  ),
  "displayName": z.string().describe(
    "The managed application definition display name.",
  ).nullish(),
  "isEnabled": z.boolean().describe(
    "A value indicating whether the package is enabled or not.",
  ).nullish(),
  "authorizations": z.array(ApplicationAuthorizationInput).describe(
    "The managed application provider authorizations.",
  ).nullish(),
  "artifacts": z.array(ApplicationDefinitionArtifactInput).describe(
    "The collection of managed application artifacts. The portal will use the files specified as artifacts to construct the user experience of creating a managed application from a managed application definition.",
  ).nullish(),
  "description": z.string().describe(
    "The managed application definition description.",
  ).nullish(),
  "packageFileUri": z.string().describe(
    "The managed application definition package file Uri. Use this element",
  ).nullish(),
  "storageAccountId": z.string().describe(
    "The storage account id for bring your own storage scenario.",
  ).nullish(),
  "mainTemplate": z.unknown().describe(
    "The inline main template json which has resources to be provisioned. It can be a JObject or well-formed JSON string.",
  ).nullish(),
  "createUiDefinition": z.unknown().describe(
    "The createUiDefinition json for the backing template with Microsoft.Solutions/applications resource. It can be a JObject or well-formed JSON string.",
  ).nullish(),
  "notificationPolicy": ApplicationNotificationPolicyInput.describe(
    "The managed application notification policy.",
  ).nullish(),
  "lockingPolicy": ApplicationPackageLockingPolicyDefinitionInput.describe(
    "The managed application locking policy.",
  ).nullish(),
  "deploymentPolicy": ApplicationDeploymentPolicyInput.describe(
    "The managed application deployment policy.",
  ).nullish(),
  "managementPolicy": ApplicationManagementPolicyInput.describe(
    "The managed application management policy that determines publisher's access to the managed resource group.",
  ).nullish(),
  "policies": z.array(ApplicationPolicyInput).describe(
    "The managed application provider policies.",
  ).nullish(),
});

const SkuCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "tier": z.string().nullish(),
  "size": z.string().nullish(),
  "family": z.string().nullish(),
  "model": z.string().nullish(),
  "capacity": z.number().int().nullish(),
});

const ApplicationAuthorizationCreate: z.ZodType = z.object({
  "principalId": z.string().nullish(),
  "roleDefinitionId": z.string().nullish(),
});

const ApplicationDefinitionArtifactCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "uri": z.string().nullish(),
  "type": z.string().nullish(),
});

const ApplicationNotificationEndpointCreate: z.ZodType = z.object({
  "uri": z.string().nullish(),
});

const ApplicationNotificationPolicyCreate: z.ZodType = z.object({
  "notificationEndpoints": z.array(ApplicationNotificationEndpointCreate)
    .nullish(),
});

const ApplicationPackageLockingPolicyDefinitionCreate: z.ZodType = z.object({
  "allowedActions": z.array(z.string()).nullish(),
  "allowedDataActions": z.array(z.string()).nullish(),
});

const ApplicationDeploymentPolicyCreate: z.ZodType = z.object({
  "deploymentMode": z.string().nullish(),
});

const ApplicationManagementPolicyCreate: z.ZodType = z.object({
  "mode": z.string().nullish(),
});

const ApplicationPolicyCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "policyDefinitionId": z.string().nullish(),
  "parameters": z.string().nullish(),
});

const ApplicationDefinitionPropertiesCreate: z.ZodType = z.object({
  "lockLevel": z.string().nullish(),
  "displayName": z.string().nullish(),
  "isEnabled": z.boolean().nullish(),
  "authorizations": z.array(ApplicationAuthorizationCreate).nullish(),
  "artifacts": z.array(ApplicationDefinitionArtifactCreate).nullish(),
  "description": z.string().nullish(),
  "packageFileUri": z.string().nullish(),
  "storageAccountId": z.string().nullish(),
  "mainTemplate": z.unknown().nullish(),
  "createUiDefinition": z.unknown().nullish(),
  "notificationPolicy": ApplicationNotificationPolicyCreate.nullish(),
  "lockingPolicy": ApplicationPackageLockingPolicyDefinitionCreate.nullish(),
  "deploymentPolicy": ApplicationDeploymentPolicyCreate.nullish(),
  "managementPolicy": ApplicationManagementPolicyCreate.nullish(),
  "policies": z.array(ApplicationPolicyCreate).nullish(),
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

const Sku = z.looseObject({
  "name": z.string().describe("The SKU name.").nullish(),
  "tier": z.string().describe("The SKU tier.").nullish(),
  "size": z.string().describe("The SKU size.").nullish(),
  "family": z.string().describe("The SKU family.").nullish(),
  "model": z.string().describe("The SKU model.").nullish(),
  "capacity": z.number().int().describe("The SKU capacity.").nullish(),
});

const ApplicationAuthorization = z.looseObject({
  "principalId": z.string().describe(
    "The provider's principal identifier. This is the identity that the provider will use to call ARM to manage the managed application resources.",
  ).nullish(),
  "roleDefinitionId": z.string().describe(
    "The provider's role definition identifier. This role will define all the permissions that the provider must have on the managed application's container resource group. This role definition cannot have permission to delete the resource group.",
  ).nullish(),
});

const ApplicationDefinitionArtifact = z.looseObject({
  "name": z.string().describe(
    "The managed application definition artifact name.",
  ).nullish(),
  "uri": z.string().describe(
    "The managed application definition artifact blob uri.",
  ).nullish(),
  "type": z.string().describe(
    "The managed application definition artifact type.",
  ).nullish(),
});

const ApplicationNotificationEndpoint = z.looseObject({
  "uri": z.string().describe(
    "The managed application notification endpoint uri.",
  ).nullish(),
});

const ApplicationNotificationPolicy = z.looseObject({
  "notificationEndpoints": z.array(ApplicationNotificationEndpoint).describe(
    "The managed application notification endpoint.",
  ).nullish(),
});

const ApplicationPackageLockingPolicyDefinition = z.looseObject({
  "allowedActions": z.array(z.string()).describe(
    "The deny assignment excluded actions.",
  ).nullish(),
  "allowedDataActions": z.array(z.string()).describe(
    "The deny assignment excluded data actions.",
  ).nullish(),
});

const ApplicationDeploymentPolicy = z.looseObject({
  "deploymentMode": z.string().describe(
    "The managed application deployment mode.",
  ).nullish(),
});

const ApplicationManagementPolicy = z.looseObject({
  "mode": z.string().describe("The managed application management mode.")
    .nullish(),
});

const ApplicationPolicy = z.looseObject({
  "name": z.string().describe("The policy name").nullish(),
  "policyDefinitionId": z.string().describe("The policy definition Id.")
    .nullish(),
  "parameters": z.string().describe("The policy parameters.").nullish(),
});

const ApplicationDefinitionProperties = z.looseObject({
  "lockLevel": z.string().describe("The managed application lock level.")
    .nullish(),
  "displayName": z.string().describe(
    "The managed application definition display name.",
  ).nullish(),
  "isEnabled": z.boolean().describe(
    "A value indicating whether the package is enabled or not.",
  ).nullish(),
  "authorizations": z.array(ApplicationAuthorization).describe(
    "The managed application provider authorizations.",
  ).nullish(),
  "artifacts": z.array(ApplicationDefinitionArtifact).describe(
    "The collection of managed application artifacts. The portal will use the files specified as artifacts to construct the user experience of creating a managed application from a managed application definition.",
  ).nullish(),
  "description": z.string().describe(
    "The managed application definition description.",
  ).nullish(),
  "packageFileUri": z.string().describe(
    "The managed application definition package file Uri. Use this element",
  ).nullish(),
  "storageAccountId": z.string().describe(
    "The storage account id for bring your own storage scenario.",
  ).nullish(),
  "mainTemplate": z.unknown().describe(
    "The inline main template json which has resources to be provisioned. It can be a JObject or well-formed JSON string.",
  ).nullish(),
  "createUiDefinition": z.unknown().describe(
    "The createUiDefinition json for the backing template with Microsoft.Solutions/applications resource. It can be a JObject or well-formed JSON string.",
  ).nullish(),
  "notificationPolicy": ApplicationNotificationPolicy.describe(
    "The managed application notification policy.",
  ).nullish(),
  "lockingPolicy": ApplicationPackageLockingPolicyDefinition.describe(
    "The managed application locking policy.",
  ).nullish(),
  "deploymentPolicy": ApplicationDeploymentPolicy.describe(
    "The managed application deployment policy.",
  ).nullish(),
  "managementPolicy": ApplicationManagementPolicy.describe(
    "The managed application management policy that determines publisher's access to the managed resource group.",
  ).nullish(),
  "policies": z.array(ApplicationPolicy).describe(
    "The managed application provider policies.",
  ).nullish(),
});

const ApplicationDefinition = z.looseObject({
  "id": z.string().describe("Resource ID").nullish(),
  "name": z.string().describe("Resource name").nullish(),
  "type": z.string().describe("Resource type").nullish(),
  "location": z.string().describe("Resource location").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags")
    .nullish(),
  "systemData": SystemData.describe(
    "Metadata pertaining to creation and last modification of the resource.",
  ).nullish(),
  "managedBy": z.string().describe(
    "ID of the resource that manages this resource.",
  ).nullish(),
  "sku": Sku.describe("The SKU of the resource.").nullish(),
  "properties": ApplicationDefinitionProperties.describe(
    "The managed application definition properties.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "location": z.string().nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "managedBy": z.string().nullish(),
  "sku": SkuCreate.nullish(),
  "properties": ApplicationDefinitionPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
});

const REQUIRED: string[] = ["properties"];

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
    "Name of the application-definition (path parameter applicationDefinitionName).",
  ).optional(),
  "location": z.string().describe("Resource location").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags")
    .nullish(),
  "managedBy": z.string().describe(
    "ID of the resource that manages this resource.",
  ).nullish(),
  "sku": SkuInput.describe("The SKU of the resource.").nullish(),
  "properties": ApplicationDefinitionPropertiesInput.describe(
    "The managed application definition properties.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Solutions/applicationDefinitions. Registered at `@swamp/azure/solutions/application-definition`. */
export const model = {
  type: "@swamp/azure/solutions/application-definition",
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
        "Microsoft.Solutions/applicationDefinitions as last read from Azure",
      schema: ApplicationDefinition,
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
        "A application-definition found by list, named from its ARM ID",
      schema: ApplicationDefinition,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the application-definition, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets the managed application definition.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the application-definition is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Updates the managed application definition.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes the managed application definition.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List application-definition resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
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
  },
};
