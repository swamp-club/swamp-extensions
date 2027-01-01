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

// Auto-generated extension model for @swamp/azure/splitio-experimentation/experimentation-workspace
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for SplitIO.Experimentation/experimentationWorkspaces.
 *
 * Get a ExperimentationWorkspace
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/SplitIO.Experimentation/experimentationWorkspaces/{workspaceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-07-01-preview",
      "2024-03-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/SplitIO.Experimentation/experimentationWorkspaces/{workspaceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-07-01-preview",
      "2024-03-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/SplitIO.Experimentation/experimentationWorkspaces/{workspaceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-07-01-preview",
      "2024-03-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/SplitIO.Experimentation/experimentationWorkspaces/{workspaceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2024-07-01-preview",
      "2024-03-01-preview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/SplitIO.Experimentation/experimentationWorkspaces",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-07-01-preview",
      "2024-03-01-preview",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/SplitIO.Experimentation/experimentationWorkspaces",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-07-01-preview",
      "2024-03-01-preview",
    ],
  },
  "exchangeToken": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/SplitIO.Experimentation/experimentationWorkspaces/{workspaceName}/dataPlaneApplications/{applicationId}/exchangeToken",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "token",
        "wire": "token",
      },
      {
        "arg": "resource",
        "wire": "resource",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-07-01-preview",
      "2024-03-01-preview",
    ],
    "pathArgs": {
      "applicationId": "applicationId",
    },
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "SplitIO.Experimentation",
    "resourceType": "experimentationWorkspaces",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/SplitIO.Experimentation/experimentationWorkspaces/{workspaceName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "workspaceName": "name",
    },
    "knownApiVersions": [
      "2024-07-01-preview",
      "2024-03-01-preview",
    ],
    "fieldVersions": [
      [
        "properties.accessPolicy.defaultRole",
        "2024-07-01-preview",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const UserAssignedIdentityInput = z.object({});

const AccessPolicyCreate: z.ZodType = z.object({
  "applicationId": z.string().nullish(),
  "defaultRole": z.string().nullish(),
});

const LogAnalyticsCreate: z.ZodType = z.object({
  "resourceId": z.string().nullish(),
  "storageAccountResourceId": z.string().nullish(),
  "enabled": z.boolean().nullish(),
});

const DataSourceCreate: z.ZodType = z.object({
  "logAnalytics": LogAnalyticsCreate.nullish(),
});

const ExperimentationWorkspacePropertiesCreate: z.ZodType = z.object({
  "accessPolicy": AccessPolicyCreate.nullish(),
  "dataSource": DataSourceCreate.nullish(),
});

const SkuCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "tier": z.string().nullish(),
  "size": z.string().nullish(),
  "family": z.string().nullish(),
  "capacity": z.number().int().nullish(),
});

const UserAssignedIdentityCreate: z.ZodType = z.object({});

const ManagedServiceIdentityCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityCreate.nullable(),
  ).nullish(),
});

const AccessPolicyUpdateUpdate: z.ZodType = z.object({
  "applicationId": z.string().nullish(),
  "defaultRole": z.string().nullish(),
});

const LogAnalyticsUpdateUpdate: z.ZodType = z.object({
  "resourceId": z.string().nullish(),
  "storageAccountResourceId": z.string().nullish(),
  "enabled": z.boolean().nullish(),
});

const DataSourceUpdateUpdate: z.ZodType = z.object({
  "logAnalytics": LogAnalyticsUpdateUpdate.nullish(),
});

const ExperimentationWorkspacePropertiesUpdateUpdate: z.ZodType = z.object({
  "accessPolicy": AccessPolicyUpdateUpdate.nullish(),
  "dataSource": DataSourceUpdateUpdate.nullish(),
});

const AzureResourceManagerCommonTypesSkuUpdateUpdate: z.ZodType = z.object({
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

const AccessPolicy = z.looseObject({
  "applicationId": z.string().describe(
    "Application id used for access to the experimentation workspace.",
  ).nullish(),
  "defaultRole": z.string().describe(
    "A default role given to a user calling the Split.IO data plane when the user has no assigned role.",
  ).nullish(),
  "dataPlaneEndpoint": z.string().describe(
    "Endpoint used for access to the experimentation workspace.",
  ).nullish(),
});

const LogAnalytics = z.looseObject({
  "resourceId": z.string().describe(
    "Resource id of the Log Analytics workspace.",
  ).nullish(),
  "storageAccountResourceId": z.string().describe(
    "Resource id of the storage account associated with the Log Analytics workspace.",
  ).nullish(),
  "enabled": z.boolean().describe(
    "Controls whether data flow from the configured Log Analytics workspace into the experimentation workspace is enabled.",
  ).nullish(),
});

const DataSource = z.looseObject({
  "logAnalytics": LogAnalytics.describe("Log Analytics data source.").nullish(),
});

const ExperimentationWorkspaceProperties = z.looseObject({
  "provisioningState": z.string().describe(
    "Provisioning state of the resource.",
  ).nullish(),
  "accessPolicy": AccessPolicy.describe(
    "Access policy for an experimentation workspace.",
  ).nullish(),
  "dataSource": DataSource.describe(
    "Data source that telemetry data required for experimentation will be retrieved from.",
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

const ExperimentationWorkspace = z.looseObject({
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
  "properties": ExperimentationWorkspaceProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
  "sku": Sku.describe("The SKU (Stock Keeping Unit) assigned to this resource.")
    .nullish(),
  "identity": ManagedServiceIdentity.describe(
    "The managed service identities assigned to this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": ExperimentationWorkspacePropertiesCreate.nullish(),
  "sku": SkuCreate.nullish(),
  "identity": ManagedServiceIdentityCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": ExperimentationWorkspacePropertiesUpdateUpdate.nullish(),
  "sku": AzureResourceManagerCommonTypesSkuUpdateUpdate.nullish(),
  "identity": AzureResourceManagerCommonTypesManagedServiceIdentityUpdateUpdate
    .nullish(),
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
    "Name of the experimentation-workspace (path parameter workspaceName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": z.object({
    "accessPolicy": z.object({
      "applicationId": z.string().describe(
        "Application id used for access to the experimentation workspace.",
      ).nullish(),
      "defaultRole": z.string().describe(
        "A default role given to a user calling the Split.IO data plane when the user has no assigned role. Known values: None, ExperimentationDataReader, ExperimentationDataOwner.",
      ).nullish(),
    }).describe("Access policy for an experimentation workspace.").nullish(),
    "dataSource": z.object({
      "logAnalytics": z.object({
        "resourceId": z.string().describe(
          "Resource id of the Log Analytics workspace.",
        ).nullish(),
        "storageAccountResourceId": z.string().describe(
          "Resource id of the storage account associated with the Log Analytics workspace.",
        ).nullish(),
        "enabled": z.boolean().describe(
          "Controls whether data flow from the configured Log Analytics workspace into the experimentation workspace is enabled.",
        ).nullish(),
      }).describe("Log Analytics data source.").nullish(),
    }).describe(
      "Data source that telemetry data required for experimentation will be retrieved from.",
    ).nullish(),
  }).describe("The resource-specific properties for this resource.").nullish(),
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
});

/** Swamp extension model for SplitIO.Experimentation/experimentationWorkspaces. Registered at `@swamp/azure/splitio-experimentation/experimentation-workspace`. */
export const model = {
  type: "@swamp/azure/splitio-experimentation/experimentation-workspace",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, name, tags, location, properties, sku, identity",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.21.1",
      description: "The shared library changed; the model itself is unchanged",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.21.2",
      description: "Methods added: exchangeToken",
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
        "SplitIO.Experimentation/experimentationWorkspaces as last read from Azure",
      schema: ExperimentationWorkspace,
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
        "A experimentation-workspace found by list, named from its ARM ID",
      schema: ExperimentationWorkspace,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
    secretResult: {
      description:
        "Response body of an action that can return secrets; stored in a vault",
      schema: z.looseObject({}),
      sensitiveOutput: true,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the experimentation-workspace, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a ExperimentationWorkspace",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the experimentation-workspace is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update a ExperimentationWorkspace",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete a ExperimentationWorkspace",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List experimentation-workspace resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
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
    "exchangeToken": {
      description:
        "The action to exchange Split.IO data plane authentication token.",
      arguments: z.object({
        "applicationId": z.string().describe("Path parameter applicationId."),
        "token": z.string().meta({ sensitive: true }).describe(
          "The bearer token that is used for exchanging Split.IO data plane authentication token.",
        ).nullish(),
        "resource": z.string().describe(
          "The application ID URI of Split.IO data plane authentication application.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["exchangeToken"],
          "exchangeToken",
          args,
          true,
          "secretResult",
        ),
    },
  },
};
