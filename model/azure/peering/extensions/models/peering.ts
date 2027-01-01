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

// Auto-generated extension model for @swamp/azure/peering/peering
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Peering/peerings.
 *
 * Peering is a logical representation of a set of connections to the Microsoft Cloud Edge at a location.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Peering/peerings/{peeringName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-05-01",
      "2022-10-01",
      "2022-06-01",
      "2022-01-01",
      "2021-06-01",
      "2021-01-01",
      "2020-10-01",
      "2020-04-01",
      "2020-01-01-preview",
      "2019-09-01-preview",
      "2019-08-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Peering/peerings/{peeringName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-05-01",
      "2022-10-01",
      "2022-06-01",
      "2022-01-01",
      "2021-06-01",
      "2021-01-01",
      "2020-10-01",
      "2020-04-01",
      "2020-01-01-preview",
      "2019-09-01-preview",
      "2019-08-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Peering/peerings/{peeringName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-05-01",
      "2022-10-01",
      "2022-06-01",
      "2022-01-01",
      "2021-06-01",
      "2021-01-01",
      "2020-10-01",
      "2020-04-01",
      "2020-01-01-preview",
      "2019-09-01-preview",
      "2019-08-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Peering/peerings/{peeringName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2025-05-01",
      "2022-10-01",
      "2022-06-01",
      "2022-01-01",
      "2021-06-01",
      "2021-01-01",
      "2020-10-01",
      "2020-04-01",
      "2020-01-01-preview",
      "2019-09-01-preview",
      "2019-08-01-preview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Peering/peerings",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-05-01",
      "2022-10-01",
      "2022-06-01",
      "2022-01-01",
      "2021-06-01",
      "2021-01-01",
      "2020-10-01",
      "2020-04-01",
      "2020-01-01-preview",
      "2019-09-01-preview",
      "2019-08-01-preview",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Peering/peerings",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-05-01",
      "2022-10-01",
      "2022-06-01",
      "2022-01-01",
      "2021-06-01",
      "2021-01-01",
      "2020-10-01",
      "2020-04-01",
      "2020-01-01-preview",
      "2019-09-01-preview",
      "2019-08-01-preview",
    ],
  },
  "listByPeering": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Peering/peerings/{peeringName}/receivedRoutes",
    "lro": false,
    "query": [
      {
        "arg": "prefix",
        "wire": "prefix",
      },
      {
        "arg": "asPath",
        "wire": "asPath",
      },
      {
        "arg": "originAsValidationState",
        "wire": "originAsValidationState",
      },
      {
        "arg": "rpkiValidationState",
        "wire": "rpkiValidationState",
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
      "2025-05-01",
      "2022-10-01",
      "2022-06-01",
      "2022-01-01",
      "2021-06-01",
      "2021-01-01",
      "2020-10-01",
      "2020-04-01",
    ],
  },
  "peeringsList": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Peering/peerings/{peeringName}/rpUnbilledPrefixes",
    "lro": false,
    "query": [
      {
        "arg": "consolidate",
        "wire": "consolidate",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-05-01",
      "2022-10-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Peering",
    "resourceType": "peerings",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Peering/peerings/{peeringName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "peeringName": "name",
    },
    "knownApiVersions": [
      "2025-05-01",
      "2022-10-01",
      "2022-06-01",
      "2022-01-01",
      "2021-06-01",
      "2021-01-01",
      "2020-10-01",
      "2020-04-01",
      "2020-01-01-preview",
      "2019-09-01-preview",
      "2019-08-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-05-01",
        null,
      ],
      [
        "tags",
        "2020-04-01",
        null,
      ],
      [
        "location",
        "2020-04-01",
        null,
      ],
      [
        "properties",
        "2020-04-01",
        null,
      ],
      [
        "properties.direct",
        "2020-04-01",
        null,
      ],
      [
        "properties.direct.connections",
        "2020-04-01",
        null,
      ],
      [
        "properties.direct.connections[].bandwidthInMbps",
        "2020-04-01",
        null,
      ],
      [
        "properties.direct.connections[].sessionAddressProvider",
        "2020-04-01",
        null,
      ],
      [
        "properties.direct.connections[].useForPeeringService",
        "2020-04-01",
        null,
      ],
      [
        "properties.direct.connections[].peeringDBFacilityId",
        "2020-04-01",
        null,
      ],
      [
        "properties.direct.connections[].bgpSession",
        "2020-04-01",
        null,
      ],
      [
        "properties.direct.connections[].bgpSession.sessionPrefixV4",
        "2020-04-01",
        null,
      ],
      [
        "properties.direct.connections[].bgpSession.sessionPrefixV6",
        "2020-04-01",
        null,
      ],
      [
        "properties.direct.connections[].bgpSession.microsoftSessionIPv4Address",
        "2020-04-01",
        null,
      ],
      [
        "properties.direct.connections[].bgpSession.microsoftSessionIPv6Address",
        "2020-04-01",
        null,
      ],
      [
        "properties.direct.connections[].bgpSession.peerSessionIPv4Address",
        "2020-04-01",
        null,
      ],
      [
        "properties.direct.connections[].bgpSession.peerSessionIPv6Address",
        "2020-04-01",
        null,
      ],
      [
        "properties.direct.connections[].bgpSession.maxPrefixesAdvertisedV4",
        "2020-04-01",
        null,
      ],
      [
        "properties.direct.connections[].bgpSession.maxPrefixesAdvertisedV6",
        "2020-04-01",
        null,
      ],
      [
        "properties.direct.connections[].bgpSession.md5AuthenticationKey",
        "2020-04-01",
        null,
      ],
      [
        "properties.direct.connections[].connectionIdentifier",
        "2020-04-01",
        null,
      ],
      [
        "properties.direct.peerAsn",
        "2020-04-01",
        null,
      ],
      [
        "properties.direct.peerAsn.id",
        "2020-04-01",
        null,
      ],
      [
        "properties.direct.directPeeringType",
        "2020-04-01",
        null,
      ],
      [
        "properties.exchange",
        "2020-04-01",
        null,
      ],
      [
        "properties.exchange.connections",
        "2020-04-01",
        null,
      ],
      [
        "properties.exchange.connections[].peeringDBFacilityId",
        "2020-04-01",
        null,
      ],
      [
        "properties.exchange.connections[].bgpSession",
        "2020-04-01",
        null,
      ],
      [
        "properties.exchange.connections[].bgpSession.sessionPrefixV4",
        "2020-04-01",
        null,
      ],
      [
        "properties.exchange.connections[].bgpSession.sessionPrefixV6",
        "2020-04-01",
        null,
      ],
      [
        "properties.exchange.connections[].bgpSession.microsoftSessionIPv4Address",
        "2020-04-01",
        null,
      ],
      [
        "properties.exchange.connections[].bgpSession.microsoftSessionIPv6Address",
        "2020-04-01",
        null,
      ],
      [
        "properties.exchange.connections[].bgpSession.peerSessionIPv4Address",
        "2020-04-01",
        null,
      ],
      [
        "properties.exchange.connections[].bgpSession.peerSessionIPv6Address",
        "2020-04-01",
        null,
      ],
      [
        "properties.exchange.connections[].bgpSession.maxPrefixesAdvertisedV4",
        "2020-04-01",
        null,
      ],
      [
        "properties.exchange.connections[].bgpSession.maxPrefixesAdvertisedV6",
        "2020-04-01",
        null,
      ],
      [
        "properties.exchange.connections[].bgpSession.md5AuthenticationKey",
        "2020-04-01",
        null,
      ],
      [
        "properties.exchange.connections[].connectionIdentifier",
        "2020-04-01",
        null,
      ],
      [
        "properties.exchange.peerAsn",
        "2020-04-01",
        null,
      ],
      [
        "properties.exchange.peerAsn.id",
        "2020-04-01",
        null,
      ],
      [
        "properties.connectivityProbes",
        "2025-05-01",
        null,
      ],
      [
        "properties.connectivityProbes[].endpoint",
        "2025-05-01",
        null,
      ],
      [
        "properties.connectivityProbes[].azureRegion",
        "2025-05-01",
        null,
      ],
      [
        "properties.connectivityProbes[].protocol",
        "2025-05-01",
        null,
      ],
      [
        "properties.peeringLocation",
        "2020-04-01",
        null,
      ],
      [
        "sku",
        "2020-04-01",
        null,
      ],
      [
        "sku.name",
        "2020-04-01",
        null,
      ],
      [
        "kind",
        "2020-04-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const BgpSessionInput = z.object({
  "sessionPrefixV4": z.string().describe(
    "The IPv4 prefix that contains both ends' IPv4 addresses.",
  ).nullish(),
  "sessionPrefixV6": z.string().describe(
    "The IPv6 prefix that contains both ends' IPv6 addresses.",
  ).nullish(),
  "microsoftSessionIPv4Address": z.string().describe(
    "The IPv4 session address on Microsoft's end.",
  ).nullish(),
  "microsoftSessionIPv6Address": z.string().describe(
    "The IPv6 session address on Microsoft's end.",
  ).nullish(),
  "peerSessionIPv4Address": z.string().describe(
    "The IPv4 session address on peer's end.",
  ).nullish(),
  "peerSessionIPv6Address": z.string().describe(
    "The IPv6 session address on peer's end.",
  ).nullish(),
  "maxPrefixesAdvertisedV4": z.number().int().describe(
    "The maximum number of prefixes advertised over the IPv4 session.",
  ).nullish(),
  "maxPrefixesAdvertisedV6": z.number().int().describe(
    "The maximum number of prefixes advertised over the IPv6 session.",
  ).nullish(),
  "md5AuthenticationKey": z.string().describe(
    "The MD5 authentication key of the session.",
  ).nullish(),
});

const DirectConnectionInput = z.object({
  "bandwidthInMbps": z.number().int().describe(
    "The bandwidth of the connection.",
  ).nullish(),
  "sessionAddressProvider": z.string().describe(
    "The field indicating if Microsoft provides session ip addresses. Known values: Microsoft, Peer.",
  ).nullish(),
  "useForPeeringService": z.boolean().describe(
    "The flag that indicates whether or not the connection is used for peering service.",
  ).nullish(),
  "peeringDBFacilityId": z.number().int().describe(
    "The PeeringDB.com ID of the facility at which the connection has to be set up.",
  ).nullish(),
  "bgpSession": BgpSessionInput.describe(
    "The BGP session associated with the connection.",
  ).nullish(),
  "connectionIdentifier": z.string().describe(
    "The unique identifier (GUID) for the connection.",
  ).nullish(),
});

const SubResourceInput = z.object({
  "id": z.string().describe("The identifier of the referenced resource.")
    .nullish(),
});

const PeeringPropertiesDirectInput = z.object({
  "connections": z.array(DirectConnectionInput).describe(
    "The set of connections that constitute a direct peering.",
  ).nullish(),
  "peerAsn": SubResourceInput.describe("The reference of the peer ASN.")
    .nullish(),
  "directPeeringType": z.string().describe(
    "The type of direct peering. Known values: Edge, Transit, Cdn, Internal, Ix, IxRs, Voice, EdgeZoneForOperators, PeerProp.",
  ).nullish(),
});

const ExchangeConnectionInput = z.object({
  "peeringDBFacilityId": z.number().int().describe(
    "The PeeringDB.com ID of the facility at which the connection has to be set up.",
  ).nullish(),
  "bgpSession": BgpSessionInput.describe(
    "The BGP session associated with the connection.",
  ).nullish(),
  "connectionIdentifier": z.string().describe(
    "The unique identifier (GUID) for the connection.",
  ).nullish(),
});

const PeeringPropertiesExchangeInput = z.object({
  "connections": z.array(ExchangeConnectionInput).describe(
    "The set of connections that constitute an exchange peering.",
  ).nullish(),
  "peerAsn": SubResourceInput.describe("The reference of the peer ASN.")
    .nullish(),
});

const ConnectivityProbeInput = z.object({
  "endpoint": z.string().describe(
    "The endpoint IP address where traffic will be sent to from Azure for the connectivity probe. Set at create; cannot change.",
  ).nullish(),
  "azureRegion": z.string().describe(
    "The Azure region where traffic will originate from for the connectivity probe. Set at create; cannot change.",
  ).nullish(),
  "protocol": z.string().describe(
    "The protocol of the traffic that will be sent for the connectivity probe. Known values: None, ICMP, TCP.",
  ).nullish(),
});

const PeeringPropertiesInput = z.object({
  "direct": PeeringPropertiesDirectInput.describe(
    "The properties that define a direct peering.",
  ).nullish(),
  "exchange": PeeringPropertiesExchangeInput.describe(
    "The properties that define an exchange peering.",
  ).nullish(),
  "connectivityProbes": z.array(ConnectivityProbeInput).describe(
    "The connectivity probes associated with the peering.",
  ).nullish(),
  "peeringLocation": z.string().describe("The location of the peering.")
    .nullish(),
});

const PeeringSkuInput = z.object({
  "name": z.string().describe("The name of the peering SKU.").nullish(),
});

const BgpSessionCreate: z.ZodType = z.object({
  "sessionPrefixV4": z.string().nullish(),
  "sessionPrefixV6": z.string().nullish(),
  "microsoftSessionIPv4Address": z.string().nullish(),
  "microsoftSessionIPv6Address": z.string().nullish(),
  "peerSessionIPv4Address": z.string().nullish(),
  "peerSessionIPv6Address": z.string().nullish(),
  "maxPrefixesAdvertisedV4": z.number().int().nullish(),
  "maxPrefixesAdvertisedV6": z.number().int().nullish(),
  "md5AuthenticationKey": z.string().nullish(),
});

const DirectConnectionCreate: z.ZodType = z.object({
  "bandwidthInMbps": z.number().int().nullish(),
  "sessionAddressProvider": z.string().nullish(),
  "useForPeeringService": z.boolean().nullish(),
  "peeringDBFacilityId": z.number().int().nullish(),
  "bgpSession": BgpSessionCreate.nullish(),
  "connectionIdentifier": z.string().nullish(),
});

const SubResourceCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const PeeringPropertiesDirectCreate: z.ZodType = z.object({
  "connections": z.array(DirectConnectionCreate).nullish(),
  "peerAsn": SubResourceCreate.nullish(),
  "directPeeringType": z.string().nullish(),
});

const ExchangeConnectionCreate: z.ZodType = z.object({
  "peeringDBFacilityId": z.number().int().nullish(),
  "bgpSession": BgpSessionCreate.nullish(),
  "connectionIdentifier": z.string().nullish(),
});

const PeeringPropertiesExchangeCreate: z.ZodType = z.object({
  "connections": z.array(ExchangeConnectionCreate).nullish(),
  "peerAsn": SubResourceCreate.nullish(),
});

const ConnectivityProbeCreate: z.ZodType = z.object({
  "endpoint": z.string().nullish(),
  "azureRegion": z.string().nullish(),
  "protocol": z.string().nullish(),
});

const PeeringPropertiesCreate: z.ZodType = z.object({
  "direct": PeeringPropertiesDirectCreate.nullish(),
  "exchange": PeeringPropertiesExchangeCreate.nullish(),
  "connectivityProbes": z.array(ConnectivityProbeCreate).nullish(),
  "peeringLocation": z.string().nullish(),
});

const PeeringSkuCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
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

const BgpSession = z.looseObject({
  "sessionPrefixV4": z.string().describe(
    "The IPv4 prefix that contains both ends' IPv4 addresses.",
  ).nullish(),
  "sessionPrefixV6": z.string().describe(
    "The IPv6 prefix that contains both ends' IPv6 addresses.",
  ).nullish(),
  "microsoftSessionIPv4Address": z.string().describe(
    "The IPv4 session address on Microsoft's end.",
  ).nullish(),
  "microsoftSessionIPv6Address": z.string().describe(
    "The IPv6 session address on Microsoft's end.",
  ).nullish(),
  "peerSessionIPv4Address": z.string().describe(
    "The IPv4 session address on peer's end.",
  ).nullish(),
  "peerSessionIPv6Address": z.string().describe(
    "The IPv6 session address on peer's end.",
  ).nullish(),
  "sessionStateV4": z.string().describe("The state of the IPv4 session.")
    .nullish(),
  "sessionStateV6": z.string().describe("The state of the IPv6 session.")
    .nullish(),
  "maxPrefixesAdvertisedV4": z.number().int().describe(
    "The maximum number of prefixes advertised over the IPv4 session.",
  ).nullish(),
  "maxPrefixesAdvertisedV6": z.number().int().describe(
    "The maximum number of prefixes advertised over the IPv6 session.",
  ).nullish(),
  "md5AuthenticationKey": z.string().describe(
    "The MD5 authentication key of the session.",
  ).nullish(),
});

const DirectConnection = z.looseObject({
  "bandwidthInMbps": z.number().int().describe(
    "The bandwidth of the connection.",
  ).nullish(),
  "provisionedBandwidthInMbps": z.number().int().describe(
    "The bandwidth that is actually provisioned.",
  ).nullish(),
  "sessionAddressProvider": z.string().describe(
    "The field indicating if Microsoft provides session ip addresses.",
  ).nullish(),
  "useForPeeringService": z.boolean().describe(
    "The flag that indicates whether or not the connection is used for peering service.",
  ).nullish(),
  "microsoftTrackingId": z.string().describe(
    "The ID used within Microsoft's peering provisioning system to track the connection",
  ).nullish(),
  "peeringDBFacilityId": z.number().int().describe(
    "The PeeringDB.com ID of the facility at which the connection has to be set up.",
  ).nullish(),
  "connectionState": z.string().describe("The state of the connection.")
    .nullish(),
  "bgpSession": BgpSession.describe(
    "The BGP session associated with the connection.",
  ).nullish(),
  "connectionIdentifier": z.string().describe(
    "The unique identifier (GUID) for the connection.",
  ).nullish(),
  "errorMessage": z.string().describe(
    "The error message related to the connection state, if any.",
  ).nullish(),
});

const SubResource = z.looseObject({
  "id": z.string().describe("The identifier of the referenced resource.")
    .nullish(),
});

const PeeringPropertiesDirect = z.looseObject({
  "connections": z.array(DirectConnection).describe(
    "The set of connections that constitute a direct peering.",
  ).nullish(),
  "useForPeeringService": z.boolean().describe(
    "The flag that indicates whether or not the peering is used for peering service.",
  ).nullish(),
  "peerAsn": SubResource.describe("The reference of the peer ASN.").nullish(),
  "directPeeringType": z.string().describe("The type of direct peering.")
    .nullish(),
});

const ExchangeConnection = z.looseObject({
  "peeringDBFacilityId": z.number().int().describe(
    "The PeeringDB.com ID of the facility at which the connection has to be set up.",
  ).nullish(),
  "connectionState": z.string().describe("The state of the connection.")
    .nullish(),
  "bgpSession": BgpSession.describe(
    "The BGP session associated with the connection.",
  ).nullish(),
  "connectionIdentifier": z.string().describe(
    "The unique identifier (GUID) for the connection.",
  ).nullish(),
  "errorMessage": z.string().describe(
    "The error message related to the connection state, if any.",
  ).nullish(),
});

const PeeringPropertiesExchange = z.looseObject({
  "connections": z.array(ExchangeConnection).describe(
    "The set of connections that constitute an exchange peering.",
  ).nullish(),
  "peerAsn": SubResource.describe("The reference of the peer ASN.").nullish(),
});

const ConnectivityProbe = z.looseObject({
  "endpoint": z.string().describe(
    "The endpoint IP address where traffic will be sent to from Azure for the connectivity probe.",
  ).nullish(),
  "azureRegion": z.string().describe(
    "The Azure region where traffic will originate from for the connectivity probe.",
  ).nullish(),
  "protocol": z.string().describe(
    "The protocol of the traffic that will be sent for the connectivity probe.",
  ).nullish(),
  "prefixesToAccesslist": z.array(z.string()).describe(
    "Set to contain the prefixes that agents in Azure will send traffic from. For peers to allow into their\nnetwork the connectivity probe traffic can reach their endpoint for the connectivity probe.",
  ).nullish(),
});

const PeeringProperties = z.looseObject({
  "direct": PeeringPropertiesDirect.describe(
    "The properties that define a direct peering.",
  ).nullish(),
  "exchange": PeeringPropertiesExchange.describe(
    "The properties that define an exchange peering.",
  ).nullish(),
  "connectivityProbes": z.array(ConnectivityProbe).describe(
    "The connectivity probes associated with the peering.",
  ).nullish(),
  "peeringLocation": z.string().describe("The location of the peering.")
    .nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the resource.",
  ).nullish(),
});

const PeeringSku = z.looseObject({
  "name": z.string().describe("The name of the peering SKU.").nullish(),
  "tier": z.string().describe("The tier of the peering SKU.").nullish(),
  "family": z.string().describe("The family of the peering SKU.").nullish(),
  "size": z.string().describe("The size of the peering SKU.").nullish(),
});

const Peering = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the peering.").nullish(),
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
  "properties": PeeringProperties.describe(
    "The properties that define a peering.",
  ).nullish(),
  "sku": PeeringSku.describe(
    "The SKU that defines the tier and kind of the peering.",
  ).nullish(),
  "kind": z.string().describe("The kind of the peering.").nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": PeeringPropertiesCreate.nullish(),
  "sku": PeeringSkuCreate.nullish(),
  "kind": z.string().nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
});

const REQUIRED: string[] = ["location", "sku", "kind"];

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
  "name": z.string().describe(
    "Name of the peering (path parameter peeringName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": PeeringPropertiesInput.describe(
    "The properties that define a peering.",
  ).nullish(),
  "sku": PeeringSkuInput.describe(
    "The SKU that defines the tier and kind of the peering.",
  ).nullish(),
  "kind": z.string().describe(
    "The kind of the peering. Known values: Direct, Exchange.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Peering/peerings. Registered at `@swamp/azure/peering/peering`. */
export const model = {
  type: "@swamp/azure/peering/peering",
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
      description: "Microsoft.Peering/peerings as last read from Azure",
      schema: Peering,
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
      description: "A peering found by list, named from its ARM ID",
      schema: Peering,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the peering, or converge it to the definition (PUT is idempotent).",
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
        "Gets an existing peering with the specified name under the given subscription and resource group.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the peering is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "Updates tags for a peering with the specified name under the given subscription and resource group.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description:
        "Deletes an existing peering with the specified name under the given subscription and resource group.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List peering resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
      arguments: z.object({
        listOperation: z.enum(["listByResourceGroup", "listBySubscription"])
          .default("listByResourceGroup")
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
    "listByPeering": {
      description:
        "Lists the prefixes received over the specified peering under the given subscription and resource group.",
      arguments: z.object({
        "prefix": z.string().describe(
          "The optional prefix that can be used to filter the routes.",
        ).optional(),
        "asPath": z.string().describe(
          "The optional AS path that can be used to filter the routes.",
        ).optional(),
        "originAsValidationState": z.string().describe(
          "The optional origin AS validation state that can be used to filter the routes.",
        ).optional(),
        "rpkiValidationState": z.string().describe(
          "The optional RPKI validation state that can be used to filter the routes.",
        ).optional(),
        "$skipToken": z.string().describe(
          "The optional page continuation token that is used in the event of paginated result.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listByPeering"],
          "listByPeering",
          args,
          false,
        ),
    },
    "peeringsList": {
      description:
        "Lists all of the RP unbilled prefixes for the specified peering",
      arguments: z.object({
        "consolidate": z.boolean().describe(
          "Flag to enable consolidation prefixes",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["peeringsList"],
          "peeringsList",
          args,
          false,
        ),
    },
  },
};
