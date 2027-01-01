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

// Auto-generated extension model for @swamp/azure/network/vpn-server-configuration
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Network/vpnServerConfigurations.
 *
 * VpnServerConfiguration Resource.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/vpnServerConfigurations/{vpnServerConfigurationName}",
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
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/vpnServerConfigurations/{vpnServerConfigurationName}",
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
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/vpnServerConfigurations/{vpnServerConfigurationName}",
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
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/vpnServerConfigurations/{vpnServerConfigurationName}",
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
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/vpnServerConfigurations",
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
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Network/vpnServerConfigurations",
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
    ],
  },
  "listRadiusSecrets": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/vpnServerConfigurations/{vpnServerConfigurationName}/listRadiusSecrets",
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
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Network",
    "resourceType": "vpnServerConfigurations",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/vpnServerConfigurations/{vpnServerConfigurationName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "vpnServerConfigurationName": "name",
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
    ],
    "fieldVersions": [
      [
        "properties.radiusServers",
        "2020-03-01",
        null,
      ],
      [
        "properties.radiusServers[].radiusServerAddress",
        "2020-03-01",
        null,
      ],
      [
        "properties.radiusServers[].radiusServerScore",
        "2020-03-01",
        null,
      ],
      [
        "properties.radiusServers[].radiusServerSecret",
        "2020-03-01",
        null,
      ],
      [
        "properties.configurationPolicyGroups",
        "2021-08-01",
        null,
      ],
      [
        "properties.configurationPolicyGroups[].id",
        "2021-08-01",
        null,
      ],
      [
        "properties.configurationPolicyGroups[].name",
        "2021-08-01",
        null,
      ],
      [
        "properties.configurationPolicyGroups[].properties",
        "2021-08-01",
        null,
      ],
      [
        "properties.configurationPolicyGroups[].properties.isDefault",
        "2021-08-01",
        null,
      ],
      [
        "properties.configurationPolicyGroups[].properties.priority",
        "2021-08-01",
        null,
      ],
      [
        "properties.configurationPolicyGroups[].properties.policyMembers",
        "2021-08-01",
        null,
      ],
      [
        "properties.configurationPolicyGroups[].properties.policyMembers[].name",
        "2021-08-01",
        null,
      ],
      [
        "properties.configurationPolicyGroups[].properties.policyMembers[].attributeType",
        "2021-08-01",
        null,
      ],
      [
        "properties.configurationPolicyGroups[].properties.policyMembers[].attributeValue",
        "2021-08-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const VpnServerConfigVpnClientRootCertificateInput = z.object({
  "name": z.string().describe("The certificate name.").nullish(),
  "publicCertData": z.string().describe("The certificate public data.")
    .nullish(),
});

const VpnServerConfigVpnClientRevokedCertificateInput = z.object({
  "name": z.string().describe("The certificate name.").nullish(),
  "thumbprint": z.string().describe(
    "The revoked VPN client certificate thumbprint.",
  ).nullish(),
});

const VpnServerConfigRadiusServerRootCertificateInput = z.object({
  "name": z.string().describe("The certificate name.").nullish(),
  "publicCertData": z.string().describe("The certificate public data.")
    .nullish(),
});

const VpnServerConfigRadiusClientRootCertificateInput = z.object({
  "name": z.string().describe("The certificate name.").nullish(),
  "thumbprint": z.string().describe(
    "The Radius client root certificate thumbprint.",
  ).nullish(),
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

const RadiusServerInput = z.object({
  "radiusServerAddress": z.string().describe(
    "The address of this radius server.",
  ),
  "radiusServerScore": z.number().int().describe(
    "The initial score assigned to this radius server.",
  ).nullish(),
  "radiusServerSecret": z.string().meta({ sensitive: true }).describe(
    "The secret used for this radius server. We will no longer return radiusServerSecret in VirtualNetworkGateway Create/Update/Get/List/UpdateTags APIs response. Please use VirtualNetworkGateway ListRadiusSecrets API to fetch radius server secrets.",
  ).nullish(),
});

const AadAuthenticationParametersInput = z.object({
  "aadTenant": z.string().describe(
    "AAD Vpn authentication parameter AAD tenant.",
  ).nullish(),
  "aadAudience": z.string().describe(
    "AAD Vpn authentication parameter AAD audience.",
  ).nullish(),
  "aadIssuer": z.string().describe(
    "AAD Vpn authentication parameter AAD issuer.",
  ).nullish(),
});

const VpnServerConfigurationPolicyGroupMemberInput = z.object({
  "name": z.string().describe(
    "Name of the VpnServerConfigurationPolicyGroupMember.",
  ).nullish(),
  "attributeType": z.string().describe(
    "The Vpn Policy member attribute type. Known values: CertificateGroupId, AADGroupId, RadiusAzureGroupId.",
  ).nullish(),
  "attributeValue": z.string().describe(
    "The value of Attribute used for this VpnServerConfigurationPolicyGroupMember.",
  ).nullish(),
});

const VpnServerConfigurationPolicyGroupPropertiesInput = z.object({
  "isDefault": z.boolean().describe(
    "Shows if this is a Default VpnServerConfigurationPolicyGroup or not.",
  ).nullish(),
  "priority": z.number().int().describe(
    "Priority for VpnServerConfigurationPolicyGroup.",
  ).nullish(),
  "policyMembers": z.array(VpnServerConfigurationPolicyGroupMemberInput)
    .describe("Multiple PolicyMembers for VpnServerConfigurationPolicyGroup.")
    .nullish(),
});

const VpnServerConfigurationPolicyGroupInput = z.object({
  "id": z.string().describe("Resource ID.").nullish(),
  "name": z.string().describe(
    "The name of the resource that is unique within a resource group. This name can be used to access the resource.",
  ).nullish(),
  "properties": VpnServerConfigurationPolicyGroupPropertiesInput.describe(
    "Properties of the VpnServerConfigurationPolicyGroup.",
  ).nullish(),
});

const VpnServerConfigurationPropertiesInput = z.object({
  "name": z.string().describe(
    "The name of the VpnServerConfiguration that is unique within a resource group.",
  ).nullish(),
  "vpnProtocols": z.array(z.string()).describe(
    "VPN protocols for the VpnServerConfiguration.",
  ).nullish(),
  "vpnAuthenticationTypes": z.array(z.string()).describe(
    "VPN authentication types for the VpnServerConfiguration.",
  ).nullish(),
  "vpnClientRootCertificates": z.array(
    VpnServerConfigVpnClientRootCertificateInput,
  ).describe("VPN client root certificate of VpnServerConfiguration.")
    .nullish(),
  "vpnClientRevokedCertificates": z.array(
    VpnServerConfigVpnClientRevokedCertificateInput,
  ).describe("VPN client revoked certificate of VpnServerConfiguration.")
    .nullish(),
  "radiusServerRootCertificates": z.array(
    VpnServerConfigRadiusServerRootCertificateInput,
  ).describe("Radius Server root certificate of VpnServerConfiguration.")
    .nullish(),
  "radiusClientRootCertificates": z.array(
    VpnServerConfigRadiusClientRootCertificateInput,
  ).describe("Radius client root certificate of VpnServerConfiguration.")
    .nullish(),
  "vpnClientIpsecPolicies": z.array(IpsecPolicyInput).describe(
    "VpnClientIpsecPolicies for VpnServerConfiguration.",
  ).nullish(),
  "radiusServerAddress": z.string().describe(
    "The radius server address property of the VpnServerConfiguration resource for point to site client connection.",
  ).nullish(),
  "radiusServerSecret": z.string().meta({ sensitive: true }).describe(
    "The radius secret property of the VpnServerConfiguration resource for point to site client connection. We will no longer return radiusServerSecret in VpnServerConfiguration Create/Update/Get/List/UpdateTags APIs response. Please use VpnServerConfiguration ListRadiusSecrets API to fetch radius server secrets.",
  ).nullish(),
  "radiusServers": z.array(RadiusServerInput).describe(
    "Multiple Radius Server configuration for VpnServerConfiguration.",
  ).nullish(),
  "aadAuthenticationParameters": AadAuthenticationParametersInput.describe(
    "The set of aad vpn authentication parameters.",
  ).nullish(),
  "configurationPolicyGroups": z.array(VpnServerConfigurationPolicyGroupInput)
    .describe("List of all VpnServerConfigurationPolicyGroups.").nullish(),
});

const VpnServerConfigVpnClientRootCertificateCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "publicCertData": z.string().nullish(),
});

const VpnServerConfigVpnClientRevokedCertificateCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "thumbprint": z.string().nullish(),
});

const VpnServerConfigRadiusServerRootCertificateCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "publicCertData": z.string().nullish(),
});

const VpnServerConfigRadiusClientRootCertificateCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "thumbprint": z.string().nullish(),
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

const RadiusServerCreate: z.ZodType = z.object({
  "radiusServerAddress": z.string().nullish(),
  "radiusServerScore": z.number().int().nullish(),
  "radiusServerSecret": z.string().nullish(),
});

const AadAuthenticationParametersCreate: z.ZodType = z.object({
  "aadTenant": z.string().nullish(),
  "aadAudience": z.string().nullish(),
  "aadIssuer": z.string().nullish(),
});

const VpnServerConfigurationPolicyGroupMemberCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "attributeType": z.string().nullish(),
  "attributeValue": z.string().nullish(),
});

const VpnServerConfigurationPolicyGroupPropertiesCreate: z.ZodType = z.object({
  "isDefault": z.boolean().nullish(),
  "priority": z.number().int().nullish(),
  "policyMembers": z.array(VpnServerConfigurationPolicyGroupMemberCreate)
    .nullish(),
});

const VpnServerConfigurationPolicyGroupCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "name": z.string().nullish(),
  "properties": VpnServerConfigurationPolicyGroupPropertiesCreate.nullish(),
});

const VpnServerConfigurationPropertiesCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "vpnProtocols": z.array(z.string()).nullish(),
  "vpnAuthenticationTypes": z.array(z.string()).nullish(),
  "vpnClientRootCertificates": z.array(
    VpnServerConfigVpnClientRootCertificateCreate,
  ).nullish(),
  "vpnClientRevokedCertificates": z.array(
    VpnServerConfigVpnClientRevokedCertificateCreate,
  ).nullish(),
  "radiusServerRootCertificates": z.array(
    VpnServerConfigRadiusServerRootCertificateCreate,
  ).nullish(),
  "radiusClientRootCertificates": z.array(
    VpnServerConfigRadiusClientRootCertificateCreate,
  ).nullish(),
  "vpnClientIpsecPolicies": z.array(IpsecPolicyCreate).nullish(),
  "radiusServerAddress": z.string().nullish(),
  "radiusServerSecret": z.string().nullish(),
  "radiusServers": z.array(RadiusServerCreate).nullish(),
  "aadAuthenticationParameters": AadAuthenticationParametersCreate.nullish(),
  "configurationPolicyGroups": z.array(VpnServerConfigurationPolicyGroupCreate)
    .nullish(),
});

const VpnServerConfigVpnClientRootCertificate = z.looseObject({
  "name": z.string().describe("The certificate name.").nullish(),
  "publicCertData": z.string().describe("The certificate public data.")
    .nullish(),
});

const VpnServerConfigVpnClientRevokedCertificate = z.looseObject({
  "name": z.string().describe("The certificate name.").nullish(),
  "thumbprint": z.string().describe(
    "The revoked VPN client certificate thumbprint.",
  ).nullish(),
});

const VpnServerConfigRadiusServerRootCertificate = z.looseObject({
  "name": z.string().describe("The certificate name.").nullish(),
  "publicCertData": z.string().describe("The certificate public data.")
    .nullish(),
});

const VpnServerConfigRadiusClientRootCertificate = z.looseObject({
  "name": z.string().describe("The certificate name.").nullish(),
  "thumbprint": z.string().describe(
    "The Radius client root certificate thumbprint.",
  ).nullish(),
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

const RadiusServer = z.looseObject({
  "radiusServerAddress": z.string().describe(
    "The address of this radius server.",
  ).nullish(),
  "radiusServerScore": z.number().int().describe(
    "The initial score assigned to this radius server.",
  ).nullish(),
  "radiusServerSecret": z.string().meta({ sensitive: true }).describe(
    "The secret used for this radius server. We will no longer return radiusServerSecret in VirtualNetworkGateway Create/Update/Get/List/UpdateTags APIs response. Please use VirtualNetworkGateway ListRadiusSecrets API to fetch radius server secrets.",
  ).nullish(),
});

const AadAuthenticationParameters = z.looseObject({
  "aadTenant": z.string().describe(
    "AAD Vpn authentication parameter AAD tenant.",
  ).nullish(),
  "aadAudience": z.string().describe(
    "AAD Vpn authentication parameter AAD audience.",
  ).nullish(),
  "aadIssuer": z.string().describe(
    "AAD Vpn authentication parameter AAD issuer.",
  ).nullish(),
});

const SubResource = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
});

const IpamPoolPrefixAllocationPool = z.looseObject({
  "id": z.string().describe(
    "Resource id of the associated Azure IpamPool resource.",
  ).nullish(),
});

const IpamPoolPrefixAllocation = z.looseObject({
  "pool": IpamPoolPrefixAllocationPool.nullish(),
  "numberOfIpAddresses": z.string().describe(
    "Number of IP addresses to allocate.",
  ).nullish(),
  "allocatedAddressPrefixes": z.array(z.string()).describe(
    "List of assigned IP address prefixes in the IpamPool of the associated resource.",
  ).nullish(),
});

const AddressSpace = z.looseObject({
  "addressPrefixes": z.array(z.string()).describe(
    "A list of address blocks reserved for this virtual network in CIDR notation.",
  ).nullish(),
  "ipamPoolPrefixAllocations": z.array(IpamPoolPrefixAllocation).describe(
    "A list of IPAM Pools allocating IP address prefixes.",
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

const VpnServerConfigurationPolicyGroupMember = z.looseObject({
  "name": z.string().describe(
    "Name of the VpnServerConfigurationPolicyGroupMember.",
  ).nullish(),
  "attributeType": z.string().describe("The Vpn Policy member attribute type.")
    .nullish(),
  "attributeValue": z.string().describe(
    "The value of Attribute used for this VpnServerConfigurationPolicyGroupMember.",
  ).nullish(),
});

const VpnServerConfigurationPolicyGroupProperties = z.looseObject({
  "isDefault": z.boolean().describe(
    "Shows if this is a Default VpnServerConfigurationPolicyGroup or not.",
  ).nullish(),
  "priority": z.number().int().describe(
    "Priority for VpnServerConfigurationPolicyGroup.",
  ).nullish(),
  "policyMembers": z.array(VpnServerConfigurationPolicyGroupMember).describe(
    "Multiple PolicyMembers for VpnServerConfigurationPolicyGroup.",
  ).nullish(),
  "p2SConnectionConfigurations": z.array(SubResource).describe(
    "List of references to P2SConnectionConfigurations.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the VpnServerConfigurationPolicyGroup resource.",
  ).nullish(),
});

const VpnServerConfigurationPolicyGroup = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "name": z.string().describe(
    "The name of the resource that is unique within a resource group. This name can be used to access the resource.",
  ).nullish(),
  "type": z.string().describe("Resource type.").nullish(),
  "properties": VpnServerConfigurationPolicyGroupProperties.describe(
    "Properties of the VpnServerConfigurationPolicyGroup.",
  ).nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
});

const P2SConnectionConfigurationProperties = z.looseObject({
  "vpnClientAddressPool": AddressSpace.describe(
    "The reference to the address space resource which represents Address space for P2S VpnClient.",
  ).nullish(),
  "routingConfiguration": RoutingConfiguration.describe(
    "The Routing Configuration indicating the associated and propagated route tables on this connection.",
  ).nullish(),
  "enableInternetSecurity": z.boolean().describe(
    "Flag indicating whether the enable internet security flag is turned on for the P2S Connections or not.",
  ).nullish(),
  "configurationPolicyGroupAssociations": z.array(SubResource).describe(
    "List of Configuration Policy Groups that this P2SConnectionConfiguration is attached to.",
  ).nullish(),
  "previousConfigurationPolicyGroupAssociations": z.array(
    VpnServerConfigurationPolicyGroup,
  ).describe(
    "List of previous Configuration Policy Groups that this P2SConnectionConfiguration was attached to.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the P2SConnectionConfiguration resource.",
  ).nullish(),
});

const P2SConnectionConfiguration = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "properties": P2SConnectionConfigurationProperties.describe(
    "Properties of the P2S connection configuration.",
  ).nullish(),
  "name": z.string().describe(
    "The name of the resource that is unique within a resource group. This name can be used to access the resource.",
  ).nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
});

const VpnClientConnectionHealth = z.looseObject({
  "totalIngressBytesTransferred": z.number().int().describe(
    "Total of the Ingress Bytes Transferred in this P2S Vpn connection.",
  ).nullish(),
  "totalEgressBytesTransferred": z.number().int().describe(
    "Total of the Egress Bytes Transferred in this connection.",
  ).nullish(),
  "vpnClientConnectionsCount": z.number().int().describe(
    "The total of p2s vpn clients connected at this time to this P2SVpnGateway.",
  ).nullish(),
  "allocatedIpAddresses": z.array(z.string()).describe(
    "List of allocated ip addresses to the connected p2s vpn clients.",
  ).nullish(),
});

const P2SVpnGatewayProperties = z.looseObject({
  "virtualHub": SubResource.describe(
    "The VirtualHub to which the gateway belongs.",
  ).nullish(),
  "p2SConnectionConfigurations": z.array(P2SConnectionConfiguration).describe(
    "List of all p2s connection configurations of the gateway.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the P2S VPN gateway resource.",
  ).nullish(),
  "vpnGatewayScaleUnit": z.number().int().describe(
    "The scale unit for this p2s vpn gateway.",
  ).nullish(),
  "vpnServerConfiguration": SubResource.describe(
    "The VpnServerConfiguration to which the p2sVpnGateway is attached to.",
  ).nullish(),
  "vpnClientConnectionHealth": VpnClientConnectionHealth.describe(
    "All P2S VPN clients' connection health status.",
  ).nullish(),
  "customDnsServers": z.array(z.string()).describe(
    "List of all customer specified DNS servers IP addresses.",
  ).nullish(),
  "isRoutingPreferenceInternet": z.boolean().describe(
    "Enable Routing Preference property for the Public IP Interface of the P2SVpnGateway.",
  ).nullish(),
});

const P2SVpnGateway = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "name": z.string().describe("The name of the gateway.").nullish(),
  "type": z.string().describe("Resource type.").nullish(),
  "location": z.string().describe("Resource location.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "properties": P2SVpnGatewayProperties.describe(
    "Properties of the P2SVpnGateway.",
  ).nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
});

const VpnServerConfigurationProperties = z.looseObject({
  "name": z.string().describe(
    "The name of the VpnServerConfiguration that is unique within a resource group.",
  ).nullish(),
  "vpnProtocols": z.array(z.string()).describe(
    "VPN protocols for the VpnServerConfiguration.",
  ).nullish(),
  "vpnAuthenticationTypes": z.array(z.string()).describe(
    "VPN authentication types for the VpnServerConfiguration.",
  ).nullish(),
  "vpnClientRootCertificates": z.array(VpnServerConfigVpnClientRootCertificate)
    .describe("VPN client root certificate of VpnServerConfiguration.")
    .nullish(),
  "vpnClientRevokedCertificates": z.array(
    VpnServerConfigVpnClientRevokedCertificate,
  ).describe("VPN client revoked certificate of VpnServerConfiguration.")
    .nullish(),
  "radiusServerRootCertificates": z.array(
    VpnServerConfigRadiusServerRootCertificate,
  ).describe("Radius Server root certificate of VpnServerConfiguration.")
    .nullish(),
  "radiusClientRootCertificates": z.array(
    VpnServerConfigRadiusClientRootCertificate,
  ).describe("Radius client root certificate of VpnServerConfiguration.")
    .nullish(),
  "vpnClientIpsecPolicies": z.array(IpsecPolicy).describe(
    "VpnClientIpsecPolicies for VpnServerConfiguration.",
  ).nullish(),
  "radiusServerAddress": z.string().describe(
    "The radius server address property of the VpnServerConfiguration resource for point to site client connection.",
  ).nullish(),
  "radiusServerSecret": z.string().meta({ sensitive: true }).describe(
    "The radius secret property of the VpnServerConfiguration resource for point to site client connection. We will no longer return radiusServerSecret in VpnServerConfiguration Create/Update/Get/List/UpdateTags APIs response. Please use VpnServerConfiguration ListRadiusSecrets API to fetch radius server secrets.",
  ).nullish(),
  "radiusServers": z.array(RadiusServer).describe(
    "Multiple Radius Server configuration for VpnServerConfiguration.",
  ).nullish(),
  "aadAuthenticationParameters": AadAuthenticationParameters.describe(
    "The set of aad vpn authentication parameters.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the VpnServerConfiguration resource. Possible values are: 'Updating', 'Deleting', and 'Failed'.",
  ).nullish(),
  "p2SVpnGateways": z.array(P2SVpnGateway).describe(
    "List of references to P2SVpnGateways.",
  ).nullish(),
  "configurationPolicyGroups": z.array(VpnServerConfigurationPolicyGroup)
    .describe("List of all VpnServerConfigurationPolicyGroups.").nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
});

const VpnServerConfiguration = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "name": z.string().describe(
    "The name of the resource that is unique within a resource group. This name can be used to access the resource.",
  ).nullish(),
  "type": z.string().describe("Resource type.").nullish(),
  "location": z.string().describe("Resource location.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "properties": VpnServerConfigurationProperties.describe(
    "Properties of the P2SVpnServer configuration.",
  ).nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "id": z.string().nullish(),
  "location": z.string().nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": VpnServerConfigurationPropertiesCreate.nullish(),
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
    "Name of the vpn-server-configuration (path parameter vpnServerConfigurationName).",
  ).optional(),
  "id": z.string().describe("Resource ID.").nullish(),
  "location": z.string().describe("Resource location.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "properties": VpnServerConfigurationPropertiesInput.describe(
    "Properties of the P2SVpnServer configuration.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Network/vpnServerConfigurations. Registered at `@swamp/azure/network/vpn-server-configuration`. */
export const model = {
  type: "@swamp/azure/network/vpn-server-configuration",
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
        "Microsoft.Network/vpnServerConfigurations as last read from Azure",
      schema: VpnServerConfiguration,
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
        "A vpn-server-configuration found by list, named from its ARM ID",
      schema: VpnServerConfiguration,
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
        "Create the vpn-server-configuration, or converge it to the definition (PUT is idempotent).",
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
      description: "Retrieves the details of a VpnServerConfiguration.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the vpn-server-configuration is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Updates VpnServerConfiguration tags.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes a VpnServerConfiguration.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List vpn-server-configuration resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, list.",
      arguments: z.object({
        listOperation: z.enum(["listByResourceGroup", "list"]).default(
          "listByResourceGroup",
        )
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
    "listRadiusSecrets": {
      description:
        "List all Radius servers with respective radius secrets from VpnServerConfiguration.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listRadiusSecrets"],
          "listRadiusSecrets",
          args,
          false,
          "secretResult",
        ),
    },
  },
};
