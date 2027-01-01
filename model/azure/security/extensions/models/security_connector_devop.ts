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

// Auto-generated extension model for @swamp/azure/security/security-connector-devop
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Security/securityConnectors/devops.
 *
 * DevOps Configuration resource.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Security/securityConnectors/{securityConnectorName}/devops/default",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-11-01-preview",
      "2025-03-01",
      "2024-05-15-preview",
      "2024-04-01",
      "2023-09-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Security/securityConnectors/{securityConnectorName}/devops/default",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-11-01-preview",
      "2025-03-01",
      "2024-05-15-preview",
      "2024-04-01",
      "2023-09-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Security/securityConnectors/{securityConnectorName}/devops/default",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-11-01-preview",
      "2025-03-01",
      "2024-05-15-preview",
      "2024-04-01",
      "2023-09-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Security/securityConnectors/{securityConnectorName}/devops/default",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2025-11-01-preview",
      "2025-03-01",
      "2024-05-15-preview",
      "2024-04-01",
      "2023-09-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Security/securityConnectors/{securityConnectorName}/devops",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-11-01-preview",
      "2025-03-01",
      "2024-05-15-preview",
      "2024-04-01",
      "2023-09-01-preview",
    ],
  },
  "listAvailable": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Security/securityConnectors/{securityConnectorName}/devops/default/listAvailableAzureDevOpsOrgs",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-11-01-preview",
      "2025-03-01",
      "2024-05-15-preview",
      "2024-04-01",
      "2023-09-01-preview",
    ],
  },
  "gitHubOwnersListAvailable": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Security/securityConnectors/{securityConnectorName}/devops/default/listAvailableGitHubOwners",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-11-01-preview",
      "2025-03-01",
      "2024-05-15-preview",
      "2024-04-01",
      "2023-09-01-preview",
    ],
  },
  "gitLabGroupsListAvailable": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Security/securityConnectors/{securityConnectorName}/devops/default/listAvailableGitLabGroups",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-11-01-preview",
      "2025-03-01",
      "2024-05-15-preview",
      "2024-04-01",
      "2023-09-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Security",
    "resourceType": "securityConnectors/devops",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Security/securityConnectors/{securityConnectorName}/devops/default",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "securityConnectorName": "securityConnectorName",
    },
    "knownApiVersions": [
      "2025-11-01-preview",
      "2025-03-01",
      "2024-05-15-preview",
      "2024-04-01",
      "2023-09-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2026-01-01",
        null,
      ],
      [
        "properties",
        "2024-04-01",
        null,
      ],
      [
        "properties.authorization",
        "2024-04-01",
        null,
      ],
      [
        "properties.authorization.code",
        "2024-04-01",
        null,
      ],
      [
        "properties.autoDiscovery",
        "2024-04-01",
        null,
      ],
      [
        "properties.topLevelInventoryList",
        "2024-04-01",
        null,
      ],
      [
        "properties.agentlessConfiguration",
        "2025-03-01",
        null,
      ],
      [
        "properties.agentlessConfiguration.agentlessEnabled",
        "2025-03-01",
        null,
      ],
      [
        "properties.agentlessConfiguration.agentlessAutoDiscovery",
        "2025-03-01",
        null,
      ],
      [
        "properties.agentlessConfiguration.scanners",
        "2025-03-01",
        null,
      ],
      [
        "properties.agentlessConfiguration.inventoryListType",
        "2025-03-01",
        null,
      ],
      [
        "properties.agentlessConfiguration.inventoryList",
        "2025-03-01",
        null,
      ],
      [
        "properties.agentlessConfiguration.inventoryList[].inventoryKind",
        "2025-03-01",
        null,
      ],
      [
        "properties.agentlessConfiguration.inventoryList[].value",
        "2025-03-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const AuthorizationInput = z.object({
  "code": z.string().meta({ sensitive: true }).describe(
    "Gets or sets one-time OAuth code to exchange for refresh and access tokens.\n\nOnly used during PUT/PATCH operations. The secret is cleared during GET.",
  ).nullish(),
});

const InventoryListInput = z.object({
  "inventoryKind": z.string().describe(
    "Types for inventory kind. Known values: AzureDevOpsOrganization, AzureDevOpsProject, AzureDevOpsRepository, GitHubOwner, GitHubRepository.",
  ).nullish(),
  "value": z.string().describe("Gets or sets the value for inventory type.")
    .nullish(),
});

const AgentlessConfigurationInput = z.object({
  "agentlessEnabled": z.string().describe(
    "Agentless Enablement states. Known values: Disabled, Enabled, NotApplicable.",
  ).nullish(),
  "agentlessAutoDiscovery": z.string().describe(
    "AutoDiscovery states. Known values: Disabled, Enabled, NotApplicable.",
  ).nullish(),
  "scanners": z.array(z.string()).describe(
    "Gets or sets the scanners for the connector.",
  ).nullish(),
  "inventoryListType": z.string().describe(
    "Types for inventory list. Known values: Inclusion, Exclusion.",
  ).nullish(),
  "inventoryList": z.array(InventoryListInput).describe(
    "Gets or sets the inventory list for inclusion or exclusion from Agentless.\nWill be ignored if agentless auto-discovery is enabled.",
  ).nullish(),
});

const DevOpsConfigurationPropertiesInput = z.object({
  "authorization": AuthorizationInput.describe("Authorization payload.")
    .nullish(),
  "autoDiscovery": z.string().describe(
    "AutoDiscovery states. Known values: Disabled, Enabled, NotApplicable.",
  ).nullish(),
  "topLevelInventoryList": z.array(z.string()).describe(
    "List of top-level inventory to select when AutoDiscovery is disabled.\nThis field is ignored when AutoDiscovery is enabled.",
  ).nullish(),
  "agentlessConfiguration": AgentlessConfigurationInput.describe(
    "Details about Agentless configuration.",
  ).nullish(),
});

const AuthorizationCreate: z.ZodType = z.object({
  "code": z.string().nullish(),
});

const InventoryListCreate: z.ZodType = z.object({
  "inventoryKind": z.string().nullish(),
  "value": z.string().nullish(),
});

const AgentlessConfigurationCreate: z.ZodType = z.object({
  "agentlessEnabled": z.string().nullish(),
  "agentlessAutoDiscovery": z.string().nullish(),
  "scanners": z.array(z.string()).nullish(),
  "inventoryListType": z.string().nullish(),
  "inventoryList": z.array(InventoryListCreate).nullish(),
});

const DevOpsConfigurationPropertiesCreate: z.ZodType = z.object({
  "authorization": AuthorizationCreate.nullish(),
  "autoDiscovery": z.string().nullish(),
  "topLevelInventoryList": z.array(z.string()).nullish(),
  "agentlessConfiguration": AgentlessConfigurationCreate.nullish(),
});

const AuthorizationUpdate: z.ZodType = z.object({
  "code": z.string().nullish(),
});

const InventoryListUpdate: z.ZodType = z.object({
  "inventoryKind": z.string().nullish(),
  "value": z.string().nullish(),
});

const AgentlessConfigurationUpdate: z.ZodType = z.object({
  "agentlessEnabled": z.string().nullish(),
  "agentlessAutoDiscovery": z.string().nullish(),
  "scanners": z.array(z.string()).nullish(),
  "inventoryListType": z.string().nullish(),
  "inventoryList": z.array(InventoryListUpdate).nullish(),
});

const DevOpsConfigurationPropertiesUpdate: z.ZodType = z.object({
  "authorization": AuthorizationUpdate.nullish(),
  "autoDiscovery": z.string().nullish(),
  "topLevelInventoryList": z.array(z.string()).nullish(),
  "agentlessConfiguration": AgentlessConfigurationUpdate.nullish(),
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

const Authorization = z.looseObject({
  "code": z.string().meta({ sensitive: true }).describe(
    "Gets or sets one-time OAuth code to exchange for refresh and access tokens.\n\nOnly used during PUT/PATCH operations. The secret is cleared during GET.",
  ).nullish(),
});

const DevOpsCapability = z.looseObject({
  "name": z.string().describe("Gets the name of the DevOps capability.")
    .nullish(),
  "value": z.string().describe("Gets the value of the DevOps capability.")
    .nullish(),
});

const InventoryList = z.looseObject({
  "inventoryKind": z.string().describe("Types for inventory kind.").nullish(),
  "value": z.string().describe("Gets or sets the value for inventory type.")
    .nullish(),
});

const AgentlessConfiguration = z.looseObject({
  "agentlessEnabled": z.string().describe("Agentless Enablement states.")
    .nullish(),
  "agentlessAutoDiscovery": z.string().describe("AutoDiscovery states.")
    .nullish(),
  "scanners": z.array(z.string()).describe(
    "Gets or sets the scanners for the connector.",
  ).nullish(),
  "inventoryListType": z.string().describe("Types for inventory list.")
    .nullish(),
  "inventoryList": z.array(InventoryList).describe(
    "Gets or sets the inventory list for inclusion or exclusion from Agentless.\nWill be ignored if agentless auto-discovery is enabled.",
  ).nullish(),
});

const DevOpsConfigurationProperties = z.looseObject({
  "provisioningStatusMessage": z.string().describe(
    "Gets the resource status message.",
  ).nullish(),
  "provisioningStatusUpdateTimeUtc": z.string().describe(
    "Gets the time when resource was last checked.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the resource.\n\nPending - Provisioning pending.\nFailed - Provisioning failed.\nSucceeded - Successful provisioning.\nCanceled - Provisioning canceled.\nPendingDeletion - Deletion pending.\nDeletionSuccess - Deletion successful.\nDeletionFailure - Deletion failure.",
  ).nullish(),
  "authorization": Authorization.describe("Authorization payload.").nullish(),
  "autoDiscovery": z.string().describe("AutoDiscovery states.").nullish(),
  "topLevelInventoryList": z.array(z.string()).describe(
    "List of top-level inventory to select when AutoDiscovery is disabled.\nThis field is ignored when AutoDiscovery is enabled.",
  ).nullish(),
  "capabilities": z.array(DevOpsCapability).describe(
    "List of capabilities assigned to the DevOps configuration during the discovery process.",
  ).nullish(),
  "agentlessConfiguration": AgentlessConfiguration.describe(
    "Details about Agentless configuration.",
  ).nullish(),
});

const DevOpsConfiguration = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": DevOpsConfigurationProperties.describe(
    "DevOps Configuration properties.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": DevOpsConfigurationPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": DevOpsConfigurationPropertiesUpdate.nullish(),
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
  "securityConnectorName": z.string().describe(
    "Path parameter securityConnectorName.",
  ).optional(),
  "properties": DevOpsConfigurationPropertiesInput.describe(
    "DevOps Configuration properties.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Security/securityConnectors/devops. Registered at `@swamp/azure/security/security-connector-devop`. */
export const model = {
  type: "@swamp/azure/security/security-connector-devop",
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
        "Microsoft.Security/securityConnectors/devops as last read from Azure",
      schema: DevOpsConfiguration,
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
        "A security-connector-devop found by list, named from its ARM ID",
      schema: DevOpsConfiguration,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the security-connector-devop, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets a DevOps Configuration.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the security-connector-devop is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Updates a DevOps Configuration.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes a DevOps Connector.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List security-connector-devop resources; each is stored as an item named from its ARM ID. Operations: list.",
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
    "listAvailable": {
      description:
        "Returns a list of all Azure DevOps organizations accessible by the user token consumed by the connector.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listAvailable"],
          "listAvailable",
          args,
          false,
        ),
    },
    "gitHubOwnersListAvailable": {
      description:
        "Returns a list of all GitHub owners accessible by the user token consumed by the connector.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["gitHubOwnersListAvailable"],
          "gitHubOwnersListAvailable",
          args,
          true,
        ),
    },
    "gitLabGroupsListAvailable": {
      description:
        "Returns a list of all GitLab groups accessible by the user token consumed by the connector.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["gitLabGroupsListAvailable"],
          "gitLabGroupsListAvailable",
          args,
          true,
        ),
    },
  },
};
