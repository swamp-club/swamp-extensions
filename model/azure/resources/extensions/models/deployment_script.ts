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

// Auto-generated extension model for @swamp/azure/resources/deployment-script
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Resources/deploymentScripts.
 *
 * Deployment script object.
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
      "/subscriptions/{subscriptionId}/resourcegroups/{resourceGroupName}/providers/Microsoft.Resources/deploymentScripts/{scriptName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-08-01",
      "2020-10-01",
      "2019-10-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourcegroups/{resourceGroupName}/providers/Microsoft.Resources/deploymentScripts/{scriptName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-08-01",
      "2020-10-01",
      "2019-10-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourcegroups/{resourceGroupName}/providers/Microsoft.Resources/deploymentScripts/{scriptName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-08-01",
      "2020-10-01",
      "2019-10-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourcegroups/{resourceGroupName}/providers/Microsoft.Resources/deploymentScripts/{scriptName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2023-08-01",
      "2020-10-01",
      "2019-10-01-preview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourcegroups/{resourceGroupName}/providers/Microsoft.Resources/deploymentScripts",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-08-01",
      "2020-10-01",
      "2019-10-01-preview",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Resources/deploymentScripts",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-08-01",
      "2020-10-01",
      "2019-10-01-preview",
    ],
  },
  "getLogs": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourcegroups/{resourceGroupName}/providers/Microsoft.Resources/deploymentScripts/{scriptName}/logs",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-08-01",
      "2020-10-01",
      "2019-10-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Resources",
    "resourceType": "deploymentScripts",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourcegroups/{resourceGroupName}/providers/Microsoft.Resources/deploymentScripts/{scriptName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "scriptName": "name",
    },
    "knownApiVersions": [
      "2023-08-01",
      "2020-10-01",
      "2019-10-01-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const UserAssignedIdentityInput = z.object({});

const ManagedServiceIdentityInput = z.object({
  "type": z.string().describe(
    "Type of the managed identity. Known values: UserAssigned.",
  ).nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityInput.nullable(),
  ).describe(
    "The list of user-assigned managed identities associated with the resource. Key is the Azure resource Id of the managed identity.",
  ).nullish(),
});

const EnvironmentVariableInput = z.object({
  "name": z.string().describe("The name of the environment variable."),
  "value": z.string().describe("The value of the environment variable.")
    .nullish(),
  "secureValue": z.string().describe(
    "The value of the secure environment variable.",
  ).nullish(),
});

const ContainerGroupSubnetIdInput = z.object({
  "id": z.string().describe("Resource ID of subnet."),
  "name": z.string().describe("Friendly name for the subnet.").nullish(),
});

const ContainerConfigurationInput = z.object({
  "containerGroupName": z.string().describe(
    "Container group name, if not specified then the name will get auto-generated. Not specifying a 'containerGroupName' indicates the system to generate a unique name which might end up flagging an Azure Policy as non-compliant. Use 'containerGroupName' when you have an Azure Policy that expects a specific naming convention or when you want to fully control the name. 'containerGroupName' property must be between 1 and 63 characters long, must contain only lowercase letters, numbers, and dashes and it cannot start or end with a dash and consecutive dashes are not allowed. To specify a 'containerGroupName', add the following object to properties: { \"containerSettings\": { \"containerGroupName\": \"contoso-container\" } }. If you do not want to specify a 'containerGroupName' then do not add 'containerSettings' property.",
  ).nullish(),
  "subnetIds": z.array(ContainerGroupSubnetIdInput).describe(
    "The subnet resource IDs for a container group.",
  ).nullish(),
});

const StorageAccountConfigurationInput = z.object({
  "storageAccountName": z.string().describe("The storage account name.")
    .nullish(),
  "storageAccountKey": z.string().describe("The storage account access key.")
    .nullish(),
});

const AzurePowerShellScriptPropertiesInput = z.object({
  "primaryScriptUri": z.string().describe(
    "Uri for the script. This is the entry point for the external script.",
  ).nullish(),
  "supportingScriptUris": z.array(z.string()).describe(
    "Supporting files for the external script.",
  ).nullish(),
  "scriptContent": z.string().describe("Script body.").nullish(),
  "arguments": z.string().describe(
    "Command line arguments to pass to the script. Arguments are separated by spaces. ex: -Name blue* -Location 'West US 2'",
  ).nullish(),
  "environmentVariables": z.array(EnvironmentVariableInput).describe(
    "The environment variables to pass over to the script.",
  ).nullish(),
  "forceUpdateTag": z.string().describe(
    "Gets or sets how the deployment script should be forced to execute even if the script resource has not changed. Can be current time stamp or a GUID.",
  ).nullish(),
  "retentionInterval": z.string().describe(
    "Interval for which the service retains the script resource after it reaches a terminal state. Resource will be deleted when this duration expires. Duration is based on ISO 8601 pattern (for example P1D means one day).",
  ),
  "timeout": z.string().describe(
    "Maximum allowed script execution time specified in ISO 8601 format. Default value is P1D",
  ).nullish(),
  "containerSettings": ContainerConfigurationInput.describe(
    "Container settings.",
  ).nullish(),
  "storageAccountSettings": StorageAccountConfigurationInput.describe(
    "Storage Account settings.",
  ).nullish(),
  "cleanupPreference": z.string().describe(
    "The clean up preference when the script execution gets in a terminal state. Default setting is 'Always'. Known values: Always, OnSuccess, OnExpiration.",
  ).nullish(),
  "azPowerShellVersion": z.string().describe(
    "Azure PowerShell module version to be used.",
  ),
});

const UserAssignedIdentityCreate: z.ZodType = z.object({});

const ManagedServiceIdentityCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityCreate.nullable(),
  ).nullish(),
});

const EnvironmentVariableCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "value": z.string().nullish(),
  "secureValue": z.string().nullish(),
});

const ContainerGroupSubnetIdCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "name": z.string().nullish(),
});

const ContainerConfigurationCreate: z.ZodType = z.object({
  "containerGroupName": z.string().nullish(),
  "subnetIds": z.array(ContainerGroupSubnetIdCreate).nullish(),
});

const StorageAccountConfigurationCreate: z.ZodType = z.object({
  "storageAccountName": z.string().nullish(),
  "storageAccountKey": z.string().nullish(),
});

const AzurePowerShellScriptPropertiesCreate: z.ZodType = z.object({
  "primaryScriptUri": z.string().nullish(),
  "supportingScriptUris": z.array(z.string()).nullish(),
  "scriptContent": z.string().nullish(),
  "arguments": z.string().nullish(),
  "environmentVariables": z.array(EnvironmentVariableCreate).nullish(),
  "forceUpdateTag": z.string().nullish(),
  "retentionInterval": z.string().nullish(),
  "timeout": z.string().nullish(),
  "containerSettings": ContainerConfigurationCreate.nullish(),
  "storageAccountSettings": StorageAccountConfigurationCreate.nullish(),
  "cleanupPreference": z.string().nullish(),
  "azPowerShellVersion": z.string().nullish(),
});

const AzureCliScriptPropertiesCreate: z.ZodType = z.object({
  "primaryScriptUri": z.string().nullish(),
  "supportingScriptUris": z.array(z.string()).nullish(),
  "scriptContent": z.string().nullish(),
  "arguments": z.string().nullish(),
  "environmentVariables": z.array(EnvironmentVariableCreate).nullish(),
  "forceUpdateTag": z.string().nullish(),
  "retentionInterval": z.string().nullish(),
  "timeout": z.string().nullish(),
  "containerSettings": ContainerConfigurationCreate.nullish(),
  "storageAccountSettings": StorageAccountConfigurationCreate.nullish(),
  "cleanupPreference": z.string().nullish(),
  "azCliVersion": z.string().nullish(),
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

const UserAssignedIdentity = z.looseObject({
  "principalId": z.string().describe(
    "Azure Active Directory principal ID associated with this identity.",
  ).nullish(),
  "clientId": z.string().describe(
    "Client App Id associated with this identity.",
  ).nullish(),
});

const ManagedServiceIdentity = z.looseObject({
  "type": z.string().describe("Type of the managed identity.").nullish(),
  "tenantId": z.string().describe("The tenant id of the managed identity.")
    .nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentity.nullable(),
  ).describe(
    "The list of user-assigned managed identities associated with the resource. Key is the Azure resource Id of the managed identity.",
  ).nullish(),
});

const DeploymentScript = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Name of the deployment script.").nullish(),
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
  "kind": z.string().describe("Type of the script.").nullish(),
  "identity": ManagedServiceIdentity.describe(
    "Optional property. Managed identity to be used for this deployment script. Currently, only user-assigned MSI is supported.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.union([
  z.object({
    "tags": z.record(z.string(), z.string().nullable()).nullish(),
    "location": z.string().nullish(),
    "kind": z.literal("AzurePowerShell"),
    "identity": ManagedServiceIdentityCreate.nullish(),
    "properties": AzurePowerShellScriptPropertiesCreate.nullish(),
  }),
  z.object({
    "tags": z.record(z.string(), z.string().nullable()).nullish(),
    "location": z.string().nullish(),
    "kind": z.literal("AzureCLI"),
    "identity": ManagedServiceIdentityCreate.nullish(),
    "properties": AzureCliScriptPropertiesCreate.nullish(),
  }),
  z.object({
    "tags": z.record(z.string(), z.string().nullable()).nullish(),
    "location": z.string().nullish(),
    "kind": z.string().nullish(),
    "identity": ManagedServiceIdentityCreate.nullish(),
  }),
]);

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
});

const REQUIRED: string[] = ["location", "kind"];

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
    "Name of the deployment-script (path parameter scriptName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "kind": z.union([
    z.string(),
    z.literal("AzurePowerShell"),
    z.literal("AzureCLI"),
  ]).describe("Type of the script. Known values: AzurePowerShell, AzureCLI.")
    .nullish(),
  "identity": ManagedServiceIdentityInput.describe(
    "Optional property. Managed identity to be used for this deployment script. Currently, only user-assigned MSI is supported.",
  ).nullish(),
  "properties": z.object({
    "primaryScriptUri": z.string().describe(
      "Uri for the script. This is the entry point for the external script.",
    ).nullish(),
    "supportingScriptUris": z.array(z.string()).describe(
      "Supporting files for the external script.",
    ).nullish(),
    "scriptContent": z.string().describe("Script body.").nullish(),
    "arguments": z.string().describe(
      "Command line arguments to pass to the script. Arguments are separated by spaces. ex: -Name blue* -Location 'West US 2'",
    ).nullish(),
    "environmentVariables": z.array(EnvironmentVariableInput).describe(
      "The environment variables to pass over to the script.",
    ).nullish(),
    "forceUpdateTag": z.string().describe(
      "Gets or sets how the deployment script should be forced to execute even if the script resource has not changed. Can be current time stamp or a GUID.",
    ).nullish(),
    "retentionInterval": z.string().describe(
      "Interval for which the service retains the script resource after it reaches a terminal state. Resource will be deleted when this duration expires. Duration is based on ISO 8601 pattern (for example P1D means one day).",
    ).nullish(),
    "timeout": z.string().describe(
      "Maximum allowed script execution time specified in ISO 8601 format. Default value is P1D",
    ).nullish(),
    "containerSettings": ContainerConfigurationInput.describe(
      "Container settings.",
    ).nullish(),
    "storageAccountSettings": StorageAccountConfigurationInput.describe(
      "Storage Account settings.",
    ).nullish(),
    "cleanupPreference": z.string().describe(
      "The clean up preference when the script execution gets in a terminal state. Default setting is 'Always'. Known values: Always, OnSuccess, OnExpiration.",
    ).nullish(),
    "azPowerShellVersion": z.string().describe(
      "Azure PowerShell module version to be used.",
    ).nullish(),
    "azCliVersion": z.string().describe("Azure CLI module version to be used.")
      .nullish(),
  }).describe("Properties of the Azure PowerShell script object.").nullish(),
});

/** Swamp extension model for Microsoft.Resources/deploymentScripts. Registered at `@swamp/azure/resources/deployment-script`. */
export const model = {
  type: "@swamp/azure/resources/deployment-script",
  version: "2026.12.17.1",
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description:
        "Microsoft.Resources/deploymentScripts as last read from Azure",
      schema: DeploymentScript,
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
      description: "A deployment-script found by list, named from its ARM ID",
      schema: DeploymentScript,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the deployment-script, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets a deployment script with a given name.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the deployment-script is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Updates deployment script tags with specified values.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description:
        "Deletes a deployment script. When operation completes, status code 200 returned without content.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List deployment-script resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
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
    "getLogs": {
      description:
        "Gets deployment script logs for a given deployment script name.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["getLogs"], "getLogs", args, false),
    },
  },
};
