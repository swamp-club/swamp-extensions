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

// Auto-generated extension model for @swamp/azure/machinelearningservices/workspace-linked-service
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.MachineLearningServices/workspaces/linkedServices.
 *
 * Get the detail of a linked service.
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
  type ModelContext,
  type OpDescriptor,
  readState,
  type ResourceDescriptor,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MachineLearningServices/workspaces/{workspaceName}/linkedServices/{linkName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2020-09-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MachineLearningServices/workspaces/{workspaceName}/linkedServices/{linkName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2020-09-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MachineLearningServices/workspaces/{workspaceName}/linkedServices/{linkName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2020-09-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.MachineLearningServices",
    "resourceType": "workspaces/linkedServices",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MachineLearningServices/workspaces/{workspaceName}/linkedServices/{linkName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "workspaceName": "workspaceName",
      "linkName": "name",
    },
    "knownApiVersions": [
      "2020-09-01-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const UserAssignedIdentityInput = z.object({});

const IdentityInput = z.object({
  "type": z.enum([
    "SystemAssigned",
    "SystemAssigned,UserAssigned",
    "UserAssigned",
    "None",
  ]).describe("The identity type.").nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityInput.nullable(),
  ).describe("The user assigned identities associated with the resource.")
    .nullish(),
});

const LinkedServicePropsInput = z.object({
  "linkedServiceResourceId": z.string().describe(
    "ResourceId of the link target of the linked service.",
  ),
  "linkType": z.enum(["Synapse"]).describe("Type of the link target.")
    .nullish(),
  "createdTime": z.string().describe("The creation time of the linked service.")
    .nullish(),
  "modifiedTime": z.string().describe(
    "The last modified time of the linked service.",
  ).nullish(),
});

const UserAssignedIdentityCreate: z.ZodType = z.object({});

const IdentityCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityCreate.nullable(),
  ).nullish(),
});

const LinkedServicePropsCreate: z.ZodType = z.object({
  "linkedServiceResourceId": z.string().nullish(),
  "linkType": z.string().nullish(),
  "createdTime": z.string().nullish(),
  "modifiedTime": z.string().nullish(),
});

const UserAssignedIdentity = z.looseObject({
  "principalId": z.string().describe(
    "The principal ID of the user assigned identity.",
  ).nullish(),
  "tenantId": z.string().describe(
    "The tenant ID of the user assigned identity.",
  ).nullish(),
  "clientId": z.string().describe(
    "The clientId(aka appId) of the user assigned identity.",
  ).nullish(),
});

const Identity = z.looseObject({
  "principalId": z.string().describe("The principal ID of resource identity.")
    .nullish(),
  "tenantId": z.string().describe("The tenant ID of resource.").nullish(),
  "type": z.string().describe("The identity type.").nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentity.nullable(),
  ).describe("The user assigned identities associated with the resource.")
    .nullish(),
});

const LinkedServiceProps = z.looseObject({
  "linkedServiceResourceId": z.string().describe(
    "ResourceId of the link target of the linked service.",
  ).nullish(),
  "linkType": z.string().describe("Type of the link target.").nullish(),
  "createdTime": z.string().describe("The creation time of the linked service.")
    .nullish(),
  "modifiedTime": z.string().describe(
    "The last modified time of the linked service.",
  ).nullish(),
});

const LinkedServiceResponse = z.looseObject({
  "id": z.string().describe("ResourceId of the link of the linked service.")
    .nullish(),
  "name": z.string().describe("Friendly name of the linked service.").nullish(),
  "type": z.string().describe("Resource type of linked service.").nullish(),
  "location": z.string().describe("location of the linked service.").nullish(),
  "identity": Identity.describe("Identity for the resource.").nullish(),
  "properties": LinkedServiceProps.describe(
    "LinkedService specific properties.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "name": z.string().nullish(),
  "location": z.string().nullish(),
  "identity": IdentityCreate.nullish(),
  "properties": LinkedServicePropsCreate.nullish(),
});

const REQUIRED: string[] = [];

/** The PUT body: the Create-visible fields of the global arguments. */
const CREATE_BODY: BodySpec = { schema: CreateBodySchema };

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
  "workspaceName": z.string().describe("Path parameter workspaceName.")
    .optional(),
  "name": z.string().describe(
    "Name of the workspace-linked-service (path parameter linkName).",
  ).optional(),
  "location": z.string().describe("location of the linked service.").nullish(),
  "identity": IdentityInput.describe("Identity for the resource.").nullish(),
  "properties": LinkedServicePropsInput.describe(
    "LinkedService specific properties.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.MachineLearningServices/workspaces/linkedServices. Registered at `@swamp/azure/machinelearningservices/workspace-linked-service`. */
export const model = {
  type: "@swamp/azure/machinelearningservices/workspace-linked-service",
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
        "Microsoft.MachineLearningServices/workspaces/linkedServices as last read from Azure",
      schema: LinkedServiceResponse,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
    result: {
      description: "Response body of an action",
      schema: z.looseObject({}),
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the workspace-linked-service, or converge it to the definition (PUT is idempotent).",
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
      description: "Get the detail of a linked service.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the workspace-linked-service is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Delete a linked service.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
  },
};
