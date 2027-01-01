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

// Auto-generated extension model for @swamp/azure/network/express-route-cross-connection-peering
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Network/expressRouteCrossConnections/peerings.
 *
 * Resource identity for a peering in an ExpressRoute cross connection.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/expressRouteCrossConnections/{crossConnectionName}/peerings/{peeringName}",
    "lro": true,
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
      "2022-01-01",
      "2021-08-01",
      "2021-05-01",
      "2021-03-01",
      "2021-02-01",
      "2020-11-01",
      "2020-08-01",
      "2020-07-01",
      "2020-06-01",
      "2020-05-01",
      "2020-04-01",
      "2020-03-01",
      "2019-12-01",
      "2019-11-01",
      "2019-09-01",
      "2019-08-01",
      "2019-07-01",
      "2019-06-01",
      "2019-04-01",
      "2019-02-01",
      "2018-12-01",
      "2018-11-01",
      "2018-10-01",
      "2018-08-01",
      "2018-07-01",
      "2018-06-01",
      "2018-04-01",
      "2018-02-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/expressRouteCrossConnections/{crossConnectionName}/peerings/{peeringName}",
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
      "2022-01-01",
      "2021-08-01",
      "2021-05-01",
      "2021-03-01",
      "2021-02-01",
      "2020-11-01",
      "2020-08-01",
      "2020-07-01",
      "2020-06-01",
      "2020-05-01",
      "2020-04-01",
      "2020-03-01",
      "2019-12-01",
      "2019-11-01",
      "2019-09-01",
      "2019-08-01",
      "2019-07-01",
      "2019-06-01",
      "2019-04-01",
      "2019-02-01",
      "2018-12-01",
      "2018-11-01",
      "2018-10-01",
      "2018-08-01",
      "2018-07-01",
      "2018-06-01",
      "2018-04-01",
      "2018-02-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/expressRouteCrossConnections/{crossConnectionName}/peerings/{peeringName}",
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
      "2022-01-01",
      "2021-08-01",
      "2021-05-01",
      "2021-03-01",
      "2021-02-01",
      "2020-11-01",
      "2020-08-01",
      "2020-07-01",
      "2020-06-01",
      "2020-05-01",
      "2020-04-01",
      "2020-03-01",
      "2019-12-01",
      "2019-11-01",
      "2019-09-01",
      "2019-08-01",
      "2019-07-01",
      "2019-06-01",
      "2019-04-01",
      "2019-02-01",
      "2018-12-01",
      "2018-11-01",
      "2018-10-01",
      "2018-08-01",
      "2018-07-01",
      "2018-06-01",
      "2018-04-01",
      "2018-02-01",
    ],
  },
  "list:expressRouteCrossConnectionPeeringsList": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/expressRouteCrossConnections/{crossConnectionName}/peerings",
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
      "2022-01-01",
      "2021-08-01",
      "2021-05-01",
      "2021-03-01",
      "2021-02-01",
      "2020-11-01",
      "2020-08-01",
      "2020-07-01",
      "2020-06-01",
      "2020-05-01",
      "2020-04-01",
      "2020-03-01",
      "2019-12-01",
      "2019-11-01",
      "2019-09-01",
      "2019-08-01",
      "2019-07-01",
      "2019-06-01",
      "2019-04-01",
      "2019-02-01",
      "2018-12-01",
      "2018-11-01",
      "2018-10-01",
      "2018-08-01",
      "2018-07-01",
      "2018-06-01",
      "2018-04-01",
      "2018-02-01",
    ],
  },
  "listArpTable": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/expressRouteCrossConnections/{crossConnectionName}/peerings/{peeringName}/arpTables/{devicePath}",
    "lro": true,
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
      "2022-01-01",
      "2021-08-01",
      "2021-05-01",
      "2021-03-01",
      "2021-02-01",
      "2020-11-01",
      "2020-08-01",
      "2020-07-01",
      "2020-06-01",
      "2020-05-01",
      "2020-04-01",
      "2020-03-01",
      "2019-12-01",
      "2019-11-01",
      "2019-09-01",
      "2019-08-01",
      "2019-07-01",
      "2019-06-01",
      "2019-04-01",
      "2019-02-01",
      "2018-12-01",
      "2018-11-01",
      "2018-10-01",
      "2018-08-01",
      "2018-07-01",
      "2018-06-01",
      "2018-04-01",
      "2018-02-01",
    ],
    "pathArgs": {
      "devicePath": "devicePath",
    },
  },
  "listRoutesTableSummary": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/expressRouteCrossConnections/{crossConnectionName}/peerings/{peeringName}/routeTablesSummary/{devicePath}",
    "lro": true,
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
      "2022-01-01",
      "2021-08-01",
      "2021-05-01",
      "2021-03-01",
      "2021-02-01",
      "2020-11-01",
      "2020-08-01",
      "2020-07-01",
      "2020-06-01",
      "2020-05-01",
      "2020-04-01",
      "2020-03-01",
      "2019-12-01",
      "2019-11-01",
      "2019-09-01",
      "2019-08-01",
      "2019-07-01",
      "2019-06-01",
      "2019-04-01",
      "2019-02-01",
      "2018-12-01",
      "2018-11-01",
      "2018-10-01",
      "2018-08-01",
      "2018-07-01",
      "2018-06-01",
      "2018-04-01",
      "2018-02-01",
    ],
    "pathArgs": {
      "devicePath": "devicePath",
    },
  },
  "listRoutesTable": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/expressRouteCrossConnections/{crossConnectionName}/peerings/{peeringName}/routeTables/{devicePath}",
    "lro": true,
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
      "2022-01-01",
      "2021-08-01",
      "2021-05-01",
      "2021-03-01",
      "2021-02-01",
      "2020-11-01",
      "2020-08-01",
      "2020-07-01",
      "2020-06-01",
      "2020-05-01",
      "2020-04-01",
      "2020-03-01",
      "2019-12-01",
      "2019-11-01",
      "2019-09-01",
      "2019-08-01",
      "2019-07-01",
      "2019-06-01",
      "2019-04-01",
      "2019-02-01",
      "2018-12-01",
      "2018-11-01",
      "2018-10-01",
      "2018-08-01",
      "2018-07-01",
      "2018-06-01",
      "2018-04-01",
      "2018-02-01",
    ],
    "pathArgs": {
      "devicePath": "devicePath",
    },
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Network",
    "resourceType": "expressRouteCrossConnections/peerings",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/expressRouteCrossConnections/{crossConnectionName}/peerings/{peeringName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "crossConnectionName": "crossConnectionName",
      "peeringName": "name",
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
      "2022-01-01",
      "2021-08-01",
      "2021-05-01",
      "2021-03-01",
      "2021-02-01",
      "2020-11-01",
      "2020-08-01",
      "2020-07-01",
      "2020-06-01",
      "2020-05-01",
      "2020-04-01",
      "2020-03-01",
      "2019-12-01",
      "2019-11-01",
      "2019-09-01",
      "2019-08-01",
      "2019-07-01",
      "2019-06-01",
      "2019-04-01",
      "2019-02-01",
      "2018-12-01",
      "2018-11-01",
      "2018-10-01",
      "2018-08-01",
      "2018-07-01",
      "2018-06-01",
      "2018-04-01",
      "2018-02-01",
    ],
    "fieldVersions": [
      [
        "properties.microsoftPeeringConfig.advertisedPublicPrefixInfo",
        "2024-07-01",
        null,
      ],
      [
        "properties.microsoftPeeringConfig.advertisedPublicPrefixInfo[].prefix",
        "2024-07-01",
        null,
      ],
      [
        "properties.microsoftPeeringConfig.advertisedPublicPrefixInfo[].validationId",
        "2024-07-01",
        null,
      ],
      [
        "properties.microsoftPeeringConfig.advertisedPublicPrefixInfo[].signature",
        "2024-07-01",
        null,
      ],
      [
        "properties.ipv6PeeringConfig.microsoftPeeringConfig.advertisedPublicPrefixInfo",
        "2024-07-01",
        null,
      ],
      [
        "properties.ipv6PeeringConfig.microsoftPeeringConfig.advertisedPublicPrefixInfo[].prefix",
        "2024-07-01",
        null,
      ],
      [
        "properties.ipv6PeeringConfig.microsoftPeeringConfig.advertisedPublicPrefixInfo[].validationId",
        "2024-07-01",
        null,
      ],
      [
        "properties.ipv6PeeringConfig.microsoftPeeringConfig.advertisedPublicPrefixInfo[].signature",
        "2024-07-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const AdvertisedPublicPrefixPropertiesInput = z.object({
  "prefix": z.string().describe("Advertised Public Prefix.").nullish(),
  "validationId": z.string().describe(
    "Validation string that contains circuit peering info.",
  ).nullish(),
  "signature": z.string().describe(
    "Signed string generated by encrypting validationId with a private key.",
  ).nullish(),
});

const ExpressRouteCircuitPeeringConfigInput = z.object({
  "advertisedPublicPrefixes": z.array(z.string()).describe(
    "The reference to AdvertisedPublicPrefixes.",
  ).nullish(),
  "advertisedCommunities": z.array(z.string()).describe(
    "The communities of bgp peering. Specified for microsoft peering.",
  ).nullish(),
  "legacyMode": z.number().int().describe("The legacy mode of the peering.")
    .nullish(),
  "customerASN": z.number().int().describe("The CustomerASN of the peering.")
    .nullish(),
  "routingRegistryName": z.string().describe(
    "The RoutingRegistryName of the configuration.",
  ).nullish(),
  "advertisedPublicPrefixInfo": z.array(AdvertisedPublicPrefixPropertiesInput)
    .describe("List of Prefix information required to perform validation.")
    .nullish(),
});

const SubResourceInput = z.object({
  "id": z.string().describe("Resource ID.").nullish(),
});

const Ipv6ExpressRouteCircuitPeeringConfigInput = z.object({
  "primaryPeerAddressPrefix": z.string().describe("The primary address prefix.")
    .nullish(),
  "secondaryPeerAddressPrefix": z.string().describe(
    "The secondary address prefix.",
  ).nullish(),
  "microsoftPeeringConfig": ExpressRouteCircuitPeeringConfigInput.describe(
    "The Microsoft peering configuration.",
  ).nullish(),
  "routeFilter": SubResourceInput.describe(
    "The reference to the RouteFilter resource.",
  ).nullish(),
  "state": z.string().describe(
    "The state of peering. Known values: Disabled, Enabled.",
  ).nullish(),
});

const ExpressRouteCrossConnectionPeeringPropertiesInput = z.object({
  "peeringType": z.string().describe(
    "The peering type. Known values: AzurePublicPeering, AzurePrivatePeering, MicrosoftPeering.",
  ).nullish(),
  "state": z.string().describe(
    "The peering state. Known values: Disabled, Enabled.",
  ).nullish(),
  "peerASN": z.number().int().describe("The peer ASN.").nullish(),
  "primaryPeerAddressPrefix": z.string().describe("The primary address prefix.")
    .nullish(),
  "secondaryPeerAddressPrefix": z.string().describe(
    "The secondary address prefix.",
  ).nullish(),
  "sharedKey": z.string().meta({ sensitive: true }).describe("The shared key.")
    .nullish(),
  "vlanId": z.number().int().describe("The VLAN ID.").nullish(),
  "microsoftPeeringConfig": ExpressRouteCircuitPeeringConfigInput.describe(
    "The Microsoft peering configuration.",
  ).nullish(),
  "gatewayManagerEtag": z.string().describe("The GatewayManager Etag.")
    .nullish(),
  "ipv6PeeringConfig": Ipv6ExpressRouteCircuitPeeringConfigInput.describe(
    "The IPv6 peering configuration.",
  ).nullish(),
});

const AdvertisedPublicPrefixPropertiesCreate: z.ZodType = z.object({
  "prefix": z.string().nullish(),
  "validationId": z.string().nullish(),
  "signature": z.string().nullish(),
});

const ExpressRouteCircuitPeeringConfigCreate: z.ZodType = z.object({
  "advertisedPublicPrefixes": z.array(z.string()).nullish(),
  "advertisedCommunities": z.array(z.string()).nullish(),
  "legacyMode": z.number().int().nullish(),
  "customerASN": z.number().int().nullish(),
  "routingRegistryName": z.string().nullish(),
  "advertisedPublicPrefixInfo": z.array(AdvertisedPublicPrefixPropertiesCreate)
    .nullish(),
});

const SubResourceCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const Ipv6ExpressRouteCircuitPeeringConfigCreate: z.ZodType = z.object({
  "primaryPeerAddressPrefix": z.string().nullish(),
  "secondaryPeerAddressPrefix": z.string().nullish(),
  "microsoftPeeringConfig": ExpressRouteCircuitPeeringConfigCreate.nullish(),
  "routeFilter": SubResourceCreate.nullish(),
  "state": z.string().nullish(),
});

const ExpressRouteCrossConnectionPeeringPropertiesCreate: z.ZodType = z.object({
  "peeringType": z.string().nullish(),
  "state": z.string().nullish(),
  "peerASN": z.number().int().nullish(),
  "primaryPeerAddressPrefix": z.string().nullish(),
  "secondaryPeerAddressPrefix": z.string().nullish(),
  "sharedKey": z.string().nullish(),
  "vlanId": z.number().int().nullish(),
  "microsoftPeeringConfig": ExpressRouteCircuitPeeringConfigCreate.nullish(),
  "gatewayManagerEtag": z.string().nullish(),
  "ipv6PeeringConfig": Ipv6ExpressRouteCircuitPeeringConfigCreate.nullish(),
});

const ExpressRouteCrossConnectionPeeringResource = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "name": z.string().describe("The name of the peering.").nullish(),
  "type": z.string().describe("Resource type.").nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "id": z.string().nullish(),
  "properties": ExpressRouteCrossConnectionPeeringPropertiesCreate.nullish(),
  "name": z.string().nullish(),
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
  "crossConnectionName": z.string().describe(
    "Path parameter crossConnectionName.",
  ).optional(),
  "name": z.string().describe(
    "Name of the express-route-cross-connection-peering (path parameter peeringName).",
  ).optional(),
  "id": z.string().describe("Resource ID.").nullish(),
  "properties": ExpressRouteCrossConnectionPeeringPropertiesInput.describe(
    "Properties of the express route cross connection peering.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Network/expressRouteCrossConnections/peerings. Registered at `@swamp/azure/network/express-route-cross-connection-peering`. */
export const model = {
  type: "@swamp/azure/network/express-route-cross-connection-peering",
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
        "Microsoft.Network/expressRouteCrossConnections/peerings as last read from Azure",
      schema: ExpressRouteCrossConnectionPeeringResource,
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
        "A express-route-cross-connection-peering found by list, named from its ARM ID",
      schema: ExpressRouteCrossConnectionPeeringResource,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the express-route-cross-connection-peering, or converge it to the definition (PUT is idempotent).",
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
        "Gets the specified peering for the ExpressRouteCrossConnection.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the express-route-cross-connection-peering is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description:
        "Deletes the specified peering from the ExpressRouteCrossConnection.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List express-route-cross-connection-peering resources; each is stored as an item named from its ARM ID. Operations: expressRouteCrossConnectionPeeringsList.",
      arguments: z.object({
        listOperation: z.enum(["expressRouteCrossConnectionPeeringsList"])
          .default("expressRouteCrossConnectionPeeringsList")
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
    "listArpTable": {
      description:
        "Gets the currently advertised ARP table associated with the express route cross connection in a resource group.",
      arguments: z.object({
        "devicePath": z.string().describe("Path parameter devicePath."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listArpTable"],
          "listArpTable",
          args,
          false,
        ),
    },
    "listRoutesTableSummary": {
      description:
        "Gets the route table summary associated with the express route cross connection in a resource group.",
      arguments: z.object({
        "devicePath": z.string().describe("Path parameter devicePath."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listRoutesTableSummary"],
          "listRoutesTableSummary",
          args,
          false,
        ),
    },
    "listRoutesTable": {
      description:
        "Gets the currently advertised routes table associated with the express route cross connection in a resource group.",
      arguments: z.object({
        "devicePath": z.string().describe("Path parameter devicePath."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listRoutesTable"],
          "listRoutesTable",
          args,
          false,
        ),
    },
  },
};
