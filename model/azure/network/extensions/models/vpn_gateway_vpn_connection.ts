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

// Auto-generated extension model for @swamp/azure/network/vpn-gateway-vpn-connection
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Network/vpnGateways/vpnConnections.
 *
 * Retrieves the details of a vpn connection.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/vpnGateways/{gatewayName}/vpnConnections/{connectionName}",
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
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/vpnGateways/{gatewayName}/vpnConnections/{connectionName}",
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
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/vpnGateways/{gatewayName}/vpnConnections/{connectionName}",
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
    ],
  },
  "list:listByVpnGateway": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/vpnGateways/{gatewayName}/vpnConnections",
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
    ],
  },
  "startPacketCapture": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/vpnGateways/{gatewayName}/vpnConnections/{vpnConnectionName}/startpacketcapture",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "filterData",
        "wire": "filterData",
      },
      {
        "arg": "linkConnectionNames",
        "wire": "linkConnectionNames",
      },
    ],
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
    ],
    "pathArgs": {
      "vpnConnectionName": "name",
    },
  },
  "stopPacketCapture": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/vpnGateways/{gatewayName}/vpnConnections/{vpnConnectionName}/stoppacketcapture",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "sasUrl",
        "wire": "sasUrl",
      },
      {
        "arg": "linkConnectionNames",
        "wire": "linkConnectionNames",
      },
    ],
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
    ],
    "pathArgs": {
      "vpnConnectionName": "name",
    },
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Network",
    "resourceType": "vpnGateways/vpnConnections",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/vpnGateways/{gatewayName}/vpnConnections/{connectionName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "gatewayName": "gatewayName",
      "connectionName": "name",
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
    ],
    "fieldVersions": [
      [
        "properties.dpdTimeoutSeconds",
        "2020-03-01",
        null,
      ],
      [
        "properties.vpnConnectionProtocolType",
        "2018-08-01",
        null,
      ],
      [
        "properties.connectionBandwidth",
        "2018-08-01",
        null,
      ],
      [
        "properties.usePolicyBasedTrafficSelectors",
        "2019-04-01",
        null,
      ],
      [
        "properties.trafficSelectorPolicies",
        "2020-11-01",
        null,
      ],
      [
        "properties.trafficSelectorPolicies[].localAddressRanges",
        "2020-11-01",
        null,
      ],
      [
        "properties.trafficSelectorPolicies[].remoteAddressRanges",
        "2020-11-01",
        null,
      ],
      [
        "properties.enableRateLimiting",
        "2018-08-01",
        null,
      ],
      [
        "properties.enableInternetSecurity",
        "2018-08-01",
        null,
      ],
      [
        "properties.useLocalAzureIpAddress",
        "2019-02-01",
        null,
      ],
      [
        "properties.vpnLinkConnections",
        "2019-06-01",
        null,
      ],
      [
        "properties.vpnLinkConnections[].id",
        "2019-06-01",
        null,
      ],
      [
        "properties.vpnLinkConnections[].name",
        "2019-06-01",
        null,
      ],
      [
        "properties.vpnLinkConnections[].properties",
        "2019-06-01",
        null,
      ],
      [
        "properties.vpnLinkConnections[].properties.vpnSiteLink",
        "2019-06-01",
        null,
      ],
      [
        "properties.vpnLinkConnections[].properties.vpnSiteLink.id",
        "2019-06-01",
        null,
      ],
      [
        "properties.vpnLinkConnections[].properties.routingWeight",
        "2019-06-01",
        null,
      ],
      [
        "properties.vpnLinkConnections[].properties.vpnLinkConnectionMode",
        "2020-08-01",
        null,
      ],
      [
        "properties.vpnLinkConnections[].properties.vpnConnectionProtocolType",
        "2019-06-01",
        null,
      ],
      [
        "properties.vpnLinkConnections[].properties.connectionBandwidth",
        "2019-06-01",
        null,
      ],
      [
        "properties.vpnLinkConnections[].properties.sharedKey",
        "2019-06-01",
        null,
      ],
      [
        "properties.vpnLinkConnections[].properties.enableBgp",
        "2019-06-01",
        null,
      ],
      [
        "properties.vpnLinkConnections[].properties.vpnGatewayCustomBgpAddresses",
        "2021-08-01",
        null,
      ],
      [
        "properties.vpnLinkConnections[].properties.vpnGatewayCustomBgpAddresses[].ipConfigurationId",
        "2021-08-01",
        null,
      ],
      [
        "properties.vpnLinkConnections[].properties.vpnGatewayCustomBgpAddresses[].customBgpIpAddress",
        "2021-08-01",
        null,
      ],
      [
        "properties.vpnLinkConnections[].properties.usePolicyBasedTrafficSelectors",
        "2019-06-01",
        null,
      ],
      [
        "properties.vpnLinkConnections[].properties.ipsecPolicies",
        "2019-06-01",
        null,
      ],
      [
        "properties.vpnLinkConnections[].properties.ipsecPolicies[].saLifeTimeSeconds",
        "2019-06-01",
        null,
      ],
      [
        "properties.vpnLinkConnections[].properties.ipsecPolicies[].saDataSizeKilobytes",
        "2019-06-01",
        null,
      ],
      [
        "properties.vpnLinkConnections[].properties.ipsecPolicies[].ipsecEncryption",
        "2019-06-01",
        null,
      ],
      [
        "properties.vpnLinkConnections[].properties.ipsecPolicies[].ipsecIntegrity",
        "2019-06-01",
        null,
      ],
      [
        "properties.vpnLinkConnections[].properties.ipsecPolicies[].ikeEncryption",
        "2019-06-01",
        null,
      ],
      [
        "properties.vpnLinkConnections[].properties.ipsecPolicies[].ikeIntegrity",
        "2019-06-01",
        null,
      ],
      [
        "properties.vpnLinkConnections[].properties.ipsecPolicies[].dhGroup",
        "2019-06-01",
        null,
      ],
      [
        "properties.vpnLinkConnections[].properties.ipsecPolicies[].pfsGroup",
        "2019-06-01",
        null,
      ],
      [
        "properties.vpnLinkConnections[].properties.enableRateLimiting",
        "2019-06-01",
        null,
      ],
      [
        "properties.vpnLinkConnections[].properties.useLocalAzureIpAddress",
        "2019-06-01",
        null,
      ],
      [
        "properties.vpnLinkConnections[].properties.ingressNatRules",
        "2020-08-01",
        null,
      ],
      [
        "properties.vpnLinkConnections[].properties.ingressNatRules[].id",
        "2020-08-01",
        null,
      ],
      [
        "properties.vpnLinkConnections[].properties.egressNatRules",
        "2020-08-01",
        null,
      ],
      [
        "properties.vpnLinkConnections[].properties.egressNatRules[].id",
        "2020-08-01",
        null,
      ],
      [
        "properties.vpnLinkConnections[].properties.dpdTimeoutSeconds",
        "2023-11-01",
        null,
      ],
      [
        "properties.routingConfiguration",
        "2020-04-01",
        null,
      ],
      [
        "properties.routingConfiguration.associatedRouteTable",
        "2020-04-01",
        null,
      ],
      [
        "properties.routingConfiguration.associatedRouteTable.id",
        "2020-04-01",
        null,
      ],
      [
        "properties.routingConfiguration.propagatedRouteTables",
        "2020-04-01",
        null,
      ],
      [
        "properties.routingConfiguration.propagatedRouteTables.labels",
        "2020-04-01",
        null,
      ],
      [
        "properties.routingConfiguration.propagatedRouteTables.ids",
        "2020-04-01",
        null,
      ],
      [
        "properties.routingConfiguration.propagatedRouteTables.ids[].id",
        "2020-04-01",
        null,
      ],
      [
        "properties.routingConfiguration.vnetRoutes",
        "2020-04-01",
        null,
      ],
      [
        "properties.routingConfiguration.vnetRoutes.staticRoutesConfig",
        "2022-05-01",
        null,
      ],
      [
        "properties.routingConfiguration.vnetRoutes.staticRoutesConfig.propagateStaticRoutes",
        "2025-05-01",
        null,
      ],
      [
        "properties.routingConfiguration.vnetRoutes.staticRoutesConfig.vnetLocalRouteOverrideCriteria",
        "2022-05-01",
        null,
      ],
      [
        "properties.routingConfiguration.vnetRoutes.staticRoutes",
        "2020-04-01",
        null,
      ],
      [
        "properties.routingConfiguration.vnetRoutes.staticRoutes[].name",
        "2020-04-01",
        null,
      ],
      [
        "properties.routingConfiguration.vnetRoutes.staticRoutes[].addressPrefixes",
        "2020-04-01",
        null,
      ],
      [
        "properties.routingConfiguration.vnetRoutes.staticRoutes[].nextHopIpAddress",
        "2020-04-01",
        null,
      ],
      [
        "properties.routingConfiguration.inboundRouteMap",
        "2022-05-01",
        null,
      ],
      [
        "properties.routingConfiguration.inboundRouteMap.id",
        "2022-05-01",
        null,
      ],
      [
        "properties.routingConfiguration.outboundRouteMap",
        "2022-05-01",
        null,
      ],
      [
        "properties.routingConfiguration.outboundRouteMap.id",
        "2022-05-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const SubResourceInput = z.object({
  "id": z.string().describe("Resource ID.").nullish(),
});

const IpsecPolicyInput = z.object({
  "saLifeTimeSeconds": z.number().int().describe(
    "The IPSec Security Association (also called Quick Mode or Phase 2 SA) lifetime in seconds for a site to site VPN tunnel.",
  ),
  "saDataSizeKilobytes": z.number().int().describe(
    "The IPSec Security Association (also called Quick Mode or Phase 2 SA) payload size in KB for a site to site VPN tunnel.",
  ),
  "ipsecEncryption": z.string().describe(
    "The IPSec encryption algorithm (IKE phase 1). Known values: None, DES, DES3, AES128, AES192, AES256, GCMAES128, GCMAES192, GCMAES256.",
  ),
  "ipsecIntegrity": z.string().describe(
    "The IPSec integrity algorithm (IKE phase 1). Known values: MD5, SHA1, SHA256, GCMAES128, GCMAES192, GCMAES256.",
  ),
  "ikeEncryption": z.string().describe(
    "The IKE encryption algorithm (IKE phase 2). Known values: DES, DES3, AES128, AES192, AES256, GCMAES256, GCMAES128.",
  ),
  "ikeIntegrity": z.string().describe(
    "The IKE integrity algorithm (IKE phase 2). Known values: MD5, SHA1, SHA256, SHA384, GCMAES256, GCMAES128.",
  ),
  "dhGroup": z.string().describe(
    "The DH Group used in IKE Phase 1 for initial SA. Known values: None, DHGroup1, DHGroup2, DHGroup14, DHGroup2048, ECP256, ECP384, DHGroup24.",
  ),
  "pfsGroup": z.string().describe(
    "The Pfs Group used in IKE Phase 2 for new child SA. Known values: None, PFS1, PFS2, PFS2048, ECP256, ECP384, PFS24, PFS14, PFSMM.",
  ),
});

const TrafficSelectorPolicyInput = z.object({
  "localAddressRanges": z.array(z.string()).describe(
    "A collection of local address spaces in CIDR format.",
  ),
  "remoteAddressRanges": z.array(z.string()).describe(
    "A collection of remote address spaces in CIDR format.",
  ),
});

const GatewayCustomBgpIpAddressIpConfigurationInput = z.object({
  "ipConfigurationId": z.string().describe(
    "The IpconfigurationId of ipconfiguration which belongs to gateway.",
  ),
  "customBgpIpAddress": z.string().describe(
    "The custom BgpPeeringAddress which belongs to IpconfigurationId.",
  ),
});

const VpnSiteLinkConnectionPropertiesInput = z.object({
  "vpnSiteLink": SubResourceInput.describe("Id of the connected vpn site link.")
    .nullish(),
  "routingWeight": z.number().int().describe(
    "Routing weight for vpn connection.",
  ).nullish(),
  "vpnLinkConnectionMode": z.string().describe(
    "Vpn link connection mode. Known values: Default, ResponderOnly, InitiatorOnly.",
  ).nullish(),
  "vpnConnectionProtocolType": z.string().describe(
    "Connection protocol used for this connection. Known values: IKEv2, IKEv1.",
  ).nullish(),
  "connectionBandwidth": z.number().int().describe(
    "Expected bandwidth in MBPS.",
  ).nullish(),
  "sharedKey": z.string().meta({ sensitive: true }).describe(
    "SharedKey for the vpn link connection. We will no longer return sharedKey in any Create/Update/Get/List/UpdateTags VpnGateway/VpnConnection/VpnLinkConnection APIs response. Please use 'Vpn Link Connections - List Default Shared Key' API to fetch Vpn link connection sharedKey.",
  ).nullish(),
  "enableBgp": z.boolean().describe("EnableBgp flag.").nullish(),
  "vpnGatewayCustomBgpAddresses": z.array(
    GatewayCustomBgpIpAddressIpConfigurationInput,
  ).describe("vpnGatewayCustomBgpAddresses used by this connection.").nullish(),
  "usePolicyBasedTrafficSelectors": z.boolean().describe(
    "Enable policy-based traffic selectors.",
  ).nullish(),
  "ipsecPolicies": z.array(IpsecPolicyInput).describe(
    "The IPSec Policies to be considered by this connection.",
  ).nullish(),
  "enableRateLimiting": z.boolean().describe("EnableBgp flag.").nullish(),
  "useLocalAzureIpAddress": z.boolean().describe(
    "Use local azure ip to initiate connection.",
  ).nullish(),
  "ingressNatRules": z.array(SubResourceInput).describe(
    "List of ingress NatRules.",
  ).nullish(),
  "egressNatRules": z.array(SubResourceInput).describe(
    "List of egress NatRules.",
  ).nullish(),
  "dpdTimeoutSeconds": z.number().int().describe(
    "Dead Peer Detection timeout in seconds for VpnLink connection.",
  ).nullish(),
});

const VpnSiteLinkConnectionInput = z.object({
  "id": z.string().describe("Resource ID.").nullish(),
  "name": z.string().describe("Name of the resource.").nullish(),
  "properties": VpnSiteLinkConnectionPropertiesInput.describe(
    "Properties of the VPN site link connection.",
  ).nullish(),
});

const PropagatedRouteTableInput = z.object({
  "labels": z.array(z.string()).describe("The list of labels.").nullish(),
  "ids": z.array(SubResourceInput).describe(
    "The list of resource ids of all the RouteTables.",
  ).nullish(),
});

const StaticRoutesConfigInput = z.object({
  "propagateStaticRoutes": z.boolean().describe(
    "Boolean indicating whether static routes on this connection are automatically propagate to route tables which this connection propagates to.",
  ).nullish(),
  "vnetLocalRouteOverrideCriteria": z.string().describe(
    "Parameter determining whether NVA in spoke vnet is bypassed for traffic with destination in spoke. Known values: Contains, Equal.",
  ).nullish(),
});

const StaticRouteInput = z.object({
  "name": z.string().describe(
    "The name of the StaticRoute that is unique within a VnetRoute.",
  ).nullish(),
  "addressPrefixes": z.array(z.string()).describe(
    "List of all address prefixes.",
  ).nullish(),
  "nextHopIpAddress": z.string().describe("The ip address of the next hop.")
    .nullish(),
});

const VnetRouteInput = z.object({
  "staticRoutesConfig": StaticRoutesConfigInput.describe(
    "Configuration for static routes on this HubVnetConnection.",
  ).nullish(),
  "staticRoutes": z.array(StaticRouteInput).describe(
    "List of all Static Routes.",
  ).nullish(),
});

const RoutingConfigurationInput = z.object({
  "associatedRouteTable": SubResourceInput.describe(
    "The resource id RouteTable associated with this RoutingConfiguration.",
  ).nullish(),
  "propagatedRouteTables": PropagatedRouteTableInput.describe(
    "The list of RouteTables to advertise the routes to.",
  ).nullish(),
  "vnetRoutes": VnetRouteInput.describe(
    "List of routes that control routing from VirtualHub into a virtual network connection.",
  ).nullish(),
  "inboundRouteMap": SubResourceInput.describe(
    "The resource id of the RouteMap associated with this RoutingConfiguration for inbound learned routes.",
  ).nullish(),
  "outboundRouteMap": SubResourceInput.describe(
    "The resource id of theRouteMap associated with this RoutingConfiguration for outbound advertised routes.",
  ).nullish(),
});

const VpnConnectionPropertiesInput = z.object({
  "remoteVpnSite": SubResourceInput.describe("Id of the connected vpn site.")
    .nullish(),
  "routingWeight": z.number().int().describe(
    "Routing weight for vpn connection.",
  ).nullish(),
  "dpdTimeoutSeconds": z.number().int().describe(
    "DPD timeout in seconds for vpn connection.",
  ).nullish(),
  "vpnConnectionProtocolType": z.string().describe(
    "Connection protocol used for this connection. Known values: IKEv2, IKEv1.",
  ).nullish(),
  "connectionBandwidth": z.number().int().describe(
    "Expected bandwidth in MBPS.",
  ).nullish(),
  "sharedKey": z.string().meta({ sensitive: true }).describe(
    "Deprecated: SharedKey for the vpn connection. This is no more used.",
  ).nullish(),
  "enableBgp": z.boolean().describe("EnableBgp flag.").nullish(),
  "usePolicyBasedTrafficSelectors": z.boolean().describe(
    "Enable policy-based traffic selectors.",
  ).nullish(),
  "ipsecPolicies": z.array(IpsecPolicyInput).describe(
    "The IPSec Policies to be considered by this connection.",
  ).nullish(),
  "trafficSelectorPolicies": z.array(TrafficSelectorPolicyInput).describe(
    "The Traffic Selector Policies to be considered by this connection.",
  ).nullish(),
  "enableRateLimiting": z.boolean().describe("EnableBgp flag.").nullish(),
  "enableInternetSecurity": z.boolean().describe("Enable internet security.")
    .nullish(),
  "useLocalAzureIpAddress": z.boolean().describe(
    "Use local azure ip to initiate connection.",
  ).nullish(),
  "vpnLinkConnections": z.array(VpnSiteLinkConnectionInput).describe(
    "List of all vpn site link connections to the gateway.",
  ).nullish(),
  "routingConfiguration": RoutingConfigurationInput.describe(
    "The Routing Configuration indicating the associated and propagated route tables on this connection.",
  ).nullish(),
});

const SubResourceCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const IpsecPolicyCreate: z.ZodType = z.object({
  "saLifeTimeSeconds": z.number().int().nullish(),
  "saDataSizeKilobytes": z.number().int().nullish(),
  "ipsecEncryption": z.string().nullish(),
  "ipsecIntegrity": z.string().nullish(),
  "ikeEncryption": z.string().nullish(),
  "ikeIntegrity": z.string().nullish(),
  "dhGroup": z.string().nullish(),
  "pfsGroup": z.string().nullish(),
});

const TrafficSelectorPolicyCreate: z.ZodType = z.object({
  "localAddressRanges": z.array(z.string()).nullish(),
  "remoteAddressRanges": z.array(z.string()).nullish(),
});

const GatewayCustomBgpIpAddressIpConfigurationCreate: z.ZodType = z.object({
  "ipConfigurationId": z.string().nullish(),
  "customBgpIpAddress": z.string().nullish(),
});

const VpnSiteLinkConnectionPropertiesCreate: z.ZodType = z.object({
  "vpnSiteLink": SubResourceCreate.nullish(),
  "routingWeight": z.number().int().nullish(),
  "vpnLinkConnectionMode": z.string().nullish(),
  "vpnConnectionProtocolType": z.string().nullish(),
  "connectionBandwidth": z.number().int().nullish(),
  "sharedKey": z.string().nullish(),
  "enableBgp": z.boolean().nullish(),
  "vpnGatewayCustomBgpAddresses": z.array(
    GatewayCustomBgpIpAddressIpConfigurationCreate,
  ).nullish(),
  "usePolicyBasedTrafficSelectors": z.boolean().nullish(),
  "ipsecPolicies": z.array(IpsecPolicyCreate).nullish(),
  "enableRateLimiting": z.boolean().nullish(),
  "useLocalAzureIpAddress": z.boolean().nullish(),
  "ingressNatRules": z.array(SubResourceCreate).nullish(),
  "egressNatRules": z.array(SubResourceCreate).nullish(),
  "dpdTimeoutSeconds": z.number().int().nullish(),
});

const VpnSiteLinkConnectionCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "name": z.string().nullish(),
  "properties": VpnSiteLinkConnectionPropertiesCreate.nullish(),
});

const PropagatedRouteTableCreate: z.ZodType = z.object({
  "labels": z.array(z.string()).nullish(),
  "ids": z.array(SubResourceCreate).nullish(),
});

const StaticRoutesConfigCreate: z.ZodType = z.object({
  "propagateStaticRoutes": z.boolean().nullish(),
  "vnetLocalRouteOverrideCriteria": z.string().nullish(),
});

const StaticRouteCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "addressPrefixes": z.array(z.string()).nullish(),
  "nextHopIpAddress": z.string().nullish(),
});

const VnetRouteCreate: z.ZodType = z.object({
  "staticRoutesConfig": StaticRoutesConfigCreate.nullish(),
  "staticRoutes": z.array(StaticRouteCreate).nullish(),
});

const RoutingConfigurationCreate: z.ZodType = z.object({
  "associatedRouteTable": SubResourceCreate.nullish(),
  "propagatedRouteTables": PropagatedRouteTableCreate.nullish(),
  "vnetRoutes": VnetRouteCreate.nullish(),
  "inboundRouteMap": SubResourceCreate.nullish(),
  "outboundRouteMap": SubResourceCreate.nullish(),
});

const VpnConnectionPropertiesCreate: z.ZodType = z.object({
  "remoteVpnSite": SubResourceCreate.nullish(),
  "routingWeight": z.number().int().nullish(),
  "dpdTimeoutSeconds": z.number().int().nullish(),
  "vpnConnectionProtocolType": z.string().nullish(),
  "connectionBandwidth": z.number().int().nullish(),
  "sharedKey": z.string().nullish(),
  "enableBgp": z.boolean().nullish(),
  "usePolicyBasedTrafficSelectors": z.boolean().nullish(),
  "ipsecPolicies": z.array(IpsecPolicyCreate).nullish(),
  "trafficSelectorPolicies": z.array(TrafficSelectorPolicyCreate).nullish(),
  "enableRateLimiting": z.boolean().nullish(),
  "enableInternetSecurity": z.boolean().nullish(),
  "useLocalAzureIpAddress": z.boolean().nullish(),
  "vpnLinkConnections": z.array(VpnSiteLinkConnectionCreate).nullish(),
  "routingConfiguration": RoutingConfigurationCreate.nullish(),
});

const SubResource = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
});

const IpsecPolicy = z.looseObject({
  "saLifeTimeSeconds": z.number().int().describe(
    "The IPSec Security Association (also called Quick Mode or Phase 2 SA) lifetime in seconds for a site to site VPN tunnel.",
  ).nullish(),
  "saDataSizeKilobytes": z.number().int().describe(
    "The IPSec Security Association (also called Quick Mode or Phase 2 SA) payload size in KB for a site to site VPN tunnel.",
  ).nullish(),
  "ipsecEncryption": z.string().describe(
    "The IPSec encryption algorithm (IKE phase 1).",
  ).nullish(),
  "ipsecIntegrity": z.string().describe(
    "The IPSec integrity algorithm (IKE phase 1).",
  ).nullish(),
  "ikeEncryption": z.string().describe(
    "The IKE encryption algorithm (IKE phase 2).",
  ).nullish(),
  "ikeIntegrity": z.string().describe(
    "The IKE integrity algorithm (IKE phase 2).",
  ).nullish(),
  "dhGroup": z.string().describe(
    "The DH Group used in IKE Phase 1 for initial SA.",
  ).nullish(),
  "pfsGroup": z.string().describe(
    "The Pfs Group used in IKE Phase 2 for new child SA.",
  ).nullish(),
});

const TrafficSelectorPolicy = z.looseObject({
  "localAddressRanges": z.array(z.string()).describe(
    "A collection of local address spaces in CIDR format.",
  ).nullish(),
  "remoteAddressRanges": z.array(z.string()).describe(
    "A collection of remote address spaces in CIDR format.",
  ).nullish(),
});

const GatewayCustomBgpIpAddressIpConfiguration = z.looseObject({
  "ipConfigurationId": z.string().describe(
    "The IpconfigurationId of ipconfiguration which belongs to gateway.",
  ).nullish(),
  "customBgpIpAddress": z.string().describe(
    "The custom BgpPeeringAddress which belongs to IpconfigurationId.",
  ).nullish(),
});

const VpnSiteLinkConnectionProperties = z.looseObject({
  "vpnSiteLink": SubResource.describe("Id of the connected vpn site link.")
    .nullish(),
  "routingWeight": z.number().int().describe(
    "Routing weight for vpn connection.",
  ).nullish(),
  "vpnLinkConnectionMode": z.string().describe("Vpn link connection mode.")
    .nullish(),
  "connectionStatus": z.string().describe("The connection status.").nullish(),
  "vpnConnectionProtocolType": z.string().describe(
    "Connection protocol used for this connection.",
  ).nullish(),
  "ingressBytesTransferred": z.number().int().describe(
    "Ingress bytes transferred.",
  ).nullish(),
  "egressBytesTransferred": z.number().int().describe(
    "Egress bytes transferred.",
  ).nullish(),
  "connectionBandwidth": z.number().int().describe(
    "Expected bandwidth in MBPS.",
  ).nullish(),
  "sharedKey": z.string().meta({ sensitive: true }).describe(
    "SharedKey for the vpn link connection. We will no longer return sharedKey in any Create/Update/Get/List/UpdateTags VpnGateway/VpnConnection/VpnLinkConnection APIs response. Please use 'Vpn Link Connections - List Default Shared Key' API to fetch Vpn link connection sharedKey.",
  ).nullish(),
  "enableBgp": z.boolean().describe("EnableBgp flag.").nullish(),
  "vpnGatewayCustomBgpAddresses": z.array(
    GatewayCustomBgpIpAddressIpConfiguration,
  ).describe("vpnGatewayCustomBgpAddresses used by this connection.").nullish(),
  "usePolicyBasedTrafficSelectors": z.boolean().describe(
    "Enable policy-based traffic selectors.",
  ).nullish(),
  "ipsecPolicies": z.array(IpsecPolicy).describe(
    "The IPSec Policies to be considered by this connection.",
  ).nullish(),
  "enableRateLimiting": z.boolean().describe("EnableBgp flag.").nullish(),
  "useLocalAzureIpAddress": z.boolean().describe(
    "Use local azure ip to initiate connection.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the VPN site link connection resource.",
  ).nullish(),
  "ingressNatRules": z.array(SubResource).describe("List of ingress NatRules.")
    .nullish(),
  "egressNatRules": z.array(SubResource).describe("List of egress NatRules.")
    .nullish(),
  "dpdTimeoutSeconds": z.number().int().describe(
    "Dead Peer Detection timeout in seconds for VpnLink connection.",
  ).nullish(),
});

const VpnSiteLinkConnection = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "name": z.string().describe("Name of the resource.").nullish(),
  "type": z.string().describe("Resource type.").nullish(),
  "properties": VpnSiteLinkConnectionProperties.describe(
    "Properties of the VPN site link connection.",
  ).nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
});

const PropagatedRouteTable = z.looseObject({
  "labels": z.array(z.string()).describe("The list of labels.").nullish(),
  "ids": z.array(SubResource).describe(
    "The list of resource ids of all the RouteTables.",
  ).nullish(),
});

const StaticRoutesConfig = z.looseObject({
  "propagateStaticRoutes": z.boolean().describe(
    "Boolean indicating whether static routes on this connection are automatically propagate to route tables which this connection propagates to.",
  ).nullish(),
  "vnetLocalRouteOverrideCriteria": z.string().describe(
    "Parameter determining whether NVA in spoke vnet is bypassed for traffic with destination in spoke.",
  ).nullish(),
});

const StaticRoute = z.looseObject({
  "name": z.string().describe(
    "The name of the StaticRoute that is unique within a VnetRoute.",
  ).nullish(),
  "addressPrefixes": z.array(z.string()).describe(
    "List of all address prefixes.",
  ).nullish(),
  "nextHopIpAddress": z.string().describe("The ip address of the next hop.")
    .nullish(),
});

const VnetRoute = z.looseObject({
  "staticRoutesConfig": StaticRoutesConfig.describe(
    "Configuration for static routes on this HubVnetConnection.",
  ).nullish(),
  "staticRoutes": z.array(StaticRoute).describe("List of all Static Routes.")
    .nullish(),
  "bgpConnections": z.array(SubResource).describe(
    "The list of references to HubBgpConnection objects.",
  ).nullish(),
});

const RoutingConfiguration = z.looseObject({
  "associatedRouteTable": SubResource.describe(
    "The resource id RouteTable associated with this RoutingConfiguration.",
  ).nullish(),
  "propagatedRouteTables": PropagatedRouteTable.describe(
    "The list of RouteTables to advertise the routes to.",
  ).nullish(),
  "vnetRoutes": VnetRoute.describe(
    "List of routes that control routing from VirtualHub into a virtual network connection.",
  ).nullish(),
  "inboundRouteMap": SubResource.describe(
    "The resource id of the RouteMap associated with this RoutingConfiguration for inbound learned routes.",
  ).nullish(),
  "outboundRouteMap": SubResource.describe(
    "The resource id of theRouteMap associated with this RoutingConfiguration for outbound advertised routes.",
  ).nullish(),
});

const VpnConnectionProperties = z.looseObject({
  "remoteVpnSite": SubResource.describe("Id of the connected vpn site.")
    .nullish(),
  "routingWeight": z.number().int().describe(
    "Routing weight for vpn connection.",
  ).nullish(),
  "dpdTimeoutSeconds": z.number().int().describe(
    "DPD timeout in seconds for vpn connection.",
  ).nullish(),
  "connectionStatus": z.string().describe("The connection status.").nullish(),
  "vpnConnectionProtocolType": z.string().describe(
    "Connection protocol used for this connection.",
  ).nullish(),
  "ingressBytesTransferred": z.number().int().describe(
    "Ingress bytes transferred.",
  ).nullish(),
  "egressBytesTransferred": z.number().int().describe(
    "Egress bytes transferred.",
  ).nullish(),
  "connectionBandwidth": z.number().int().describe(
    "Expected bandwidth in MBPS.",
  ).nullish(),
  "sharedKey": z.string().meta({ sensitive: true }).describe(
    "Deprecated: SharedKey for the vpn connection. This is no more used.",
  ).nullish(),
  "enableBgp": z.boolean().describe("EnableBgp flag.").nullish(),
  "usePolicyBasedTrafficSelectors": z.boolean().describe(
    "Enable policy-based traffic selectors.",
  ).nullish(),
  "ipsecPolicies": z.array(IpsecPolicy).describe(
    "The IPSec Policies to be considered by this connection.",
  ).nullish(),
  "trafficSelectorPolicies": z.array(TrafficSelectorPolicy).describe(
    "The Traffic Selector Policies to be considered by this connection.",
  ).nullish(),
  "enableRateLimiting": z.boolean().describe("EnableBgp flag.").nullish(),
  "enableInternetSecurity": z.boolean().describe("Enable internet security.")
    .nullish(),
  "useLocalAzureIpAddress": z.boolean().describe(
    "Use local azure ip to initiate connection.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the VPN connection resource.",
  ).nullish(),
  "vpnLinkConnections": z.array(VpnSiteLinkConnection).describe(
    "List of all vpn site link connections to the gateway.",
  ).nullish(),
  "routingConfiguration": RoutingConfiguration.describe(
    "The Routing Configuration indicating the associated and propagated route tables on this connection.",
  ).nullish(),
});

const VpnConnection = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "properties": VpnConnectionProperties.describe(
    "Properties of the VPN connection.",
  ).nullish(),
  "name": z.string().describe(
    "The name of the resource that is unique within a resource group. This name can be used to access the resource.",
  ).nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "id": z.string().nullish(),
  "properties": VpnConnectionPropertiesCreate.nullish(),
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
  "gatewayName": z.string().describe("Path parameter gatewayName.").optional(),
  "name": z.string().describe(
    "Name of the vpn-gateway-vpn-connection (path parameter connectionName).",
  ).optional(),
  "id": z.string().describe("Resource ID.").nullish(),
  "properties": VpnConnectionPropertiesInput.describe(
    "Properties of the VPN connection.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Network/vpnGateways/vpnConnections. Registered at `@swamp/azure/network/vpn-gateway-vpn-connection`. */
export const model = {
  type: "@swamp/azure/network/vpn-gateway-vpn-connection",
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
        "Microsoft.Network/vpnGateways/vpnConnections as last read from Azure",
      schema: VpnConnection,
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
        "A vpn-gateway-vpn-connection found by list, named from its ARM ID",
      schema: VpnConnection,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the vpn-gateway-vpn-connection, or converge it to the definition (PUT is idempotent).",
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
      description: "Retrieves the details of a vpn connection.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the vpn-gateway-vpn-connection is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Deletes a vpn connection.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List vpn-gateway-vpn-connection resources; each is stored as an item named from its ARM ID. Operations: listByVpnGateway.",
      arguments: z.object({
        listOperation: z.enum(["listByVpnGateway"]).default("listByVpnGateway")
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
    "startPacketCapture": {
      description:
        "Starts packet capture on Vpn connection in the specified resource group.",
      arguments: z.object({
        "filterData": z.string().describe(
          "Start Packet capture parameters on vpn connection.",
        ).nullish(),
        "linkConnectionNames": z.array(z.string()).describe(
          "List of site link connection names.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["startPacketCapture"],
          "startPacketCapture",
          args,
          true,
        ),
    },
    "stopPacketCapture": {
      description:
        "Stops packet capture on Vpn connection in the specified resource group.",
      arguments: z.object({
        "sasUrl": z.string().meta({ sensitive: true }).describe(
          "SAS url for packet capture on vpn connection.",
        ).nullish(),
        "linkConnectionNames": z.array(z.string()).describe(
          "List of site link connection names.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["stopPacketCapture"],
          "stopPacketCapture",
          args,
          true,
        ),
    },
  },
};
