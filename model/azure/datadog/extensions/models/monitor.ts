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

// Auto-generated extension model for @swamp/azure/datadog/monitor
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Datadog/monitors.
 *
 * Concrete tracked resource types can be created by aliasing this type using a specific property type.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Datadog/monitors/{monitorName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-12-26-preview",
      "2025-11-03-preview",
      "2025-06-11",
      "2025-01-07",
      "2024-03-01",
      "2023-10-20",
      "2023-07-07",
      "2023-01-01",
      "2022-08-01",
      "2022-06-01",
      "2021-03-01",
      "2020-02-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Datadog/monitors/{monitorName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-12-26-preview",
      "2025-11-03-preview",
      "2025-06-11",
      "2025-01-07",
      "2024-03-01",
      "2023-10-20",
      "2023-07-07",
      "2023-01-01",
      "2022-08-01",
      "2022-06-01",
      "2021-03-01",
      "2020-02-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Datadog/monitors/{monitorName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-01-07",
      "2024-03-01",
      "2023-10-20",
      "2023-07-07",
      "2023-01-01",
      "2022-08-01",
      "2022-06-01",
      "2021-03-01",
      "2020-02-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Datadog/monitors/{monitorName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2025-12-26-preview",
      "2025-11-03-preview",
      "2025-06-11",
      "2025-01-07",
      "2024-03-01",
      "2023-10-20",
      "2023-07-07",
      "2023-01-01",
      "2022-08-01",
      "2022-06-01",
      "2021-03-01",
      "2020-02-01-preview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Datadog/monitors",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-12-26-preview",
      "2025-11-03-preview",
      "2025-06-11",
      "2025-01-07",
      "2024-03-01",
      "2023-10-20",
      "2023-07-07",
      "2023-01-01",
      "2022-08-01",
      "2022-06-01",
      "2021-03-01",
      "2020-02-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Datadog/monitors",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-12-26-preview",
      "2025-11-03-preview",
      "2025-06-11",
      "2025-01-07",
      "2024-03-01",
      "2023-10-20",
      "2023-07-07",
      "2023-01-01",
      "2022-08-01",
      "2022-06-01",
      "2021-03-01",
      "2020-02-01-preview",
    ],
  },
  "manageSreAgentConnectors": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Datadog/monitors/{monitorName}/manageSreAgentConnectors",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "mcpConnectorResourceIdList",
        "wire": "mcpConnectorResourceIdList",
      },
      {
        "arg": "action",
        "wire": "action",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-12-26-preview",
      "2025-11-03-preview",
    ],
  },
  "getDefaultApplicationKey": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Datadog/monitors/{monitorName}/getDefaultApplicationKey",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-12-26-preview",
      "2025-11-03-preview",
    ],
  },
  "listApiKeys": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Datadog/monitors/{monitorName}/listApiKeys",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-12-26-preview",
      "2025-11-03-preview",
      "2025-06-11",
      "2025-01-07",
      "2024-03-01",
      "2023-10-20",
      "2023-07-07",
      "2023-01-01",
      "2022-08-01",
      "2022-06-01",
      "2021-03-01",
      "2020-02-01-preview",
    ],
  },
  "getDefaultKey": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Datadog/monitors/{monitorName}/getDefaultKey",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-12-26-preview",
      "2025-11-03-preview",
      "2025-06-11",
      "2025-01-07",
      "2024-03-01",
      "2023-10-20",
      "2023-07-07",
      "2023-01-01",
      "2022-08-01",
      "2022-06-01",
      "2021-03-01",
      "2020-02-01-preview",
    ],
  },
  "latestLinkedSaaS": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Datadog/monitors/{monitorName}/latestLinkedSaaS",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-12-26-preview",
    ],
  },
  "linkSaaS": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Datadog/monitors/{monitorName}/linkSaaS",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "saaSResourceId",
        "wire": "saaSResourceId",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-12-26-preview",
    ],
  },
  "setDefaultKey": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Datadog/monitors/{monitorName}/setDefaultKey",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "createdBy",
        "wire": "createdBy",
      },
      {
        "arg": "nameArg",
        "wire": "name",
      },
      {
        "arg": "key",
        "wire": "key",
      },
      {
        "arg": "created",
        "wire": "created",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2025-12-26-preview",
      "2025-11-03-preview",
      "2025-06-11",
      "2025-01-07",
      "2024-03-01",
      "2023-10-20",
      "2023-07-07",
      "2023-01-01",
      "2022-08-01",
      "2022-06-01",
      "2021-03-01",
      "2020-02-01-preview",
    ],
  },
  "listHosts": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Datadog/monitors/{monitorName}/listHosts",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-12-26-preview",
      "2025-11-03-preview",
      "2025-06-11",
      "2025-01-07",
      "2024-03-01",
      "2023-10-20",
      "2023-07-07",
      "2023-01-01",
      "2022-08-01",
      "2022-06-01",
      "2021-03-01",
      "2020-02-01-preview",
    ],
  },
  "listLinkedResources": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Datadog/monitors/{monitorName}/listLinkedResources",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-12-26-preview",
      "2025-11-03-preview",
      "2025-06-11",
      "2025-01-07",
      "2024-03-01",
      "2023-10-20",
      "2023-07-07",
      "2023-01-01",
      "2022-08-01",
      "2022-06-01",
      "2021-03-01",
      "2020-02-01-preview",
    ],
  },
  "listMonitoredResources": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Datadog/monitors/{monitorName}/listMonitoredResources",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-12-26-preview",
      "2025-11-03-preview",
      "2025-06-11",
      "2025-01-07",
      "2024-03-01",
      "2023-10-20",
      "2023-07-07",
      "2023-01-01",
      "2022-08-01",
      "2022-06-01",
      "2021-03-01",
      "2020-02-01-preview",
    ],
  },
  "refreshSetPasswordLink": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Datadog/monitors/{monitorName}/refreshSetPasswordLink",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-12-26-preview",
      "2025-11-03-preview",
      "2025-06-11",
      "2025-01-07",
      "2024-03-01",
      "2023-10-20",
      "2023-07-07",
      "2023-01-01",
      "2022-08-01",
      "2022-06-01",
      "2021-03-01",
      "2020-02-01-preview",
    ],
  },
  "billingInfoGet": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Datadog/monitors/{monitorName}/getBillingInfo",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-12-26-preview",
      "2025-11-03-preview",
      "2025-06-11",
      "2025-01-07",
      "2024-03-01",
      "2023-10-20",
    ],
  },
  "resubscribe": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Datadog/monitors/{monitorName}/resubscribe",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "skuArg",
        "wire": "sku",
      },
      {
        "arg": "azureSubscriptionId",
        "wire": "azureSubscriptionId",
      },
      {
        "arg": "resourceGroup",
        "wire": "resourceGroup",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-12-26-preview",
      "2025-11-03-preview",
      "2025-06-11",
      "2025-01-07",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Datadog",
    "resourceType": "monitors",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Datadog/monitors/{monitorName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "monitorName": "name",
    },
    "knownApiVersions": [
      "2025-12-26-preview",
      "2025-11-03-preview",
      "2025-06-11",
      "2025-01-07",
      "2024-03-01",
      "2023-10-20",
      "2023-07-07",
      "2023-01-01",
      "2022-08-01",
      "2022-06-01",
      "2021-03-01",
      "2020-02-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-06-11",
        null,
      ],
      [
        "tags",
        "2021-03-01",
        null,
      ],
      [
        "location",
        "2021-03-01",
        null,
      ],
      [
        "properties",
        "2021-03-01",
        null,
      ],
      [
        "properties.monitoringStatus",
        "2021-03-01",
        null,
      ],
      [
        "properties.datadogOrganizationProperties",
        "2021-03-01",
        null,
      ],
      [
        "properties.datadogOrganizationProperties.name",
        "2022-06-01",
        null,
      ],
      [
        "properties.datadogOrganizationProperties.id",
        "2022-06-01",
        null,
      ],
      [
        "properties.datadogOrganizationProperties.linkingAuthCode",
        "2021-03-01",
        null,
      ],
      [
        "properties.datadogOrganizationProperties.linkingClientId",
        "2021-03-01",
        null,
      ],
      [
        "properties.datadogOrganizationProperties.redirectUri",
        "2021-03-01",
        null,
      ],
      [
        "properties.datadogOrganizationProperties.apiKey",
        "2021-03-01",
        null,
      ],
      [
        "properties.datadogOrganizationProperties.applicationKey",
        "2021-03-01",
        null,
      ],
      [
        "properties.datadogOrganizationProperties.enterpriseAppId",
        "2021-03-01",
        null,
      ],
      [
        "properties.datadogOrganizationProperties.cspm",
        "2022-08-01",
        null,
      ],
      [
        "properties.datadogOrganizationProperties.resourceCollection",
        "2025-06-11",
        null,
      ],
      [
        "properties.userInfo",
        "2021-03-01",
        null,
      ],
      [
        "properties.userInfo.name",
        "2021-03-01",
        null,
      ],
      [
        "properties.userInfo.emailAddress",
        "2021-03-01",
        null,
      ],
      [
        "properties.userInfo.phoneNumber",
        "2021-03-01",
        null,
      ],
      [
        "properties.saaSData",
        "2025-12-26-preview",
        null,
      ],
      [
        "properties.saaSData.saaSResourceId",
        "2025-06-11",
        null,
      ],
      [
        "properties.sreAgentConfiguration",
        "2025-11-03-preview",
        null,
      ],
      [
        "properties.sreAgentConfiguration[].mcpConnectorResourceId",
        "2025-06-11",
        null,
      ],
      [
        "properties.marketplaceOfferDetails",
        "2025-12-26-preview",
        null,
      ],
      [
        "properties.marketplaceOfferDetails.publisherId",
        "2025-06-11",
        null,
      ],
      [
        "properties.marketplaceOfferDetails.offerId",
        "2025-06-11",
        null,
      ],
      [
        "sku",
        "2021-03-01",
        null,
      ],
      [
        "sku.name",
        "2021-03-01",
        null,
      ],
      [
        "identity",
        "2021-03-01",
        null,
      ],
      [
        "identity.type",
        "2021-03-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const DatadogOrganizationPropertiesInput = z.object({
  "name": z.string().describe(
    "Name of the Datadog organization. Set at create; cannot change.",
  ).nullish(),
  "id": z.string().describe(
    "Id of the Datadog organization. Set at create; cannot change.",
  ).nullish(),
  "linkingAuthCode": z.string().meta({ sensitive: true }).describe(
    "The auth code used to linking to an existing Datadog organization. Set at create; cannot change.",
  ).nullish(),
  "linkingClientId": z.string().meta({ sensitive: true }).describe(
    "The client_id from an existing in exchange for an auth token to link organization. Set at create; cannot change.",
  ).nullish(),
  "redirectUri": z.string().describe(
    "The redirect URI for linking. Set at create; cannot change.",
  ).nullish(),
  "apiKey": z.string().meta({ sensitive: true }).describe(
    "Api key associated to the Datadog organization. Set at create; cannot change.",
  ).nullish(),
  "applicationKey": z.string().meta({ sensitive: true }).describe(
    "Application key associated to the Datadog organization. Set at create; cannot change.",
  ).nullish(),
  "enterpriseAppId": z.string().describe(
    "The Id of the Enterprise App used for Single sign on. Set at create; cannot change.",
  ).nullish(),
  "cspm": z.boolean().describe(
    "The configuration which describes the state of cloud security posture management. This collects configuration information for all resources in a subscription and track conformance to industry benchmarks.",
  ).nullish(),
  "resourceCollection": z.boolean().describe(
    "The configuration which describes the state of resource collection. This collects configuration information for all resources in a subscription.",
  ).nullish(),
});

const UserInfoInput = z.object({
  "name": z.string().describe("Name of the user").nullish(),
  "emailAddress": z.string().describe(
    "Email of the user used by Datadog for contacting them if needed",
  ).nullish(),
  "phoneNumber": z.string().describe(
    "Phone number of the user used by Datadog for contacting them if needed",
  ).nullish(),
});

const SaaSDataInput = z.object({
  "saaSResourceId": z.string().describe("SaaS resource id").nullish(),
});

const SreAgentConfigurationInput = z.object({
  "mcpConnectorResourceId": z.string().describe(
    "The ARM resource ID of the MCP connector integrated with SRE Agent resource.",
  ),
});

const MarketplaceOfferDetailsInput = z.object({
  "publisherId": z.string().describe(
    'The publisher ID (e.g., "datadog1591740804488").',
  ).nullish(),
  "offerId": z.string().describe(
    'The offer ID (e.g., "dd_liftr_v3_decoupled").',
  ).nullish(),
});

const IdentityPropertiesInput = z.object({
  "type": z.string().describe(
    "Specifies the identity type of the Datadog Monitor. At this time the only allowed value is 'SystemAssigned'. Known values: SystemAssigned, UserAssigned.",
  ).nullish(),
});

const DatadogOrganizationPropertiesCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "id": z.string().nullish(),
  "linkingAuthCode": z.string().nullish(),
  "linkingClientId": z.string().nullish(),
  "redirectUri": z.string().nullish(),
  "apiKey": z.string().nullish(),
  "applicationKey": z.string().nullish(),
  "enterpriseAppId": z.string().nullish(),
  "cspm": z.boolean().nullish(),
  "resourceCollection": z.boolean().nullish(),
});

const UserInfoCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "emailAddress": z.string().nullish(),
  "phoneNumber": z.string().nullish(),
});

const SaaSDataCreate: z.ZodType = z.object({
  "saaSResourceId": z.string().nullish(),
});

const SreAgentConfigurationCreate: z.ZodType = z.object({
  "mcpConnectorResourceId": z.string().nullish(),
});

const MarketplaceOfferDetailsCreate: z.ZodType = z.object({
  "publisherId": z.string().nullish(),
  "offerId": z.string().nullish(),
});

const MonitorPropertiesCreate: z.ZodType = z.object({
  "monitoringStatus": z.string().nullish(),
  "datadogOrganizationProperties": DatadogOrganizationPropertiesCreate
    .nullish(),
  "userInfo": UserInfoCreate.nullish(),
  "saaSData": SaaSDataCreate.nullish(),
  "sreAgentConfiguration": z.array(SreAgentConfigurationCreate).nullish(),
  "marketplaceOfferDetails": MarketplaceOfferDetailsCreate.nullish(),
});

const ResourceSkuCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
});

const IdentityPropertiesCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
});

const MonitorUpdatePropertiesUpdate: z.ZodType = z.object({
  "monitoringStatus": z.string().nullish(),
  "cspm": z.boolean().nullish(),
  "resourceCollection": z.boolean().nullish(),
});

const ResourceSkuUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
});

const ResourceSkuInput = z.object({
  "name": z.string().describe(
    "Name of the SKU in {PlanId} format. For Terraform, the only allowed value is 'Linked'.",
  ),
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

const DatadogOrganizationProperties = z.looseObject({
  "name": z.string().describe("Name of the Datadog organization.").nullish(),
  "id": z.string().describe("Id of the Datadog organization.").nullish(),
  "linkingAuthCode": z.string().meta({ sensitive: true }).describe(
    "The auth code used to linking to an existing Datadog organization.",
  ).nullish(),
  "linkingClientId": z.string().meta({ sensitive: true }).describe(
    "The client_id from an existing in exchange for an auth token to link organization.",
  ).nullish(),
  "redirectUri": z.string().describe("The redirect URI for linking.").nullish(),
  "apiKey": z.string().meta({ sensitive: true }).describe(
    "Api key associated to the Datadog organization.",
  ).nullish(),
  "applicationKey": z.string().meta({ sensitive: true }).describe(
    "Application key associated to the Datadog organization.",
  ).nullish(),
  "enterpriseAppId": z.string().describe(
    "The Id of the Enterprise App used for Single sign on.",
  ).nullish(),
  "cspm": z.boolean().describe(
    "The configuration which describes the state of cloud security posture management. This collects configuration information for all resources in a subscription and track conformance to industry benchmarks.",
  ).nullish(),
  "resourceCollection": z.boolean().describe(
    "The configuration which describes the state of resource collection. This collects configuration information for all resources in a subscription.",
  ).nullish(),
});

const UserInfo = z.looseObject({
  "name": z.string().describe("Name of the user").nullish(),
  "emailAddress": z.string().describe(
    "Email of the user used by Datadog for contacting them if needed",
  ).nullish(),
  "phoneNumber": z.string().describe(
    "Phone number of the user used by Datadog for contacting them if needed",
  ).nullish(),
});

const SaaSData = z.looseObject({
  "saaSResourceId": z.string().describe("SaaS resource id").nullish(),
});

const SreAgentConfiguration = z.looseObject({
  "mcpConnectorResourceId": z.string().describe(
    "The ARM resource ID of the MCP connector integrated with SRE Agent resource.",
  ).nullish(),
});

const MarketplaceOfferDetails = z.looseObject({
  "publisherId": z.string().describe(
    'The publisher ID (e.g., "datadog1591740804488").',
  ).nullish(),
  "offerId": z.string().describe(
    'The offer ID (e.g., "dd_liftr_v3_decoupled").',
  ).nullish(),
});

const MonitorProperties = z.looseObject({
  "provisioningState": z.string().nullish(),
  "monitoringStatus": z.string().describe(
    "Flag specifying if the resource monitoring is enabled or disabled.",
  ).nullish(),
  "marketplaceSubscriptionStatus": z.string().describe(
    "Flag specifying the Marketplace Subscription Status of the resource. If payment is not made in time, the resource will go in Suspended state.",
  ).nullish(),
  "datadogOrganizationProperties": DatadogOrganizationProperties.describe(
    "Specify the Datadog organization name. In the case of linking to existing organizations, Id, ApiKey, and Applicationkey is required as well.",
  ).nullish(),
  "userInfo": UserInfo.describe(
    "Includes name, email and optionally, phone number. User Information can't be null.",
  ).nullish(),
  "liftrResourceCategory": z.string().nullish(),
  "liftrResourcePreference": z.number().int().describe(
    "The priority of the resource.",
  ).nullish(),
  "saaSData": SaaSData.describe("SaaS details").nullish(),
  "sreAgentConfiguration": z.array(SreAgentConfiguration).describe(
    "SRE Agent configuration to connect to MCP server of Datadog for given organization.",
  ).nullish(),
  "marketplaceOfferDetails": MarketplaceOfferDetails.describe(
    "Details about the marketplace offer associated with the resource.\nRequired for API version 2025-11 and later.\nFor earlier API versions, defaults to the legacy offer.",
  ).nullish(),
});

const ResourceSku = z.looseObject({
  "name": z.string().describe(
    "Name of the SKU in {PlanId} format. For Terraform, the only allowed value is 'Linked'.",
  ).nullish(),
});

const IdentityProperties = z.looseObject({
  "principalId": z.string().describe("The identity ID.").nullish(),
  "tenantId": z.string().describe("The tenant ID of resource.").nullish(),
  "type": z.string().describe(
    "Specifies the identity type of the Datadog Monitor. At this time the only allowed value is 'SystemAssigned'.",
  ).nullish(),
});

const DatadogMonitorResource = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Monitor resource name").nullish(),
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
  "properties": MonitorProperties.describe(
    "Properties specific to the monitor resource.",
  ).nullish(),
  "sku": ResourceSku.nullish(),
  "identity": IdentityProperties.nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": MonitorPropertiesCreate.nullish(),
  "sku": ResourceSkuCreate.nullish(),
  "identity": IdentityPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": MonitorUpdatePropertiesUpdate.nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "sku": ResourceSkuUpdate.nullish(),
});

const REQUIRED: string[] = ["location"];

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
    "Name of the monitor (path parameter monitorName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": z.object({
    "monitoringStatus": z.string().describe(
      "Flag specifying if the resource monitoring is enabled or disabled. Known values: Enabled, Disabled.",
    ).nullish(),
    "datadogOrganizationProperties": DatadogOrganizationPropertiesInput
      .describe(
        "Specify the Datadog organization name. In the case of linking to existing organizations, Id, ApiKey, and Applicationkey is required as well.",
      ).nullish(),
    "userInfo": UserInfoInput.describe(
      "Includes name, email and optionally, phone number. User Information can't be null.",
    ).nullish(),
    "saaSData": SaaSDataInput.describe("SaaS details").nullish(),
    "sreAgentConfiguration": z.array(SreAgentConfigurationInput).describe(
      "SRE Agent configuration to connect to MCP server of Datadog for given organization.",
    ).nullish(),
    "marketplaceOfferDetails": MarketplaceOfferDetailsInput.describe(
      "Details about the marketplace offer associated with the resource.\nRequired for API version 2025-11 and later.\nFor earlier API versions, defaults to the legacy offer.",
    ).nullish(),
    "cspm": z.boolean().describe(
      "The new cloud security posture management value of the monitor resource. This collects configuration information for all resources in a subscription and track conformance to industry benchmarks.",
    ).nullish(),
    "resourceCollection": z.boolean().describe(
      "The new resource collection value of the monitor resource. This collects configuration information for all resources in a subscription.",
    ).nullish(),
  }).describe("Properties specific to the monitor resource.").nullish(),
  "sku": z.object({
    "name": z.string().describe(
      "Name of the SKU in {PlanId} format. For Terraform, the only allowed value is 'Linked'.",
    ).nullish(),
  }).nullish(),
  "identity": IdentityPropertiesInput.nullish(),
});

/** Swamp extension model for Microsoft.Datadog/monitors. Registered at `@swamp/azure/datadog/monitor`. */
export const model = {
  type: "@swamp/azure/datadog/monitor",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.19.1",
      description: "Methods added: update",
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
      description: "Microsoft.Datadog/monitors as last read from Azure",
      schema: DatadogMonitorResource,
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
      description: "A monitor found by list, named from its ARM ID",
      schema: DatadogMonitorResource,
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
        "Create the monitor, or converge it to the definition (PUT is idempotent).",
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
      description: "Get the properties of a specific monitor resource.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the monitor is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update a monitor resource.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete a monitor resource.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List monitor resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, list.",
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
    "manageSreAgentConnectors": {
      description:
        "Manages Datadog MCP connectors to add/remove for the SRE Agent.",
      arguments: z.object({
        "mcpConnectorResourceIdList": z.array(SreAgentConfigurationInput)
          .describe(
            "The list of ARM resource ID of the MCP connector integrated with SRE Agent resource.",
          ).nullish(),
        "action": z.string().describe(
          "Add/Remove action. Known values: Add, Remove.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["manageSreAgentConnectors"],
          "manageSreAgentConnectors",
          args,
          true,
        ),
    },
    "getDefaultApplicationKey": {
      description: "Get the default application key.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getDefaultApplicationKey"],
          "getDefaultApplicationKey",
          args,
          false,
          "secretResult",
        ),
    },
    "listApiKeys": {
      description: "List the api keys for a given monitor resource.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listApiKeys"],
          "listApiKeys",
          args,
          false,
          "secretResult",
        ),
    },
    "getDefaultKey": {
      description: "Get the default api key.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getDefaultKey"],
          "getDefaultKey",
          args,
          false,
          "secretResult",
        ),
    },
    "latestLinkedSaaS": {
      description:
        "Returns the latest SaaS linked to the Datadog organization of the underlying monitor.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["latestLinkedSaaS"],
          "latestLinkedSaaS",
          args,
          true,
        ),
    },
    "linkSaaS": {
      description:
        "Links a new SaaS to the Datadog organization of the underlying monitor.",
      arguments: z.object({
        "saaSResourceId": z.string().describe("SaaS resource id").nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["linkSaaS"],
          "linkSaaS",
          args,
          true,
          "secretResult",
        ),
    },
    "setDefaultKey": {
      description: "Set the default api key.",
      arguments: z.object({
        "createdBy": z.string().describe("The user that created the API key.")
          .nullish(),
        "nameArg": z.string().describe("The name of the API key.").nullish(),
        "key": z.string().describe("The value of the API key.").nullish(),
        "created": z.string().describe("The time of creation of the API key.")
          .nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["setDefaultKey"],
          "setDefaultKey",
          args,
          true,
        ),
    },
    "listHosts": {
      description: "List the hosts for a given monitor resource.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listHosts"],
          "listHosts",
          args,
          false,
        ),
    },
    "listLinkedResources": {
      description:
        "List all Azure resources associated to the same Datadog organization as the target resource.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listLinkedResources"],
          "listLinkedResources",
          args,
          false,
        ),
    },
    "listMonitoredResources": {
      description:
        "List the resources currently being monitored by the Datadog monitor resource.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listMonitoredResources"],
          "listMonitoredResources",
          args,
          false,
        ),
    },
    "refreshSetPasswordLink": {
      description: "Refresh the set password link and return a latest one.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["refreshSetPasswordLink"],
          "refreshSetPasswordLink",
          args,
          true,
        ),
    },
    "billingInfoGet": {
      description:
        "Get marketplace and organization info mapped to the given monitor.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["billingInfoGet"],
          "billingInfoGet",
          args,
          true,
        ),
    },
    "resubscribe": {
      description:
        "Reinstate integration with your Datadog organization by choosing one of the available subscription plans.",
      arguments: z.object({
        "skuArg": ResourceSkuInput.nullish(),
        "azureSubscriptionId": z.string().describe(
          "Newly selected Azure Subscription Id in which the new Marketplace subscription will be created for Resubscribe",
        ).nullish(),
        "resourceGroup": z.string().describe(
          "Newly selected Azure resource group in which the new Marketplace subscription will be created for Resubscribe",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["resubscribe"],
          "resubscribe",
          args,
          true,
          "secretResult",
        ),
    },
  },
};
