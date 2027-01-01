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

// Auto-generated extension model for @swamp/azure/blueprint/blueprint-assignment
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Blueprint/blueprintAssignments.
 *
 * Get a blueprint assignment.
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
  readState,
  type ResourceDescriptor,
  runAction,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/{resourceScope}/providers/Microsoft.Blueprint/blueprintAssignments/{assignmentName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-11-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/{resourceScope}/providers/Microsoft.Blueprint/blueprintAssignments/{assignmentName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-11-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/{resourceScope}/providers/Microsoft.Blueprint/blueprintAssignments/{assignmentName}",
    "lro": false,
    "query": [
      {
        "arg": "deleteBehavior",
        "wire": "deleteBehavior",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-11-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/{resourceScope}/providers/Microsoft.Blueprint/blueprintAssignments",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-11-01-preview",
    ],
  },
  "whoIsBlueprint": {
    "verb": "POST",
    "path":
      "/{resourceScope}/providers/Microsoft.Blueprint/blueprintAssignments/{assignmentName}/whoIsBlueprint",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-11-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Blueprint",
    "resourceType": "blueprintAssignments",
    "instancePath":
      "/{resourceScope}/providers/Microsoft.Blueprint/blueprintAssignments/{assignmentName}",
    "pathParams": {
      "resourceScope": "resourceScope",
      "assignmentName": "name",
    },
    "knownApiVersions": [
      "2018-11-01-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const UserAssignedIdentityInput = z.object({
  "principalId": z.string().describe(
    "Azure Active Directory principal ID associated with this Identity.",
  ).nullish(),
  "clientId": z.string().describe(
    "Client App Id associated with this identity.",
  ).nullish(),
});

const ManagedServiceIdentityInput = z.object({
  "type": z.string().describe(
    "Type of the managed identity. Known values: None, SystemAssigned, UserAssigned.",
  ),
  "principalId": z.string().describe(
    "Azure Active Directory principal ID associated with this Identity.",
  ).nullish(),
  "tenantId": z.string().describe("ID of the Azure Active Directory.")
    .nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityInput.nullable(),
  ).describe(
    "The list of user-assigned managed identities associated with the resource. Key is the Azure resource Id of the managed identity.",
  ).nullish(),
});

const KeyVaultReferenceInput = z.object({
  "id": z.string().describe("Azure resource ID of the Key Vault."),
});

const SecretValueReferenceInput = z.object({
  "keyVault": KeyVaultReferenceInput.describe(
    "Specifies the reference to a given Azure Key Vault.",
  ),
  "secretName": z.string().describe("Name of the secret."),
  "secretVersion": z.string().describe(
    "The version of the secret to use. If left blank, the latest version of the secret is used.",
  ).nullish(),
});

const ParameterValueInput = z.object({
  "value": z.unknown().describe(
    "Parameter value. Any valid JSON value is allowed including objects, arrays, strings, numbers and booleans.",
  ).nullish(),
  "reference": SecretValueReferenceInput.describe(
    "Parameter value as reference type.",
  ).nullish(),
});

const ResourceGroupValueInput = z.object({
  "name": z.string().describe("Name of the resource group.").nullish(),
  "location": z.string().describe("Location of the resource group.").nullish(),
});

const AssignmentLockSettingsInput = z.object({
  "mode": z.string().describe(
    "Lock mode. Known values: None, AllResourcesReadOnly, AllResourcesDoNotDelete.",
  ).nullish(),
  "excludedPrincipals": z.array(z.string()).describe(
    "List of AAD principals excluded from blueprint locks. Up to 5 principals are permitted.",
  ).nullish(),
  "excludedActions": z.array(z.string()).describe(
    "List of management operations that are excluded from blueprint locks. Up to 200 actions are permitted. If the lock mode is set to 'AllResourcesReadOnly', then the following actions are automatically appended to 'excludedActions': '*/read', 'Microsoft.Network/virtualNetworks/subnets/join/action' and 'Microsoft.Authorization/locks/delete'. If the lock mode is set to 'AllResourcesDoNotDelete', then the following actions are automatically appended to 'excludedActions': 'Microsoft.Authorization/locks/delete'. Duplicate actions will get removed.",
  ).nullish(),
});

const AssignmentPropertiesInput = z.object({
  "displayName": z.string().describe("One-liner string explain this resource.")
    .nullish(),
  "description": z.string().describe("Multi-line explain this resource.")
    .nullish(),
  "blueprintId": z.string().describe(
    "ID of the published version of a blueprint definition.",
  ).nullish(),
  "scope": z.string().describe(
    "The target subscription scope of the blueprint assignment (format: '/subscriptions/{subscriptionId}'). For management group level assignments, the property is required.",
  ).nullish(),
  "parameters": z.record(z.string(), ParameterValueInput.nullable()).describe(
    "Blueprint assignment parameter values.",
  ),
  "resourceGroups": z.record(z.string(), ResourceGroupValueInput.nullable())
    .describe("Names and locations of resource group placeholders."),
  "locks": AssignmentLockSettingsInput.describe(
    "Defines how resources deployed by a blueprint assignment are locked.",
  ).nullish(),
});

const UserAssignedIdentityCreate: z.ZodType = z.object({
  "principalId": z.string().nullish(),
  "clientId": z.string().nullish(),
});

const ManagedServiceIdentityCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "principalId": z.string().nullish(),
  "tenantId": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityCreate.nullable(),
  ).nullish(),
});

const KeyVaultReferenceCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const SecretValueReferenceCreate: z.ZodType = z.object({
  "keyVault": KeyVaultReferenceCreate.nullish(),
  "secretName": z.string().nullish(),
  "secretVersion": z.string().nullish(),
});

const ParameterValueCreate: z.ZodType = z.object({
  "value": z.unknown().nullish(),
  "reference": SecretValueReferenceCreate.nullish(),
});

const ResourceGroupValueCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "location": z.string().nullish(),
});

const AssignmentLockSettingsCreate: z.ZodType = z.object({
  "mode": z.string().nullish(),
  "excludedPrincipals": z.array(z.string()).nullish(),
  "excludedActions": z.array(z.string()).nullish(),
});

const AssignmentPropertiesCreate: z.ZodType = z.object({
  "displayName": z.string().nullish(),
  "description": z.string().nullish(),
  "blueprintId": z.string().nullish(),
  "scope": z.string().nullish(),
  "parameters": z.record(z.string(), ParameterValueCreate.nullable()).nullish(),
  "resourceGroups": z.record(z.string(), ResourceGroupValueCreate.nullable())
    .nullish(),
  "locks": AssignmentLockSettingsCreate.nullish(),
});

const UserAssignedIdentity = z.looseObject({
  "principalId": z.string().describe(
    "Azure Active Directory principal ID associated with this Identity.",
  ).nullish(),
  "clientId": z.string().describe(
    "Client App Id associated with this identity.",
  ).nullish(),
});

const ManagedServiceIdentity = z.looseObject({
  "type": z.string().describe("Type of the managed identity.").nullish(),
  "principalId": z.string().describe(
    "Azure Active Directory principal ID associated with this Identity.",
  ).nullish(),
  "tenantId": z.string().describe("ID of the Azure Active Directory.")
    .nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentity.nullable(),
  ).describe(
    "The list of user-assigned managed identities associated with the resource. Key is the Azure resource Id of the managed identity.",
  ).nullish(),
});

const KeyVaultReference = z.looseObject({
  "id": z.string().describe("Azure resource ID of the Key Vault.").nullish(),
});

const SecretValueReference = z.looseObject({
  "keyVault": KeyVaultReference.describe(
    "Specifies the reference to a given Azure Key Vault.",
  ).nullish(),
  "secretName": z.string().describe("Name of the secret.").nullish(),
  "secretVersion": z.string().describe(
    "The version of the secret to use. If left blank, the latest version of the secret is used.",
  ).nullish(),
});

const ParameterValue = z.looseObject({
  "value": z.unknown().describe(
    "Parameter value. Any valid JSON value is allowed including objects, arrays, strings, numbers and booleans.",
  ).nullish(),
  "reference": SecretValueReference.describe(
    "Parameter value as reference type.",
  ).nullish(),
});

const ResourceGroupValue = z.looseObject({
  "name": z.string().describe("Name of the resource group.").nullish(),
  "location": z.string().describe("Location of the resource group.").nullish(),
});

const AssignmentStatus = z.looseObject({
  "timeCreated": z.string().describe(
    "Creation time of this blueprint definition.",
  ).nullish(),
  "lastModified": z.string().describe(
    "Last modified time of this blueprint definition.",
  ).nullish(),
  "managedResources": z.array(z.string()).describe(
    "List of resources that were created by the blueprint assignment.",
  ).nullish(),
});

const AssignmentLockSettings = z.looseObject({
  "mode": z.string().describe("Lock mode.").nullish(),
  "excludedPrincipals": z.array(z.string()).describe(
    "List of AAD principals excluded from blueprint locks. Up to 5 principals are permitted.",
  ).nullish(),
  "excludedActions": z.array(z.string()).describe(
    "List of management operations that are excluded from blueprint locks. Up to 200 actions are permitted. If the lock mode is set to 'AllResourcesReadOnly', then the following actions are automatically appended to 'excludedActions': '*/read', 'Microsoft.Network/virtualNetworks/subnets/join/action' and 'Microsoft.Authorization/locks/delete'. If the lock mode is set to 'AllResourcesDoNotDelete', then the following actions are automatically appended to 'excludedActions': 'Microsoft.Authorization/locks/delete'. Duplicate actions will get removed.",
  ).nullish(),
});

const AssignmentProperties = z.looseObject({
  "displayName": z.string().describe("One-liner string explain this resource.")
    .nullish(),
  "description": z.string().describe("Multi-line explain this resource.")
    .nullish(),
  "blueprintId": z.string().describe(
    "ID of the published version of a blueprint definition.",
  ).nullish(),
  "scope": z.string().describe(
    "The target subscription scope of the blueprint assignment (format: '/subscriptions/{subscriptionId}'). For management group level assignments, the property is required.",
  ).nullish(),
  "parameters": z.record(z.string(), ParameterValue.nullable()).describe(
    "Blueprint assignment parameter values.",
  ).nullish(),
  "resourceGroups": z.record(z.string(), ResourceGroupValue.nullable())
    .describe("Names and locations of resource group placeholders.").nullish(),
  "status": AssignmentStatus.describe(
    "Status of blueprint assignment. This field is readonly.",
  ).nullish(),
  "locks": AssignmentLockSettings.describe(
    "Defines how resources deployed by a blueprint assignment are locked.",
  ).nullish(),
  "provisioningState": z.string().describe("State of the blueprint assignment.")
    .nullish(),
});

const Assignment = z.looseObject({
  "id": z.string().describe("String Id used to locate any resource on Azure.")
    .nullish(),
  "type": z.string().describe("Type of this resource.").nullish(),
  "name": z.string().describe("Name of this resource.").nullish(),
  "location": z.string().describe("The location of this blueprint assignment.")
    .nullish(),
  "identity": ManagedServiceIdentity.describe(
    "Managed identity for this blueprint assignment.",
  ).nullish(),
  "properties": AssignmentProperties.describe(
    "Properties for blueprint assignment object.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "location": z.string().nullish(),
  "identity": ManagedServiceIdentityCreate.nullish(),
  "properties": AssignmentPropertiesCreate.nullish(),
});

const REQUIRED: string[] = ["location", "identity", "properties"];

/** The PUT body: the Create-visible fields of the global arguments. */
const CREATE_BODY: BodySpec = { schema: CreateBodySchema };

const GlobalArgsSchema = z.object({
  accessToken: z.string().meta({ sensitive: true }).describe(
    "ARM bearer token; overrides AZURE_ACCESS_TOKEN. Wire with a vault.get(...) expression.",
  ).optional(),
  endpoint: z.string().describe(
    "ARM endpoint; selects the cloud and so the API version. Defaults to AZURE_ARM_ENDPOINT, AZURE_RESOURCE_MANAGER_ENDPOINT, then https://management.azure.com.",
  ).optional(),
  "resourceScope": z.string().describe(
    "Resource ID this blueprint-assignment applies to (path parameter resourceScope).",
  ).optional(),
  "name": z.string().describe(
    "Name of the blueprint-assignment (path parameter assignmentName).",
  ).optional(),
  "location": z.string().describe(
    "The location of this blueprint assignment. Set at create; cannot change.",
  ).nullish(),
  "identity": ManagedServiceIdentityInput.describe(
    "Managed identity for this blueprint assignment.",
  ).nullish(),
  "properties": AssignmentPropertiesInput.describe(
    "Properties for blueprint assignment object.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Blueprint/blueprintAssignments. Registered at `@swamp/azure/blueprint/blueprint-assignment`. */
export const model = {
  type: "@swamp/azure/blueprint/blueprint-assignment",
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
        "Microsoft.Blueprint/blueprintAssignments as last read from Azure",
      schema: Assignment,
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
        "A blueprint-assignment found by list, named from its ARM ID",
      schema: Assignment,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the blueprint-assignment, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a blueprint assignment.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the blueprint-assignment is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Delete a blueprint assignment.",
      arguments: z.object({
        "deleteBehavior": z.string().describe(
          "When deleteBehavior=all, the resources that were created by the blueprint assignment will be deleted. Known values: none, all.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List blueprint-assignment resources; each is stored as an item named from its ARM ID. Operations: list.",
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
    "whoIsBlueprint": {
      description: "Get Blueprints service SPN objectId",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["whoIsBlueprint"],
          "whoIsBlueprint",
          args,
          true,
        ),
    },
  },
};
