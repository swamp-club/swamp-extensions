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

// Auto-generated extension model for @swamp/azure/networksecurity/neuro-shield-protected-resource
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.NetworkSecurity/neuroShields/protectedResources.
 *
 * Azure Resource Manager proxy child resource representing a protected resource.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetworkSecurity/neuroShields/{neuroShieldName}/protectedResources/{protectedResourceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01-preview",
    ],
    "headers": [
      {
        "arg": "If-Match",
        "wire": "If-Match",
      },
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetworkSecurity/neuroShields/{neuroShieldName}/protectedResources/{protectedResourceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetworkSecurity/neuroShields/{neuroShieldName}/protectedResources/{protectedResourceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-10-01-preview",
    ],
    "headers": [
      {
        "arg": "If-Match",
        "wire": "If-Match",
      },
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetworkSecurity/neuroShields/{neuroShieldName}/protectedResources",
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
      "2026-10-01-preview",
    ],
  },
  "triggerInventoryUpload": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetworkSecurity/neuroShields/{neuroShieldName}/protectedResources/{protectedResourceName}/triggerInventoryUpload",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.NetworkSecurity",
    "resourceType": "neuroShields/protectedResources",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetworkSecurity/neuroShields/{neuroShieldName}/protectedResources/{protectedResourceName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "neuroShieldName": "neuroShieldName",
      "protectedResourceName": "name",
    },
    "knownApiVersions": [
      "2026-10-01-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const NeuroShieldProtectedResourceUserAssignedIdentityInput = z.object({
  "principalId": z.string().describe(
    "Microsoft Entra service principal ID of the target's user-assigned identity.\nA non-null, nonzero value is required when using UserAssigned. Set at create; cannot change.",
  ).nullish(),
  "clientId": z.string().describe(
    "Microsoft Entra client ID of the target's user-assigned identity.\nA non-null, nonzero value is required when using UserAssigned. Set at create; cannot change.",
  ).nullish(),
});

const NeuroShieldProtectedResourceIdentityInput = z.object({
  "principalId": z.string().describe(
    "Microsoft Entra service principal ID of the target's system-assigned identity.\nA nonzero value is required for SystemAssigned; omit for UserAssigned. Set at create; cannot change.",
  ).nullish(),
  "tenantId": z.string().describe(
    "Microsoft Entra tenant ID of the target's system-assigned identity.\nA nonzero value is required for SystemAssigned; omit for UserAssigned. Set at create; cannot change.",
  ).nullish(),
  "type": z.string().describe(
    "Type of the target identity. None, SystemAssigned, and UserAssigned are supported.\nThe declared combined system/user-assigned value is rejected by the operation.\nThere is no default when an identity object is supplied. Known values: None, SystemAssigned, UserAssigned, SystemAssigned,UserAssigned, SystemAssigned, UserAssigned.",
  ),
  "userAssignedIdentities": z.record(
    z.string(),
    NeuroShieldProtectedResourceUserAssignedIdentityInput.nullable(),
  ).describe(
    "User-assigned identities keyed by Azure Resource Manager resource ID.\nFor UserAssigned, supply exactly one non-null entry with a nonblank key and\nnonzero principalId and clientId. Other identity kinds reject a nonempty map.",
  ).nullish(),
});

const NeuroShieldProtectedResourcePropertiesInput = z.object({
  "targetResourceId": z.string().describe(
    "Azure Resource Manager resource ID of the target virtual machine or virtual machine scale set. Set at create; cannot change.",
  ),
  "targetIdentity": NeuroShieldProtectedResourceIdentityInput.describe(
    "The optional customer VM or VMSS identity used by the Neuron agent. Omission\nand explicit None are accepted on create. SystemAssigned requires nonzero\nprincipalId and tenantId; UserAssigned requires exactly one non-null dictionary\nentry with nonzero principalId and clientId and no top-level IDs. The declared\ncombined identity kind is rejected. Caller-supplied identifiers are returned\non read; service-side verification of their association with the target remains\nrequired. Omission on update preserves the stored identity; a supplied identity\nmust be unchanged. Explicit None cannot clear an existing identity. Changing\nidentity requires deleting and recreating the protected resource. Set at create; cannot change.",
  ).nullish(),
});

const NeuroShieldProtectedResourceUserAssignedIdentityCreate: z.ZodType = z
  .object({
    "principalId": z.string().nullish(),
    "clientId": z.string().nullish(),
  });

const NeuroShieldProtectedResourceIdentityCreate: z.ZodType = z.object({
  "principalId": z.string().nullish(),
  "tenantId": z.string().nullish(),
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    NeuroShieldProtectedResourceUserAssignedIdentityCreate.nullable(),
  ).nullish(),
});

const NeuroShieldProtectedResourcePropertiesCreate: z.ZodType = z.object({
  "targetResourceId": z.string().nullish(),
  "targetIdentity": NeuroShieldProtectedResourceIdentityCreate.nullish(),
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

const NeuroShieldProtectedResourceUserAssignedIdentity = z.looseObject({
  "principalId": z.string().describe(
    "Microsoft Entra service principal ID of the target's user-assigned identity.\nA non-null, nonzero value is required when using UserAssigned.",
  ).nullish(),
  "clientId": z.string().describe(
    "Microsoft Entra client ID of the target's user-assigned identity.\nA non-null, nonzero value is required when using UserAssigned.",
  ).nullish(),
});

const NeuroShieldProtectedResourceIdentity = z.looseObject({
  "principalId": z.string().describe(
    "Microsoft Entra service principal ID of the target's system-assigned identity.\nA nonzero value is required for SystemAssigned; omit for UserAssigned.",
  ).nullish(),
  "tenantId": z.string().describe(
    "Microsoft Entra tenant ID of the target's system-assigned identity.\nA nonzero value is required for SystemAssigned; omit for UserAssigned.",
  ).nullish(),
  "type": z.string().describe(
    "Type of the target identity. None, SystemAssigned, and UserAssigned are supported.\nThe declared combined system/user-assigned value is rejected by the operation.\nThere is no default when an identity object is supplied.",
  ).nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    NeuroShieldProtectedResourceUserAssignedIdentity.nullable(),
  ).describe(
    "User-assigned identities keyed by Azure Resource Manager resource ID.\nFor UserAssigned, supply exactly one non-null entry with a nonblank key and\nnonzero principalId and clientId. Other identity kinds reject a nonempty map.",
  ).nullish(),
});

const NeuroShieldAgentHealth = z.looseObject({
  "lastSeenTime": z.string().describe(
    "The most recent time a liveness signal was observed. The value is absent until the first signal is received.",
  ).nullish(),
});

const NeuroShieldInventoryUploadRequestMetadata = z.looseObject({
  "requestId": z.string().describe("The stable identifier for the request.")
    .nullish(),
  "requestedAt": z.string().describe(
    "The time when the resource provider accepted the request.",
  ).nullish(),
  "expiresAt": z.string().describe(
    "The time after which Neuron agents must stop observing the request.",
  ).nullish(),
});

const NeuroShieldProtectedResourceProperties = z.looseObject({
  "provisioningState": z.union([
    z.string(),
    z.literal("Creating"),
    z.literal("Updating"),
    z.literal("Deleting"),
  ]).describe("Provisioning state of the protected resource.").nullish(),
  "targetResourceId": z.string().describe(
    "Azure Resource Manager resource ID of the target virtual machine or virtual machine scale set.",
  ).nullish(),
  "targetIdentity": NeuroShieldProtectedResourceIdentity.describe(
    "The optional customer VM or VMSS identity used by the Neuron agent. Omission\nand explicit None are accepted on create. SystemAssigned requires nonzero\nprincipalId and tenantId; UserAssigned requires exactly one non-null dictionary\nentry with nonzero principalId and clientId and no top-level IDs. The declared\ncombined identity kind is rejected. Caller-supplied identifiers are returned\non read; service-side verification of their association with the target remains\nrequired. Omission on update preserves the stored identity; a supplied identity\nmust be unchanged. Explicit None cannot clear an existing identity. Changing\nidentity requires deleting and recreating the protected resource.",
  ).nullish(),
  "agentHealth": NeuroShieldAgentHealth.describe(
    "Approximate health of the Neuron agent, derived from its most recent authenticated data-plane signal.",
  ).nullish(),
  "inventoryUploadRequest": NeuroShieldInventoryUploadRequestMetadata.describe(
    "The current on-demand inventory upload request, when one is active.",
  ).nullish(),
});

const NeuroShieldProtectedResource = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the protected resource.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": NeuroShieldProtectedResourceProperties.describe(
    "Properties of the protected resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": NeuroShieldProtectedResourcePropertiesCreate.nullish(),
});

const REQUIRED: string[] = ["properties"];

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
  "neuroShieldName": z.string().describe("Path parameter neuroShieldName.")
    .optional(),
  "name": z.string().describe(
    "Name of the neuro-shield-protected-resource (path parameter protectedResourceName).",
  ).optional(),
  "properties": NeuroShieldProtectedResourcePropertiesInput.describe(
    "Properties of the protected resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.NetworkSecurity/neuroShields/protectedResources. Registered at `@swamp/azure/networksecurity/neuro-shield-protected-resource`. */
export const model = {
  type: "@swamp/azure/networksecurity/neuro-shield-protected-resource",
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
        "Microsoft.NetworkSecurity/neuroShields/protectedResources as last read from Azure",
      schema: NeuroShieldProtectedResource,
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
        "A neuro-shield-protected-resource found by list, named from its ARM ID",
      schema: NeuroShieldProtectedResource,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the neuro-shield-protected-resource, or converge it to the definition (PUT is idempotent).",
      arguments: z.object({
        "If-Match": z.string().describe(
          "The entity tag that makes the request conditional.",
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
      description: "Gets a protected resource under a NeuroShield resource.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the neuro-shield-protected-resource is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Deletes a protected resource under a NeuroShield resource.",
      arguments: z.object({
        "If-Match": z.string().describe(
          "The entity tag that makes the request conditional.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List neuro-shield-protected-resource resources; each is stored as an item named from its ARM ID. Operations: list.",
      arguments: z.object({
        listOperation: z.enum(["list"]).default("list")
          .describe("Which list operation to call"),
        "$top": z.number().int().describe(
          "The maximum number of items to return.",
        ).optional(),
        "$skipToken": z.string().describe(
          "The continuation token used to retrieve the next page.",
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
    "triggerInventoryUpload": {
      description:
        "Requests a fresh inventory upload from the Neuron agents associated with a protected resource.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["triggerInventoryUpload"],
          "triggerInventoryUpload",
          args,
          true,
        ),
    },
  },
};
