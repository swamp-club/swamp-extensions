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

// Auto-generated extension model for @swamp/azure/paloaltonetworks-cloudngfw/local-rulestack
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for PaloAltoNetworks.Cloudngfw/localRulestacks.
 *
 * PaloAltoNetworks LocalRulestack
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/PaloAltoNetworks.Cloudngfw/localRulestacks/{localRulestackName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-27-preview",
      "2026-09-25-preview",
      "2026-08-27-preview",
      "2026-07-29-preview",
      "2026-06-01",
      "2026-05-11-preview",
      "2026-01-26-preview",
      "2025-10-08",
      "2025-07-07-preview",
      "2025-05-23",
      "2025-02-06-preview",
      "2024-02-07-preview",
      "2024-01-19-preview",
      "2023-10-10-preview",
      "2023-09-01-preview",
      "2023-09-01",
      "2022-08-29-preview",
      "2022-08-29",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/PaloAltoNetworks.Cloudngfw/localRulestacks/{localRulestackName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-27-preview",
      "2026-09-25-preview",
      "2026-08-27-preview",
      "2026-07-29-preview",
      "2026-06-01",
      "2026-05-11-preview",
      "2026-01-26-preview",
      "2025-10-08",
      "2025-07-07-preview",
      "2025-05-23",
      "2025-02-06-preview",
      "2024-02-07-preview",
      "2024-01-19-preview",
      "2023-10-10-preview",
      "2023-09-01-preview",
      "2023-09-01",
      "2022-08-29-preview",
      "2022-08-29",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/PaloAltoNetworks.Cloudngfw/localRulestacks/{localRulestackName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-27-preview",
      "2026-09-25-preview",
      "2026-08-27-preview",
      "2026-07-29-preview",
      "2026-06-01",
      "2026-05-11-preview",
      "2026-01-26-preview",
      "2025-10-08",
      "2025-07-07-preview",
      "2025-05-23",
      "2025-02-06-preview",
      "2024-02-07-preview",
      "2024-01-19-preview",
      "2023-10-10-preview",
      "2023-09-01-preview",
      "2023-09-01",
      "2022-08-29-preview",
      "2022-08-29",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/PaloAltoNetworks.Cloudngfw/localRulestacks/{localRulestackName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-11-27-preview",
      "2026-09-25-preview",
      "2026-08-27-preview",
      "2026-07-29-preview",
      "2026-06-01",
      "2026-05-11-preview",
      "2026-01-26-preview",
      "2025-10-08",
      "2025-07-07-preview",
      "2025-05-23",
      "2025-02-06-preview",
      "2024-02-07-preview",
      "2024-01-19-preview",
      "2023-10-10-preview",
      "2023-09-01-preview",
      "2023-09-01",
      "2022-08-29-preview",
      "2022-08-29",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/PaloAltoNetworks.Cloudngfw/localRulestacks",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-27-preview",
      "2026-09-25-preview",
      "2026-08-27-preview",
      "2026-07-29-preview",
      "2026-06-01",
      "2026-05-11-preview",
      "2026-01-26-preview",
      "2025-10-08",
      "2025-07-07-preview",
      "2025-05-23",
      "2025-02-06-preview",
      "2024-02-07-preview",
      "2024-01-19-preview",
      "2023-10-10-preview",
      "2023-09-01-preview",
      "2023-09-01",
      "2022-08-29-preview",
      "2022-08-29",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/PaloAltoNetworks.Cloudngfw/localRulestacks",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-27-preview",
      "2026-09-25-preview",
      "2026-08-27-preview",
      "2026-07-29-preview",
      "2026-06-01",
      "2026-05-11-preview",
      "2026-01-26-preview",
      "2025-10-08",
      "2025-07-07-preview",
      "2025-05-23",
      "2025-02-06-preview",
      "2024-02-07-preview",
      "2024-01-19-preview",
      "2023-10-10-preview",
      "2023-09-01-preview",
      "2023-09-01",
      "2022-08-29-preview",
      "2022-08-29",
    ],
  },
  "commit": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/PaloAltoNetworks.Cloudngfw/localRulestacks/{localRulestackName}/commit",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-11-27-preview",
      "2026-09-25-preview",
      "2026-08-27-preview",
      "2026-07-29-preview",
      "2026-06-01",
      "2026-05-11-preview",
      "2026-01-26-preview",
      "2025-10-08",
      "2025-07-07-preview",
      "2025-05-23",
      "2025-02-06-preview",
      "2024-02-07-preview",
      "2024-01-19-preview",
      "2023-10-10-preview",
      "2023-09-01-preview",
      "2023-09-01",
      "2022-08-29-preview",
      "2022-08-29",
    ],
  },
  "getChangeLog": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/PaloAltoNetworks.Cloudngfw/localRulestacks/{localRulestackName}/getChangeLog",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-27-preview",
      "2026-09-25-preview",
      "2026-08-27-preview",
      "2026-07-29-preview",
      "2026-06-01",
      "2026-05-11-preview",
      "2026-01-26-preview",
      "2025-10-08",
      "2025-07-07-preview",
      "2025-05-23",
      "2025-02-06-preview",
      "2024-02-07-preview",
      "2024-01-19-preview",
      "2023-10-10-preview",
      "2023-09-01-preview",
      "2023-09-01",
      "2022-08-29-preview",
      "2022-08-29",
    ],
  },
  "getSupportInfo": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/PaloAltoNetworks.Cloudngfw/localRulestacks/{localRulestackName}/getSupportInfo",
    "lro": false,
    "query": [
      {
        "arg": "email",
        "wire": "email",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-27-preview",
      "2026-09-25-preview",
      "2026-08-27-preview",
      "2026-07-29-preview",
      "2026-06-01",
      "2026-05-11-preview",
      "2026-01-26-preview",
      "2025-10-08",
      "2025-07-07-preview",
      "2025-05-23",
      "2025-02-06-preview",
      "2024-02-07-preview",
      "2024-01-19-preview",
      "2023-10-10-preview",
      "2023-09-01-preview",
      "2023-09-01",
      "2022-08-29-preview",
      "2022-08-29",
    ],
  },
  "listAdvancedSecurityObjects": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/PaloAltoNetworks.Cloudngfw/localRulestacks/{localRulestackName}/listAdvancedSecurityObjects",
    "lro": false,
    "query": [
      {
        "arg": "skip",
        "wire": "skip",
      },
      {
        "arg": "top",
        "wire": "top",
      },
      {
        "arg": "type",
        "wire": "type",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-27-preview",
      "2026-09-25-preview",
      "2026-08-27-preview",
      "2026-07-29-preview",
      "2026-06-01",
      "2026-05-11-preview",
      "2026-01-26-preview",
      "2025-10-08",
      "2025-07-07-preview",
      "2025-05-23",
      "2025-02-06-preview",
      "2024-02-07-preview",
      "2024-01-19-preview",
      "2023-10-10-preview",
      "2023-09-01-preview",
      "2023-09-01",
      "2022-08-29-preview",
      "2022-08-29",
    ],
  },
  "listAppIds": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/PaloAltoNetworks.Cloudngfw/localRulestacks/{localRulestackName}/listAppIds",
    "lro": false,
    "query": [
      {
        "arg": "appIdVersion",
        "wire": "appIdVersion",
      },
      {
        "arg": "appPrefix",
        "wire": "appPrefix",
      },
      {
        "arg": "skip",
        "wire": "skip",
      },
      {
        "arg": "top",
        "wire": "top",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-27-preview",
      "2026-09-25-preview",
      "2026-08-27-preview",
      "2026-07-29-preview",
      "2026-06-01",
      "2026-05-11-preview",
      "2026-01-26-preview",
      "2025-10-08",
      "2025-07-07-preview",
      "2025-05-23",
      "2025-02-06-preview",
      "2024-02-07-preview",
      "2024-01-19-preview",
      "2023-10-10-preview",
      "2023-09-01-preview",
      "2023-09-01",
      "2022-08-29-preview",
      "2022-08-29",
    ],
  },
  "listCountries": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/PaloAltoNetworks.Cloudngfw/localRulestacks/{localRulestackName}/listCountries",
    "lro": false,
    "query": [
      {
        "arg": "skip",
        "wire": "skip",
      },
      {
        "arg": "top",
        "wire": "top",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-27-preview",
      "2026-09-25-preview",
      "2026-08-27-preview",
      "2026-07-29-preview",
      "2026-06-01",
      "2026-05-11-preview",
      "2026-01-26-preview",
      "2025-10-08",
      "2025-07-07-preview",
      "2025-05-23",
      "2025-02-06-preview",
      "2024-02-07-preview",
      "2024-01-19-preview",
      "2023-10-10-preview",
      "2023-09-01-preview",
      "2023-09-01",
      "2022-08-29-preview",
      "2022-08-29",
    ],
  },
  "listFirewalls": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/PaloAltoNetworks.Cloudngfw/localRulestacks/{localRulestackName}/listFirewalls",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-27-preview",
      "2026-09-25-preview",
      "2026-08-27-preview",
      "2026-07-29-preview",
      "2026-06-01",
      "2026-05-11-preview",
      "2026-01-26-preview",
      "2025-10-08",
      "2025-07-07-preview",
      "2025-05-23",
      "2025-02-06-preview",
      "2024-02-07-preview",
      "2024-01-19-preview",
      "2023-10-10-preview",
      "2023-09-01-preview",
      "2023-09-01",
      "2022-08-29-preview",
      "2022-08-29",
    ],
  },
  "listPredefinedUrlCategories": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/PaloAltoNetworks.Cloudngfw/localRulestacks/{localRulestackName}/listPredefinedUrlCategories",
    "lro": false,
    "query": [
      {
        "arg": "skip",
        "wire": "skip",
      },
      {
        "arg": "top",
        "wire": "top",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-27-preview",
      "2026-09-25-preview",
      "2026-08-27-preview",
      "2026-07-29-preview",
      "2026-06-01",
      "2026-05-11-preview",
      "2026-01-26-preview",
      "2025-10-08",
      "2025-07-07-preview",
      "2025-05-23",
      "2025-02-06-preview",
      "2024-02-07-preview",
      "2024-01-19-preview",
      "2023-10-10-preview",
      "2023-09-01-preview",
      "2023-09-01",
      "2022-08-29-preview",
      "2022-08-29",
    ],
  },
  "listSecurityServices": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/PaloAltoNetworks.Cloudngfw/localRulestacks/{localRulestackName}/listSecurityServices",
    "lro": false,
    "query": [
      {
        "arg": "skip",
        "wire": "skip",
      },
      {
        "arg": "top",
        "wire": "top",
      },
      {
        "arg": "type",
        "wire": "type",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-27-preview",
      "2026-09-25-preview",
      "2026-08-27-preview",
      "2026-07-29-preview",
      "2026-06-01",
      "2026-05-11-preview",
      "2026-01-26-preview",
      "2025-10-08",
      "2025-07-07-preview",
      "2025-05-23",
      "2025-02-06-preview",
      "2024-02-07-preview",
      "2024-01-19-preview",
      "2023-10-10-preview",
      "2023-09-01-preview",
      "2023-09-01",
      "2022-08-29-preview",
      "2022-08-29",
    ],
  },
  "revert": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/PaloAltoNetworks.Cloudngfw/localRulestacks/{localRulestackName}/revert",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-11-27-preview",
      "2026-09-25-preview",
      "2026-08-27-preview",
      "2026-07-29-preview",
      "2026-06-01",
      "2026-05-11-preview",
      "2026-01-26-preview",
      "2025-10-08",
      "2025-07-07-preview",
      "2025-05-23",
      "2025-02-06-preview",
      "2024-02-07-preview",
      "2024-01-19-preview",
      "2023-10-10-preview",
      "2023-09-01-preview",
      "2023-09-01",
      "2022-08-29-preview",
      "2022-08-29",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "PaloAltoNetworks.Cloudngfw",
    "resourceType": "localRulestacks",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/PaloAltoNetworks.Cloudngfw/localRulestacks/{localRulestackName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "localRulestackName": "name",
    },
    "knownApiVersions": [
      "2026-11-27-preview",
      "2026-09-25-preview",
      "2026-08-27-preview",
      "2026-07-29-preview",
      "2026-06-01",
      "2026-05-11-preview",
      "2026-01-26-preview",
      "2025-10-08",
      "2025-07-07-preview",
      "2025-05-23",
      "2025-02-06-preview",
      "2024-02-07-preview",
      "2024-01-19-preview",
      "2023-10-10-preview",
      "2023-09-01-preview",
      "2023-09-01",
      "2022-08-29-preview",
      "2022-08-29",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-10-08",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const SecurityServicesInput = z.object({
  "vulnerabilityProfile": z.string().describe("IPs Vulnerability Profile Data")
    .nullish(),
  "antiSpywareProfile": z.string().describe("Anti spyware Profile data")
    .nullish(),
  "antiVirusProfile": z.string().describe("anti virus profile data").nullish(),
  "urlFilteringProfile": z.string().describe("URL filtering profile data")
    .nullish(),
  "fileBlockingProfile": z.string().describe("File blocking profile data")
    .nullish(),
  "dnsSubscription": z.string().describe("DNS Subscription profile data")
    .nullish(),
  "outboundUnTrustCertificate": z.string().describe(
    "Untrusted Egress Decryption profile data",
  ).nullish(),
  "outboundTrustCertificate": z.string().describe(
    "Trusted Egress Decryption profile data",
  ).nullish(),
});

const AzureResourceManagerUserAssignedIdentityInput = z.object({
  "clientId": z.string().describe(
    "The active directory client identifier for this principal.",
  ).nullish(),
  "principalId": z.string().describe(
    "The active directory identifier for this principal.",
  ).nullish(),
});

const AzureResourceManagerManagedIdentityPropertiesInput = z.object({
  "type": z.string().describe(
    "The type of managed identity assigned to this resource. Known values: None, SystemAssigned, UserAssigned, SystemAssigned,UserAssigned.",
  ),
  "userAssignedIdentities": z.record(
    z.string(),
    AzureResourceManagerUserAssignedIdentityInput.nullable(),
  ).describe("The identities assigned to this resource by the user.").nullish(),
});

const SecurityServicesCreate: z.ZodType = z.object({
  "vulnerabilityProfile": z.string().nullish(),
  "antiSpywareProfile": z.string().nullish(),
  "antiVirusProfile": z.string().nullish(),
  "urlFilteringProfile": z.string().nullish(),
  "fileBlockingProfile": z.string().nullish(),
  "dnsSubscription": z.string().nullish(),
  "outboundUnTrustCertificate": z.string().nullish(),
  "outboundTrustCertificate": z.string().nullish(),
});

const RulestackPropertiesCreate: z.ZodType = z.object({
  "panEtag": z.string().nullish(),
  "panLocation": z.string().nullish(),
  "scope": z.string().nullish(),
  "associatedSubscriptions": z.array(z.string()).nullish(),
  "description": z.string().nullish(),
  "defaultMode": z.string().nullish(),
  "minAppIdVersion": z.string().nullish(),
  "securityServices": SecurityServicesCreate.nullish(),
});

const AzureResourceManagerUserAssignedIdentityCreate: z.ZodType = z.object({
  "clientId": z.string().nullish(),
  "principalId": z.string().nullish(),
});

const AzureResourceManagerManagedIdentityPropertiesCreate: z.ZodType = z.object(
  {
    "type": z.string().nullish(),
    "userAssignedIdentities": z.record(
      z.string(),
      AzureResourceManagerUserAssignedIdentityCreate.nullable(),
    ).nullish(),
  },
);

const AzureResourceManagerUserAssignedIdentityUpdate: z.ZodType = z.object({
  "clientId": z.string().nullish(),
  "principalId": z.string().nullish(),
});

const AzureResourceManagerManagedIdentityPropertiesUpdate: z.ZodType = z.object(
  {
    "type": z.string().nullish(),
    "userAssignedIdentities": z.record(
      z.string(),
      AzureResourceManagerUserAssignedIdentityUpdate.nullable(),
    ).nullish(),
  },
);

const SecurityServicesUpdate: z.ZodType = z.object({
  "vulnerabilityProfile": z.string().nullish(),
  "antiSpywareProfile": z.string().nullish(),
  "antiVirusProfile": z.string().nullish(),
  "urlFilteringProfile": z.string().nullish(),
  "fileBlockingProfile": z.string().nullish(),
  "dnsSubscription": z.string().nullish(),
  "outboundUnTrustCertificate": z.string().nullish(),
  "outboundTrustCertificate": z.string().nullish(),
});

const LocalRulestackResourceUpdatePropertiesUpdate: z.ZodType = z.object({
  "panEtag": z.string().nullish(),
  "panLocation": z.string().nullish(),
  "scope": z.string().nullish(),
  "associatedSubscriptions": z.array(z.string()).nullish(),
  "description": z.string().nullish(),
  "defaultMode": z.string().nullish(),
  "minAppIdVersion": z.string().nullish(),
  "securityServices": SecurityServicesUpdate.nullish(),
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

const SecurityServices = z.looseObject({
  "vulnerabilityProfile": z.string().describe("IPs Vulnerability Profile Data")
    .nullish(),
  "antiSpywareProfile": z.string().describe("Anti spyware Profile data")
    .nullish(),
  "antiVirusProfile": z.string().describe("anti virus profile data").nullish(),
  "urlFilteringProfile": z.string().describe("URL filtering profile data")
    .nullish(),
  "fileBlockingProfile": z.string().describe("File blocking profile data")
    .nullish(),
  "dnsSubscription": z.string().describe("DNS Subscription profile data")
    .nullish(),
  "outboundUnTrustCertificate": z.string().describe(
    "Untrusted Egress Decryption profile data",
  ).nullish(),
  "outboundTrustCertificate": z.string().describe(
    "Trusted Egress Decryption profile data",
  ).nullish(),
});

const RulestackProperties = z.looseObject({
  "panEtag": z.string().describe("PanEtag info").nullish(),
  "panLocation": z.string().describe(
    "Rulestack Location, Required for GlobalRulestacks, Not for LocalRulestacks",
  ).nullish(),
  "scope": z.string().describe("Rulestack Type").nullish(),
  "associatedSubscriptions": z.array(z.string()).describe(
    "subscription scope of global rulestack",
  ).nullish(),
  "description": z.string().describe("rulestack description").nullish(),
  "defaultMode": z.string().describe("Mode for default rules creation")
    .nullish(),
  "minAppIdVersion": z.string().describe("minimum version").nullish(),
  "provisioningState": z.string().describe(
    "Provisioning state of the resource.",
  ).nullish(),
  "securityServices": SecurityServices.describe("Security Profile").nullish(),
});

const AzureResourceManagerUserAssignedIdentity = z.looseObject({
  "clientId": z.string().describe(
    "The active directory client identifier for this principal.",
  ).nullish(),
  "principalId": z.string().describe(
    "The active directory identifier for this principal.",
  ).nullish(),
});

const AzureResourceManagerManagedIdentityProperties = z.looseObject({
  "tenantId": z.string().describe(
    "The Active Directory tenant id of the principal.",
  ).nullish(),
  "principalId": z.string().describe(
    "The active directory identifier of this principal.",
  ).nullish(),
  "type": z.string().describe(
    "The type of managed identity assigned to this resource.",
  ).nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    AzureResourceManagerUserAssignedIdentity.nullable(),
  ).describe("The identities assigned to this resource by the user.").nullish(),
});

const LocalRulestackResource = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("LocalRulestack resource name").nullish(),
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
  "properties": RulestackProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
  "identity": AzureResourceManagerManagedIdentityProperties.describe(
    "The managed service identities assigned to this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": RulestackPropertiesCreate.nullish(),
  "identity": AzureResourceManagerManagedIdentityPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "identity": AzureResourceManagerManagedIdentityPropertiesUpdate.nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": LocalRulestackResourceUpdatePropertiesUpdate.nullish(),
});

const REQUIRED: string[] = ["location", "properties"];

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
    "Name of the local-rulestack (path parameter localRulestackName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": z.object({
    "panEtag": z.string().describe("PanEtag info").nullish(),
    "panLocation": z.string().describe(
      "Rulestack Location, Required for GlobalRulestacks, Not for LocalRulestacks",
    ).nullish(),
    "scope": z.string().describe("Rulestack Type Known values: LOCAL, GLOBAL.")
      .nullish(),
    "associatedSubscriptions": z.array(z.string()).describe(
      "subscription scope of global rulestack",
    ).nullish(),
    "description": z.string().describe("rulestack description").nullish(),
    "defaultMode": z.string().describe(
      "Mode for default rules creation Known values: IPS, FIREWALL, NONE.",
    ).nullish(),
    "minAppIdVersion": z.string().describe("minimum version").nullish(),
    "securityServices": SecurityServicesInput.describe("Security Profile")
      .nullish(),
  }).describe(
    "The resource-specific properties for this resource. Set at create; cannot change.",
  ).nullish(),
  "identity": AzureResourceManagerManagedIdentityPropertiesInput.describe(
    "The managed service identities assigned to this resource.",
  ).nullish(),
});

/** Swamp extension model for PaloAltoNetworks.Cloudngfw/localRulestacks. Registered at `@swamp/azure/paloaltonetworks-cloudngfw/local-rulestack`. */
export const model = {
  type: "@swamp/azure/paloaltonetworks-cloudngfw/local-rulestack",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, name, tags, location, properties, identity",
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
        "PaloAltoNetworks.Cloudngfw/localRulestacks as last read from Azure",
      schema: LocalRulestackResource,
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
      description: "A local-rulestack found by list, named from its ARM ID",
      schema: LocalRulestackResource,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the local-rulestack, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a LocalRulestackResource",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the local-rulestack is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update a LocalRulestackResource",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete a LocalRulestackResource",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List local-rulestack resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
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
    "commit": {
      description: "Commit rulestack configuration",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["commit"], "commit", args, true),
    },
    "getChangeLog": {
      description: "Get changelog",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getChangeLog"],
          "getChangeLog",
          args,
          false,
        ),
    },
    "getSupportInfo": {
      description: "support info for rulestack.",
      arguments: z.object({
        "email": z.string().describe(
          "email address on behalf of which this API called",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getSupportInfo"],
          "getSupportInfo",
          args,
          false,
        ),
    },
    "listAdvancedSecurityObjects": {
      description: "Get the list of advanced security objects",
      arguments: z.object({
        "skip": z.string().optional(),
        "top": z.number().int().optional(),
        "type": z.string().describe("Known values: urlCustom, feeds."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listAdvancedSecurityObjects"],
          "listAdvancedSecurityObjects",
          args,
          false,
        ),
    },
    "listAppIds": {
      description: "List of AppIds for LocalRulestack ApiVersion",
      arguments: z.object({
        "appIdVersion": z.string().optional(),
        "appPrefix": z.string().optional(),
        "skip": z.string().optional(),
        "top": z.number().int().optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listAppIds"],
          "listAppIds",
          args,
          false,
        ),
    },
    "listCountries": {
      description: "List of countries for Rulestack",
      arguments: z.object({
        "skip": z.string().optional(),
        "top": z.number().int().optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listCountries"],
          "listCountries",
          args,
          false,
        ),
    },
    "listFirewalls": {
      description: "List of Firewalls associated with Rulestack",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listFirewalls"],
          "listFirewalls",
          args,
          false,
        ),
    },
    "listPredefinedUrlCategories": {
      description: "List predefined URL categories for rulestack",
      arguments: z.object({
        "skip": z.string().optional(),
        "top": z.number().int().optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listPredefinedUrlCategories"],
          "listPredefinedUrlCategories",
          args,
          false,
        ),
    },
    "listSecurityServices": {
      description: "List the security services for rulestack",
      arguments: z.object({
        "skip": z.string().optional(),
        "top": z.number().int().optional(),
        "type": z.string().describe(
          "Known values: antiSpyware, antiVirus, ipsVulnerability, urlFiltering, fileBlocking, dnsSubscription.",
        ),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listSecurityServices"],
          "listSecurityServices",
          args,
          false,
        ),
    },
    "revert": {
      description: "Revert rulestack configuration",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["revert"], "revert", args, true),
    },
  },
};
