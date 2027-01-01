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

// Auto-generated extension model for @swamp/azure/network-manager/network-manager-connectivity-configuration
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Network/networkManagers/connectivityConfigurations.
 *
 * The network manager connectivity configuration resource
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkManagers/{networkManagerName}/connectivityConfigurations/{configurationName}",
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
      "2024-03-01",
      "2024-01-01",
      "2023-11-01",
      "2023-09-01",
      "2023-06-01",
      "2023-05-01",
      "2023-04-01",
      "2023-02-01",
      "2022-11-01",
      "2022-09-01",
      "2022-07-01",
      "2022-05-01",
      "2022-04-01-preview",
      "2022-02-01-preview",
      "2022-01-01",
      "2021-05-01-preview",
      "2021-02-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkManagers/{networkManagerName}/connectivityConfigurations/{configurationName}",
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
      "2024-03-01",
      "2024-01-01",
      "2023-11-01",
      "2023-09-01",
      "2023-06-01",
      "2023-05-01",
      "2023-04-01",
      "2023-02-01",
      "2022-11-01",
      "2022-09-01",
      "2022-07-01",
      "2022-05-01",
      "2022-04-01-preview",
      "2022-02-01-preview",
      "2022-01-01",
      "2021-05-01-preview",
      "2021-02-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkManagers/{networkManagerName}/connectivityConfigurations/{configurationName}",
    "lro": true,
    "query": [
      {
        "arg": "force",
        "wire": "force",
      },
    ],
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
      "2024-03-01",
      "2024-01-01",
      "2023-11-01",
      "2023-09-01",
      "2023-06-01",
      "2023-05-01",
      "2023-04-01",
      "2023-02-01",
      "2022-11-01",
      "2022-09-01",
      "2022-07-01",
      "2022-05-01",
      "2022-04-01-preview",
      "2022-02-01-preview",
      "2022-01-01",
      "2021-05-01-preview",
      "2021-02-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkManagers/{networkManagerName}/connectivityConfigurations",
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
      "2024-05-01",
      "2024-03-01",
      "2024-01-01",
      "2023-11-01",
      "2023-09-01",
      "2023-06-01",
      "2023-05-01",
      "2023-04-01",
      "2023-02-01",
      "2022-11-01",
      "2022-09-01",
      "2022-07-01",
      "2022-05-01",
      "2022-04-01-preview",
      "2022-02-01-preview",
      "2022-01-01",
      "2021-05-01-preview",
      "2021-02-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Network",
    "resourceType": "networkManagers/connectivityConfigurations",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkManagers/{networkManagerName}/connectivityConfigurations/{configurationName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "networkManagerName": "networkManagerName",
      "configurationName": "name",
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
      "2024-03-01",
      "2024-01-01",
      "2023-11-01",
      "2023-09-01",
      "2023-06-01",
      "2023-05-01",
      "2023-04-01",
      "2023-02-01",
      "2022-11-01",
      "2022-09-01",
      "2022-07-01",
      "2022-05-01",
      "2022-04-01-preview",
      "2022-02-01-preview",
      "2022-01-01",
      "2021-05-01-preview",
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
        "2022-01-01",
        null,
      ],
      [
        "properties.description",
        "2022-01-01",
        null,
      ],
      [
        "properties.connectivityTopology",
        "2022-01-01",
        null,
      ],
      [
        "properties.hubs",
        "2022-01-01",
        null,
      ],
      [
        "properties.hubs[].resourceId",
        "2022-01-01",
        null,
      ],
      [
        "properties.hubs[].resourceType",
        "2022-01-01",
        null,
      ],
      [
        "properties.isGlobal",
        "2022-01-01",
        null,
      ],
      [
        "properties.connectivityCapabilities",
        "2024-07-01",
        null,
      ],
      [
        "properties.connectivityCapabilities.connectedGroupPrivateEndpointsScale",
        "2024-07-01",
        null,
      ],
      [
        "properties.connectivityCapabilities.connectedGroupAddressOverlap",
        "2024-07-01",
        null,
      ],
      [
        "properties.connectivityCapabilities.peeringEnforcement",
        "2024-07-01",
        null,
      ],
      [
        "properties.appliesToGroups",
        "2022-01-01",
        null,
      ],
      [
        "properties.appliesToGroups[].networkGroupId",
        "2022-01-01",
        null,
      ],
      [
        "properties.appliesToGroups[].useHubGateway",
        "2022-01-01",
        null,
      ],
      [
        "properties.appliesToGroups[].isGlobal",
        "2022-01-01",
        null,
      ],
      [
        "properties.appliesToGroups[].groupConnectivity",
        "2022-01-01",
        null,
      ],
      [
        "properties.deleteExistingPeering",
        "2022-01-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const HubInput = z.object({
  "resourceId": z.string().describe("Resource Id.").nullish(),
  "resourceType": z.string().describe("Resource Type.").nullish(),
});

const ConnectivityConfigurationPropertiesConnectivityCapabilitiesInput = z
  .object({
    "connectedGroupPrivateEndpointsScale": z.string().describe(
      "Option indicating the scale of private endpoints allowed in the connected group of the connectivity configuration. Known values: Standard, HighScale.",
    ),
    "connectedGroupAddressOverlap": z.string().describe(
      "Behavior to handle overlapped IP address space among members of the connected group of the connectivity configuration. Known values: Allowed, Disallowed.",
    ),
    "peeringEnforcement": z.string().describe(
      "Option indicating enforcement of peerings created by the connectivity configuration. Known values: Unenforced, Enforced.",
    ),
  });

const ConnectivityGroupItemInput = z.object({
  "networkGroupId": z.string().describe("Network group Id."),
  "useHubGateway": z.string().describe(
    "Flag if need to use hub gateway. Known values: False, True.",
  ).nullish(),
  "isGlobal": z.string().describe(
    "Flag if global is supported. Known values: False, True.",
  ).nullish(),
  "groupConnectivity": z.string().describe(
    "Group connectivity type. Known values: None, DirectlyConnected.",
  ),
});

const ConnectivityConfigurationPropertiesInput = z.object({
  "description": z.string().describe(
    "A description of the connectivity configuration.",
  ).nullish(),
  "connectivityTopology": z.string().describe(
    "Connectivity topology type. Known values: HubAndSpoke, Mesh.",
  ),
  "hubs": z.array(HubInput).describe("List of hubItems").nullish(),
  "isGlobal": z.string().describe(
    "Flag if global mesh is supported. Known values: False, True.",
  ).nullish(),
  "connectivityCapabilities":
    ConnectivityConfigurationPropertiesConnectivityCapabilitiesInput.describe(
      "Collection of additional settings to enhance specific topology behaviors of the connectivity configuration resource.",
    ).nullish(),
  "appliesToGroups": z.array(ConnectivityGroupItemInput).describe(
    "Groups for configuration",
  ),
  "deleteExistingPeering": z.string().describe(
    "Flag if need to remove current existing peerings. Known values: False, True.",
  ).nullish(),
});

const HubCreate: z.ZodType = z.object({
  "resourceId": z.string().nullish(),
  "resourceType": z.string().nullish(),
});

const ConnectivityConfigurationPropertiesConnectivityCapabilitiesCreate:
  z.ZodType = z.object({
    "connectedGroupPrivateEndpointsScale": z.string().nullish(),
    "connectedGroupAddressOverlap": z.string().nullish(),
    "peeringEnforcement": z.string().nullish(),
  });

const ConnectivityGroupItemCreate: z.ZodType = z.object({
  "networkGroupId": z.string().nullish(),
  "useHubGateway": z.string().nullish(),
  "isGlobal": z.string().nullish(),
  "groupConnectivity": z.string().nullish(),
});

const ConnectivityConfigurationPropertiesCreate: z.ZodType = z.object({
  "description": z.string().nullish(),
  "connectivityTopology": z.string().nullish(),
  "hubs": z.array(HubCreate).nullish(),
  "isGlobal": z.string().nullish(),
  "connectivityCapabilities":
    ConnectivityConfigurationPropertiesConnectivityCapabilitiesCreate.nullish(),
  "appliesToGroups": z.array(ConnectivityGroupItemCreate).nullish(),
  "deleteExistingPeering": z.string().nullish(),
});

const Hub = z.looseObject({
  "resourceId": z.string().describe("Resource Id.").nullish(),
  "resourceType": z.string().describe("Resource Type.").nullish(),
});

const ConnectivityConfigurationPropertiesConnectivityCapabilities = z
  .looseObject({
    "connectedGroupPrivateEndpointsScale": z.string().describe(
      "Option indicating the scale of private endpoints allowed in the connected group of the connectivity configuration.",
    ).nullish(),
    "connectedGroupAddressOverlap": z.string().describe(
      "Behavior to handle overlapped IP address space among members of the connected group of the connectivity configuration.",
    ).nullish(),
    "peeringEnforcement": z.string().describe(
      "Option indicating enforcement of peerings created by the connectivity configuration.",
    ).nullish(),
  });

const ConnectivityGroupItem = z.looseObject({
  "networkGroupId": z.string().describe("Network group Id.").nullish(),
  "useHubGateway": z.string().describe("Flag if need to use hub gateway.")
    .nullish(),
  "isGlobal": z.string().describe("Flag if global is supported.").nullish(),
  "groupConnectivity": z.string().describe("Group connectivity type.")
    .nullish(),
});

const ConnectivityConfigurationProperties = z.looseObject({
  "description": z.string().describe(
    "A description of the connectivity configuration.",
  ).nullish(),
  "connectivityTopology": z.string().describe("Connectivity topology type.")
    .nullish(),
  "hubs": z.array(Hub).describe("List of hubItems").nullish(),
  "isGlobal": z.string().describe("Flag if global mesh is supported.")
    .nullish(),
  "connectivityCapabilities":
    ConnectivityConfigurationPropertiesConnectivityCapabilities.describe(
      "Collection of additional settings to enhance specific topology behaviors of the connectivity configuration resource.",
    ).nullish(),
  "appliesToGroups": z.array(ConnectivityGroupItem).describe(
    "Groups for configuration",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the connectivity configuration resource.",
  ).nullish(),
  "deleteExistingPeering": z.string().describe(
    "Flag if need to remove current existing peerings.",
  ).nullish(),
  "resourceGuid": z.string().describe("Unique identifier for this resource.")
    .nullish(),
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

const ConnectivityConfiguration = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "name": z.string().describe(
    "The name of the network manager connectivity configuration.",
  ).nullish(),
  "type": z.string().describe("Resource type.").nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
  "properties": ConnectivityConfigurationProperties.describe(
    "Properties of a network manager connectivity configuration",
  ).nullish(),
  "systemData": SystemData.describe(
    "The system metadata related to this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": ConnectivityConfigurationPropertiesCreate.nullish(),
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
  "networkManagerName": z.string().describe(
    "Path parameter networkManagerName.",
  ).optional(),
  "name": z.string().describe(
    "Name of the network-manager-connectivity-configuration (path parameter configurationName).",
  ).optional(),
  "properties": ConnectivityConfigurationPropertiesInput.describe(
    "Properties of a network manager connectivity configuration",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Network/networkManagers/connectivityConfigurations. Registered at `@swamp/azure/network-manager/network-manager-connectivity-configuration`. */
export const model = {
  type:
    "@swamp/azure/network-manager/network-manager-connectivity-configuration",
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
        "Microsoft.Network/networkManagers/connectivityConfigurations as last read from Azure",
      schema: ConnectivityConfiguration,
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
        "A network-manager-connectivity-configuration found by list, named from its ARM ID",
      schema: ConnectivityConfiguration,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the network-manager-connectivity-configuration, or converge it to the definition (PUT is idempotent).",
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
        "Gets a Network Connectivity Configuration, specified by the resource group, network manager name, and connectivity Configuration name",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the network-manager-connectivity-configuration is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description:
        "Deletes a network manager connectivity configuration, specified by the resource group, network manager name, and connectivity configuration name",
      arguments: z.object({
        "force": z.boolean().describe(
          "Deletes the resource even if it is part of a deployed configuration. If the configuration has been deployed, the service will do a cleanup deployment in the background, prior to the delete.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List network-manager-connectivity-configuration resources; each is stored as an item named from its ARM ID. Operations: list.",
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
