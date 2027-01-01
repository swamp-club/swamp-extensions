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

// Auto-generated extension model for @swamp/azure/mission/community-community-endpoint
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Mission/communities/communityEndpoints.
 *
 * CommunityEndpoint Model Resource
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Mission/communities/{communityName}/communityEndpoints/{communityEndpointName}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Mission/communities/{communityName}/communityEndpoints/{communityEndpointName}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Mission/communities/{communityName}/communityEndpoints/{communityEndpointName}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Mission/communities/{communityName}/communityEndpoints/{communityEndpointName}",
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
  "list:listByCommunityResource": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Mission/communities/{communityName}/communityEndpoints",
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
      "/subscriptions/{subscriptionId}/providers/Microsoft.Mission/communities/{communityName}/communityEndpoints",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Mission/communities/{communityName}/communityEndpoints/{communityEndpointName}/handleApprovalCreation",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Mission/communities/{communityName}/communityEndpoints/{communityEndpointName}/handleApprovalDeletion",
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
  "communityEndpointsSync": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Mission/communities/{communityName}/communityEndpoints/{communityEndpointName}/sync",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01-preview",
      "2026-10-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Mission",
    "resourceType": "communities/communityEndpoints",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Mission/communities/{communityName}/communityEndpoints/{communityEndpointName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "communityName": "communityName",
      "communityEndpointName": "name",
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
        "properties.ruleCollection[].direction",
        "2026-10-01-preview",
        null,
      ],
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
      [
        "properties.syncTo",
        "2026-10-01-preview",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const CommunityEndpointDestinationRuleInput = z.object({
  "destinationType": z.string().describe(
    "Destination Type. Known values: FQDN, FQDNTag, IPAddress, PrivateNetwork, ServiceTag.",
  ).nullish(),
  "protocols": z.array(z.string()).describe(
    "Protocols. Options specified by Endpoint Protocol Enum.",
  ).nullish(),
  "transitHubResourceId": z.string().describe("Transit Hub Resource Id.")
    .nullish(),
  "direction": z.string().describe(
    "The direction of traffic for this rule. Defaults to Outbound if not specified. Known values: Outbound, Inbound.",
  ).nullish(),
  "endpointRuleName": z.string().describe("Endpoint Rule Name.").nullish(),
  "destination": z.string().describe(
    "Destination address. Can include multiple CIDR/IP Addresses or fqdn tags or fqdns (for community endpoint) separated by commas.",
  ).nullish(),
  "ports": z.string().describe(
    "Port. Can include multiple ports separated by commas or a range indicated by a hyphen.",
  ).nullish(),
});

const CommunityEndpointDestinationRuleCreate: z.ZodType = z.object({
  "destinationType": z.string().nullish(),
  "protocols": z.array(z.string()).nullish(),
  "transitHubResourceId": z.string().nullish(),
  "direction": z.string().nullish(),
  "endpointRuleName": z.string().nullish(),
  "destination": z.string().nullish(),
  "ports": z.string().nullish(),
});

const CommunityEndpointPropertiesCreate: z.ZodType = z.object({
  "ruleCollection": z.array(CommunityEndpointDestinationRuleCreate).nullish(),
  "approvalRequired": z.boolean().nullish(),
  "updateMode": z.string().nullish(),
  "syncTo": z.array(z.string()).nullish(),
});

const CommunityEndpointDestinationRuleUpdate: z.ZodType = z.object({
  "destinationType": z.string().nullish(),
  "protocols": z.array(z.string()).nullish(),
  "transitHubResourceId": z.string().nullish(),
  "direction": z.string().nullish(),
  "endpointRuleName": z.string().nullish(),
  "destination": z.string().nullish(),
  "ports": z.string().nullish(),
});

const CommunityEndpointPatchPropertiesUpdate: z.ZodType = z.object({
  "ruleCollection": z.array(CommunityEndpointDestinationRuleUpdate).nullish(),
  "approvalRequired": z.boolean().nullish(),
  "updateMode": z.string().nullish(),
  "syncTo": z.array(z.string()).nullish(),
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

const CommunityEndpointDestinationRule = z.looseObject({
  "destinationType": z.string().describe("Destination Type.").nullish(),
  "protocols": z.array(z.string()).describe(
    "Protocols. Options specified by Endpoint Protocol Enum.",
  ).nullish(),
  "transitHubResourceId": z.string().describe("Transit Hub Resource Id.")
    .nullish(),
  "direction": z.string().describe(
    "The direction of traffic for this rule. Defaults to Outbound if not specified.",
  ).nullish(),
  "endpointRuleName": z.string().describe("Endpoint Rule Name.").nullish(),
  "destination": z.string().describe(
    "Destination address. Can include multiple CIDR/IP Addresses or fqdn tags or fqdns (for community endpoint) separated by commas.",
  ).nullish(),
  "ports": z.string().describe(
    "Port. Can include multiple ports separated by commas or a range indicated by a hyphen.",
  ).nullish(),
});

const SyncDestinationStatus = z.looseObject({
  "destinationId": z.string().describe(
    "ARM resource ID of the destination Community Endpoint.",
  ).nullish(),
  "status": z.string().describe(
    "The synchronization status for this destination.",
  ).nullish(),
  "errorMessage": z.string().describe(
    "Error message if the sync to this destination failed.",
  ).nullish(),
  "lastSyncTime": z.string().describe(
    "Timestamp of the last successful sync to this destination.",
  ).nullish(),
});

const SyncPerformedBy = z.looseObject({
  "principalId": z.string().describe(
    "Object ID of the user principal who configured syncTo.",
  ).nullish(),
  "principalType": z.string().describe(
    "The type of principal (e.g., User, ServicePrincipal).",
  ).nullish(),
  "tenantId": z.string().describe("Tenant ID of the principal.").nullish(),
  "performedAt": z.string().describe(
    "Timestamp when the syncTo was configured or last modified.",
  ).nullish(),
  "correlationId": z.string().describe(
    "ARM correlation ID from the source PUT that set up syncTo.",
  ).nullish(),
});

const CommunityEndpointProperties = z.looseObject({
  "ruleCollection": z.array(CommunityEndpointDestinationRule).describe(
    "Community Endpoint Rule Collection.",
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
  "syncTo": z.array(z.string()).describe(
    "Array of ARM resource IDs of destination communities to synchronize this endpoint's rules to. The RP creates and manages the destination CEPs automatically within each community. Maximum 100 destinations per source endpoint.",
  ).nullish(),
  "syncFrom": z.string().describe(
    "ARM resource ID of the source Community Endpoint that manages this endpoint's rules via synchronization. This property is read-only and set by the RP on destination CEPs created by the sync process.",
  ).nullish(),
  "syncStatus": z.string().describe(
    "The synchronization status of this Community Endpoint. Tracks sync state independently of provisioningState.",
  ).nullish(),
  "syncDestinationStatuses": z.array(SyncDestinationStatus).describe(
    "Per-destination synchronization status. Only populated on source CEPs that have syncTo configured.",
  ).nullish(),
  "syncPerformedBy": SyncPerformedBy.describe(
    "Information about the principal who last configured or modified syncTo. Set by the RP and surfaced for audit transparency.",
  ).nullish(),
});

const CommunityEndpointResource = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the Community Endpoint Resource")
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
  "properties": CommunityEndpointProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": CommunityEndpointPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": CommunityEndpointPatchPropertiesUpdate.nullish(),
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
  "communityName": z.string().describe("Path parameter communityName.")
    .optional(),
  "name": z.string().describe(
    "Name of the community-community-endpoint (path parameter communityEndpointName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": z.object({
    "ruleCollection": z.array(CommunityEndpointDestinationRuleInput).describe(
      "Community Endpoint Rule Collection.",
    ).nullish(),
    "approvalRequired": z.boolean().describe(
      "Whether approval is needed for the connection (True or False).",
    ).nullish(),
    "updateMode": z.string().describe(
      "Whether update mode is automatic or manual. Known values: Automatic, Manual.",
    ).nullish(),
    "syncTo": z.array(z.string()).describe(
      "Array of ARM resource IDs of destination communities to synchronize this endpoint's rules to. The RP creates and manages the destination CEPs automatically within each community. Maximum 100 destinations per source endpoint.",
    ).nullish(),
  }).describe("The resource-specific properties for this resource.").nullish(),
});

/** Swamp extension model for Microsoft.Mission/communities/communityEndpoints. Registered at `@swamp/azure/mission/community-community-endpoint`. */
export const model = {
  type: "@swamp/azure/mission/community-community-endpoint",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, communityName, name, tags, location, properties",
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
        "Microsoft.Mission/communities/communityEndpoints as last read from Azure",
      schema: CommunityEndpointResource,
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
        "A community-community-endpoint found by list, named from its ARM ID",
      schema: CommunityEndpointResource,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the community-community-endpoint, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a CommunityEndpointResource",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the community-community-endpoint is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update a CommunityEndpointResource",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete a CommunityEndpointResource",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List community-community-endpoint resources; each is stored as an item named from its ARM ID. Operations: listByCommunityResource, listBySubscription.",
      arguments: z.object({
        listOperation: z.enum(["listByCommunityResource", "listBySubscription"])
          .default("listByCommunityResource")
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
    "communityEndpointsSync": {
      description:
        "Triggers a manual re-sync of community endpoint connections to all configured sync destinations.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["communityEndpointsSync"],
          "communityEndpointsSync",
          args,
          true,
        ),
    },
  },
};
