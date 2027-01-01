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

// Auto-generated extension model for @swamp/azure/cognitiveservices/account-project-workbench
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.CognitiveServices/accounts/projects/workbenches.
 *
 * Workbench resource under a Cognitive Services project.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.CognitiveServices/accounts/{accountName}/projects/{projectName}/workbenches/{workbenchName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-15-preview",
      "2026-09-15-preview",
      "2026-07-15-preview",
      "2026-05-15-preview",
      "2026-03-15-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.CognitiveServices/accounts/{accountName}/projects/{projectName}/workbenches/{workbenchName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-15-preview",
      "2026-09-15-preview",
      "2026-07-15-preview",
      "2026-05-15-preview",
      "2026-03-15-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.CognitiveServices/accounts/{accountName}/projects/{projectName}/workbenches/{workbenchName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-15-preview",
      "2026-09-15-preview",
      "2026-07-15-preview",
      "2026-05-15-preview",
      "2026-03-15-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.CognitiveServices/accounts/{accountName}/projects/{projectName}/workbenches/{workbenchName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-11-15-preview",
      "2026-09-15-preview",
      "2026-07-15-preview",
      "2026-05-15-preview",
      "2026-03-15-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.CognitiveServices/accounts/{accountName}/projects/{projectName}/workbenches",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-15-preview",
      "2026-09-15-preview",
      "2026-07-15-preview",
      "2026-05-15-preview",
      "2026-03-15-preview",
    ],
  },
  "start": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.CognitiveServices/accounts/{accountName}/projects/{projectName}/workbenches/{workbenchName}/start",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-11-15-preview",
      "2026-09-15-preview",
      "2026-07-15-preview",
      "2026-05-15-preview",
      "2026-03-15-preview",
    ],
  },
  "stop": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.CognitiveServices/accounts/{accountName}/projects/{projectName}/workbenches/{workbenchName}/stop",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-11-15-preview",
      "2026-09-15-preview",
      "2026-07-15-preview",
      "2026-05-15-preview",
      "2026-03-15-preview",
    ],
  },
  "restart": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.CognitiveServices/accounts/{accountName}/projects/{projectName}/workbenches/{workbenchName}/restart",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-11-15-preview",
      "2026-09-15-preview",
      "2026-07-15-preview",
      "2026-05-15-preview",
      "2026-03-15-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.CognitiveServices",
    "resourceType": "accounts/projects/workbenches",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.CognitiveServices/accounts/{accountName}/projects/{projectName}/workbenches/{workbenchName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "accountName": "accountName",
      "projectName": "projectName",
      "workbenchName": "name",
    },
    "knownApiVersions": [
      "2026-11-15-preview",
      "2026-09-15-preview",
      "2026-07-15-preview",
      "2026-05-15-preview",
      "2026-03-15-preview",
    ],
    "fieldVersions": [
      [
        "properties.targetClusterIdLegacy",
        null,
        "2026-11-01",
      ],
      [
        "properties.targetClusterId",
        "2026-09-15-preview",
        null,
      ],
      [
        "properties.imageLinkLegacy",
        null,
        "2026-11-01",
      ],
      [
        "properties.imageLink",
        "2026-09-15-preview",
        null,
      ],
      [
        "properties.instanceType",
        "2026-09-15-preview",
        null,
      ],
      [
        "properties.gpuCount",
        "2026-09-15-preview",
        null,
      ],
      [
        "properties.datasetIdLegacy",
        null,
        "2026-11-01",
      ],
      [
        "properties.datasetId",
        "2026-09-15-preview",
        null,
      ],
      [
        "properties.sshSettingsLegacy",
        null,
        "2026-11-01",
      ],
      [
        "properties.sshSettings",
        "2026-09-15-preview",
        null,
      ],
      [
        "location",
        null,
        "2026-11-01",
      ],
      [
        "tagsLegacy",
        null,
        "2026-11-01",
      ],
    ],
  },
  read: OPS.get,
};

const SshSettingsInput: z.ZodType = z.object({
  "sshPublicKey": z.string().describe(
    "The SSH public key for authenticating to the compute instance.",
  ).nullish(),
  "adminEnabled": z.boolean().describe("Whether SSH admin access is enabled.")
    .nullish(),
});

const WorkbenchPropertiesInput: z.ZodType = z.object({
  "targetClusterIdLegacy": z.string().describe(
    "ARM resource ID of the parent cluster that hosts this workbench.",
  ),
  "targetClusterId": z.string().describe(
    "Resource ID of the Foundry Compute or virtual cluster that hosts this workbench. Changing the cluster requires the workbench to be stopped.",
  ),
  "imageLinkLegacy": z.string().describe(
    "Container image URI (e.g., MCR or ACR image path) for the workbench.",
  ),
  "imageLink": z.string().describe(
    "Container image URI (e.g., MCR or ACR image path) for the workbench. Immutable after creation. Set at create; cannot change.",
  ),
  "instanceType": z.string().describe(
    "For virtual clusters, an exact Singularity instance type or a full-node Azure VM size. If omitted on creation, defaults to Singularity.D4_v3. Foundry Compute ignores this override and uses the pool configuration. Changing the instance type requires the workbench to be stopped.",
  ).nullish(),
  "gpuCount": z.number().int().describe(
    "GPU count for GPU pools or vCPU count for CPU pools. Must be 1, 2, 4, 8, or a positive multiple of 8. A full-node Azure VM size permits partition selection; omission uses the full node. For an exact Singularity instance type, a supplied count must match that type; the Singularity.D4_v3 fallback accepts 4.",
  ).nullish(),
  "idleTimeBeforeShutdown": z.string().describe(
    "ISO 8601 duration before the idle workbench is automatically shut down (e.g., 'PT30M').",
  ).nullish(),
  "datasetIdLegacy": z.string().describe(
    "The dataset ID to mount for the workbench.",
  ).nullish(),
  "datasetId": z.string().describe(
    "The dataset ID to mount for the workbench. Set only during creation. Set at create; cannot change.",
  ).nullish(),
  "sshSettingsLegacy": SshSettingsInput.describe(
    "SSH configuration for remote access to the workbench.",
  ).nullish(),
  "sshSettings": SshSettingsInput.describe(
    "SSH configuration for remote access to the workbench. Set only during creation. Set at create; cannot change.",
  ).nullish(),
});

const UserAssignedIdentityInput: z.ZodType = z.object({});

const IdentityInput: z.ZodType = z.object({
  "type": z.enum([
    "None",
    "SystemAssigned",
    "UserAssigned",
    "SystemAssigned, UserAssigned",
  ]).describe("The identity type.").nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityInput.nullable(),
  ).describe(
    "The list of user assigned identities associated with the resource. The user identity dictionary key references will be ARM resource ids in the form: '/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedIdentity/userAssignedIdentities/{identityName}",
  ).nullish(),
});

const SshSettingsCreate: z.ZodType = z.object({
  "sshPublicKey": z.string().nullish(),
  "adminEnabled": z.boolean().nullish(),
});

const WorkbenchPropertiesCreate: z.ZodType = z.object({
  "targetClusterIdLegacy": z.string().nullish(),
  "targetClusterId": z.string().nullish(),
  "imageLinkLegacy": z.string().nullish(),
  "imageLink": z.string().nullish(),
  "instanceType": z.string().nullish(),
  "gpuCount": z.number().int().nullish(),
  "idleTimeBeforeShutdown": z.string().nullish(),
  "datasetIdLegacy": z.string().nullish(),
  "datasetId": z.string().nullish(),
  "sshSettingsLegacy": SshSettingsCreate.nullish(),
  "sshSettings": SshSettingsCreate.nullish(),
});

const UserAssignedIdentityCreate: z.ZodType = z.object({});

const IdentityCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityCreate.nullable(),
  ).nullish(),
});

const SshSettingsUpdate: z.ZodType = z.object({
  "sshPublicKey": z.string().nullish(),
  "adminEnabled": z.boolean().nullish(),
});

const WorkbenchPropertiesUpdate: z.ZodType = z.object({
  "targetClusterIdLegacy": z.string().nullish(),
  "targetClusterId": z.string().nullish(),
  "imageLinkLegacy": z.string().nullish(),
  "instanceType": z.string().nullish(),
  "gpuCount": z.number().int().nullish(),
  "idleTimeBeforeShutdown": z.string().nullish(),
  "datasetIdLegacy": z.string().nullish(),
  "sshSettingsLegacy": SshSettingsUpdate.nullish(),
});

const UserAssignedIdentityUpdate: z.ZodType = z.object({});

const IdentityUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityUpdate.nullable(),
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

const SshSettings: z.ZodType = z.looseObject({
  "sshPublicKey": z.string().describe(
    "The SSH public key for authenticating to the compute instance.",
  ).nullish(),
  "adminEnabled": z.boolean().describe("Whether SSH admin access is enabled.")
    .nullish(),
});

const ConnectivityEndpoints: z.ZodType = z.looseObject({
  "publicIpAddress": z.string().describe(
    "The public IP address of the compute instance.",
  ).nullish(),
  "sshPort": z.number().int().describe("The SSH port for the compute instance.")
    .nullish(),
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

const WorkbenchProperties: z.ZodType = z.looseObject({
  "targetClusterIdLegacy": z.string().describe(
    "ARM resource ID of the parent cluster that hosts this workbench.",
  ).nullish(),
  "targetClusterId": z.string().describe(
    "Resource ID of the Foundry Compute or virtual cluster that hosts this workbench. Changing the cluster requires the workbench to be stopped.",
  ).nullish(),
  "imageLinkLegacy": z.string().describe(
    "Container image URI (e.g., MCR or ACR image path) for the workbench.",
  ).nullish(),
  "imageLink": z.string().describe(
    "Container image URI (e.g., MCR or ACR image path) for the workbench. Immutable after creation.",
  ).nullish(),
  "instanceType": z.string().describe(
    "For virtual clusters, an exact Singularity instance type or a full-node Azure VM size. If omitted on creation, defaults to Singularity.D4_v3. Foundry Compute ignores this override and uses the pool configuration. Changing the instance type requires the workbench to be stopped.",
  ).nullish(),
  "gpuCount": z.number().int().describe(
    "GPU count for GPU pools or vCPU count for CPU pools. Must be 1, 2, 4, 8, or a positive multiple of 8. A full-node Azure VM size permits partition selection; omission uses the full node. For an exact Singularity instance type, a supplied count must match that type; the Singularity.D4_v3 fallback accepts 4.",
  ).nullish(),
  "idleTimeBeforeShutdown": z.string().describe(
    "ISO 8601 duration before the idle workbench is automatically shut down (e.g., 'PT30M').",
  ).nullish(),
  "datasetIdLegacy": z.string().describe(
    "The dataset ID to mount for the workbench.",
  ).nullish(),
  "datasetId": z.string().describe(
    "The dataset ID to mount for the workbench. Set only during creation.",
  ).nullish(),
  "sshSettingsLegacy": SshSettings.describe(
    "SSH configuration for remote access to the workbench.",
  ).nullish(),
  "sshSettings": SshSettings.describe(
    "SSH configuration for remote access to the workbench. Set only during creation.",
  ).nullish(),
  "connectivityEndpoints": ConnectivityEndpoints.describe(
    "Network connectivity endpoints assigned to the workbench.",
  ).nullish(),
  "webEndpoint": z.string().describe(
    "The web endpoint URL for accessing the workbench.",
  ).nullish(),
  "provisioningStateLegacy": z.string().describe(
    "Provisioning state of the workbench resource.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "Provisioning state of the workbench resource, independent of runtime lifecycle status.",
  ).nullish(),
  "status": z.string().describe(
    "Runtime lifecycle status of the workbench. Independent of resource provisioning; start, stop, restart, and runtime health changes do not change provisioningState.",
  ).nullish(),
  "errors": z.array(ErrorDetail).describe(
    "Error details for the workbench resource.",
  ).nullish(),
  "creationTime": z.string().describe(
    "Creation time of the workbench resource.",
  ).nullish(),
});

const UserAssignedIdentity: z.ZodType = z.looseObject({
  "principalId": z.string().describe(
    "Azure Active Directory principal ID associated with this Identity.",
  ).nullish(),
  "clientId": z.string().describe(
    "Client App Id associated with this identity.",
  ).nullish(),
});

const Identity: z.ZodType = z.looseObject({
  "type": z.string().describe("The identity type.").nullish(),
  "tenantId": z.string().describe("The tenant ID of resource.").nullish(),
  "principalId": z.string().describe("The principal ID of resource identity.")
    .nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentity.nullable(),
  ).describe(
    "The list of user assigned identities associated with the resource. The user identity dictionary key references will be ARM resource ids in the form: '/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedIdentity/userAssignedIdentities/{identityName}",
  ).nullish(),
});

const Workbench: z.ZodType = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe(
    "The name of the workbench associated with the project.",
  ).nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": WorkbenchProperties.describe(
    "Properties of the workbench resource.",
  ).nullish(),
  "etag": z.string().describe("Resource Etag.").nullish(),
  "location": z.string().describe("The location of the workbench resource.")
    .nullish(),
  "tagsLegacy": z.record(z.string(), z.string().nullable()).describe(
    "Resource tags.",
  ).nullish(),
  "identity": Identity.describe("Identity for the resource.").nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": WorkbenchPropertiesCreate.nullish(),
  "location": z.string().nullish(),
  "tagsLegacy": z.record(z.string(), z.string().nullable()).nullish(),
  "identity": IdentityCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": WorkbenchPropertiesUpdate.nullish(),
  "tagsLegacy": z.record(z.string(), z.string().nullable()).nullish(),
  "identity": IdentityUpdate.nullish(),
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
  "accountName": z.string().describe("Path parameter accountName.").optional(),
  "projectName": z.string().describe("Path parameter projectName.").optional(),
  "name": z.string().describe(
    "Name of the account-project-workbench (path parameter workbenchName).",
  ).optional(),
  "properties": WorkbenchPropertiesInput.describe(
    "Properties of the workbench resource.",
  ).nullish(),
  "location": z.string().describe(
    "The location of the workbench resource. Set at create; cannot change.",
  ).nullish(),
  "tagsLegacy": z.record(z.string(), z.string().nullable()).describe(
    "Resource tags.",
  ).nullish(),
  "identity": IdentityInput.describe("Identity for the resource.").nullish(),
});

/** Swamp extension model for Microsoft.CognitiveServices/accounts/projects/workbenches. Registered at `@swamp/azure/cognitiveservices/account-project-workbench`. */
export const model = {
  type: "@swamp/azure/cognitiveservices/account-project-workbench",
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
        "Microsoft.CognitiveServices/accounts/projects/workbenches as last read from Azure",
      schema: Workbench,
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
        "A account-project-workbench found by list, named from its ARM ID",
      schema: Workbench,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the account-project-workbench, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets the specified workbench associated with the project.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the account-project-workbench is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Updates a workbench associated with the project.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description:
        "Deletes the specified workbench associated with the project.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List account-project-workbench resources; each is stored as an item named from its ARM ID. Operations: list.",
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
    "start": {
      description: "Starts a stopped workbench resource.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["start"], "start", args, true),
    },
    "stop": {
      description: "Stops a running workbench resource.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["stop"], "stop", args, true),
    },
    "restart": {
      description: "Restarts a running workbench resource.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["restart"], "restart", args, true),
    },
  },
};
