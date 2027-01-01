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

// Auto-generated extension model for @swamp/azure/network-manager/network-manager-verifier-workspace-reachability-analysis-intent
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Network/networkManagers/verifierWorkspaces/reachabilityAnalysisIntents.
 *
 * Configuration information or intent on which to do the analysis on.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkManagers/{networkManagerName}/verifierWorkspaces/{workspaceName}/reachabilityAnalysisIntents/{reachabilityAnalysisIntentName}",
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
      "2024-05-01",
      "2024-01-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkManagers/{networkManagerName}/verifierWorkspaces/{workspaceName}/reachabilityAnalysisIntents/{reachabilityAnalysisIntentName}",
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
      "2024-05-01",
      "2024-01-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkManagers/{networkManagerName}/verifierWorkspaces/{workspaceName}/reachabilityAnalysisIntents/{reachabilityAnalysisIntentName}",
    "lro": false,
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
      "2024-05-01",
      "2024-01-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkManagers/{networkManagerName}/verifierWorkspaces/{workspaceName}/reachabilityAnalysisIntents",
    "lro": false,
    "query": [
      {
        "arg": "skipToken",
        "wire": "skipToken",
      },
      {
        "arg": "skip",
        "wire": "skip",
      },
      {
        "arg": "top",
        "wire": "top",
      },
      {
        "arg": "sortKey",
        "wire": "sortKey",
      },
      {
        "arg": "sortValue",
        "wire": "sortValue",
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
      "2024-05-01",
      "2024-01-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Network",
    "resourceType":
      "networkManagers/verifierWorkspaces/reachabilityAnalysisIntents",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkManagers/{networkManagerName}/verifierWorkspaces/{workspaceName}/reachabilityAnalysisIntents/{reachabilityAnalysisIntentName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "networkManagerName": "networkManagerName",
      "workspaceName": "workspaceName",
      "reachabilityAnalysisIntentName": "name",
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
      "2024-05-01",
      "2024-01-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-05-01",
        null,
      ],
      [
        "properties",
        "2024-05-01",
        null,
      ],
      [
        "properties.description",
        "2024-05-01",
        null,
      ],
      [
        "properties.sourceResourceId",
        "2024-05-01",
        null,
      ],
      [
        "properties.destinationResourceId",
        "2024-05-01",
        null,
      ],
      [
        "properties.ipTraffic",
        "2024-05-01",
        null,
      ],
      [
        "properties.ipTraffic.sourceIps",
        "2024-05-01",
        null,
      ],
      [
        "properties.ipTraffic.destinationIps",
        "2024-05-01",
        null,
      ],
      [
        "properties.ipTraffic.sourcePorts",
        "2024-05-01",
        null,
      ],
      [
        "properties.ipTraffic.destinationPorts",
        "2024-05-01",
        null,
      ],
      [
        "properties.ipTraffic.protocols",
        "2024-05-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const IPTrafficInput = z.object({
  "sourceIps": z.array(z.string()).describe(
    "List of source IP addresses of the traffic..",
  ),
  "destinationIps": z.array(z.string()).describe(
    "List of destination IP addresses of the traffic..",
  ),
  "sourcePorts": z.array(z.string()).describe(
    "The source ports of the traffic.",
  ),
  "destinationPorts": z.array(z.string()).describe(
    "The destination ports of the traffic.",
  ),
  "protocols": z.array(z.string()),
});

const ReachabilityAnalysisIntentPropertiesInput = z.object({
  "description": z.string().nullish(),
  "sourceResourceId": z.string().describe(
    "Source resource id to verify the reachability path of.",
  ),
  "destinationResourceId": z.string().describe(
    "Destination resource id to verify the reachability path of.",
  ),
  "ipTraffic": IPTrafficInput.describe("IP traffic information."),
});

const IPTrafficCreate: z.ZodType = z.object({
  "sourceIps": z.array(z.string()).nullish(),
  "destinationIps": z.array(z.string()).nullish(),
  "sourcePorts": z.array(z.string()).nullish(),
  "destinationPorts": z.array(z.string()).nullish(),
  "protocols": z.array(z.string()).nullish(),
});

const ReachabilityAnalysisIntentPropertiesCreate: z.ZodType = z.object({
  "description": z.string().nullish(),
  "sourceResourceId": z.string().nullish(),
  "destinationResourceId": z.string().nullish(),
  "ipTraffic": IPTrafficCreate.nullish(),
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

const IPTraffic = z.looseObject({
  "sourceIps": z.array(z.string()).describe(
    "List of source IP addresses of the traffic..",
  ).nullish(),
  "destinationIps": z.array(z.string()).describe(
    "List of destination IP addresses of the traffic..",
  ).nullish(),
  "sourcePorts": z.array(z.string()).describe(
    "The source ports of the traffic.",
  ).nullish(),
  "destinationPorts": z.array(z.string()).describe(
    "The destination ports of the traffic.",
  ).nullish(),
  "protocols": z.array(z.string()).nullish(),
});

const ReachabilityAnalysisIntentProperties = z.looseObject({
  "provisioningState": z.string().describe("Provisioning states of a resource.")
    .nullish(),
  "description": z.string().nullish(),
  "sourceResourceId": z.string().describe(
    "Source resource id to verify the reachability path of.",
  ).nullish(),
  "destinationResourceId": z.string().describe(
    "Destination resource id to verify the reachability path of.",
  ).nullish(),
  "ipTraffic": IPTraffic.describe("IP traffic information.").nullish(),
});

const ReachabilityAnalysisIntent = z.looseObject({
  "id": z.string().describe(
    'Fully qualified resource ID for the resource. E.g. "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}"',
  ).nullish(),
  "name": z.string().describe("Reachability Analysis Intent name.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "The system metadata related to this resource.",
  ).nullish(),
  "properties": ReachabilityAnalysisIntentProperties.describe(
    "Represents the Reachability Analysis Intent properties.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": ReachabilityAnalysisIntentPropertiesCreate.nullish(),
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
  "networkManagerName": z.string().describe(
    "Path parameter networkManagerName.",
  ).optional(),
  "workspaceName": z.string().describe("Path parameter workspaceName.")
    .optional(),
  "name": z.string().describe(
    "Name of the network-manager-verifier-workspace-reachability-analysis-intent (path parameter reachabilityAnalysisIntentName).",
  ).optional(),
  "properties": ReachabilityAnalysisIntentPropertiesInput.describe(
    "Represents the Reachability Analysis Intent properties.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Network/networkManagers/verifierWorkspaces/reachabilityAnalysisIntents. Registered at `@swamp/azure/network-manager/network-manager-verifier-workspace-reachability-analysis-intent`. */
export const model = {
  type:
    "@swamp/azure/network-manager/network-manager-verifier-workspace-reachability-analysis-intent",
  version: "2027.01.01.1",
  upgrades: [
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
        "Microsoft.Network/networkManagers/verifierWorkspaces/reachabilityAnalysisIntents as last read from Azure",
      schema: ReachabilityAnalysisIntent,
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
        "A network-manager-verifier-workspace-reachability-analysis-intent found by list, named from its ARM ID",
      schema: ReachabilityAnalysisIntent,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the network-manager-verifier-workspace-reachability-analysis-intent, or converge it to the definition (PUT is idempotent).",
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
      description: "Get the Reachability Analysis Intent.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the network-manager-verifier-workspace-reachability-analysis-intent is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Deletes Reachability Analysis Intent.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List network-manager-verifier-workspace-reachability-analysis-intent resources; each is stored as an item named from its ARM ID. Operations: list.",
      arguments: z.object({
        listOperation: z.enum(["list"]).default("list")
          .describe("Which list operation to call"),
        "skipToken": z.string().describe("Optional skip token.").optional(),
        "skip": z.number().int().describe("Optional num entries to skip.")
          .optional(),
        "top": z.number().int().describe("Optional num entries to show.")
          .optional(),
        "sortKey": z.string().describe("Optional key by which to sort.")
          .optional(),
        "sortValue": z.string().describe("Optional sort value for pagination.")
          .optional(),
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
