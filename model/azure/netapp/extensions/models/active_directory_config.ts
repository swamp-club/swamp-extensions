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

// Auto-generated extension model for @swamp/azure/netapp/active-directory-config
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.NetApp/activeDirectoryConfigs.
 *
 * Active Directory Configuration resource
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetApp/activeDirectoryConfigs/{activeDirectoryConfigName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-15-preview",
      "2026-09-15-preview",
      "2026-08-15-preview",
      "2026-07-15-preview",
      "2026-06-15-preview",
      "2026-05-15-preview",
      "2026-04-15-preview",
      "2026-03-15-preview",
      "2026-01-15-preview",
      "2025-12-15-preview",
      "2025-09-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetApp/activeDirectoryConfigs/{activeDirectoryConfigName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-15-preview",
      "2026-09-15-preview",
      "2026-08-15-preview",
      "2026-07-15-preview",
      "2026-06-15-preview",
      "2026-05-15-preview",
      "2026-04-15-preview",
      "2026-03-15-preview",
      "2026-01-15-preview",
      "2025-12-15-preview",
      "2025-09-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetApp/activeDirectoryConfigs/{activeDirectoryConfigName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-15-preview",
      "2026-09-15-preview",
      "2026-08-15-preview",
      "2026-07-15-preview",
      "2026-06-15-preview",
      "2026-05-15-preview",
      "2026-04-15-preview",
      "2026-03-15-preview",
      "2026-01-15-preview",
      "2025-12-15-preview",
      "2025-09-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetApp/activeDirectoryConfigs/{activeDirectoryConfigName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-10-15-preview",
      "2026-09-15-preview",
      "2026-08-15-preview",
      "2026-07-15-preview",
      "2026-06-15-preview",
      "2026-05-15-preview",
      "2026-04-15-preview",
      "2026-03-15-preview",
      "2026-01-15-preview",
      "2025-12-15-preview",
      "2025-09-01-preview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetApp/activeDirectoryConfigs",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-15-preview",
      "2026-09-15-preview",
      "2026-08-15-preview",
      "2026-07-15-preview",
      "2026-06-15-preview",
      "2026-05-15-preview",
      "2026-04-15-preview",
      "2026-03-15-preview",
      "2026-01-15-preview",
      "2025-12-15-preview",
      "2025-09-01-preview",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.NetApp/activeDirectoryConfigs",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-15-preview",
      "2026-09-15-preview",
      "2026-08-15-preview",
      "2026-07-15-preview",
      "2026-06-15-preview",
      "2026-05-15-preview",
      "2026-04-15-preview",
      "2026-03-15-preview",
      "2026-01-15-preview",
      "2025-12-15-preview",
      "2025-09-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.NetApp",
    "resourceType": "activeDirectoryConfigs",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetApp/activeDirectoryConfigs/{activeDirectoryConfigName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "activeDirectoryConfigName": "name",
    },
    "knownApiVersions": [
      "2026-10-15-preview",
      "2026-09-15-preview",
      "2026-08-15-preview",
      "2026-07-15-preview",
      "2026-06-15-preview",
      "2026-05-15-preview",
      "2026-04-15-preview",
      "2026-03-15-preview",
      "2026-01-15-preview",
      "2025-12-15-preview",
      "2025-09-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-06-01",
        null,
      ],
      [
        "tags",
        "2025-06-01",
        null,
      ],
      [
        "location",
        "2025-06-01",
        null,
      ],
      [
        "properties",
        "2025-06-01",
        null,
      ],
      [
        "properties.userName",
        "2025-06-01",
        null,
      ],
      [
        "properties.dns",
        "2025-06-01",
        null,
      ],
      [
        "properties.smbServerName",
        "2025-06-01",
        null,
      ],
      [
        "properties.organizationalUnit",
        "2025-06-01",
        null,
      ],
      [
        "properties.site",
        "2025-06-01",
        null,
      ],
      [
        "properties.backupOperators",
        "2025-06-01",
        null,
      ],
      [
        "properties.administrators",
        "2025-06-01",
        null,
      ],
      [
        "properties.securityOperators",
        "2025-06-01",
        null,
      ],
      [
        "properties.domain",
        "2025-06-01",
        null,
      ],
      [
        "properties.secretPassword",
        "2025-06-01",
        null,
      ],
      [
        "properties.secretPassword.keyVaultProperties",
        "2025-06-01",
        null,
      ],
      [
        "properties.secretPassword.keyVaultProperties.keyVaultUri",
        "2025-06-01",
        null,
      ],
      [
        "properties.secretPassword.keyVaultProperties.secretName",
        "2025-06-01",
        null,
      ],
      [
        "properties.secretPassword.identity",
        "2025-06-01",
        null,
      ],
      [
        "properties.secretPassword.identity.userAssignedIdentity",
        "2025-06-01",
        null,
      ],
      [
        "identity",
        "2025-06-01",
        null,
      ],
      [
        "identity.type",
        "2025-06-01",
        null,
      ],
      [
        "identity.userAssignedIdentities",
        "2025-06-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const SecretPasswordKeyVaultPropertiesInput = z.object({
  "keyVaultUri": z.string().describe("The Uri of KeyVault."),
  "secretName": z.string().describe("The name of KeyVault password secret."),
});

const SecretPasswordIdentityInput = z.object({
  "userAssignedIdentity": z.string().describe(
    "The Azure resource identifier of the user assigned identity used to authenticate with key vault. Applicable if identity.type has 'UserAssigned'. It should match key of identity.userAssignedIdentities.",
  ).nullish(),
});

const SecretPasswordInput = z.object({
  "keyVaultProperties": SecretPasswordKeyVaultPropertiesInput.describe(
    "Properties provided by KeyVault.",
  ).nullish(),
  "identity": SecretPasswordIdentityInput.describe(
    "Identity used to authenticate to KeyVault. Applicable if keySource is 'Microsoft.KeyVault'.",
  ).nullish(),
});

const ActiveDirectoryConfigPropertiesInput = z.object({
  "userName": z.string().describe(
    "A domain user account with permission to create machine accounts",
  ).nullish(),
  "dns": z.array(z.string()).describe(
    "An array of DNS server IP addresses(IPv4 only) for the Active Directory",
  ).nullish(),
  "smbServerName": z.string().describe(
    "NetBIOS name of the SMB server. This name will be registered as a computer account in the AD and used to mount volumes",
  ).nullish(),
  "organizationalUnit": z.string().describe(
    "The Organizational Unit (OU) within the Windows Active Directory",
  ).nullish(),
  "site": z.string().describe(
    "The Active Directory site the service will limit Domain Controller discovery to",
  ),
  "backupOperators": z.array(z.string()).describe(
    "Users to be added to the Built-in Backup Operator active directory group. A list of unique usernames without domain specifier",
  ).nullish(),
  "administrators": z.array(z.string()).describe(
    "Users to be added to the Built-in Administrators active directory group. A list of unique usernames without domain specifier",
  ).nullish(),
  "securityOperators": z.array(z.string()).describe(
    "Domain Users in the Active directory to be given SecurityPrivilege privilege (Needed for SMB Continuously available shares for SQL). A list of unique usernames without domain specifier",
  ).nullish(),
  "domain": z.string().describe("Name of the Active Directory domain"),
  "secretPassword": SecretPasswordInput.describe(
    "Access password from Azure KeyVault Secrets to connect Active Directory",
  ),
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

const SecretPasswordKeyVaultPropertiesCreate: z.ZodType = z.object({
  "keyVaultUri": z.string().nullish(),
  "secretName": z.string().nullish(),
});

const SecretPasswordIdentityCreate: z.ZodType = z.object({
  "userAssignedIdentity": z.string().nullish(),
});

const SecretPasswordCreate: z.ZodType = z.object({
  "keyVaultProperties": SecretPasswordKeyVaultPropertiesCreate.nullish(),
  "identity": SecretPasswordIdentityCreate.nullish(),
});

const ActiveDirectoryConfigPropertiesCreate: z.ZodType = z.object({
  "userName": z.string().nullish(),
  "dns": z.array(z.string()).nullish(),
  "smbServerName": z.string().nullish(),
  "organizationalUnit": z.string().nullish(),
  "site": z.string().nullish(),
  "backupOperators": z.array(z.string()).nullish(),
  "administrators": z.array(z.string()).nullish(),
  "securityOperators": z.array(z.string()).nullish(),
  "domain": z.string().nullish(),
  "secretPassword": SecretPasswordCreate.nullish(),
});

const UserAssignedIdentityCreate: z.ZodType = z.object({});

const ManagedServiceIdentityCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityCreate.nullable().nullable(),
  ).nullish(),
});

const UserAssignedIdentityUpdate: z.ZodType = z.object({});

const ManagedServiceIdentityUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityUpdate.nullable().nullable(),
  ).nullish(),
});

const SecretPasswordKeyVaultPropertiesUpdate: z.ZodType = z.object({
  "keyVaultUri": z.string().nullish(),
  "secretName": z.string().nullish(),
});

const SecretPasswordIdentityUpdate: z.ZodType = z.object({
  "userAssignedIdentity": z.string().nullish(),
});

const SecretPasswordUpdate: z.ZodType = z.object({
  "keyVaultProperties": SecretPasswordKeyVaultPropertiesUpdate.nullish(),
  "identity": SecretPasswordIdentityUpdate.nullish(),
});

const ResourceUpdateModelPropertiesUpdate: z.ZodType = z.object({
  "userName": z.string().nullish(),
  "dns": z.array(z.string()).nullish(),
  "smbServerName": z.string().nullish(),
  "organizationalUnit": z.string().nullish(),
  "site": z.string().nullish(),
  "backupOperators": z.array(z.string()).nullish(),
  "administrators": z.array(z.string()).nullish(),
  "securityOperators": z.array(z.string()).nullish(),
  "domain": z.string().nullish(),
  "secretPassword": SecretPasswordUpdate.nullish(),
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

const SecretPasswordKeyVaultProperties = z.looseObject({
  "keyVaultUri": z.string().describe("The Uri of KeyVault.").nullish(),
  "secretName": z.string().describe("The name of KeyVault password secret.")
    .nullish(),
});

const SecretPasswordIdentity = z.looseObject({
  "principalId": z.string().describe(
    "The principal ID (object ID) of the identity used to authenticate with key vault. Read-only.",
  ).nullish(),
  "userAssignedIdentity": z.string().describe(
    "The Azure resource identifier of the user assigned identity used to authenticate with key vault. Applicable if identity.type has 'UserAssigned'. It should match key of identity.userAssignedIdentities.",
  ).nullish(),
});

const SecretPassword = z.looseObject({
  "keyVaultProperties": SecretPasswordKeyVaultProperties.describe(
    "Properties provided by KeyVault.",
  ).nullish(),
  "identity": SecretPasswordIdentity.describe(
    "Identity used to authenticate to KeyVault. Applicable if keySource is 'Microsoft.KeyVault'.",
  ).nullish(),
});

const ActiveDirectoryConfigProperties = z.looseObject({
  "userName": z.string().describe(
    "A domain user account with permission to create machine accounts",
  ).nullish(),
  "dns": z.array(z.string()).describe(
    "An array of DNS server IP addresses(IPv4 only) for the Active Directory",
  ).nullish(),
  "smbServerName": z.string().describe(
    "NetBIOS name of the SMB server. This name will be registered as a computer account in the AD and used to mount volumes",
  ).nullish(),
  "organizationalUnit": z.string().describe(
    "The Organizational Unit (OU) within the Windows Active Directory",
  ).nullish(),
  "site": z.string().describe(
    "The Active Directory site the service will limit Domain Controller discovery to",
  ).nullish(),
  "backupOperators": z.array(z.string()).describe(
    "Users to be added to the Built-in Backup Operator active directory group. A list of unique usernames without domain specifier",
  ).nullish(),
  "administrators": z.array(z.string()).describe(
    "Users to be added to the Built-in Administrators active directory group. A list of unique usernames without domain specifier",
  ).nullish(),
  "securityOperators": z.array(z.string()).describe(
    "Domain Users in the Active directory to be given SecurityPrivilege privilege (Needed for SMB Continuously available shares for SQL). A list of unique usernames without domain specifier",
  ).nullish(),
  "activeDirectoryStatus": z.string().describe("Status of the Active Directory")
    .nullish(),
  "provisioningState": z.union([
    z.string(),
    z.literal("Accepted"),
    z.literal("Creating"),
    z.literal("Patching"),
    z.literal("Updating"),
    z.literal("Deleting"),
    z.literal("Moving"),
  ]).describe("Azure lifecycle management.").nullish(),
  "domain": z.string().describe("Name of the Active Directory domain")
    .nullish(),
  "secretPassword": SecretPassword.describe(
    "Access password from Azure KeyVault Secrets to connect Active Directory",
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

const ActiveDirectoryConfig = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the ActiveDirectoryConfig")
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
  "properties": ActiveDirectoryConfigProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
  "etag": z.string().describe(
    '"If etag is provided in the response body, it may also be provided as a header per the normal etag convention.  Entity tags are used for comparing two or more entities from the same requested resource. HTTP/1.1 uses entity tags in the etag (section 14.19), If-Match (section 14.24), If-None-Match (section 14.26), and If-Range (section 14.27) header fields.")',
  ).nullish(),
  "identity": ManagedServiceIdentity.describe(
    "The managed service identities assigned to this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": ActiveDirectoryConfigPropertiesCreate.nullish(),
  "identity": ManagedServiceIdentityCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "identity": ManagedServiceIdentityUpdate.nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": ResourceUpdateModelPropertiesUpdate.nullish(),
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
    "Name of the active-directory-config (path parameter activeDirectoryConfigName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": z.object({
    "userName": z.string().describe(
      "A domain user account with permission to create machine accounts",
    ).nullish(),
    "dns": z.array(z.string()).describe(
      "An array of DNS server IP addresses(IPv4 only) for the Active Directory",
    ).nullish(),
    "smbServerName": z.string().describe(
      "NetBIOS name of the SMB server. This name will be registered as a computer account in the AD and used to mount volumes",
    ).nullish(),
    "organizationalUnit": z.string().describe(
      "The Organizational Unit (OU) within the Windows Active Directory",
    ).nullish(),
    "site": z.string().describe(
      "The Active Directory site the service will limit Domain Controller discovery to",
    ).nullish(),
    "backupOperators": z.array(z.string()).describe(
      "Users to be added to the Built-in Backup Operator active directory group. A list of unique usernames without domain specifier",
    ).nullish(),
    "administrators": z.array(z.string()).describe(
      "Users to be added to the Built-in Administrators active directory group. A list of unique usernames without domain specifier",
    ).nullish(),
    "securityOperators": z.array(z.string()).describe(
      "Domain Users in the Active directory to be given SecurityPrivilege privilege (Needed for SMB Continuously available shares for SQL). A list of unique usernames without domain specifier",
    ).nullish(),
    "domain": z.string().describe("Name of the Active Directory domain")
      .nullish(),
    "secretPassword": SecretPasswordInput.describe(
      "Access password from Azure KeyVault Secrets to connect Active Directory",
    ).nullish(),
  }).describe("The resource-specific properties for this resource.").nullish(),
  "identity": ManagedServiceIdentityInput.describe(
    "The managed service identities assigned to this resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.NetApp/activeDirectoryConfigs. Registered at `@swamp/azure/netapp/active-directory-config`. */
export const model = {
  type: "@swamp/azure/netapp/active-directory-config",
  version: "2026.12.17.1",
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description:
        "Microsoft.NetApp/activeDirectoryConfigs as last read from Azure",
      schema: ActiveDirectoryConfig,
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
        "A active-directory-config found by list, named from its ARM ID",
      schema: ActiveDirectoryConfig,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the active-directory-config, or converge it to the definition (PUT is idempotent).",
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
      description:
        "Get the details of the specified active directory configuration",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the active-directory-config is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Patch the specified active directory configuration",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete the specified Active Directory configuration",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List active-directory-config resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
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
