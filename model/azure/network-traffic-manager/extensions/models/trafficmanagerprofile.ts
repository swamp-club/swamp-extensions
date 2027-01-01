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

// Auto-generated extension model for @swamp/azure/network-traffic-manager/trafficmanagerprofile
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Network/trafficmanagerprofiles.
 *
 * Gets a Traffic Manager profile.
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
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/trafficmanagerprofiles/{profileName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2025-01-01-preview",
      "2024-04-01-preview",
      "2022-04-01-preview",
      "2022-04-01",
      "2018-08-01",
      "2018-04-01",
      "2018-03-01",
      "2018-02-01",
      "2017-05-01",
      "2017-03-01",
      "2015-11-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/trafficmanagerprofiles/{profileName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2025-01-01-preview",
      "2024-04-01-preview",
      "2022-04-01-preview",
      "2022-04-01",
      "2018-08-01",
      "2018-04-01",
      "2018-03-01",
      "2018-02-01",
      "2017-05-01",
      "2017-03-01",
      "2015-11-01",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/trafficmanagerprofiles/{profileName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2025-01-01-preview",
      "2024-04-01-preview",
      "2022-04-01-preview",
      "2022-04-01",
      "2018-08-01",
      "2018-04-01",
      "2018-03-01",
      "2018-02-01",
      "2017-05-01",
      "2017-03-01",
      "2015-11-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/trafficmanagerprofiles/{profileName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2025-01-01-preview",
      "2024-04-01-preview",
      "2022-04-01-preview",
      "2022-04-01",
      "2018-08-01",
      "2018-04-01",
      "2018-03-01",
      "2018-02-01",
      "2017-05-01",
      "2017-03-01",
      "2015-11-01",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/trafficmanagerprofiles",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2025-01-01-preview",
      "2024-04-01-preview",
      "2022-04-01-preview",
      "2022-04-01",
      "2018-08-01",
      "2018-04-01",
      "2018-03-01",
      "2018-02-01",
      "2017-05-01",
      "2017-03-01",
      "2015-11-01",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Network/trafficmanagerprofiles",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2025-01-01-preview",
      "2024-04-01-preview",
      "2022-04-01-preview",
      "2022-04-01",
      "2018-08-01",
      "2018-04-01",
      "2018-03-01",
      "2018-02-01",
      "2017-05-01",
      "2017-03-01",
      "2015-11-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Network",
    "resourceType": "trafficmanagerprofiles",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/trafficmanagerprofiles/{profileName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "profileName": "name",
    },
    "knownApiVersions": [
      "2026-09-01",
      "2025-01-01-preview",
      "2024-04-01-preview",
      "2022-04-01-preview",
      "2022-04-01",
      "2018-08-01",
      "2018-04-01",
      "2018-03-01",
      "2018-02-01",
      "2017-05-01",
      "2017-03-01",
      "2015-11-01",
    ],
    "fieldVersions": [
      [
        "id",
        "2018-03-01",
        null,
      ],
      [
        "name",
        "2018-03-01",
        null,
      ],
      [
        "type",
        "2018-03-01",
        null,
      ],
      [
        "properties.monitorConfig.intervalInSeconds",
        "2017-05-01",
        null,
      ],
      [
        "properties.monitorConfig.timeoutInSeconds",
        "2017-05-01",
        null,
      ],
      [
        "properties.monitorConfig.toleratedNumberOfFailures",
        "2017-05-01",
        null,
      ],
      [
        "properties.monitorConfig.customHeaders",
        "2018-03-01",
        null,
      ],
      [
        "properties.monitorConfig.customHeaders[].name",
        "2018-03-01",
        null,
      ],
      [
        "properties.monitorConfig.customHeaders[].value",
        "2018-03-01",
        null,
      ],
      [
        "properties.monitorConfig.expectedStatusCodeRanges",
        "2018-03-01",
        null,
      ],
      [
        "properties.monitorConfig.expectedStatusCodeRanges[].min",
        "2018-03-01",
        null,
      ],
      [
        "properties.monitorConfig.expectedStatusCodeRanges[].max",
        "2018-03-01",
        null,
      ],
      [
        "properties.endpoints[].properties.minChildEndpointsIPv4",
        "2018-08-01",
        null,
      ],
      [
        "properties.endpoints[].properties.minChildEndpointsIPv6",
        "2018-08-01",
        null,
      ],
      [
        "properties.endpoints[].properties.geoMapping",
        "2017-03-01",
        null,
      ],
      [
        "properties.endpoints[].properties.subnets",
        "2018-04-01",
        null,
      ],
      [
        "properties.endpoints[].properties.subnets[].first",
        "2018-04-01",
        null,
      ],
      [
        "properties.endpoints[].properties.subnets[].last",
        "2018-04-01",
        null,
      ],
      [
        "properties.endpoints[].properties.subnets[].scope",
        "2018-04-01",
        null,
      ],
      [
        "properties.endpoints[].properties.customHeaders",
        "2018-03-01",
        null,
      ],
      [
        "properties.endpoints[].properties.customHeaders[].name",
        "2018-03-01",
        null,
      ],
      [
        "properties.endpoints[].properties.customHeaders[].value",
        "2018-03-01",
        null,
      ],
      [
        "properties.endpoints[].properties.alwaysServe",
        "2022-04-01",
        null,
      ],
      [
        "properties.trafficViewEnrollmentStatus",
        "2018-02-01",
        null,
      ],
      [
        "properties.allowedEndpointRecordTypes",
        "2018-08-01",
        null,
      ],
      [
        "properties.maxReturn",
        "2018-04-01",
        null,
      ],
      [
        "properties.recordType",
        "2026-09-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const DnsConfigInput = z.object({
  "relativeName": z.string().describe(
    "The relative DNS name provided by this Traffic Manager profile. This value is combined with the DNS domain name used by Azure Traffic Manager to form the fully-qualified domain name (FQDN) of the profile.",
  ).nullish(),
  "ttl": z.number().int().describe(
    "The DNS Time-To-Live (TTL), in seconds. This informs the local DNS resolvers and DNS clients how long to cache DNS responses provided by this Traffic Manager profile.",
  ).nullish(),
});

const MonitorConfigCustomHeadersItemInput = z.object({
  "name": z.string().describe("Header name.").nullish(),
  "value": z.string().describe("Header value.").nullish(),
});

const MonitorConfigExpectedStatusCodeRangesItemInput = z.object({
  "min": z.number().int().describe("Min status code.").nullish(),
  "max": z.number().int().describe("Max status code.").nullish(),
});

const MonitorConfigInput = z.object({
  "profileMonitorStatus": z.string().describe(
    "The profile-level monitoring status of the Traffic Manager profile. Known values: CheckingEndpoints, Online, Degraded, Disabled, Inactive.",
  ).nullish(),
  "protocol": z.string().describe(
    "The protocol (HTTP, HTTPS or TCP) used to probe for endpoint health. Known values: HTTP, HTTPS, TCP.",
  ).nullish(),
  "port": z.number().int().describe(
    "The TCP port used to probe for endpoint health.",
  ).nullish(),
  "path": z.string().describe(
    "The path relative to the endpoint domain name used to probe for endpoint health.",
  ).nullish(),
  "intervalInSeconds": z.number().int().describe(
    "The monitor interval for endpoints in this profile. This is the interval at which Traffic Manager will check the health of each endpoint in this profile.",
  ).nullish(),
  "timeoutInSeconds": z.number().int().describe(
    "The monitor timeout for endpoints in this profile. This is the time that Traffic Manager allows endpoints in this profile to response to the health check.",
  ).nullish(),
  "toleratedNumberOfFailures": z.number().int().describe(
    "The number of consecutive failed health check that Traffic Manager tolerates before declaring an endpoint in this profile Degraded after the next failed health check.",
  ).nullish(),
  "customHeaders": z.array(MonitorConfigCustomHeadersItemInput).describe(
    "List of custom headers.",
  ).nullish(),
  "expectedStatusCodeRanges": z.array(
    MonitorConfigExpectedStatusCodeRangesItemInput,
  ).describe("List of expected status code ranges.").nullish(),
});

const EndpointPropertiesSubnetsItemInput = z.object({
  "first": z.string().describe("First address in the subnet.").nullish(),
  "last": z.string().describe("Last address in the subnet.").nullish(),
  "scope": z.number().int().describe(
    "Block size (number of leading bits in the subnet mask).",
  ).nullish(),
});

const EndpointPropertiesCustomHeadersItemInput = z.object({
  "name": z.string().describe("Header name.").nullish(),
  "value": z.string().describe("Header value.").nullish(),
});

const EndpointPropertiesInput = z.object({
  "targetResourceId": z.string().describe(
    "The Azure Resource URI of the of the endpoint. Not applicable to endpoints of type 'ExternalEndpoints'.",
  ).nullish(),
  "target": z.string().describe(
    "The fully-qualified DNS name or IP address of the endpoint. Traffic Manager returns this value in DNS responses to direct traffic to this endpoint.",
  ).nullish(),
  "endpointStatus": z.string().describe(
    "The status of the endpoint. If the endpoint is Enabled, it is probed for endpoint health and is included in the traffic routing method. Known values: Enabled, Disabled.",
  ).nullish(),
  "weight": z.number().int().describe(
    "The weight of this endpoint when using the 'Weighted' traffic routing method. Possible values are from 1 to 1000.",
  ).nullish(),
  "priority": z.number().int().describe(
    "The priority of this endpoint when using the 'Priority' traffic routing method. Possible values are from 1 to 1000, lower values represent higher priority. This is an optional parameter.  If specified, it must be specified on all endpoints, and no two endpoints can share the same priority value.",
  ).nullish(),
  "endpointLocation": z.string().describe(
    "Specifies the location of the external or nested endpoints when using the 'Performance' traffic routing method.",
  ).nullish(),
  "endpointMonitorStatus": z.string().describe(
    "The monitoring status of the endpoint. Known values: CheckingEndpoint, Online, Degraded, Disabled, Inactive, Stopped, Unmonitored.",
  ).nullish(),
  "minChildEndpoints": z.number().int().describe(
    "The minimum number of endpoints that must be available in the child profile in order for the parent profile to be considered available. Only applicable to endpoint of type 'NestedEndpoints'.",
  ).nullish(),
  "minChildEndpointsIPv4": z.number().int().describe(
    "The minimum number of IPv4 (DNS record type A) endpoints that must be available in the child profile in order for the parent profile to be considered available. Only applicable to endpoint of type 'NestedEndpoints'.",
  ).nullish(),
  "minChildEndpointsIPv6": z.number().int().describe(
    "The minimum number of IPv6 (DNS record type AAAA) endpoints that must be available in the child profile in order for the parent profile to be considered available. Only applicable to endpoint of type 'NestedEndpoints'.",
  ).nullish(),
  "geoMapping": z.array(z.string()).describe(
    "The list of countries/regions mapped to this endpoint when using the 'Geographic' traffic routing method. Please consult Traffic Manager Geographic documentation for a full list of accepted values.",
  ).nullish(),
  "subnets": z.array(EndpointPropertiesSubnetsItemInput).describe(
    "The list of subnets, IP addresses, and/or address ranges mapped to this endpoint when using the 'Subnet' traffic routing method. An empty list will match all ranges not covered by other endpoints.",
  ).nullish(),
  "customHeaders": z.array(EndpointPropertiesCustomHeadersItemInput).describe(
    "List of custom headers.",
  ).nullish(),
  "alwaysServe": z.string().describe(
    "If Always Serve is enabled, probing for endpoint health will be disabled and endpoints will be included in the traffic routing method. Known values: Enabled, Disabled.",
  ).nullish(),
});

const EndpointInput = z.object({
  "id": z.string().describe(
    "Fully qualified resource Id for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/trafficManagerProfiles/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the resource").nullish(),
  "type": z.string().describe(
    "The type of the resource. Ex- Microsoft.Network/trafficManagerProfiles.",
  ).nullish(),
  "properties": EndpointPropertiesInput.describe(
    "The properties of the Traffic Manager endpoint.",
  ).nullish(),
});

const ProfilePropertiesInput = z.object({
  "profileStatus": z.string().describe(
    "The status of the Traffic Manager profile. Known values: Enabled, Disabled.",
  ).nullish(),
  "trafficRoutingMethod": z.string().describe(
    "The traffic routing method of the Traffic Manager profile. Known values: Performance, Priority, Weighted, Geographic, MultiValue, Subnet.",
  ).nullish(),
  "dnsConfig": DnsConfigInput.describe(
    "The DNS settings of the Traffic Manager profile.",
  ).nullish(),
  "monitorConfig": MonitorConfigInput.describe(
    "The endpoint monitoring settings of the Traffic Manager profile.",
  ).nullish(),
  "endpoints": z.array(EndpointInput).describe(
    "The list of endpoints in the Traffic Manager profile.",
  ).nullish(),
  "trafficViewEnrollmentStatus": z.string().describe(
    "Indicates whether Traffic View is 'Enabled' or 'Disabled' for the Traffic Manager profile. Null, indicates 'Disabled'. Enabling this feature will increase the cost of the Traffic Manage profile. Known values: Enabled, Disabled.",
  ).nullish(),
  "allowedEndpointRecordTypes": z.array(z.string()).describe(
    "The list of allowed endpoint record types.",
  ).nullish(),
  "maxReturn": z.number().int().describe(
    "Maximum number of endpoints to be returned for MultiValue routing type.",
  ).nullish(),
  "recordType": z.string().describe(
    "When record type is set, a traffic manager profile will allow only endpoints that match this type. If it is not set, traffic manager profile will allow adding all types of endpoints. It is returned as null when this is not set. Known values: A, AAAA, CNAME.",
  ).nullish(),
});

const DnsConfigCreate: z.ZodType = z.object({
  "relativeName": z.string().nullish(),
  "ttl": z.number().int().nullish(),
});

const MonitorConfigCustomHeadersItemCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "value": z.string().nullish(),
});

const MonitorConfigExpectedStatusCodeRangesItemCreate: z.ZodType = z.object({
  "min": z.number().int().nullish(),
  "max": z.number().int().nullish(),
});

const MonitorConfigCreate: z.ZodType = z.object({
  "profileMonitorStatus": z.string().nullish(),
  "protocol": z.string().nullish(),
  "port": z.number().int().nullish(),
  "path": z.string().nullish(),
  "intervalInSeconds": z.number().int().nullish(),
  "timeoutInSeconds": z.number().int().nullish(),
  "toleratedNumberOfFailures": z.number().int().nullish(),
  "customHeaders": z.array(MonitorConfigCustomHeadersItemCreate).nullish(),
  "expectedStatusCodeRanges": z.array(
    MonitorConfigExpectedStatusCodeRangesItemCreate,
  ).nullish(),
});

const EndpointPropertiesSubnetsItemCreate: z.ZodType = z.object({
  "first": z.string().nullish(),
  "last": z.string().nullish(),
  "scope": z.number().int().nullish(),
});

const EndpointPropertiesCustomHeadersItemCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "value": z.string().nullish(),
});

const EndpointPropertiesCreate: z.ZodType = z.object({
  "targetResourceId": z.string().nullish(),
  "target": z.string().nullish(),
  "endpointStatus": z.string().nullish(),
  "weight": z.number().int().nullish(),
  "priority": z.number().int().nullish(),
  "endpointLocation": z.string().nullish(),
  "endpointMonitorStatus": z.string().nullish(),
  "minChildEndpoints": z.number().int().nullish(),
  "minChildEndpointsIPv4": z.number().int().nullish(),
  "minChildEndpointsIPv6": z.number().int().nullish(),
  "geoMapping": z.array(z.string()).nullish(),
  "subnets": z.array(EndpointPropertiesSubnetsItemCreate).nullish(),
  "customHeaders": z.array(EndpointPropertiesCustomHeadersItemCreate).nullish(),
  "alwaysServe": z.string().nullish(),
});

const EndpointCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "name": z.string().nullish(),
  "type": z.string().nullish(),
  "properties": EndpointPropertiesCreate.nullish(),
});

const ProfilePropertiesCreate: z.ZodType = z.object({
  "profileStatus": z.string().nullish(),
  "trafficRoutingMethod": z.string().nullish(),
  "dnsConfig": DnsConfigCreate.nullish(),
  "monitorConfig": MonitorConfigCreate.nullish(),
  "endpoints": z.array(EndpointCreate).nullish(),
  "trafficViewEnrollmentStatus": z.string().nullish(),
  "allowedEndpointRecordTypes": z.array(z.string()).nullish(),
  "maxReturn": z.number().int().nullish(),
  "recordType": z.string().nullish(),
});

const DnsConfigUpdate: z.ZodType = z.object({
  "relativeName": z.string().nullish(),
  "ttl": z.number().int().nullish(),
});

const MonitorConfigCustomHeadersItemUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "value": z.string().nullish(),
});

const MonitorConfigExpectedStatusCodeRangesItemUpdate: z.ZodType = z.object({
  "min": z.number().int().nullish(),
  "max": z.number().int().nullish(),
});

const MonitorConfigUpdate: z.ZodType = z.object({
  "profileMonitorStatus": z.string().nullish(),
  "protocol": z.string().nullish(),
  "port": z.number().int().nullish(),
  "path": z.string().nullish(),
  "intervalInSeconds": z.number().int().nullish(),
  "timeoutInSeconds": z.number().int().nullish(),
  "toleratedNumberOfFailures": z.number().int().nullish(),
  "customHeaders": z.array(MonitorConfigCustomHeadersItemUpdate).nullish(),
  "expectedStatusCodeRanges": z.array(
    MonitorConfigExpectedStatusCodeRangesItemUpdate,
  ).nullish(),
});

const EndpointPropertiesSubnetsItemUpdate: z.ZodType = z.object({
  "first": z.string().nullish(),
  "last": z.string().nullish(),
  "scope": z.number().int().nullish(),
});

const EndpointPropertiesCustomHeadersItemUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "value": z.string().nullish(),
});

const EndpointPropertiesUpdate: z.ZodType = z.object({
  "targetResourceId": z.string().nullish(),
  "target": z.string().nullish(),
  "endpointStatus": z.string().nullish(),
  "weight": z.number().int().nullish(),
  "priority": z.number().int().nullish(),
  "endpointLocation": z.string().nullish(),
  "endpointMonitorStatus": z.string().nullish(),
  "minChildEndpoints": z.number().int().nullish(),
  "minChildEndpointsIPv4": z.number().int().nullish(),
  "minChildEndpointsIPv6": z.number().int().nullish(),
  "geoMapping": z.array(z.string()).nullish(),
  "subnets": z.array(EndpointPropertiesSubnetsItemUpdate).nullish(),
  "customHeaders": z.array(EndpointPropertiesCustomHeadersItemUpdate).nullish(),
  "alwaysServe": z.string().nullish(),
});

const EndpointUpdate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "name": z.string().nullish(),
  "type": z.string().nullish(),
  "properties": EndpointPropertiesUpdate.nullish(),
});

const ProfilePropertiesUpdate: z.ZodType = z.object({
  "profileStatus": z.string().nullish(),
  "trafficRoutingMethod": z.string().nullish(),
  "dnsConfig": DnsConfigUpdate.nullish(),
  "monitorConfig": MonitorConfigUpdate.nullish(),
  "endpoints": z.array(EndpointUpdate).nullish(),
  "trafficViewEnrollmentStatus": z.string().nullish(),
  "allowedEndpointRecordTypes": z.array(z.string()).nullish(),
  "maxReturn": z.number().int().nullish(),
  "recordType": z.string().nullish(),
});

const DnsConfig = z.looseObject({
  "relativeName": z.string().describe(
    "The relative DNS name provided by this Traffic Manager profile. This value is combined with the DNS domain name used by Azure Traffic Manager to form the fully-qualified domain name (FQDN) of the profile.",
  ).nullish(),
  "fqdn": z.string().describe(
    "The fully-qualified domain name (FQDN) of the Traffic Manager profile. This is formed from the concatenation of the RelativeName with the DNS domain used by Azure Traffic Manager.",
  ).nullish(),
  "ttl": z.number().int().describe(
    "The DNS Time-To-Live (TTL), in seconds. This informs the local DNS resolvers and DNS clients how long to cache DNS responses provided by this Traffic Manager profile.",
  ).nullish(),
});

const MonitorConfigCustomHeadersItem = z.looseObject({
  "name": z.string().describe("Header name.").nullish(),
  "value": z.string().describe("Header value.").nullish(),
});

const MonitorConfigExpectedStatusCodeRangesItem = z.looseObject({
  "min": z.number().int().describe("Min status code.").nullish(),
  "max": z.number().int().describe("Max status code.").nullish(),
});

const MonitorConfig = z.looseObject({
  "profileMonitorStatus": z.string().describe(
    "The profile-level monitoring status of the Traffic Manager profile.",
  ).nullish(),
  "protocol": z.string().describe(
    "The protocol (HTTP, HTTPS or TCP) used to probe for endpoint health.",
  ).nullish(),
  "port": z.number().int().describe(
    "The TCP port used to probe for endpoint health.",
  ).nullish(),
  "path": z.string().describe(
    "The path relative to the endpoint domain name used to probe for endpoint health.",
  ).nullish(),
  "intervalInSeconds": z.number().int().describe(
    "The monitor interval for endpoints in this profile. This is the interval at which Traffic Manager will check the health of each endpoint in this profile.",
  ).nullish(),
  "timeoutInSeconds": z.number().int().describe(
    "The monitor timeout for endpoints in this profile. This is the time that Traffic Manager allows endpoints in this profile to response to the health check.",
  ).nullish(),
  "toleratedNumberOfFailures": z.number().int().describe(
    "The number of consecutive failed health check that Traffic Manager tolerates before declaring an endpoint in this profile Degraded after the next failed health check.",
  ).nullish(),
  "customHeaders": z.array(MonitorConfigCustomHeadersItem).describe(
    "List of custom headers.",
  ).nullish(),
  "expectedStatusCodeRanges": z.array(MonitorConfigExpectedStatusCodeRangesItem)
    .describe("List of expected status code ranges.").nullish(),
});

const EndpointPropertiesSubnetsItem = z.looseObject({
  "first": z.string().describe("First address in the subnet.").nullish(),
  "last": z.string().describe("Last address in the subnet.").nullish(),
  "scope": z.number().int().describe(
    "Block size (number of leading bits in the subnet mask).",
  ).nullish(),
});

const EndpointPropertiesCustomHeadersItem = z.looseObject({
  "name": z.string().describe("Header name.").nullish(),
  "value": z.string().describe("Header value.").nullish(),
});

const EndpointProperties = z.looseObject({
  "targetResourceId": z.string().describe(
    "The Azure Resource URI of the of the endpoint. Not applicable to endpoints of type 'ExternalEndpoints'.",
  ).nullish(),
  "target": z.string().describe(
    "The fully-qualified DNS name or IP address of the endpoint. Traffic Manager returns this value in DNS responses to direct traffic to this endpoint.",
  ).nullish(),
  "endpointStatus": z.string().describe(
    "The status of the endpoint. If the endpoint is Enabled, it is probed for endpoint health and is included in the traffic routing method.",
  ).nullish(),
  "weight": z.number().int().describe(
    "The weight of this endpoint when using the 'Weighted' traffic routing method. Possible values are from 1 to 1000.",
  ).nullish(),
  "priority": z.number().int().describe(
    "The priority of this endpoint when using the 'Priority' traffic routing method. Possible values are from 1 to 1000, lower values represent higher priority. This is an optional parameter.  If specified, it must be specified on all endpoints, and no two endpoints can share the same priority value.",
  ).nullish(),
  "endpointLocation": z.string().describe(
    "Specifies the location of the external or nested endpoints when using the 'Performance' traffic routing method.",
  ).nullish(),
  "endpointMonitorStatus": z.string().describe(
    "The monitoring status of the endpoint.",
  ).nullish(),
  "minChildEndpoints": z.number().int().describe(
    "The minimum number of endpoints that must be available in the child profile in order for the parent profile to be considered available. Only applicable to endpoint of type 'NestedEndpoints'.",
  ).nullish(),
  "minChildEndpointsIPv4": z.number().int().describe(
    "The minimum number of IPv4 (DNS record type A) endpoints that must be available in the child profile in order for the parent profile to be considered available. Only applicable to endpoint of type 'NestedEndpoints'.",
  ).nullish(),
  "minChildEndpointsIPv6": z.number().int().describe(
    "The minimum number of IPv6 (DNS record type AAAA) endpoints that must be available in the child profile in order for the parent profile to be considered available. Only applicable to endpoint of type 'NestedEndpoints'.",
  ).nullish(),
  "geoMapping": z.array(z.string()).describe(
    "The list of countries/regions mapped to this endpoint when using the 'Geographic' traffic routing method. Please consult Traffic Manager Geographic documentation for a full list of accepted values.",
  ).nullish(),
  "subnets": z.array(EndpointPropertiesSubnetsItem).describe(
    "The list of subnets, IP addresses, and/or address ranges mapped to this endpoint when using the 'Subnet' traffic routing method. An empty list will match all ranges not covered by other endpoints.",
  ).nullish(),
  "customHeaders": z.array(EndpointPropertiesCustomHeadersItem).describe(
    "List of custom headers.",
  ).nullish(),
  "alwaysServe": z.string().describe(
    "If Always Serve is enabled, probing for endpoint health will be disabled and endpoints will be included in the traffic routing method.",
  ).nullish(),
});

const Endpoint = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource Id for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/trafficManagerProfiles/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the resource").nullish(),
  "type": z.string().describe(
    "The type of the resource. Ex- Microsoft.Network/trafficManagerProfiles.",
  ).nullish(),
  "properties": EndpointProperties.describe(
    "The properties of the Traffic Manager endpoint.",
  ).nullish(),
});

const ProfileProperties = z.looseObject({
  "profileStatus": z.string().describe(
    "The status of the Traffic Manager profile.",
  ).nullish(),
  "trafficRoutingMethod": z.string().describe(
    "The traffic routing method of the Traffic Manager profile.",
  ).nullish(),
  "dnsConfig": DnsConfig.describe(
    "The DNS settings of the Traffic Manager profile.",
  ).nullish(),
  "monitorConfig": MonitorConfig.describe(
    "The endpoint monitoring settings of the Traffic Manager profile.",
  ).nullish(),
  "endpoints": z.array(Endpoint).describe(
    "The list of endpoints in the Traffic Manager profile.",
  ).nullish(),
  "trafficViewEnrollmentStatus": z.string().describe(
    "Indicates whether Traffic View is 'Enabled' or 'Disabled' for the Traffic Manager profile. Null, indicates 'Disabled'. Enabling this feature will increase the cost of the Traffic Manage profile.",
  ).nullish(),
  "allowedEndpointRecordTypes": z.array(z.string()).describe(
    "The list of allowed endpoint record types.",
  ).nullish(),
  "maxReturn": z.number().int().describe(
    "Maximum number of endpoints to be returned for MultiValue routing type.",
  ).nullish(),
  "recordType": z.string().describe(
    "When record type is set, a traffic manager profile will allow only endpoints that match this type. If it is not set, traffic manager profile will allow adding all types of endpoints. It is returned as null when this is not set.",
  ).nullish(),
});

const Profile = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource Id for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/trafficManagerProfiles/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the resource").nullish(),
  "type": z.string().describe(
    "The type of the resource. Ex- Microsoft.Network/trafficManagerProfiles.",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe("The Azure Region where the resource lives")
    .nullish(),
  "properties": ProfileProperties.describe(
    "The properties of the Traffic Manager profile.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "id": z.string().nullish(),
  "name": z.string().nullish(),
  "type": z.string().nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": ProfilePropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "id": z.string().nullish(),
  "name": z.string().nullish(),
  "type": z.string().nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": ProfilePropertiesUpdate.nullish(),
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
    "Name of the trafficmanagerprofile (path parameter profileName).",
  ).optional(),
  "id": z.string().describe(
    "Fully qualified resource Id for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/trafficManagerProfiles/{resourceName}",
  ).nullish(),
  "type": z.string().describe(
    "The type of the resource. Ex- Microsoft.Network/trafficManagerProfiles.",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The Azure Region where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": ProfilePropertiesInput.describe(
    "The properties of the Traffic Manager profile.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Network/trafficmanagerprofiles. Registered at `@swamp/azure/network-traffic-manager/trafficmanagerprofile`. */
export const model = {
  type: "@swamp/azure/network-traffic-manager/trafficmanagerprofile",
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
      description:
        "Microsoft.Network/trafficmanagerprofiles as last read from Azure",
      schema: Profile,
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
        "A trafficmanagerprofile found by list, named from its ARM ID",
      schema: Profile,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the trafficmanagerprofile, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets a Traffic Manager profile.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the trafficmanagerprofile is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update a Traffic Manager profile.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes a Traffic Manager profile.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List trafficmanagerprofile resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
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
  },
};
