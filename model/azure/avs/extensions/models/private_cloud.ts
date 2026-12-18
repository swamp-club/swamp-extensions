// Copyright (C) 2026 Elder Swamp Club, Inc.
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

// Auto-generated extension model for @swamp/azure/avs/private-cloud
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.AVS/privateClouds.
 *
 * A private cloud resource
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AVS/privateClouds/{privateCloudName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-01",
      "2025-09-01",
      "2024-09-01",
      "2023-09-01",
      "2023-03-01",
      "2022-05-01",
      "2021-12-01",
      "2021-06-01",
      "2021-01-01-preview",
      "2020-07-17-preview",
      "2020-03-20",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AVS/privateClouds/{privateCloudName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-01",
      "2025-09-01",
      "2024-09-01",
      "2023-09-01",
      "2023-03-01",
      "2022-05-01",
      "2021-12-01",
      "2021-06-01",
      "2021-01-01-preview",
      "2020-07-17-preview",
      "2020-03-20",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AVS/privateClouds/{privateCloudName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-01",
      "2025-09-01",
      "2024-09-01",
      "2023-09-01",
      "2023-03-01",
      "2022-05-01",
      "2021-12-01",
      "2021-06-01",
      "2021-01-01-preview",
      "2020-07-17-preview",
      "2020-03-20",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AVS/privateClouds/{privateCloudName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-03-01",
      "2025-09-01",
      "2024-09-01",
      "2023-09-01",
      "2023-03-01",
      "2022-05-01",
      "2021-12-01",
      "2021-06-01",
      "2021-01-01-preview",
      "2020-07-17-preview",
      "2020-03-20",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AVS/privateClouds",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-01",
      "2025-09-01",
      "2024-09-01",
      "2023-09-01",
      "2023-03-01",
      "2022-05-01",
      "2021-12-01",
      "2021-06-01",
      "2021-01-01-preview",
      "2020-07-17-preview",
      "2020-03-20",
    ],
  },
  "list:listInSubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.AVS/privateClouds",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-01",
      "2025-09-01",
      "2024-09-01",
      "2023-09-01",
      "2023-03-01",
      "2022-05-01",
      "2021-12-01",
      "2021-06-01",
      "2021-01-01-preview",
      "2020-07-17-preview",
      "2020-03-20",
    ],
  },
  "rotateVcenterPassword": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AVS/privateClouds/{privateCloudName}/rotateVcenterPassword",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-03-01",
      "2025-09-01",
      "2024-09-01",
      "2023-09-01",
      "2023-03-01",
      "2022-05-01",
      "2021-12-01",
      "2021-06-01",
      "2021-01-01-preview",
      "2020-07-17-preview",
    ],
  },
  "rotateNsxtPassword": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AVS/privateClouds/{privateCloudName}/rotateNsxtPassword",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-03-01",
      "2025-09-01",
      "2024-09-01",
      "2023-09-01",
      "2023-03-01",
      "2022-05-01",
      "2021-12-01",
      "2021-06-01",
      "2021-01-01-preview",
      "2020-07-17-preview",
    ],
  },
  "listAdminCredentials": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AVS/privateClouds/{privateCloudName}/listAdminCredentials",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-01",
      "2025-09-01",
      "2024-09-01",
      "2023-09-01",
      "2023-03-01",
      "2022-05-01",
      "2021-12-01",
      "2021-06-01",
      "2021-01-01-preview",
      "2020-07-17-preview",
      "2020-03-20",
    ],
  },
  "getVcfLicense": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AVS/privateClouds/{privateCloudName}/getVcfLicense",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-01",
      "2025-09-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.AVS",
    "resourceType": "privateClouds",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AVS/privateClouds/{privateCloudName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "privateCloudName": "name",
    },
    "knownApiVersions": [
      "2026-03-01",
      "2025-09-01",
      "2024-09-01",
      "2023-09-01",
      "2023-03-01",
      "2022-05-01",
      "2021-12-01",
      "2021-06-01",
      "2021-01-01-preview",
      "2020-07-17-preview",
      "2020-03-20",
    ],
    "fieldVersions": [
      [
        "name",
        "2023-09-01",
        null,
      ],
      [
        "properties.managementCluster.hosts",
        "2021-12-01",
        null,
      ],
      [
        "properties.managementCluster.vsanDatastoreName",
        "2023-09-01",
        null,
      ],
      [
        "properties.availability",
        "2021-12-01",
        null,
      ],
      [
        "properties.availability.strategy",
        "2021-12-01",
        null,
      ],
      [
        "properties.availability.zone",
        "2021-12-01",
        null,
      ],
      [
        "properties.availability.secondaryZone",
        "2021-12-01",
        null,
      ],
      [
        "properties.encryption",
        "2021-12-01",
        null,
      ],
      [
        "properties.encryption.status",
        "2021-12-01",
        null,
      ],
      [
        "properties.encryption.keyVaultProperties",
        "2021-12-01",
        null,
      ],
      [
        "properties.encryption.keyVaultProperties.keyName",
        "2021-12-01",
        null,
      ],
      [
        "properties.encryption.keyVaultProperties.keyVersion",
        "2021-12-01",
        null,
      ],
      [
        "properties.encryption.keyVaultProperties.keyVaultUrl",
        "2021-12-01",
        null,
      ],
      [
        "properties.extendedNetworkBlocks",
        "2023-03-01",
        null,
      ],
      [
        "properties.secondaryCircuit",
        "2021-12-01",
        null,
      ],
      [
        "properties.virtualNetworkId",
        "2023-09-01",
        null,
      ],
      [
        "properties.dnsZoneType",
        "2023-09-01",
        null,
      ],
      [
        "properties.vcfLicense",
        "2025-09-01",
        null,
      ],
      [
        "properties.vcfLicense.kind",
        "2023-09-01",
        null,
      ],
      [
        "sku.tier",
        "2023-09-01",
        null,
      ],
      [
        "sku.size",
        "2023-09-01",
        null,
      ],
      [
        "sku.family",
        "2023-09-01",
        null,
      ],
      [
        "sku.capacity",
        "2023-09-01",
        null,
      ],
      [
        "identity",
        "2021-12-01",
        null,
      ],
      [
        "identity.type",
        "2021-12-01",
        null,
      ],
      [
        "zones",
        "2024-09-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const ManagementClusterInput = z.object({
  "clusterSize": z.number().int().describe("The cluster size").nullish(),
  "hosts": z.array(z.string()).describe("The hosts").nullish(),
  "vsanDatastoreName": z.string().describe(
    "Name of the vsan datastore associated with the cluster",
  ).nullish(),
});

const IdentitySourceInput = z.object({
  "name": z.string().describe("The name of the identity source").nullish(),
  "alias": z.string().describe("The domain's NetBIOS name").nullish(),
  "domain": z.string().describe("The domain's DNS name").nullish(),
  "baseUserDN": z.string().describe("The base distinguished name for users")
    .nullish(),
  "baseGroupDN": z.string().describe("The base distinguished name for groups")
    .nullish(),
  "primaryServer": z.string().describe("Primary server URL").nullish(),
  "secondaryServer": z.string().describe("Secondary server URL").nullish(),
  "ssl": z.string().describe(
    "Protect LDAP communication using SSL certificate (LDAPS) Known values: Enabled, Disabled.",
  ).nullish(),
  "username": z.string().describe(
    "The ID of an Active Directory user with a minimum of read-only access to Base\nDN for users and group",
  ).nullish(),
  "password": z.string().meta({ sensitive: true }).describe(
    "The password of the Active Directory user with a minimum of read-only access to\nBase DN for users and groups.",
  ).nullish(),
});

const AvailabilityPropertiesInput = z.object({
  "strategy": z.string().describe(
    "The availability strategy for the private cloud Known values: SingleZone, DualZone.",
  ).nullish(),
  "zone": z.number().int().describe(
    "The primary availability zone for the private cloud",
  ).nullish(),
  "secondaryZone": z.number().int().describe(
    "The secondary availability zone for the private cloud",
  ).nullish(),
});

const EncryptionKeyVaultPropertiesInput = z.object({
  "keyName": z.string().describe("The name of the key.").nullish(),
  "keyVersion": z.string().describe("The version of the key.").nullish(),
  "keyVaultUrl": z.string().describe("The URL of the vault.").nullish(),
});

const EncryptionInput = z.object({
  "status": z.string().describe(
    "Status of customer managed encryption key Known values: Enabled, Disabled.",
  ).nullish(),
  "keyVaultProperties": EncryptionKeyVaultPropertiesInput.describe(
    "The key vault where the encryption key is stored",
  ).nullish(),
});

const CircuitInput = z.object({});

const VcfLicenseInput = z.looseObject({
  "kind": z.string().describe("License kind Known values: vcf5."),
});

const PrivateCloudPropertiesInput = z.object({
  "managementCluster": ManagementClusterInput.describe(
    "The default cluster used for management",
  ),
  "internet": z.string().describe(
    "Connectivity to internet is enabled or disabled Known values: Enabled, Disabled.",
  ).nullish(),
  "identitySources": z.array(IdentitySourceInput).describe(
    "vCenter Single Sign On Identity Sources",
  ).nullish(),
  "availability": AvailabilityPropertiesInput.describe(
    "Properties describing how the cloud is distributed across availability zones Set at create; cannot change.",
  ).nullish(),
  "encryption": EncryptionInput.describe(
    "Customer managed key encryption, can be enabled or disabled",
  ).nullish(),
  "extendedNetworkBlocks": z.array(z.string()).describe(
    "Array of additional networks noncontiguous with networkBlock. Networks must be\nunique and non-overlapping across VNet in your subscription, on-premise, and\nthis privateCloud networkBlock attribute. Make sure the CIDR format conforms to\n(A.B.C.D/X).",
  ).nullish(),
  "circuit": CircuitInput.describe("An ExpressRoute Circuit").nullish(),
  "networkBlock": z.string().describe(
    "The block of addresses should be unique across VNet in your subscription as\nwell as on-premise. Make sure the CIDR format is conformed to (A.B.C.D/X) where\nA,B,C,D are between 0 and 255, and X is between 0 and 22",
  ),
  "vcenterPassword": z.string().meta({ sensitive: true }).describe(
    "Optionally, set the vCenter admin password when the private cloud is created",
  ).nullish(),
  "nsxtPassword": z.string().meta({ sensitive: true }).describe(
    "Optionally, set the NSX-T Manager password when the private cloud is created",
  ).nullish(),
  "secondaryCircuit": CircuitInput.describe(
    "A secondary expressRoute circuit from a separate AZ. Only present in a\nstretched private cloud",
  ).nullish(),
  "virtualNetworkId": z.string().describe(
    "Azure resource ID of the virtual network Set at create; cannot change.",
  ).nullish(),
  "dnsZoneType": z.string().describe(
    "The type of DNS zone to use. Known values: Public, Private.",
  ).nullish(),
  "vcfLicense": VcfLicenseInput.describe("The private cloud license").nullish(),
});

const SkuInput = z.object({
  "name": z.string().describe(
    "The name of the SKU. Ex - P3. It is typically a letter+number code",
  ),
  "tier": z.enum(["Free", "Basic", "Standard", "Premium"]).describe(
    "This field is required to be implemented by the Resource Provider if the service has more than one tier, but is not required on a PUT.",
  ).nullish(),
  "size": z.string().describe(
    "The SKU size. When the name field is the combination of tier and some other value, this would be the standalone code.",
  ).nullish(),
  "family": z.string().describe(
    "If the service has different generations of hardware, for the same SKU, then that can be captured here.",
  ).nullish(),
  "capacity": z.number().int().describe(
    "If the SKU supports scale out/in then the capacity integer should be included. If scale out/in is not possible for the resource this may be omitted.",
  ).nullish(),
});

const SystemAssignedServiceIdentityInput = z.object({
  "type": z.string().describe(
    "The type of managed identity assigned to this resource. Known values: None, SystemAssigned.",
  ),
});

const LabelInput = z.object({
  "key": z.string().describe("The key of the label."),
  "value": z.string().describe("The value of the label."),
});

const ManagementClusterCreate: z.ZodType = z.object({
  "clusterSize": z.number().int().nullish(),
  "hosts": z.array(z.string()).nullish(),
  "vsanDatastoreName": z.string().nullish(),
});

const IdentitySourceCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "alias": z.string().nullish(),
  "domain": z.string().nullish(),
  "baseUserDN": z.string().nullish(),
  "baseGroupDN": z.string().nullish(),
  "primaryServer": z.string().nullish(),
  "secondaryServer": z.string().nullish(),
  "ssl": z.string().nullish(),
  "username": z.string().nullish(),
  "password": z.string().nullish(),
});

const AvailabilityPropertiesCreate: z.ZodType = z.object({
  "strategy": z.string().nullish(),
  "zone": z.number().int().nullish(),
  "secondaryZone": z.number().int().nullish(),
});

const EncryptionKeyVaultPropertiesCreate: z.ZodType = z.object({
  "keyName": z.string().nullish(),
  "keyVersion": z.string().nullish(),
  "keyVaultUrl": z.string().nullish(),
});

const EncryptionCreate: z.ZodType = z.object({
  "status": z.string().nullish(),
  "keyVaultProperties": EncryptionKeyVaultPropertiesCreate.nullish(),
});

const CircuitCreate: z.ZodType = z.object({});

const LabelCreate: z.ZodType = z.object({
  "key": z.string().nullish(),
  "value": z.string().nullish(),
});

const Vcf5LicenseCreate: z.ZodType = z.object({
  "kind": z.literal("vcf5"),
  "licenseKey": z.string().nullish(),
  "cores": z.number().int().nullish(),
  "endDate": z.string().nullish(),
  "broadcomSiteId": z.string().nullish(),
  "broadcomContractNumber": z.string().nullish(),
  "labels": z.array(LabelCreate).nullish(),
});

const VcfLicenseCreate: z.ZodType = z.union([
  Vcf5LicenseCreate,
  z.object({
    "kind": z.string().nullish(),
  }),
]);

const PrivateCloudPropertiesCreate: z.ZodType = z.object({
  "managementCluster": ManagementClusterCreate.nullish(),
  "internet": z.string().nullish(),
  "identitySources": z.array(IdentitySourceCreate).nullish(),
  "availability": AvailabilityPropertiesCreate.nullish(),
  "encryption": EncryptionCreate.nullish(),
  "extendedNetworkBlocks": z.array(z.string()).nullish(),
  "circuit": CircuitCreate.nullish(),
  "networkBlock": z.string().nullish(),
  "vcenterPassword": z.string().nullish(),
  "nsxtPassword": z.string().nullish(),
  "secondaryCircuit": CircuitCreate.nullish(),
  "virtualNetworkId": z.string().nullish(),
  "dnsZoneType": z.string().nullish(),
  "vcfLicense": VcfLicenseCreate.nullish(),
});

const SkuCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "tier": z.string().nullish(),
  "size": z.string().nullish(),
  "family": z.string().nullish(),
  "capacity": z.number().int().nullish(),
});

const SystemAssignedServiceIdentityCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
});

const SkuUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "tier": z.string().nullish(),
  "size": z.string().nullish(),
  "family": z.string().nullish(),
  "capacity": z.number().int().nullish(),
});

const SystemAssignedServiceIdentityUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
});

const ManagementClusterUpdate: z.ZodType = z.object({
  "clusterSize": z.number().int().nullish(),
  "hosts": z.array(z.string()).nullish(),
  "vsanDatastoreName": z.string().nullish(),
});

const IdentitySourceUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "alias": z.string().nullish(),
  "domain": z.string().nullish(),
  "baseUserDN": z.string().nullish(),
  "baseGroupDN": z.string().nullish(),
  "primaryServer": z.string().nullish(),
  "secondaryServer": z.string().nullish(),
  "ssl": z.string().nullish(),
  "username": z.string().nullish(),
  "password": z.string().nullish(),
});

const EncryptionKeyVaultPropertiesUpdate: z.ZodType = z.object({
  "keyName": z.string().nullish(),
  "keyVersion": z.string().nullish(),
  "keyVaultUrl": z.string().nullish(),
});

const EncryptionUpdate: z.ZodType = z.object({
  "status": z.string().nullish(),
  "keyVaultProperties": EncryptionKeyVaultPropertiesUpdate.nullish(),
});

const PrivateCloudUpdatePropertiesUpdate: z.ZodType = z.object({
  "managementCluster": ManagementClusterUpdate.nullish(),
  "internet": z.string().nullish(),
  "identitySources": z.array(IdentitySourceUpdate).nullish(),
  "encryption": EncryptionUpdate.nullish(),
  "extendedNetworkBlocks": z.array(z.string()).nullish(),
  "dnsZoneType": z.string().nullish(),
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

const ManagementCluster = z.looseObject({
  "clusterSize": z.number().int().describe("The cluster size").nullish(),
  "provisioningState": z.union([
    z.string(),
    z.string(),
    z.literal("Cancelled"),
    z.literal("Deleting"),
    z.literal("Updating"),
  ]).describe("The state of the cluster provisioning").nullish(),
  "clusterId": z.number().int().describe("The identity").nullish(),
  "hosts": z.array(z.string()).describe("The hosts").nullish(),
  "vsanDatastoreName": z.string().describe(
    "Name of the vsan datastore associated with the cluster",
  ).nullish(),
});

const IdentitySource = z.looseObject({
  "name": z.string().describe("The name of the identity source").nullish(),
  "alias": z.string().describe("The domain's NetBIOS name").nullish(),
  "domain": z.string().describe("The domain's DNS name").nullish(),
  "baseUserDN": z.string().describe("The base distinguished name for users")
    .nullish(),
  "baseGroupDN": z.string().describe("The base distinguished name for groups")
    .nullish(),
  "primaryServer": z.string().describe("Primary server URL").nullish(),
  "secondaryServer": z.string().describe("Secondary server URL").nullish(),
  "ssl": z.string().describe(
    "Protect LDAP communication using SSL certificate (LDAPS)",
  ).nullish(),
  "username": z.string().describe(
    "The ID of an Active Directory user with a minimum of read-only access to Base\nDN for users and group",
  ).nullish(),
  "password": z.string().meta({ sensitive: true }).describe(
    "The password of the Active Directory user with a minimum of read-only access to\nBase DN for users and groups.",
  ).nullish(),
});

const AvailabilityProperties = z.looseObject({
  "strategy": z.string().describe(
    "The availability strategy for the private cloud",
  ).nullish(),
  "zone": z.number().int().describe(
    "The primary availability zone for the private cloud",
  ).nullish(),
  "secondaryZone": z.number().int().describe(
    "The secondary availability zone for the private cloud",
  ).nullish(),
});

const EncryptionKeyVaultProperties = z.looseObject({
  "keyName": z.string().describe("The name of the key.").nullish(),
  "keyVersion": z.string().describe("The version of the key.").nullish(),
  "autoDetectedKeyVersion": z.string().describe(
    "The auto-detected version of the key if versionType is auto-detected.",
  ).nullish(),
  "keyVaultUrl": z.string().describe("The URL of the vault.").nullish(),
  "keyState": z.string().describe("The state of key provided").nullish(),
  "versionType": z.string().describe(
    "Property of the key if user provided or auto detected",
  ).nullish(),
});

const Encryption = z.looseObject({
  "status": z.string().describe("Status of customer managed encryption key")
    .nullish(),
  "keyVaultProperties": EncryptionKeyVaultProperties.describe(
    "The key vault where the encryption key is stored",
  ).nullish(),
});

const Circuit = z.looseObject({
  "primarySubnet": z.string().describe("CIDR of primary subnet").nullish(),
  "secondarySubnet": z.string().describe("CIDR of secondary subnet").nullish(),
  "expressRouteID": z.string().describe(
    "Identifier of the ExpressRoute Circuit (Microsoft Colo only)",
  ).nullish(),
  "expressRoutePrivatePeeringID": z.string().describe(
    "ExpressRoute Circuit private peering identifier",
  ).nullish(),
});

const Endpoints = z.looseObject({
  "nsxtManager": z.string().describe(
    "Endpoint FQDN for the NSX-T Data Center manager",
  ).nullish(),
  "vcsa": z.string().describe(
    "Endpoint FQDN for Virtual Center Server Appliance",
  ).nullish(),
  "hcxCloudManager": z.string().describe(
    "Endpoint FQDN for the HCX Cloud Manager",
  ).nullish(),
  "nsxtManagerIp": z.string().describe(
    "Endpoint IP for the NSX-T Data Center manager",
  ).nullish(),
  "vcenterIp": z.string().describe(
    "Endpoint IP for Virtual Center Server Appliance",
  ).nullish(),
  "hcxCloudManagerIp": z.string().describe(
    "Endpoint IP for the HCX Cloud Manager",
  ).nullish(),
});

const VcfLicense = z.looseObject({
  "kind": z.string().describe("License kind").nullish(),
  "provisioningState": z.union([z.string(), z.string()]).describe(
    "The state of the license provisioning",
  ).nullish(),
});

const PrivateCloudProperties = z.looseObject({
  "managementCluster": ManagementCluster.describe(
    "The default cluster used for management",
  ).nullish(),
  "internet": z.string().describe(
    "Connectivity to internet is enabled or disabled",
  ).nullish(),
  "identitySources": z.array(IdentitySource).describe(
    "vCenter Single Sign On Identity Sources",
  ).nullish(),
  "availability": AvailabilityProperties.describe(
    "Properties describing how the cloud is distributed across availability zones",
  ).nullish(),
  "encryption": Encryption.describe(
    "Customer managed key encryption, can be enabled or disabled",
  ).nullish(),
  "extendedNetworkBlocks": z.array(z.string()).describe(
    "Array of additional networks noncontiguous with networkBlock. Networks must be\nunique and non-overlapping across VNet in your subscription, on-premise, and\nthis privateCloud networkBlock attribute. Make sure the CIDR format conforms to\n(A.B.C.D/X).",
  ).nullish(),
  "provisioningState": z.union([
    z.string(),
    z.string(),
    z.literal("Cancelled"),
    z.literal("Pending"),
    z.literal("Building"),
    z.literal("Deleting"),
    z.literal("Updating"),
  ]).describe("The provisioning state").nullish(),
  "circuit": Circuit.describe("An ExpressRoute Circuit").nullish(),
  "endpoints": Endpoints.describe("The endpoints").nullish(),
  "networkBlock": z.string().describe(
    "The block of addresses should be unique across VNet in your subscription as\nwell as on-premise. Make sure the CIDR format is conformed to (A.B.C.D/X) where\nA,B,C,D are between 0 and 255, and X is between 0 and 22",
  ).nullish(),
  "managementNetwork": z.string().describe(
    "Network used to access vCenter Server and NSX-T Manager",
  ).nullish(),
  "provisioningNetwork": z.string().describe(
    "Used for virtual machine cold migration, cloning, and snapshot migration",
  ).nullish(),
  "vmotionNetwork": z.string().describe(
    "Used for live migration of virtual machines",
  ).nullish(),
  "vcenterPassword": z.string().meta({ sensitive: true }).describe(
    "Optionally, set the vCenter admin password when the private cloud is created",
  ).nullish(),
  "nsxtPassword": z.string().meta({ sensitive: true }).describe(
    "Optionally, set the NSX-T Manager password when the private cloud is created",
  ).nullish(),
  "vcenterCertificateThumbprint": z.string().describe(
    "Thumbprint of the vCenter Server SSL certificate",
  ).nullish(),
  "nsxtCertificateThumbprint": z.string().describe(
    "Thumbprint of the NSX-T Manager SSL certificate",
  ).nullish(),
  "externalCloudLinks": z.array(z.string()).describe(
    "Array of cloud link IDs from other clouds that connect to this one",
  ).nullish(),
  "secondaryCircuit": Circuit.describe(
    "A secondary expressRoute circuit from a separate AZ. Only present in a\nstretched private cloud",
  ).nullish(),
  "nsxPublicIpQuotaRaised": z.string().describe(
    "Flag to indicate whether the private cloud has the quota for provisioned NSX\nPublic IP count raised from 64 to 1024",
  ).nullish(),
  "virtualNetworkId": z.string().describe(
    "Azure resource ID of the virtual network",
  ).nullish(),
  "dnsZoneType": z.string().describe("The type of DNS zone to use.").nullish(),
  "vcfLicense": VcfLicense.describe("The private cloud license").nullish(),
});

const Sku = z.looseObject({
  "name": z.string().describe(
    "The name of the SKU. Ex - P3. It is typically a letter+number code",
  ).nullish(),
  "tier": z.string().describe(
    "This field is required to be implemented by the Resource Provider if the service has more than one tier, but is not required on a PUT.",
  ).nullish(),
  "size": z.string().describe(
    "The SKU size. When the name field is the combination of tier and some other value, this would be the standalone code.",
  ).nullish(),
  "family": z.string().describe(
    "If the service has different generations of hardware, for the same SKU, then that can be captured here.",
  ).nullish(),
  "capacity": z.number().int().describe(
    "If the SKU supports scale out/in then the capacity integer should be included. If scale out/in is not possible for the resource this may be omitted.",
  ).nullish(),
});

const SystemAssignedServiceIdentity = z.looseObject({
  "principalId": z.string().describe(
    "The service principal ID of the system assigned identity. This property will only be provided for a system assigned identity.",
  ).nullish(),
  "tenantId": z.string().describe(
    "The tenant ID of the system assigned identity. This property will only be provided for a system assigned identity.",
  ).nullish(),
  "type": z.string().describe(
    "The type of managed identity assigned to this resource.",
  ).nullish(),
});

const PrivateCloud = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Name of the private cloud").nullish(),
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
  "properties": PrivateCloudProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
  "sku": Sku.describe("The SKU (Stock Keeping Unit) assigned to this resource.")
    .nullish(),
  "identity": SystemAssignedServiceIdentity.describe(
    "The managed service identities assigned to this resource.",
  ).nullish(),
  "zones": z.array(z.string()).describe("The availability zones.").nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": PrivateCloudPropertiesCreate.nullish(),
  "sku": SkuCreate.nullish(),
  "identity": SystemAssignedServiceIdentityCreate.nullish(),
  "zones": z.array(z.string()).nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "sku": SkuUpdate.nullish(),
  "identity": SystemAssignedServiceIdentityUpdate.nullish(),
  "properties": PrivateCloudUpdatePropertiesUpdate.nullish(),
});

const REQUIRED: string[] = ["location", "sku"];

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
    "Name of the private-cloud (path parameter privateCloudName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": z.object({
    "managementCluster": ManagementClusterInput.describe(
      "The default cluster used for management",
    ).nullish(),
    "internet": z.string().describe(
      "Connectivity to internet is enabled or disabled Known values: Enabled, Disabled.",
    ).nullish(),
    "identitySources": z.array(IdentitySourceInput).describe(
      "vCenter Single Sign On Identity Sources",
    ).nullish(),
    "availability": AvailabilityPropertiesInput.describe(
      "Properties describing how the cloud is distributed across availability zones Set at create; cannot change.",
    ).nullish(),
    "encryption": EncryptionInput.describe(
      "Customer managed key encryption, can be enabled or disabled",
    ).nullish(),
    "extendedNetworkBlocks": z.array(z.string()).describe(
      "Array of additional networks noncontiguous with networkBlock. Networks must be\nunique and non-overlapping across VNet in your subscription, on-premise, and\nthis privateCloud networkBlock attribute. Make sure the CIDR format conforms to\n(A.B.C.D/X).",
    ).nullish(),
    "circuit": CircuitInput.describe("An ExpressRoute Circuit").nullish(),
    "networkBlock": z.string().describe(
      "The block of addresses should be unique across VNet in your subscription as\nwell as on-premise. Make sure the CIDR format is conformed to (A.B.C.D/X) where\nA,B,C,D are between 0 and 255, and X is between 0 and 22",
    ).nullish(),
    "vcenterPassword": z.string().meta({ sensitive: true }).describe(
      "Optionally, set the vCenter admin password when the private cloud is created",
    ).nullish(),
    "nsxtPassword": z.string().meta({ sensitive: true }).describe(
      "Optionally, set the NSX-T Manager password when the private cloud is created",
    ).nullish(),
    "secondaryCircuit": CircuitInput.describe(
      "A secondary expressRoute circuit from a separate AZ. Only present in a\nstretched private cloud",
    ).nullish(),
    "virtualNetworkId": z.string().describe(
      "Azure resource ID of the virtual network Set at create; cannot change.",
    ).nullish(),
    "dnsZoneType": z.string().describe(
      "The type of DNS zone to use. Known values: Public, Private.",
    ).nullish(),
    "vcfLicense": z.looseObject({
      "kind": z.union([z.string(), z.literal("vcf5")]).describe(
        "License kind Known values: vcf5.",
      ).nullish(),
      "licenseKey": z.string().meta({ sensitive: true }).describe("License key")
        .nullish(),
      "cores": z.number().int().describe(
        "Number of cores included in the license",
      ).nullish(),
      "endDate": z.string().describe("UTC datetime when the license expires")
        .nullish(),
      "broadcomSiteId": z.string().describe(
        "The Broadcom site ID associated with the license.",
      ).nullish(),
      "broadcomContractNumber": z.string().describe(
        "The Broadcom contract number associated with the license.",
      ).nullish(),
      "labels": z.array(LabelInput).describe(
        "Additional labels passed through for license reporting.",
      ).nullish(),
    }).describe("The private cloud license").nullish(),
  }).describe("The resource-specific properties for this resource.").nullish(),
  "sku": SkuInput.describe(
    "The SKU (Stock Keeping Unit) assigned to this resource.",
  ).nullish(),
  "identity": SystemAssignedServiceIdentityInput.describe(
    "The managed service identities assigned to this resource.",
  ).nullish(),
  "zones": z.array(z.string()).describe("The availability zones.").nullish(),
});

/** Swamp extension model for Microsoft.AVS/privateClouds. Registered at `@swamp/azure/avs/private-cloud`. */
export const model = {
  type: "@swamp/azure/avs/private-cloud",
  version: "2026.12.17.1",
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description: "Microsoft.AVS/privateClouds as last read from Azure",
      schema: PrivateCloud,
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
      description: "A private-cloud found by list, named from its ARM ID",
      schema: PrivateCloud,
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
        "Create the private-cloud, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a PrivateCloud",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the private-cloud is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update a PrivateCloud",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete a PrivateCloud",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List private-cloud resources; each is stored as an item named from its ARM ID. Operations: list, listInSubscription.",
      arguments: z.object({
        listOperation: z.enum(["list", "listInSubscription"]).default("list")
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
    "rotateVcenterPassword": {
      description: "Rotate the vCenter password",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["rotateVcenterPassword"],
          "rotateVcenterPassword",
          args,
          true,
        ),
    },
    "rotateNsxtPassword": {
      description: "Rotate the NSX-T Manager password",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["rotateNsxtPassword"],
          "rotateNsxtPassword",
          args,
          true,
        ),
    },
    "listAdminCredentials": {
      description: "List the admin credentials for the private cloud",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listAdminCredentials"],
          "listAdminCredentials",
          args,
          false,
          "secretResult",
        ),
    },
    "getVcfLicense": {
      description: "Get the license for the private cloud",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getVcfLicense"],
          "getVcfLicense",
          args,
          false,
        ),
    },
  },
};
