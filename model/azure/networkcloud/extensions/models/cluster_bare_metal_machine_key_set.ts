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

// Auto-generated extension model for @swamp/azure/networkcloud/cluster-bare-metal-machine-key-set
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.NetworkCloud/clusters/bareMetalMachineKeySets.
 *
 * BareMetalMachineKeySet represents the bare metal machine key set.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetworkCloud/clusters/{clusterName}/bareMetalMachineKeySets/{bareMetalMachineKeySetName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-08-01-preview",
      "2026-07-01",
      "2026-05-01-preview",
      "2026-01-01-preview",
      "2025-09-01",
      "2025-02-01",
      "2024-07-01",
      "2023-07-01",
    ],
    "headers": [
      {
        "arg": "If-Match",
        "wire": "If-Match",
      },
      {
        "arg": "If-None-Match",
        "wire": "If-None-Match",
      },
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetworkCloud/clusters/{clusterName}/bareMetalMachineKeySets/{bareMetalMachineKeySetName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-08-01-preview",
      "2026-07-01",
      "2026-05-01-preview",
      "2026-01-01-preview",
      "2025-09-01",
      "2025-02-01",
      "2024-07-01",
      "2023-07-01",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetworkCloud/clusters/{clusterName}/bareMetalMachineKeySets/{bareMetalMachineKeySetName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-08-01-preview",
      "2026-07-01",
      "2026-05-01-preview",
      "2026-01-01-preview",
      "2025-09-01",
      "2025-02-01",
      "2024-07-01",
      "2023-07-01",
    ],
    "headers": [
      {
        "arg": "If-Match",
        "wire": "If-Match",
      },
      {
        "arg": "If-None-Match",
        "wire": "If-None-Match",
      },
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetworkCloud/clusters/{clusterName}/bareMetalMachineKeySets/{bareMetalMachineKeySetName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-08-01-preview",
      "2026-07-01",
      "2026-05-01-preview",
      "2026-01-01-preview",
      "2025-09-01",
      "2025-02-01",
      "2024-07-01",
      "2023-07-01",
    ],
    "headers": [
      {
        "arg": "If-Match",
        "wire": "If-Match",
      },
      {
        "arg": "If-None-Match",
        "wire": "If-None-Match",
      },
    ],
  },
  "list:listByCluster": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetworkCloud/clusters/{clusterName}/bareMetalMachineKeySets",
    "lro": false,
    "query": [
      {
        "arg": "$top",
        "wire": "$top",
      },
      {
        "arg": "$skipToken",
        "wire": "$skipToken",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-08-01-preview",
      "2026-07-01",
      "2026-05-01-preview",
      "2026-01-01-preview",
      "2025-09-01",
      "2025-02-01",
      "2024-07-01",
      "2023-07-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.NetworkCloud",
    "resourceType": "clusters/bareMetalMachineKeySets",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetworkCloud/clusters/{clusterName}/bareMetalMachineKeySets/{bareMetalMachineKeySetName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "clusterName": "clusterName",
      "bareMetalMachineKeySetName": "name",
    },
    "knownApiVersions": [
      "2026-08-01-preview",
      "2026-07-01",
      "2026-05-01-preview",
      "2026-01-01-preview",
      "2025-09-01",
      "2025-02-01",
      "2024-07-01",
      "2023-07-01",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-09-01",
        null,
      ],
      [
        "properties.privilegeLevelName",
        "2025-09-01",
        null,
      ],
      [
        "properties.userList[].userPrincipalName",
        "2024-07-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const SshPublicKeyInput = z.object({
  "keyData": z.string().describe("The SSH public key data."),
});

const KeySetUserInput = z.object({
  "azureUserName": z.string().describe(
    "The user name that will be used for access.",
  ),
  "description": z.string().describe("The free-form description for this user.")
    .nullish(),
  "sshPublicKey": SshPublicKeyInput.describe(
    "The SSH public key that will be provisioned for user access. The user is expected to have the corresponding SSH private key for logging in.",
  ),
  "userPrincipalName": z.string().describe(
    "The user principal name (email format) used to validate this user's group membership.",
  ).nullish(),
});

const BareMetalMachineKeySetPropertiesInput = z.object({
  "azureGroupId": z.string().describe(
    "The object ID of Azure Active Directory group that all users in the list must be in for access to be granted. Users that are not in the group will not have access. Set at create; cannot change.",
  ),
  "expiration": z.string().describe(
    "The date and time after which the users in this key set will be removed from the bare metal machines.",
  ),
  "jumpHostsAllowed": z.array(z.string()).describe(
    "The list of IP addresses of jump hosts with management network access from which a login will be allowed for the users.",
  ),
  "osGroupName": z.string().describe(
    "The name of the group that users will be assigned to on the operating system of the machines. Set at create; cannot change.",
  ).nullish(),
  "privilegeLevel": z.string().describe(
    "The access level allowed for the users in this key set. Known values: Standard, Superuser, Other. Set at create; cannot change.",
  ),
  "privilegeLevelName": z.string().describe(
    "The name of the access level to apply when the privilege level is set to Other. Set at create; cannot change.",
  ).nullish(),
  "userList": z.array(KeySetUserInput).describe(
    "The unique list of permitted users.",
  ),
});

const ExtendedLocationInput = z.object({
  "name": z.string().describe("The name of the extended location."),
  "type": z.string().describe(
    "The type of the extended location. Known values: EdgeZone, CustomLocation.",
  ),
});

const SshPublicKeyCreate: z.ZodType = z.object({
  "keyData": z.string().nullish(),
});

const KeySetUserCreate: z.ZodType = z.object({
  "azureUserName": z.string().nullish(),
  "description": z.string().nullish(),
  "sshPublicKey": SshPublicKeyCreate.nullish(),
  "userPrincipalName": z.string().nullish(),
});

const BareMetalMachineKeySetPropertiesCreate: z.ZodType = z.object({
  "azureGroupId": z.string().nullish(),
  "expiration": z.string().nullish(),
  "jumpHostsAllowed": z.array(z.string()).nullish(),
  "osGroupName": z.string().nullish(),
  "privilegeLevel": z.string().nullish(),
  "privilegeLevelName": z.string().nullish(),
  "userList": z.array(KeySetUserCreate).nullish(),
});

const ExtendedLocationCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "type": z.string().nullish(),
});

const SshPublicKeyUpdate: z.ZodType = z.object({
  "keyData": z.string().nullish(),
});

const KeySetUserUpdate: z.ZodType = z.object({
  "azureUserName": z.string().nullish(),
  "description": z.string().nullish(),
  "sshPublicKey": SshPublicKeyUpdate.nullish(),
  "userPrincipalName": z.string().nullish(),
});

const BareMetalMachineKeySetPatchPropertiesUpdate: z.ZodType = z.object({
  "expiration": z.string().nullish(),
  "jumpHostsAllowed": z.array(z.string()).nullish(),
  "userList": z.array(KeySetUserUpdate).nullish(),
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

const SshPublicKey = z.looseObject({
  "keyData": z.string().describe("The SSH public key data.").nullish(),
});

const KeySetUser = z.looseObject({
  "azureUserName": z.string().describe(
    "The user name that will be used for access.",
  ).nullish(),
  "description": z.string().describe("The free-form description for this user.")
    .nullish(),
  "sshPublicKey": SshPublicKey.describe(
    "The SSH public key that will be provisioned for user access. The user is expected to have the corresponding SSH private key for logging in.",
  ).nullish(),
  "userPrincipalName": z.string().describe(
    "The user principal name (email format) used to validate this user's group membership.",
  ).nullish(),
});

const KeySetUserStatus = z.looseObject({
  "azureUserName": z.string().describe(
    "The user name that will be used for access.",
  ).nullish(),
  "status": z.string().describe(
    "The indicator of whether the user is currently deployed for access.",
  ).nullish(),
  "statusMessage": z.string().describe(
    "The additional information describing the current status of this user, if any available.",
  ).nullish(),
});

const BareMetalMachineKeySetProperties = z.looseObject({
  "azureGroupId": z.string().describe(
    "The object ID of Azure Active Directory group that all users in the list must be in for access to be granted. Users that are not in the group will not have access.",
  ).nullish(),
  "expiration": z.string().describe(
    "The date and time after which the users in this key set will be removed from the bare metal machines.",
  ).nullish(),
  "jumpHostsAllowed": z.array(z.string()).describe(
    "The list of IP addresses of jump hosts with management network access from which a login will be allowed for the users.",
  ).nullish(),
  "osGroupName": z.string().describe(
    "The name of the group that users will be assigned to on the operating system of the machines.",
  ).nullish(),
  "privilegeLevel": z.string().describe(
    "The access level allowed for the users in this key set.",
  ).nullish(),
  "privilegeLevelName": z.string().describe(
    "The name of the access level to apply when the privilege level is set to Other.",
  ).nullish(),
  "userList": z.array(KeySetUser).describe(
    "The unique list of permitted users.",
  ).nullish(),
  "detailedStatus": z.string().describe(
    "The more detailed status of the key set.",
  ).nullish(),
  "detailedStatusMessage": z.string().describe(
    "The descriptive message about the current detailed status.",
  ).nullish(),
  "lastValidation": z.string().describe(
    "The last time this key set was validated.",
  ).nullish(),
  "userListStatus": z.array(KeySetUserStatus).describe(
    "The status evaluation of each user.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the bare metal machine key set.",
  ).nullish(),
});

const ExtendedLocation = z.looseObject({
  "name": z.string().describe("The name of the extended location.").nullish(),
  "type": z.string().describe("The type of the extended location.").nullish(),
});

const BareMetalMachineKeySet = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the bare metal machine key set.")
    .nullish(),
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
  "properties": BareMetalMachineKeySetProperties.describe(
    "The list of the resource properties.",
  ).nullish(),
  "etag": z.string().describe(
    '"If etag is provided in the response body, it may also be provided as a header per the normal etag convention.  Entity tags are used for comparing two or more entities from the same requested resource. HTTP/1.1 uses entity tags in the etag (section 14.19), If-Match (section 14.24), If-None-Match (section 14.26), and If-Range (section 14.27) header fields.")',
  ).nullish(),
  "extendedLocation": ExtendedLocation.describe(
    "The extended location of the resource. This property is required when creating the resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": BareMetalMachineKeySetPropertiesCreate.nullish(),
  "extendedLocation": ExtendedLocationCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": BareMetalMachineKeySetPatchPropertiesUpdate.nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
});

const REQUIRED: string[] = ["location", "properties", "extendedLocation"];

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
  "clusterName": z.string().describe("Path parameter clusterName.").optional(),
  "name": z.string().describe(
    "Name of the cluster-bare-metal-machine-key-set (path parameter bareMetalMachineKeySetName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": z.object({
    "azureGroupId": z.string().describe(
      "The object ID of Azure Active Directory group that all users in the list must be in for access to be granted. Users that are not in the group will not have access. Set at create; cannot change.",
    ).nullish(),
    "expiration": z.string().describe(
      "The date and time after which the users in this key set will be removed from the bare metal machines.",
    ).nullish(),
    "jumpHostsAllowed": z.array(z.string()).describe(
      "The list of IP addresses of jump hosts with management network access from which a login will be allowed for the users.",
    ).nullish(),
    "osGroupName": z.string().describe(
      "The name of the group that users will be assigned to on the operating system of the machines. Set at create; cannot change.",
    ).nullish(),
    "privilegeLevel": z.string().describe(
      "The access level allowed for the users in this key set. Known values: Standard, Superuser, Other. Set at create; cannot change.",
    ).nullish(),
    "privilegeLevelName": z.string().describe(
      "The name of the access level to apply when the privilege level is set to Other. Set at create; cannot change.",
    ).nullish(),
    "userList": z.array(KeySetUserInput).describe(
      "The unique list of permitted users.",
    ).nullish(),
  }).describe("The list of the resource properties.").nullish(),
  "extendedLocation": ExtendedLocationInput.describe(
    "The extended location of the resource. This property is required when creating the resource. Set at create; cannot change.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.NetworkCloud/clusters/bareMetalMachineKeySets. Registered at `@swamp/azure/networkcloud/cluster-bare-metal-machine-key-set`. */
export const model = {
  type: "@swamp/azure/networkcloud/cluster-bare-metal-machine-key-set",
  version: "2026.12.17.1",
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description:
        "Microsoft.NetworkCloud/clusters/bareMetalMachineKeySets as last read from Azure",
      schema: BareMetalMachineKeySet,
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
        "A cluster-bare-metal-machine-key-set found by list, named from its ARM ID",
      schema: BareMetalMachineKeySet,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the cluster-bare-metal-machine-key-set, or converge it to the definition (PUT is idempotent).",
      arguments: z.object({
        "If-Match": z.string().describe(
          "The ETag of the transformation. Omit this value to always overwrite the current resource. Specify the last-seen ETag value to prevent accidentally overwriting concurrent changes.",
        ).optional(),
        "If-None-Match": z.string().describe(
          "Set to '*' to allow a new record set to be created, but to prevent updating an existing resource. Other values will result in error from server as they are not supported.",
        ).optional(),
      }),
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
      description: "Get bare metal machine key set of the provided cluster.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the cluster-bare-metal-machine-key-set is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "Patch properties of bare metal machine key set for the provided cluster, or update the tags associated with it. Properties and tag updates can be done independently.",
      arguments: z.object({
        "If-Match": z.string().describe(
          "The ETag of the transformation. Omit this value to always overwrite the current resource. Specify the last-seen ETag value to prevent accidentally overwriting concurrent changes.",
        ).optional(),
        "If-None-Match": z.string().describe(
          "Set to '*' to allow a new record set to be created, but to prevent updating an existing resource. Other values will result in error from server as they are not supported.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description:
        "Delete the bare metal machine key set of the provided cluster.",
      arguments: z.object({
        "If-Match": z.string().describe(
          "The ETag of the transformation. Omit this value to always overwrite the current resource. Specify the last-seen ETag value to prevent accidentally overwriting concurrent changes.",
        ).optional(),
        "If-None-Match": z.string().describe(
          "Set to '*' to allow a new record set to be created, but to prevent updating an existing resource. Other values will result in error from server as they are not supported.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List cluster-bare-metal-machine-key-set resources; each is stored as an item named from its ARM ID. Operations: listByCluster.",
      arguments: z.object({
        listOperation: z.enum(["listByCluster"]).default("listByCluster")
          .describe("Which list operation to call"),
        "$top": z.number().int().describe(
          "The maximum number of resources to return from the operation. Example: '$top=10'.",
        ).optional(),
        "$skipToken": z.string().describe(
          "The opaque token that the server returns to indicate where to continue listing resources from. This is used for paging through large result sets.",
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
