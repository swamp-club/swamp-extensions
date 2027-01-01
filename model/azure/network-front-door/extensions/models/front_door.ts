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

// Auto-generated extension model for @swamp/azure/network-front-door/front-door
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Network/frontDoors.
 *
 * Gets a Front Door with the specified Front Door name under the specified subscription and resource group.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/frontDoors/{frontDoorName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-04-01",
      "2025-11-01",
      "2025-10-01",
      "2021-06-01",
      "2020-05-01",
      "2020-04-01",
      "2020-01-01",
      "2019-05-01",
      "2019-04-01",
      "2018-08-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/frontDoors/{frontDoorName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-04-01",
      "2025-11-01",
      "2025-10-01",
      "2021-06-01",
      "2020-05-01",
      "2020-04-01",
      "2020-01-01",
      "2019-05-01",
      "2019-04-01",
      "2018-08-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/frontDoors/{frontDoorName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-04-01",
      "2025-11-01",
      "2025-10-01",
      "2021-06-01",
      "2020-05-01",
      "2020-04-01",
      "2020-01-01",
      "2019-05-01",
      "2019-04-01",
      "2018-08-01-preview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/frontDoors",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-04-01",
      "2025-11-01",
      "2025-10-01",
      "2021-06-01",
      "2020-05-01",
      "2020-04-01",
      "2020-01-01",
      "2019-05-01",
      "2019-04-01",
      "2018-08-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Network/frontDoors",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-04-01",
      "2025-11-01",
      "2025-10-01",
      "2021-06-01",
      "2020-05-01",
      "2020-04-01",
      "2020-01-01",
      "2019-05-01",
      "2019-04-01",
      "2018-08-01-preview",
    ],
  },
  "purgeContent": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/frontDoors/{frontDoorName}/purge",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "contentPaths",
        "wire": "contentPaths",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-04-01",
      "2025-11-01",
      "2025-10-01",
      "2021-06-01",
      "2020-05-01",
      "2020-04-01",
      "2020-01-01",
      "2019-05-01",
      "2019-04-01",
      "2018-08-01-preview",
    ],
  },
  "validateCustomDomain": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/frontDoors/{frontDoorName}/validateCustomDomain",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "hostName",
        "wire": "hostName",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-04-01",
      "2025-11-01",
      "2025-10-01",
      "2021-06-01",
      "2020-05-01",
      "2020-04-01",
      "2020-01-01",
      "2019-05-01",
      "2019-04-01",
      "2018-08-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Network",
    "resourceType": "frontDoors",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/frontDoors/{frontDoorName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "frontDoorName": "name",
    },
    "knownApiVersions": [
      "2026-04-01",
      "2025-11-01",
      "2025-10-01",
      "2021-06-01",
      "2020-05-01",
      "2020-04-01",
      "2020-01-01",
      "2019-05-01",
      "2019-04-01",
      "2018-08-01-preview",
    ],
    "fieldVersions": [
      [
        "location",
        "2019-04-01",
        null,
      ],
      [
        "tags",
        "2019-04-01",
        null,
      ],
      [
        "properties",
        "2019-04-01",
        null,
      ],
      [
        "properties.friendlyName",
        "2019-04-01",
        null,
      ],
      [
        "properties.routingRules",
        "2019-04-01",
        null,
      ],
      [
        "properties.routingRules[].id",
        "2019-04-01",
        null,
      ],
      [
        "properties.routingRules[].properties",
        "2019-04-01",
        null,
      ],
      [
        "properties.routingRules[].properties.frontendEndpoints",
        "2019-04-01",
        null,
      ],
      [
        "properties.routingRules[].properties.frontendEndpoints[].id",
        "2019-04-01",
        null,
      ],
      [
        "properties.routingRules[].properties.acceptedProtocols",
        "2019-04-01",
        null,
      ],
      [
        "properties.routingRules[].properties.patternsToMatch",
        "2019-04-01",
        null,
      ],
      [
        "properties.routingRules[].properties.enabledState",
        "2019-04-01",
        null,
      ],
      [
        "properties.routingRules[].properties.routeConfiguration",
        "2019-04-01",
        null,
      ],
      [
        "properties.routingRules[].properties.routeConfiguration.@odata.type",
        "2019-04-01",
        null,
      ],
      [
        "properties.routingRules[].properties.rulesEngine",
        "2020-01-01",
        null,
      ],
      [
        "properties.routingRules[].properties.rulesEngine.id",
        "2020-01-01",
        null,
      ],
      [
        "properties.routingRules[].properties.webApplicationFirewallPolicyLink",
        "2020-04-01",
        null,
      ],
      [
        "properties.routingRules[].properties.webApplicationFirewallPolicyLink.id",
        "2020-04-01",
        null,
      ],
      [
        "properties.routingRules[].name",
        "2019-04-01",
        null,
      ],
      [
        "properties.loadBalancingSettings",
        "2019-04-01",
        null,
      ],
      [
        "properties.loadBalancingSettings[].id",
        "2019-04-01",
        null,
      ],
      [
        "properties.loadBalancingSettings[].properties",
        "2019-04-01",
        null,
      ],
      [
        "properties.loadBalancingSettings[].properties.sampleSize",
        "2019-04-01",
        null,
      ],
      [
        "properties.loadBalancingSettings[].properties.successfulSamplesRequired",
        "2019-04-01",
        null,
      ],
      [
        "properties.loadBalancingSettings[].properties.additionalLatencyMilliseconds",
        "2019-04-01",
        null,
      ],
      [
        "properties.loadBalancingSettings[].name",
        "2019-04-01",
        null,
      ],
      [
        "properties.healthProbeSettings",
        "2019-04-01",
        null,
      ],
      [
        "properties.healthProbeSettings[].id",
        "2019-04-01",
        null,
      ],
      [
        "properties.healthProbeSettings[].properties",
        "2019-04-01",
        null,
      ],
      [
        "properties.healthProbeSettings[].properties.path",
        "2019-04-01",
        null,
      ],
      [
        "properties.healthProbeSettings[].properties.protocol",
        "2019-04-01",
        null,
      ],
      [
        "properties.healthProbeSettings[].properties.intervalInSeconds",
        "2019-04-01",
        null,
      ],
      [
        "properties.healthProbeSettings[].properties.healthProbeMethod",
        "2019-05-01",
        null,
      ],
      [
        "properties.healthProbeSettings[].properties.enabledState",
        "2019-05-01",
        null,
      ],
      [
        "properties.healthProbeSettings[].name",
        "2019-04-01",
        null,
      ],
      [
        "properties.backendPools",
        "2019-04-01",
        null,
      ],
      [
        "properties.backendPools[].id",
        "2019-04-01",
        null,
      ],
      [
        "properties.backendPools[].properties",
        "2019-04-01",
        null,
      ],
      [
        "properties.backendPools[].properties.backends",
        "2019-04-01",
        null,
      ],
      [
        "properties.backendPools[].properties.backends[].address",
        "2019-04-01",
        null,
      ],
      [
        "properties.backendPools[].properties.backends[].privateLinkAlias",
        "2020-01-01",
        null,
      ],
      [
        "properties.backendPools[].properties.backends[].privateLinkResourceId",
        "2020-05-01",
        null,
      ],
      [
        "properties.backendPools[].properties.backends[].privateLinkLocation",
        "2020-05-01",
        null,
      ],
      [
        "properties.backendPools[].properties.backends[].privateLinkApprovalMessage",
        "2020-01-01",
        null,
      ],
      [
        "properties.backendPools[].properties.backends[].httpPort",
        "2019-04-01",
        null,
      ],
      [
        "properties.backendPools[].properties.backends[].httpsPort",
        "2019-04-01",
        null,
      ],
      [
        "properties.backendPools[].properties.backends[].enabledState",
        "2019-04-01",
        null,
      ],
      [
        "properties.backendPools[].properties.backends[].priority",
        "2019-04-01",
        null,
      ],
      [
        "properties.backendPools[].properties.backends[].weight",
        "2019-04-01",
        null,
      ],
      [
        "properties.backendPools[].properties.backends[].backendHostHeader",
        "2019-04-01",
        null,
      ],
      [
        "properties.backendPools[].properties.loadBalancingSettings",
        "2019-04-01",
        null,
      ],
      [
        "properties.backendPools[].properties.loadBalancingSettings.id",
        "2019-04-01",
        null,
      ],
      [
        "properties.backendPools[].properties.healthProbeSettings",
        "2019-04-01",
        null,
      ],
      [
        "properties.backendPools[].properties.healthProbeSettings.id",
        "2019-04-01",
        null,
      ],
      [
        "properties.backendPools[].name",
        "2019-04-01",
        null,
      ],
      [
        "properties.frontendEndpoints",
        "2019-04-01",
        null,
      ],
      [
        "properties.frontendEndpoints[].id",
        "2019-04-01",
        null,
      ],
      [
        "properties.frontendEndpoints[].name",
        "2019-04-01",
        null,
      ],
      [
        "properties.frontendEndpoints[].properties",
        "2019-04-01",
        null,
      ],
      [
        "properties.frontendEndpoints[].properties.hostName",
        "2019-04-01",
        null,
      ],
      [
        "properties.frontendEndpoints[].properties.sessionAffinityEnabledState",
        "2019-04-01",
        null,
      ],
      [
        "properties.frontendEndpoints[].properties.sessionAffinityTtlSeconds",
        "2019-04-01",
        null,
      ],
      [
        "properties.frontendEndpoints[].properties.webApplicationFirewallPolicyLink",
        "2019-04-01",
        null,
      ],
      [
        "properties.frontendEndpoints[].properties.webApplicationFirewallPolicyLink.id",
        "2019-04-01",
        null,
      ],
      [
        "properties.backendPoolsSettings",
        "2019-04-01",
        null,
      ],
      [
        "properties.backendPoolsSettings.enforceCertificateNameCheck",
        "2019-04-01",
        null,
      ],
      [
        "properties.backendPoolsSettings.sendRecvTimeoutSeconds",
        "2019-05-01",
        null,
      ],
      [
        "properties.enabledState",
        "2019-04-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const SubResourceInput = z.object({
  "id": z.string().describe("Resource ID.").nullish(),
});

const RouteConfigurationInput = z.looseObject({
  "@odata.type": z.string(),
});

const RoutingRuleUpdateParametersWebApplicationFirewallPolicyLinkInput = z
  .object({
    "id": z.string().describe("Resource ID.").nullish(),
  });

const RoutingRulePropertiesInput = z.object({
  "frontendEndpoints": z.array(SubResourceInput).describe(
    "Frontend endpoints associated with this rule",
  ).nullish(),
  "acceptedProtocols": z.array(z.string()).describe(
    "Protocol schemes to match for this rule",
  ).nullish(),
  "patternsToMatch": z.array(z.string()).describe(
    "The route patterns of the rule.",
  ).nullish(),
  "enabledState": z.string().describe(
    "Whether to enable use of this rule. Permitted values are 'Enabled' or 'Disabled' Known values: Enabled, Disabled.",
  ).nullish(),
  "routeConfiguration": RouteConfigurationInput.describe(
    "A reference to the routing configuration.",
  ).nullish(),
  "rulesEngine": SubResourceInput.describe(
    "A reference to a specific Rules Engine Configuration to apply to this route.",
  ).nullish(),
  "webApplicationFirewallPolicyLink":
    RoutingRuleUpdateParametersWebApplicationFirewallPolicyLinkInput.describe(
      "Defines the Web Application Firewall policy for each routing rule (if applicable)",
    ).nullish(),
});

const RoutingRuleInput = z.object({
  "id": z.string().describe("Resource ID.").nullish(),
  "properties": RoutingRulePropertiesInput.describe(
    "Properties of the Front Door Routing Rule",
  ).nullish(),
  "name": z.string().describe("Resource name.").nullish(),
});

const LoadBalancingSettingsPropertiesInput = z.object({
  "sampleSize": z.number().int().describe(
    "The number of samples to consider for load balancing decisions",
  ).nullish(),
  "successfulSamplesRequired": z.number().int().describe(
    "The number of samples within the sample period that must succeed",
  ).nullish(),
  "additionalLatencyMilliseconds": z.number().int().describe(
    "The additional latency in milliseconds for probes to fall into the lowest latency bucket",
  ).nullish(),
});

const LoadBalancingSettingsModelInput = z.object({
  "id": z.string().describe("Resource ID.").nullish(),
  "properties": LoadBalancingSettingsPropertiesInput.describe(
    "Properties of the load balancing settings",
  ).nullish(),
  "name": z.string().describe("Resource name.").nullish(),
});

const HealthProbeSettingsPropertiesInput = z.object({
  "path": z.string().describe(
    "The path to use for the health probe. Default is /",
  ).nullish(),
  "protocol": z.string().describe(
    "Protocol scheme to use for this probe Known values: Http, Https.",
  ).nullish(),
  "intervalInSeconds": z.number().int().describe(
    "The number of seconds between health probes.",
  ).nullish(),
  "healthProbeMethod": z.string().describe(
    "Configures which HTTP method to use to probe the backends defined under backendPools. Known values: GET, HEAD.",
  ).nullish(),
  "enabledState": z.string().describe(
    "Whether to enable health probes to be made against backends defined under backendPools. Health probes can only be disabled if there is a single enabled backend in single enabled backend pool. Known values: Enabled, Disabled.",
  ).nullish(),
});

const HealthProbeSettingsModelInput = z.object({
  "id": z.string().describe("Resource ID.").nullish(),
  "properties": HealthProbeSettingsPropertiesInput.describe(
    "Properties of the health probe settings",
  ).nullish(),
  "name": z.string().describe("Resource name.").nullish(),
});

const BackendInput = z.object({
  "address": z.string().describe("Location of the backend (IP address or FQDN)")
    .nullish(),
  "privateLinkAlias": z.string().describe(
    "The Alias of the Private Link resource. Populating this optional field indicates that this backend is 'Private'",
  ).nullish(),
  "privateLinkResourceId": z.string().describe(
    "The Resource Id of the Private Link resource. Populating this optional field indicates that this backend is 'Private'",
  ).nullish(),
  "privateLinkLocation": z.string().describe(
    "The location of the Private Link resource. Required only if 'privateLinkResourceId' is populated",
  ).nullish(),
  "privateLinkApprovalMessage": z.string().describe(
    "A custom message to be included in the approval request to connect to the Private Link",
  ).nullish(),
  "httpPort": z.number().int().describe(
    "The HTTP TCP port number. Must be between 1 and 65535.",
  ).nullish(),
  "httpsPort": z.number().int().describe(
    "The HTTPS TCP port number. Must be between 1 and 65535.",
  ).nullish(),
  "enabledState": z.string().describe(
    "Whether to enable use of this backend. Permitted values are 'Enabled' or 'Disabled' Known values: Enabled, Disabled.",
  ).nullish(),
  "priority": z.number().int().describe(
    "Priority to use for load balancing. Higher priorities will not be used for load balancing if any lower priority backend is healthy.",
  ).nullish(),
  "weight": z.number().int().describe(
    "Weight of this endpoint for load balancing purposes.",
  ).nullish(),
  "backendHostHeader": z.string().describe(
    "The value to use as the host header sent to the backend. If blank or unspecified, this defaults to the incoming host.",
  ).nullish(),
});

const BackendPoolPropertiesInput = z.object({
  "backends": z.array(BackendInput).describe(
    "The set of backends for this pool",
  ).nullish(),
  "loadBalancingSettings": SubResourceInput.describe(
    "Load balancing settings for a backend pool",
  ).nullish(),
  "healthProbeSettings": SubResourceInput.describe(
    "L7 health probe settings for a backend pool",
  ).nullish(),
});

const BackendPoolInput = z.object({
  "id": z.string().describe("Resource ID.").nullish(),
  "properties": BackendPoolPropertiesInput.describe(
    "Properties of the Front Door Backend Pool",
  ).nullish(),
  "name": z.string().describe("Resource name.").nullish(),
});

const FrontendEndpointUpdateParametersWebApplicationFirewallPolicyLinkInput = z
  .object({
    "id": z.string().describe("Resource ID.").nullish(),
  });

const FrontendEndpointPropertiesInput = z.object({
  "hostName": z.string().describe(
    "The host name of the frontendEndpoint. Must be a domain name.",
  ).nullish(),
  "sessionAffinityEnabledState": z.string().describe(
    "Whether to allow session affinity on this host. Valid options are 'Enabled' or 'Disabled' Known values: Enabled, Disabled.",
  ).nullish(),
  "sessionAffinityTtlSeconds": z.number().int().describe(
    "UNUSED. This field will be ignored. The TTL to use in seconds for session affinity, if applicable.",
  ).nullish(),
  "webApplicationFirewallPolicyLink":
    FrontendEndpointUpdateParametersWebApplicationFirewallPolicyLinkInput
      .describe(
        "Defines the Web Application Firewall policy for each host (if applicable)",
      ).nullish(),
});

const FrontendEndpointInput = z.object({
  "id": z.string().describe("Resource ID.").nullish(),
  "name": z.string().describe("Resource name.").nullish(),
  "properties": FrontendEndpointPropertiesInput.describe(
    "Properties of the Frontend endpoint",
  ).nullish(),
});

const BackendPoolsSettingsInput = z.object({
  "enforceCertificateNameCheck": z.string().describe(
    "Whether to enforce certificate name check on HTTPS requests to all backend pools. No effect on non-HTTPS requests. Known values: Enabled, Disabled.",
  ).nullish(),
  "sendRecvTimeoutSeconds": z.number().int().describe(
    "Send and receive timeout on forwarding request to the backend. When timeout is reached, the request fails and returns.",
  ).nullish(),
});

const FrontDoorPropertiesInput = z.object({
  "friendlyName": z.string().describe("A friendly name for the frontDoor")
    .nullish(),
  "routingRules": z.array(RoutingRuleInput).describe(
    "Routing rules associated with this Front Door.",
  ).nullish(),
  "loadBalancingSettings": z.array(LoadBalancingSettingsModelInput).describe(
    "Load balancing settings associated with this Front Door instance.",
  ).nullish(),
  "healthProbeSettings": z.array(HealthProbeSettingsModelInput).describe(
    "Health probe settings associated with this Front Door instance.",
  ).nullish(),
  "backendPools": z.array(BackendPoolInput).describe(
    "Backend pools available to routing rules.",
  ).nullish(),
  "frontendEndpoints": z.array(FrontendEndpointInput).describe(
    "Frontend endpoints available to routing rules.",
  ).nullish(),
  "backendPoolsSettings": BackendPoolsSettingsInput.describe(
    "Settings for all backendPools",
  ).nullish(),
  "enabledState": z.string().describe(
    "Operational status of the Front Door load balancer. Permitted values are 'Enabled' or 'Disabled' Known values: Enabled, Disabled.",
  ).nullish(),
});

const SubResourceCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const CacheConfigurationCreate: z.ZodType = z.object({
  "queryParameterStripDirective": z.string().nullish(),
  "queryParameters": z.string().nullish(),
  "dynamicCompression": z.string().nullish(),
  "cacheDuration": z.string().nullish(),
});

const ForwardingConfigurationCreate: z.ZodType = z.looseObject({
  "@odata.type": z.literal(
    "#Microsoft.Azure.FrontDoor.Models.FrontdoorForwardingConfiguration",
  ),
  "customForwardingPath": z.string().nullish(),
  "forwardingProtocol": z.string().nullish(),
  "cacheConfiguration": CacheConfigurationCreate.nullish(),
  "backendPool": SubResourceCreate.nullish(),
});

const RedirectConfigurationCreate: z.ZodType = z.looseObject({
  "@odata.type": z.literal(
    "#Microsoft.Azure.FrontDoor.Models.FrontdoorRedirectConfiguration",
  ),
  "redirectType": z.string().nullish(),
  "redirectProtocol": z.string().nullish(),
  "customHost": z.string().nullish(),
  "customPath": z.string().nullish(),
  "customFragment": z.string().nullish(),
  "customQueryString": z.string().nullish(),
});

const RouteConfigurationCreate: z.ZodType = z.union([
  ForwardingConfigurationCreate,
  RedirectConfigurationCreate,
  z.object({
    "@odata.type": z.string().nullish(),
  }),
]);

const RoutingRuleUpdateParametersWebApplicationFirewallPolicyLinkCreate:
  z.ZodType = z.object({
    "id": z.string().nullish(),
  });

const RoutingRulePropertiesCreate: z.ZodType = z.object({
  "frontendEndpoints": z.array(SubResourceCreate).nullish(),
  "acceptedProtocols": z.array(z.string()).nullish(),
  "patternsToMatch": z.array(z.string()).nullish(),
  "enabledState": z.string().nullish(),
  "routeConfiguration": RouteConfigurationCreate.nullish(),
  "rulesEngine": SubResourceCreate.nullish(),
  "webApplicationFirewallPolicyLink":
    RoutingRuleUpdateParametersWebApplicationFirewallPolicyLinkCreate.nullish(),
});

const RoutingRuleCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "properties": RoutingRulePropertiesCreate.nullish(),
  "name": z.string().nullish(),
});

const LoadBalancingSettingsPropertiesCreate: z.ZodType = z.object({
  "sampleSize": z.number().int().nullish(),
  "successfulSamplesRequired": z.number().int().nullish(),
  "additionalLatencyMilliseconds": z.number().int().nullish(),
});

const LoadBalancingSettingsModelCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "properties": LoadBalancingSettingsPropertiesCreate.nullish(),
  "name": z.string().nullish(),
});

const HealthProbeSettingsPropertiesCreate: z.ZodType = z.object({
  "path": z.string().nullish(),
  "protocol": z.string().nullish(),
  "intervalInSeconds": z.number().int().nullish(),
  "healthProbeMethod": z.string().nullish(),
  "enabledState": z.string().nullish(),
});

const HealthProbeSettingsModelCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "properties": HealthProbeSettingsPropertiesCreate.nullish(),
  "name": z.string().nullish(),
});

const BackendCreate: z.ZodType = z.object({
  "address": z.string().nullish(),
  "privateLinkAlias": z.string().nullish(),
  "privateLinkResourceId": z.string().nullish(),
  "privateLinkLocation": z.string().nullish(),
  "privateLinkApprovalMessage": z.string().nullish(),
  "httpPort": z.number().int().nullish(),
  "httpsPort": z.number().int().nullish(),
  "enabledState": z.string().nullish(),
  "priority": z.number().int().nullish(),
  "weight": z.number().int().nullish(),
  "backendHostHeader": z.string().nullish(),
});

const BackendPoolPropertiesCreate: z.ZodType = z.object({
  "backends": z.array(BackendCreate).nullish(),
  "loadBalancingSettings": SubResourceCreate.nullish(),
  "healthProbeSettings": SubResourceCreate.nullish(),
});

const BackendPoolCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "properties": BackendPoolPropertiesCreate.nullish(),
  "name": z.string().nullish(),
});

const FrontendEndpointUpdateParametersWebApplicationFirewallPolicyLinkCreate:
  z.ZodType = z.object({
    "id": z.string().nullish(),
  });

const FrontendEndpointPropertiesCreate: z.ZodType = z.object({
  "hostName": z.string().nullish(),
  "sessionAffinityEnabledState": z.string().nullish(),
  "sessionAffinityTtlSeconds": z.number().int().nullish(),
  "webApplicationFirewallPolicyLink":
    FrontendEndpointUpdateParametersWebApplicationFirewallPolicyLinkCreate
      .nullish(),
});

const FrontendEndpointCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "name": z.string().nullish(),
  "properties": FrontendEndpointPropertiesCreate.nullish(),
});

const BackendPoolsSettingsCreate: z.ZodType = z.object({
  "enforceCertificateNameCheck": z.string().nullish(),
  "sendRecvTimeoutSeconds": z.number().int().nullish(),
});

const FrontDoorPropertiesCreate: z.ZodType = z.object({
  "friendlyName": z.string().nullish(),
  "routingRules": z.array(RoutingRuleCreate).nullish(),
  "loadBalancingSettings": z.array(LoadBalancingSettingsModelCreate).nullish(),
  "healthProbeSettings": z.array(HealthProbeSettingsModelCreate).nullish(),
  "backendPools": z.array(BackendPoolCreate).nullish(),
  "frontendEndpoints": z.array(FrontendEndpointCreate).nullish(),
  "backendPoolsSettings": BackendPoolsSettingsCreate.nullish(),
  "enabledState": z.string().nullish(),
});

const SubResource = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
});

const RouteConfiguration = z.looseObject({
  "@odata.type": z.string().nullish(),
});

const RoutingRuleUpdateParametersWebApplicationFirewallPolicyLink = z
  .looseObject({
    "id": z.string().describe("Resource ID.").nullish(),
  });

const RoutingRuleProperties = z.looseObject({
  "frontendEndpoints": z.array(SubResource).describe(
    "Frontend endpoints associated with this rule",
  ).nullish(),
  "acceptedProtocols": z.array(z.string()).describe(
    "Protocol schemes to match for this rule",
  ).nullish(),
  "patternsToMatch": z.array(z.string()).describe(
    "The route patterns of the rule.",
  ).nullish(),
  "enabledState": z.string().describe(
    "Whether to enable use of this rule. Permitted values are 'Enabled' or 'Disabled'",
  ).nullish(),
  "routeConfiguration": RouteConfiguration.describe(
    "A reference to the routing configuration.",
  ).nullish(),
  "rulesEngine": SubResource.describe(
    "A reference to a specific Rules Engine Configuration to apply to this route.",
  ).nullish(),
  "webApplicationFirewallPolicyLink":
    RoutingRuleUpdateParametersWebApplicationFirewallPolicyLink.describe(
      "Defines the Web Application Firewall policy for each routing rule (if applicable)",
    ).nullish(),
  "resourceState": z.string().describe("Resource status.").nullish(),
});

const RoutingRule = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "properties": RoutingRuleProperties.describe(
    "Properties of the Front Door Routing Rule",
  ).nullish(),
  "name": z.string().describe("Resource name.").nullish(),
  "type": z.string().describe("Resource type.").nullish(),
});

const LoadBalancingSettingsProperties = z.looseObject({
  "sampleSize": z.number().int().describe(
    "The number of samples to consider for load balancing decisions",
  ).nullish(),
  "successfulSamplesRequired": z.number().int().describe(
    "The number of samples within the sample period that must succeed",
  ).nullish(),
  "additionalLatencyMilliseconds": z.number().int().describe(
    "The additional latency in milliseconds for probes to fall into the lowest latency bucket",
  ).nullish(),
  "resourceState": z.string().describe("Resource status.").nullish(),
});

const LoadBalancingSettingsModel = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "properties": LoadBalancingSettingsProperties.describe(
    "Properties of the load balancing settings",
  ).nullish(),
  "name": z.string().describe("Resource name.").nullish(),
  "type": z.string().describe("Resource type.").nullish(),
});

const HealthProbeSettingsProperties = z.looseObject({
  "path": z.string().describe(
    "The path to use for the health probe. Default is /",
  ).nullish(),
  "protocol": z.string().describe("Protocol scheme to use for this probe")
    .nullish(),
  "intervalInSeconds": z.number().int().describe(
    "The number of seconds between health probes.",
  ).nullish(),
  "healthProbeMethod": z.string().describe(
    "Configures which HTTP method to use to probe the backends defined under backendPools.",
  ).nullish(),
  "enabledState": z.string().describe(
    "Whether to enable health probes to be made against backends defined under backendPools. Health probes can only be disabled if there is a single enabled backend in single enabled backend pool.",
  ).nullish(),
  "resourceState": z.string().describe("Resource status.").nullish(),
});

const HealthProbeSettingsModel = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "properties": HealthProbeSettingsProperties.describe(
    "Properties of the health probe settings",
  ).nullish(),
  "name": z.string().describe("Resource name.").nullish(),
  "type": z.string().describe("Resource type.").nullish(),
});

const Backend = z.looseObject({
  "address": z.string().describe("Location of the backend (IP address or FQDN)")
    .nullish(),
  "privateLinkAlias": z.string().describe(
    "The Alias of the Private Link resource. Populating this optional field indicates that this backend is 'Private'",
  ).nullish(),
  "privateLinkResourceId": z.string().describe(
    "The Resource Id of the Private Link resource. Populating this optional field indicates that this backend is 'Private'",
  ).nullish(),
  "privateLinkLocation": z.string().describe(
    "The location of the Private Link resource. Required only if 'privateLinkResourceId' is populated",
  ).nullish(),
  "privateEndpointStatus": z.string().describe(
    "The Approval status for the connection to the Private Link",
  ).nullish(),
  "privateLinkApprovalMessage": z.string().describe(
    "A custom message to be included in the approval request to connect to the Private Link",
  ).nullish(),
  "httpPort": z.number().int().describe(
    "The HTTP TCP port number. Must be between 1 and 65535.",
  ).nullish(),
  "httpsPort": z.number().int().describe(
    "The HTTPS TCP port number. Must be between 1 and 65535.",
  ).nullish(),
  "enabledState": z.string().describe(
    "Whether to enable use of this backend. Permitted values are 'Enabled' or 'Disabled'",
  ).nullish(),
  "priority": z.number().int().describe(
    "Priority to use for load balancing. Higher priorities will not be used for load balancing if any lower priority backend is healthy.",
  ).nullish(),
  "weight": z.number().int().describe(
    "Weight of this endpoint for load balancing purposes.",
  ).nullish(),
  "backendHostHeader": z.string().describe(
    "The value to use as the host header sent to the backend. If blank or unspecified, this defaults to the incoming host.",
  ).nullish(),
});

const BackendPoolProperties = z.looseObject({
  "backends": z.array(Backend).describe("The set of backends for this pool")
    .nullish(),
  "loadBalancingSettings": SubResource.describe(
    "Load balancing settings for a backend pool",
  ).nullish(),
  "healthProbeSettings": SubResource.describe(
    "L7 health probe settings for a backend pool",
  ).nullish(),
  "resourceState": z.string().describe("Resource status.").nullish(),
});

const BackendPool = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "properties": BackendPoolProperties.describe(
    "Properties of the Front Door Backend Pool",
  ).nullish(),
  "name": z.string().describe("Resource name.").nullish(),
  "type": z.string().describe("Resource type.").nullish(),
});

const FrontendEndpointUpdateParametersWebApplicationFirewallPolicyLink = z
  .looseObject({
    "id": z.string().describe("Resource ID.").nullish(),
  });

const KeyVaultCertificateSourceParametersVault = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
});

const KeyVaultCertificateSourceParameters = z.looseObject({
  "vault": KeyVaultCertificateSourceParametersVault.describe(
    "The Key Vault containing the SSL certificate",
  ).nullish(),
  "secretName": z.string().describe(
    "The name of the Key Vault secret representing the full certificate PFX",
  ).nullish(),
  "secretVersion": z.string().describe(
    "The version of the Key Vault secret representing the full certificate PFX",
  ).nullish(),
});

const FrontDoorCertificateSourceParameters = z.looseObject({
  "certificateType": z.string().describe(
    "Defines the type of the certificate used for secure connections to a frontendEndpoint",
  ).nullish(),
});

const CustomHttpsConfiguration = z.looseObject({
  "certificateSource": z.string().describe(
    "Defines the source of the SSL certificate",
  ).nullish(),
  "protocolType": z.string().describe(
    "Defines the TLS extension protocol that is used for secure delivery",
  ).nullish(),
  "minimumTlsVersion": z.string().describe(
    "The minimum TLS version required from the clients to establish an SSL handshake with Front Door.",
  ).nullish(),
  "keyVaultCertificateSourceParameters": KeyVaultCertificateSourceParameters
    .describe(
      "KeyVault certificate source parameters (if certificateSource=AzureKeyVault)",
    ).nullish(),
  "frontDoorCertificateSourceParameters": FrontDoorCertificateSourceParameters
    .describe(
      "Parameters required for enabling SSL with Front Door-managed certificates (if certificateSource=FrontDoor)",
    ).nullish(),
});

const FrontendEndpointProperties = z.looseObject({
  "hostName": z.string().describe(
    "The host name of the frontendEndpoint. Must be a domain name.",
  ).nullish(),
  "sessionAffinityEnabledState": z.string().describe(
    "Whether to allow session affinity on this host. Valid options are 'Enabled' or 'Disabled'",
  ).nullish(),
  "sessionAffinityTtlSeconds": z.number().int().describe(
    "UNUSED. This field will be ignored. The TTL to use in seconds for session affinity, if applicable.",
  ).nullish(),
  "webApplicationFirewallPolicyLink":
    FrontendEndpointUpdateParametersWebApplicationFirewallPolicyLink.describe(
      "Defines the Web Application Firewall policy for each host (if applicable)",
    ).nullish(),
  "resourceState": z.string().describe("Resource status.").nullish(),
  "customHttpsProvisioningState": z.string().describe(
    "Provisioning status of Custom Https of the frontendEndpoint.",
  ).nullish(),
  "customHttpsProvisioningSubstate": z.string().describe(
    "Provisioning substate shows the progress of custom HTTPS enabling/disabling process step by step.",
  ).nullish(),
  "customHttpsConfiguration": CustomHttpsConfiguration.describe(
    "The configuration specifying how to enable HTTPS",
  ).nullish(),
});

const FrontendEndpoint = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "name": z.string().describe("Resource name.").nullish(),
  "type": z.string().describe("Resource type.").nullish(),
  "properties": FrontendEndpointProperties.describe(
    "Properties of the Frontend endpoint",
  ).nullish(),
});

const BackendPoolsSettings = z.looseObject({
  "enforceCertificateNameCheck": z.string().describe(
    "Whether to enforce certificate name check on HTTPS requests to all backend pools. No effect on non-HTTPS requests.",
  ).nullish(),
  "sendRecvTimeoutSeconds": z.number().int().describe(
    "Send and receive timeout on forwarding request to the backend. When timeout is reached, the request fails and returns.",
  ).nullish(),
});

const HeaderAction = z.looseObject({
  "headerActionType": z.string().describe(
    "Which type of manipulation to apply to the header.",
  ).nullish(),
  "headerName": z.string().describe(
    "The name of the header this action will apply to.",
  ).nullish(),
  "value": z.string().describe(
    "The value to update the given header name with. This value is not used if the actionType is Delete.",
  ).nullish(),
});

const RulesEngineAction = z.looseObject({
  "requestHeaderActions": z.array(HeaderAction).describe(
    "A list of header actions to apply from the request from AFD to the origin.",
  ).nullish(),
  "responseHeaderActions": z.array(HeaderAction).describe(
    "A list of header actions to apply from the response from AFD to the client.",
  ).nullish(),
  "routeConfigurationOverride": RouteConfiguration.describe(
    "Override the route configuration.",
  ).nullish(),
});

const RulesEngineMatchCondition = z.looseObject({
  "rulesEngineMatchVariable": z.string().describe("Match Variable").nullish(),
  "selector": z.string().describe(
    "Name of selector in RequestHeader or RequestBody to be matched",
  ).nullish(),
  "rulesEngineOperator": z.string().describe(
    "Describes operator to apply to the match condition.",
  ).nullish(),
  "negateCondition": z.boolean().describe(
    "Describes if this is negate condition or not",
  ).nullish(),
  "rulesEngineMatchValue": z.array(z.string()).describe(
    "Match values to match against. The operator will apply to each value in here with OR semantics. If any of them match the variable with the given operator this match condition is considered a match.",
  ).nullish(),
  "transforms": z.array(z.string()).describe("List of transforms").nullish(),
});

const RulesEngineRule = z.looseObject({
  "name": z.string().describe("A name to refer to this specific rule.")
    .nullish(),
  "priority": z.number().int().describe("A priority assigned to this rule.")
    .nullish(),
  "action": RulesEngineAction.describe(
    "Actions to perform on the request and response if all of the match conditions are met.",
  ).nullish(),
  "matchConditions": z.array(RulesEngineMatchCondition).describe(
    "A list of match conditions that must meet in order for the actions of this rule to run. Having no match conditions means the actions will always run.",
  ).nullish(),
  "matchProcessingBehavior": z.string().describe(
    "If this rule is a match should the rules engine continue running the remaining rules or stop. If not present, defaults to Continue.",
  ).nullish(),
});

const RulesEngineProperties = z.looseObject({
  "rules": z.array(RulesEngineRule).describe(
    "A list of rules that define a particular Rules Engine Configuration.",
  ).nullish(),
  "resourceState": z.string().describe("Resource status.").nullish(),
});

const RulesEngine = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "name": z.string().describe("Resource name.").nullish(),
  "type": z.string().describe("Resource type.").nullish(),
  "properties": RulesEngineProperties.describe(
    "Properties of the Rules Engine Configuration.",
  ).nullish(),
});

const FrontDoorProperties = z.looseObject({
  "friendlyName": z.string().describe("A friendly name for the frontDoor")
    .nullish(),
  "routingRules": z.array(RoutingRule).describe(
    "Routing rules associated with this Front Door.",
  ).nullish(),
  "loadBalancingSettings": z.array(LoadBalancingSettingsModel).describe(
    "Load balancing settings associated with this Front Door instance.",
  ).nullish(),
  "healthProbeSettings": z.array(HealthProbeSettingsModel).describe(
    "Health probe settings associated with this Front Door instance.",
  ).nullish(),
  "backendPools": z.array(BackendPool).describe(
    "Backend pools available to routing rules.",
  ).nullish(),
  "frontendEndpoints": z.array(FrontendEndpoint).describe(
    "Frontend endpoints available to routing rules.",
  ).nullish(),
  "backendPoolsSettings": BackendPoolsSettings.describe(
    "Settings for all backendPools",
  ).nullish(),
  "enabledState": z.string().describe(
    "Operational status of the Front Door load balancer. Permitted values are 'Enabled' or 'Disabled'",
  ).nullish(),
  "resourceState": z.string().describe("Resource status of the Front Door.")
    .nullish(),
  "provisioningState": z.string().describe(
    "Provisioning state of the Front Door.",
  ).nullish(),
  "cname": z.string().describe(
    "The host that each frontendEndpoint must CNAME to.",
  ).nullish(),
  "frontdoorId": z.string().describe("The Id of the frontdoor.").nullish(),
  "rulesEngines": z.array(RulesEngine).describe(
    "Rules Engine Configurations available to routing rules.",
  ).nullish(),
  "extendedProperties": z.record(z.string(), z.string().nullable()).describe(
    "Key-Value pair representing additional properties for frontdoor.",
  ).nullish(),
});

const FrontDoor = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "name": z.string().describe("Resource name.").nullish(),
  "type": z.string().describe("Resource type.").nullish(),
  "location": z.string().describe("Resource location.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "properties": FrontDoorProperties.describe(
    "Properties of the Front Door Load Balancer",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "location": z.string().nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": FrontDoorPropertiesCreate.nullish(),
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
  "name": z.string().describe(
    "Name of the front-door (path parameter frontDoorName).",
  ).optional(),
  "location": z.string().describe("Resource location.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "properties": FrontDoorPropertiesInput.describe(
    "Properties of the Front Door Load Balancer",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Network/frontDoors. Registered at `@swamp/azure/network-front-door/front-door`. */
export const model = {
  type: "@swamp/azure/network-front-door/front-door",
  version: "2027.01.01.1",
  upgrades: [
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
      description: "Microsoft.Network/frontDoors as last read from Azure",
      schema: FrontDoor,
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
      description: "A front-door found by list, named from its ARM ID",
      schema: FrontDoor,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the front-door, or converge it to the definition (PUT is idempotent).",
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
        "Gets a Front Door with the specified Front Door name under the specified subscription and resource group.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the front-door is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description:
        "Deletes an existing Front Door with the specified parameters.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List front-door resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, list.",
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
    "purgeContent": {
      description: "Removes a content from Front Door.",
      arguments: z.object({
        "contentPaths": z.array(z.string()).describe(
          "The path to the content to be purged. Can describe a file path or a wild card directory.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["purgeContent"],
          "purgeContent",
          args,
          true,
        ),
    },
    "validateCustomDomain": {
      description:
        "Validates the custom domain mapping to ensure it maps to the correct Front Door endpoint in DNS.",
      arguments: z.object({
        "hostName": z.string().describe(
          "The host name of the custom domain. Must be a domain name.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["validateCustomDomain"],
          "validateCustomDomain",
          args,
          true,
        ),
    },
  },
};
