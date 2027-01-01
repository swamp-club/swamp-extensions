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

// Auto-generated extension model for @swamp/azure/network/network-security-perimeter-link
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Network/networkSecurityPerimeters/links.
 *
 * The network security perimeter link resource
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkSecurityPerimeters/{networkSecurityPerimeterName}/links/{linkName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01",
      "2026-05-01",
      "2026-03-01",
      "2026-01-01",
      "2025-09-01",
      "2025-07-01",
      "2025-05-01",
      "2025-03-01",
      "2025-01-01",
      "2024-10-01",
      "2024-07-01",
      "2024-06-01-preview",
      "2023-08-01-preview",
      "2023-07-01-preview",
      "2021-02-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkSecurityPerimeters/{networkSecurityPerimeterName}/links/{linkName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01",
      "2026-05-01",
      "2026-03-01",
      "2026-01-01",
      "2025-09-01",
      "2025-07-01",
      "2025-05-01",
      "2025-03-01",
      "2025-01-01",
      "2024-10-01",
      "2024-07-01",
      "2024-06-01-preview",
      "2023-08-01-preview",
      "2023-07-01-preview",
      "2021-02-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkSecurityPerimeters/{networkSecurityPerimeterName}/links/{linkName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-07-01",
      "2026-05-01",
      "2026-03-01",
      "2026-01-01",
      "2025-09-01",
      "2025-07-01",
      "2025-05-01",
      "2025-03-01",
      "2025-01-01",
      "2024-10-01",
      "2024-07-01",
      "2024-06-01-preview",
      "2023-08-01-preview",
      "2023-07-01-preview",
      "2021-02-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkSecurityPerimeters/{networkSecurityPerimeterName}/links",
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
      "2026-07-01",
      "2026-05-01",
      "2026-03-01",
      "2026-01-01",
      "2025-09-01",
      "2025-07-01",
      "2025-05-01",
      "2025-03-01",
      "2025-01-01",
      "2024-10-01",
      "2024-07-01",
      "2024-06-01-preview",
      "2023-08-01-preview",
      "2023-07-01-preview",
      "2021-02-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Network",
    "resourceType": "networkSecurityPerimeters/links",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkSecurityPerimeters/{networkSecurityPerimeterName}/links/{linkName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "networkSecurityPerimeterName": "networkSecurityPerimeterName",
      "linkName": "name",
    },
    "knownApiVersions": [
      "2026-07-01",
      "2026-05-01",
      "2026-03-01",
      "2026-01-01",
      "2025-09-01",
      "2025-07-01",
      "2025-05-01",
      "2025-03-01",
      "2025-01-01",
      "2024-10-01",
      "2024-07-01",
      "2024-06-01-preview",
      "2023-08-01-preview",
      "2023-07-01-preview",
      "2021-02-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-05-01",
        null,
      ],
      [
        "properties",
        "2024-07-01",
        null,
      ],
      [
        "properties.autoApprovedRemotePerimeterResourceId",
        "2024-07-01",
        null,
      ],
      [
        "properties.localInboundProfiles",
        "2024-07-01",
        null,
      ],
      [
        "properties.remoteInboundProfiles",
        "2024-07-01",
        null,
      ],
      [
        "properties.description",
        "2024-07-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const NspLinkPropertiesInput = z.object({
  "autoApprovedRemotePerimeterResourceId": z.string().describe(
    "Perimeter ARM Id for the remote NSP with which the link gets created in Auto-approval mode. It should be used when the NSP admin have Microsoft.Network/networkSecurityPerimeters/linkPerimeter/action permission on the remote NSP resource. Set at create; cannot change.",
  ).nullish(),
  "localInboundProfiles": z.array(z.string()).describe(
    "Local Inbound profile names to which Inbound is allowed. Use ['*'] to allow inbound to all profiles.",
  ).nullish(),
  "remoteInboundProfiles": z.array(z.string()).describe(
    "Remote Inbound profile names to which Inbound is allowed. Use ['*'] to allow inbound to all profiles. This property can only be updated in auto-approval mode.",
  ).nullish(),
  "description": z.string().describe(
    "A message passed to the owner of the remote NSP link resource with this connection request. In case of Auto-approved flow, it is default to 'Auto Approved'. Restricted to 140 chars.",
  ).nullish(),
});

const NspLinkPropertiesCreate: z.ZodType = z.object({
  "autoApprovedRemotePerimeterResourceId": z.string().nullish(),
  "localInboundProfiles": z.array(z.string()).nullish(),
  "remoteInboundProfiles": z.array(z.string()).nullish(),
  "description": z.string().nullish(),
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

const NspLinkProperties = z.looseObject({
  "provisioningState": z.string().describe(
    "The provisioning state of the NSP Link resource.",
  ).nullish(),
  "autoApprovedRemotePerimeterResourceId": z.string().describe(
    "Perimeter ARM Id for the remote NSP with which the link gets created in Auto-approval mode. It should be used when the NSP admin have Microsoft.Network/networkSecurityPerimeters/linkPerimeter/action permission on the remote NSP resource.",
  ).nullish(),
  "remotePerimeterGuid": z.string().describe(
    "Remote NSP Guid with which the link gets created.",
  ).nullish(),
  "remotePerimeterLocation": z.string().describe(
    "Remote NSP location with which the link gets created.",
  ).nullish(),
  "localInboundProfiles": z.array(z.string()).describe(
    "Local Inbound profile names to which Inbound is allowed. Use ['*'] to allow inbound to all profiles.",
  ).nullish(),
  "localOutboundProfiles": z.array(z.string()).describe(
    "Local Outbound profile names from which Outbound is allowed. In current version, it is readonly property and it's value is set to ['*'] to allow outbound from all profiles. In later version, user will be able to modify it.",
  ).nullish(),
  "remoteInboundProfiles": z.array(z.string()).describe(
    "Remote Inbound profile names to which Inbound is allowed. Use ['*'] to allow inbound to all profiles. This property can only be updated in auto-approval mode.",
  ).nullish(),
  "remoteOutboundProfiles": z.array(z.string()).describe(
    "Remote Outbound profile names from which Outbound is allowed. In current version, it is readonly property and it's value is set to ['*'] to allow outbound from all profiles. In later version, user will be able to modify it.",
  ).nullish(),
  "description": z.string().describe(
    "A message passed to the owner of the remote NSP link resource with this connection request. In case of Auto-approved flow, it is default to 'Auto Approved'. Restricted to 140 chars.",
  ).nullish(),
  "status": z.string().describe("The NSP link state.").nullish(),
});

const NspLink = z.looseObject({
  "id": z.string().describe(
    'Fully qualified resource ID for the resource. E.g. "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}"',
  ).nullish(),
  "name": z.string().describe("The name of the NSP link.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": NspLinkProperties.describe(
    "Properties of the network security perimeter link resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": NspLinkPropertiesCreate.nullish(),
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
  "networkSecurityPerimeterName": z.string().describe(
    "Path parameter networkSecurityPerimeterName.",
  ).optional(),
  "name": z.string().describe(
    "Name of the network-security-perimeter-link (path parameter linkName).",
  ).optional(),
  "properties": NspLinkPropertiesInput.describe(
    "Properties of the network security perimeter link resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Network/networkSecurityPerimeters/links. Registered at `@swamp/azure/network/network-security-perimeter-link`. */
export const model = {
  type: "@swamp/azure/network/network-security-perimeter-link",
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
      toVersion: "2026.12.23.1",
      description: "API versions added: 2026-07-01",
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
        "Microsoft.Network/networkSecurityPerimeters/links as last read from Azure",
      schema: NspLink,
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
        "A network-security-perimeter-link found by list, named from its ARM ID",
      schema: NspLink,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the network-security-perimeter-link, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets the specified NSP link resource.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the network-security-perimeter-link is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Deletes an NSP Link resource.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List network-security-perimeter-link resources; each is stored as an item named from its ARM ID. Operations: list.",
      arguments: z.object({
        listOperation: z.enum(["list"]).default("list")
          .describe("Which list operation to call"),
        "$top": z.number().int().describe(
          "An optional query parameter which specifies the maximum number of records to be returned by the server.",
        ).optional(),
        "$skipToken": z.string().describe(
          "SkipToken is only used if a previous operation returned a partial result. If a previous response contains a nextLink element, the value of the nextLink element will include a skipToken parameter that specifies a starting point to use for subsequent calls.",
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
  },
};
