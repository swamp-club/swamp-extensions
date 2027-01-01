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

// Auto-generated extension model for @swamp/azure/notificationhubs/namespace
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.NotificationHubs/namespaces.
 *
 * Notification Hubs Namespace Resource.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NotificationHubs/namespaces/{namespaceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-10-01-preview",
      "2023-09-01",
      "2023-01-01-preview",
      "2017-04-01",
      "2016-03-01",
      "2014-09-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NotificationHubs/namespaces/{namespaceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-10-01-preview",
      "2023-09-01",
      "2023-01-01-preview",
      "2017-04-01",
      "2016-03-01",
      "2014-09-01",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NotificationHubs/namespaces/{namespaceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-10-01-preview",
      "2023-09-01",
      "2023-01-01-preview",
      "2017-04-01",
      "2016-03-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NotificationHubs/namespaces/{namespaceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2023-10-01-preview",
      "2023-09-01",
      "2023-01-01-preview",
      "2017-04-01",
      "2016-03-01",
      "2014-09-01",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NotificationHubs/namespaces",
    "lro": false,
    "query": [
      {
        "arg": "$skipToken",
        "wire": "$skipToken",
      },
      {
        "arg": "$top",
        "wire": "$top",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-10-01-preview",
      "2023-09-01",
      "2023-01-01-preview",
      "2017-04-01",
      "2016-03-01",
      "2014-09-01",
    ],
  },
  "list:listAll": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.NotificationHubs/namespaces",
    "lro": false,
    "query": [
      {
        "arg": "$skipToken",
        "wire": "$skipToken",
      },
      {
        "arg": "$top",
        "wire": "$top",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-10-01-preview",
      "2023-09-01",
      "2023-01-01-preview",
      "2017-04-01",
      "2016-03-01",
      "2014-09-01",
    ],
  },
  "checkNotificationHubAvailability": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NotificationHubs/namespaces/{namespaceName}/checkNotificationHubAvailability",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "nameArg",
        "wire": "name",
      },
      {
        "arg": "locationArg",
        "wire": "location",
      },
      {
        "arg": "tagsArg",
        "wire": "tags",
      },
      {
        "arg": "isAvailiable",
        "wire": "isAvailiable",
      },
      {
        "arg": "skuArg",
        "wire": "sku",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-10-01-preview",
      "2023-09-01",
      "2023-01-01-preview",
      "2017-04-01",
      "2016-03-01",
      "2014-09-01",
    ],
  },
  "getPnsCredentials": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NotificationHubs/namespaces/{namespaceName}/pnsCredentials",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-10-01-preview",
      "2023-09-01",
      "2023-01-01-preview",
    ],
  },
  "listAuthorizationRules": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NotificationHubs/namespaces/{namespaceName}/AuthorizationRules",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2014-09-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.NotificationHubs",
    "resourceType": "namespaces",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NotificationHubs/namespaces/{namespaceName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "namespaceName": "name",
    },
    "knownApiVersions": [
      "2023-10-01-preview",
      "2023-09-01",
      "2023-01-01-preview",
      "2017-04-01",
      "2016-03-01",
      "2014-09-01",
    ],
    "fieldVersions": [
      [
        "name",
        "2023-10-01-preview",
        null,
      ],
      [
        "properties.replicationRegion",
        "2023-09-01",
        null,
      ],
      [
        "properties.zoneRedundancy",
        "2023-09-01",
        null,
      ],
      [
        "properties.networkAcls",
        "2023-09-01",
        null,
      ],
      [
        "properties.networkAcls.ipRules",
        "2023-09-01",
        null,
      ],
      [
        "properties.networkAcls.ipRules[].ipMask",
        "2023-09-01",
        null,
      ],
      [
        "properties.networkAcls.ipRules[].rights",
        "2023-09-01",
        null,
      ],
      [
        "properties.networkAcls.publicNetworkRule",
        "2023-09-01",
        null,
      ],
      [
        "properties.networkAcls.publicNetworkRule.rights",
        "2023-09-01",
        null,
      ],
      [
        "properties.pnsCredentials",
        "2023-09-01",
        null,
      ],
      [
        "properties.pnsCredentials.admCredential",
        "2023-09-01",
        null,
      ],
      [
        "properties.pnsCredentials.admCredential.properties",
        "2023-09-01",
        null,
      ],
      [
        "properties.pnsCredentials.admCredential.properties.clientId",
        "2023-09-01",
        null,
      ],
      [
        "properties.pnsCredentials.admCredential.properties.clientSecret",
        "2023-09-01",
        null,
      ],
      [
        "properties.pnsCredentials.admCredential.properties.authTokenUrl",
        "2023-09-01",
        null,
      ],
      [
        "properties.pnsCredentials.apnsCredential",
        "2023-09-01",
        null,
      ],
      [
        "properties.pnsCredentials.apnsCredential.properties",
        "2023-09-01",
        null,
      ],
      [
        "properties.pnsCredentials.apnsCredential.properties.apnsCertificate",
        "2023-09-01",
        null,
      ],
      [
        "properties.pnsCredentials.apnsCredential.properties.certificateKey",
        "2023-09-01",
        null,
      ],
      [
        "properties.pnsCredentials.apnsCredential.properties.endpoint",
        "2023-09-01",
        null,
      ],
      [
        "properties.pnsCredentials.apnsCredential.properties.thumbprint",
        "2023-09-01",
        null,
      ],
      [
        "properties.pnsCredentials.apnsCredential.properties.keyId",
        "2023-09-01",
        null,
      ],
      [
        "properties.pnsCredentials.apnsCredential.properties.appName",
        "2023-09-01",
        null,
      ],
      [
        "properties.pnsCredentials.apnsCredential.properties.appId",
        "2023-09-01",
        null,
      ],
      [
        "properties.pnsCredentials.apnsCredential.properties.token",
        "2023-09-01",
        null,
      ],
      [
        "properties.pnsCredentials.baiduCredential",
        "2023-09-01",
        null,
      ],
      [
        "properties.pnsCredentials.baiduCredential.properties",
        "2023-09-01",
        null,
      ],
      [
        "properties.pnsCredentials.baiduCredential.properties.baiduApiKey",
        "2023-09-01",
        null,
      ],
      [
        "properties.pnsCredentials.baiduCredential.properties.baiduEndPoint",
        "2023-09-01",
        null,
      ],
      [
        "properties.pnsCredentials.baiduCredential.properties.baiduSecretKey",
        "2023-09-01",
        null,
      ],
      [
        "properties.pnsCredentials.browserCredential",
        "2023-09-01",
        null,
      ],
      [
        "properties.pnsCredentials.browserCredential.properties",
        "2023-09-01",
        null,
      ],
      [
        "properties.pnsCredentials.browserCredential.properties.subject",
        "2023-09-01",
        null,
      ],
      [
        "properties.pnsCredentials.browserCredential.properties.vapidPrivateKey",
        "2023-09-01",
        null,
      ],
      [
        "properties.pnsCredentials.browserCredential.properties.vapidPublicKey",
        "2023-09-01",
        null,
      ],
      [
        "properties.pnsCredentials.gcmCredential",
        "2023-09-01",
        null,
      ],
      [
        "properties.pnsCredentials.gcmCredential.properties",
        "2023-09-01",
        null,
      ],
      [
        "properties.pnsCredentials.gcmCredential.properties.gcmEndpoint",
        "2023-09-01",
        null,
      ],
      [
        "properties.pnsCredentials.gcmCredential.properties.googleApiKey",
        "2023-09-01",
        null,
      ],
      [
        "properties.pnsCredentials.mpnsCredential",
        "2023-09-01",
        null,
      ],
      [
        "properties.pnsCredentials.mpnsCredential.properties",
        "2023-09-01",
        null,
      ],
      [
        "properties.pnsCredentials.mpnsCredential.properties.mpnsCertificate",
        "2023-09-01",
        null,
      ],
      [
        "properties.pnsCredentials.mpnsCredential.properties.certificateKey",
        "2023-09-01",
        null,
      ],
      [
        "properties.pnsCredentials.mpnsCredential.properties.thumbprint",
        "2023-09-01",
        null,
      ],
      [
        "properties.pnsCredentials.wnsCredential",
        "2023-09-01",
        null,
      ],
      [
        "properties.pnsCredentials.wnsCredential.properties",
        "2023-09-01",
        null,
      ],
      [
        "properties.pnsCredentials.wnsCredential.properties.packageSid",
        "2023-09-01",
        null,
      ],
      [
        "properties.pnsCredentials.wnsCredential.properties.secretKey",
        "2023-09-01",
        null,
      ],
      [
        "properties.pnsCredentials.wnsCredential.properties.windowsLiveEndpoint",
        "2023-09-01",
        null,
      ],
      [
        "properties.pnsCredentials.wnsCredential.properties.certificateKey",
        "2023-09-01",
        null,
      ],
      [
        "properties.pnsCredentials.wnsCredential.properties.wnsCertificate",
        "2023-09-01",
        null,
      ],
      [
        "properties.pnsCredentials.xiaomiCredential",
        "2023-09-01",
        null,
      ],
      [
        "properties.pnsCredentials.xiaomiCredential.properties",
        "2023-09-01",
        null,
      ],
      [
        "properties.pnsCredentials.xiaomiCredential.properties.appSecret",
        "2023-09-01",
        null,
      ],
      [
        "properties.pnsCredentials.xiaomiCredential.properties.endpoint",
        "2023-09-01",
        null,
      ],
      [
        "properties.pnsCredentials.fcmV1Credential",
        "2023-10-01-preview",
        null,
      ],
      [
        "properties.pnsCredentials.fcmV1Credential.properties",
        "2023-10-01-preview",
        null,
      ],
      [
        "properties.pnsCredentials.fcmV1Credential.properties.clientEmail",
        "2023-10-01-preview",
        null,
      ],
      [
        "properties.pnsCredentials.fcmV1Credential.properties.privateKey",
        "2023-10-01-preview",
        null,
      ],
      [
        "properties.pnsCredentials.fcmV1Credential.properties.projectId",
        "2023-10-01-preview",
        null,
      ],
      [
        "properties.dataCenter",
        "2017-04-01",
        null,
      ],
      [
        "properties.publicNetworkAccess",
        "2023-09-01",
        null,
      ],
      [
        "sku",
        "2016-03-01",
        null,
      ],
      [
        "sku.name",
        "2016-03-01",
        null,
      ],
      [
        "sku.tier",
        "2016-03-01",
        null,
      ],
      [
        "sku.size",
        "2016-03-01",
        null,
      ],
      [
        "sku.family",
        "2016-03-01",
        null,
      ],
      [
        "sku.capacity",
        "2016-03-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const IpRuleInput = z.object({
  "ipMask": z.string().describe("IP mask."),
  "rights": z.array(z.string()).describe("List of access rights."),
});

const PublicInternetAuthorizationRuleInput = z.object({
  "rights": z.array(z.string()).describe("List of access rights."),
});

const NetworkAclsInput = z.object({
  "ipRules": z.array(IpRuleInput).describe("List of IP rules.").nullish(),
  "publicNetworkRule": PublicInternetAuthorizationRuleInput.describe(
    "A default (public Internet) network authorization rule, which contains rights if no other network rule matches.",
  ).nullish(),
});

const AdmCredentialPropertiesInput = z.object({
  "clientId": z.string().meta({ sensitive: true }).describe(
    "Gets or sets the client identifier.",
  ),
  "clientSecret": z.string().meta({ sensitive: true }).describe(
    "Gets or sets the credential secret access key.",
  ),
  "authTokenUrl": z.string().meta({ sensitive: true }).describe(
    "Gets or sets the URL of the authorization token.",
  ),
});

const AdmCredentialInput = z.object({
  "properties": AdmCredentialPropertiesInput.describe(
    "Description of a NotificationHub AdmCredential.",
  ),
});

const ApnsCredentialPropertiesInput = z.object({
  "apnsCertificate": z.string().meta({ sensitive: true }).describe(
    "Gets or sets the APNS certificate.",
  ).nullish(),
  "certificateKey": z.string().meta({ sensitive: true }).describe(
    "Gets or sets the certificate key.",
  ).nullish(),
  "endpoint": z.string().meta({ sensitive: true }).describe(
    "Gets or sets the endpoint of this credential.",
  ),
  "thumbprint": z.string().meta({ sensitive: true }).describe(
    "Gets or sets the APNS certificate Thumbprint",
  ).nullish(),
  "keyId": z.string().meta({ sensitive: true }).describe(
    "Gets or sets a 10-character key identifier (kid) key, obtained from\nyour developer account",
  ).nullish(),
  "appName": z.string().meta({ sensitive: true }).describe(
    "Gets or sets the name of the application",
  ).nullish(),
  "appId": z.string().meta({ sensitive: true }).describe(
    "Gets or sets the issuer (iss) registered claim key, whose value is\nyour 10-character Team ID, obtained from your developer account",
  ).nullish(),
  "token": z.string().meta({ sensitive: true }).describe(
    "Gets or sets provider Authentication Token, obtained through your\ndeveloper account",
  ).nullish(),
});

const ApnsCredentialInput = z.object({
  "properties": ApnsCredentialPropertiesInput.describe(
    "Description of a NotificationHub ApnsCredential.",
  ),
});

const BaiduCredentialPropertiesInput = z.object({
  "baiduApiKey": z.string().meta({ sensitive: true }).describe(
    "Gets or sets baidu Api Key.",
  ),
  "baiduEndPoint": z.string().meta({ sensitive: true }).describe(
    "Gets or sets baidu Endpoint.",
  ),
  "baiduSecretKey": z.string().meta({ sensitive: true }).describe(
    "Gets or sets baidu Secret Key",
  ),
});

const BaiduCredentialInput = z.object({
  "properties": BaiduCredentialPropertiesInput.describe(
    "Description of a NotificationHub BaiduCredential.",
  ),
});

const BrowserCredentialPropertiesInput = z.object({
  "subject": z.string().meta({ sensitive: true }).describe(
    "Gets or sets web push subject.",
  ),
  "vapidPrivateKey": z.string().meta({ sensitive: true }).describe(
    "Gets or sets VAPID private key.",
  ),
  "vapidPublicKey": z.string().meta({ sensitive: true }).describe(
    "Gets or sets VAPID public key.",
  ),
});

const BrowserCredentialInput = z.object({
  "properties": BrowserCredentialPropertiesInput.describe(
    "Description of a NotificationHub BrowserCredential.",
  ),
});

const GcmCredentialPropertiesInput = z.object({
  "gcmEndpoint": z.string().meta({ sensitive: true }).describe(
    "Gets or sets the GCM endpoint.",
  ).nullish(),
  "googleApiKey": z.string().meta({ sensitive: true }).describe(
    "Gets or sets the Google API key.",
  ),
});

const GcmCredentialInput = z.object({
  "properties": GcmCredentialPropertiesInput.describe(
    "Description of a NotificationHub GcmCredential.",
  ),
});

const MpnsCredentialPropertiesInput = z.object({
  "mpnsCertificate": z.string().meta({ sensitive: true }).describe(
    "Gets or sets the MPNS certificate.",
  ),
  "certificateKey": z.string().meta({ sensitive: true }).describe(
    "Gets or sets the certificate key for this credential.",
  ),
  "thumbprint": z.string().meta({ sensitive: true }).describe(
    "Gets or sets the MPNS certificate Thumbprint",
  ),
});

const MpnsCredentialInput = z.object({
  "properties": MpnsCredentialPropertiesInput.describe(
    "Description of a NotificationHub MpnsCredential.",
  ),
});

const WnsCredentialPropertiesInput = z.object({
  "packageSid": z.string().meta({ sensitive: true }).describe(
    "Gets or sets the package ID for this credential.",
  ).nullish(),
  "secretKey": z.string().meta({ sensitive: true }).describe(
    "Gets or sets the secret key.",
  ).nullish(),
  "windowsLiveEndpoint": z.string().meta({ sensitive: true }).describe(
    "Gets or sets the Windows Live endpoint.",
  ).nullish(),
  "certificateKey": z.string().meta({ sensitive: true }).describe(
    "Ges or sets the WNS Certificate Key.",
  ).nullish(),
  "wnsCertificate": z.string().meta({ sensitive: true }).describe(
    "Gets or sets the WNS Certificate.",
  ).nullish(),
});

const WnsCredentialInput = z.object({
  "properties": WnsCredentialPropertiesInput.describe(
    "Description of a NotificationHub WnsCredential.",
  ),
});

const XiaomiCredentialPropertiesInput = z.object({
  "appSecret": z.string().meta({ sensitive: true }).describe(
    "Gets or sets app secret.",
  ).nullish(),
  "endpoint": z.string().meta({ sensitive: true }).describe(
    "Gets or sets xiaomi service endpoint.",
  ).nullish(),
});

const XiaomiCredentialInput = z.object({
  "properties": XiaomiCredentialPropertiesInput.describe(
    "Description of a NotificationHub XiaomiCredentialProperties.",
  ),
});

const FcmV1CredentialPropertiesInput = z.object({
  "clientEmail": z.string().meta({ sensitive: true }).describe(
    "Gets or sets client email.",
  ),
  "privateKey": z.string().meta({ sensitive: true }).describe(
    "Gets or sets private key.",
  ),
  "projectId": z.string().meta({ sensitive: true }).describe(
    "Gets or sets project id.",
  ),
});

const FcmV1CredentialInput = z.object({
  "properties": FcmV1CredentialPropertiesInput.describe(
    "Description of a NotificationHub FcmV1Credential.",
  ),
});

const PnsCredentialsInput = z.object({
  "admCredential": AdmCredentialInput.describe(
    "Description of a NotificationHub AdmCredential.",
  ).nullish(),
  "apnsCredential": ApnsCredentialInput.describe(
    "Description of a NotificationHub ApnsCredential.",
  ).nullish(),
  "baiduCredential": BaiduCredentialInput.describe(
    "Description of a NotificationHub BaiduCredential.",
  ).nullish(),
  "browserCredential": BrowserCredentialInput.describe(
    "Description of a NotificationHub BrowserCredential.",
  ).nullish(),
  "gcmCredential": GcmCredentialInput.describe(
    "Description of a NotificationHub GcmCredential.",
  ).nullish(),
  "mpnsCredential": MpnsCredentialInput.describe(
    "Description of a NotificationHub MpnsCredential.",
  ).nullish(),
  "wnsCredential": WnsCredentialInput.describe(
    "Description of a NotificationHub WnsCredential.",
  ).nullish(),
  "xiaomiCredential": XiaomiCredentialInput.describe(
    "Description of a NotificationHub XiaomiCredential.",
  ).nullish(),
  "fcmV1Credential": FcmV1CredentialInput.describe(
    "Description of a NotificationHub FcmV1Credential.",
  ).nullish(),
});

const NamespacePropertiesInput = z.object({
  "provisioningState": z.string().describe(
    "Defines values for OperationProvisioningState. Known values: Unknown, InProgress, Succeeded, Failed, Canceled, Pending, Disabled.",
  ).nullish(),
  "status": z.string().describe(
    "Namespace status. Known values: Created, Creating, Suspended, Deleting.",
  ).nullish(),
  "namespaceType": z.string().describe(
    "Defines values for NamespaceType. Known values: Messaging, NotificationHub.",
  ).nullish(),
  "replicationRegion": z.string().describe(
    "Allowed replication region Known values: Default, WestUs2, NorthEurope, AustraliaEast, BrazilSouth, SouthEastAsia, SouthAfricaNorth, None.",
  ).nullish(),
  "zoneRedundancy": z.string().describe(
    "Namespace SKU name. Known values: Disabled, Enabled. Set at create; cannot change.",
  ).nullish(),
  "networkAcls": NetworkAclsInput.describe(
    "A collection of network authorization rules.",
  ).nullish(),
  "pnsCredentials": PnsCredentialsInput.describe(
    "Collection of Notification Hub or Notification Hub Namespace PNS credentials.",
  ).nullish(),
  "scaleUnit": z.string().describe(
    "Gets or sets scaleUnit where the namespace gets created Set at create; cannot change.",
  ).nullish(),
  "dataCenter": z.string().describe("Deprecated.").nullish(),
  "publicNetworkAccess": z.string().describe(
    "Type of public network access. Known values: Enabled, Disabled.",
  ).nullish(),
});

const SkuInput = z.object({
  "name": z.string().describe(
    "Namespace SKU name. Known values: Free, Basic, Standard.",
  ),
  "tier": z.string().describe("Gets or sets the tier of particular sku")
    .nullish(),
  "size": z.string().describe("Gets or sets the Sku size").nullish(),
  "family": z.string().describe("Gets or sets the Sku Family").nullish(),
  "capacity": z.number().int().describe(
    "Gets or sets the capacity of the resource",
  ).nullish(),
});

const IpRuleCreate: z.ZodType = z.object({
  "ipMask": z.string().nullish(),
  "rights": z.array(z.string()).nullish(),
});

const PublicInternetAuthorizationRuleCreate: z.ZodType = z.object({
  "rights": z.array(z.string()).nullish(),
});

const NetworkAclsCreate: z.ZodType = z.object({
  "ipRules": z.array(IpRuleCreate).nullish(),
  "publicNetworkRule": PublicInternetAuthorizationRuleCreate.nullish(),
});

const AdmCredentialPropertiesCreate: z.ZodType = z.object({
  "clientId": z.string().nullish(),
  "clientSecret": z.string().nullish(),
  "authTokenUrl": z.string().nullish(),
});

const AdmCredentialCreate: z.ZodType = z.object({
  "properties": AdmCredentialPropertiesCreate.nullish(),
});

const ApnsCredentialPropertiesCreate: z.ZodType = z.object({
  "apnsCertificate": z.string().nullish(),
  "certificateKey": z.string().nullish(),
  "endpoint": z.string().nullish(),
  "thumbprint": z.string().nullish(),
  "keyId": z.string().nullish(),
  "appName": z.string().nullish(),
  "appId": z.string().nullish(),
  "token": z.string().nullish(),
});

const ApnsCredentialCreate: z.ZodType = z.object({
  "properties": ApnsCredentialPropertiesCreate.nullish(),
});

const BaiduCredentialPropertiesCreate: z.ZodType = z.object({
  "baiduApiKey": z.string().nullish(),
  "baiduEndPoint": z.string().nullish(),
  "baiduSecretKey": z.string().nullish(),
});

const BaiduCredentialCreate: z.ZodType = z.object({
  "properties": BaiduCredentialPropertiesCreate.nullish(),
});

const BrowserCredentialPropertiesCreate: z.ZodType = z.object({
  "subject": z.string().nullish(),
  "vapidPrivateKey": z.string().nullish(),
  "vapidPublicKey": z.string().nullish(),
});

const BrowserCredentialCreate: z.ZodType = z.object({
  "properties": BrowserCredentialPropertiesCreate.nullish(),
});

const GcmCredentialPropertiesCreate: z.ZodType = z.object({
  "gcmEndpoint": z.string().nullish(),
  "googleApiKey": z.string().nullish(),
});

const GcmCredentialCreate: z.ZodType = z.object({
  "properties": GcmCredentialPropertiesCreate.nullish(),
});

const MpnsCredentialPropertiesCreate: z.ZodType = z.object({
  "mpnsCertificate": z.string().nullish(),
  "certificateKey": z.string().nullish(),
  "thumbprint": z.string().nullish(),
});

const MpnsCredentialCreate: z.ZodType = z.object({
  "properties": MpnsCredentialPropertiesCreate.nullish(),
});

const WnsCredentialPropertiesCreate: z.ZodType = z.object({
  "packageSid": z.string().nullish(),
  "secretKey": z.string().nullish(),
  "windowsLiveEndpoint": z.string().nullish(),
  "certificateKey": z.string().nullish(),
  "wnsCertificate": z.string().nullish(),
});

const WnsCredentialCreate: z.ZodType = z.object({
  "properties": WnsCredentialPropertiesCreate.nullish(),
});

const XiaomiCredentialPropertiesCreate: z.ZodType = z.object({
  "appSecret": z.string().nullish(),
  "endpoint": z.string().nullish(),
});

const XiaomiCredentialCreate: z.ZodType = z.object({
  "properties": XiaomiCredentialPropertiesCreate.nullish(),
});

const FcmV1CredentialPropertiesCreate: z.ZodType = z.object({
  "clientEmail": z.string().nullish(),
  "privateKey": z.string().nullish(),
  "projectId": z.string().nullish(),
});

const FcmV1CredentialCreate: z.ZodType = z.object({
  "properties": FcmV1CredentialPropertiesCreate.nullish(),
});

const PnsCredentialsCreate: z.ZodType = z.object({
  "admCredential": AdmCredentialCreate.nullish(),
  "apnsCredential": ApnsCredentialCreate.nullish(),
  "baiduCredential": BaiduCredentialCreate.nullish(),
  "browserCredential": BrowserCredentialCreate.nullish(),
  "gcmCredential": GcmCredentialCreate.nullish(),
  "mpnsCredential": MpnsCredentialCreate.nullish(),
  "wnsCredential": WnsCredentialCreate.nullish(),
  "xiaomiCredential": XiaomiCredentialCreate.nullish(),
  "fcmV1Credential": FcmV1CredentialCreate.nullish(),
});

const NamespacePropertiesCreate: z.ZodType = z.object({
  "provisioningState": z.string().nullish(),
  "status": z.string().nullish(),
  "namespaceType": z.string().nullish(),
  "replicationRegion": z.string().nullish(),
  "zoneRedundancy": z.string().nullish(),
  "networkAcls": NetworkAclsCreate.nullish(),
  "pnsCredentials": PnsCredentialsCreate.nullish(),
  "scaleUnit": z.string().nullish(),
  "dataCenter": z.string().nullish(),
  "publicNetworkAccess": z.string().nullish(),
});

const SkuCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "tier": z.string().nullish(),
  "size": z.string().nullish(),
  "family": z.string().nullish(),
  "capacity": z.number().int().nullish(),
});

const SkuUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "tier": z.string().nullish(),
  "size": z.string().nullish(),
  "family": z.string().nullish(),
  "capacity": z.number().int().nullish(),
});

const IpRuleUpdate: z.ZodType = z.object({
  "ipMask": z.string().nullish(),
  "rights": z.array(z.string()).nullish(),
});

const PublicInternetAuthorizationRuleUpdate: z.ZodType = z.object({
  "rights": z.array(z.string()).nullish(),
});

const NetworkAclsUpdate: z.ZodType = z.object({
  "ipRules": z.array(IpRuleUpdate).nullish(),
  "publicNetworkRule": PublicInternetAuthorizationRuleUpdate.nullish(),
});

const AdmCredentialPropertiesUpdate: z.ZodType = z.object({
  "clientId": z.string().nullish(),
  "clientSecret": z.string().nullish(),
  "authTokenUrl": z.string().nullish(),
});

const AdmCredentialUpdate: z.ZodType = z.object({
  "properties": AdmCredentialPropertiesUpdate.nullish(),
});

const ApnsCredentialPropertiesUpdate: z.ZodType = z.object({
  "apnsCertificate": z.string().nullish(),
  "certificateKey": z.string().nullish(),
  "endpoint": z.string().nullish(),
  "thumbprint": z.string().nullish(),
  "keyId": z.string().nullish(),
  "appName": z.string().nullish(),
  "appId": z.string().nullish(),
  "token": z.string().nullish(),
});

const ApnsCredentialUpdate: z.ZodType = z.object({
  "properties": ApnsCredentialPropertiesUpdate.nullish(),
});

const BaiduCredentialPropertiesUpdate: z.ZodType = z.object({
  "baiduApiKey": z.string().nullish(),
  "baiduEndPoint": z.string().nullish(),
  "baiduSecretKey": z.string().nullish(),
});

const BaiduCredentialUpdate: z.ZodType = z.object({
  "properties": BaiduCredentialPropertiesUpdate.nullish(),
});

const BrowserCredentialPropertiesUpdate: z.ZodType = z.object({
  "subject": z.string().nullish(),
  "vapidPrivateKey": z.string().nullish(),
  "vapidPublicKey": z.string().nullish(),
});

const BrowserCredentialUpdate: z.ZodType = z.object({
  "properties": BrowserCredentialPropertiesUpdate.nullish(),
});

const GcmCredentialPropertiesUpdate: z.ZodType = z.object({
  "gcmEndpoint": z.string().nullish(),
  "googleApiKey": z.string().nullish(),
});

const GcmCredentialUpdate: z.ZodType = z.object({
  "properties": GcmCredentialPropertiesUpdate.nullish(),
});

const MpnsCredentialPropertiesUpdate: z.ZodType = z.object({
  "mpnsCertificate": z.string().nullish(),
  "certificateKey": z.string().nullish(),
  "thumbprint": z.string().nullish(),
});

const MpnsCredentialUpdate: z.ZodType = z.object({
  "properties": MpnsCredentialPropertiesUpdate.nullish(),
});

const WnsCredentialPropertiesUpdate: z.ZodType = z.object({
  "packageSid": z.string().nullish(),
  "secretKey": z.string().nullish(),
  "windowsLiveEndpoint": z.string().nullish(),
  "certificateKey": z.string().nullish(),
  "wnsCertificate": z.string().nullish(),
});

const WnsCredentialUpdate: z.ZodType = z.object({
  "properties": WnsCredentialPropertiesUpdate.nullish(),
});

const XiaomiCredentialPropertiesUpdate: z.ZodType = z.object({
  "appSecret": z.string().nullish(),
  "endpoint": z.string().nullish(),
});

const XiaomiCredentialUpdate: z.ZodType = z.object({
  "properties": XiaomiCredentialPropertiesUpdate.nullish(),
});

const FcmV1CredentialPropertiesUpdate: z.ZodType = z.object({
  "clientEmail": z.string().nullish(),
  "privateKey": z.string().nullish(),
  "projectId": z.string().nullish(),
});

const FcmV1CredentialUpdate: z.ZodType = z.object({
  "properties": FcmV1CredentialPropertiesUpdate.nullish(),
});

const PnsCredentialsUpdate: z.ZodType = z.object({
  "admCredential": AdmCredentialUpdate.nullish(),
  "apnsCredential": ApnsCredentialUpdate.nullish(),
  "baiduCredential": BaiduCredentialUpdate.nullish(),
  "browserCredential": BrowserCredentialUpdate.nullish(),
  "gcmCredential": GcmCredentialUpdate.nullish(),
  "mpnsCredential": MpnsCredentialUpdate.nullish(),
  "wnsCredential": WnsCredentialUpdate.nullish(),
  "xiaomiCredential": XiaomiCredentialUpdate.nullish(),
  "fcmV1Credential": FcmV1CredentialUpdate.nullish(),
});

const NamespacePropertiesUpdate: z.ZodType = z.object({
  "provisioningState": z.string().nullish(),
  "status": z.string().nullish(),
  "namespaceType": z.string().nullish(),
  "replicationRegion": z.string().nullish(),
  "networkAcls": NetworkAclsUpdate.nullish(),
  "pnsCredentials": PnsCredentialsUpdate.nullish(),
  "dataCenter": z.string().nullish(),
  "publicNetworkAccess": z.string().nullish(),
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

const IpRule = z.looseObject({
  "ipMask": z.string().describe("IP mask.").nullish(),
  "rights": z.array(z.string()).describe("List of access rights.").nullish(),
});

const PublicInternetAuthorizationRule = z.looseObject({
  "rights": z.array(z.string()).describe("List of access rights.").nullish(),
});

const NetworkAcls = z.looseObject({
  "ipRules": z.array(IpRule).describe("List of IP rules.").nullish(),
  "publicNetworkRule": PublicInternetAuthorizationRule.describe(
    "A default (public Internet) network authorization rule, which contains rights if no other network rule matches.",
  ).nullish(),
});

const AdmCredentialProperties = z.looseObject({
  "clientId": z.string().meta({ sensitive: true }).describe(
    "Gets or sets the client identifier.",
  ).nullish(),
  "clientSecret": z.string().meta({ sensitive: true }).describe(
    "Gets or sets the credential secret access key.",
  ).nullish(),
  "authTokenUrl": z.string().meta({ sensitive: true }).describe(
    "Gets or sets the URL of the authorization token.",
  ).nullish(),
});

const AdmCredential = z.looseObject({
  "properties": AdmCredentialProperties.describe(
    "Description of a NotificationHub AdmCredential.",
  ).nullish(),
});

const ApnsCredentialProperties = z.looseObject({
  "apnsCertificate": z.string().meta({ sensitive: true }).describe(
    "Gets or sets the APNS certificate.",
  ).nullish(),
  "certificateKey": z.string().meta({ sensitive: true }).describe(
    "Gets or sets the certificate key.",
  ).nullish(),
  "endpoint": z.string().meta({ sensitive: true }).describe(
    "Gets or sets the endpoint of this credential.",
  ).nullish(),
  "thumbprint": z.string().meta({ sensitive: true }).describe(
    "Gets or sets the APNS certificate Thumbprint",
  ).nullish(),
  "keyId": z.string().meta({ sensitive: true }).describe(
    "Gets or sets a 10-character key identifier (kid) key, obtained from\nyour developer account",
  ).nullish(),
  "appName": z.string().meta({ sensitive: true }).describe(
    "Gets or sets the name of the application",
  ).nullish(),
  "appId": z.string().meta({ sensitive: true }).describe(
    "Gets or sets the issuer (iss) registered claim key, whose value is\nyour 10-character Team ID, obtained from your developer account",
  ).nullish(),
  "token": z.string().meta({ sensitive: true }).describe(
    "Gets or sets provider Authentication Token, obtained through your\ndeveloper account",
  ).nullish(),
});

const ApnsCredential = z.looseObject({
  "properties": ApnsCredentialProperties.describe(
    "Description of a NotificationHub ApnsCredential.",
  ).nullish(),
});

const BaiduCredentialProperties = z.looseObject({
  "baiduApiKey": z.string().meta({ sensitive: true }).describe(
    "Gets or sets baidu Api Key.",
  ).nullish(),
  "baiduEndPoint": z.string().meta({ sensitive: true }).describe(
    "Gets or sets baidu Endpoint.",
  ).nullish(),
  "baiduSecretKey": z.string().meta({ sensitive: true }).describe(
    "Gets or sets baidu Secret Key",
  ).nullish(),
});

const BaiduCredential = z.looseObject({
  "properties": BaiduCredentialProperties.describe(
    "Description of a NotificationHub BaiduCredential.",
  ).nullish(),
});

const BrowserCredentialProperties = z.looseObject({
  "subject": z.string().meta({ sensitive: true }).describe(
    "Gets or sets web push subject.",
  ).nullish(),
  "vapidPrivateKey": z.string().meta({ sensitive: true }).describe(
    "Gets or sets VAPID private key.",
  ).nullish(),
  "vapidPublicKey": z.string().meta({ sensitive: true }).describe(
    "Gets or sets VAPID public key.",
  ).nullish(),
});

const BrowserCredential = z.looseObject({
  "properties": BrowserCredentialProperties.describe(
    "Description of a NotificationHub BrowserCredential.",
  ).nullish(),
});

const GcmCredentialProperties = z.looseObject({
  "gcmEndpoint": z.string().meta({ sensitive: true }).describe(
    "Gets or sets the GCM endpoint.",
  ).nullish(),
  "googleApiKey": z.string().meta({ sensitive: true }).describe(
    "Gets or sets the Google API key.",
  ).nullish(),
});

const GcmCredential = z.looseObject({
  "properties": GcmCredentialProperties.describe(
    "Description of a NotificationHub GcmCredential.",
  ).nullish(),
});

const MpnsCredentialProperties = z.looseObject({
  "mpnsCertificate": z.string().meta({ sensitive: true }).describe(
    "Gets or sets the MPNS certificate.",
  ).nullish(),
  "certificateKey": z.string().meta({ sensitive: true }).describe(
    "Gets or sets the certificate key for this credential.",
  ).nullish(),
  "thumbprint": z.string().meta({ sensitive: true }).describe(
    "Gets or sets the MPNS certificate Thumbprint",
  ).nullish(),
});

const MpnsCredential = z.looseObject({
  "properties": MpnsCredentialProperties.describe(
    "Description of a NotificationHub MpnsCredential.",
  ).nullish(),
});

const WnsCredentialProperties = z.looseObject({
  "packageSid": z.string().meta({ sensitive: true }).describe(
    "Gets or sets the package ID for this credential.",
  ).nullish(),
  "secretKey": z.string().meta({ sensitive: true }).describe(
    "Gets or sets the secret key.",
  ).nullish(),
  "windowsLiveEndpoint": z.string().meta({ sensitive: true }).describe(
    "Gets or sets the Windows Live endpoint.",
  ).nullish(),
  "certificateKey": z.string().meta({ sensitive: true }).describe(
    "Ges or sets the WNS Certificate Key.",
  ).nullish(),
  "wnsCertificate": z.string().meta({ sensitive: true }).describe(
    "Gets or sets the WNS Certificate.",
  ).nullish(),
});

const WnsCredential = z.looseObject({
  "properties": WnsCredentialProperties.describe(
    "Description of a NotificationHub WnsCredential.",
  ).nullish(),
});

const XiaomiCredentialProperties = z.looseObject({
  "appSecret": z.string().meta({ sensitive: true }).describe(
    "Gets or sets app secret.",
  ).nullish(),
  "endpoint": z.string().meta({ sensitive: true }).describe(
    "Gets or sets xiaomi service endpoint.",
  ).nullish(),
});

const XiaomiCredential = z.looseObject({
  "properties": XiaomiCredentialProperties.describe(
    "Description of a NotificationHub XiaomiCredentialProperties.",
  ).nullish(),
});

const FcmV1CredentialProperties = z.looseObject({
  "clientEmail": z.string().meta({ sensitive: true }).describe(
    "Gets or sets client email.",
  ).nullish(),
  "privateKey": z.string().meta({ sensitive: true }).describe(
    "Gets or sets private key.",
  ).nullish(),
  "projectId": z.string().meta({ sensitive: true }).describe(
    "Gets or sets project id.",
  ).nullish(),
});

const FcmV1Credential = z.looseObject({
  "properties": FcmV1CredentialProperties.describe(
    "Description of a NotificationHub FcmV1Credential.",
  ).nullish(),
});

const PnsCredentials = z.looseObject({
  "admCredential": AdmCredential.describe(
    "Description of a NotificationHub AdmCredential.",
  ).nullish(),
  "apnsCredential": ApnsCredential.describe(
    "Description of a NotificationHub ApnsCredential.",
  ).nullish(),
  "baiduCredential": BaiduCredential.describe(
    "Description of a NotificationHub BaiduCredential.",
  ).nullish(),
  "browserCredential": BrowserCredential.describe(
    "Description of a NotificationHub BrowserCredential.",
  ).nullish(),
  "gcmCredential": GcmCredential.describe(
    "Description of a NotificationHub GcmCredential.",
  ).nullish(),
  "mpnsCredential": MpnsCredential.describe(
    "Description of a NotificationHub MpnsCredential.",
  ).nullish(),
  "wnsCredential": WnsCredential.describe(
    "Description of a NotificationHub WnsCredential.",
  ).nullish(),
  "xiaomiCredential": XiaomiCredential.describe(
    "Description of a NotificationHub XiaomiCredential.",
  ).nullish(),
  "fcmV1Credential": FcmV1Credential.describe(
    "Description of a NotificationHub FcmV1Credential.",
  ).nullish(),
});

const RemotePrivateEndpointConnection = z.looseObject({
  "id": z.string().describe(
    "ARM resource ID of the Private Endpoint. This may belong to different subscription and resource group than a Notification Hubs namespace.",
  ).nullish(),
});

const RemotePrivateLinkServiceConnectionState = z.looseObject({
  "status": z.string().describe("State of Private Link Connection.").nullish(),
  "description": z.string().describe("Human-friendly description.").nullish(),
  "actionsRequired": z.string().describe(
    "Human-friendly description of required actions.",
  ).nullish(),
});

const PrivateEndpointConnectionProperties = z.looseObject({
  "provisioningState": z.string().describe(
    "State of Private Endpoint Connection.",
  ).nullish(),
  "privateEndpoint": RemotePrivateEndpointConnection.describe(
    "Represents a Private Endpoint that is connected to Notification Hubs namespace using Private Endpoint Connection.",
  ).nullish(),
  "groupIds": z.array(z.string()).describe(
    'List of group ids. For Notification Hubs, it always contains a single "namespace" element.',
  ).nullish(),
  "privateLinkServiceConnectionState": RemotePrivateLinkServiceConnectionState
    .describe("State of the Private Link Service connection.").nullish(),
});

const PrivateEndpointConnectionResource = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Private Endpoint Connection Name").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": PrivateEndpointConnectionProperties.describe(
    "Private Endpoint Connection properties.",
  ).nullish(),
});

const NamespaceProperties = z.looseObject({
  "name": z.string().describe(
    "Name of the Notification Hubs namespace. This is immutable property, set automatically\nby the service when the namespace is created.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "Defines values for OperationProvisioningState.",
  ).nullish(),
  "status": z.string().describe("Namespace status.").nullish(),
  "enabled": z.boolean().describe(
    "Gets or sets whether or not the namespace is currently enabled.",
  ).nullish(),
  "critical": z.boolean().describe(
    "Gets or sets whether or not the namespace is set as Critical.",
  ).nullish(),
  "subscriptionId": z.string().describe("Namespace subscription id.").nullish(),
  "region": z.string().describe(
    "Region. The value is always set to the same value as Namespace.Location, so we are deprecating\nthis property.",
  ).nullish(),
  "metricId": z.string().describe("Azure Insights Metrics id.").nullish(),
  "createdAt": z.string().describe("Time when the namespace was created.")
    .nullish(),
  "updatedAt": z.string().describe("Time when the namespace was updated.")
    .nullish(),
  "namespaceType": z.string().describe("Defines values for NamespaceType.")
    .nullish(),
  "replicationRegion": z.string().describe("Allowed replication region")
    .nullish(),
  "zoneRedundancy": z.string().describe("Namespace SKU name.").nullish(),
  "networkAcls": NetworkAcls.describe(
    "A collection of network authorization rules.",
  ).nullish(),
  "pnsCredentials": PnsCredentials.describe(
    "Collection of Notification Hub or Notification Hub Namespace PNS credentials.",
  ).nullish(),
  "serviceBusEndpoint": z.string().describe(
    "Gets or sets endpoint you can use to perform NotificationHub\noperations.",
  ).nullish(),
  "privateEndpointConnections": z.array(PrivateEndpointConnectionResource)
    .describe("Private Endpoint Connections for namespace").nullish(),
  "scaleUnit": z.string().describe(
    "Gets or sets scaleUnit where the namespace gets created",
  ).nullish(),
  "dataCenter": z.string().describe("Deprecated.").nullish(),
  "publicNetworkAccess": z.string().describe("Type of public network access.")
    .nullish(),
});

const Sku = z.looseObject({
  "name": z.string().describe("Namespace SKU name.").nullish(),
  "tier": z.string().describe("Gets or sets the tier of particular sku")
    .nullish(),
  "size": z.string().describe("Gets or sets the Sku size").nullish(),
  "family": z.string().describe("Gets or sets the Sku Family").nullish(),
  "capacity": z.number().int().describe(
    "Gets or sets the capacity of the resource",
  ).nullish(),
});

const NamespaceResource = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Namespace name").nullish(),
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
  "properties": NamespaceProperties.describe("Represents namespace properties.")
    .nullish(),
  "sku": Sku.describe("The Sku description for a namespace").nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": NamespacePropertiesCreate.nullish(),
  "sku": SkuCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "sku": SkuUpdate.nullish(),
  "properties": NamespacePropertiesUpdate.nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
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
    "Name of the namespace (path parameter namespaceName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": NamespacePropertiesInput.describe(
    "Represents namespace properties.",
  ).nullish(),
  "sku": SkuInput.describe("The Sku description for a namespace").nullish(),
});

/** Swamp extension model for Microsoft.NotificationHubs/namespaces. Registered at `@swamp/azure/notificationhubs/namespace`. */
export const model = {
  type: "@swamp/azure/notificationhubs/namespace",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.19.1",
      description: "Methods added: listAuthorizationRules",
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
        "Microsoft.NotificationHubs/namespaces as last read from Azure",
      schema: NamespaceResource,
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
      description: "A namespace found by list, named from its ARM ID",
      schema: NamespaceResource,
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
        "Create the namespace, or converge it to the definition (PUT is idempotent).",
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
      description: "Returns the given namespace.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the namespace is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Patches the existing namespace.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description:
        "Deletes an existing namespace. This operation also removes all associated notificationHubs under the namespace.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List namespace resources; each is stored as an item named from its ARM ID. Operations: list, listAll.",
      arguments: z.object({
        listOperation: z.enum(["list", "listAll"]).default("list")
          .describe("Which list operation to call"),
        "$skipToken": z.string().describe("Skip token for subsequent requests.")
          .optional(),
        "$top": z.number().int().describe(
          "Maximum number of results to return.",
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
    "checkNotificationHubAvailability": {
      description:
        "Checks the availability of the given notificationHub in a namespace.",
      arguments: z.object({
        "nameArg": z.string().describe("Gets or sets resource name").nullish(),
        "locationArg": z.string().describe("Gets or sets resource location")
          .nullish(),
        "tagsArg": z.record(z.string(), z.string().nullable()).describe(
          "Gets or sets resource tags",
        ).nullish(),
        "isAvailiable": z.boolean().describe(
          "Not used and deprecated since API version 2023-01-01-preview",
        ).nullish(),
        "skuArg": SkuInput.describe("The Sku description for a namespace")
          .nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["checkNotificationHubAvailability"],
          "checkNotificationHubAvailability",
          args,
          true,
        ),
    },
    "getPnsCredentials": {
      description: "Lists the PNS credentials associated with a namespace.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getPnsCredentials"],
          "getPnsCredentials",
          args,
          false,
          "secretResult",
        ),
    },
    "listAuthorizationRules": {
      description: "Gets the authorization rules for a namespace.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listAuthorizationRules"],
          "listAuthorizationRules",
          args,
          false,
          "secretResult",
        ),
    },
  },
};
