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

// Auto-generated extension model for @swamp/azure/mission/virtual-enclave-enclave-endpoint
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Mission/virtualEnclaves/enclaveEndpoints.
 *
 * EnclaveEndpoint Model Resource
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Mission/virtualEnclaves/{virtualEnclaveName}/enclaveEndpoints/{enclaveEndpointName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01-preview",
      "2026-10-01-preview",
      "2026-04-01",
      "2026-03-01-preview",
      "2025-11-01-preview",
      "2025-05-01-preview",
      "2024-12-01-preview",
      "2024-06-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Mission/virtualEnclaves/{virtualEnclaveName}/enclaveEndpoints/{enclaveEndpointName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01-preview",
      "2026-10-01-preview",
      "2026-04-01",
      "2026-03-01-preview",
      "2025-11-01-preview",
      "2025-05-01-preview",
      "2024-12-01-preview",
      "2024-06-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Mission/virtualEnclaves/{virtualEnclaveName}/enclaveEndpoints/{enclaveEndpointName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01-preview",
      "2026-10-01-preview",
      "2026-04-01",
      "2026-03-01-preview",
      "2025-11-01-preview",
      "2025-05-01-preview",
      "2024-12-01-preview",
      "2024-06-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Mission/virtualEnclaves/{virtualEnclaveName}/enclaveEndpoints/{enclaveEndpointName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-11-01-preview",
      "2026-10-01-preview",
      "2026-04-01",
      "2026-03-01-preview",
      "2025-11-01-preview",
      "2025-05-01-preview",
      "2024-12-01-preview",
      "2024-06-01-preview",
    ],
  },
  "list:listByEnclaveResource": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Mission/virtualEnclaves/{virtualEnclaveName}/enclaveEndpoints",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01-preview",
      "2026-10-01-preview",
      "2026-04-01",
      "2026-03-01-preview",
      "2025-11-01-preview",
      "2025-05-01-preview",
      "2024-12-01-preview",
      "2024-06-01-preview",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Mission/virtualEnclaves/{virtualEnclaveName}/enclaveEndpoints",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01-preview",
      "2026-10-01-preview",
      "2026-04-01",
      "2026-03-01-preview",
      "2025-11-01-preview",
      "2025-05-01-preview",
      "2024-12-01-preview",
      "2024-06-01-preview",
    ],
  },
  "handleApprovalCreation": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Mission/virtualEnclaves/{virtualEnclaveName}/enclaveEndpoints/{enclaveEndpointName}/handleApprovalCreation",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "resourceId",
        "wire": "resourceId",
      },
      {
        "arg": "resourceRequestAction",
        "wire": "resourceRequestAction",
      },
      {
        "arg": "approvalStatus",
        "wire": "approvalStatus",
      },
      {
        "arg": "approvalCallbackPayload",
        "wire": "approvalCallbackPayload",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01-preview",
      "2026-10-01-preview",
      "2026-04-01",
      "2026-03-01-preview",
      "2025-11-01-preview",
      "2025-05-01-preview",
    ],
  },
  "handleApprovalDeletion": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Mission/virtualEnclaves/{virtualEnclaveName}/enclaveEndpoints/{enclaveEndpointName}/handleApprovalDeletion",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "resourceRequestAction",
        "wire": "resourceRequestAction",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01-preview",
      "2026-10-01-preview",
      "2026-04-01",
      "2026-03-01-preview",
      "2025-11-01-preview",
      "2025-05-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Mission",
    "resourceType": "virtualEnclaves/enclaveEndpoints",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Mission/virtualEnclaves/{virtualEnclaveName}/enclaveEndpoints/{enclaveEndpointName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "virtualEnclaveName": "virtualEnclaveName",
      "enclaveEndpointName": "name",
    },
    "knownApiVersions": [
      "2026-11-01-preview",
      "2026-10-01-preview",
      "2026-04-01",
      "2026-03-01-preview",
      "2025-11-01-preview",
      "2025-05-01-preview",
      "2024-12-01-preview",
      "2024-06-01-preview",
    ],
    "fieldVersions": [
      [
        "properties.approvalRequired",
        null,
        "2026-04-01",
      ],
      [
        "properties.updateMode",
        "2026-04-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const EnclaveEndpointDestinationRuleInput = z.object({
  "protocols": z.array(z.string()).describe(
    "Protocols. Options specified by Endpoint Protocol Enum.",
  ).nullish(),
  "endpointRuleName": z.string().describe("Endpoint Rule Name.").nullish(),
  "destination": z.string().describe(
    "Destination address. Can include multiple CIDR/IP Addresses or fqdn tags or fqdns (for community endpoint) separated by commas.",
  ).nullish(),
  "ports": z.string().describe(
    "Port. Can include multiple ports separated by commas or a range indicated by a hyphen.",
  ).nullish(),
});

const EnclaveEndpointDestinationRuleCreate: z.ZodType = z.object({
  "protocols": z.array(z.string()).nullish(),
  "endpointRuleName": z.string().nullish(),
  "destination": z.string().nullish(),
  "ports": z.string().nullish(),
});

const EnclaveEndpointPropertiesCreate: z.ZodType = z.object({
  "ruleCollection": z.array(EnclaveEndpointDestinationRuleCreate).nullish(),
  "approvalRequired": z.boolean().nullish(),
  "updateMode": z.string().nullish(),
});

const EnclaveEndpointDestinationRuleUpdate: z.ZodType = z.object({
  "protocols": z.array(z.string()).nullish(),
  "endpointRuleName": z.string().nullish(),
  "destination": z.string().nullish(),
  "ports": z.string().nullish(),
});

const EnclaveEndpointPatchPropertiesUpdate: z.ZodType = z.object({
  "ruleCollection": z.array(EnclaveEndpointDestinationRuleUpdate).nullish(),
  "approvalRequired": z.boolean().nullish(),
  "updateMode": z.string().nullish(),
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

const EnclaveEndpointDestinationRule = z.looseObject({
  "protocols": z.array(z.string()).describe(
    "Protocols. Options specified by Endpoint Protocol Enum.",
  ).nullish(),
  "endpointRuleName": z.string().describe("Endpoint Rule Name.").nullish(),
  "destination": z.string().describe(
    "Destination address. Can include multiple CIDR/IP Addresses or fqdn tags or fqdns (for community endpoint) separated by commas.",
  ).nullish(),
  "ports": z.string().describe(
    "Port. Can include multiple ports separated by commas or a range indicated by a hyphen.",
  ).nullish(),
});

const EnclaveEndpointProperties = z.looseObject({
  "ruleCollection": z.array(EnclaveEndpointDestinationRule).describe(
    "Enclave Endpoint Rule Collection.",
  ).nullish(),
  "resourceCollection": z.array(z.string()).describe(
    "List of resource ids created by community endpoint.",
  ).nullish(),
  "provisioningState": z.union([
    z.string(),
    z.literal("Accepted"),
    z.literal("Creating"),
    z.literal("Deleting"),
    z.literal("NotSpecified"),
    z.literal("Running"),
    z.literal("Updating"),
  ]).describe("Provisioning State.").nullish(),
  "approvalRequired": z.boolean().describe(
    "Whether approval is needed for the connection (True or False).",
  ).nullish(),
  "updateMode": z.string().describe(
    "Whether update mode is automatic or manual.",
  ).nullish(),
});

const EnclaveEndpointResource = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the Enclave Endpoint Resource")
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
  "properties": EnclaveEndpointProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": EnclaveEndpointPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": EnclaveEndpointPatchPropertiesUpdate.nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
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
  "virtualEnclaveName": z.string().describe(
    "Path parameter virtualEnclaveName.",
  ).optional(),
  "name": z.string().describe(
    "Name of the virtual-enclave-enclave-endpoint (path parameter enclaveEndpointName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": z.object({
    "ruleCollection": z.array(EnclaveEndpointDestinationRuleInput).describe(
      "Enclave Endpoint Rule Collection.",
    ).nullish(),
    "approvalRequired": z.boolean().describe(
      "Whether approval is needed for the connection (True or False).",
    ).nullish(),
    "updateMode": z.string().describe(
      "Whether update mode is automatic or manual. Known values: Automatic, Manual.",
    ).nullish(),
  }).describe("The resource-specific properties for this resource.").nullish(),
});

/** Swamp extension model for Microsoft.Mission/virtualEnclaves/enclaveEndpoints. Registered at `@swamp/azure/mission/virtual-enclave-enclave-endpoint`. */
export const model = {
  type: "@swamp/azure/mission/virtual-enclave-enclave-endpoint",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, virtualEnclaveName, name, tags, location, properties",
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
      toVersion: "2026.12.31.1",
      description: "API versions added: 2026-11-01-preview",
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
        "Microsoft.Mission/virtualEnclaves/enclaveEndpoints as last read from Azure",
      schema: EnclaveEndpointResource,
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
        "A virtual-enclave-enclave-endpoint found by list, named from its ARM ID",
      schema: EnclaveEndpointResource,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the virtual-enclave-enclave-endpoint, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a EnclaveEndpointResource",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the virtual-enclave-enclave-endpoint is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update a EnclaveEndpointResource",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete a EnclaveEndpointResource",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List virtual-enclave-enclave-endpoint resources; each is stored as an item named from its ARM ID. Operations: listByEnclaveResource, listBySubscription.",
      arguments: z.object({
        listOperation: z.enum(["listByEnclaveResource", "listBySubscription"])
          .default("listByEnclaveResource")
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
    "handleApprovalCreation": {
      description: "Callback that triggers on approval state change.",
      arguments: z.object({
        "resourceId": z.string().describe(
          "Resource Id of the item being approved or rejected",
        ).nullish(),
        "resourceRequestAction": z.string().describe(
          "Resource request action indicating action which needed to be performed upon calling approval-callback post action Known values: Create, Delete, Update, Reset.",
        ).nullish(),
        "approvalStatus": z.string().describe(
          "Approval status indicating 'Approved' or 'Rejected' Known values: Approved, Rejected.",
        ).nullish(),
        "approvalCallbackPayload": z.string().describe(
          "Payload requested by client upon approval action",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["handleApprovalCreation"],
          "handleApprovalCreation",
          args,
          true,
        ),
    },
    "handleApprovalDeletion": {
      description: "Callback that triggers on approval deletion state change.",
      arguments: z.object({
        "resourceRequestAction": z.string().describe(
          "Resource request action indicating action which needed to be performed upon calling approval-deletion-callback post action Known values: Create, Delete, Update.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["handleApprovalDeletion"],
          "handleApprovalDeletion",
          args,
          true,
        ),
    },
  },
};
