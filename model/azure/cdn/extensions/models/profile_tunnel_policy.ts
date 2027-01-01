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

// Auto-generated extension model for @swamp/azure/cdn/profile-tunnel-policy
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Cdn/profiles/tunnelPolicies.
 *
 * Gets an existing tunnel policy within a profile.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Cdn/profiles/{profileName}/tunnelPolicies/{tunnelPolicyName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-06-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Cdn/profiles/{profileName}/tunnelPolicies/{tunnelPolicyName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-06-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Cdn/profiles/{profileName}/tunnelPolicies/{tunnelPolicyName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-06-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Cdn/profiles/{profileName}/tunnelPolicies/{tunnelPolicyName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2024-06-01-preview",
    ],
  },
  "list:listByProfile": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Cdn/profiles/{profileName}/tunnelPolicies",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-06-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Cdn",
    "resourceType": "profiles/tunnelPolicies",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Cdn/profiles/{profileName}/tunnelPolicies/{tunnelPolicyName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "profileName": "profileName",
      "tunnelPolicyName": "name",
    },
    "knownApiVersions": [
      "2024-06-01-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const ActivatedResourceReferenceInput = z.object({
  "id": z.string().describe("Resource ID.").nullish(),
});

const ResourceReferenceInput = z.object({
  "id": z.string().describe("Resource ID.").nullish(),
});

const ActivatedResourceReferenceCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const ResourceReferenceCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const TunnelPolicyPropertiesCreate: z.ZodType = z.object({
  "tunnelType": z.string().nullish(),
  "domains": z.array(ActivatedResourceReferenceCreate).nullish(),
  "targetGroups": z.array(ResourceReferenceCreate).nullish(),
});

const ActivatedResourceReferenceUpdate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const ResourceReferenceUpdate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const TunnelPolicyUpdatePropertiesParametersUpdate: z.ZodType = z.object({
  "tunnelType": z.string().nullish(),
  "domains": z.array(ActivatedResourceReferenceUpdate).nullish(),
  "targetGroups": z.array(ResourceReferenceUpdate).nullish(),
});

const SystemData = z.looseObject({
  "createdBy": z.string().describe(
    "An identifier for the identity that created the resource",
  ).nullish(),
  "createdByType": z.string().describe(
    "The type of identity that created the resource",
  ).nullish(),
  "createdAt": z.string().describe("The timestamp of resource creation (UTC)")
    .nullish(),
  "lastModifiedBy": z.string().describe(
    "An identifier for the identity that last modified the resource",
  ).nullish(),
  "lastModifiedByType": z.string().describe(
    "The type of identity that last modified the resource",
  ).nullish(),
  "lastModifiedAt": z.string().describe(
    "The timestamp of resource last modification (UTC)",
  ).nullish(),
});

const ActivatedResourceReference = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "isActive": z.boolean().describe("Whether the resource is active or inactive")
    .nullish(),
});

const ResourceReference = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
});

const TunnelPolicyProperties = z.looseObject({
  "tunnelType": z.string().describe(
    "Protocol this tunnel will use for allowing traffic to backends.",
  ).nullish(),
  "domains": z.array(ActivatedResourceReference).describe(
    "Domains referenced by this tunnel policy.",
  ).nullish(),
  "targetGroups": z.array(ResourceReference).describe(
    "Target Groups referenced by this tunnel policy.",
  ).nullish(),
  "provisioningState": z.string().describe("Provisioning status").nullish(),
  "deploymentStatus": z.string().nullish(),
});

const TunnelPolicy = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "name": z.string().describe("Resource name.").nullish(),
  "type": z.string().describe("Resource type.").nullish(),
  "systemData": SystemData.describe("Read only system data").nullish(),
  "properties": TunnelPolicyProperties.describe(
    "The JSON object that contains the properties of the tunnel policy to create.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": TunnelPolicyPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": TunnelPolicyUpdatePropertiesParametersUpdate.nullish(),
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
  "profileName": z.string().describe("Path parameter profileName.").optional(),
  "name": z.string().describe(
    "Name of the profile-tunnel-policy (path parameter tunnelPolicyName).",
  ).optional(),
  "properties": z.object({
    "tunnelType": z.string().describe(
      "Protocol this tunnel will use for allowing traffic to backends. Known values: HttpConnect.",
    ).nullish(),
    "domains": z.array(ActivatedResourceReferenceInput).describe(
      "Domains referenced by this tunnel policy.",
    ).nullish(),
    "targetGroups": z.array(ResourceReferenceInput).describe(
      "Target Groups referenced by this tunnel policy.",
    ).nullish(),
  }).describe(
    "The JSON object that contains the properties of the tunnel policy to create.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Cdn/profiles/tunnelPolicies. Registered at `@swamp/azure/cdn/profile-tunnel-policy`. */
export const model = {
  type: "@swamp/azure/cdn/profile-tunnel-policy",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, profileName, name, properties",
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
        "Microsoft.Cdn/profiles/tunnelPolicies as last read from Azure",
      schema: TunnelPolicy,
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
        "A profile-tunnel-policy found by list, named from its ARM ID",
      schema: TunnelPolicy,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the profile-tunnel-policy, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets an existing tunnel policy within a profile.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the profile-tunnel-policy is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Updates an existing tunnel policy within a profile.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes an existing tunnel policy within profile.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List profile-tunnel-policy resources; each is stored as an item named from its ARM ID. Operations: listByProfile.",
      arguments: z.object({
        listOperation: z.enum(["listByProfile"]).default("listByProfile")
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
