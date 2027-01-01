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

// Auto-generated extension model for @swamp/azure/containerservice/fleet
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.ContainerService/fleets.
 *
 * The Fleet resource.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerService/fleets/{fleetName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-02-preview",
      "2026-11-01",
      "2026-06-02-preview",
      "2026-06-01",
      "2026-03-02-preview",
      "2026-02-01-preview",
      "2025-08-01-preview",
      "2025-04-01-preview",
      "2025-03-01",
      "2024-05-02-preview",
      "2024-04-01",
      "2024-02-02-preview",
      "2023-10-15",
      "2023-08-15-preview",
      "2023-06-15-preview",
      "2023-03-15-preview",
      "2022-09-02-preview",
      "2022-07-02-preview",
      "2022-06-02-preview",
    ],
    "headers": [
      {
        "arg": "If-Match",
        "wire": "If-Match",
      },
      {
        "arg": "If-None-Match",
        "wire": "If-None-Match",
      },
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerService/fleets/{fleetName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-02-preview",
      "2026-11-01",
      "2026-06-02-preview",
      "2026-06-01",
      "2026-03-02-preview",
      "2026-02-01-preview",
      "2025-08-01-preview",
      "2025-04-01-preview",
      "2025-03-01",
      "2024-05-02-preview",
      "2024-04-01",
      "2024-02-02-preview",
      "2023-10-15",
      "2023-08-15-preview",
      "2023-06-15-preview",
      "2023-03-15-preview",
      "2022-09-02-preview",
      "2022-07-02-preview",
      "2022-06-02-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerService/fleets/{fleetName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-02-preview",
      "2026-11-01",
      "2026-06-02-preview",
      "2026-06-01",
      "2026-03-02-preview",
      "2026-02-01-preview",
      "2025-08-01-preview",
      "2025-04-01-preview",
      "2025-03-01",
      "2024-05-02-preview",
      "2024-04-01",
      "2024-02-02-preview",
      "2023-10-15",
      "2023-08-15-preview",
      "2023-06-15-preview",
      "2023-03-15-preview",
      "2022-09-02-preview",
      "2022-07-02-preview",
      "2022-06-02-preview",
    ],
    "headers": [
      {
        "arg": "If-Match",
        "wire": "If-Match",
      },
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerService/fleets/{fleetName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-11-02-preview",
      "2026-11-01",
      "2026-06-02-preview",
      "2026-06-01",
      "2026-03-02-preview",
      "2026-02-01-preview",
      "2025-08-01-preview",
      "2025-04-01-preview",
      "2025-03-01",
      "2024-05-02-preview",
      "2024-04-01",
      "2024-02-02-preview",
      "2023-10-15",
      "2023-08-15-preview",
      "2023-06-15-preview",
      "2023-03-15-preview",
      "2022-09-02-preview",
      "2022-07-02-preview",
      "2022-06-02-preview",
    ],
    "headers": [
      {
        "arg": "If-Match",
        "wire": "If-Match",
      },
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerService/fleets",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-02-preview",
      "2026-11-01",
      "2026-06-02-preview",
      "2026-06-01",
      "2026-03-02-preview",
      "2026-02-01-preview",
      "2025-08-01-preview",
      "2025-04-01-preview",
      "2025-03-01",
      "2024-05-02-preview",
      "2024-04-01",
      "2024-02-02-preview",
      "2023-10-15",
      "2023-08-15-preview",
      "2023-06-15-preview",
      "2023-03-15-preview",
      "2022-09-02-preview",
      "2022-07-02-preview",
      "2022-06-02-preview",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.ContainerService/fleets",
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
      "2026-11-02-preview",
      "2026-11-01",
      "2026-06-02-preview",
      "2026-06-01",
      "2026-03-02-preview",
      "2026-02-01-preview",
      "2025-08-01-preview",
      "2025-04-01-preview",
      "2025-03-01",
      "2024-05-02-preview",
      "2024-04-01",
      "2024-02-02-preview",
      "2023-10-15",
      "2023-08-15-preview",
      "2023-06-15-preview",
      "2023-03-15-preview",
      "2022-09-02-preview",
      "2022-07-02-preview",
      "2022-06-02-preview",
    ],
  },
  "listCredentials": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerService/fleets/{fleetName}/listCredentials",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-02-preview",
      "2026-11-01",
      "2026-06-02-preview",
      "2026-06-01",
      "2026-03-02-preview",
      "2026-02-01-preview",
      "2025-08-01-preview",
      "2025-04-01-preview",
      "2025-03-01",
      "2024-05-02-preview",
      "2024-04-01",
      "2024-02-02-preview",
      "2023-10-15",
      "2023-08-15-preview",
      "2023-06-15-preview",
      "2023-03-15-preview",
      "2022-09-02-preview",
      "2022-07-02-preview",
      "2022-06-02-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.ContainerService",
    "resourceType": "fleets",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerService/fleets/{fleetName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "fleetName": "name",
    },
    "knownApiVersions": [
      "2026-11-02-preview",
      "2026-11-01",
      "2026-06-02-preview",
      "2026-06-01",
      "2026-03-02-preview",
      "2026-02-01-preview",
      "2025-08-01-preview",
      "2025-04-01-preview",
      "2025-03-01",
      "2024-05-02-preview",
      "2024-04-01",
      "2024-02-02-preview",
      "2023-10-15",
      "2023-08-15-preview",
      "2023-06-15-preview",
      "2023-03-15-preview",
      "2022-09-02-preview",
      "2022-07-02-preview",
      "2022-06-02-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2023-10-15",
        null,
      ],
      [
        "tags",
        "2023-10-15",
        null,
      ],
      [
        "location",
        "2023-10-15",
        null,
      ],
      [
        "properties",
        "2023-10-15",
        null,
      ],
      [
        "properties.hubProfile",
        "2023-10-15",
        null,
      ],
      [
        "properties.hubProfile.dnsPrefix",
        "2023-10-15",
        null,
      ],
      [
        "properties.hubProfile.apiServerAccessProfile",
        "2023-10-15",
        null,
      ],
      [
        "properties.hubProfile.apiServerAccessProfile.enablePrivateCluster",
        "2023-10-15",
        null,
      ],
      [
        "properties.hubProfile.apiServerAccessProfile.enableVnetIntegration",
        "2023-10-15",
        null,
      ],
      [
        "properties.hubProfile.apiServerAccessProfile.subnetId",
        "2023-10-15",
        null,
      ],
      [
        "properties.hubProfile.agentProfile",
        "2023-10-15",
        null,
      ],
      [
        "properties.hubProfile.agentProfile.subnetId",
        "2023-10-15",
        null,
      ],
      [
        "properties.hubProfile.agentProfile.vmSize",
        "2023-10-15",
        null,
      ],
      [
        "identity",
        "2023-10-15",
        null,
      ],
      [
        "identity.type",
        "2023-10-15",
        null,
      ],
      [
        "identity.userAssignedIdentities",
        "2023-10-15",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const APIServerAccessProfileInput: z.ZodType = z.object({
  "enablePrivateCluster": z.boolean().describe(
    "Whether to create the Fleet hub as a private cluster or not. Set at create; cannot change.",
  ).nullish(),
  "enableVnetIntegration": z.boolean().describe(
    "Whether to enable apiserver vnet integration for the Fleet hub or not. Set at create; cannot change.",
  ).nullish(),
  "subnetId": z.string().describe(
    "The subnet to be used when apiserver vnet integration is enabled. It is required when creating a new Fleet with BYO vnet. Set at create; cannot change.",
  ).nullish(),
});

const AgentProfileInput: z.ZodType = z.object({
  "subnetId": z.string().describe(
    "The ID of the subnet which the Fleet hub node will join on startup. If this is not specified, a vnet and subnet will be generated and used. Set at create; cannot change.",
  ).nullish(),
  "vmSize": z.string().describe(
    "The virtual machine size of the Fleet hub. Set at create; cannot change.",
  ).nullish(),
});

const FleetHubProfileInput: z.ZodType = z.object({
  "dnsPrefix": z.string().describe(
    "DNS prefix used to create the FQDN for the Fleet hub. Set at create; cannot change.",
  ).nullish(),
  "apiServerAccessProfile": APIServerAccessProfileInput.describe(
    "The access profile for the Fleet hub API server. Set at create; cannot change.",
  ).nullish(),
  "agentProfile": AgentProfileInput.describe(
    "The agent profile for the Fleet hub. Set at create; cannot change.",
  ).nullish(),
});

const FleetPropertiesInput: z.ZodType = z.object({
  "hubProfile": FleetHubProfileInput.describe(
    "The FleetHubProfile configures the Fleet's hub.",
  ).nullish(),
});

const UserAssignedIdentityInput: z.ZodType = z.object({});

const ManagedServiceIdentityV4Input: z.ZodType = z.object({
  "type": z.string().describe(
    "The type of managed identity assigned to this resource. Known values: None, SystemAssigned, UserAssigned, SystemAssigned, UserAssigned.",
  ),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityInput.nullable(),
  ).describe("The identities assigned to this resource by the user.").nullish(),
});

const APIServerAccessProfileCreate: z.ZodType = z.object({
  "enablePrivateCluster": z.boolean().nullish(),
  "enableVnetIntegration": z.boolean().nullish(),
  "subnetId": z.string().nullish(),
});

const AgentProfileCreate: z.ZodType = z.object({
  "subnetId": z.string().nullish(),
  "vmSize": z.string().nullish(),
});

const FleetHubProfileCreate: z.ZodType = z.object({
  "dnsPrefix": z.string().nullish(),
  "apiServerAccessProfile": APIServerAccessProfileCreate.nullish(),
  "agentProfile": AgentProfileCreate.nullish(),
});

const FleetPropertiesCreate: z.ZodType = z.object({
  "hubProfile": FleetHubProfileCreate.nullish(),
});

const UserAssignedIdentityCreate: z.ZodType = z.object({});

const ManagedServiceIdentityV4Create: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityCreate.nullable(),
  ).nullish(),
});

const UserAssignedIdentityUpdate: z.ZodType = z.object({});

const ManagedServiceIdentityV4Update: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityUpdate.nullable(),
  ).nullish(),
});

const SystemData: z.ZodType = z.looseObject({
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

const APIServerAccessProfile: z.ZodType = z.looseObject({
  "enablePrivateCluster": z.boolean().describe(
    "Whether to create the Fleet hub as a private cluster or not.",
  ).nullish(),
  "enableVnetIntegration": z.boolean().describe(
    "Whether to enable apiserver vnet integration for the Fleet hub or not.",
  ).nullish(),
  "subnetId": z.string().describe(
    "The subnet to be used when apiserver vnet integration is enabled. It is required when creating a new Fleet with BYO vnet.",
  ).nullish(),
});

const AgentProfile: z.ZodType = z.looseObject({
  "subnetId": z.string().describe(
    "The ID of the subnet which the Fleet hub node will join on startup. If this is not specified, a vnet and subnet will be generated and used.",
  ).nullish(),
  "vmSize": z.string().describe("The virtual machine size of the Fleet hub.")
    .nullish(),
});

const FleetHubProfile: z.ZodType = z.looseObject({
  "dnsPrefix": z.string().describe(
    "DNS prefix used to create the FQDN for the Fleet hub.",
  ).nullish(),
  "apiServerAccessProfile": APIServerAccessProfile.describe(
    "The access profile for the Fleet hub API server.",
  ).nullish(),
  "agentProfile": AgentProfile.describe("The agent profile for the Fleet hub.")
    .nullish(),
  "fqdn": z.string().describe("The FQDN of the Fleet hub.").nullish(),
  "kubernetesVersion": z.string().describe(
    "The Kubernetes version of the Fleet hub.",
  ).nullish(),
  "portalFqdn": z.string().describe("The Azure Portal FQDN of the Fleet hub.")
    .nullish(),
});

const ErrorAdditionalInfo: z.ZodType = z.looseObject({
  "type": z.string().describe("The additional info type.").nullish(),
  "info": z.unknown().describe("The additional info.").nullish(),
});

const ErrorDetail: z.ZodType = z.looseObject({
  "code": z.string().describe("The error code.").nullish(),
  "message": z.string().describe("The error message.").nullish(),
  "target": z.string().describe("The error target.").nullish(),
  "details": z.array(z.lazy(() => ErrorDetail)).describe("The error details.")
    .nullish(),
  "additionalInfo": z.array(ErrorAdditionalInfo).describe(
    "The error additional info.",
  ).nullish(),
});

const FleetStatus: z.ZodType = z.looseObject({
  "lastOperationId": z.string().describe("The last operation ID for the fleet.")
    .nullish(),
  "lastOperationError": ErrorDetail.describe(
    "The last operation error for the fleet.",
  ).nullish(),
});

const FleetProperties: z.ZodType = z.looseObject({
  "provisioningState": z.union([
    z.string(),
    z.string(),
    z.literal("Creating"),
    z.literal("Updating"),
    z.literal("Deleting"),
  ]).describe("The status of the last operation.").nullish(),
  "hubProfile": FleetHubProfile.describe(
    "The FleetHubProfile configures the Fleet's hub.",
  ).nullish(),
  "status": FleetStatus.describe("Status information for the fleet.").nullish(),
});

const UserAssignedIdentity: z.ZodType = z.looseObject({
  "principalId": z.string().describe(
    "The principal ID of the assigned identity.",
  ).nullish(),
  "clientId": z.string().describe("The client ID of the assigned identity.")
    .nullish(),
});

const ManagedServiceIdentityV4: z.ZodType = z.looseObject({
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
    UserAssignedIdentity.nullable(),
  ).describe("The identities assigned to this resource by the user.").nullish(),
});

const Fleet: z.ZodType = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the Fleet resource.").nullish(),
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
  "properties": FleetProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
  "eTag": z.string().describe(
    "If eTag is provided in the response body, it may also be provided as a header per the normal etag convention.  Entity tags are used for comparing two or more entities from the same requested resource. HTTP/1.1 uses entity tags in the etag (section 14.19), If-Match (section 14.24), If-None-Match (section 14.26), and If-Range (section 14.27) header fields.",
  ).nullish(),
  "identity": ManagedServiceIdentityV4.describe("Managed identity.").nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": FleetPropertiesCreate.nullish(),
  "identity": ManagedServiceIdentityV4Create.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "identity": ManagedServiceIdentityV4Update.nullish(),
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
  "name": z.string().describe("Name of the fleet (path parameter fleetName).")
    .optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": FleetPropertiesInput.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
  "identity": ManagedServiceIdentityV4Input.describe("Managed identity.")
    .nullish(),
});

/** Swamp extension model for Microsoft.ContainerService/fleets. Registered at `@swamp/azure/containerservice/fleet`. */
export const model = {
  type: "@swamp/azure/containerservice/fleet",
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
      description: "Microsoft.ContainerService/fleets as last read from Azure",
      schema: Fleet,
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
      description: "A fleet found by list, named from its ARM ID",
      schema: Fleet,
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
        "Create the fleet, or converge it to the definition (PUT is idempotent).",
      arguments: z.object({
        "If-Match": z.string().describe(
          "The request should only proceed if an entity matches this string.",
        ).optional(),
        "If-None-Match": z.string().describe(
          "The request should only proceed if no entity matches this string.",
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
      description: "Gets a Fleet.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the fleet is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update a Fleet",
      arguments: z.object({
        "If-Match": z.string().describe(
          "The request should only proceed if an entity matches this string.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete a Fleet",
      arguments: z.object({
        "If-Match": z.string().describe(
          "The request should only proceed if an entity matches this string.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List fleet resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
      arguments: z.object({
        listOperation: z.enum(["listByResourceGroup", "listBySubscription"])
          .default("listByResourceGroup")
          .describe("Which list operation to call"),
        "$top": z.number().int().describe(
          "The number of result items to return.",
        ).optional(),
        "$skipToken": z.string().describe(
          "The page-continuation token to use with a paged version of this API.",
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
    "listCredentials": {
      description: "Lists the user credentials of a Fleet.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listCredentials"],
          "listCredentials",
          args,
          false,
          "secretResult",
        ),
    },
  },
};
