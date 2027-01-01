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

// Auto-generated extension model for @swamp/azure/azurestackhci/virtual-machine-guest-agent
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.AzureStackHCI/virtualMachines/guestAgents.
 *
 * Implements GuestAgent GET method.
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
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureStackHCI/virtualMachines/{virtualMachineName}/guestAgents/{name}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2022-12-15-preview",
      "2021-09-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureStackHCI/virtualMachines/{virtualMachineName}/guestAgents/{name}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2022-12-15-preview",
      "2021-09-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureStackHCI/virtualMachines/{virtualMachineName}/guestAgents/{name}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2022-12-15-preview",
      "2021-09-01-preview",
    ],
  },
  "list:listByVirtualMachines": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureStackHCI/virtualMachines/{virtualMachineName}/guestAgents",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2022-12-15-preview",
      "2021-09-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.AzureStackHCI",
    "resourceType": "virtualMachines/guestAgents",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureStackHCI/virtualMachines/{virtualMachineName}/guestAgents/{name}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "virtualMachineName": "virtualMachineName",
      "name": "name",
    },
    "knownApiVersions": [
      "2022-12-15-preview",
      "2021-09-01-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const GuestCredentialInput = z.object({
  "username": z.string().describe("The username to connect with the guest.")
    .nullish(),
  "password": z.string().meta({ sensitive: true }).describe(
    "The password to connect with the guest.",
  ).nullish(),
});

const HttpProxyConfigurationInput = z.object({
  "httpsProxy": z.string().describe("The httpsProxy url.").nullish(),
});

const GuestAgentPropertiesInput = z.object({
  "credentials": GuestCredentialInput.describe(
    "Username / Password Credentials to provision guest agent.",
  ).nullish(),
  "httpProxyConfig": HttpProxyConfigurationInput.describe(
    "HTTP Proxy configuration for the VM.",
  ).nullish(),
  "provisioningAction": z.string().describe(
    "The guest agent provisioning action. Known values: install, uninstall, repair.",
  ).nullish(),
});

const GuestCredentialCreate: z.ZodType = z.object({
  "username": z.string().nullish(),
  "password": z.string().nullish(),
});

const HttpProxyConfigurationCreate: z.ZodType = z.object({
  "httpsProxy": z.string().nullish(),
});

const GuestAgentPropertiesCreate: z.ZodType = z.object({
  "credentials": GuestCredentialCreate.nullish(),
  "httpProxyConfig": HttpProxyConfigurationCreate.nullish(),
  "provisioningAction": z.string().nullish(),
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

const GuestCredential = z.looseObject({
  "username": z.string().describe("The username to connect with the guest.")
    .nullish(),
  "password": z.string().meta({ sensitive: true }).describe(
    "The password to connect with the guest.",
  ).nullish(),
});

const HttpProxyConfiguration = z.looseObject({
  "httpsProxy": z.string().describe("The httpsProxy url.").nullish(),
});

const GuestAgentProperties = z.looseObject({
  "credentials": GuestCredential.describe(
    "Username / Password Credentials to provision guest agent.",
  ).nullish(),
  "httpProxyConfig": HttpProxyConfiguration.describe(
    "HTTP Proxy configuration for the VM.",
  ).nullish(),
  "provisioningAction": z.string().describe(
    "The guest agent provisioning action.",
  ).nullish(),
  "status": z.string().describe("The guest agent status.").nullish(),
  "provisioningState": z.string().describe("The provisioning state.").nullish(),
});

const GuestAgent = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the resource").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe("The system data.").nullish(),
  "properties": GuestAgentProperties.describe("Resource properties.").nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": GuestAgentPropertiesCreate.nullish(),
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
  "virtualMachineName": z.string().describe(
    "Path parameter virtualMachineName.",
  ).optional(),
  "name": z.string().describe(
    "Name of the virtual-machine-guest-agent (path parameter name).",
  ).optional(),
  "properties": GuestAgentPropertiesInput.describe("Resource properties.")
    .nullish(),
});

/** Swamp extension model for Microsoft.AzureStackHCI/virtualMachines/guestAgents. Registered at `@swamp/azure/azurestackhci/virtual-machine-guest-agent`. */
export const model = {
  type: "@swamp/azure/azurestackhci/virtual-machine-guest-agent",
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
        "Microsoft.AzureStackHCI/virtualMachines/guestAgents as last read from Azure",
      schema: GuestAgent,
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
        "A virtual-machine-guest-agent found by list, named from its ARM ID",
      schema: GuestAgent,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the virtual-machine-guest-agent, or converge it to the definition (PUT is idempotent).",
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
      description: "Implements GuestAgent GET method.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the virtual-machine-guest-agent is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Implements GuestAgent DELETE method.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List virtual-machine-guest-agent resources; each is stored as an item named from its ARM ID. Operations: listByVirtualMachines.",
      arguments: z.object({
        listOperation: z.enum(["listByVirtualMachines"]).default(
          "listByVirtualMachines",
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
