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

// Auto-generated extension model for @swamp/azure/connectedcache/enterprise-mcc-customer-cache-node
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.ConnectedCache/enterpriseMccCustomers/enterpriseMccCacheNodes.
 *
 * Represents the high level Nodes needed to provision cache node resources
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ConnectedCache/enterpriseMccCustomers/{customerResourceName}/enterpriseMccCacheNodes/{cacheNodeResourceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-01",
      "2024-11-30-preview",
      "2023-05-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ConnectedCache/enterpriseMccCustomers/{customerResourceName}/enterpriseMccCacheNodes/{cacheNodeResourceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-01",
      "2024-11-30-preview",
      "2023-05-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ConnectedCache/enterpriseMccCustomers/{customerResourceName}/enterpriseMccCacheNodes/{cacheNodeResourceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-01",
      "2024-11-30-preview",
      "2023-05-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ConnectedCache/enterpriseMccCustomers/{customerResourceName}/enterpriseMccCacheNodes/{cacheNodeResourceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-06-01",
      "2024-11-30-preview",
      "2023-05-01-preview",
    ],
  },
  "list:listByEnterpriseMccCustomerResource": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ConnectedCache/enterpriseMccCustomers/{customerResourceName}/enterpriseMccCacheNodes",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-01",
      "2024-11-30-preview",
      "2023-05-01-preview",
    ],
  },
  "getCacheNodeInstallDetails": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ConnectedCache/enterpriseMccCustomers/{customerResourceName}/enterpriseMccCacheNodes/{cacheNodeResourceName}/getCacheNodeInstallDetails",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-01",
      "2024-11-30-preview",
      "2023-05-01-preview",
    ],
  },
  "getCacheNodeAutoUpdateHistory": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ConnectedCache/enterpriseMccCustomers/{customerResourceName}/enterpriseMccCacheNodes/{cacheNodeResourceName}/getCacheNodeAutoUpdateHistory",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-01",
      "2024-11-30-preview",
    ],
  },
  "getCacheNodeMccIssueDetailsHistory": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ConnectedCache/enterpriseMccCustomers/{customerResourceName}/enterpriseMccCacheNodes/{cacheNodeResourceName}/getCacheNodeMccIssueDetailsHistory",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-01",
      "2024-11-30-preview",
    ],
  },
  "getCacheNodeTlsCertificateHistory": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ConnectedCache/enterpriseMccCustomers/{customerResourceName}/enterpriseMccCacheNodes/{cacheNodeResourceName}/getCacheNodeTlsCertificateHistory",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-01",
      "2024-11-30-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.ConnectedCache",
    "resourceType": "enterpriseMccCustomers/enterpriseMccCacheNodes",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ConnectedCache/enterpriseMccCustomers/{customerResourceName}/enterpriseMccCacheNodes/{cacheNodeResourceName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "customerResourceName": "customerResourceName",
      "cacheNodeResourceName": "name",
    },
    "knownApiVersions": [
      "2026-06-01",
      "2024-11-30-preview",
      "2023-05-01-preview",
    ],
    "fieldVersions": [
      [
        "properties.cacheNode.bgpNetworkInterface",
        "2026-06-01",
        null,
      ],
      [
        "properties.cacheNode.openFirewallPort80",
        "2026-06-01",
        null,
      ],
      [
        "properties.cacheNode.openFirewallPort443",
        "2026-06-01",
        null,
      ],
      [
        "properties.cacheNode.openFirewallPort5000",
        "2026-06-01",
        null,
      ],
      [
        "properties.cacheNode.openFirewallPort5001",
        "2026-06-01",
        null,
      ],
      [
        "properties.cacheNode.runtimeAccountType",
        "2026-06-01",
        null,
      ],
      [
        "properties.additionalCacheNodeProperties.proxyUrl",
        null,
        "2026-06-01",
      ],
      [
        "properties.additionalCacheNodeProperties.updateCycleType",
        null,
        "2026-06-01",
      ],
      [
        "properties.additionalCacheNodeProperties.creationMethod",
        "2026-06-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const CacheNodeEntityInput: z.ZodType = z.object({
  "fullyQualifiedResourceId": z.string().describe(
    "Cache node resource Azure fully qualified resource Id.",
  ).nullish(),
  "customerName": z.string().describe(
    "Cache node resource customer resource name.",
  ).nullish(),
  "ipAddress": z.string().describe("Cache node resource Ip address.").nullish(),
  "customerIndex": z.string().describe(
    "Cache node resource customer index as string.",
  ).nullish(),
  "cacheNodeId": z.string().describe(
    "Cache node resource identifier of the cache node",
  ).nullish(),
  "cacheNodeName": z.string().describe("Cache node resource name.").nullish(),
  "customerAsn": z.number().int().describe(
    "Cache node resource customer resource Asn (autonomous system number)",
  ).nullish(),
  "isEnabled": z.boolean().describe(
    "Cache node resource flag for indicating if cache node is enabled.",
  ).nullish(),
  "maxAllowableEgressInMbps": z.number().int().describe(
    "Cache node resource maximum allowed egress in Mbps.",
  ).nullish(),
  "isEnterpriseManaged": z.boolean().describe(
    "Cache node resource flag for determining if managed by enterprise as boolean.",
  ).nullish(),
  "cidrCsv": z.array(z.string()).describe(
    "Cache node resource comma separated values of Cidrs.",
  ).nullish(),
  "bgpNetworkInterface": z.string().describe(
    "Cache node resource Bgp network interface.",
  ).nullish(),
  "shouldMigrate": z.boolean().describe(
    "Cache node resource flag for determining if customer will be migrated.",
  ).nullish(),
  "cidrSelectionType": z.number().int().describe(
    "Cache node resource current Cidr range precedence selection type.",
  ).nullish(),
  "fullyQualifiedDomainName": z.string().describe(
    "FQDN(fully qualified domain name) value of the mcc cache node",
  ).nullish(),
  "autoUpdateRingType": z.string().describe(
    "Auto Update Ring Type which is stable or beta as new values. slow or fast are legacy from version 2026-06-01. Known values: Preview, Slow, Fast, Stable, Beta.",
  ).nullish(),
  "autoUpdateRequestedWeek": z.number().int().describe(
    "Customer requested week of month for mcc install of auto update cycle. 0 is default no selection. 1-5 are valid weeks of month, 1 is first week, 2 is second week, etc.",
  ).nullish(),
  "autoUpdateRequestedDay": z.number().int().describe(
    "Customer requested day of week for mcc install of auto update cycle. 0 is default no selection. 1-7 are days of week, 1 is Sunday, 2 is Monday, etc.",
  ).nullish(),
  "autoUpdateRequestedTime": z.string().describe(
    "Customer requested time of the day for mcc install of auto update cycle, should be hh:mm",
  ).nullish(),
  "openFirewallPort80": z.boolean().describe(
    "Cache node port firewall rule creation opt-in for port 80 property",
  ).nullish(),
  "openFirewallPort443": z.boolean().describe(
    "Cache node port firewall rule creation opt-in for port 443 property",
  ).nullish(),
  "openFirewallPort5000": z.boolean().describe(
    "Cache node port firewall rule creation opt-in for port 5000 property",
  ).nullish(),
  "openFirewallPort5001": z.boolean().describe(
    "Cache node port firewall rule creation opt-in for port 5001 property",
  ).nullish(),
  "runtimeAccountType": z.string().describe(
    "Connected Cache runtime account type",
  ).nullish(),
});

const CacheNodeDriveConfigurationInput: z.ZodType = z.object({
  "physicalPath": z.string().describe(
    "physical path location of the folder used for caching content",
  ).nullish(),
  "sizeInGb": z.number().int().describe(
    "physical size of the drive used for caching content",
  ).nullish(),
  "cacheNumber": z.number().int().describe(
    "corresponding nginx cache number. Valid cache numbers are 1 - 20",
  ).nullish(),
  "nginxMapping": z.string().describe(
    "full binding for corresponding nginx cache drive",
  ).nullish(),
});

const BgpConfigurationInput: z.ZodType = z.object({
  "asnToIpAddressMapping": z.string().describe("Asn to ip address mapping")
    .nullish(),
});

const ProxyUrlConfigurationInput: z.ZodType = z.object({
  "proxyUrl": z.string().describe(
    "Host Proxy Address configuration along with port number. This can be a proxy or ip address. ex: xx.xx.xx.xxxx:80 or host name http://exampleproxy.com:80",
  ).nullish(),
});

const AdditionalCacheNodePropertiesInput: z.ZodType = z.object({
  "cacheNodePropertiesDetailsIssuesList": z.array(z.string()).describe(
    "issues list to return the issues as part of the additional cache node properties",
  ).nullish(),
  "driveConfiguration": z.array(CacheNodeDriveConfigurationInput).describe(
    "Cache node resource drive configurations.",
  ).nullish(),
  "bgpConfiguration": BgpConfigurationInput.describe(
    "Cache node resource Bgp configuration.",
  ).nullish(),
  "proxyUrlConfiguration": ProxyUrlConfigurationInput.describe(
    "proxyUrl configuration of the cache node",
  ).nullish(),
  "proxyUrl": z.string().describe("Cache node resource Mcc proxy Url")
    .nullish(),
  "isProxyRequired": z.string().describe(
    "Cache node resource requires a proxy Known values: None, Required.",
  ).nullish(),
  "osType": z.string().describe(
    "Operating system of the cache node Known values: Windows, Linux, Eflow.",
  ).nullish(),
  "updateCycleType": z.string().describe(
    "Update Cycle Type Known values: Preview, Slow, Fast.",
  ).nullish(),
  "autoUpdateVersion": z.string().describe("Auto update or fast update version")
    .nullish(),
  "updateInfoDetails": z.string().describe("Update related information details")
    .nullish(),
  "updateRequestedDateTime": z.string().describe(
    "customer requested date time for mcc install of update cycle",
  ).nullish(),
  "creationMethod": z.number().int().describe(
    "Resource creation method of mcc cache node resource, cli or portal",
  ).nullish(),
  "optionalProperty1": z.string().describe(
    "Optional property #1 of Mcc response object",
  ).nullish(),
  "optionalProperty2": z.string().describe(
    "Optional property #2 of Mcc response object",
  ).nullish(),
  "optionalProperty3": z.string().describe(
    "Optional property #3 of Mcc response object",
  ).nullish(),
  "optionalProperty4": z.string().describe(
    "Optional property #4 of Mcc response object",
  ).nullish(),
  "optionalProperty5": z.string().describe(
    "Optional property #5 of Mcc response object",
  ).nullish(),
});

const ErrorDetailInput: z.ZodType = z.object({});

const CacheNodePropertyInput: z.ZodType = z.object({
  "cacheNode": CacheNodeEntityInput.describe(
    "Mcc cache node resource (cache node entity).",
  ).nullish(),
  "additionalCacheNodeProperties": AdditionalCacheNodePropertiesInput.describe(
    "Mcc cache node resource additional properties.",
  ).nullish(),
  "statusCode": z.string().describe("Mcc response status code.").nullish(),
  "statusText": z.string().describe(
    "Mcc response status text as string for retrieving status details.",
  ).nullish(),
  "statusDetails": z.string().describe(
    "Mcc response status details for retrieving response inner details.",
  ).nullish(),
  "error": ErrorDetailInput.describe("Mcc response error details.").nullish(),
});

const CacheNodeEntityCreate: z.ZodType = z.object({
  "fullyQualifiedResourceId": z.string().nullish(),
  "customerName": z.string().nullish(),
  "ipAddress": z.string().nullish(),
  "customerIndex": z.string().nullish(),
  "cacheNodeId": z.string().nullish(),
  "cacheNodeName": z.string().nullish(),
  "customerAsn": z.number().int().nullish(),
  "isEnabled": z.boolean().nullish(),
  "maxAllowableEgressInMbps": z.number().int().nullish(),
  "isEnterpriseManaged": z.boolean().nullish(),
  "cidrCsv": z.array(z.string()).nullish(),
  "bgpNetworkInterface": z.string().nullish(),
  "shouldMigrate": z.boolean().nullish(),
  "cidrSelectionType": z.number().int().nullish(),
  "fullyQualifiedDomainName": z.string().nullish(),
  "autoUpdateRingType": z.string().nullish(),
  "autoUpdateRequestedWeek": z.number().int().nullish(),
  "autoUpdateRequestedDay": z.number().int().nullish(),
  "autoUpdateRequestedTime": z.string().nullish(),
  "openFirewallPort80": z.boolean().nullish(),
  "openFirewallPort443": z.boolean().nullish(),
  "openFirewallPort5000": z.boolean().nullish(),
  "openFirewallPort5001": z.boolean().nullish(),
  "runtimeAccountType": z.string().nullish(),
});

const CacheNodeDriveConfigurationCreate: z.ZodType = z.object({
  "physicalPath": z.string().nullish(),
  "sizeInGb": z.number().int().nullish(),
  "cacheNumber": z.number().int().nullish(),
  "nginxMapping": z.string().nullish(),
});

const BgpConfigurationCreate: z.ZodType = z.object({
  "asnToIpAddressMapping": z.string().nullish(),
});

const ProxyUrlConfigurationCreate: z.ZodType = z.object({
  "proxyUrl": z.string().nullish(),
});

const AdditionalCacheNodePropertiesCreate: z.ZodType = z.object({
  "cacheNodePropertiesDetailsIssuesList": z.array(z.string()).nullish(),
  "driveConfiguration": z.array(CacheNodeDriveConfigurationCreate).nullish(),
  "bgpConfiguration": BgpConfigurationCreate.nullish(),
  "proxyUrlConfiguration": ProxyUrlConfigurationCreate.nullish(),
  "proxyUrl": z.string().nullish(),
  "isProxyRequired": z.string().nullish(),
  "osType": z.string().nullish(),
  "updateCycleType": z.string().nullish(),
  "autoUpdateVersion": z.string().nullish(),
  "updateInfoDetails": z.string().nullish(),
  "updateRequestedDateTime": z.string().nullish(),
  "creationMethod": z.number().int().nullish(),
  "optionalProperty1": z.string().nullish(),
  "optionalProperty2": z.string().nullish(),
  "optionalProperty3": z.string().nullish(),
  "optionalProperty4": z.string().nullish(),
  "optionalProperty5": z.string().nullish(),
});

const ErrorDetailCreate: z.ZodType = z.object({});

const CacheNodePropertyCreate: z.ZodType = z.object({
  "cacheNode": CacheNodeEntityCreate.nullish(),
  "additionalCacheNodeProperties": AdditionalCacheNodePropertiesCreate
    .nullish(),
  "statusCode": z.string().nullish(),
  "statusText": z.string().nullish(),
  "statusDetails": z.string().nullish(),
  "error": ErrorDetailCreate.nullish(),
});

const SystemData: z.ZodType = z.looseObject({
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

const CacheNodeEntity: z.ZodType = z.looseObject({
  "fullyQualifiedResourceId": z.string().describe(
    "Cache node resource Azure fully qualified resource Id.",
  ).nullish(),
  "customerId": z.string().describe(
    "Cache node resource customer resource GUID Id.",
  ).nullish(),
  "customerName": z.string().describe(
    "Cache node resource customer resource name.",
  ).nullish(),
  "ipAddress": z.string().describe("Cache node resource Ip address.").nullish(),
  "customerIndex": z.string().describe(
    "Cache node resource customer index as string.",
  ).nullish(),
  "cacheNodeId": z.string().describe(
    "Cache node resource identifier of the cache node",
  ).nullish(),
  "cacheNodeName": z.string().describe("Cache node resource name.").nullish(),
  "customerAsn": z.number().int().describe(
    "Cache node resource customer resource Asn (autonomous system number)",
  ).nullish(),
  "isEnabled": z.boolean().describe(
    "Cache node resource flag for indicating if cache node is enabled.",
  ).nullish(),
  "maxAllowableEgressInMbps": z.number().int().describe(
    "Cache node resource maximum allowed egress in Mbps.",
  ).nullish(),
  "maxAllowableProbability": z.number().describe(
    "Cache node resource maximum allowed probability of egress.",
  ).nullish(),
  "xCid": z.string().describe("Cache node resource Azure XCid.").nullish(),
  "isEnterpriseManaged": z.boolean().describe(
    "Cache node resource flag for determining if managed by enterprise as boolean.",
  ).nullish(),
  "createAsyncOperationId": z.string().describe(
    "Cache node resource create async operation Id.",
  ).nullish(),
  "deleteAsyncOperationId": z.string().describe(
    "Cache node resource deletion async operation Id.",
  ).nullish(),
  "clientTenantId": z.string().describe(
    "Cache node resource customer resource client tenant Id of subscription.",
  ).nullish(),
  "category": z.string().describe("Cache node resource category.").nullish(),
  "releaseVersion": z.number().int().describe(
    "Cache node resource release version.",
  ).nullish(),
  "lastSyncWithAzureTimestamp": z.string().describe(
    "Cache node resource last sync timestamp.",
  ).nullish(),
  "lastUpdatedTimestamp": z.string().describe(
    "Cache node resource last backend updated timestamp.",
  ).nullish(),
  "synchWithAzureAttemptsCount": z.number().int().describe(
    "Cache node resource attempts to sync with Azure.",
  ).nullish(),
  "containerConfigurations": z.string().describe(
    "Cache node resource container configuration details.",
  ).nullish(),
  "cidrCsv": z.array(z.string()).describe(
    "Cache node resource comma separated values of Cidrs.",
  ).nullish(),
  "cidrCsvLastUpdateTime": z.string().describe(
    "Cache node resource last Cidr Csv update timestamp",
  ).nullish(),
  "bgpNetworkInterface": z.string().describe(
    "Cache node resource Bgp network interface.",
  ).nullish(),
  "bgpCidrCsvLastUpdateTime": z.string().describe(
    "Cache node resource last Bgp Cidr Csv update timestamp",
  ).nullish(),
  "bgpLastReportedTime": z.string().describe(
    "Cache node resource last Bgp report timestamp.",
  ).nullish(),
  "bgpReviewStateText": z.string().describe(
    "Cache node resource Bgp review state string text in detail.",
  ).nullish(),
  "bgpReviewState": z.string().describe(
    "Cache node resource Bgp review state string text.",
  ).nullish(),
  "bgpReviewFeedback": z.string().describe(
    "Cache node resource Bgp review feedback text.",
  ).nullish(),
  "bgpNumberOfTimesUpdated": z.number().int().describe(
    "Cache node resource Bgp update count.",
  ).nullish(),
  "bgpNumberOfRecords": z.number().int().describe(
    "Cache node resource Bgp record count.",
  ).nullish(),
  "bgpCidrBlocksCount": z.number().int().describe(
    "Cache node resource Bgp block count.",
  ).nullish(),
  "bgpAddressSpace": z.number().int().describe(
    "Cache node resource total addressable space defined by Bgp and Cidr Csv blocks.",
  ).nullish(),
  "shouldMigrate": z.boolean().describe(
    "Cache node resource flag for determining if customer will be migrated.",
  ).nullish(),
  "bgpFileBytesTruncated": z.number().int().describe(
    "Cache node resource bytes truncated from Bgp output file.",
  ).nullish(),
  "cidrSelectionType": z.number().int().describe(
    "Cache node resource current Cidr range precedence selection type.",
  ).nullish(),
  "isFrozen": z.boolean().describe(
    "Cache node resource flag for indicating the cache node resource is frozen (not selectable, not editable in UI).",
  ).nullish(),
  "reviewState": z.number().int().describe(
    "Cache node resource review process state as integer",
  ).nullish(),
  "reviewStateText": z.string().describe(
    "Cache node resource review state text.",
  ).nullish(),
  "reviewFeedback": z.string().describe(
    "Cache node resource review feedback text.",
  ).nullish(),
  "configurationState": z.string().describe(
    "Cache node resource configuration state.",
  ).nullish(),
  "configurationStateText": z.string().describe(
    "Cache node resource configuration state text.",
  ).nullish(),
  "addressSpace": z.number().int().describe(
    "Cache node resource total addressable space defined by the Cidr Csv block.",
  ).nullish(),
  "workerConnections": z.number().int().describe(
    "Cache node resource Mcc container deployment worker connection count.",
  ).nullish(),
  "workerConnectionsLastUpdatedDateTime": z.string().describe(
    "Cache node resource last updated Mcc container deployment worker connection count timestamp.",
  ).nullish(),
  "containerResyncTrigger": z.number().int().describe(
    "Cache node resource Mcc container configuration details re-sync trigger.",
  ).nullish(),
  "imageUri": z.string().describe("Cache node resource Mcc Container Id Uri.")
    .nullish(),
  "fullyQualifiedDomainName": z.string().describe(
    "FQDN(fully qualified domain name) value of the mcc cache node",
  ).nullish(),
  "autoUpdateRingType": z.string().describe(
    "Auto Update Ring Type which is stable or beta as new values. slow or fast are legacy from version 2026-06-01.",
  ).nullish(),
  "autoUpdateRequestedWeek": z.number().int().describe(
    "Customer requested week of month for mcc install of auto update cycle. 0 is default no selection. 1-5 are valid weeks of month, 1 is first week, 2 is second week, etc.",
  ).nullish(),
  "autoUpdateRequestedDay": z.number().int().describe(
    "Customer requested day of week for mcc install of auto update cycle. 0 is default no selection. 1-7 are days of week, 1 is Sunday, 2 is Monday, etc.",
  ).nullish(),
  "autoUpdateRequestedTime": z.string().describe(
    "Customer requested time of the day for mcc install of auto update cycle, should be hh:mm",
  ).nullish(),
  "openFirewallPort80": z.boolean().describe(
    "Cache node port firewall rule creation opt-in for port 80 property",
  ).nullish(),
  "openFirewallPort443": z.boolean().describe(
    "Cache node port firewall rule creation opt-in for port 443 property",
  ).nullish(),
  "openFirewallPort5000": z.boolean().describe(
    "Cache node port firewall rule creation opt-in for port 5000 property",
  ).nullish(),
  "openFirewallPort5001": z.boolean().describe(
    "Cache node port firewall rule creation opt-in for port 5001 property",
  ).nullish(),
  "runtimeAccountType": z.string().describe(
    "Connected Cache runtime account type",
  ).nullish(),
});

const MccCacheNodeTlsCertificate: z.ZodType = z.looseObject({
  "actionRequired": z.string().describe(
    "Mcc cache node Tls certificate status.",
  ).nullish(),
  "certificateFileName": z.string().describe(
    "Mcc cache node Tls certificate file name.",
  ).nullish(),
  "certType": z.string().describe("Mcc cache node Tls certificate Type.")
    .nullish(),
  "thumbprint": z.string().describe(
    "Mcc cache node Tls certificate thumbprint.",
  ).nullish(),
  "expiryDate": z.string().describe(
    "Mcc cache node Tls certificate expiry date.",
  ).nullish(),
  "notBeforeDate": z.string().describe(
    "Mcc cache node Tls certificate not before date.",
  ).nullish(),
  "subject": z.string().describe("Mcc cache node Tls certificate subject name.")
    .nullish(),
  "subjectAltName": z.string().describe(
    "Mcc cache node Tls certificate subject alternate name.",
  ).nullish(),
});

const MccCacheNodeAutoUpdateInfo: z.ZodType = z.looseObject({
  "imageUriBeforeUpdate": z.string().describe(
    "Auto update image uri before update.",
  ).nullish(),
  "imageUriTargeted": z.string().describe(
    "Auto update image uri targetted to update.",
  ).nullish(),
  "imageUriTerminal": z.string().describe("Auto update image uri at Terminal.")
    .nullish(),
  "autoUpdateRingType": z.number().int().describe("Auto update Ring Type.")
    .nullish(),
  "movedToTerminalStateDateTime": z.string().describe(
    "Auto update image uri after update.",
  ).nullish(),
  "ruleRequestedWeek": z.number().int().describe(
    "Auto update image uri before update.",
  ).nullish(),
  "ruleRequestedDay": z.number().int().describe(
    "Auto update image uri after update.",
  ).nullish(),
  "createdDateTimeUtc": z.string().describe(
    "Auto update entity created datetime.",
  ).nullish(),
  "updatedRegistryDateTimeUtc": z.string().describe(
    "Auto update entity last updated datetime.",
  ).nullish(),
  "planChangeLogText": z.string().describe(
    "This text describing the purpose of the plan of auto update.",
  ).nullish(),
  "autoUpdateLastAppliedStatus": z.number().int().describe(
    "Auto update last applied status.",
  ).nullish(),
  "autoUpdateLastAppliedStatusText": z.string().describe(
    "Auto update last applied status text.",
  ).nullish(),
  "autoUpdateLastAppliedStatusDetailedText": z.string().describe(
    "Auto update last applied detailed status text.",
  ).nullish(),
  "planId": z.number().int().describe("Auto update planId.").nullish(),
  "timeToGoLiveDateTime": z.string().describe(
    "Auto update time to go live date time.",
  ).nullish(),
  "ruleRequestedMinute": z.string().describe(
    "Auto update rule requested minute.",
  ).nullish(),
  "ruleRequestedHour": z.string().describe("Auto update rule requested hour.")
    .nullish(),
});

const CacheNodeDriveConfiguration: z.ZodType = z.looseObject({
  "physicalPath": z.string().describe(
    "physical path location of the folder used for caching content",
  ).nullish(),
  "sizeInGb": z.number().int().describe(
    "physical size of the drive used for caching content",
  ).nullish(),
  "cacheNumber": z.number().int().describe(
    "corresponding nginx cache number. Valid cache numbers are 1 - 20",
  ).nullish(),
  "nginxMapping": z.string().describe(
    "full binding for corresponding nginx cache drive",
  ).nullish(),
});

const BgpConfiguration: z.ZodType = z.looseObject({
  "asnToIpAddressMapping": z.string().describe("Asn to ip address mapping")
    .nullish(),
});

const ProxyUrlConfiguration: z.ZodType = z.looseObject({
  "proxyUrl": z.string().describe(
    "Host Proxy Address configuration along with port number. This can be a proxy or ip address. ex: xx.xx.xx.xxxx:80 or host name http://exampleproxy.com:80",
  ).nullish(),
});

const AdditionalCacheNodeProperties: z.ZodType = z.looseObject({
  "cacheNodePropertiesDetailsIssuesList": z.array(z.string()).describe(
    "issues list to return the issues as part of the additional cache node properties",
  ).nullish(),
  "issuesList": z.array(z.string()).describe("current cache node issue list.")
    .nullish(),
  "issuesCount": z.number().int().describe("Number of cache node issues.")
    .nullish(),
  "currentTlsCertificate": MccCacheNodeTlsCertificate.describe(
    "cache node current tls certificate.",
  ).nullish(),
  "lastAutoUpdateInfo": MccCacheNodeAutoUpdateInfo.describe(
    "cache node last auto update information.",
  ).nullish(),
  "aggregatedStatusDetails": z.string().describe(
    "Cache node resource aggregated status details.",
  ).nullish(),
  "aggregatedStatusText": z.string().describe(
    "Cache node resource aggregated status text.",
  ).nullish(),
  "aggregatedStatusCode": z.number().int().describe(
    "Cache node resource aggregated status code.",
  ).nullish(),
  "productVersion": z.string().describe(
    "Cache node resource Mcc product version.",
  ).nullish(),
  "isProvisioned": z.boolean().describe(
    "Cache node resource flag indicating if cache node has been physically installed or provisioned on their physical lab.",
  ).nullish(),
  "cacheNodeStateDetailedText": z.string().describe(
    "Cache node resource detailed state text.",
  ).nullish(),
  "cacheNodeStateShortText": z.string().describe(
    "Cache node resource short state text.",
  ).nullish(),
  "cacheNodeState": z.number().int().describe(
    "Cache node resource state as integer.",
  ).nullish(),
  "driveConfiguration": z.array(CacheNodeDriveConfiguration).describe(
    "Cache node resource drive configurations.",
  ).nullish(),
  "bgpConfiguration": BgpConfiguration.describe(
    "Cache node resource Bgp configuration.",
  ).nullish(),
  "proxyUrlConfiguration": ProxyUrlConfiguration.describe(
    "proxyUrl configuration of the cache node",
  ).nullish(),
  "proxyUrl": z.string().describe("Cache node resource Mcc proxy Url")
    .nullish(),
  "isProxyRequired": z.string().describe("Cache node resource requires a proxy")
    .nullish(),
  "osType": z.string().describe("Operating system of the cache node").nullish(),
  "updateCycleType": z.string().describe("Update Cycle Type").nullish(),
  "autoUpdateVersion": z.string().describe("Auto update or fast update version")
    .nullish(),
  "updateInfoDetails": z.string().describe("Update related information details")
    .nullish(),
  "updateRequestedDateTime": z.string().describe(
    "customer requested date time for mcc install of update cycle",
  ).nullish(),
  "autoUpdateNextAvailableVersion": z.string().describe(
    "Auto update version that is the Next available version to update on mcc cache node",
  ).nullish(),
  "autoUpdateNextAvailableDateTime": z.string().describe(
    "Auto update last applied date time of mcc install",
  ).nullish(),
  "autoUpdateAppliedVersion": z.string().describe(
    "Auto update version that is the applied to update on mcc cache node",
  ).nullish(),
  "autoUpdateLastAppliedDetails": z.string().describe(
    "Auto Update status details from the backend after applying the new version details",
  ).nullish(),
  "autoUpdateLastAppliedState": z.string().describe(
    "Last applied auto update state for mcc install of auto update cycle",
  ).nullish(),
  "autoUpdateLastAppliedDateTime": z.string().describe(
    "Auto update last applied date time of mcc install",
  ).nullish(),
  "autoUpdateLastTriggeredDateTime": z.string().describe(
    "Auto update last triggered date time of mcc install",
  ).nullish(),
  "creationMethod": z.number().int().describe(
    "Resource creation method of mcc cache node resource, cli or portal",
  ).nullish(),
  "tlsStatus": z.string().describe("Cache node tls certificate status.")
    .nullish(),
  "hostOsEdition": z.string().describe(
    "Operating system edition of the cache node host machine",
  ).nullish(),
  "hostOsVersion": z.string().describe(
    "Operating system version of the cache node host machine",
  ).nullish(),
  "hostOsBuild": z.string().describe(
    "Operating system build of the cache node host machine",
  ).nullish(),
  "distroOsEditionWsl": z.string().describe(
    "Operating system edition of the WSL Linux distribution used to run the cache node on Windows host machines",
  ).nullish(),
  "distroOsVersionWsl": z.string().describe(
    "Operating system version of the WSL Linux distribution used to run the cache node on Windows host machines",
  ).nullish(),
  "distroOsBuildWsl": z.string().describe(
    "Operating system build of the WSL Linux distribution used to run the cache node on Windows host machines",
  ).nullish(),
  "containerOsEdition": z.string().describe(
    "Operating system edition of container used to run the cache node",
  ).nullish(),
  "containerOsVersion": z.string().describe(
    "Operating system version of the container used to run the cache node",
  ).nullish(),
  "containerOsBuild": z.string().describe(
    "Operating system build of the container used to run the cache node",
  ).nullish(),
  "installVersionMsix": z.string().describe(
    "Version of the Windows deployment application used to deploy the cache node",
  ).nullish(),
  "installVersionScript": z.string().describe(
    "Version of the installation scripts used to deploy the cache node",
  ).nullish(),
  "appVersionWsl": z.string().describe(
    "Version of the Windows Subsystem for Linux application version used to run the cache node on the Windows host machine",
  ).nullish(),
  "optionalProperty1": z.string().describe(
    "Optional property #1 of Mcc response object",
  ).nullish(),
  "optionalProperty2": z.string().describe(
    "Optional property #2 of Mcc response object",
  ).nullish(),
  "optionalProperty3": z.string().describe(
    "Optional property #3 of Mcc response object",
  ).nullish(),
  "optionalProperty4": z.string().describe(
    "Optional property #4 of Mcc response object",
  ).nullish(),
  "optionalProperty5": z.string().describe(
    "Optional property #5 of Mcc response object",
  ).nullish(),
});

const ErrorAdditionalInfo: z.ZodType = z.looseObject({
  "type": z.string().describe("The additional info type.").nullish(),
  "info": z.unknown().describe("The additional info.").nullish(),
});

const ErrorDetail: z.ZodType = z.looseObject({
  "code": z.string().describe("The error code.").nullish(),
  "message": z.string().describe("The error message.").nullish(),
  "target": z.string().describe("The error target.").nullish(),
  "details": z.array(z.lazy(() => ErrorDetail)).describe("The error details.")
    .nullish(),
  "additionalInfo": z.array(ErrorAdditionalInfo).describe(
    "The error additional info.",
  ).nullish(),
});

const CacheNodeProperty: z.ZodType = z.looseObject({
  "provisioningState": z.union([
    z.string(),
    z.string(),
    z.literal("Unknown"),
    z.literal("Accepted"),
    z.literal("Upgrading"),
    z.literal("Deleting"),
  ]).describe("The provisioned state of the resource").nullish(),
  "cacheNode": CacheNodeEntity.describe(
    "Mcc cache node resource (cache node entity).",
  ).nullish(),
  "additionalCacheNodeProperties": AdditionalCacheNodeProperties.describe(
    "Mcc cache node resource additional properties.",
  ).nullish(),
  "statusCode": z.string().describe("Mcc response status code.").nullish(),
  "statusText": z.string().describe(
    "Mcc response status text as string for retrieving status details.",
  ).nullish(),
  "statusDetails": z.string().describe(
    "Mcc response status details for retrieving response inner details.",
  ).nullish(),
  "status": z.string().describe("HTTP error status code.").nullish(),
  "error": ErrorDetail.describe("Mcc response error details.").nullish(),
});

const EnterpriseMccCacheNodeResource: z.ZodType = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Name of the ConnectedCache resource").nullish(),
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
  "properties": CacheNodeProperty.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": CacheNodePropertyCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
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
  "customerResourceName": z.string().describe(
    "Path parameter customerResourceName.",
  ).optional(),
  "name": z.string().describe(
    "Name of the enterprise-mcc-customer-cache-node (path parameter cacheNodeResourceName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": CacheNodePropertyInput.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.ConnectedCache/enterpriseMccCustomers/enterpriseMccCacheNodes. Registered at `@swamp/azure/connectedcache/enterprise-mcc-customer-cache-node`. */
export const model = {
  type: "@swamp/azure/connectedcache/enterprise-mcc-customer-cache-node",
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
        "Microsoft.ConnectedCache/enterpriseMccCustomers/enterpriseMccCacheNodes as last read from Azure",
      schema: EnterpriseMccCacheNodeResource,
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
        "A enterprise-mcc-customer-cache-node found by list, named from its ARM ID",
      schema: EnterpriseMccCacheNodeResource,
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
        "Create the enterprise-mcc-customer-cache-node, or converge it to the definition (PUT is idempotent).",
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
      description: "This api gets ispCacheNode resource information",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the enterprise-mcc-customer-cache-node is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "This api updates an existing ispCacheNode resource",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "This api deletes an existing ispCacheNode resource",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List enterprise-mcc-customer-cache-node resources; each is stored as an item named from its ARM ID. Operations: listByEnterpriseMccCustomerResource.",
      arguments: z.object({
        listOperation: z.enum(["listByEnterpriseMccCustomerResource"]).default(
          "listByEnterpriseMccCustomerResource",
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
    "getCacheNodeInstallDetails": {
      description:
        "This api gets secrets of the ispCacheNode resource install details",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getCacheNodeInstallDetails"],
          "getCacheNodeInstallDetails",
          args,
          false,
          "secretResult",
        ),
    },
    "getCacheNodeAutoUpdateHistory": {
      description:
        "This api gets ispCacheNode resource auto update histrory information",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getCacheNodeAutoUpdateHistory"],
          "getCacheNodeAutoUpdateHistory",
          args,
          false,
        ),
    },
    "getCacheNodeMccIssueDetailsHistory": {
      description:
        "This api gets ispCacheNode resource issues details histrory information",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getCacheNodeMccIssueDetailsHistory"],
          "getCacheNodeMccIssueDetailsHistory",
          args,
          false,
        ),
    },
    "getCacheNodeTlsCertificateHistory": {
      description:
        "This api gets ispCacheNode resource tls certificate histrory information",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getCacheNodeTlsCertificateHistory"],
          "getCacheNodeTlsCertificateHistory",
          args,
          false,
        ),
    },
  },
};
