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

// Auto-generated extension model for @swamp/azure/impact/connector
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Impact/connectors.
 *
 * A connector is a resource that can be used to proactively report impacts against workloads in Azure to Microsoft.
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
      "/subscriptions/{subscriptionId}/providers/Microsoft.Impact/connectors/{connectorName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-01-01-preview",
      "2025-01-01-preview",
      "2024-05-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Impact/connectors/{connectorName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-01-01-preview",
      "2025-01-01-preview",
      "2024-05-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Impact/connectors/{connectorName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-01-01-preview",
      "2025-01-01-preview",
      "2024-05-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Impact/connectors/{connectorName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-01-01-preview",
      "2025-01-01-preview",
      "2024-05-01-preview",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Impact/connectors",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-01-01-preview",
      "2025-01-01-preview",
      "2024-05-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Impact",
    "resourceType": "connectors",
    "instancePath":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Impact/connectors/{connectorName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "connectorName": "name",
    },
    "knownApiVersions": [
      "2026-01-01-preview",
      "2025-01-01-preview",
      "2024-05-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-01-01-preview",
        null,
      ],
      [
        "identity",
        "2025-01-01-preview",
        null,
      ],
      [
        "identity.type",
        "2025-01-01-preview",
        null,
      ],
      [
        "identity.userAssignedIdentities",
        "2025-01-01-preview",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const ConnectorPropertiesInput = z.object({
  "connectorType": z.string().describe(
    "connector type Known values: AzureMonitor.",
  ),
});

const UserAssignedIdentityInput = z.object({});

const ManagedServiceIdentityOnlyUserAssignedInput = z.object({
  "type": z.string().describe(
    "The type of managed identity assigned to this resource. Known values: UserAssigned, None.",
  ),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityInput.nullable().nullable(),
  ).describe("The identities assigned to this resource by the user.").nullish(),
});

const ConnectorPropertiesCreate: z.ZodType = z.object({
  "connectorType": z.string().nullish(),
});

const UserAssignedIdentityCreate: z.ZodType = z.object({});

const ManagedServiceIdentityOnlyUserAssignedCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityCreate.nullable().nullable(),
  ).nullish(),
});

const ConnectorPropertiesUpdate: z.ZodType = z.object({
  "connectorType": z.string().nullish(),
});

const UserAssignedIdentityUpdate: z.ZodType = z.object({});

const ManagedServiceIdentityOnlyUserAssignedUpdate: z.ZodType = z.object({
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

const ConnectorProperties = z.looseObject({
  "provisioningState": z.string().describe("Resource provisioning state.")
    .nullish(),
  "connectorId": z.string().describe("unique id of the connector.").nullish(),
  "tenantId": z.string().describe("tenant id of this connector").nullish(),
  "connectorType": z.string().describe("connector type").nullish(),
  "lastRunTimeStamp": z.string().describe(
    "last run time stamp of this connector in UTC time zone",
  ).nullish(),
  "processingState": z.string().describe(
    "returns the processing state of a connector",
  ).nullish(),
  "processingStateMessage": z.string().describe(
    "detailed description of the state and if any associated action that can be taken",
  ).nullish(),
});

const UserAssignedIdentity = z.looseObject({
  "principalId": z.string().describe(
    "The principal ID of the assigned identity.",
  ).nullish(),
  "clientId": z.string().describe("The client ID of the assigned identity.")
    .nullish(),
});

const ManagedServiceIdentityOnlyUserAssigned = z.looseObject({
  "type": z.string().describe(
    "The type of managed identity assigned to this resource.",
  ).nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentity.nullable().nullable(),
  ).describe("The identities assigned to this resource by the user.").nullish(),
});

const Connector = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the connector").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": ConnectorProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
  "identity": ManagedServiceIdentityOnlyUserAssigned.describe(
    "The managed service identities assigned to this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": ConnectorPropertiesCreate.nullish(),
  "identity": ManagedServiceIdentityOnlyUserAssignedCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": ConnectorPropertiesUpdate.nullish(),
  "identity": ManagedServiceIdentityOnlyUserAssignedUpdate.nullish(),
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
  "name": z.string().describe(
    "Name of the connector (path parameter connectorName).",
  ).optional(),
  "properties": ConnectorPropertiesInput.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
  "identity": ManagedServiceIdentityOnlyUserAssignedInput.describe(
    "The managed service identities assigned to this resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Impact/connectors. Registered at `@swamp/azure/impact/connector`. */
export const model = {
  type: "@swamp/azure/impact/connector",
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
      description: "Microsoft.Impact/connectors as last read from Azure",
      schema: Connector,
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
      description: "A connector found by list, named from its ARM ID",
      schema: Connector,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the connector, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a Connector",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the connector is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update a Connector",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete a Connector",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List connector resources; each is stored as an item named from its ARM ID. Operations: listBySubscription.",
      arguments: z.object({
        listOperation: z.enum(["listBySubscription"]).default(
          "listBySubscription",
        )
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
