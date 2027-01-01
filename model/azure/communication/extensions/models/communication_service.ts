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

// Auto-generated extension model for @swamp/azure/communication/communication-service
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Communication/communicationServices.
 *
 * A class representing a CommunicationService resource.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Communication/communicationServices/{communicationServiceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-18",
      "2025-09-01",
      "2025-05-01-preview",
      "2025-05-01",
      "2024-09-01-preview",
      "2023-06-01-preview",
      "2023-04-01-preview",
      "2023-04-01",
      "2023-03-31",
      "2023-03-01-preview",
      "2022-07-01-preview",
      "2021-10-01-preview",
      "2020-08-20-preview",
      "2020-08-20",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Communication/communicationServices/{communicationServiceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-18",
      "2025-09-01",
      "2025-05-01-preview",
      "2025-05-01",
      "2024-09-01-preview",
      "2023-06-01-preview",
      "2023-04-01-preview",
      "2023-04-01",
      "2023-03-31",
      "2023-03-01-preview",
      "2022-07-01-preview",
      "2021-10-01-preview",
      "2020-08-20-preview",
      "2020-08-20",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Communication/communicationServices/{communicationServiceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-18",
      "2025-09-01",
      "2025-05-01-preview",
      "2025-05-01",
      "2024-09-01-preview",
      "2023-06-01-preview",
      "2023-04-01-preview",
      "2023-04-01",
      "2023-03-31",
      "2023-03-01-preview",
      "2022-07-01-preview",
      "2021-10-01-preview",
      "2020-08-20-preview",
      "2020-08-20",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Communication/communicationServices/{communicationServiceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-03-18",
      "2025-09-01",
      "2025-05-01-preview",
      "2025-05-01",
      "2024-09-01-preview",
      "2023-06-01-preview",
      "2023-04-01-preview",
      "2023-04-01",
      "2023-03-31",
      "2023-03-01-preview",
      "2022-07-01-preview",
      "2021-10-01-preview",
      "2020-08-20-preview",
      "2020-08-20",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Communication/communicationServices",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-18",
      "2025-09-01",
      "2025-05-01-preview",
      "2025-05-01",
      "2024-09-01-preview",
      "2023-06-01-preview",
      "2023-04-01-preview",
      "2023-04-01",
      "2023-03-31",
      "2023-03-01-preview",
      "2022-07-01-preview",
      "2021-10-01-preview",
      "2020-08-20-preview",
      "2020-08-20",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Communication/communicationServices",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-18",
      "2025-09-01",
      "2025-05-01-preview",
      "2025-05-01",
      "2024-09-01-preview",
      "2023-06-01-preview",
      "2023-04-01-preview",
      "2023-04-01",
      "2023-03-31",
      "2023-03-01-preview",
      "2022-07-01-preview",
      "2021-10-01-preview",
      "2020-08-20-preview",
      "2020-08-20",
    ],
  },
  "linkNotificationHub": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Communication/communicationServices/{communicationServiceName}/linkNotificationHub",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "resourceId",
        "wire": "resourceId",
      },
      {
        "arg": "connectionString",
        "wire": "connectionString",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-18",
      "2025-09-01",
      "2025-05-01-preview",
      "2025-05-01",
      "2024-09-01-preview",
      "2023-06-01-preview",
      "2023-04-01-preview",
      "2023-04-01",
      "2023-03-31",
      "2023-03-01-preview",
      "2022-07-01-preview",
      "2021-10-01-preview",
      "2020-08-20-preview",
      "2020-08-20",
    ],
  },
  "listKeys": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Communication/communicationServices/{communicationServiceName}/listKeys",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-18",
      "2025-09-01",
      "2025-05-01-preview",
      "2025-05-01",
      "2024-09-01-preview",
      "2023-06-01-preview",
      "2023-04-01-preview",
      "2023-04-01",
      "2023-03-31",
      "2023-03-01-preview",
      "2022-07-01-preview",
      "2021-10-01-preview",
      "2020-08-20-preview",
      "2020-08-20",
    ],
  },
  "regenerateKey": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Communication/communicationServices/{communicationServiceName}/regenerateKey",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "keyType",
        "wire": "keyType",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-18",
      "2025-09-01",
      "2025-05-01-preview",
      "2025-05-01",
      "2024-09-01-preview",
      "2023-06-01-preview",
      "2023-04-01-preview",
      "2023-04-01",
      "2023-03-31",
      "2023-03-01-preview",
      "2022-07-01-preview",
      "2021-10-01-preview",
      "2020-08-20-preview",
      "2020-08-20",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Communication",
    "resourceType": "communicationServices",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Communication/communicationServices/{communicationServiceName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "communicationServiceName": "name",
    },
    "knownApiVersions": [
      "2026-03-18",
      "2025-09-01",
      "2025-05-01-preview",
      "2025-05-01",
      "2024-09-01-preview",
      "2023-06-01-preview",
      "2023-04-01-preview",
      "2023-04-01",
      "2023-03-31",
      "2023-03-01-preview",
      "2022-07-01-preview",
      "2021-10-01-preview",
      "2020-08-20-preview",
      "2020-08-20",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-09-01",
        null,
      ],
      [
        "properties.linkedDomains",
        "2023-03-31",
        null,
      ],
      [
        "properties.publicNetworkAccess",
        "2025-05-01",
        null,
      ],
      [
        "properties.disableLocalAuth",
        "2025-05-01",
        null,
      ],
      [
        "identity",
        "2023-04-01",
        null,
      ],
      [
        "identity.type",
        "2023-04-01",
        null,
      ],
      [
        "identity.userAssignedIdentities",
        "2023-04-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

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

const CommunicationServicePropertiesCreate: z.ZodType = z.object({
  "dataLocation": z.string().nullish(),
  "linkedDomains": z.array(z.string()).nullish(),
  "publicNetworkAccess": z.string().nullish(),
  "disableLocalAuth": z.boolean().nullish(),
});

const UserAssignedIdentityCreate: z.ZodType = z.object({});

const ManagedServiceIdentityCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityCreate.nullable().nullable(),
  ).nullish(),
});

const CommunicationServiceUpdatePropertiesUpdate: z.ZodType = z.object({
  "linkedDomains": z.array(z.string()).nullish(),
  "publicNetworkAccess": z.string().nullish(),
  "disableLocalAuth": z.boolean().nullish(),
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

const CommunicationServiceProperties = z.looseObject({
  "provisioningState": z.string().describe(
    "Provisioning state of the resource.",
  ).nullish(),
  "hostName": z.string().describe("FQDN of the CommunicationService instance.")
    .nullish(),
  "dataLocation": z.string().describe(
    "The location where the communication service stores its data at rest.",
  ).nullish(),
  "notificationHubId": z.string().describe(
    "Resource ID of an Azure Notification Hub linked to this resource.",
  ).nullish(),
  "version": z.string().describe(
    "Version of the CommunicationService resource. Probably you need the same or higher version of client SDKs.",
  ).nullish(),
  "immutableResourceId": z.string().describe(
    "The immutable resource Id of the communication service.",
  ).nullish(),
  "linkedDomains": z.array(z.string()).describe(
    "List of email Domain resource Ids.",
  ).nullish(),
  "publicNetworkAccess": z.string().describe(
    "Allow, disallow, or let network security perimeter configuration control public network access to the protected resource. Value is optional but if passed in, it must be 'Enabled', 'Disabled' or 'SecuredByPerimeter'.",
  ).nullish(),
  "disableLocalAuth": z.boolean().describe(
    "Disable local authentication for the CommunicationService.",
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

const CommunicationServiceResource = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the CommunicationService resource.")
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
  "properties": CommunicationServiceProperties.describe(
    "The properties of the service.",
  ).nullish(),
  "identity": ManagedServiceIdentity.describe(
    "The managed service identities assigned to this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": CommunicationServicePropertiesCreate.nullish(),
  "identity": ManagedServiceIdentityCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": CommunicationServiceUpdatePropertiesUpdate.nullish(),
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
    "Name of the communication-service (path parameter communicationServiceName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": z.object({
    "dataLocation": z.string().describe(
      "The location where the communication service stores its data at rest. Set at create; cannot change.",
    ).nullish(),
    "linkedDomains": z.array(z.string()).describe(
      "List of email Domain resource Ids.",
    ).nullish(),
    "publicNetworkAccess": z.string().describe(
      "Allow, disallow, or let network security perimeter configuration control public network access to the protected resource. Value is optional but if passed in, it must be 'Enabled', 'Disabled' or 'SecuredByPerimeter'. Known values: Enabled, Disabled, SecuredByPerimeter.",
    ).nullish(),
    "disableLocalAuth": z.boolean().describe(
      "Disable local authentication for the CommunicationService.",
    ).nullish(),
  }).describe("The properties of the service.").nullish(),
  "identity": ManagedServiceIdentityInput.describe(
    "The managed service identities assigned to this resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Communication/communicationServices. Registered at `@swamp/azure/communication/communication-service`. */
export const model = {
  type: "@swamp/azure/communication/communication-service",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, name, tags, location, properties, identity",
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
        "Microsoft.Communication/communicationServices as last read from Azure",
      schema: CommunicationServiceResource,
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
        "A communication-service found by list, named from its ARM ID",
      schema: CommunicationServiceResource,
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
        "Create the communication-service, or converge it to the definition (PUT is idempotent).",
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
      description: "Get the CommunicationService and its properties.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the communication-service is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Operation to update an existing CommunicationService.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Operation to delete a CommunicationService.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List communication-service resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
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
    "linkNotificationHub": {
      description:
        "Links an Azure Notification Hub to this communication service.",
      arguments: z.object({
        "resourceId": z.string().describe(
          "The resource ID of the notification hub",
        ).nullish(),
        "connectionString": z.string().meta({ sensitive: true }).describe(
          "Connection string for the notification hub",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["linkNotificationHub"],
          "linkNotificationHub",
          args,
          true,
        ),
    },
    "listKeys": {
      description: "Get the access keys of the CommunicationService resource.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listKeys"],
          "listKeys",
          args,
          false,
          "secretResult",
        ),
    },
    "regenerateKey": {
      description:
        "Regenerate CommunicationService access key. PrimaryKey and SecondaryKey cannot be regenerated at the same time.",
      arguments: z.object({
        "keyType": z.enum(["Primary", "Secondary"]).describe(
          "The keyType to regenerate. Must be either 'primary' or 'secondary'(case-insensitive).",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["regenerateKey"],
          "regenerateKey",
          args,
          true,
          "secretResult",
        ),
    },
  },
};
