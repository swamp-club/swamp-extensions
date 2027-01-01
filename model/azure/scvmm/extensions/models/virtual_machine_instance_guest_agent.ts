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

// Auto-generated extension model for @swamp/azure/scvmm/virtual-machine-instance-guest-agent
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.ScVmm/virtualMachineInstances/guestAgents.
 *
 * Defines the GuestAgent.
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
      "/{resourceUri}/providers/Microsoft.ScVmm/virtualMachineInstances/default/guestAgents/default",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-03-13",
      "2024-06-01",
      "2023-10-07",
      "2023-04-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/{resourceUri}/providers/Microsoft.ScVmm/virtualMachineInstances/default/guestAgents/default",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-03-13",
      "2024-06-01",
      "2023-10-07",
      "2023-04-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/{resourceUri}/providers/Microsoft.ScVmm/virtualMachineInstances/default/guestAgents/default",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2025-03-13",
      "2024-06-01",
      "2023-10-07",
      "2023-04-01-preview",
    ],
  },
  "list:listByVirtualMachineInstance": {
    "verb": "GET",
    "path":
      "/{resourceUri}/providers/Microsoft.ScVmm/virtualMachineInstances/default/guestAgents",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-03-13",
      "2024-06-01",
      "2023-10-07",
      "2023-04-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.ScVmm",
    "resourceType": "virtualMachineInstances/guestAgents",
    "instancePath":
      "/{resourceUri}/providers/Microsoft.ScVmm/virtualMachineInstances/default/guestAgents/default",
    "pathParams": {
      "resourceUri": "resourceUri",
    },
    "knownApiVersions": [
      "2025-03-13",
      "2024-06-01",
      "2023-10-07",
      "2023-04-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2023-10-07",
        null,
      ],
      [
        "properties",
        "2023-10-07",
        null,
      ],
      [
        "properties.credentials",
        "2023-10-07",
        null,
      ],
      [
        "properties.credentials.username",
        "2023-10-07",
        null,
      ],
      [
        "properties.credentials.password",
        "2023-10-07",
        null,
      ],
      [
        "properties.httpProxyConfig",
        "2023-10-07",
        null,
      ],
      [
        "properties.httpProxyConfig.httpsProxy",
        "2023-10-07",
        null,
      ],
      [
        "properties.provisioningAction",
        "2023-10-07",
        null,
      ],
      [
        "properties.privateLinkScopeResourceId",
        "2024-06-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const GuestCredentialInput = z.object({
  "username": z.string().describe(
    "Gets or sets username to connect with the guest.",
  ),
  "password": z.string().meta({ sensitive: true }).describe(
    "Gets or sets the password to connect with the guest.",
  ),
});

const HttpProxyConfigurationInput = z.object({
  "httpsProxy": z.string().describe("Gets or sets httpsProxy url.").nullish(),
});

const GuestAgentPropertiesInput = z.object({
  "credentials": GuestCredentialInput.describe(
    "Username / Password Credentials to provision guest agent.",
  ).nullish(),
  "httpProxyConfig": HttpProxyConfigurationInput.describe(
    "HTTP Proxy configuration for the VM.",
  ).nullish(),
  "provisioningAction": z.string().describe(
    "Gets or sets the guest agent provisioning action. Known values: install, uninstall, repair.",
  ).nullish(),
  "privateLinkScopeResourceId": z.string().describe(
    "The resource id of the private link scope this machine is assigned to, if any.",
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
  "privateLinkScopeResourceId": z.string().nullish(),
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
  "username": z.string().describe(
    "Gets or sets username to connect with the guest.",
  ).nullish(),
  "password": z.string().meta({ sensitive: true }).describe(
    "Gets or sets the password to connect with the guest.",
  ).nullish(),
});

const HttpProxyConfiguration = z.looseObject({
  "httpsProxy": z.string().describe("Gets or sets httpsProxy url.").nullish(),
});

const GuestAgentProperties = z.looseObject({
  "uuid": z.string().describe("Gets a unique identifier for this resource.")
    .nullish(),
  "credentials": GuestCredential.describe(
    "Username / Password Credentials to provision guest agent.",
  ).nullish(),
  "httpProxyConfig": HttpProxyConfiguration.describe(
    "HTTP Proxy configuration for the VM.",
  ).nullish(),
  "provisioningAction": z.string().describe(
    "Gets or sets the guest agent provisioning action.",
  ).nullish(),
  "status": z.string().describe("Gets the guest agent status.").nullish(),
  "customResourceName": z.string().describe(
    "Gets the name of the corresponding resource in Kubernetes.",
  ).nullish(),
  "provisioningState": z.union([
    z.string(),
    z.string(),
    z.literal("Provisioning"),
    z.literal("Updating"),
    z.literal("Deleting"),
    z.literal("Accepted"),
    z.literal("Created"),
  ]).describe("Provisioning state of the resource.").nullish(),
  "privateLinkScopeResourceId": z.string().describe(
    "The resource id of the private link scope this machine is assigned to, if any.",
  ).nullish(),
});

const GuestAgent = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Name of the guest agent.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": GuestAgentProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": GuestAgentPropertiesCreate.nullish(),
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
  "resourceUri": z.string().describe(
    "Resource ID this virtual-machine-instance-guest-agent applies to (path parameter resourceUri).",
  ).optional(),
  "properties": GuestAgentPropertiesInput.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.ScVmm/virtualMachineInstances/guestAgents. Registered at `@swamp/azure/scvmm/virtual-machine-instance-guest-agent`. */
export const model = {
  type: "@swamp/azure/scvmm/virtual-machine-instance-guest-agent",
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
        "Microsoft.ScVmm/virtualMachineInstances/guestAgents as last read from Azure",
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
        "A virtual-machine-instance-guest-agent found by list, named from its ARM ID",
      schema: GuestAgent,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the virtual-machine-instance-guest-agent, or converge it to the definition (PUT is idempotent).",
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
        "Refresh stored state from Azure; records notFound when the virtual-machine-instance-guest-agent is gone.",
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
        "List virtual-machine-instance-guest-agent resources; each is stored as an item named from its ARM ID. Operations: listByVirtualMachineInstance.",
      arguments: z.object({
        listOperation: z.enum(["listByVirtualMachineInstance"]).default(
          "listByVirtualMachineInstance",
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
