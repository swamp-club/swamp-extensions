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

// Auto-generated extension model for @swamp/azure/network/express-route-cross-connection
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Network/expressRouteCrossConnections.
 *
 * ExpressRouteCrossConnection resource.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/expressRouteCrossConnections/{crossConnectionName}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/expressRouteCrossConnections/{crossConnectionName}",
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
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/expressRouteCrossConnections/{crossConnectionName}",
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
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/expressRouteCrossConnections",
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
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Network/expressRouteCrossConnections",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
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
  "validateCircuitMigration": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/expressRouteCrossConnections/{crossConnectionName}/validateCircuitMigration",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "targetPeeringLocation",
        "wire": "targetPeeringLocation",
      },
      {
        "arg": "targetPortMapping",
        "wire": "targetPortMapping",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01",
      "2026-05-01",
      "2026-03-01",
      "2026-01-01",
    ],
  },
  "getCircuitMigrationInfo": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/expressRouteCrossConnections/{crossConnectionName}/getCircuitMigrationInfo",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "targetPeeringLocation",
        "wire": "targetPeeringLocation",
      },
      {
        "arg": "targetPortMapping",
        "wire": "targetPortMapping",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01",
      "2026-05-01",
      "2026-03-01",
      "2026-01-01",
    ],
  },
  "prepareCircuitMigration": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/expressRouteCrossConnections/{crossConnectionName}/prepareCircuitMigration",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "targetPeeringLocation",
        "wire": "targetPeeringLocation",
      },
      {
        "arg": "targetPortMapping",
        "wire": "targetPortMapping",
      },
      {
        "arg": "portId",
        "wire": "portId",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01",
      "2026-05-01",
      "2026-03-01",
      "2026-01-01",
    ],
  },
  "shutDownBgpForCircuitMigration": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/expressRouteCrossConnections/{crossConnectionName}/shutDownBgpForCircuitMigration",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "targetPeeringLocation",
        "wire": "targetPeeringLocation",
      },
      {
        "arg": "targetPortMapping",
        "wire": "targetPortMapping",
      },
      {
        "arg": "portId",
        "wire": "portId",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01",
      "2026-05-01",
      "2026-03-01",
      "2026-01-01",
    ],
  },
  "restoreBgpForCircuitMigration": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/expressRouteCrossConnections/{crossConnectionName}/restoreBgpForCircuitMigration",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "targetPeeringLocation",
        "wire": "targetPeeringLocation",
      },
      {
        "arg": "targetPortMapping",
        "wire": "targetPortMapping",
      },
      {
        "arg": "portId",
        "wire": "portId",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01",
      "2026-05-01",
      "2026-03-01",
      "2026-01-01",
    ],
  },
  "migrateCircuit": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/expressRouteCrossConnections/{crossConnectionName}/migrateCircuit",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "targetPeeringLocation",
        "wire": "targetPeeringLocation",
      },
      {
        "arg": "targetPortMapping",
        "wire": "targetPortMapping",
      },
      {
        "arg": "portId",
        "wire": "portId",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01",
      "2026-05-01",
      "2026-03-01",
      "2026-01-01",
    ],
  },
  "commitCircuitMigration": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/expressRouteCrossConnections/{crossConnectionName}/commitCircuitMigration",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "targetPeeringLocation",
        "wire": "targetPeeringLocation",
      },
      {
        "arg": "targetPortMapping",
        "wire": "targetPortMapping",
      },
      {
        "arg": "portId",
        "wire": "portId",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01",
      "2026-05-01",
      "2026-03-01",
      "2026-01-01",
    ],
  },
  "rollbackCircuitMigration": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/expressRouteCrossConnections/{crossConnectionName}/rollbackCircuitMigration",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "targetPeeringLocation",
        "wire": "targetPeeringLocation",
      },
      {
        "arg": "targetPortMapping",
        "wire": "targetPortMapping",
      },
      {
        "arg": "portId",
        "wire": "portId",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01",
      "2026-05-01",
      "2026-03-01",
      "2026-01-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Network",
    "resourceType": "expressRouteCrossConnections",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/expressRouteCrossConnections/{crossConnectionName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "crossConnectionName": "name",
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
        "name",
        "2025-05-01",
        null,
      ],
      [
        "properties.peerings[].properties.microsoftPeeringConfig.advertisedPublicPrefixInfo",
        "2024-07-01",
        null,
      ],
      [
        "properties.peerings[].properties.microsoftPeeringConfig.advertisedPublicPrefixInfo[].prefix",
        "2024-07-01",
        null,
      ],
      [
        "properties.peerings[].properties.microsoftPeeringConfig.advertisedPublicPrefixInfo[].validationId",
        "2024-07-01",
        null,
      ],
      [
        "properties.peerings[].properties.microsoftPeeringConfig.advertisedPublicPrefixInfo[].signature",
        "2024-07-01",
        null,
      ],
      [
        "properties.peerings[].properties.ipv6PeeringConfig.microsoftPeeringConfig.advertisedPublicPrefixInfo",
        "2024-07-01",
        null,
      ],
      [
        "properties.peerings[].properties.ipv6PeeringConfig.microsoftPeeringConfig.advertisedPublicPrefixInfo[].prefix",
        "2024-07-01",
        null,
      ],
      [
        "properties.peerings[].properties.ipv6PeeringConfig.microsoftPeeringConfig.advertisedPublicPrefixInfo[].validationId",
        "2024-07-01",
        null,
      ],
      [
        "properties.peerings[].properties.ipv6PeeringConfig.microsoftPeeringConfig.advertisedPublicPrefixInfo[].signature",
        "2024-07-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const ExpressRouteCircuitReferenceInput = z.object({
  "id": z.string().describe("Corresponding Express Route Circuit Id.")
    .nullish(),
});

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

const ExpressRouteCrossConnectionPeeringInput = z.object({
  "id": z.string().describe("Resource ID.").nullish(),
  "properties": ExpressRouteCrossConnectionPeeringPropertiesInput.describe(
    "Properties of the express route cross connection peering.",
  ).nullish(),
  "name": z.string().describe(
    "The name of the resource that is unique within a resource group. This name can be used to access the resource.",
  ).nullish(),
});

const ExpressRouteCrossConnectionPropertiesInput = z.object({
  "expressRouteCircuit": ExpressRouteCircuitReferenceInput.describe(
    "The ExpressRouteCircuit.",
  ).nullish(),
  "serviceProviderProvisioningState": z.string().describe(
    "The provisioning state of the circuit in the connectivity provider system. Known values: NotProvisioned, Provisioning, Provisioned, Deprovisioning, DeProvisioned.",
  ).nullish(),
  "serviceProviderNotes": z.string().describe(
    "Additional read only notes set by the connectivity provider.",
  ).nullish(),
  "peerings": z.array(ExpressRouteCrossConnectionPeeringInput).describe(
    "The list of peerings.",
  ).nullish(),
});

const ExpressRouteCircuitReferenceCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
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

const ExpressRouteCrossConnectionPeeringCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "properties": ExpressRouteCrossConnectionPeeringPropertiesCreate.nullish(),
  "name": z.string().nullish(),
});

const ExpressRouteCrossConnectionPropertiesCreate: z.ZodType = z.object({
  "expressRouteCircuit": ExpressRouteCircuitReferenceCreate.nullish(),
  "serviceProviderProvisioningState": z.string().nullish(),
  "serviceProviderNotes": z.string().nullish(),
  "peerings": z.array(ExpressRouteCrossConnectionPeeringCreate).nullish(),
});

const PortMappingInput = z.object({
  "sourcePortId": z.string().describe("The source port identifier."),
  "targetPortId": z.string().describe("The target port identifier."),
});

const ExpressRouteCircuitReference = z.looseObject({
  "id": z.string().describe("Corresponding Express Route Circuit Id.")
    .nullish(),
});

const AdvertisedPublicPrefixProperties = z.looseObject({
  "prefix": z.string().describe("Advertised Public Prefix.").nullish(),
  "validationId": z.string().describe(
    "Validation string that contains circuit peering info.",
  ).nullish(),
  "signature": z.string().describe(
    "Signed string generated by encrypting validationId with a private key.",
  ).nullish(),
  "validationState": z.string().describe(
    "Advertised Public Prefix State that denotes if the prefix is validated or not.",
  ).nullish(),
});

const ExpressRouteCircuitPeeringConfig = z.looseObject({
  "advertisedPublicPrefixes": z.array(z.string()).describe(
    "The reference to AdvertisedPublicPrefixes.",
  ).nullish(),
  "advertisedCommunities": z.array(z.string()).describe(
    "The communities of bgp peering. Specified for microsoft peering.",
  ).nullish(),
  "advertisedPublicPrefixesState": z.string().describe(
    "The advertised public prefix state of the Peering resource.",
  ).nullish(),
  "legacyMode": z.number().int().describe("The legacy mode of the peering.")
    .nullish(),
  "customerASN": z.number().int().describe("The CustomerASN of the peering.")
    .nullish(),
  "routingRegistryName": z.string().describe(
    "The RoutingRegistryName of the configuration.",
  ).nullish(),
  "advertisedPublicPrefixInfo": z.array(AdvertisedPublicPrefixProperties)
    .describe("List of Prefix information required to perform validation.")
    .nullish(),
});

const SubResource = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
});

const Ipv6ExpressRouteCircuitPeeringConfig = z.looseObject({
  "primaryPeerAddressPrefix": z.string().describe("The primary address prefix.")
    .nullish(),
  "secondaryPeerAddressPrefix": z.string().describe(
    "The secondary address prefix.",
  ).nullish(),
  "microsoftPeeringConfig": ExpressRouteCircuitPeeringConfig.describe(
    "The Microsoft peering configuration.",
  ).nullish(),
  "routeFilter": SubResource.describe(
    "The reference to the RouteFilter resource.",
  ).nullish(),
  "state": z.string().describe("The state of peering.").nullish(),
});

const ExpressRouteCrossConnectionPeeringProperties = z.looseObject({
  "peeringType": z.string().describe("The peering type.").nullish(),
  "state": z.string().describe("The peering state.").nullish(),
  "azureASN": z.number().int().describe("The Azure ASN.").nullish(),
  "peerASN": z.number().int().describe("The peer ASN.").nullish(),
  "primaryPeerAddressPrefix": z.string().describe("The primary address prefix.")
    .nullish(),
  "secondaryPeerAddressPrefix": z.string().describe(
    "The secondary address prefix.",
  ).nullish(),
  "primaryAzurePort": z.string().describe("The primary port.").nullish(),
  "secondaryAzurePort": z.string().describe("The secondary port.").nullish(),
  "sharedKey": z.string().meta({ sensitive: true }).describe("The shared key.")
    .nullish(),
  "vlanId": z.number().int().describe("The VLAN ID.").nullish(),
  "microsoftPeeringConfig": ExpressRouteCircuitPeeringConfig.describe(
    "The Microsoft peering configuration.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the express route cross connection peering resource.",
  ).nullish(),
  "gatewayManagerEtag": z.string().describe("The GatewayManager Etag.")
    .nullish(),
  "lastModifiedBy": z.string().describe(
    "Who was the last to modify the peering.",
  ).nullish(),
  "ipv6PeeringConfig": Ipv6ExpressRouteCircuitPeeringConfig.describe(
    "The IPv6 peering configuration.",
  ).nullish(),
});

const ExpressRouteCrossConnectionPeering = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "properties": ExpressRouteCrossConnectionPeeringProperties.describe(
    "Properties of the express route cross connection peering.",
  ).nullish(),
  "name": z.string().describe(
    "The name of the resource that is unique within a resource group. This name can be used to access the resource.",
  ).nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
});

const ExpressRouteCrossConnectionProperties = z.looseObject({
  "primaryAzurePort": z.string().describe("The name of the primary port.")
    .nullish(),
  "secondaryAzurePort": z.string().describe("The name of the secondary port.")
    .nullish(),
  "sTag": z.number().int().describe("The identifier of the circuit traffic.")
    .nullish(),
  "peeringLocation": z.string().describe(
    "The peering location of the ExpressRoute circuit.",
  ).nullish(),
  "bandwidthInMbps": z.number().int().describe("The circuit bandwidth In Mbps.")
    .nullish(),
  "expressRouteCircuit": ExpressRouteCircuitReference.describe(
    "The ExpressRouteCircuit.",
  ).nullish(),
  "serviceProviderProvisioningState": z.string().describe(
    "The provisioning state of the circuit in the connectivity provider system.",
  ).nullish(),
  "serviceProviderNotes": z.string().describe(
    "Additional read only notes set by the connectivity provider.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the express route cross connection resource.",
  ).nullish(),
  "peerings": z.array(ExpressRouteCrossConnectionPeering).describe(
    "The list of peerings.",
  ).nullish(),
});

const ExpressRouteCrossConnection = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "name": z.string().describe(
    "The name of the ExpressRouteCrossConnection (service key of the circuit).",
  ).nullish(),
  "type": z.string().describe("Resource type.").nullish(),
  "location": z.string().describe("Resource location.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "properties": ExpressRouteCrossConnectionProperties.describe(
    "Properties of the express route cross connection.",
  ).nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "id": z.string().nullish(),
  "location": z.string().nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": ExpressRouteCrossConnectionPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
});

const REQUIRED: string[] = [];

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
    "Name of the express-route-cross-connection (path parameter crossConnectionName).",
  ).optional(),
  "id": z.string().describe("Resource ID.").nullish(),
  "location": z.string().describe("Resource location.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "properties": ExpressRouteCrossConnectionPropertiesInput.describe(
    "Properties of the express route cross connection.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Network/expressRouteCrossConnections. Registered at `@swamp/azure/network/express-route-cross-connection`. */
export const model = {
  type: "@swamp/azure/network/express-route-cross-connection",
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
        "Microsoft.Network/expressRouteCrossConnections as last read from Azure",
      schema: ExpressRouteCrossConnection,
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
        "A express-route-cross-connection found by list, named from its ARM ID",
      schema: ExpressRouteCrossConnection,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the express-route-cross-connection, or converge it to the definition (PUT is idempotent).",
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
        "Gets details about the specified ExpressRouteCrossConnection.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the express-route-cross-connection is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Updates an express route cross connection tags.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    list: {
      description:
        "List express-route-cross-connection resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, list.",
      arguments: z.object({
        listOperation: z.enum(["listByResourceGroup", "list"]).default(
          "listByResourceGroup",
        )
          .describe("Which list operation to call"),
        "$filter": z.string().describe(
          "The filter to apply on the operation. For example, you can use $filter=name eq '{circuitServiceKey}'.",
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
    "validateCircuitMigration": {
      description:
        "Validates express route circuit migration for a cross connection.",
      arguments: z.object({
        "targetPeeringLocation": z.string().describe(
          "The target peering location for circuit migration.",
        ).nullish(),
        "targetPortMapping": z.array(PortMappingInput).describe(
          "The source-to-target port mappings for circuit migration.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["validateCircuitMigration"],
          "validateCircuitMigration",
          args,
          true,
        ),
    },
    "getCircuitMigrationInfo": {
      description:
        "Gets migration health information for an express route circuit cross connection.",
      arguments: z.object({
        "targetPeeringLocation": z.string().describe(
          "The target peering location for circuit migration.",
        ).nullish(),
        "targetPortMapping": z.array(PortMappingInput).describe(
          "The source-to-target port mappings for circuit migration.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getCircuitMigrationInfo"],
          "getCircuitMigrationInfo",
          args,
          false,
        ),
    },
    "prepareCircuitMigration": {
      description:
        "Prepares an express route circuit migration for a cross connection.",
      arguments: z.object({
        "targetPeeringLocation": z.string().describe(
          "The target peering location for circuit migration.",
        ).nullish(),
        "targetPortMapping": z.array(PortMappingInput).describe(
          "The source-to-target port mappings for circuit migration.",
        ).nullish(),
        "portId": z.string().describe(
          "The port identifier used for shutDownBgp, migrate, restoreBgp, and rollback operations.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["prepareCircuitMigration"],
          "prepareCircuitMigration",
          args,
          true,
        ),
    },
    "shutDownBgpForCircuitMigration": {
      description:
        "Shuts down BGP sessions as part of an express route circuit migration for a cross connection.",
      arguments: z.object({
        "targetPeeringLocation": z.string().describe(
          "The target peering location for circuit migration.",
        ).nullish(),
        "targetPortMapping": z.array(PortMappingInput).describe(
          "The source-to-target port mappings for circuit migration.",
        ).nullish(),
        "portId": z.string().describe(
          "The port identifier used for shutDownBgp, migrate, restoreBgp, and rollback operations.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["shutDownBgpForCircuitMigration"],
          "shutDownBgpForCircuitMigration",
          args,
          true,
        ),
    },
    "restoreBgpForCircuitMigration": {
      description:
        "Restores BGP sessions as part of an express route circuit migration for a cross connection.",
      arguments: z.object({
        "targetPeeringLocation": z.string().describe(
          "The target peering location for circuit migration.",
        ).nullish(),
        "targetPortMapping": z.array(PortMappingInput).describe(
          "The source-to-target port mappings for circuit migration.",
        ).nullish(),
        "portId": z.string().describe(
          "The port identifier used for shutDownBgp, migrate, restoreBgp, and rollback operations.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["restoreBgpForCircuitMigration"],
          "restoreBgpForCircuitMigration",
          args,
          true,
        ),
    },
    "migrateCircuit": {
      description:
        "Executes the express route circuit migration for a cross connection.",
      arguments: z.object({
        "targetPeeringLocation": z.string().describe(
          "The target peering location for circuit migration.",
        ).nullish(),
        "targetPortMapping": z.array(PortMappingInput).describe(
          "The source-to-target port mappings for circuit migration.",
        ).nullish(),
        "portId": z.string().describe(
          "The port identifier used for shutDownBgp, migrate, restoreBgp, and rollback operations.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["migrateCircuit"],
          "migrateCircuit",
          args,
          true,
        ),
    },
    "commitCircuitMigration": {
      description:
        "Commits the express route circuit migration for a cross connection.",
      arguments: z.object({
        "targetPeeringLocation": z.string().describe(
          "The target peering location for circuit migration.",
        ).nullish(),
        "targetPortMapping": z.array(PortMappingInput).describe(
          "The source-to-target port mappings for circuit migration.",
        ).nullish(),
        "portId": z.string().describe(
          "The port identifier used for shutDownBgp, migrate, restoreBgp, and rollback operations.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["commitCircuitMigration"],
          "commitCircuitMigration",
          args,
          true,
        ),
    },
    "rollbackCircuitMigration": {
      description:
        "Rolls back the express route circuit migration for a cross connection.",
      arguments: z.object({
        "targetPeeringLocation": z.string().describe(
          "The target peering location for circuit migration.",
        ).nullish(),
        "targetPortMapping": z.array(PortMappingInput).describe(
          "The source-to-target port mappings for circuit migration.",
        ).nullish(),
        "portId": z.string().describe(
          "The port identifier used for shutDownBgp, migrate, restoreBgp, and rollback operations.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["rollbackCircuitMigration"],
          "rollbackCircuitMigration",
          args,
          true,
        ),
    },
  },
};
