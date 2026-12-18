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

// Auto-generated extension model for @swamp/azure/datalakeanalytics/account
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.DataLakeAnalytics/accounts.
 *
 * Gets details of the specified Data Lake Analytics account.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataLakeAnalytics/accounts/{accountName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2019-11-01-preview",
      "2016-11-01",
      "2015-10-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataLakeAnalytics/accounts/{accountName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2019-11-01-preview",
      "2016-11-01",
      "2015-10-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataLakeAnalytics/accounts/{accountName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2019-11-01-preview",
      "2016-11-01",
      "2015-10-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataLakeAnalytics/accounts/{accountName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2019-11-01-preview",
      "2016-11-01",
      "2015-10-01-preview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataLakeAnalytics/accounts",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
      {
        "arg": "$top",
        "wire": "$top",
      },
      {
        "arg": "$skip",
        "wire": "$skip",
      },
      {
        "arg": "$select",
        "wire": "$select",
      },
      {
        "arg": "$orderby",
        "wire": "$orderby",
      },
      {
        "arg": "$count",
        "wire": "$count",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2019-11-01-preview",
      "2016-11-01",
      "2015-10-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.DataLakeAnalytics/accounts",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
      {
        "arg": "$top",
        "wire": "$top",
      },
      {
        "arg": "$skip",
        "wire": "$skip",
      },
      {
        "arg": "$select",
        "wire": "$select",
      },
      {
        "arg": "$orderby",
        "wire": "$orderby",
      },
      {
        "arg": "$count",
        "wire": "$count",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2019-11-01-preview",
      "2016-11-01",
      "2015-10-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.DataLakeAnalytics",
    "resourceType": "accounts",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataLakeAnalytics/accounts/{accountName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "accountName": "name",
    },
    "knownApiVersions": [
      "2019-11-01-preview",
      "2016-11-01",
      "2015-10-01-preview",
    ],
    "fieldVersions": [
      [
        "location",
        "2016-11-01",
        null,
      ],
      [
        "tags",
        "2016-11-01",
        null,
      ],
      [
        "properties",
        "2016-11-01",
        null,
      ],
      [
        "properties.defaultDataLakeStoreAccount",
        "2016-11-01",
        null,
      ],
      [
        "properties.dataLakeStoreAccounts",
        "2016-11-01",
        null,
      ],
      [
        "properties.dataLakeStoreAccounts[].name",
        "2016-11-01",
        null,
      ],
      [
        "properties.dataLakeStoreAccounts[].properties",
        "2016-11-01",
        null,
      ],
      [
        "properties.dataLakeStoreAccounts[].properties.suffix",
        "2016-11-01",
        null,
      ],
      [
        "properties.storageAccounts",
        "2016-11-01",
        null,
      ],
      [
        "properties.storageAccounts[].name",
        "2016-11-01",
        null,
      ],
      [
        "properties.storageAccounts[].properties",
        "2016-11-01",
        null,
      ],
      [
        "properties.storageAccounts[].properties.accessKey",
        "2016-11-01",
        null,
      ],
      [
        "properties.storageAccounts[].properties.suffix",
        "2016-11-01",
        null,
      ],
      [
        "properties.computePolicies",
        "2016-11-01",
        null,
      ],
      [
        "properties.computePolicies[].name",
        "2016-11-01",
        null,
      ],
      [
        "properties.computePolicies[].properties",
        "2016-11-01",
        null,
      ],
      [
        "properties.computePolicies[].properties.objectId",
        "2016-11-01",
        null,
      ],
      [
        "properties.computePolicies[].properties.objectType",
        "2016-11-01",
        null,
      ],
      [
        "properties.computePolicies[].properties.maxDegreeOfParallelismPerJob",
        "2016-11-01",
        null,
      ],
      [
        "properties.computePolicies[].properties.minPriorityPerJob",
        "2016-11-01",
        null,
      ],
      [
        "properties.firewallRules",
        "2016-11-01",
        null,
      ],
      [
        "properties.firewallRules[].name",
        "2016-11-01",
        null,
      ],
      [
        "properties.firewallRules[].properties",
        "2016-11-01",
        null,
      ],
      [
        "properties.firewallRules[].properties.startIpAddress",
        "2016-11-01",
        null,
      ],
      [
        "properties.firewallRules[].properties.endIpAddress",
        "2016-11-01",
        null,
      ],
      [
        "properties.firewallState",
        "2016-11-01",
        null,
      ],
      [
        "properties.firewallAllowAzureIps",
        "2016-11-01",
        null,
      ],
      [
        "properties.newTier",
        "2016-11-01",
        null,
      ],
      [
        "properties.maxJobCount",
        "2016-11-01",
        null,
      ],
      [
        "properties.maxDegreeOfParallelism",
        "2016-11-01",
        null,
      ],
      [
        "properties.maxDegreeOfParallelismPerJob",
        "2016-11-01",
        null,
      ],
      [
        "properties.minPriorityPerJob",
        "2016-11-01",
        null,
      ],
      [
        "properties.queryStoreRetention",
        "2016-11-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const AddDataLakeStorePropertiesInput = z.object({
  "suffix": z.string().describe(
    "The optional suffix for the Data Lake Store account.",
  ).nullish(),
});

const AddDataLakeStoreWithAccountParametersInput = z.object({
  "name": z.string().describe(
    "The unique name of the Data Lake Store account to add.",
  ),
  "properties": AddDataLakeStorePropertiesInput.describe(
    "The Data Lake Store account properties to use when adding a new Data Lake Store account.",
  ).nullish(),
});

const AddStorageAccountPropertiesInput = z.object({
  "accessKey": z.string().meta({ sensitive: true }).describe(
    "The access key associated with this Azure Storage account that will be used to connect to it.",
  ),
  "suffix": z.string().describe("The optional suffix for the storage account.")
    .nullish(),
});

const AddStorageAccountWithAccountParametersInput = z.object({
  "name": z.string().describe(
    "The unique name of the Azure Storage account to add.",
  ),
  "properties": AddStorageAccountPropertiesInput.describe(
    "The Azure Storage account properties to use when adding a new Azure Storage account.",
  ),
});

const CreateOrUpdateComputePolicyPropertiesInput = z.object({
  "objectId": z.string().describe(
    "The AAD object identifier for the entity to create a policy for.",
  ),
  "objectType": z.string().describe(
    "The type of AAD object the object identifier refers to. Known values: User, Group, ServicePrincipal.",
  ),
  "maxDegreeOfParallelismPerJob": z.number().int().describe(
    "The maximum degree of parallelism per job this user can use to submit jobs. This property, the min priority per job property, or both must be passed.",
  ).nullish(),
  "minPriorityPerJob": z.number().int().describe(
    "The minimum priority per job this user can use to submit jobs. This property, the max degree of parallelism per job property, or both must be passed.",
  ).nullish(),
});

const CreateComputePolicyWithAccountParametersInput = z.object({
  "name": z.string().describe(
    "The unique name of the compute policy to create.",
  ),
  "properties": CreateOrUpdateComputePolicyPropertiesInput.describe(
    "The compute policy properties to use when creating a new compute policy.",
  ),
});

const CreateOrUpdateFirewallRulePropertiesInput = z.object({
  "startIpAddress": z.string().describe(
    "The start IP address for the firewall rule. This can be either ipv4 or ipv6. Start and End should be in the same protocol.",
  ),
  "endIpAddress": z.string().describe(
    "The end IP address for the firewall rule. This can be either ipv4 or ipv6. Start and End should be in the same protocol.",
  ),
});

const CreateFirewallRuleWithAccountParametersInput = z.object({
  "name": z.string().describe(
    "The unique name of the firewall rule to create.",
  ),
  "properties": CreateOrUpdateFirewallRulePropertiesInput.describe(
    "The firewall rule properties to use when creating a new firewall rule.",
  ),
});

const CreateDataLakeAnalyticsAccountPropertiesInput = z.object({
  "defaultDataLakeStoreAccount": z.string().describe(
    "The default Data Lake Store account associated with this account.",
  ),
  "dataLakeStoreAccounts": z.array(AddDataLakeStoreWithAccountParametersInput)
    .describe(
      "The list of Data Lake Store accounts associated with this account.",
    ),
  "storageAccounts": z.array(AddStorageAccountWithAccountParametersInput)
    .describe(
      "The list of Azure Blob Storage accounts associated with this account.",
    ).nullish(),
  "computePolicies": z.array(CreateComputePolicyWithAccountParametersInput)
    .describe("The list of compute policies associated with this account.")
    .nullish(),
  "firewallRules": z.array(CreateFirewallRuleWithAccountParametersInput)
    .describe("The list of firewall rules associated with this account.")
    .nullish(),
  "firewallState": z.enum(["Enabled", "Disabled"]).describe(
    "The current state of the IP address firewall for this account.",
  ).nullish(),
  "firewallAllowAzureIps": z.enum(["Enabled", "Disabled"]).describe(
    "The current state of allowing or disallowing IPs originating within Azure through the firewall. If the firewall is disabled, this is not enforced.",
  ).nullish(),
  "newTier": z.enum([
    "Consumption",
    "Commitment_100AUHours",
    "Commitment_500AUHours",
    "Commitment_1000AUHours",
    "Commitment_5000AUHours",
    "Commitment_10000AUHours",
    "Commitment_50000AUHours",
    "Commitment_100000AUHours",
    "Commitment_500000AUHours",
  ]).describe("The commitment tier for the next month.").nullish(),
  "maxJobCount": z.number().int().describe(
    "The maximum supported jobs running under the account at the same time.",
  ).nullish(),
  "maxDegreeOfParallelism": z.number().int().describe(
    "The maximum supported degree of parallelism for this account.",
  ).nullish(),
  "maxDegreeOfParallelismPerJob": z.number().int().describe(
    "The maximum supported degree of parallelism per job for this account.",
  ).nullish(),
  "minPriorityPerJob": z.number().int().describe(
    "The minimum supported priority per job for this account.",
  ).nullish(),
  "queryStoreRetention": z.number().int().describe(
    "The number of days that job metadata is retained.",
  ).nullish(),
});

const UpdateDataLakeStorePropertiesInput = z.object({
  "suffix": z.string().describe(
    "The optional suffix for the Data Lake Store account.",
  ).nullish(),
});

const UpdateDataLakeStoreWithAccountParametersInput = z.object({
  "name": z.string().describe(
    "The unique name of the Data Lake Store account to update.",
  ),
  "properties": UpdateDataLakeStorePropertiesInput.describe(
    "The Data Lake Store account properties to use when updating a Data Lake Store account.",
  ).nullish(),
});

const UpdateStorageAccountPropertiesInput = z.object({
  "accessKey": z.string().meta({ sensitive: true }).describe(
    "The updated access key associated with this Azure Storage account that will be used to connect to it.",
  ).nullish(),
  "suffix": z.string().describe("The optional suffix for the storage account.")
    .nullish(),
});

const UpdateStorageAccountWithAccountParametersInput = z.object({
  "name": z.string().describe(
    "The unique name of the Azure Storage account to update.",
  ),
  "properties": UpdateStorageAccountPropertiesInput.describe(
    "The Azure Storage account properties to use when updating an Azure Storage account.",
  ).nullish(),
});

const UpdateComputePolicyPropertiesInput = z.object({
  "objectId": z.string().describe(
    "The AAD object identifier for the entity to create a policy for.",
  ).nullish(),
  "objectType": z.string().describe(
    "The type of AAD object the object identifier refers to. Known values: User, Group, ServicePrincipal.",
  ).nullish(),
  "maxDegreeOfParallelismPerJob": z.number().int().describe(
    "The maximum degree of parallelism per job this user can use to submit jobs. This property, the min priority per job property, or both must be passed.",
  ).nullish(),
  "minPriorityPerJob": z.number().int().describe(
    "The minimum priority per job this user can use to submit jobs. This property, the max degree of parallelism per job property, or both must be passed.",
  ).nullish(),
});

const UpdateComputePolicyWithAccountParametersInput = z.object({
  "name": z.string().describe(
    "The unique name of the compute policy to update.",
  ),
  "properties": UpdateComputePolicyPropertiesInput.describe(
    "The compute policy properties to use when updating a compute policy.",
  ).nullish(),
});

const UpdateFirewallRulePropertiesInput = z.object({
  "startIpAddress": z.string().describe(
    "The start IP address for the firewall rule. This can be either ipv4 or ipv6. Start and End should be in the same protocol.",
  ).nullish(),
  "endIpAddress": z.string().describe(
    "The end IP address for the firewall rule. This can be either ipv4 or ipv6. Start and End should be in the same protocol.",
  ).nullish(),
});

const UpdateFirewallRuleWithAccountParametersInput = z.object({
  "name": z.string().describe(
    "The unique name of the firewall rule to update.",
  ),
  "properties": UpdateFirewallRulePropertiesInput.describe(
    "The firewall rule properties to use when updating a firewall rule.",
  ).nullish(),
});

const AddDataLakeStorePropertiesCreate: z.ZodType = z.object({
  "suffix": z.string().nullish(),
});

const AddDataLakeStoreWithAccountParametersCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "properties": AddDataLakeStorePropertiesCreate.nullish(),
});

const AddStorageAccountPropertiesCreate: z.ZodType = z.object({
  "accessKey": z.string().nullish(),
  "suffix": z.string().nullish(),
});

const AddStorageAccountWithAccountParametersCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "properties": AddStorageAccountPropertiesCreate.nullish(),
});

const CreateOrUpdateComputePolicyPropertiesCreate: z.ZodType = z.object({
  "objectId": z.string().nullish(),
  "objectType": z.string().nullish(),
  "maxDegreeOfParallelismPerJob": z.number().int().nullish(),
  "minPriorityPerJob": z.number().int().nullish(),
});

const CreateComputePolicyWithAccountParametersCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "properties": CreateOrUpdateComputePolicyPropertiesCreate.nullish(),
});

const CreateOrUpdateFirewallRulePropertiesCreate: z.ZodType = z.object({
  "startIpAddress": z.string().nullish(),
  "endIpAddress": z.string().nullish(),
});

const CreateFirewallRuleWithAccountParametersCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "properties": CreateOrUpdateFirewallRulePropertiesCreate.nullish(),
});

const CreateDataLakeAnalyticsAccountPropertiesCreate: z.ZodType = z.object({
  "defaultDataLakeStoreAccount": z.string().nullish(),
  "dataLakeStoreAccounts": z.array(AddDataLakeStoreWithAccountParametersCreate)
    .nullish(),
  "storageAccounts": z.array(AddStorageAccountWithAccountParametersCreate)
    .nullish(),
  "computePolicies": z.array(CreateComputePolicyWithAccountParametersCreate)
    .nullish(),
  "firewallRules": z.array(CreateFirewallRuleWithAccountParametersCreate)
    .nullish(),
  "firewallState": z.string().nullish(),
  "firewallAllowAzureIps": z.string().nullish(),
  "newTier": z.string().nullish(),
  "maxJobCount": z.number().int().nullish(),
  "maxDegreeOfParallelism": z.number().int().nullish(),
  "maxDegreeOfParallelismPerJob": z.number().int().nullish(),
  "minPriorityPerJob": z.number().int().nullish(),
  "queryStoreRetention": z.number().int().nullish(),
});

const UpdateDataLakeStorePropertiesUpdate: z.ZodType = z.object({
  "suffix": z.string().nullish(),
});

const UpdateDataLakeStoreWithAccountParametersUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "properties": UpdateDataLakeStorePropertiesUpdate.nullish(),
});

const UpdateStorageAccountPropertiesUpdate: z.ZodType = z.object({
  "accessKey": z.string().nullish(),
  "suffix": z.string().nullish(),
});

const UpdateStorageAccountWithAccountParametersUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "properties": UpdateStorageAccountPropertiesUpdate.nullish(),
});

const UpdateComputePolicyPropertiesUpdate: z.ZodType = z.object({
  "objectId": z.string().nullish(),
  "objectType": z.string().nullish(),
  "maxDegreeOfParallelismPerJob": z.number().int().nullish(),
  "minPriorityPerJob": z.number().int().nullish(),
});

const UpdateComputePolicyWithAccountParametersUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "properties": UpdateComputePolicyPropertiesUpdate.nullish(),
});

const UpdateFirewallRulePropertiesUpdate: z.ZodType = z.object({
  "startIpAddress": z.string().nullish(),
  "endIpAddress": z.string().nullish(),
});

const UpdateFirewallRuleWithAccountParametersUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "properties": UpdateFirewallRulePropertiesUpdate.nullish(),
});

const UpdateDataLakeAnalyticsAccountPropertiesUpdate: z.ZodType = z.object({
  "dataLakeStoreAccounts": z.array(
    UpdateDataLakeStoreWithAccountParametersUpdate,
  ).nullish(),
  "storageAccounts": z.array(UpdateStorageAccountWithAccountParametersUpdate)
    .nullish(),
  "computePolicies": z.array(UpdateComputePolicyWithAccountParametersUpdate)
    .nullish(),
  "firewallRules": z.array(UpdateFirewallRuleWithAccountParametersUpdate)
    .nullish(),
  "firewallState": z.string().nullish(),
  "firewallAllowAzureIps": z.string().nullish(),
  "newTier": z.string().nullish(),
  "maxJobCount": z.number().int().nullish(),
  "maxDegreeOfParallelism": z.number().int().nullish(),
  "maxDegreeOfParallelismPerJob": z.number().int().nullish(),
  "minPriorityPerJob": z.number().int().nullish(),
  "queryStoreRetention": z.number().int().nullish(),
});

const DataLakeStoreAccountInformationProperties = z.looseObject({
  "suffix": z.string().describe(
    "The optional suffix for the Data Lake Store account.",
  ).nullish(),
});

const DataLakeStoreAccountInformation = z.looseObject({
  "id": z.string().describe("The resource identifier.").nullish(),
  "name": z.string().describe("The resource name.").nullish(),
  "type": z.string().describe("The resource type.").nullish(),
  "properties": DataLakeStoreAccountInformationProperties.describe(
    "The Data Lake Store account properties.",
  ).nullish(),
});

const StorageAccountInformationProperties = z.looseObject({
  "suffix": z.string().describe("The optional suffix for the storage account.")
    .nullish(),
});

const StorageAccountInformation = z.looseObject({
  "id": z.string().describe("The resource identifier.").nullish(),
  "name": z.string().describe("The resource name.").nullish(),
  "type": z.string().describe("The resource type.").nullish(),
  "properties": StorageAccountInformationProperties.describe(
    "The Azure Storage account properties.",
  ).nullish(),
});

const ComputePolicyProperties = z.looseObject({
  "objectId": z.string().describe(
    "The AAD object identifier for the entity to create a policy for.",
  ).nullish(),
  "objectType": z.string().describe(
    "The type of AAD object the object identifier refers to.",
  ).nullish(),
  "maxDegreeOfParallelismPerJob": z.number().int().describe(
    "The maximum degree of parallelism per job this user can use to submit jobs.",
  ).nullish(),
  "minPriorityPerJob": z.number().int().describe(
    "The minimum priority per job this user can use to submit jobs.",
  ).nullish(),
});

const ComputePolicy = z.looseObject({
  "id": z.string().describe("The resource identifier.").nullish(),
  "name": z.string().describe("The resource name.").nullish(),
  "type": z.string().describe("The resource type.").nullish(),
  "properties": ComputePolicyProperties.describe(
    "The compute policy properties.",
  ).nullish(),
});

const HiveMetastoreProperties = z.looseObject({
  "serverUri": z.string().describe("The serverUri for the Hive MetaStore")
    .nullish(),
  "databaseName": z.string().describe("The databaseName for the Hive MetaStore")
    .nullish(),
  "runtimeVersion": z.string().describe(
    "The runtimeVersion for the Hive MetaStore",
  ).nullish(),
  "userName": z.string().describe("The userName for the Hive MetaStore")
    .nullish(),
  "password": z.string().meta({ sensitive: true }).describe(
    "The password for the Hive MetaStore",
  ).nullish(),
  "nestedResourceProvisioningState": z.string().describe(
    "The current state of the NestedResource",
  ).nullish(),
});

const HiveMetastore = z.looseObject({
  "id": z.string().describe("The resource identifier.").nullish(),
  "name": z.string().describe("The resource name.").nullish(),
  "type": z.string().describe("The resource type.").nullish(),
  "properties": HiveMetastoreProperties.describe(
    "The  HiveMetastoreProperties rule properties.",
  ).nullish(),
});

const VirtualNetworkRuleProperties = z.looseObject({
  "subnetId": z.string().describe("The resource identifier for the subnet")
    .nullish(),
  "virtualNetworkRuleState": z.string().describe(
    "The current state of the VirtualNetwork Rule",
  ).nullish(),
});

const VirtualNetworkRule = z.looseObject({
  "id": z.string().describe("The resource identifier.").nullish(),
  "name": z.string().describe("The resource name.").nullish(),
  "type": z.string().describe("The resource type.").nullish(),
  "properties": VirtualNetworkRuleProperties.describe(
    "The  VirtualNetwork rule properties.",
  ).nullish(),
});

const FirewallRuleProperties = z.looseObject({
  "startIpAddress": z.string().describe(
    "The start IP address for the firewall rule. This can be either ipv4 or ipv6. Start and End should be in the same protocol.",
  ).nullish(),
  "endIpAddress": z.string().describe(
    "The end IP address for the firewall rule. This can be either ipv4 or ipv6. Start and End should be in the same protocol.",
  ).nullish(),
});

const FirewallRule = z.looseObject({
  "id": z.string().describe("The resource identifier.").nullish(),
  "name": z.string().describe("The resource name.").nullish(),
  "type": z.string().describe("The resource type.").nullish(),
  "properties": FirewallRuleProperties.describe("The firewall rule properties.")
    .nullish(),
});

const DataLakeAnalyticsAccountProperties = z.looseObject({
  "accountId": z.string().describe(
    "The unique identifier associated with this Data Lake Analytics account.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning status of the Data Lake Analytics account.",
  ).nullish(),
  "state": z.string().describe("The state of the Data Lake Analytics account.")
    .nullish(),
  "creationTime": z.string().describe("The account creation time.").nullish(),
  "lastModifiedTime": z.string().describe("The account last modified time.")
    .nullish(),
  "endpoint": z.string().describe("The full CName endpoint for this account.")
    .nullish(),
  "defaultDataLakeStoreAccountType": z.string().describe(
    "The type of the default Data Lake Store account associated with this account.",
  ).nullish(),
  "defaultDataLakeStoreAccount": z.string().describe(
    "The default Data Lake Store account associated with this account.",
  ).nullish(),
  "dataLakeStoreAccounts": z.array(DataLakeStoreAccountInformation).describe(
    "The list of Data Lake Store accounts associated with this account.",
  ).nullish(),
  "publicDataLakeStoreAccounts": z.array(DataLakeStoreAccountInformation)
    .describe(
      "The list of Data Lake Store accounts associated with this account.",
    ).nullish(),
  "storageAccounts": z.array(StorageAccountInformation).describe(
    "The list of Azure Blob Storage accounts associated with this account.",
  ).nullish(),
  "computePolicies": z.array(ComputePolicy).describe(
    "The list of compute policies associated with this account.",
  ).nullish(),
  "hiveMetastores": z.array(HiveMetastore).describe(
    "The list of hiveMetastores associated with this account.",
  ).nullish(),
  "virtualNetworkRules": z.array(VirtualNetworkRule).describe(
    "The list of virtualNetwork rules associated with this account.",
  ).nullish(),
  "firewallRules": z.array(FirewallRule).describe(
    "The list of firewall rules associated with this account.",
  ).nullish(),
  "firewallState": z.string().describe(
    "The current state of the IP address firewall for this account.",
  ).nullish(),
  "firewallAllowAzureIps": z.string().describe(
    "The current state of allowing or disallowing IPs originating within Azure through the firewall. If the firewall is disabled, this is not enforced.",
  ).nullish(),
  "newTier": z.string().describe("The commitment tier for the next month.")
    .nullish(),
  "currentTier": z.string().describe(
    "The commitment tier in use for the current month.",
  ).nullish(),
  "maxJobCount": z.number().int().describe(
    "The maximum supported jobs running under the account at the same time.",
  ).nullish(),
  "maxActiveJobCountPerUser": z.number().int().describe(
    "The maximum supported active jobs under the account at the same time.",
  ).nullish(),
  "maxQueuedJobCountPerUser": z.number().int().describe(
    "The maximum supported jobs queued under the account at the same time.",
  ).nullish(),
  "maxJobRunningTimeInMin": z.number().int().describe(
    "The maximum supported active jobs under the account at the same time.",
  ).nullish(),
  "systemMaxJobCount": z.number().int().describe(
    "The system defined maximum supported jobs running under the account at the same time, which restricts the maximum number of running jobs the user can set for the account.",
  ).nullish(),
  "maxDegreeOfParallelism": z.number().int().describe(
    "The maximum supported degree of parallelism for this account.",
  ).nullish(),
  "systemMaxDegreeOfParallelism": z.number().int().describe(
    "The system defined maximum supported degree of parallelism for this account, which restricts the maximum value of parallelism the user can set for the account.",
  ).nullish(),
  "maxDegreeOfParallelismPerJob": z.number().int().describe(
    "The maximum supported degree of parallelism per job for this account.",
  ).nullish(),
  "minPriorityPerJob": z.number().int().describe(
    "The minimum supported priority per job for this account.",
  ).nullish(),
  "queryStoreRetention": z.number().int().describe(
    "The number of days that job metadata is retained.",
  ).nullish(),
  "debugDataAccessLevel": z.string().describe(
    "The current state of the DebugDataAccessLevel for this account.",
  ).nullish(),
});

const DataLakeAnalyticsAccount = z.looseObject({
  "id": z.string().describe("The resource identifier.").nullish(),
  "name": z.string().describe("The resource name.").nullish(),
  "type": z.string().describe("The resource type.").nullish(),
  "location": z.string().describe("The resource location.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "The resource tags.",
  ).nullish(),
  "properties": DataLakeAnalyticsAccountProperties.describe(
    "The properties defined by Data Lake Analytics all properties are specific to each resource provider.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "location": z.string().nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": CreateDataLakeAnalyticsAccountPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": UpdateDataLakeAnalyticsAccountPropertiesUpdate.nullish(),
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
    "Name of the account (path parameter accountName).",
  ).optional(),
  "location": z.string().describe("The resource location.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "The resource tags.",
  ).nullish(),
  "properties": z.object({
    "defaultDataLakeStoreAccount": z.string().describe(
      "The default Data Lake Store account associated with this account.",
    ).nullish(),
    "dataLakeStoreAccounts": z.union([
      z.array(AddDataLakeStoreWithAccountParametersInput),
      z.array(UpdateDataLakeStoreWithAccountParametersInput),
    ]).describe(
      "The list of Data Lake Store accounts associated with this account.",
    ).nullish(),
    "storageAccounts": z.union([
      z.array(AddStorageAccountWithAccountParametersInput),
      z.array(UpdateStorageAccountWithAccountParametersInput),
    ]).describe(
      "The list of Azure Blob Storage accounts associated with this account.",
    ).nullish(),
    "computePolicies": z.union([
      z.array(CreateComputePolicyWithAccountParametersInput),
      z.array(UpdateComputePolicyWithAccountParametersInput),
    ]).describe("The list of compute policies associated with this account.")
      .nullish(),
    "firewallRules": z.union([
      z.array(CreateFirewallRuleWithAccountParametersInput),
      z.array(UpdateFirewallRuleWithAccountParametersInput),
    ]).describe("The list of firewall rules associated with this account.")
      .nullish(),
    "firewallState": z.enum(["Enabled", "Disabled"]).describe(
      "The current state of the IP address firewall for this account.",
    ).nullish(),
    "firewallAllowAzureIps": z.enum(["Enabled", "Disabled"]).describe(
      "The current state of allowing or disallowing IPs originating within Azure through the firewall. If the firewall is disabled, this is not enforced.",
    ).nullish(),
    "newTier": z.enum([
      "Consumption",
      "Commitment_100AUHours",
      "Commitment_500AUHours",
      "Commitment_1000AUHours",
      "Commitment_5000AUHours",
      "Commitment_10000AUHours",
      "Commitment_50000AUHours",
      "Commitment_100000AUHours",
      "Commitment_500000AUHours",
    ]).describe("The commitment tier for the next month.").nullish(),
    "maxJobCount": z.number().int().describe(
      "The maximum supported jobs running under the account at the same time.",
    ).nullish(),
    "maxDegreeOfParallelism": z.number().int().describe(
      "The maximum supported degree of parallelism for this account.",
    ).nullish(),
    "maxDegreeOfParallelismPerJob": z.number().int().describe(
      "The maximum supported degree of parallelism per job for this account.",
    ).nullish(),
    "minPriorityPerJob": z.number().int().describe(
      "The minimum supported priority per job for this account.",
    ).nullish(),
    "queryStoreRetention": z.number().int().describe(
      "The number of days that job metadata is retained.",
    ).nullish(),
  }).describe("The Data Lake Analytics account properties to use for creating.")
    .nullish(),
});

/** Swamp extension model for Microsoft.DataLakeAnalytics/accounts. Registered at `@swamp/azure/datalakeanalytics/account`. */
export const model = {
  type: "@swamp/azure/datalakeanalytics/account",
  version: "2026.12.17.1",
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description:
        "Microsoft.DataLakeAnalytics/accounts as last read from Azure",
      schema: DataLakeAnalyticsAccount,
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
      description: "A account found by list, named from its ARM ID",
      schema: DataLakeAnalyticsAccount,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the account, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets details of the specified Data Lake Analytics account.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the account is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "Updates the Data Lake Analytics account object specified by the accountName with the contents of the account object.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description:
        "Begins the delete process for the Data Lake Analytics account object specified by the account name.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List account resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, list.",
      arguments: z.object({
        listOperation: z.enum(["listByResourceGroup", "list"]).default(
          "listByResourceGroup",
        )
          .describe("Which list operation to call"),
        "$filter": z.string().describe("OData filter. Optional.").optional(),
        "$top": z.number().int().describe(
          "The number of items to return. Optional.",
        ).optional(),
        "$skip": z.number().int().describe(
          "The number of items to skip over before returning elements. Optional.",
        ).optional(),
        "$select": z.string().describe(
          "OData Select statement. Limits the properties on each entry to just those requested, e.g. Categories?$select=CategoryName,Description. Optional.",
        ).optional(),
        "$orderby": z.string().describe(
          'OrderBy clause. One or more comma-separated expressions with an optional "asc" (the default) or "desc" depending on the order you\'d like the values sorted, e.g. Categories?$orderby=CategoryName desc. Optional.',
        ).optional(),
        "$count": z.boolean().describe(
          "The Boolean value of true or false to request a count of the matching resources included with the resources in the response, e.g. Categories?$count=true. Optional.",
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
  },
};
