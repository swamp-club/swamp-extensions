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

// Auto-generated extension model for @swamp/azure/botservice/bot-service-channel
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.BotService/botServices/channels.
 *
 * Bot channel resource definition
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.BotService/botServices/{resourceName}/channels/{channelName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-09-15-preview",
      "2022-09-15",
      "2022-06-15-preview",
      "2021-05-01-preview",
      "2021-03-01",
      "2020-06-02",
      "2018-07-12",
      "2017-12-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.BotService/botServices/{resourceName}/channels/{channelName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-09-15-preview",
      "2022-09-15",
      "2022-06-15-preview",
      "2021-05-01-preview",
      "2021-03-01",
      "2020-06-02",
      "2018-07-12",
      "2017-12-01",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.BotService/botServices/{resourceName}/channels/{channelName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-09-15-preview",
      "2022-09-15",
      "2022-06-15-preview",
      "2021-05-01-preview",
      "2021-03-01",
      "2020-06-02",
      "2018-07-12",
      "2017-12-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.BotService/botServices/{resourceName}/channels/{channelName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2023-09-15-preview",
      "2022-09-15",
      "2022-06-15-preview",
      "2021-05-01-preview",
      "2021-03-01",
      "2020-06-02",
      "2018-07-12",
      "2017-12-01",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.BotService/botServices/{resourceName}/channels",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-09-15-preview",
      "2022-09-15",
      "2022-06-15-preview",
      "2021-05-01-preview",
      "2021-03-01",
      "2020-06-02",
      "2018-07-12",
      "2017-12-01",
    ],
  },
  "listWithKeys": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.BotService/botServices/{resourceName}/channels/{channelName}/listChannelWithKeys",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-09-15-preview",
      "2022-09-15",
      "2022-06-15-preview",
      "2021-05-01-preview",
      "2021-03-01",
      "2020-06-02",
      "2018-07-12",
      "2017-12-01",
    ],
  },
  "regenerateKeys": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.BotService/botServices/{resourceName}/channels/{channelName}/regeneratekeys",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "siteName",
        "wire": "siteName",
      },
      {
        "arg": "key",
        "wire": "key",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-09-15-preview",
      "2022-09-15",
      "2022-06-15-preview",
      "2021-05-01-preview",
      "2021-03-01",
      "2020-06-02",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.BotService",
    "resourceType": "botServices/channels",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.BotService/botServices/{resourceName}/channels/{channelName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "resourceName": "resourceName",
      "channelName": "name",
    },
    "knownApiVersions": [
      "2023-09-15-preview",
      "2022-09-15",
      "2022-06-15-preview",
      "2021-05-01-preview",
      "2021-03-01",
      "2020-06-02",
      "2018-07-12",
      "2017-12-01",
    ],
    "fieldVersions": [
      [
        "name",
        "2023-09-15-preview",
        null,
      ],
      [
        "properties.etag",
        "2021-03-01",
        null,
      ],
      [
        "properties.location",
        "2021-03-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const ChannelInput = z.looseObject({
  "channelName": z.string().describe("The channel name"),
  "etag": z.string().nullable().describe(
    "Entity Tag of the resource Set at create; cannot change.",
  ).nullish(),
  "location": z.string().describe("Specifies the location of the resource.")
    .nullish(),
});

const SkuInput = z.object({
  "name": z.string().describe("The sku name Known values: F0, S1."),
});

const AlexaChannelPropertiesCreate: z.ZodType = z.object({
  "alexaSkillId": z.string().nullish(),
  "isEnabled": z.boolean().nullish(),
});

const AlexaChannelCreate: z.ZodType = z.object({
  "channelName": z.literal("AlexaChannel"),
  "etag": z.string().nullable().nullish(),
  "location": z.string().nullish(),
  "properties": AlexaChannelPropertiesCreate.nullish(),
});

const FacebookPageCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "accessToken": z.string().nullish(),
});

const FacebookChannelPropertiesCreate: z.ZodType = z.object({
  "pages": z.array(FacebookPageCreate).nullish(),
  "appId": z.string().nullish(),
  "appSecret": z.string().nullish(),
  "isEnabled": z.boolean().nullish(),
});

const FacebookChannelCreate: z.ZodType = z.object({
  "channelName": z.literal("FacebookChannel"),
  "etag": z.string().nullable().nullish(),
  "location": z.string().nullish(),
  "properties": FacebookChannelPropertiesCreate.nullish(),
});

const EmailChannelPropertiesCreate: z.ZodType = z.object({
  "emailAddress": z.string().nullish(),
  "authMethod": z.number().nullish(),
  "password": z.string().nullish(),
  "magicCode": z.string().nullish(),
  "isEnabled": z.boolean().nullish(),
});

const EmailChannelCreate: z.ZodType = z.object({
  "channelName": z.literal("EmailChannel"),
  "etag": z.string().nullable().nullish(),
  "location": z.string().nullish(),
  "properties": EmailChannelPropertiesCreate.nullish(),
});

const OutlookChannelCreate: z.ZodType = z.object({
  "channelName": z.literal("OutlookChannel"),
  "etag": z.string().nullable().nullish(),
  "location": z.string().nullish(),
});

const MsTeamsChannelPropertiesCreate: z.ZodType = z.object({
  "enableCalling": z.boolean().nullish(),
  "callingWebhook": z.string().nullish(),
  "isEnabled": z.boolean().nullish(),
  "incomingCallRoute": z.string().nullish(),
  "deploymentEnvironment": z.string().nullish(),
  "acceptedTerms": z.boolean().nullable().nullish(),
});

const MsTeamsChannelCreate: z.ZodType = z.object({
  "channelName": z.literal("MsTeamsChannel"),
  "etag": z.string().nullable().nullish(),
  "location": z.string().nullish(),
  "properties": MsTeamsChannelPropertiesCreate.nullish(),
});

const SkypeChannelPropertiesCreate: z.ZodType = z.object({
  "enableMessaging": z.boolean().nullish(),
  "enableMediaCards": z.boolean().nullish(),
  "enableVideo": z.boolean().nullish(),
  "enableCalling": z.boolean().nullish(),
  "enableScreenSharing": z.boolean().nullish(),
  "enableGroups": z.boolean().nullish(),
  "groupsMode": z.string().nullish(),
  "callingWebHook": z.string().nullish(),
  "incomingCallRoute": z.string().nullish(),
  "isEnabled": z.boolean().nullish(),
});

const SkypeChannelCreate: z.ZodType = z.object({
  "channelName": z.literal("SkypeChannel"),
  "etag": z.string().nullable().nullish(),
  "location": z.string().nullish(),
  "properties": SkypeChannelPropertiesCreate.nullish(),
});

const KikChannelPropertiesCreate: z.ZodType = z.object({
  "userName": z.string().nullish(),
  "apiKey": z.string().nullish(),
  "isValidated": z.boolean().nullish(),
  "isEnabled": z.boolean().nullish(),
});

const KikChannelCreate: z.ZodType = z.object({
  "channelName": z.literal("KikChannel"),
  "etag": z.string().nullable().nullish(),
  "location": z.string().nullish(),
  "properties": KikChannelPropertiesCreate.nullish(),
});

const WebChatSiteCreate: z.ZodType = z.object({
  "tenantId": z.string().nullish(),
  "siteName": z.string().nullish(),
  "isEnabled": z.boolean().nullish(),
  "isEndpointParametersEnabled": z.boolean().nullish(),
  "isDetailedLoggingEnabled": z.boolean().nullish(),
  "isBlockUserUploadEnabled": z.boolean().nullable().nullish(),
  "isNoStorageEnabled": z.boolean().nullish(),
  "eTag": z.string().nullish(),
  "appId": z.string().nullish(),
  "isV1Enabled": z.boolean().nullish(),
  "isV3Enabled": z.boolean().nullish(),
  "isSecureSiteEnabled": z.boolean().nullish(),
  "trustedOrigins": z.array(z.string()).nullish(),
  "isWebChatSpeechEnabled": z.boolean().nullish(),
  "isWebchatPreviewEnabled": z.boolean().nullish(),
});

const WebChatChannelPropertiesCreate: z.ZodType = z.object({
  "sites": z.array(WebChatSiteCreate).nullish(),
});

const WebChatChannelCreate: z.ZodType = z.object({
  "channelName": z.literal("WebChatChannel"),
  "etag": z.string().nullable().nullish(),
  "location": z.string().nullish(),
  "properties": WebChatChannelPropertiesCreate.nullish(),
});

const DirectLineSiteCreate: z.ZodType = z.object({
  "tenantId": z.string().nullish(),
  "siteName": z.string().nullish(),
  "isEnabled": z.boolean().nullish(),
  "isEndpointParametersEnabled": z.boolean().nullish(),
  "isDetailedLoggingEnabled": z.boolean().nullish(),
  "isBlockUserUploadEnabled": z.boolean().nullable().nullish(),
  "isNoStorageEnabled": z.boolean().nullish(),
  "eTag": z.string().nullish(),
  "appId": z.string().nullish(),
  "isV1Enabled": z.boolean().nullish(),
  "isV3Enabled": z.boolean().nullish(),
  "isSecureSiteEnabled": z.boolean().nullish(),
  "trustedOrigins": z.array(z.string()).nullish(),
  "isWebChatSpeechEnabled": z.boolean().nullish(),
  "isWebchatPreviewEnabled": z.boolean().nullish(),
});

const DirectLineChannelPropertiesCreate: z.ZodType = z.object({
  "sites": z.array(DirectLineSiteCreate).nullish(),
  "extensionKey1": z.string().nullish(),
  "extensionKey2": z.string().nullish(),
  "DirectLineEmbedCode": z.string().nullish(),
});

const DirectLineChannelCreate: z.ZodType = z.object({
  "channelName": z.literal("DirectLineChannel"),
  "etag": z.string().nullable().nullish(),
  "location": z.string().nullish(),
  "properties": DirectLineChannelPropertiesCreate.nullish(),
});

const TelegramChannelPropertiesCreate: z.ZodType = z.object({
  "accessToken": z.string().nullish(),
  "isValidated": z.boolean().nullish(),
  "isEnabled": z.boolean().nullish(),
});

const TelegramChannelCreate: z.ZodType = z.object({
  "channelName": z.literal("TelegramChannel"),
  "etag": z.string().nullable().nullish(),
  "location": z.string().nullish(),
  "properties": TelegramChannelPropertiesCreate.nullish(),
});

const SmsChannelPropertiesCreate: z.ZodType = z.object({
  "phone": z.string().nullish(),
  "accountSID": z.string().nullish(),
  "authToken": z.string().nullish(),
  "isValidated": z.boolean().nullish(),
  "isEnabled": z.boolean().nullish(),
});

const SmsChannelCreate: z.ZodType = z.object({
  "channelName": z.literal("SmsChannel"),
  "etag": z.string().nullable().nullish(),
  "location": z.string().nullish(),
  "properties": SmsChannelPropertiesCreate.nullish(),
});

const SlackChannelPropertiesCreate: z.ZodType = z.object({
  "clientId": z.string().nullish(),
  "clientSecret": z.string().nullish(),
  "verificationToken": z.string().nullish(),
  "scopes": z.string().nullish(),
  "landingPageUrl": z.string().nullish(),
  "registerBeforeOAuthFlow": z.boolean().nullish(),
  "signingSecret": z.string().nullish(),
  "isEnabled": z.boolean().nullish(),
});

const SlackChannelCreate: z.ZodType = z.object({
  "channelName": z.literal("SlackChannel"),
  "etag": z.string().nullable().nullish(),
  "location": z.string().nullish(),
  "properties": SlackChannelPropertiesCreate.nullish(),
});

const LineRegistrationCreate: z.ZodType = z.object({
  "channelSecret": z.string().nullish(),
  "channelAccessToken": z.string().nullish(),
});

const LineChannelPropertiesCreate: z.ZodType = z.object({
  "lineRegistrations": z.array(LineRegistrationCreate).nullish(),
});

const LineChannelCreate: z.ZodType = z.object({
  "channelName": z.literal("LineChannel"),
  "etag": z.string().nullable().nullish(),
  "location": z.string().nullish(),
  "properties": LineChannelPropertiesCreate.nullish(),
});

const DirectLineSpeechChannelPropertiesCreate: z.ZodType = z.object({
  "cognitiveServiceResourceId": z.string().nullish(),
  "cognitiveServiceRegion": z.string().nullable().nullish(),
  "cognitiveServiceSubscriptionKey": z.string().nullable().nullish(),
  "isEnabled": z.boolean().nullish(),
  "customVoiceDeploymentId": z.string().nullish(),
  "customSpeechModelId": z.string().nullish(),
  "isDefaultBotForCogSvcAccount": z.boolean().nullish(),
});

const DirectLineSpeechChannelCreate: z.ZodType = z.object({
  "channelName": z.literal("DirectLineSpeechChannel"),
  "etag": z.string().nullable().nullish(),
  "location": z.string().nullish(),
  "properties": DirectLineSpeechChannelPropertiesCreate.nullish(),
});

const OmnichannelCreate: z.ZodType = z.object({
  "channelName": z.literal("Omnichannel"),
  "etag": z.string().nullable().nullish(),
  "location": z.string().nullish(),
});

const TelephonyPhoneNumbersCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "phoneNumber": z.string().nullish(),
  "acsEndpoint": z.string().nullable().nullish(),
  "acsSecret": z.string().nullable().nullish(),
  "acsResourceId": z.string().nullable().nullish(),
  "cognitiveServiceSubscriptionKey": z.string().nullable().nullish(),
  "cognitiveServiceRegion": z.string().nullable().nullish(),
  "cognitiveServiceResourceId": z.string().nullable().nullish(),
  "defaultLocale": z.string().nullable().nullish(),
  "offerType": z.string().nullable().nullish(),
});

const TelephonyChannelResourceApiConfigurationCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "providerName": z.string().nullable().nullish(),
  "cognitiveServiceSubscriptionKey": z.string().nullable().nullish(),
  "cognitiveServiceRegion": z.string().nullable().nullish(),
  "cognitiveServiceResourceId": z.string().nullable().nullish(),
  "defaultLocale": z.string().nullable().nullish(),
});

const TelephonyChannelPropertiesCreate: z.ZodType = z.object({
  "phoneNumbers": z.array(TelephonyPhoneNumbersCreate).nullish(),
  "apiConfigurations": z.array(TelephonyChannelResourceApiConfigurationCreate)
    .nullish(),
  "cognitiveServiceSubscriptionKey": z.string().nullable().nullish(),
  "cognitiveServiceRegion": z.string().nullable().nullish(),
  "defaultLocale": z.string().nullable().nullish(),
  "premiumSKU": z.string().nullable().nullish(),
  "isEnabled": z.boolean().nullish(),
});

const TelephonyChannelCreate: z.ZodType = z.object({
  "channelName": z.literal("TelephonyChannel"),
  "etag": z.string().nullable().nullish(),
  "location": z.string().nullish(),
  "properties": TelephonyChannelPropertiesCreate.nullish(),
});

const AcsChatChannelCreate: z.ZodType = z.object({
  "channelName": z.literal("AcsChatChannel"),
  "etag": z.string().nullable().nullish(),
  "location": z.string().nullish(),
});

const SearchAssistantCreate: z.ZodType = z.object({
  "channelName": z.literal("SearchAssistant"),
  "etag": z.string().nullable().nullish(),
  "location": z.string().nullish(),
});

const M365ExtensionsCreate: z.ZodType = z.object({
  "channelName": z.literal("M365Extensions"),
  "etag": z.string().nullable().nullish(),
  "location": z.string().nullish(),
});

const ChannelCreate: z.ZodType = z.union([
  AlexaChannelCreate,
  FacebookChannelCreate,
  EmailChannelCreate,
  OutlookChannelCreate,
  MsTeamsChannelCreate,
  SkypeChannelCreate,
  KikChannelCreate,
  WebChatChannelCreate,
  DirectLineChannelCreate,
  TelegramChannelCreate,
  SmsChannelCreate,
  SlackChannelCreate,
  LineChannelCreate,
  DirectLineSpeechChannelCreate,
  OmnichannelCreate,
  TelephonyChannelCreate,
  AcsChatChannelCreate,
  SearchAssistantCreate,
  M365ExtensionsCreate,
  z.object({
    "channelName": z.string().nullish(),
    "etag": z.string().nullable().nullish(),
    "location": z.string().nullish(),
  }),
]);

const SkuCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
});

const AlexaChannelPropertiesUpdate: z.ZodType = z.object({
  "alexaSkillId": z.string().nullish(),
  "isEnabled": z.boolean().nullish(),
});

const AlexaChannelUpdate: z.ZodType = z.object({
  "channelName": z.literal("AlexaChannel"),
  "location": z.string().nullish(),
  "properties": AlexaChannelPropertiesUpdate.nullish(),
});

const FacebookPageUpdate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "accessToken": z.string().nullish(),
});

const FacebookChannelPropertiesUpdate: z.ZodType = z.object({
  "pages": z.array(FacebookPageUpdate).nullish(),
  "appId": z.string().nullish(),
  "appSecret": z.string().nullish(),
  "isEnabled": z.boolean().nullish(),
});

const FacebookChannelUpdate: z.ZodType = z.object({
  "channelName": z.literal("FacebookChannel"),
  "location": z.string().nullish(),
  "properties": FacebookChannelPropertiesUpdate.nullish(),
});

const EmailChannelPropertiesUpdate: z.ZodType = z.object({
  "emailAddress": z.string().nullish(),
  "authMethod": z.number().nullish(),
  "password": z.string().nullish(),
  "magicCode": z.string().nullish(),
  "isEnabled": z.boolean().nullish(),
});

const EmailChannelUpdate: z.ZodType = z.object({
  "channelName": z.literal("EmailChannel"),
  "location": z.string().nullish(),
  "properties": EmailChannelPropertiesUpdate.nullish(),
});

const OutlookChannelUpdate: z.ZodType = z.object({
  "channelName": z.literal("OutlookChannel"),
  "location": z.string().nullish(),
});

const MsTeamsChannelPropertiesUpdate: z.ZodType = z.object({
  "enableCalling": z.boolean().nullish(),
  "callingWebhook": z.string().nullish(),
  "isEnabled": z.boolean().nullish(),
  "incomingCallRoute": z.string().nullish(),
  "deploymentEnvironment": z.string().nullish(),
  "acceptedTerms": z.boolean().nullable().nullish(),
});

const MsTeamsChannelUpdate: z.ZodType = z.object({
  "channelName": z.literal("MsTeamsChannel"),
  "location": z.string().nullish(),
  "properties": MsTeamsChannelPropertiesUpdate.nullish(),
});

const SkypeChannelPropertiesUpdate: z.ZodType = z.object({
  "enableMessaging": z.boolean().nullish(),
  "enableMediaCards": z.boolean().nullish(),
  "enableVideo": z.boolean().nullish(),
  "enableCalling": z.boolean().nullish(),
  "enableScreenSharing": z.boolean().nullish(),
  "enableGroups": z.boolean().nullish(),
  "groupsMode": z.string().nullish(),
  "callingWebHook": z.string().nullish(),
  "incomingCallRoute": z.string().nullish(),
  "isEnabled": z.boolean().nullish(),
});

const SkypeChannelUpdate: z.ZodType = z.object({
  "channelName": z.literal("SkypeChannel"),
  "location": z.string().nullish(),
  "properties": SkypeChannelPropertiesUpdate.nullish(),
});

const KikChannelPropertiesUpdate: z.ZodType = z.object({
  "userName": z.string().nullish(),
  "apiKey": z.string().nullish(),
  "isValidated": z.boolean().nullish(),
  "isEnabled": z.boolean().nullish(),
});

const KikChannelUpdate: z.ZodType = z.object({
  "channelName": z.literal("KikChannel"),
  "location": z.string().nullish(),
  "properties": KikChannelPropertiesUpdate.nullish(),
});

const WebChatSiteUpdate: z.ZodType = z.object({
  "tenantId": z.string().nullish(),
  "isEnabled": z.boolean().nullish(),
  "isEndpointParametersEnabled": z.boolean().nullish(),
  "isDetailedLoggingEnabled": z.boolean().nullish(),
  "isBlockUserUploadEnabled": z.boolean().nullable().nullish(),
  "isNoStorageEnabled": z.boolean().nullish(),
  "eTag": z.string().nullish(),
  "appId": z.string().nullish(),
  "isV3Enabled": z.boolean().nullish(),
  "isSecureSiteEnabled": z.boolean().nullish(),
  "trustedOrigins": z.array(z.string()).nullish(),
  "isWebChatSpeechEnabled": z.boolean().nullish(),
  "isWebchatPreviewEnabled": z.boolean().nullish(),
});

const WebChatChannelPropertiesUpdate: z.ZodType = z.object({
  "sites": z.array(WebChatSiteUpdate).nullish(),
});

const WebChatChannelUpdate: z.ZodType = z.object({
  "channelName": z.literal("WebChatChannel"),
  "location": z.string().nullish(),
  "properties": WebChatChannelPropertiesUpdate.nullish(),
});

const DirectLineSiteUpdate: z.ZodType = z.object({
  "tenantId": z.string().nullish(),
  "isEnabled": z.boolean().nullish(),
  "isEndpointParametersEnabled": z.boolean().nullish(),
  "isDetailedLoggingEnabled": z.boolean().nullish(),
  "isBlockUserUploadEnabled": z.boolean().nullable().nullish(),
  "isNoStorageEnabled": z.boolean().nullish(),
  "eTag": z.string().nullish(),
  "appId": z.string().nullish(),
  "isV3Enabled": z.boolean().nullish(),
  "isSecureSiteEnabled": z.boolean().nullish(),
  "trustedOrigins": z.array(z.string()).nullish(),
  "isWebChatSpeechEnabled": z.boolean().nullish(),
  "isWebchatPreviewEnabled": z.boolean().nullish(),
});

const DirectLineChannelPropertiesUpdate: z.ZodType = z.object({
  "sites": z.array(DirectLineSiteUpdate).nullish(),
  "extensionKey1": z.string().nullish(),
  "extensionKey2": z.string().nullish(),
  "DirectLineEmbedCode": z.string().nullish(),
});

const DirectLineChannelUpdate: z.ZodType = z.object({
  "channelName": z.literal("DirectLineChannel"),
  "location": z.string().nullish(),
  "properties": DirectLineChannelPropertiesUpdate.nullish(),
});

const TelegramChannelPropertiesUpdate: z.ZodType = z.object({
  "accessToken": z.string().nullish(),
  "isValidated": z.boolean().nullish(),
  "isEnabled": z.boolean().nullish(),
});

const TelegramChannelUpdate: z.ZodType = z.object({
  "channelName": z.literal("TelegramChannel"),
  "location": z.string().nullish(),
  "properties": TelegramChannelPropertiesUpdate.nullish(),
});

const SmsChannelPropertiesUpdate: z.ZodType = z.object({
  "phone": z.string().nullish(),
  "accountSID": z.string().nullish(),
  "authToken": z.string().nullish(),
  "isValidated": z.boolean().nullish(),
  "isEnabled": z.boolean().nullish(),
});

const SmsChannelUpdate: z.ZodType = z.object({
  "channelName": z.literal("SmsChannel"),
  "location": z.string().nullish(),
  "properties": SmsChannelPropertiesUpdate.nullish(),
});

const SlackChannelPropertiesUpdate: z.ZodType = z.object({
  "clientId": z.string().nullish(),
  "clientSecret": z.string().nullish(),
  "verificationToken": z.string().nullish(),
  "scopes": z.string().nullish(),
  "landingPageUrl": z.string().nullish(),
  "registerBeforeOAuthFlow": z.boolean().nullish(),
  "signingSecret": z.string().nullish(),
  "isEnabled": z.boolean().nullish(),
});

const SlackChannelUpdate: z.ZodType = z.object({
  "channelName": z.literal("SlackChannel"),
  "location": z.string().nullish(),
  "properties": SlackChannelPropertiesUpdate.nullish(),
});

const LineRegistrationUpdate: z.ZodType = z.object({
  "channelSecret": z.string().nullish(),
  "channelAccessToken": z.string().nullish(),
});

const LineChannelPropertiesUpdate: z.ZodType = z.object({
  "lineRegistrations": z.array(LineRegistrationUpdate).nullish(),
});

const LineChannelUpdate: z.ZodType = z.object({
  "channelName": z.literal("LineChannel"),
  "location": z.string().nullish(),
  "properties": LineChannelPropertiesUpdate.nullish(),
});

const DirectLineSpeechChannelPropertiesUpdate: z.ZodType = z.object({
  "cognitiveServiceResourceId": z.string().nullish(),
  "cognitiveServiceRegion": z.string().nullable().nullish(),
  "cognitiveServiceSubscriptionKey": z.string().nullable().nullish(),
  "isEnabled": z.boolean().nullish(),
  "customVoiceDeploymentId": z.string().nullish(),
  "customSpeechModelId": z.string().nullish(),
  "isDefaultBotForCogSvcAccount": z.boolean().nullish(),
});

const DirectLineSpeechChannelUpdate: z.ZodType = z.object({
  "channelName": z.literal("DirectLineSpeechChannel"),
  "location": z.string().nullish(),
  "properties": DirectLineSpeechChannelPropertiesUpdate.nullish(),
});

const OmnichannelUpdate: z.ZodType = z.object({
  "channelName": z.literal("Omnichannel"),
  "location": z.string().nullish(),
});

const TelephonyPhoneNumbersUpdate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "phoneNumber": z.string().nullish(),
  "acsEndpoint": z.string().nullable().nullish(),
  "acsSecret": z.string().nullable().nullish(),
  "acsResourceId": z.string().nullable().nullish(),
  "cognitiveServiceSubscriptionKey": z.string().nullable().nullish(),
  "cognitiveServiceRegion": z.string().nullable().nullish(),
  "cognitiveServiceResourceId": z.string().nullable().nullish(),
  "defaultLocale": z.string().nullable().nullish(),
  "offerType": z.string().nullable().nullish(),
});

const TelephonyChannelResourceApiConfigurationUpdate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "providerName": z.string().nullable().nullish(),
  "cognitiveServiceSubscriptionKey": z.string().nullable().nullish(),
  "cognitiveServiceRegion": z.string().nullable().nullish(),
  "cognitiveServiceResourceId": z.string().nullable().nullish(),
  "defaultLocale": z.string().nullable().nullish(),
});

const TelephonyChannelPropertiesUpdate: z.ZodType = z.object({
  "phoneNumbers": z.array(TelephonyPhoneNumbersUpdate).nullish(),
  "apiConfigurations": z.array(TelephonyChannelResourceApiConfigurationUpdate)
    .nullish(),
  "cognitiveServiceSubscriptionKey": z.string().nullable().nullish(),
  "cognitiveServiceRegion": z.string().nullable().nullish(),
  "defaultLocale": z.string().nullable().nullish(),
  "premiumSKU": z.string().nullable().nullish(),
  "isEnabled": z.boolean().nullish(),
});

const TelephonyChannelUpdate: z.ZodType = z.object({
  "channelName": z.literal("TelephonyChannel"),
  "location": z.string().nullish(),
  "properties": TelephonyChannelPropertiesUpdate.nullish(),
});

const AcsChatChannelUpdate: z.ZodType = z.object({
  "channelName": z.literal("AcsChatChannel"),
  "location": z.string().nullish(),
});

const SearchAssistantUpdate: z.ZodType = z.object({
  "channelName": z.literal("SearchAssistant"),
  "location": z.string().nullish(),
});

const M365ExtensionsUpdate: z.ZodType = z.object({
  "channelName": z.literal("M365Extensions"),
  "location": z.string().nullish(),
});

const ChannelUpdate: z.ZodType = z.union([
  AlexaChannelUpdate,
  FacebookChannelUpdate,
  EmailChannelUpdate,
  OutlookChannelUpdate,
  MsTeamsChannelUpdate,
  SkypeChannelUpdate,
  KikChannelUpdate,
  WebChatChannelUpdate,
  DirectLineChannelUpdate,
  TelegramChannelUpdate,
  SmsChannelUpdate,
  SlackChannelUpdate,
  LineChannelUpdate,
  DirectLineSpeechChannelUpdate,
  OmnichannelUpdate,
  TelephonyChannelUpdate,
  AcsChatChannelUpdate,
  SearchAssistantUpdate,
  M365ExtensionsUpdate,
  z.object({
    "channelName": z.string().nullish(),
    "location": z.string().nullish(),
  }),
]);

const SkuUpdate: z.ZodType = z.object({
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

const Channel = z.looseObject({
  "channelName": z.string().describe("The channel name").nullish(),
  "etag": z.string().nullable().describe("Entity Tag of the resource")
    .nullish(),
  "provisioningState": z.string().describe("Provisioning state of the resource")
    .nullish(),
  "location": z.string().describe("Specifies the location of the resource.")
    .nullish(),
});

const Sku = z.looseObject({
  "name": z.string().describe("The sku name").nullish(),
  "tier": z.string().describe(
    "Gets the sku tier. This is based on the SKU name.",
  ).nullish(),
});

const BotChannel = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the Bot resource.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": Channel.describe(
    "The set of properties specific to bot channel resource",
  ).nullish(),
  "location": z.string().describe("Specifies the location of the resource.")
    .nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "Contains resource tags defined as key/value pairs.",
  ).nullish(),
  "sku": Sku.describe("Gets or sets the SKU of the resource.").nullish(),
  "kind": z.string().describe(
    "Required. Gets or sets the Kind of the resource.",
  ).nullish(),
  "etag": z.string().describe("Entity Tag.").nullish(),
  "zones": z.array(z.string()).describe("Entity zones").nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": ChannelCreate.nullish(),
  "location": z.string().nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "sku": SkuCreate.nullish(),
  "kind": z.string().nullish(),
  "etag": z.string().nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": ChannelUpdate.nullish(),
  "location": z.string().nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "sku": SkuUpdate.nullish(),
  "kind": z.string().nullish(),
  "etag": z.string().nullish(),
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
  "resourceName": z.string().describe("Path parameter resourceName.")
    .optional(),
  "name": z.string().describe(
    "Name of the bot-service-channel (path parameter channelName).",
  ).optional(),
  "properties": ChannelInput.describe(
    "The set of properties specific to bot channel resource",
  ).nullish(),
  "location": z.string().describe("Specifies the location of the resource.")
    .nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "Contains resource tags defined as key/value pairs.",
  ).nullish(),
  "sku": SkuInput.describe("Gets or sets the SKU of the resource.").nullish(),
  "kind": z.string().describe(
    "Required. Gets or sets the Kind of the resource. Known values: sdk, designer, bot, function, azurebot.",
  ).nullish(),
  "etag": z.string().describe("Entity Tag.").nullish(),
});

/** Swamp extension model for Microsoft.BotService/botServices/channels. Registered at `@swamp/azure/botservice/bot-service-channel`. */
export const model = {
  type: "@swamp/azure/botservice/bot-service-channel",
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
        "Microsoft.BotService/botServices/channels as last read from Azure",
      schema: BotChannel,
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
      description: "A bot-service-channel found by list, named from its ARM ID",
      schema: BotChannel,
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
        "Create the bot-service-channel, or converge it to the definition (PUT is idempotent).",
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
        "Returns a BotService Channel registration specified by the parameters.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the bot-service-channel is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Updates a Channel registration for a Bot Service",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes a Channel registration from a Bot Service",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List bot-service-channel resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup.",
      arguments: z.object({
        listOperation: z.enum(["listByResourceGroup"]).default(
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
    "listWithKeys": {
      description:
        "Lists a Channel registration for a Bot Service including secrets",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listWithKeys"],
          "listWithKeys",
          args,
          false,
          "secretResult",
        ),
    },
    "regenerateKeys": {
      description:
        "Regenerates secret keys and returns them for the DirectLine Channel of a particular BotService resource",
      arguments: z.object({
        "siteName": z.string().describe(
          "The site name Set at create; cannot change.",
        ).nullish(),
        "key": z.enum(["key1", "key2"]).describe(
          "Determines which key is to be regenerated",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["regenerateKeys"],
          "regenerateKeys",
          args,
          true,
          "secretResult",
        ),
    },
  },
};
