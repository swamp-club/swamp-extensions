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

// Auto-generated extension model for @swamp/azure/network/virtual-wan-p2s-vpn-server-configuration
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Network/virtualWans/p2sVpnServerConfigurations.
 *
 * Retrieves the details of a P2SVpnServerConfiguration.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/virtualWans/{virtualWanName}/p2sVpnServerConfigurations/{p2SVpnServerConfigurationName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2019-07-01",
      "2019-06-01",
      "2019-04-01",
      "2019-02-01",
      "2018-12-01",
      "2018-11-01",
      "2018-10-01",
      "2018-08-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/virtualWans/{virtualWanName}/p2sVpnServerConfigurations/{p2SVpnServerConfigurationName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2019-07-01",
      "2019-06-01",
      "2019-04-01",
      "2019-02-01",
      "2018-12-01",
      "2018-11-01",
      "2018-10-01",
      "2018-08-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/virtualWans/{virtualWanName}/p2sVpnServerConfigurations/{p2SVpnServerConfigurationName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2019-07-01",
      "2019-06-01",
      "2019-04-01",
      "2019-02-01",
      "2018-12-01",
      "2018-11-01",
      "2018-10-01",
      "2018-08-01",
    ],
  },
  "list:listByVirtualWan": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/virtualWans/{virtualWanName}/p2sVpnServerConfigurations",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2019-07-01",
      "2019-06-01",
      "2019-04-01",
      "2019-02-01",
      "2018-12-01",
      "2018-11-01",
      "2018-10-01",
      "2018-08-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Network",
    "resourceType": "virtualWans/p2sVpnServerConfigurations",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/virtualWans/{virtualWanName}/p2sVpnServerConfigurations/{p2SVpnServerConfigurationName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "virtualWanName": "virtualWanName",
      "p2SVpnServerConfigurationName": "name",
    },
    "knownApiVersions": [
      "2019-07-01",
      "2019-06-01",
      "2019-04-01",
      "2019-02-01",
      "2018-12-01",
      "2018-11-01",
      "2018-10-01",
      "2018-08-01",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const P2SVpnServerConfigVpnClientRootCertificatePropertiesFormatInput = z
  .object({
    "publicCertData": z.string().describe("The certificate public data."),
  });

const P2SVpnServerConfigVpnClientRootCertificateInput = z.object({
  "id": z.string().describe("Resource ID.").nullish(),
  "properties": P2SVpnServerConfigVpnClientRootCertificatePropertiesFormatInput
    .describe(
      "Properties of the P2SVpnServerConfiguration VPN client root certificate.",
    ),
  "name": z.string().describe(
    "The name of the resource that is unique within a resource group. This name can be used to access the resource.",
  ).nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
});

const P2SVpnServerConfigVpnClientRevokedCertificatePropertiesFormatInput = z
  .object({
    "thumbprint": z.string().describe(
      "The revoked VPN client certificate thumbprint.",
    ).nullish(),
  });

const P2SVpnServerConfigVpnClientRevokedCertificateInput = z.object({
  "id": z.string().describe("Resource ID.").nullish(),
  "properties":
    P2SVpnServerConfigVpnClientRevokedCertificatePropertiesFormatInput.describe(
      "Properties of the vpn client revoked certificate.",
    ).nullish(),
  "name": z.string().describe(
    "The name of the resource that is unique within a resource group. This name can be used to access the resource.",
  ).nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
});

const P2SVpnServerConfigRadiusServerRootCertificatePropertiesFormatInput = z
  .object({
    "publicCertData": z.string().describe("The certificate public data."),
  });

const P2SVpnServerConfigRadiusServerRootCertificateInput = z.object({
  "id": z.string().describe("Resource ID.").nullish(),
  "properties":
    P2SVpnServerConfigRadiusServerRootCertificatePropertiesFormatInput.describe(
      "Properties of the P2SVpnServerConfiguration Radius Server root certificate.",
    ),
  "name": z.string().describe(
    "The name of the resource that is unique within a resource group. This name can be used to access the resource.",
  ).nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
});

const P2SVpnServerConfigRadiusClientRootCertificatePropertiesFormatInput = z
  .object({
    "thumbprint": z.string().describe(
      "The Radius client root certificate thumbprint.",
    ).nullish(),
  });

const P2SVpnServerConfigRadiusClientRootCertificateInput = z.object({
  "id": z.string().describe("Resource ID.").nullish(),
  "properties":
    P2SVpnServerConfigRadiusClientRootCertificatePropertiesFormatInput.describe(
      "Properties of the Radius client root certificate.",
    ).nullish(),
  "name": z.string().describe(
    "The name of the resource that is unique within a resource group. This name can be used to access the resource.",
  ).nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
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

const P2SVpnServerConfigurationPropertiesInput = z.object({
  "name": z.string().describe(
    "The name of the P2SVpnServerConfiguration that is unique within a VirtualWan in a resource group. This name can be used to access the resource along with Paren VirtualWan resource name.",
  ).nullish(),
  "vpnProtocols": z.array(z.string()).describe(
    "VPN protocols for the P2SVpnServerConfiguration.",
  ).nullish(),
  "p2SVpnServerConfigVpnClientRootCertificates": z.array(
    P2SVpnServerConfigVpnClientRootCertificateInput,
  ).describe("VPN client root certificate of P2SVpnServerConfiguration.")
    .nullish(),
  "p2SVpnServerConfigVpnClientRevokedCertificates": z.array(
    P2SVpnServerConfigVpnClientRevokedCertificateInput,
  ).describe("VPN client revoked certificate of P2SVpnServerConfiguration.")
    .nullish(),
  "p2SVpnServerConfigRadiusServerRootCertificates": z.array(
    P2SVpnServerConfigRadiusServerRootCertificateInput,
  ).describe("Radius Server root certificate of P2SVpnServerConfiguration.")
    .nullish(),
  "p2SVpnServerConfigRadiusClientRootCertificates": z.array(
    P2SVpnServerConfigRadiusClientRootCertificateInput,
  ).describe("Radius client root certificate of P2SVpnServerConfiguration.")
    .nullish(),
  "vpnClientIpsecPolicies": z.array(IpsecPolicyInput).describe(
    "VpnClientIpsecPolicies for P2SVpnServerConfiguration.",
  ).nullish(),
  "radiusServerAddress": z.string().describe(
    "The radius server address property of the P2SVpnServerConfiguration resource for point to site client connection.",
  ).nullish(),
  "radiusServerSecret": z.string().meta({ sensitive: true }).describe(
    "The radius secret property of the P2SVpnServerConfiguration resource for point to site client connection.",
  ).nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
});

const P2SVpnServerConfigVpnClientRootCertificatePropertiesFormatCreate:
  z.ZodType = z.object({
    "publicCertData": z.string().nullish(),
  });

const P2SVpnServerConfigVpnClientRootCertificateCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "properties": P2SVpnServerConfigVpnClientRootCertificatePropertiesFormatCreate
    .nullish(),
  "name": z.string().nullish(),
  "etag": z.string().nullish(),
});

const P2SVpnServerConfigVpnClientRevokedCertificatePropertiesFormatCreate:
  z.ZodType = z.object({
    "thumbprint": z.string().nullish(),
  });

const P2SVpnServerConfigVpnClientRevokedCertificateCreate: z.ZodType = z.object(
  {
    "id": z.string().nullish(),
    "properties":
      P2SVpnServerConfigVpnClientRevokedCertificatePropertiesFormatCreate
        .nullish(),
    "name": z.string().nullish(),
    "etag": z.string().nullish(),
  },
);

const P2SVpnServerConfigRadiusServerRootCertificatePropertiesFormatCreate:
  z.ZodType = z.object({
    "publicCertData": z.string().nullish(),
  });

const P2SVpnServerConfigRadiusServerRootCertificateCreate: z.ZodType = z.object(
  {
    "id": z.string().nullish(),
    "properties":
      P2SVpnServerConfigRadiusServerRootCertificatePropertiesFormatCreate
        .nullish(),
    "name": z.string().nullish(),
    "etag": z.string().nullish(),
  },
);

const P2SVpnServerConfigRadiusClientRootCertificatePropertiesFormatCreate:
  z.ZodType = z.object({
    "thumbprint": z.string().nullish(),
  });

const P2SVpnServerConfigRadiusClientRootCertificateCreate: z.ZodType = z.object(
  {
    "id": z.string().nullish(),
    "properties":
      P2SVpnServerConfigRadiusClientRootCertificatePropertiesFormatCreate
        .nullish(),
    "name": z.string().nullish(),
    "etag": z.string().nullish(),
  },
);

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

const P2SVpnServerConfigurationPropertiesCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "vpnProtocols": z.array(z.string()).nullish(),
  "p2SVpnServerConfigVpnClientRootCertificates": z.array(
    P2SVpnServerConfigVpnClientRootCertificateCreate,
  ).nullish(),
  "p2SVpnServerConfigVpnClientRevokedCertificates": z.array(
    P2SVpnServerConfigVpnClientRevokedCertificateCreate,
  ).nullish(),
  "p2SVpnServerConfigRadiusServerRootCertificates": z.array(
    P2SVpnServerConfigRadiusServerRootCertificateCreate,
  ).nullish(),
  "p2SVpnServerConfigRadiusClientRootCertificates": z.array(
    P2SVpnServerConfigRadiusClientRootCertificateCreate,
  ).nullish(),
  "vpnClientIpsecPolicies": z.array(IpsecPolicyCreate).nullish(),
  "radiusServerAddress": z.string().nullish(),
  "radiusServerSecret": z.string().nullish(),
  "etag": z.string().nullish(),
});

const P2SVpnServerConfigVpnClientRootCertificatePropertiesFormat = z
  .looseObject({
    "publicCertData": z.string().describe("The certificate public data.")
      .nullish(),
    "provisioningState": z.string().describe(
      "The provisioning state of the VPN client root certificate resource.",
    ).nullish(),
  });

const P2SVpnServerConfigVpnClientRootCertificate = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "properties": P2SVpnServerConfigVpnClientRootCertificatePropertiesFormat
    .describe(
      "Properties of the P2SVpnServerConfiguration VPN client root certificate.",
    ).nullish(),
  "name": z.string().describe(
    "The name of the resource that is unique within a resource group. This name can be used to access the resource.",
  ).nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
});

const P2SVpnServerConfigVpnClientRevokedCertificatePropertiesFormat = z
  .looseObject({
    "thumbprint": z.string().describe(
      "The revoked VPN client certificate thumbprint.",
    ).nullish(),
    "provisioningState": z.string().describe(
      "The provisioning state of the VPN client revoked certificate resource.",
    ).nullish(),
  });

const P2SVpnServerConfigVpnClientRevokedCertificate = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "properties": P2SVpnServerConfigVpnClientRevokedCertificatePropertiesFormat
    .describe("Properties of the vpn client revoked certificate.").nullish(),
  "name": z.string().describe(
    "The name of the resource that is unique within a resource group. This name can be used to access the resource.",
  ).nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
});

const P2SVpnServerConfigRadiusServerRootCertificatePropertiesFormat = z
  .looseObject({
    "publicCertData": z.string().describe("The certificate public data.")
      .nullish(),
    "provisioningState": z.string().describe(
      "The provisioning state of the radius server root certificate resource.",
    ).nullish(),
  });

const P2SVpnServerConfigRadiusServerRootCertificate = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "properties": P2SVpnServerConfigRadiusServerRootCertificatePropertiesFormat
    .describe(
      "Properties of the P2SVpnServerConfiguration Radius Server root certificate.",
    ).nullish(),
  "name": z.string().describe(
    "The name of the resource that is unique within a resource group. This name can be used to access the resource.",
  ).nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
});

const P2SVpnServerConfigRadiusClientRootCertificatePropertiesFormat = z
  .looseObject({
    "thumbprint": z.string().describe(
      "The Radius client root certificate thumbprint.",
    ).nullish(),
    "provisioningState": z.string().describe(
      "The provisioning state of the radius client root certificate resource.",
    ).nullish(),
  });

const P2SVpnServerConfigRadiusClientRootCertificate = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "properties": P2SVpnServerConfigRadiusClientRootCertificatePropertiesFormat
    .describe("Properties of the Radius client root certificate.").nullish(),
  "name": z.string().describe(
    "The name of the resource that is unique within a resource group. This name can be used to access the resource.",
  ).nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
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

const SubResource = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
});

const P2SVpnServerConfigurationProperties = z.looseObject({
  "name": z.string().describe(
    "The name of the P2SVpnServerConfiguration that is unique within a VirtualWan in a resource group. This name can be used to access the resource along with Paren VirtualWan resource name.",
  ).nullish(),
  "vpnProtocols": z.array(z.string()).describe(
    "VPN protocols for the P2SVpnServerConfiguration.",
  ).nullish(),
  "p2SVpnServerConfigVpnClientRootCertificates": z.array(
    P2SVpnServerConfigVpnClientRootCertificate,
  ).describe("VPN client root certificate of P2SVpnServerConfiguration.")
    .nullish(),
  "p2SVpnServerConfigVpnClientRevokedCertificates": z.array(
    P2SVpnServerConfigVpnClientRevokedCertificate,
  ).describe("VPN client revoked certificate of P2SVpnServerConfiguration.")
    .nullish(),
  "p2SVpnServerConfigRadiusServerRootCertificates": z.array(
    P2SVpnServerConfigRadiusServerRootCertificate,
  ).describe("Radius Server root certificate of P2SVpnServerConfiguration.")
    .nullish(),
  "p2SVpnServerConfigRadiusClientRootCertificates": z.array(
    P2SVpnServerConfigRadiusClientRootCertificate,
  ).describe("Radius client root certificate of P2SVpnServerConfiguration.")
    .nullish(),
  "vpnClientIpsecPolicies": z.array(IpsecPolicy).describe(
    "VpnClientIpsecPolicies for P2SVpnServerConfiguration.",
  ).nullish(),
  "radiusServerAddress": z.string().describe(
    "The radius server address property of the P2SVpnServerConfiguration resource for point to site client connection.",
  ).nullish(),
  "radiusServerSecret": z.string().meta({ sensitive: true }).describe(
    "The radius secret property of the P2SVpnServerConfiguration resource for point to site client connection.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the P2S VPN server configuration resource.",
  ).nullish(),
  "p2SVpnGateways": z.array(SubResource).describe(
    "List of references to P2SVpnGateways.",
  ).nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
});

const P2SVpnServerConfiguration = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "properties": P2SVpnServerConfigurationProperties.describe(
    "Properties of the P2SVpnServer configuration.",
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
  "properties": P2SVpnServerConfigurationPropertiesCreate.nullish(),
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
  "virtualWanName": z.string().describe("Path parameter virtualWanName.")
    .optional(),
  "name": z.string().describe(
    "Name of the virtual-wan-p2s-vpn-server-configuration (path parameter p2SVpnServerConfigurationName).",
  ).optional(),
  "id": z.string().describe("Resource ID.").nullish(),
  "properties": P2SVpnServerConfigurationPropertiesInput.describe(
    "Properties of the P2SVpnServer configuration.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Network/virtualWans/p2sVpnServerConfigurations. Registered at `@swamp/azure/network/virtual-wan-p2s-vpn-server-configuration`. */
export const model = {
  type: "@swamp/azure/network/virtual-wan-p2s-vpn-server-configuration",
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
        "Microsoft.Network/virtualWans/p2sVpnServerConfigurations as last read from Azure",
      schema: P2SVpnServerConfiguration,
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
        "A virtual-wan-p2s-vpn-server-configuration found by list, named from its ARM ID",
      schema: P2SVpnServerConfiguration,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the virtual-wan-p2s-vpn-server-configuration, or converge it to the definition (PUT is idempotent).",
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
      description: "Retrieves the details of a P2SVpnServerConfiguration.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the virtual-wan-p2s-vpn-server-configuration is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Deletes a P2SVpnServerConfiguration.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List virtual-wan-p2s-vpn-server-configuration resources; each is stored as an item named from its ARM ID. Operations: listByVirtualWan.",
      arguments: z.object({
        listOperation: z.enum(["listByVirtualWan"]).default("listByVirtualWan")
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
