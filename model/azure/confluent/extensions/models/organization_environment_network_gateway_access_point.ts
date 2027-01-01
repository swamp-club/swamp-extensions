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

// Auto-generated extension model for @swamp/azure/confluent/organization-environment-network-gateway-access-point
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Confluent/organizations/environments/networkGateways/accessPoints.
 *
 * Details of access point record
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Confluent/organizations/{organizationName}/environments/{environmentId}/networkGateways/{networkGatewayId}/accessPoints/{accessPointId}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-12-10-preview",
      "2026-10-21-preview",
      "2026-06-02-preview",
      "2026-05-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Confluent/organizations/{organizationName}/environments/{environmentId}/networkGateways/{networkGatewayId}/accessPoints/{accessPointId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-12-10-preview",
      "2026-10-21-preview",
      "2026-06-02-preview",
      "2026-05-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Confluent/organizations/{organizationName}/environments/{environmentId}/networkGateways/{networkGatewayId}/accessPoints/{accessPointId}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-12-10-preview",
      "2026-10-21-preview",
      "2026-06-02-preview",
      "2026-05-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Confluent/organizations/{organizationName}/environments/{environmentId}/networkGateways/{networkGatewayId}/accessPoints",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-12-10-preview",
      "2026-10-21-preview",
      "2026-06-02-preview",
      "2026-05-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Confluent",
    "resourceType": "organizations/environments/networkGateways/accessPoints",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Confluent/organizations/{organizationName}/environments/{environmentId}/networkGateways/{networkGatewayId}/accessPoints/{accessPointId}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "organizationName": "organizationName",
      "environmentId": "environmentId",
      "networkGatewayId": "networkGatewayId",
      "accessPointId": "name",
    },
    "knownApiVersions": [
      "2026-12-10-preview",
      "2026-10-21-preview",
      "2026-06-02-preview",
      "2026-05-01-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const VnetInjectionDetailsInput = z.object({
  "virtualNetworkResourceId": z.string().describe(
    "Resource ID of the virtual network",
  ),
  "subnetResourceId": z.string().describe("Resource ID of the subnet"),
});

const SCMetadataEntityInput = z.object({
  "self": z.string().describe("Self lookup url").nullish(),
  "resourceName": z.string().describe("Resource name of the record").nullish(),
  "createdTimestamp": z.string().describe("Created Date Time").nullish(),
  "updatedTimestamp": z.string().describe("Updated Date time").nullish(),
  "deletedTimestamp": z.string().describe("Deleted Date time").nullish(),
});

const KeyValuePairInput = z.object({
  "key": z.string().describe("The key."),
  "value": z.string().describe("The value."),
});

const AccessPointPropertiesInput = z.object({
  "accessPointName": z.string().describe("Display name of the access point"),
  "region": z.string().describe(
    "The cloud service provider region for the access point",
  ),
  "vnetInjection": VnetInjectionDetailsInput.describe(
    "VNet injection target (LiftrBase standard model). Contains the virtual network resource ID and the delegated subnet resource ID.",
  ),
  "egressRoutes": z.array(z.string()).describe(
    "IP ranges to route through your virtual network instead of Confluent's default path. Required for Kafka clients in peered VNets or on-premises networks (e.g., 10.0.0.0/8, 172.16.0.0/12).",
  ).nullish(),
  "metadata": SCMetadataEntityInput.describe("Metadata of the record")
    .nullish(),
  "dictionary": z.array(KeyValuePairInput).describe(
    "Additional properties for extensibility",
  ).nullish(),
});

const VnetInjectionDetailsCreate: z.ZodType = z.object({
  "virtualNetworkResourceId": z.string().nullish(),
  "subnetResourceId": z.string().nullish(),
});

const SCMetadataEntityCreate: z.ZodType = z.object({
  "self": z.string().nullish(),
  "resourceName": z.string().nullish(),
  "createdTimestamp": z.string().nullish(),
  "updatedTimestamp": z.string().nullish(),
  "deletedTimestamp": z.string().nullish(),
});

const KeyValuePairCreate: z.ZodType = z.object({
  "key": z.string().nullish(),
  "value": z.string().nullish(),
});

const AccessPointPropertiesCreate: z.ZodType = z.object({
  "accessPointName": z.string().nullish(),
  "region": z.string().nullish(),
  "vnetInjection": VnetInjectionDetailsCreate.nullish(),
  "egressRoutes": z.array(z.string()).nullish(),
  "metadata": SCMetadataEntityCreate.nullish(),
  "dictionary": z.array(KeyValuePairCreate).nullish(),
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

const VnetInjectionDetails = z.looseObject({
  "virtualNetworkResourceId": z.string().describe(
    "Resource ID of the virtual network",
  ).nullish(),
  "subnetResourceId": z.string().describe("Resource ID of the subnet")
    .nullish(),
});

const SCMetadataEntity = z.looseObject({
  "self": z.string().describe("Self lookup url").nullish(),
  "resourceName": z.string().describe("Resource name of the record").nullish(),
  "createdTimestamp": z.string().describe("Created Date Time").nullish(),
  "updatedTimestamp": z.string().describe("Updated Date time").nullish(),
  "deletedTimestamp": z.string().describe("Deleted Date time").nullish(),
});

const KeyValuePair = z.looseObject({
  "key": z.string().describe("The key.").nullish(),
  "value": z.string().describe("The value.").nullish(),
});

const AccessPointProperties = z.looseObject({
  "accessPointName": z.string().describe("Display name of the access point")
    .nullish(),
  "region": z.string().describe(
    "The cloud service provider region for the access point",
  ).nullish(),
  "vnetInjection": VnetInjectionDetails.describe(
    "VNet injection target (LiftrBase standard model). Contains the virtual network resource ID and the delegated subnet resource ID.",
  ).nullish(),
  "egressRoutes": z.array(z.string()).describe(
    "IP ranges to route through your virtual network instead of Confluent's default path. Required for Kafka clients in peered VNets or on-premises networks (e.g., 10.0.0.0/8, 172.16.0.0/12).",
  ).nullish(),
  "metadata": SCMetadataEntity.describe("Metadata of the record").nullish(),
  "provisioningState": z.string().describe(
    "Provisioning state of the access point",
  ).nullish(),
  "dictionary": z.array(KeyValuePair).describe(
    "Additional properties for extensibility",
  ).nullish(),
});

const AccessPointResource = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Confluent access point id").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": AccessPointProperties.describe("Access Point Properties")
    .nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": AccessPointPropertiesCreate.nullish(),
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
  "organizationName": z.string().describe("Path parameter organizationName.")
    .optional(),
  "environmentId": z.string().describe("Path parameter environmentId.")
    .optional(),
  "networkGatewayId": z.string().describe("Path parameter networkGatewayId.")
    .optional(),
  "name": z.string().describe(
    "Name of the organization-environment-network-gateway-access-point (path parameter accessPointId).",
  ).optional(),
  "properties": AccessPointPropertiesInput.describe("Access Point Properties")
    .nullish(),
});

/** Swamp extension model for Microsoft.Confluent/organizations/environments/networkGateways/accessPoints. Registered at `@swamp/azure/confluent/organization-environment-network-gateway-access-point`. */
export const model = {
  type:
    "@swamp/azure/confluent/organization-environment-network-gateway-access-point",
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
        "Microsoft.Confluent/organizations/environments/networkGateways/accessPoints as last read from Azure",
      schema: AccessPointResource,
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
        "A organization-environment-network-gateway-access-point found by list, named from its ARM ID",
      schema: AccessPointResource,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the organization-environment-network-gateway-access-point, or converge it to the definition (PUT is idempotent).",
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
      description: "Get confluent access point by Id",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the organization-environment-network-gateway-access-point is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Delete confluent access point by id",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List organization-environment-network-gateway-access-point resources; each is stored as an item named from its ARM ID. Operations: list.",
      arguments: z.object({
        listOperation: z.enum(["list"]).default("list")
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
