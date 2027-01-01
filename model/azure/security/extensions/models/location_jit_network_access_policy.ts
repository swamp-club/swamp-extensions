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

// Auto-generated extension model for @swamp/azure/security/location-jit-network-access-policy
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Security/locations/jitNetworkAccessPolicies.
 *
 * Concrete proxy resource types can be created by aliasing this type using a specific property type.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Security/locations/{ascLocation}/jitNetworkAccessPolicies/{jitNetworkAccessPolicyName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2020-01-01",
      "2015-06-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Security/locations/{ascLocation}/jitNetworkAccessPolicies/{jitNetworkAccessPolicyName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2020-01-01",
      "2015-06-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Security/locations/{ascLocation}/jitNetworkAccessPolicies/{jitNetworkAccessPolicyName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2020-01-01",
      "2015-06-01-preview",
    ],
  },
  "list:listByResourceGroupAndRegion": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Security/locations/{ascLocation}/jitNetworkAccessPolicies",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2020-01-01",
      "2015-06-01-preview",
    ],
  },
  "initiate": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Security/locations/{ascLocation}/jitNetworkAccessPolicies/{jitNetworkAccessPolicyName}/{jitNetworkAccessPolicyInitiateType}",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "virtualMachines",
        "wire": "virtualMachines",
      },
      {
        "arg": "justification",
        "wire": "justification",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2020-01-01",
      "2015-06-01-preview",
    ],
    "pathArgs": {
      "jitNetworkAccessPolicyInitiateType":
        "jitNetworkAccessPolicyInitiateType",
    },
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Security",
    "resourceType": "locations/jitNetworkAccessPolicies",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Security/locations/{ascLocation}/jitNetworkAccessPolicies/{jitNetworkAccessPolicyName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "ascLocation": "ascLocation",
      "jitNetworkAccessPolicyName": "name",
    },
    "knownApiVersions": [
      "2020-01-01",
      "2015-06-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2026-01-01",
        null,
      ],
      [
        "properties",
        "2020-01-01",
        null,
      ],
      [
        "properties.virtualMachines",
        "2020-01-01",
        null,
      ],
      [
        "properties.virtualMachines[].id",
        "2020-01-01",
        null,
      ],
      [
        "properties.virtualMachines[].ports",
        "2020-01-01",
        null,
      ],
      [
        "properties.virtualMachines[].ports[].number",
        "2020-01-01",
        null,
      ],
      [
        "properties.virtualMachines[].ports[].protocol",
        "2020-01-01",
        null,
      ],
      [
        "properties.virtualMachines[].ports[].allowedSourceAddressPrefix",
        "2020-01-01",
        null,
      ],
      [
        "properties.virtualMachines[].ports[].allowedSourceAddressPrefixes",
        "2020-01-01",
        null,
      ],
      [
        "properties.virtualMachines[].ports[].maxRequestAccessDuration",
        "2020-01-01",
        null,
      ],
      [
        "properties.virtualMachines[].publicIpAddress",
        "2020-01-01",
        null,
      ],
      [
        "properties.requests",
        "2020-01-01",
        null,
      ],
      [
        "properties.requests[].virtualMachines",
        "2020-01-01",
        null,
      ],
      [
        "properties.requests[].virtualMachines[].id",
        "2020-01-01",
        null,
      ],
      [
        "properties.requests[].virtualMachines[].ports",
        "2020-01-01",
        null,
      ],
      [
        "properties.requests[].virtualMachines[].ports[].number",
        "2020-01-01",
        null,
      ],
      [
        "properties.requests[].virtualMachines[].ports[].allowedSourceAddressPrefix",
        "2020-01-01",
        null,
      ],
      [
        "properties.requests[].virtualMachines[].ports[].allowedSourceAddressPrefixes",
        "2020-01-01",
        null,
      ],
      [
        "properties.requests[].virtualMachines[].ports[].endTimeUtc",
        "2020-01-01",
        null,
      ],
      [
        "properties.requests[].virtualMachines[].ports[].status",
        "2020-01-01",
        null,
      ],
      [
        "properties.requests[].virtualMachines[].ports[].statusReason",
        "2020-01-01",
        null,
      ],
      [
        "properties.requests[].virtualMachines[].ports[].mappedPort",
        "2020-01-01",
        null,
      ],
      [
        "properties.requests[].startTimeUtc",
        "2020-01-01",
        null,
      ],
      [
        "properties.requests[].requestor",
        "2020-01-01",
        null,
      ],
      [
        "properties.requests[].justification",
        "2020-01-01",
        null,
      ],
      [
        "kind",
        "2020-01-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const JitNetworkAccessPortRuleInput = z.object({
  "number": z.number().int(),
  "protocol": z.string().describe("Known values: TCP, UDP, *."),
  "allowedSourceAddressPrefix": z.string().describe(
    'Mutually exclusive with the "allowedSourceAddressPrefixes" parameter. Should be an IP address or CIDR, for example "192.168.0.3" or "192.168.0.0/16".',
  ).nullish(),
  "allowedSourceAddressPrefixes": z.array(z.string()).describe(
    'Mutually exclusive with the "allowedSourceAddressPrefix" parameter.',
  ).nullish(),
  "maxRequestAccessDuration": z.string().describe(
    "Maximum duration requests can be made for. In ISO 8601 duration format. Minimum 5 minutes, maximum 1 day",
  ),
});

const JitNetworkAccessPolicyVirtualMachineInput = z.object({
  "id": z.string().describe(
    "Resource ID of the virtual machine that is linked to this policy",
  ),
  "ports": z.array(JitNetworkAccessPortRuleInput).describe(
    "Port configurations for the virtual machine",
  ),
  "publicIpAddress": z.string().describe(
    "Public IP address of the Azure Firewall that is linked to this policy, if applicable",
  ).nullish(),
});

const JitNetworkAccessRequestPortInput = z.object({
  "number": z.number().int(),
  "allowedSourceAddressPrefix": z.string().describe(
    'Mutually exclusive with the "allowedSourceAddressPrefixes" parameter. Should be an IP address or CIDR, for example "192.168.0.3" or "192.168.0.0/16".',
  ).nullish(),
  "allowedSourceAddressPrefixes": z.array(z.string()).describe(
    'Mutually exclusive with the "allowedSourceAddressPrefix" parameter.',
  ).nullish(),
  "endTimeUtc": z.string().describe(
    "The date & time at which the request ends in UTC",
  ),
  "status": z.string().describe(
    "The status of the port Known values: Revoked, Initiated.",
  ),
  "statusReason": z.string().describe(
    "A description of why the `status` has its value Known values: Expired, UserRequested, NewerRequestInitiated.",
  ),
  "mappedPort": z.number().int().describe(
    "The port which is mapped to this port's `number` in the Azure Firewall, if applicable",
  ).nullish(),
});

const JitNetworkAccessRequestVirtualMachineInput = z.object({
  "id": z.string().describe(
    "Resource ID of the virtual machine that is linked to this policy",
  ),
  "ports": z.array(JitNetworkAccessRequestPortInput).describe(
    "The ports that were opened for the virtual machine",
  ),
});

const JitNetworkAccessRequestInput = z.object({
  "virtualMachines": z.array(JitNetworkAccessRequestVirtualMachineInput),
  "startTimeUtc": z.string().describe("The start time of the request in UTC"),
  "requestor": z.string().describe(
    "The identity of the person who made the request",
  ),
  "justification": z.string().describe(
    "The justification for making the initiate request",
  ).nullish(),
});

const JitNetworkAccessPolicyPropertiesInput = z.object({
  "virtualMachines": z.array(JitNetworkAccessPolicyVirtualMachineInput)
    .describe(
      "Configurations for Microsoft.Compute/virtualMachines resource type.",
    ),
  "requests": z.array(JitNetworkAccessRequestInput).nullish(),
});

const JitNetworkAccessPortRuleCreate: z.ZodType = z.object({
  "number": z.number().int().nullish(),
  "protocol": z.string().nullish(),
  "allowedSourceAddressPrefix": z.string().nullish(),
  "allowedSourceAddressPrefixes": z.array(z.string()).nullish(),
  "maxRequestAccessDuration": z.string().nullish(),
});

const JitNetworkAccessPolicyVirtualMachineCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "ports": z.array(JitNetworkAccessPortRuleCreate).nullish(),
  "publicIpAddress": z.string().nullish(),
});

const JitNetworkAccessRequestPortCreate: z.ZodType = z.object({
  "number": z.number().int().nullish(),
  "allowedSourceAddressPrefix": z.string().nullish(),
  "allowedSourceAddressPrefixes": z.array(z.string()).nullish(),
  "endTimeUtc": z.string().nullish(),
  "status": z.string().nullish(),
  "statusReason": z.string().nullish(),
  "mappedPort": z.number().int().nullish(),
});

const JitNetworkAccessRequestVirtualMachineCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "ports": z.array(JitNetworkAccessRequestPortCreate).nullish(),
});

const JitNetworkAccessRequestCreate: z.ZodType = z.object({
  "virtualMachines": z.array(JitNetworkAccessRequestVirtualMachineCreate)
    .nullish(),
  "startTimeUtc": z.string().nullish(),
  "requestor": z.string().nullish(),
  "justification": z.string().nullish(),
});

const JitNetworkAccessPolicyPropertiesCreate: z.ZodType = z.object({
  "virtualMachines": z.array(JitNetworkAccessPolicyVirtualMachineCreate)
    .nullish(),
  "requests": z.array(JitNetworkAccessRequestCreate).nullish(),
});

const JitNetworkAccessPolicyInitiatePortInput = z.object({
  "number": z.number().int(),
  "allowedSourceAddressPrefix": z.string().describe(
    "Source of the allowed traffic. If omitted, the request will be for the source IP address of the initiate request.",
  ).nullish(),
  "endTimeUtc": z.string().describe("The time to close the request in UTC"),
});

const JitNetworkAccessPolicyInitiateVirtualMachineInput = z.object({
  "id": z.string().describe(
    "Resource ID of the virtual machine that is linked to this policy",
  ),
  "ports": z.array(JitNetworkAccessPolicyInitiatePortInput).describe(
    "The ports to open for the resource with the `id`",
  ),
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

const JitNetworkAccessPortRule = z.looseObject({
  "number": z.number().int().nullish(),
  "protocol": z.string().nullish(),
  "allowedSourceAddressPrefix": z.string().describe(
    'Mutually exclusive with the "allowedSourceAddressPrefixes" parameter. Should be an IP address or CIDR, for example "192.168.0.3" or "192.168.0.0/16".',
  ).nullish(),
  "allowedSourceAddressPrefixes": z.array(z.string()).describe(
    'Mutually exclusive with the "allowedSourceAddressPrefix" parameter.',
  ).nullish(),
  "maxRequestAccessDuration": z.string().describe(
    "Maximum duration requests can be made for. In ISO 8601 duration format. Minimum 5 minutes, maximum 1 day",
  ).nullish(),
});

const JitNetworkAccessPolicyVirtualMachine = z.looseObject({
  "id": z.string().describe(
    "Resource ID of the virtual machine that is linked to this policy",
  ).nullish(),
  "ports": z.array(JitNetworkAccessPortRule).describe(
    "Port configurations for the virtual machine",
  ).nullish(),
  "publicIpAddress": z.string().describe(
    "Public IP address of the Azure Firewall that is linked to this policy, if applicable",
  ).nullish(),
});

const JitNetworkAccessRequestPort = z.looseObject({
  "number": z.number().int().nullish(),
  "allowedSourceAddressPrefix": z.string().describe(
    'Mutually exclusive with the "allowedSourceAddressPrefixes" parameter. Should be an IP address or CIDR, for example "192.168.0.3" or "192.168.0.0/16".',
  ).nullish(),
  "allowedSourceAddressPrefixes": z.array(z.string()).describe(
    'Mutually exclusive with the "allowedSourceAddressPrefix" parameter.',
  ).nullish(),
  "endTimeUtc": z.string().describe(
    "The date & time at which the request ends in UTC",
  ).nullish(),
  "status": z.string().describe("The status of the port").nullish(),
  "statusReason": z.string().describe(
    "A description of why the `status` has its value",
  ).nullish(),
  "mappedPort": z.number().int().describe(
    "The port which is mapped to this port's `number` in the Azure Firewall, if applicable",
  ).nullish(),
});

const JitNetworkAccessRequestVirtualMachine = z.looseObject({
  "id": z.string().describe(
    "Resource ID of the virtual machine that is linked to this policy",
  ).nullish(),
  "ports": z.array(JitNetworkAccessRequestPort).describe(
    "The ports that were opened for the virtual machine",
  ).nullish(),
});

const JitNetworkAccessRequest = z.looseObject({
  "virtualMachines": z.array(JitNetworkAccessRequestVirtualMachine).nullish(),
  "startTimeUtc": z.string().describe("The start time of the request in UTC")
    .nullish(),
  "requestor": z.string().describe(
    "The identity of the person who made the request",
  ).nullish(),
  "justification": z.string().describe(
    "The justification for making the initiate request",
  ).nullish(),
});

const JitNetworkAccessPolicyProperties = z.looseObject({
  "virtualMachines": z.array(JitNetworkAccessPolicyVirtualMachine).describe(
    "Configurations for Microsoft.Compute/virtualMachines resource type.",
  ).nullish(),
  "requests": z.array(JitNetworkAccessRequest).nullish(),
  "provisioningState": z.string().describe(
    "Gets the provisioning state of the Just-in-Time policy.",
  ).nullish(),
});

const JitNetworkAccessPolicy = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe(
    "Name of a Just-in-Time access configuration policy.",
  ).nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": JitNetworkAccessPolicyProperties.nullish(),
  "kind": z.string().describe("Kind of the resource").nullish(),
  "location": z.string().describe("Location where the resource is stored")
    .nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": JitNetworkAccessPolicyPropertiesCreate.nullish(),
  "kind": z.string().nullish(),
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
  "ascLocation": z.string().describe("Path parameter ascLocation.").optional(),
  "name": z.string().describe(
    "Name of the location-jit-network-access-policy (path parameter jitNetworkAccessPolicyName).",
  ).optional(),
  "properties": JitNetworkAccessPolicyPropertiesInput.nullish(),
  "kind": z.string().describe("Kind of the resource").nullish(),
});

/** Swamp extension model for Microsoft.Security/locations/jitNetworkAccessPolicies. Registered at `@swamp/azure/security/location-jit-network-access-policy`. */
export const model = {
  type: "@swamp/azure/security/location-jit-network-access-policy",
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
        "Microsoft.Security/locations/jitNetworkAccessPolicies as last read from Azure",
      schema: JitNetworkAccessPolicy,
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
        "A location-jit-network-access-policy found by list, named from its ARM ID",
      schema: JitNetworkAccessPolicy,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the location-jit-network-access-policy, or converge it to the definition (PUT is idempotent).",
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
        "Policies for protecting resources using Just-in-Time access control for the subscription, location",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the location-jit-network-access-policy is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Delete a Just-in-Time access control policy.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List location-jit-network-access-policy resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroupAndRegion.",
      arguments: z.object({
        listOperation: z.enum(["listByResourceGroupAndRegion"]).default(
          "listByResourceGroupAndRegion",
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
    "initiate": {
      description:
        "Initiate a JIT access from a specific Just-in-Time policy configuration.",
      arguments: z.object({
        "jitNetworkAccessPolicyInitiateType": z.string().describe(
          "Path parameter jitNetworkAccessPolicyInitiateType.",
        ),
        "virtualMachines": z.array(
          JitNetworkAccessPolicyInitiateVirtualMachineInput,
        ).describe("A list of virtual machines & ports to open access for")
          .nullish(),
        "justification": z.string().describe(
          "The justification for making the initiate request",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["initiate"], "initiate", args, true),
    },
  },
};
