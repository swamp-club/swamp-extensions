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

// Auto-generated extension model for @swamp/azure/paloaltonetworks-cloudngfw/firewall
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for PaloAltoNetworks.Cloudngfw/firewalls.
 *
 * PaloAltoNetworks Firewall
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/PaloAltoNetworks.Cloudngfw/firewalls/{firewallName}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/PaloAltoNetworks.Cloudngfw/firewalls/{firewallName}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/PaloAltoNetworks.Cloudngfw/firewalls/{firewallName}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/PaloAltoNetworks.Cloudngfw/firewalls/{firewallName}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/PaloAltoNetworks.Cloudngfw/firewalls",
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
      "/subscriptions/{subscriptionId}/providers/PaloAltoNetworks.Cloudngfw/firewalls",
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
  "getGlobalRulestack": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/PaloAltoNetworks.Cloudngfw/firewalls/{firewallName}/getGlobalRulestack",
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
  "getLogProfile": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/PaloAltoNetworks.Cloudngfw/firewalls/{firewallName}/getLogProfile",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/PaloAltoNetworks.Cloudngfw/firewalls/{firewallName}/getSupportInfo",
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
  "saveLogProfile": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/PaloAltoNetworks.Cloudngfw/firewalls/{firewallName}/saveLogProfile",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "logType",
        "wire": "logType",
      },
      {
        "arg": "logOption",
        "wire": "logOption",
      },
      {
        "arg": "applicationInsights",
        "wire": "applicationInsights",
      },
      {
        "arg": "commonDestination",
        "wire": "commonDestination",
      },
      {
        "arg": "trafficLogDestination",
        "wire": "trafficLogDestination",
      },
      {
        "arg": "threatLogDestination",
        "wire": "threatLogDestination",
      },
      {
        "arg": "decryptLogDestination",
        "wire": "decryptLogDestination",
      },
    ],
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
  "listByFirewalls": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/PaloAltoNetworks.Cloudngfw/firewalls/{firewallName}/statuses",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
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
    "resourceType": "firewalls",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/PaloAltoNetworks.Cloudngfw/firewalls/{firewallName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "firewallName": "name",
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
      [
        "properties.firewallSku",
        "2026-06-01",
        null,
      ],
      [
        "properties.sessionDrainTimeoutInMinutes",
        "2026-08-27-preview",
        null,
      ],
      [
        "properties.networkProfile.trustedRanges",
        "2023-09-01",
        null,
      ],
      [
        "properties.networkProfile.privateSourceNatRulesDestination",
        "2025-05-23",
        null,
      ],
      [
        "properties.networkProfile.outboundIdleTimeoutInMinutes",
        "2026-08-27-preview",
        null,
      ],
      [
        "properties.networkProfile.outboundTcpReset",
        "2026-08-27-preview",
        null,
      ],
      [
        "properties.isStrataCloudManaged",
        "2025-05-23",
        null,
      ],
      [
        "properties.strataCloudManagerConfig",
        "2025-05-23",
        null,
      ],
      [
        "properties.strataCloudManagerConfig.cloudManagerName",
        "2025-05-23",
        null,
      ],
      [
        "properties.strataCloudManagerConfig.scmLinkCode",
        "2026-09-25-preview",
        null,
      ],
      [
        "properties.aigwConfig",
        "2026-11-27-preview",
        null,
      ],
      [
        "properties.aigwConfig.name",
        "2025-10-08",
        null,
      ],
      [
        "properties.aigwConfig.fqdnPrefix",
        "2025-10-08",
        null,
      ],
      [
        "properties.aigwConfig.publicIp",
        "2025-10-08",
        null,
      ],
      [
        "properties.aigwConfig.publicIp.resourceId",
        "2025-10-08",
        null,
      ],
      [
        "properties.aigwConfig.publicIp.address",
        "2025-10-08",
        null,
      ],
      [
        "properties.aigwConfig.port",
        "2025-10-08",
        null,
      ],
      [
        "properties.frontEndSettings[].idleTimeoutInMinutes",
        "2026-08-27-preview",
        null,
      ],
      [
        "properties.frontEndSettings[].tcpReset",
        "2026-08-27-preview",
        null,
      ],
      [
        "properties.frontEndSettings[].loadDistribution",
        "2026-08-27-preview",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const IPAddressSpaceInput = z.object({
  "resourceId": z.string().describe("Resource Id").nullish(),
  "addressSpace": z.string().describe("Address Space").nullish(),
});

const IPAddressInput = z.object({
  "resourceId": z.string().describe("Resource Id").nullish(),
  "address": z.string().describe("Address value").nullish(),
});

const VnetConfigurationInput = z.object({
  "vnet": IPAddressSpaceInput.describe("Azure Virtual Network"),
  "trustSubnet": IPAddressSpaceInput.describe("Trust Subnet"),
  "unTrustSubnet": IPAddressSpaceInput.describe("Untrust Subnet"),
  "ipOfTrustSubnetForUdr": IPAddressInput.describe("IP of trust subnet for UDR")
    .nullish(),
});

const VwanConfigurationInput = z.object({
  "networkVirtualApplianceId": z.string().describe(
    "Network Virtual Appliance resource ID",
  ).nullish(),
  "vHub": IPAddressSpaceInput.describe("vHub Address"),
  "trustSubnet": IPAddressSpaceInput.describe("Trust Subnet").nullish(),
  "unTrustSubnet": IPAddressSpaceInput.describe("Untrust Subnet").nullish(),
  "ipOfTrustSubnetForUdr": IPAddressInput.describe("IP of trust subnet for UDR")
    .nullish(),
});

const NetworkProfileInput = z.object({
  "vnetConfiguration": VnetConfigurationInput.describe("Vnet configurations")
    .nullish(),
  "vwanConfiguration": VwanConfigurationInput.describe("Vwan configurations")
    .nullish(),
  "networkType": z.string().describe(
    "vnet or vwan, cannot be updated Known values: VNET, VWAN.",
  ),
  "publicIps": z.array(IPAddressInput).describe(
    "List of IPs associated with the Firewall",
  ),
  "enableEgressNat": z.string().describe(
    "Enable egress NAT, enabled by default Known values: DISABLED, ENABLED.",
  ),
  "egressNatIp": z.array(IPAddressInput).describe("Egress nat IP to use")
    .nullish(),
  "trustedRanges": z.array(z.string()).describe("Non-RFC 1918 address")
    .nullish(),
  "privateSourceNatRulesDestination": z.array(z.string()).describe(
    "Array of ipv4 destination address for which source NAT is to be performed",
  ).nullish(),
  "outboundIdleTimeoutInMinutes": z.number().int().describe(
    "Time in minutes an outbound source NAT session can stay inactive before termination, Default will be 4.",
  ).nullish(),
  "outboundTcpReset": z.string().describe(
    "Send a TCP reset when an inactive outbound source NAT session is terminated, Default will be Enabled. Known values: Enabled, Disabled.",
  ).nullish(),
});

const PanoramaConfigInput = z.object({
  "configString": z.string().describe(
    "Base64 encoded string representing Panorama parameters to be used by Firewall to connect to Panorama. This string is generated via azure plugin in Panorama",
  ),
});

const StrataCloudManagerConfigInput = z.object({
  "cloudManagerName": z.string().describe(
    "Strata Cloud Manager name which is intended to manage the policy for this firewall.",
  ),
  "scmLinkCode": z.string().describe(
    "The Strata Cloud Manager link code supplied by the customer and validated through the\nresolveStrataCloudManager provider action.",
  ).nullish(),
});

const RulestackDetailsInput = z.object({
  "resourceId": z.string().describe("Resource Id").nullish(),
  "rulestackId": z.string().describe("Associated rulestack Id").nullish(),
  "location": z.string().describe("Rulestack location").nullish(),
});

const DNSSettingsInput = z.object({
  "enableDnsProxy": z.string().describe(
    "Enable DNS proxy, disabled by default Known values: DISABLED, ENABLED.",
  ).nullish(),
  "enabledDnsType": z.string().describe(
    "Enabled DNS proxy type, disabled by default Known values: CUSTOM, AZURE.",
  ).nullish(),
  "dnsServers": z.array(IPAddressInput).describe(
    "List of IPs associated with the Firewall",
  ).nullish(),
});

const EndpointConfigurationInput = z.object({
  "port": z.string().describe("port ID"),
  "address": IPAddressInput.describe("Address Space"),
});

const FrontendSettingInput = z.object({
  "name": z.string().describe("Settings name"),
  "protocol": z.string().describe("Protocol Type Known values: TCP, UDP."),
  "frontendConfiguration": EndpointConfigurationInput.describe(
    "Frontend configurations",
  ),
  "backendConfiguration": EndpointConfigurationInput.describe(
    "Backend configurations",
  ),
  "idleTimeoutInMinutes": z.number().int().describe(
    "Time in minutes an inbound session can stay inactive before termination, Default will be 4.",
  ).nullish(),
  "tcpReset": z.string().describe(
    "Send a TCP reset when an inactive inbound session is terminated, Default will be Disabled. Known values: Enabled, Disabled.",
  ).nullish(),
  "loadDistribution": z.string().describe(
    "Hash algorithm used to distribute inbound traffic, Default will be a five-tuple hash. Known values: Default, SourceIP.",
  ).nullish(),
});

const PlanDataInput = z.object({
  "usageType": z.string().describe(
    "different usage type like PAYG/COMMITTED Known values: PAYG, COMMITTED.",
  ).nullish(),
  "billingCycle": z.string().describe(
    "different billing cycles like MONTHLY/WEEKLY Known values: WEEKLY, MONTHLY.",
  ),
  "planId": z.string().describe("plan id as published by Liftr.PAN"),
});

const MarketplaceDetailsInput = z.object({
  "offerId": z.string().describe("Offer Id"),
  "publisherId": z.string().describe("Publisher Id"),
  "marketplaceSubscriptionStatus": z.string().describe(
    "Marketplace Subscription Status Known values: PendingFulfillmentStart, Subscribed, Suspended, Unsubscribed, NotStarted, FulfillmentRequested.",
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

const IPAddressSpaceCreate: z.ZodType = z.object({
  "resourceId": z.string().nullish(),
  "addressSpace": z.string().nullish(),
});

const IPAddressCreate: z.ZodType = z.object({
  "resourceId": z.string().nullish(),
  "address": z.string().nullish(),
});

const VnetConfigurationCreate: z.ZodType = z.object({
  "vnet": IPAddressSpaceCreate.nullish(),
  "trustSubnet": IPAddressSpaceCreate.nullish(),
  "unTrustSubnet": IPAddressSpaceCreate.nullish(),
  "ipOfTrustSubnetForUdr": IPAddressCreate.nullish(),
});

const VwanConfigurationCreate: z.ZodType = z.object({
  "networkVirtualApplianceId": z.string().nullish(),
  "vHub": IPAddressSpaceCreate.nullish(),
  "trustSubnet": IPAddressSpaceCreate.nullish(),
  "unTrustSubnet": IPAddressSpaceCreate.nullish(),
  "ipOfTrustSubnetForUdr": IPAddressCreate.nullish(),
});

const NetworkProfileCreate: z.ZodType = z.object({
  "vnetConfiguration": VnetConfigurationCreate.nullish(),
  "vwanConfiguration": VwanConfigurationCreate.nullish(),
  "networkType": z.string().nullish(),
  "publicIps": z.array(IPAddressCreate).nullish(),
  "enableEgressNat": z.string().nullish(),
  "egressNatIp": z.array(IPAddressCreate).nullish(),
  "trustedRanges": z.array(z.string()).nullish(),
  "privateSourceNatRulesDestination": z.array(z.string()).nullish(),
  "outboundIdleTimeoutInMinutes": z.number().int().nullish(),
  "outboundTcpReset": z.string().nullish(),
});

const PanoramaConfigCreate: z.ZodType = z.object({
  "configString": z.string().nullish(),
});

const StrataCloudManagerConfigCreate: z.ZodType = z.object({
  "cloudManagerName": z.string().nullish(),
  "scmLinkCode": z.string().nullish(),
});

const AiGatewayConfigCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "fqdnPrefix": z.string().nullish(),
  "publicIp": IPAddressCreate.nullish(),
  "port": z.number().int().nullish(),
});

const RulestackDetailsCreate: z.ZodType = z.object({
  "resourceId": z.string().nullish(),
  "rulestackId": z.string().nullish(),
  "location": z.string().nullish(),
});

const DNSSettingsCreate: z.ZodType = z.object({
  "enableDnsProxy": z.string().nullish(),
  "enabledDnsType": z.string().nullish(),
  "dnsServers": z.array(IPAddressCreate).nullish(),
});

const EndpointConfigurationCreate: z.ZodType = z.object({
  "port": z.string().nullish(),
  "address": IPAddressCreate.nullish(),
});

const FrontendSettingCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "protocol": z.string().nullish(),
  "frontendConfiguration": EndpointConfigurationCreate.nullish(),
  "backendConfiguration": EndpointConfigurationCreate.nullish(),
  "idleTimeoutInMinutes": z.number().int().nullish(),
  "tcpReset": z.string().nullish(),
  "loadDistribution": z.string().nullish(),
});

const PlanDataCreate: z.ZodType = z.object({
  "usageType": z.string().nullish(),
  "billingCycle": z.string().nullish(),
  "planId": z.string().nullish(),
});

const MarketplaceDetailsCreate: z.ZodType = z.object({
  "offerId": z.string().nullish(),
  "publisherId": z.string().nullish(),
  "marketplaceSubscriptionStatus": z.string().nullish(),
});

const FirewallDeploymentPropertiesCreate: z.ZodType = z.object({
  "panEtag": z.string().nullish(),
  "firewallSku": z.string().nullish(),
  "sessionDrainTimeoutInMinutes": z.number().int().nullish(),
  "networkProfile": NetworkProfileCreate.nullish(),
  "isPanoramaManaged": z.string().nullish(),
  "isStrataCloudManaged": z.string().nullish(),
  "panoramaConfig": PanoramaConfigCreate.nullish(),
  "strataCloudManagerConfig": StrataCloudManagerConfigCreate.nullish(),
  "aigwConfig": AiGatewayConfigCreate.nullish(),
  "associatedRulestack": RulestackDetailsCreate.nullish(),
  "dnsSettings": DNSSettingsCreate.nullish(),
  "frontEndSettings": z.array(FrontendSettingCreate).nullish(),
  "planData": PlanDataCreate.nullish(),
  "marketplaceDetails": MarketplaceDetailsCreate.nullish(),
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

const IPAddressSpaceUpdate: z.ZodType = z.object({
  "resourceId": z.string().nullish(),
  "addressSpace": z.string().nullish(),
});

const IPAddressUpdate: z.ZodType = z.object({
  "resourceId": z.string().nullish(),
  "address": z.string().nullish(),
});

const VnetConfigurationUpdate: z.ZodType = z.object({
  "vnet": IPAddressSpaceUpdate.nullish(),
  "trustSubnet": IPAddressSpaceUpdate.nullish(),
  "unTrustSubnet": IPAddressSpaceUpdate.nullish(),
  "ipOfTrustSubnetForUdr": IPAddressUpdate.nullish(),
});

const VwanConfigurationUpdate: z.ZodType = z.object({
  "networkVirtualApplianceId": z.string().nullish(),
  "vHub": IPAddressSpaceUpdate.nullish(),
  "trustSubnet": IPAddressSpaceUpdate.nullish(),
  "unTrustSubnet": IPAddressSpaceUpdate.nullish(),
  "ipOfTrustSubnetForUdr": IPAddressUpdate.nullish(),
});

const NetworkProfileUpdate: z.ZodType = z.object({
  "vnetConfiguration": VnetConfigurationUpdate.nullish(),
  "vwanConfiguration": VwanConfigurationUpdate.nullish(),
  "networkType": z.string().nullish(),
  "publicIps": z.array(IPAddressUpdate).nullish(),
  "enableEgressNat": z.string().nullish(),
  "egressNatIp": z.array(IPAddressUpdate).nullish(),
  "trustedRanges": z.array(z.string()).nullish(),
  "privateSourceNatRulesDestination": z.array(z.string()).nullish(),
  "outboundIdleTimeoutInMinutes": z.number().int().nullish(),
  "outboundTcpReset": z.string().nullish(),
});

const PanoramaConfigUpdate: z.ZodType = z.object({
  "configString": z.string().nullish(),
});

const StrataCloudManagerConfigUpdate: z.ZodType = z.object({
  "cloudManagerName": z.string().nullish(),
  "scmLinkCode": z.string().nullish(),
});

const RulestackDetailsUpdate: z.ZodType = z.object({
  "resourceId": z.string().nullish(),
  "rulestackId": z.string().nullish(),
  "location": z.string().nullish(),
});

const DNSSettingsUpdate: z.ZodType = z.object({
  "enableDnsProxy": z.string().nullish(),
  "enabledDnsType": z.string().nullish(),
  "dnsServers": z.array(IPAddressUpdate).nullish(),
});

const EndpointConfigurationUpdate: z.ZodType = z.object({
  "port": z.string().nullish(),
  "address": IPAddressUpdate.nullish(),
});

const FrontendSettingUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "protocol": z.string().nullish(),
  "frontendConfiguration": EndpointConfigurationUpdate.nullish(),
  "backendConfiguration": EndpointConfigurationUpdate.nullish(),
  "idleTimeoutInMinutes": z.number().int().nullish(),
  "tcpReset": z.string().nullish(),
  "loadDistribution": z.string().nullish(),
});

const PlanDataUpdate: z.ZodType = z.object({
  "usageType": z.string().nullish(),
  "billingCycle": z.string().nullish(),
  "planId": z.string().nullish(),
});

const MarketplaceDetailsUpdate: z.ZodType = z.object({
  "offerId": z.string().nullish(),
  "publisherId": z.string().nullish(),
  "marketplaceSubscriptionStatus": z.string().nullish(),
});

const AiGatewayConfigUpdateUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "fqdnPrefix": z.string().nullish(),
  "publicIp": IPAddressUpdate.nullish(),
  "port": z.number().int().nullish(),
});

const FirewallResourceUpdatePropertiesUpdate: z.ZodType = z.object({
  "panEtag": z.string().nullish(),
  "networkProfile": NetworkProfileUpdate.nullish(),
  "isPanoramaManaged": z.string().nullish(),
  "isStrataCloudManaged": z.string().nullish(),
  "panoramaConfig": PanoramaConfigUpdate.nullish(),
  "strataCloudManagerConfig": StrataCloudManagerConfigUpdate.nullish(),
  "associatedRulestack": RulestackDetailsUpdate.nullish(),
  "dnsSettings": DNSSettingsUpdate.nullish(),
  "frontEndSettings": z.array(FrontendSettingUpdate).nullish(),
  "planData": PlanDataUpdate.nullish(),
  "marketplaceDetails": MarketplaceDetailsUpdate.nullish(),
  "aigwConfig": AiGatewayConfigUpdateUpdate.nullish(),
});

const ApplicationInsightsInput = z.object({
  "id": z.string().describe("Resource id for Application Insights").nullish(),
  "key": z.string().describe("Application Insights key").nullish(),
});

const StorageAccountInput = z.object({
  "id": z.string().describe("Resource ID of storage account").nullish(),
  "subscriptionId": z.string().describe("Subscription Id").nullish(),
  "accountName": z.string().describe("Storage account name").nullish(),
});

const EventHubInput = z.object({
  "id": z.string().describe("Resource ID of EventHub").nullish(),
  "subscriptionId": z.string().describe("Subscription Id").nullish(),
  "name": z.string().describe("EventHub name").nullish(),
  "nameSpace": z.string().describe("EventHub namespace").nullish(),
  "policyName": z.string().describe("EventHub policy name").nullish(),
});

const MonitorLogInput = z.object({
  "id": z.string().describe("Resource ID of MonitorLog").nullish(),
  "subscriptionId": z.string().describe("Subscription Id").nullish(),
  "workspace": z.string().describe("MonitorLog workspace").nullish(),
  "primaryKey": z.string().meta({ sensitive: true }).describe(
    "Primary Key value for Monitor",
  ).nullish(),
  "secondaryKey": z.string().meta({ sensitive: true }).describe(
    "Secondary Key value for Monitor",
  ).nullish(),
});

const LogDestinationInput = z.object({
  "storageConfigurations": StorageAccountInput.describe(
    "Storage account configurations",
  ).nullish(),
  "eventHubConfigurations": EventHubInput.describe("Event Hub configurations")
    .nullish(),
  "monitorConfigurations": MonitorLogInput.describe(
    "Monitor Log configurations",
  ).nullish(),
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

const IPAddressSpace = z.looseObject({
  "resourceId": z.string().describe("Resource Id").nullish(),
  "addressSpace": z.string().describe("Address Space").nullish(),
});

const IPAddress = z.looseObject({
  "resourceId": z.string().describe("Resource Id").nullish(),
  "address": z.string().describe("Address value").nullish(),
});

const VnetConfiguration = z.looseObject({
  "vnet": IPAddressSpace.describe("Azure Virtual Network").nullish(),
  "trustSubnet": IPAddressSpace.describe("Trust Subnet").nullish(),
  "unTrustSubnet": IPAddressSpace.describe("Untrust Subnet").nullish(),
  "ipOfTrustSubnetForUdr": IPAddress.describe("IP of trust subnet for UDR")
    .nullish(),
});

const VwanConfiguration = z.looseObject({
  "networkVirtualApplianceId": z.string().describe(
    "Network Virtual Appliance resource ID",
  ).nullish(),
  "vHub": IPAddressSpace.describe("vHub Address").nullish(),
  "trustSubnet": IPAddressSpace.describe("Trust Subnet").nullish(),
  "unTrustSubnet": IPAddressSpace.describe("Untrust Subnet").nullish(),
  "ipOfTrustSubnetForUdr": IPAddress.describe("IP of trust subnet for UDR")
    .nullish(),
});

const NetworkProfile = z.looseObject({
  "vnetConfiguration": VnetConfiguration.describe("Vnet configurations")
    .nullish(),
  "vwanConfiguration": VwanConfiguration.describe("Vwan configurations")
    .nullish(),
  "networkType": z.string().describe("vnet or vwan, cannot be updated")
    .nullish(),
  "publicIps": z.array(IPAddress).describe(
    "List of IPs associated with the Firewall",
  ).nullish(),
  "enableEgressNat": z.string().describe(
    "Enable egress NAT, enabled by default",
  ).nullish(),
  "egressNatIp": z.array(IPAddress).describe("Egress nat IP to use").nullish(),
  "trustedRanges": z.array(z.string()).describe("Non-RFC 1918 address")
    .nullish(),
  "privateSourceNatRulesDestination": z.array(z.string()).describe(
    "Array of ipv4 destination address for which source NAT is to be performed",
  ).nullish(),
  "outboundIdleTimeoutInMinutes": z.number().int().describe(
    "Time in minutes an outbound source NAT session can stay inactive before termination, Default will be 4.",
  ).nullish(),
  "outboundTcpReset": z.string().describe(
    "Send a TCP reset when an inactive outbound source NAT session is terminated, Default will be Enabled.",
  ).nullish(),
});

const PanoramaConfig = z.looseObject({
  "configString": z.string().describe(
    "Base64 encoded string representing Panorama parameters to be used by Firewall to connect to Panorama. This string is generated via azure plugin in Panorama",
  ).nullish(),
  "vmAuthKey": z.string().describe("VM auth key for panorama connectivity")
    .nullish(),
  "panoramaServer": z.string().describe(
    "Primary Panorama Server IP address value in dotted format for IPv4",
  ).nullish(),
  "panoramaServer2": z.string().describe(
    "Secondary Panorama Server IP address value in dotted format for IPv4",
  ).nullish(),
  "dgName": z.string().describe("Panorama Device Group to join").nullish(),
  "tplName": z.string().describe(
    "Panorama Template Stack to join - (Once configured we can not edit the value)",
  ).nullish(),
  "cgName": z.string().describe(
    "Panorama Collector Group to join - (Once configured we can not edit the value)",
  ).nullish(),
  "hostName": z.string().describe("Resource name(may be unique) for PN admin")
    .nullish(),
});

const StrataCloudManagerConfig = z.looseObject({
  "cloudManagerName": z.string().describe(
    "Strata Cloud Manager name which is intended to manage the policy for this firewall.",
  ).nullish(),
  "scmLinkCode": z.string().describe(
    "The Strata Cloud Manager link code supplied by the customer and validated through the\nresolveStrataCloudManager provider action.",
  ).nullish(),
});

const AiGatewayConfig = z.looseObject({
  "name": z.string().describe("AI Gateway name.").nullish(),
  "fqdnPrefix": z.string().describe(
    "Prefix of the AI Gateway fully qualified domain name.",
  ).nullish(),
  "publicIp": IPAddress.describe(
    "Public IP address the AI Gateway is exposed on.",
  ).nullish(),
  "port": z.number().int().describe("Port the AI Gateway listens on.")
    .nullish(),
});

const RulestackDetails = z.looseObject({
  "resourceId": z.string().describe("Resource Id").nullish(),
  "rulestackId": z.string().describe("Associated rulestack Id").nullish(),
  "location": z.string().describe("Rulestack location").nullish(),
});

const DNSSettings = z.looseObject({
  "enableDnsProxy": z.string().describe("Enable DNS proxy, disabled by default")
    .nullish(),
  "enabledDnsType": z.string().describe(
    "Enabled DNS proxy type, disabled by default",
  ).nullish(),
  "dnsServers": z.array(IPAddress).describe(
    "List of IPs associated with the Firewall",
  ).nullish(),
});

const EndpointConfiguration = z.looseObject({
  "port": z.string().describe("port ID").nullish(),
  "address": IPAddress.describe("Address Space").nullish(),
});

const FrontendSetting = z.looseObject({
  "name": z.string().describe("Settings name").nullish(),
  "protocol": z.string().describe("Protocol Type").nullish(),
  "frontendConfiguration": EndpointConfiguration.describe(
    "Frontend configurations",
  ).nullish(),
  "backendConfiguration": EndpointConfiguration.describe(
    "Backend configurations",
  ).nullish(),
  "idleTimeoutInMinutes": z.number().int().describe(
    "Time in minutes an inbound session can stay inactive before termination, Default will be 4.",
  ).nullish(),
  "tcpReset": z.string().describe(
    "Send a TCP reset when an inactive inbound session is terminated, Default will be Disabled.",
  ).nullish(),
  "loadDistribution": z.string().describe(
    "Hash algorithm used to distribute inbound traffic, Default will be a five-tuple hash.",
  ).nullish(),
});

const PlanData = z.looseObject({
  "usageType": z.string().describe("different usage type like PAYG/COMMITTED")
    .nullish(),
  "billingCycle": z.string().describe(
    "different billing cycles like MONTHLY/WEEKLY",
  ).nullish(),
  "planId": z.string().describe("plan id as published by Liftr.PAN").nullish(),
  "effectiveDate": z.string().describe("date when plan was applied").nullish(),
});

const MarketplaceDetails = z.looseObject({
  "marketplaceSubscriptionId": z.string().describe(
    "Marketplace Subscription Id",
  ).nullish(),
  "offerId": z.string().describe("Offer Id").nullish(),
  "publisherId": z.string().describe("Publisher Id").nullish(),
  "marketplaceSubscriptionStatus": z.string().describe(
    "Marketplace Subscription Status",
  ).nullish(),
});

const FirewallDeploymentProperties = z.looseObject({
  "panEtag": z.string().describe("panEtag info").nullish(),
  "firewallSku": z.string().describe(
    "Firewall SKU type, Default will be STANDARD.",
  ).nullish(),
  "sessionDrainTimeoutInMinutes": z.number().int().describe(
    "Time in minutes to keep serving existing traffic during scale-in or upgrade events before removing a firewall instance. Can only be set on PUT, not updatable via PATCH, Default will be 15.",
  ).nullish(),
  "networkProfile": NetworkProfile.describe("Network settings").nullish(),
  "isPanoramaManaged": z.string().describe(
    "Panorama Managed: Default is False. Default will be CloudSec managed",
  ).nullish(),
  "isStrataCloudManaged": z.string().describe(
    "Strata Cloud Managed: Default is False. Default will be CloudSec managed",
  ).nullish(),
  "panoramaConfig": PanoramaConfig.describe("Panorama Configuration").nullish(),
  "strataCloudManagerConfig": StrataCloudManagerConfig.describe(
    "Strata Cloud Manager Configuration, only applicable if Strata Cloud Manager is selected.",
  ).nullish(),
  "firewallMode": z.string().describe(
    "The firewall mode this resource provisions, derived by the service from the Marketplace plan.\nThis property is read-only: any caller-supplied value is discarded and replaced with the mode\nderived from the plan. It is absent on firewalls stored before this property was introduced,\nand a reader must treat an absent value as CNGFW.",
  ).nullish(),
  "aigwConfig": AiGatewayConfig.describe(
    "AI Gateway configuration. Required when firewallMode is AIRSM; must be absent for CNGFW firewalls.",
  ).nullish(),
  "associatedRulestack": RulestackDetails.describe("Associated Rulestack")
    .nullish(),
  "dnsSettings": DNSSettings.describe("DNS settings for Firewall").nullish(),
  "frontEndSettings": z.array(FrontendSetting).describe(
    "Frontend settings for Firewall",
  ).nullish(),
  "provisioningState": z.string().describe(
    "Provisioning state of the resource.",
  ).nullish(),
  "planData": PlanData.describe("Billing plan information.").nullish(),
  "marketplaceDetails": MarketplaceDetails.describe("Marketplace details")
    .nullish(),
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

const FirewallResource = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Firewall resource name").nullish(),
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
  "properties": FirewallDeploymentProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
  "identity": AzureResourceManagerManagedIdentityProperties.describe(
    "The managed service identities assigned to this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": FirewallDeploymentPropertiesCreate.nullish(),
  "identity": AzureResourceManagerManagedIdentityPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "identity": AzureResourceManagerManagedIdentityPropertiesUpdate.nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": FirewallResourceUpdatePropertiesUpdate.nullish(),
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
    "Name of the firewall (path parameter firewallName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": z.object({
    "panEtag": z.string().describe("panEtag info").nullish(),
    "firewallSku": z.string().describe(
      "Firewall SKU type, Default will be STANDARD.",
    ).nullish(),
    "sessionDrainTimeoutInMinutes": z.number().int().describe(
      "Time in minutes to keep serving existing traffic during scale-in or upgrade events before removing a firewall instance. Can only be set on PUT, not updatable via PATCH, Default will be 15.",
    ).nullish(),
    "networkProfile": NetworkProfileInput.describe("Network settings")
      .nullish(),
    "isPanoramaManaged": z.string().describe(
      "Panorama Managed: Default is False. Default will be CloudSec managed Known values: TRUE, FALSE.",
    ).nullish(),
    "isStrataCloudManaged": z.string().describe(
      "Strata Cloud Managed: Default is False. Default will be CloudSec managed Known values: TRUE, FALSE.",
    ).nullish(),
    "panoramaConfig": PanoramaConfigInput.describe("Panorama Configuration")
      .nullish(),
    "strataCloudManagerConfig": StrataCloudManagerConfigInput.describe(
      "Strata Cloud Manager Configuration, only applicable if Strata Cloud Manager is selected.",
    ).nullish(),
    "aigwConfig": z.object({
      "name": z.string().describe("AI Gateway name.").nullish(),
      "fqdnPrefix": z.string().describe(
        "Prefix of the AI Gateway fully qualified domain name.",
      ).nullish(),
      "publicIp": IPAddressInput.describe(
        "Public IP address the AI Gateway is exposed on.",
      ).nullish(),
      "port": z.number().int().describe("Port the AI Gateway listens on.")
        .nullish(),
    }).describe(
      "AI Gateway configuration. Required when firewallMode is AIRSM; must be absent for CNGFW firewalls.",
    ).nullish(),
    "associatedRulestack": RulestackDetailsInput.describe(
      "Associated Rulestack",
    ).nullish(),
    "dnsSettings": DNSSettingsInput.describe("DNS settings for Firewall")
      .nullish(),
    "frontEndSettings": z.array(FrontendSettingInput).describe(
      "Frontend settings for Firewall",
    ).nullish(),
    "planData": PlanDataInput.describe("Billing plan information.").nullish(),
    "marketplaceDetails": MarketplaceDetailsInput.describe(
      "Marketplace details",
    ).nullish(),
  }).describe(
    "The resource-specific properties for this resource. Set at create; cannot change.",
  ).nullish(),
  "identity": AzureResourceManagerManagedIdentityPropertiesInput.describe(
    "The managed service identities assigned to this resource.",
  ).nullish(),
});

/** Swamp extension model for PaloAltoNetworks.Cloudngfw/firewalls. Registered at `@swamp/azure/paloaltonetworks-cloudngfw/firewall`. */
export const model = {
  type: "@swamp/azure/paloaltonetworks-cloudngfw/firewall",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, name, tags, location, properties, identity",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.19.1",
      description: "Methods added: listByFirewalls",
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
        "PaloAltoNetworks.Cloudngfw/firewalls as last read from Azure",
      schema: FirewallResource,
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
      description: "A firewall found by list, named from its ARM ID",
      schema: FirewallResource,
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
        "Create the firewall, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a FirewallResource",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the firewall is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update a FirewallResource",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete a FirewallResource",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List firewall resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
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
    "getGlobalRulestack": {
      description: "Get Global Rulestack associated with the Firewall",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getGlobalRulestack"],
          "getGlobalRulestack",
          args,
          false,
        ),
    },
    "getLogProfile": {
      description: "Log Profile for Firewall",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getLogProfile"],
          "getLogProfile",
          args,
          false,
          "secretResult",
        ),
    },
    "getSupportInfo": {
      description: "support info for firewall.",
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
    "saveLogProfile": {
      description: "Log Profile for Firewall",
      arguments: z.object({
        "logType": z.string().describe(
          "One of possible log type Known values: TRAFFIC, THREAT, DECRYPTION, WILDFIRE, DLP, AUDIT.",
        ).nullish(),
        "logOption": z.string().describe(
          "Log option SAME/INDIVIDUAL Known values: SAME_DESTINATION, INDIVIDUAL_DESTINATION.",
        ).nullish(),
        "applicationInsights": ApplicationInsightsInput.describe(
          "Application Insight details",
        ).nullish(),
        "commonDestination": LogDestinationInput.describe(
          "Common destination configurations",
        ).nullish(),
        "trafficLogDestination": LogDestinationInput.describe(
          "Traffic destination configurations",
        ).nullish(),
        "threatLogDestination": LogDestinationInput.describe(
          "Threat destination configurations",
        ).nullish(),
        "decryptLogDestination": LogDestinationInput.describe(
          "Decrypt destination configurations",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["saveLogProfile"],
          "saveLogProfile",
          args,
          true,
        ),
    },
    "listByFirewalls": {
      description: "List FirewallStatusResource resources by Firewalls",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listByFirewalls"],
          "listByFirewalls",
          args,
          false,
        ),
    },
  },
};
