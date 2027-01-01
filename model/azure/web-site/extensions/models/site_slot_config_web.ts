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

// Auto-generated extension model for @swamp/azure/web-site/site-slot-config-web
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Web/sites/slots/config.
 *
 * Web app configuration ARM resource.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/slots/{slot}/config/web",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
      "2026-03-15",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-03-01",
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
      "2021-02-01",
      "2021-01-15",
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
      "2020-09-01",
      "2020-06-01",
      "2019-08-01",
      "2018-11-01",
      "2018-02-01",
      "2016-08-01",
      "2015-08-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/slots/{slot}/config/web",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
      "2026-03-15",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-03-01",
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
      "2021-02-01",
      "2021-01-15",
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
      "2020-09-01",
      "2020-06-01",
      "2019-08-01",
      "2018-11-01",
      "2018-02-01",
      "2016-08-01",
      "2015-08-01",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/slots/{slot}/config/web",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
      "2026-03-15",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-03-01",
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
      "2021-02-01",
      "2021-01-15",
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
      "2020-09-01",
      "2020-06-01",
      "2019-08-01",
      "2018-11-01",
      "2018-02-01",
      "2016-08-01",
      "2015-08-01",
    ],
  },
  "list:listConfigurationsSlot": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/slots/{slot}/config",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
      "2026-03-15",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-03-01",
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
      "2021-02-01",
      "2021-01-15",
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
      "2020-09-01",
      "2020-06-01",
      "2019-08-01",
      "2018-11-01",
      "2018-02-01",
      "2016-08-01",
    ],
  },
  "listConfigurationSnapshotInfoSlot": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/slots/{slot}/config/web/snapshots",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
      "2026-03-15",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-03-01",
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
      "2021-02-01",
      "2021-01-15",
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
      "2020-09-01",
      "2020-06-01",
      "2019-08-01",
      "2018-11-01",
      "2018-02-01",
      "2016-08-01",
    ],
  },
  "recoverSiteConfigurationSnapshotSlot": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/slots/{slot}/config/web/snapshots/{snapshotId}/recover",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
      "2026-03-15",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-03-01",
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
      "2021-02-01",
      "2021-01-15",
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
      "2020-09-01",
      "2020-06-01",
      "2019-08-01",
      "2018-11-01",
      "2018-02-01",
      "2016-08-01",
    ],
    "pathArgs": {
      "snapshotId": "snapshotId",
    },
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Web",
    "resourceType": "sites/slots/config",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/slots/{slot}/config/web",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "name": "siteName",
      "slot": "slot",
    },
    "knownApiVersions": [
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
      "2026-03-15",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-03-01",
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
      "2021-02-01",
      "2021-01-15",
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
      "2020-09-01",
      "2020-06-01",
      "2019-08-01",
      "2018-11-01",
      "2018-02-01",
      "2016-08-01",
      "2015-08-01",
    ],
    "fieldVersions": [
      [
        "properties.powerShellVersion",
        "2019-08-01",
        null,
      ],
      [
        "properties.linuxFxVersion",
        "2016-08-01",
        null,
      ],
      [
        "properties.windowsFxVersion",
        "2018-02-01",
        null,
      ],
      [
        "properties.acrUseManagedIdentityCreds",
        "2019-08-01",
        null,
      ],
      [
        "properties.acrUserManagedIdentityID",
        "2019-08-01",
        null,
      ],
      [
        "properties.autoHealRules.triggers.statusCodes[].path",
        "2020-12-01",
        null,
      ],
      [
        "properties.autoHealRules.triggers.slowRequests.path",
        "2020-12-01",
        null,
      ],
      [
        "properties.autoHealRules.triggers.slowRequestsWithPath",
        "2020-12-01",
        null,
      ],
      [
        "properties.autoHealRules.triggers.slowRequestsWithPath[].timeTaken",
        "2020-12-01",
        null,
      ],
      [
        "properties.autoHealRules.triggers.slowRequestsWithPath[].path",
        "2020-12-01",
        null,
      ],
      [
        "properties.autoHealRules.triggers.slowRequestsWithPath[].count",
        "2020-12-01",
        null,
      ],
      [
        "properties.autoHealRules.triggers.slowRequestsWithPath[].timeInterval",
        "2020-12-01",
        null,
      ],
      [
        "properties.autoHealRules.triggers.statusCodesRange",
        "2020-12-01",
        null,
      ],
      [
        "properties.autoHealRules.triggers.statusCodesRange[].statusCodes",
        "2020-12-01",
        null,
      ],
      [
        "properties.autoHealRules.triggers.statusCodesRange[].path",
        "2020-12-01",
        null,
      ],
      [
        "properties.autoHealRules.triggers.statusCodesRange[].count",
        "2020-12-01",
        null,
      ],
      [
        "properties.autoHealRules.triggers.statusCodesRange[].timeInterval",
        "2020-12-01",
        null,
      ],
      [
        "properties.vnetRouteAllEnabled",
        "2020-06-01",
        null,
      ],
      [
        "properties.vnetPrivatePortsCount",
        "2020-06-01",
        null,
      ],
      [
        "properties.cors.supportCredentials",
        "2018-02-01",
        null,
      ],
      [
        "properties.push",
        "2016-08-01",
        null,
      ],
      [
        "properties.push.kind",
        "2016-08-01",
        null,
      ],
      [
        "properties.push.properties",
        "2016-08-01",
        null,
      ],
      [
        "properties.push.properties.isPushEnabled",
        "2016-08-01",
        null,
      ],
      [
        "properties.push.properties.tagWhitelistJson",
        "2016-08-01",
        null,
      ],
      [
        "properties.push.properties.tagsRequiringAuth",
        "2016-08-01",
        null,
      ],
      [
        "properties.push.properties.dynamicTagsJson",
        "2016-08-01",
        null,
      ],
      [
        "properties.apiManagementConfig",
        "2019-08-01",
        null,
      ],
      [
        "properties.apiManagementConfig.id",
        "2019-08-01",
        null,
      ],
      [
        "properties.managedServiceIdentityId",
        "2018-02-01",
        null,
      ],
      [
        "properties.xManagedServiceIdentityId",
        "2018-02-01",
        null,
      ],
      [
        "properties.keyVaultReferenceIdentity",
        "2020-12-01",
        null,
      ],
      [
        "properties.ipSecurityRestrictions[].vnetSubnetResourceId",
        "2018-02-01",
        null,
      ],
      [
        "properties.ipSecurityRestrictions[].vnetTrafficTag",
        "2018-02-01",
        null,
      ],
      [
        "properties.ipSecurityRestrictions[].subnetTrafficTag",
        "2018-02-01",
        null,
      ],
      [
        "properties.ipSecurityRestrictions[].action",
        "2018-02-01",
        null,
      ],
      [
        "properties.ipSecurityRestrictions[].tag",
        "2018-02-01",
        null,
      ],
      [
        "properties.ipSecurityRestrictions[].priority",
        "2018-02-01",
        null,
      ],
      [
        "properties.ipSecurityRestrictions[].name",
        "2018-02-01",
        null,
      ],
      [
        "properties.ipSecurityRestrictions[].description",
        "2018-02-01",
        null,
      ],
      [
        "properties.ipSecurityRestrictions[].headers",
        "2020-06-01",
        null,
      ],
      [
        "properties.ipSecurityRestrictionsDefaultAction",
        "2022-09-01",
        null,
      ],
      [
        "properties.scmIpSecurityRestrictions",
        "2018-02-01",
        null,
      ],
      [
        "properties.scmIpSecurityRestrictions[].ipAddress",
        "2018-02-01",
        null,
      ],
      [
        "properties.scmIpSecurityRestrictions[].subnetMask",
        "2018-02-01",
        null,
      ],
      [
        "properties.scmIpSecurityRestrictions[].vnetSubnetResourceId",
        "2018-02-01",
        null,
      ],
      [
        "properties.scmIpSecurityRestrictions[].vnetTrafficTag",
        "2018-02-01",
        null,
      ],
      [
        "properties.scmIpSecurityRestrictions[].subnetTrafficTag",
        "2018-02-01",
        null,
      ],
      [
        "properties.scmIpSecurityRestrictions[].action",
        "2018-02-01",
        null,
      ],
      [
        "properties.scmIpSecurityRestrictions[].tag",
        "2018-02-01",
        null,
      ],
      [
        "properties.scmIpSecurityRestrictions[].priority",
        "2018-02-01",
        null,
      ],
      [
        "properties.scmIpSecurityRestrictions[].name",
        "2018-02-01",
        null,
      ],
      [
        "properties.scmIpSecurityRestrictions[].description",
        "2018-02-01",
        null,
      ],
      [
        "properties.scmIpSecurityRestrictions[].headers",
        "2020-06-01",
        null,
      ],
      [
        "properties.scmIpSecurityRestrictionsDefaultAction",
        "2022-09-01",
        null,
      ],
      [
        "properties.scmIpSecurityRestrictionsUseMain",
        "2018-02-01",
        null,
      ],
      [
        "properties.http20Enabled",
        "2016-08-01",
        null,
      ],
      [
        "properties.http20ProxyFlag",
        "2024-11-01",
        null,
      ],
      [
        "properties.minTlsVersion",
        "2016-08-01",
        null,
      ],
      [
        "properties.minTlsCipherSuite",
        "2023-01-01",
        null,
      ],
      [
        "properties.scmMinTlsVersion",
        "2020-06-01",
        null,
      ],
      [
        "properties.ftpsState",
        "2018-02-01",
        null,
      ],
      [
        "properties.preWarmedInstanceCount",
        "2019-08-01",
        null,
      ],
      [
        "properties.functionAppScaleLimit",
        "2020-12-01",
        null,
      ],
      [
        "properties.elasticWebAppScaleLimit",
        "2022-09-01",
        null,
      ],
      [
        "properties.healthCheckPath",
        "2019-08-01",
        null,
      ],
      [
        "properties.functionsRuntimeScaleMonitoringEnabled",
        "2020-12-01",
        null,
      ],
      [
        "properties.websiteTimeZone",
        "2020-12-01",
        null,
      ],
      [
        "properties.minimumElasticInstanceCount",
        "2020-12-01",
        null,
      ],
      [
        "properties.azureStorageAccounts",
        "2018-02-01",
        null,
      ],
      [
        "properties.publicNetworkAccess",
        "2020-12-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const NameValuePairInput = z.object({
  "name": z.string().describe("Pair name.").nullish(),
  "value": z.string().describe("Pair value.").nullish(),
});

const ConnStringInfoInput = z.object({
  "name": z.string().describe("Name of connection string.").nullish(),
  "connectionString": z.string().meta({ sensitive: true }).describe(
    "Connection string value.",
  ).nullish(),
  "type": z.enum([
    "MySql",
    "SQLServer",
    "SQLAzure",
    "Custom",
    "NotificationHub",
    "ServiceBus",
    "EventHub",
    "ApiHub",
    "DocDb",
    "RedisCache",
    "PostgreSQL",
  ]).describe("Type of database.").nullish(),
});

const HandlerMappingInput = z.object({
  "extension": z.string().describe(
    "Requests with this extension will be handled using the specified FastCGI application.",
  ).nullish(),
  "scriptProcessor": z.string().describe(
    "The absolute path to the FastCGI application.",
  ).nullish(),
  "arguments": z.string().describe(
    "Command-line arguments to be passed to the script processor.",
  ).nullish(),
});

const VirtualDirectoryInput = z.object({
  "virtualPath": z.string().describe("Path to virtual application.").nullish(),
  "physicalPath": z.string().describe("Physical path.").nullish(),
});

const VirtualApplicationInput = z.object({
  "virtualPath": z.string().describe("Virtual path.").nullish(),
  "physicalPath": z.string().describe("Physical path.").nullish(),
  "preloadEnabled": z.boolean().describe(
    "<code>true</code> if preloading is enabled; otherwise, <code>false</code>.",
  ).nullish(),
  "virtualDirectories": z.array(VirtualDirectoryInput).describe(
    "Virtual directories for virtual application.",
  ).nullish(),
});

const RampUpRuleInput = z.object({
  "actionHostName": z.string().describe(
    "Hostname of a slot to which the traffic will be redirected if decided to. E.g. myapp-stage.azurewebsites.net.",
  ).nullish(),
  "reroutePercentage": z.number().describe(
    "Percentage of the traffic which will be redirected to <code>ActionHostName</code>.",
  ).nullish(),
  "changeStep": z.number().describe(
    "In auto ramp up scenario this is the step to add/remove from <code>ReroutePercentage</code> until it reaches \\n<code>MinReroutePercentage</code> or\n<code>MaxReroutePercentage</code>. Site metrics are checked every N minutes specified in <code>ChangeIntervalInMinutes</code>.\\nCustom decision algorithm\ncan be provided in TiPCallback site extension which URL can be specified in <code>ChangeDecisionCallbackUrl</code>.",
  ).nullish(),
  "changeIntervalInMinutes": z.number().int().describe(
    "Specifies interval in minutes to reevaluate ReroutePercentage.",
  ).nullish(),
  "minReroutePercentage": z.number().describe(
    "Specifies lower boundary above which ReroutePercentage will stay.",
  ).nullish(),
  "maxReroutePercentage": z.number().describe(
    "Specifies upper boundary below which ReroutePercentage will stay.",
  ).nullish(),
  "changeDecisionCallbackUrl": z.string().describe(
    "Custom decision algorithm can be provided in TiPCallback site extension which URL can be specified.",
  ).nullish(),
  "name": z.string().describe(
    "Name of the routing rule. The recommended name would be to point to the slot which will receive the traffic in the experiment.",
  ).nullish(),
});

const ExperimentsInput = z.object({
  "rampUpRules": z.array(RampUpRuleInput).describe("List of ramp-up rules.")
    .nullish(),
});

const SiteLimitsInput = z.object({
  "maxPercentageCpu": z.number().describe(
    "Maximum allowed CPU usage percentage.",
  ).nullish(),
  "maxMemoryInMb": z.number().int().describe(
    "Maximum allowed memory usage in MB.",
  ).nullish(),
  "maxDiskSizeInMb": z.number().int().describe(
    "Maximum allowed disk size usage in MB.",
  ).nullish(),
});

const RequestsBasedTriggerInput = z.object({
  "count": z.number().int().describe("Request Count.").nullish(),
  "timeInterval": z.string().describe("Time interval.").nullish(),
});

const StatusCodesBasedTriggerInput = z.object({
  "status": z.number().int().describe("HTTP status code.").nullish(),
  "subStatus": z.number().int().describe("Request Sub Status.").nullish(),
  "win32Status": z.number().int().describe("Win32 error code.").nullish(),
  "count": z.number().int().describe("Request Count.").nullish(),
  "timeInterval": z.string().describe("Time interval.").nullish(),
  "path": z.string().describe("Request Path").nullish(),
});

const SlowRequestsBasedTriggerInput = z.object({
  "timeTaken": z.string().describe("Time taken.").nullish(),
  "path": z.string().describe("Request Path.").nullish(),
  "count": z.number().int().describe("Request Count.").nullish(),
  "timeInterval": z.string().describe("Time interval.").nullish(),
});

const StatusCodesRangeBasedTriggerInput = z.object({
  "statusCodes": z.string().describe("HTTP status code.").nullish(),
  "path": z.string().nullish(),
  "count": z.number().int().describe("Request Count.").nullish(),
  "timeInterval": z.string().describe("Time interval.").nullish(),
});

const AutoHealTriggersInput = z.object({
  "requests": RequestsBasedTriggerInput.describe(
    "A rule based on total requests.",
  ).nullish(),
  "privateBytesInKB": z.number().int().describe(
    "A rule based on private bytes.",
  ).nullish(),
  "statusCodes": z.array(StatusCodesBasedTriggerInput).describe(
    "A rule based on status codes.",
  ).nullish(),
  "slowRequests": SlowRequestsBasedTriggerInput.describe(
    "A rule based on request execution time.",
  ).nullish(),
  "slowRequestsWithPath": z.array(SlowRequestsBasedTriggerInput).describe(
    "A rule based on multiple Slow Requests Rule with path",
  ).nullish(),
  "statusCodesRange": z.array(StatusCodesRangeBasedTriggerInput).describe(
    "A rule based on status codes ranges.",
  ).nullish(),
});

const AutoHealCustomActionInput = z.object({
  "exe": z.string().describe("Executable to be run.").nullish(),
  "parameters": z.string().describe("Parameters for the executable.").nullish(),
});

const AutoHealActionsInput = z.object({
  "actionType": z.enum(["Recycle", "LogEvent", "CustomAction"]).describe(
    "Predefined action to be taken.",
  ).nullish(),
  "customAction": AutoHealCustomActionInput.describe(
    "Custom action to be taken.",
  ).nullish(),
  "minProcessExecutionTime": z.string().describe(
    "Minimum time the process must execute\nbefore taking the action",
  ).nullish(),
});

const AutoHealRulesInput = z.object({
  "triggers": AutoHealTriggersInput.describe(
    "Conditions that describe when to execute the auto-heal actions.",
  ).nullish(),
  "actions": AutoHealActionsInput.describe(
    "Actions to be executed when a rule is triggered.",
  ).nullish(),
});

const CorsSettingsInput = z.object({
  "allowedOrigins": z.array(z.string()).describe(
    'Gets or sets the list of origins that should be allowed to make cross-origin\ncalls (for example: http://example.com:12345). Use "*" to allow all.',
  ).nullish(),
  "supportCredentials": z.boolean().describe(
    "Gets or sets whether CORS requests with credentials are allowed. See\nhttps://developer.mozilla.org/en-US/docs/Web/HTTP/CORS#Requests_with_credentials\nfor more details.",
  ).nullish(),
});

const PushSettingsPropertiesInput = z.object({
  "isPushEnabled": z.boolean().describe(
    "Gets or sets a flag indicating whether the Push endpoint is enabled.",
  ),
  "tagWhitelistJson": z.string().describe(
    "Gets or sets a JSON string containing a list of tags that are whitelisted for use by the push registration endpoint.",
  ).nullish(),
  "tagsRequiringAuth": z.string().describe(
    "Gets or sets a JSON string containing a list of tags that require user authentication to be used in the push registration endpoint.\nTags can consist of alphanumeric characters and the following:\n'_', '@', '#', '.', ':', '-'. \nValidation should be performed at the PushRequestHandler.",
  ).nullish(),
  "dynamicTagsJson": z.string().describe(
    "Gets or sets a JSON string containing a list of dynamic tags that will be evaluated from user claims in the push registration endpoint.",
  ).nullish(),
});

const PushSettingsInput = z.object({
  "kind": z.string().describe("Kind of resource.").nullish(),
  "properties": PushSettingsPropertiesInput.describe(
    "PushSettings resource specific properties",
  ).nullish(),
});

const ApiDefinitionInfoInput = z.object({
  "url": z.string().describe("The URL of the API definition.").nullish(),
});

const ApiManagementConfigInput = z.object({
  "id": z.string().describe("APIM-Api Identifier.").nullish(),
});

const IpSecurityRestrictionInput = z.object({
  "ipAddress": z.string().describe(
    "IP address the security restriction is valid for.\nIt can be in form of pure ipv4 address (required SubnetMask property) or\nCIDR notation such as ipv4/mask (leading bit match). For CIDR,\nSubnetMask property must not be specified.",
  ).nullish(),
  "subnetMask": z.string().describe(
    "Subnet mask for the range of IP addresses the restriction is valid for.",
  ).nullish(),
  "vnetSubnetResourceId": z.string().describe("Virtual network resource id")
    .nullish(),
  "vnetTrafficTag": z.number().int().describe("(internal) Vnet traffic tag")
    .nullish(),
  "subnetTrafficTag": z.number().int().describe("(internal) Subnet traffic tag")
    .nullish(),
  "action": z.string().describe("Allow or Deny access for this IP range.")
    .nullish(),
  "tag": z.string().describe(
    "Defines what this IP filter will be used for. This is to support IP filtering on proxies. Known values: Default, XffProxy, ServiceTag.",
  ).nullish(),
  "priority": z.number().int().describe("Priority of IP restriction rule.")
    .nullish(),
  "name": z.string().describe("IP restriction rule name.").nullish(),
  "description": z.string().describe("IP restriction rule description.")
    .nullish(),
  "headers": z.record(z.string(), z.array(z.string()).nullable()).describe(
    "IP restriction rule headers.\nX-Forwarded-Host (https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/X-Forwarded-Host#Examples).\nThe matching logic is ..\n- If the property is null or empty (default), all hosts(or lack of) are allowed.\n- A value is compared using ordinal-ignore-case (excluding port number).\n- Subdomain wildcards are permitted but don't match the root domain. For example, *.contoso.com matches the subdomain foo.contoso.com\nbut not the root domain contoso.com or multi-level foo.bar.contoso.com\n- Unicode host names are allowed but are converted to Punycode for matching.\n\nX-Forwarded-For (https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/X-Forwarded-For#Examples).\nThe matching logic is ..\n- If the property is null or empty (default), any forwarded-for chains (or lack of) are allowed.\n- If any address (excluding port number) in the chain (comma separated) matches the CIDR defined by the property.\n\nX-Azure-FDID and X-FD-HealthProbe.\nThe matching logic is exact match.",
  ).nullish(),
});

const AzureStorageInfoValueInput = z.object({
  "type": z.enum(["AzureFiles", "AzureBlob"]).describe("Type of storage.")
    .nullish(),
  "accountName": z.string().describe("Name of the storage account.").nullish(),
  "shareName": z.string().describe(
    "Name of the file share (container name, for Blob storage).",
  ).nullish(),
  "accessKey": z.string().meta({ sensitive: true }).describe(
    "Access key for the storage account.",
  ).nullish(),
  "mountPath": z.string().describe(
    "Path to mount the storage within the site's runtime environment.",
  ).nullish(),
  "protocol": z.string().describe(
    "Mounting protocol to use for the storage account. Known values: Smb, Http, Nfs.",
  ).nullish(),
});

const SiteConfigInput = z.object({
  "numberOfWorkers": z.number().int().describe("Number of workers.").nullish(),
  "defaultDocuments": z.array(z.string()).describe("Default documents.")
    .nullish(),
  "netFrameworkVersion": z.string().describe(".NET Framework version.")
    .nullish(),
  "phpVersion": z.string().describe("Version of PHP.").nullish(),
  "pythonVersion": z.string().describe("Version of Python.").nullish(),
  "nodeVersion": z.string().describe("Version of Node.js.").nullish(),
  "powerShellVersion": z.string().describe("Version of PowerShell.").nullish(),
  "linuxFxVersion": z.string().describe("Linux App Framework and version")
    .nullish(),
  "windowsFxVersion": z.string().describe("Xenon App Framework and version")
    .nullish(),
  "requestTracingEnabled": z.boolean().describe(
    "<code>true</code> if request tracing is enabled; otherwise, <code>false</code>.",
  ).nullish(),
  "requestTracingExpirationTime": z.string().describe(
    "Request tracing expiration time.",
  ).nullish(),
  "remoteDebuggingEnabled": z.boolean().describe(
    "<code>true</code> if remote debugging is enabled; otherwise, <code>false</code>.",
  ).nullish(),
  "remoteDebuggingVersion": z.string().describe("Remote debugging version.")
    .nullish(),
  "httpLoggingEnabled": z.boolean().describe(
    "<code>true</code> if HTTP logging is enabled; otherwise, <code>false</code>.",
  ).nullish(),
  "acrUseManagedIdentityCreds": z.boolean().describe(
    "Flag to use Managed Identity Creds for ACR pull",
  ).nullish(),
  "acrUserManagedIdentityID": z.string().describe(
    "If using user managed identity, the user managed identity ClientId",
  ).nullish(),
  "logsDirectorySizeLimit": z.number().int().describe(
    "HTTP logs directory size limit.",
  ).nullish(),
  "detailedErrorLoggingEnabled": z.boolean().describe(
    "<code>true</code> if detailed error logging is enabled; otherwise, <code>false</code>.",
  ).nullish(),
  "publishingUsername": z.string().describe("Publishing user name.").nullish(),
  "appSettings": z.array(NameValuePairInput).describe(
    "Application settings. This property is not returned in response to normal create and read requests since it may contain sensitive information.",
  ).nullish(),
  "metadata": z.array(NameValuePairInput).describe(
    "Application metadata. This property cannot be retrieved, since it may contain secrets.",
  ).nullish(),
  "connectionStrings": z.array(ConnStringInfoInput).describe(
    "Connection strings. This property is not returned in response to normal create and read requests since it may contain sensitive information.",
  ).nullish(),
  "handlerMappings": z.array(HandlerMappingInput).describe("Handler mappings.")
    .nullish(),
  "documentRoot": z.string().describe("Document root.").nullish(),
  "scmType": z.string().describe(
    "SCM type. Known values: None, Dropbox, Tfs, LocalGit, GitHub, CodePlexGit, CodePlexHg, BitbucketGit, BitbucketHg, ExternalGit, ExternalHg, OneDrive, VSO, VSTSRM.",
  ).nullish(),
  "use32BitWorkerProcess": z.boolean().describe(
    "<code>true</code> to use 32-bit worker process; otherwise, <code>false</code>.",
  ).nullish(),
  "webSocketsEnabled": z.boolean().describe(
    "<code>true</code> if WebSocket is enabled; otherwise, <code>false</code>.",
  ).nullish(),
  "alwaysOn": z.boolean().describe(
    "<code>true</code> if Always On is enabled; otherwise, <code>false</code>.",
  ).nullish(),
  "javaVersion": z.string().describe("Java version.").nullish(),
  "javaContainer": z.string().describe("Java container.").nullish(),
  "javaContainerVersion": z.string().describe("Java container version.")
    .nullish(),
  "appCommandLine": z.string().describe("App command line to launch.")
    .nullish(),
  "managedPipelineMode": z.enum(["Integrated", "Classic"]).describe(
    "Managed pipeline mode.",
  ).nullish(),
  "virtualApplications": z.array(VirtualApplicationInput).describe(
    "Virtual applications.",
  ).nullish(),
  "loadBalancing": z.enum([
    "WeightedRoundRobin",
    "LeastRequests",
    "LeastResponseTime",
    "WeightedTotalTraffic",
    "RequestHash",
    "PerSiteRoundRobin",
    "LeastRequestsWithTieBreaker",
  ]).describe("Site load balancing.").nullish(),
  "experiments": ExperimentsInput.describe(
    "This is work around for polymorphic types.",
  ).nullish(),
  "limits": SiteLimitsInput.describe("Site limits.").nullish(),
  "autoHealEnabled": z.boolean().describe(
    "<code>true</code> if Auto Heal is enabled; otherwise, <code>false</code>.",
  ).nullish(),
  "autoHealRules": AutoHealRulesInput.describe("Auto Heal rules.").nullish(),
  "tracingOptions": z.string().describe("Tracing options.").nullish(),
  "vnetName": z.string().describe(
    "Virtual Network name. Set at create; cannot change.",
  ).nullish(),
  "vnetRouteAllEnabled": z.boolean().describe(
    "Virtual Network Route All enabled. This causes all outbound traffic to have Virtual Network Security Groups and User Defined Routes applied.",
  ).nullish(),
  "vnetPrivatePortsCount": z.number().int().describe(
    "The number of private ports assigned to this app. These will be assigned dynamically on runtime.",
  ).nullish(),
  "cors": CorsSettingsInput.describe(
    "Cross-Origin Resource Sharing (CORS) settings.",
  ).nullish(),
  "push": PushSettingsInput.describe("Push endpoint settings.").nullish(),
  "apiDefinition": ApiDefinitionInfoInput.describe(
    "Information about the formal API definition for the app.",
  ).nullish(),
  "apiManagementConfig": ApiManagementConfigInput.describe(
    "Azure API management settings linked to the app.",
  ).nullish(),
  "autoSwapSlotName": z.string().describe("Auto-swap slot name.").nullish(),
  "localMySqlEnabled": z.boolean().describe(
    "<code>true</code> to enable local MySQL; otherwise, <code>false</code>.",
  ).nullish(),
  "managedServiceIdentityId": z.number().int().describe(
    "Managed Service Identity Id",
  ).nullish(),
  "xManagedServiceIdentityId": z.number().int().describe(
    "Explicit Managed Service Identity Id",
  ).nullish(),
  "keyVaultReferenceIdentity": z.string().describe(
    "Identity to use for Key Vault Reference authentication.",
  ).nullish(),
  "ipSecurityRestrictions": z.array(IpSecurityRestrictionInput).describe(
    "IP security restrictions for main.",
  ).nullish(),
  "ipSecurityRestrictionsDefaultAction": z.string().describe(
    "Default action for main access restriction if no rules are matched. Known values: Allow, Deny.",
  ).nullish(),
  "scmIpSecurityRestrictions": z.array(IpSecurityRestrictionInput).describe(
    "IP security restrictions for scm.",
  ).nullish(),
  "scmIpSecurityRestrictionsDefaultAction": z.string().describe(
    "Default action for scm access restriction if no rules are matched. Known values: Allow, Deny.",
  ).nullish(),
  "scmIpSecurityRestrictionsUseMain": z.boolean().describe(
    "IP security restrictions for scm to use main.",
  ).nullish(),
  "http20Enabled": z.boolean().describe(
    "Http20Enabled: configures a web site to allow clients to connect over http2.0",
  ).nullish(),
  "http20ProxyFlag": z.number().int().describe(
    "Http20ProxyFlag: Configures a website to allow http2.0 to pass be proxied all the way to the app. 0 = disabled, 1 = pass through all http2 traffic, 2 = pass through gRPC only.",
  ).nullish(),
  "minTlsVersion": z.string().describe(
    "MinTlsVersion: configures the minimum version of TLS required for SSL requests Known values: 1.0, 1.1, 1.2, 1.3.",
  ).nullish(),
  "minTlsCipherSuite": z.string().describe(
    "The minimum strength TLS cipher suite allowed for an application Known values: TLS_AES_256_GCM_SHA384, TLS_AES_128_GCM_SHA256, TLS_ECDHE_ECDSA_WITH_AES_256_GCM_SHA384, TLS_ECDHE_ECDSA_WITH_AES_128_CBC_SHA256, TLS_ECDHE_ECDSA_WITH_AES_128_GCM_SHA256, TLS_ECDHE_RSA_WITH_AES_256_GCM_SHA384, TLS_ECDHE_RSA_WITH_AES_128_GCM_SHA256, TLS_ECDHE_RSA_WITH_AES_256_CBC_SHA384, TLS_ECDHE_RSA_WITH_AES_128_CBC_SHA256, TLS_ECDHE_RSA_WITH_AES_256_CBC_SHA, TLS_ECDHE_RSA_WITH_AES_128_CBC_SHA, TLS_RSA_WITH_AES_256_GCM_SHA384, TLS_RSA_WITH_AES_128_GCM_SHA256, TLS_RSA_WITH_AES_256_CBC_SHA256, TLS_RSA_WITH_AES_128_CBC_SHA256, TLS_RSA_WITH_AES_256_CBC_SHA, TLS_RSA_WITH_AES_128_CBC_SHA.",
  ).nullish(),
  "scmMinTlsVersion": z.string().describe(
    "ScmMinTlsVersion: configures the minimum version of TLS required for SSL requests for SCM site Known values: 1.0, 1.1, 1.2, 1.3.",
  ).nullish(),
  "ftpsState": z.string().describe(
    "State of FTP / FTPS service Known values: AllAllowed, FtpsOnly, Disabled.",
  ).nullish(),
  "preWarmedInstanceCount": z.number().int().describe(
    "Number of preWarmed instances.\nThis setting only applies to the Consumption and Elastic Plans",
  ).nullish(),
  "functionAppScaleLimit": z.number().int().describe(
    "Maximum number of workers that a site can scale out to.\nThis setting only applies to the Consumption and Elastic Premium Plans",
  ).nullish(),
  "elasticWebAppScaleLimit": z.number().int().describe(
    "Maximum number of workers that a site can scale out to.\nThis setting only applies to apps in plans where ElasticScaleEnabled is <code>true</code>",
  ).nullish(),
  "healthCheckPath": z.string().describe("Health check path").nullish(),
  "functionsRuntimeScaleMonitoringEnabled": z.boolean().describe(
    "Gets or sets a value indicating whether functions runtime scale monitoring is enabled. When enabled,\nthe ScaleController will not monitor event sources directly, but will instead call to the\nruntime to get scale status.",
  ).nullish(),
  "websiteTimeZone": z.string().describe(
    "Sets the time zone a site uses for generating timestamps. Compatible with Linux and Windows App Service. Setting the WEBSITE_TIME_ZONE app setting takes precedence over this config. For Linux, expects tz database values https://www.iana.org/time-zones (for a quick reference see https://en.wikipedia.org/wiki/List_of_tz_database_time_zones). For Windows, expects one of the time zones listed under HKEY_LOCAL_MACHINE\\SOFTWARE\\Microsoft\\Windows NT\\CurrentVersion\\Time Zones",
  ).nullish(),
  "minimumElasticInstanceCount": z.number().int().describe(
    "Number of minimum instance count for a site\nThis setting only applies to the Elastic Plans",
  ).nullish(),
  "azureStorageAccounts": z.record(
    z.string(),
    AzureStorageInfoValueInput.nullable(),
  ).describe("List of Azure Storage Accounts.").nullish(),
  "publicNetworkAccess": z.string().describe(
    "Property to allow or block all public traffic.",
  ).nullish(),
});

const NameValuePairCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "value": z.string().nullish(),
});

const ConnStringInfoCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "connectionString": z.string().nullish(),
  "type": z.string().nullish(),
});

const HandlerMappingCreate: z.ZodType = z.object({
  "extension": z.string().nullish(),
  "scriptProcessor": z.string().nullish(),
  "arguments": z.string().nullish(),
});

const VirtualDirectoryCreate: z.ZodType = z.object({
  "virtualPath": z.string().nullish(),
  "physicalPath": z.string().nullish(),
});

const VirtualApplicationCreate: z.ZodType = z.object({
  "virtualPath": z.string().nullish(),
  "physicalPath": z.string().nullish(),
  "preloadEnabled": z.boolean().nullish(),
  "virtualDirectories": z.array(VirtualDirectoryCreate).nullish(),
});

const RampUpRuleCreate: z.ZodType = z.object({
  "actionHostName": z.string().nullish(),
  "reroutePercentage": z.number().nullish(),
  "changeStep": z.number().nullish(),
  "changeIntervalInMinutes": z.number().int().nullish(),
  "minReroutePercentage": z.number().nullish(),
  "maxReroutePercentage": z.number().nullish(),
  "changeDecisionCallbackUrl": z.string().nullish(),
  "name": z.string().nullish(),
});

const ExperimentsCreate: z.ZodType = z.object({
  "rampUpRules": z.array(RampUpRuleCreate).nullish(),
});

const SiteLimitsCreate: z.ZodType = z.object({
  "maxPercentageCpu": z.number().nullish(),
  "maxMemoryInMb": z.number().int().nullish(),
  "maxDiskSizeInMb": z.number().int().nullish(),
});

const RequestsBasedTriggerCreate: z.ZodType = z.object({
  "count": z.number().int().nullish(),
  "timeInterval": z.string().nullish(),
});

const StatusCodesBasedTriggerCreate: z.ZodType = z.object({
  "status": z.number().int().nullish(),
  "subStatus": z.number().int().nullish(),
  "win32Status": z.number().int().nullish(),
  "count": z.number().int().nullish(),
  "timeInterval": z.string().nullish(),
  "path": z.string().nullish(),
});

const SlowRequestsBasedTriggerCreate: z.ZodType = z.object({
  "timeTaken": z.string().nullish(),
  "path": z.string().nullish(),
  "count": z.number().int().nullish(),
  "timeInterval": z.string().nullish(),
});

const StatusCodesRangeBasedTriggerCreate: z.ZodType = z.object({
  "statusCodes": z.string().nullish(),
  "path": z.string().nullish(),
  "count": z.number().int().nullish(),
  "timeInterval": z.string().nullish(),
});

const AutoHealTriggersCreate: z.ZodType = z.object({
  "requests": RequestsBasedTriggerCreate.nullish(),
  "privateBytesInKB": z.number().int().nullish(),
  "statusCodes": z.array(StatusCodesBasedTriggerCreate).nullish(),
  "slowRequests": SlowRequestsBasedTriggerCreate.nullish(),
  "slowRequestsWithPath": z.array(SlowRequestsBasedTriggerCreate).nullish(),
  "statusCodesRange": z.array(StatusCodesRangeBasedTriggerCreate).nullish(),
});

const AutoHealCustomActionCreate: z.ZodType = z.object({
  "exe": z.string().nullish(),
  "parameters": z.string().nullish(),
});

const AutoHealActionsCreate: z.ZodType = z.object({
  "actionType": z.string().nullish(),
  "customAction": AutoHealCustomActionCreate.nullish(),
  "minProcessExecutionTime": z.string().nullish(),
});

const AutoHealRulesCreate: z.ZodType = z.object({
  "triggers": AutoHealTriggersCreate.nullish(),
  "actions": AutoHealActionsCreate.nullish(),
});

const CorsSettingsCreate: z.ZodType = z.object({
  "allowedOrigins": z.array(z.string()).nullish(),
  "supportCredentials": z.boolean().nullish(),
});

const PushSettingsPropertiesCreate: z.ZodType = z.object({
  "isPushEnabled": z.boolean().nullish(),
  "tagWhitelistJson": z.string().nullish(),
  "tagsRequiringAuth": z.string().nullish(),
  "dynamicTagsJson": z.string().nullish(),
});

const PushSettingsCreate: z.ZodType = z.object({
  "kind": z.string().nullish(),
  "properties": PushSettingsPropertiesCreate.nullish(),
});

const ApiDefinitionInfoCreate: z.ZodType = z.object({
  "url": z.string().nullish(),
});

const ApiManagementConfigCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const IpSecurityRestrictionCreate: z.ZodType = z.object({
  "ipAddress": z.string().nullish(),
  "subnetMask": z.string().nullish(),
  "vnetSubnetResourceId": z.string().nullish(),
  "vnetTrafficTag": z.number().int().nullish(),
  "subnetTrafficTag": z.number().int().nullish(),
  "action": z.string().nullish(),
  "tag": z.string().nullish(),
  "priority": z.number().int().nullish(),
  "name": z.string().nullish(),
  "description": z.string().nullish(),
  "headers": z.record(z.string(), z.array(z.string()).nullable()).nullish(),
});

const AzureStorageInfoValueCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "accountName": z.string().nullish(),
  "shareName": z.string().nullish(),
  "accessKey": z.string().nullish(),
  "mountPath": z.string().nullish(),
  "protocol": z.string().nullish(),
});

const SiteConfigCreate: z.ZodType = z.object({
  "numberOfWorkers": z.number().int().nullish(),
  "defaultDocuments": z.array(z.string()).nullish(),
  "netFrameworkVersion": z.string().nullish(),
  "phpVersion": z.string().nullish(),
  "pythonVersion": z.string().nullish(),
  "nodeVersion": z.string().nullish(),
  "powerShellVersion": z.string().nullish(),
  "linuxFxVersion": z.string().nullish(),
  "windowsFxVersion": z.string().nullish(),
  "requestTracingEnabled": z.boolean().nullish(),
  "requestTracingExpirationTime": z.string().nullish(),
  "remoteDebuggingEnabled": z.boolean().nullish(),
  "remoteDebuggingVersion": z.string().nullish(),
  "httpLoggingEnabled": z.boolean().nullish(),
  "acrUseManagedIdentityCreds": z.boolean().nullish(),
  "acrUserManagedIdentityID": z.string().nullish(),
  "logsDirectorySizeLimit": z.number().int().nullish(),
  "detailedErrorLoggingEnabled": z.boolean().nullish(),
  "publishingUsername": z.string().nullish(),
  "appSettings": z.array(NameValuePairCreate).nullish(),
  "metadata": z.array(NameValuePairCreate).nullish(),
  "connectionStrings": z.array(ConnStringInfoCreate).nullish(),
  "handlerMappings": z.array(HandlerMappingCreate).nullish(),
  "documentRoot": z.string().nullish(),
  "scmType": z.string().nullish(),
  "use32BitWorkerProcess": z.boolean().nullish(),
  "webSocketsEnabled": z.boolean().nullish(),
  "alwaysOn": z.boolean().nullish(),
  "javaVersion": z.string().nullish(),
  "javaContainer": z.string().nullish(),
  "javaContainerVersion": z.string().nullish(),
  "appCommandLine": z.string().nullish(),
  "managedPipelineMode": z.string().nullish(),
  "virtualApplications": z.array(VirtualApplicationCreate).nullish(),
  "loadBalancing": z.string().nullish(),
  "experiments": ExperimentsCreate.nullish(),
  "limits": SiteLimitsCreate.nullish(),
  "autoHealEnabled": z.boolean().nullish(),
  "autoHealRules": AutoHealRulesCreate.nullish(),
  "tracingOptions": z.string().nullish(),
  "vnetName": z.string().nullish(),
  "vnetRouteAllEnabled": z.boolean().nullish(),
  "vnetPrivatePortsCount": z.number().int().nullish(),
  "cors": CorsSettingsCreate.nullish(),
  "push": PushSettingsCreate.nullish(),
  "apiDefinition": ApiDefinitionInfoCreate.nullish(),
  "apiManagementConfig": ApiManagementConfigCreate.nullish(),
  "autoSwapSlotName": z.string().nullish(),
  "localMySqlEnabled": z.boolean().nullish(),
  "managedServiceIdentityId": z.number().int().nullish(),
  "xManagedServiceIdentityId": z.number().int().nullish(),
  "keyVaultReferenceIdentity": z.string().nullish(),
  "ipSecurityRestrictions": z.array(IpSecurityRestrictionCreate).nullish(),
  "ipSecurityRestrictionsDefaultAction": z.string().nullish(),
  "scmIpSecurityRestrictions": z.array(IpSecurityRestrictionCreate).nullish(),
  "scmIpSecurityRestrictionsDefaultAction": z.string().nullish(),
  "scmIpSecurityRestrictionsUseMain": z.boolean().nullish(),
  "http20Enabled": z.boolean().nullish(),
  "http20ProxyFlag": z.number().int().nullish(),
  "minTlsVersion": z.string().nullish(),
  "minTlsCipherSuite": z.string().nullish(),
  "scmMinTlsVersion": z.string().nullish(),
  "ftpsState": z.string().nullish(),
  "preWarmedInstanceCount": z.number().int().nullish(),
  "functionAppScaleLimit": z.number().int().nullish(),
  "elasticWebAppScaleLimit": z.number().int().nullish(),
  "healthCheckPath": z.string().nullish(),
  "functionsRuntimeScaleMonitoringEnabled": z.boolean().nullish(),
  "websiteTimeZone": z.string().nullish(),
  "minimumElasticInstanceCount": z.number().int().nullish(),
  "azureStorageAccounts": z.record(
    z.string(),
    AzureStorageInfoValueCreate.nullable(),
  ).nullish(),
  "publicNetworkAccess": z.string().nullish(),
});

const NameValuePairUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "value": z.string().nullish(),
});

const ConnStringInfoUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "connectionString": z.string().nullish(),
  "type": z.string().nullish(),
});

const HandlerMappingUpdate: z.ZodType = z.object({
  "extension": z.string().nullish(),
  "scriptProcessor": z.string().nullish(),
  "arguments": z.string().nullish(),
});

const VirtualDirectoryUpdate: z.ZodType = z.object({
  "virtualPath": z.string().nullish(),
  "physicalPath": z.string().nullish(),
});

const VirtualApplicationUpdate: z.ZodType = z.object({
  "virtualPath": z.string().nullish(),
  "physicalPath": z.string().nullish(),
  "preloadEnabled": z.boolean().nullish(),
  "virtualDirectories": z.array(VirtualDirectoryUpdate).nullish(),
});

const RampUpRuleUpdate: z.ZodType = z.object({
  "actionHostName": z.string().nullish(),
  "reroutePercentage": z.number().nullish(),
  "changeStep": z.number().nullish(),
  "changeIntervalInMinutes": z.number().int().nullish(),
  "minReroutePercentage": z.number().nullish(),
  "maxReroutePercentage": z.number().nullish(),
  "changeDecisionCallbackUrl": z.string().nullish(),
  "name": z.string().nullish(),
});

const ExperimentsUpdate: z.ZodType = z.object({
  "rampUpRules": z.array(RampUpRuleUpdate).nullish(),
});

const SiteLimitsUpdate: z.ZodType = z.object({
  "maxPercentageCpu": z.number().nullish(),
  "maxMemoryInMb": z.number().int().nullish(),
  "maxDiskSizeInMb": z.number().int().nullish(),
});

const RequestsBasedTriggerUpdate: z.ZodType = z.object({
  "count": z.number().int().nullish(),
  "timeInterval": z.string().nullish(),
});

const StatusCodesBasedTriggerUpdate: z.ZodType = z.object({
  "status": z.number().int().nullish(),
  "subStatus": z.number().int().nullish(),
  "win32Status": z.number().int().nullish(),
  "count": z.number().int().nullish(),
  "timeInterval": z.string().nullish(),
  "path": z.string().nullish(),
});

const SlowRequestsBasedTriggerUpdate: z.ZodType = z.object({
  "timeTaken": z.string().nullish(),
  "path": z.string().nullish(),
  "count": z.number().int().nullish(),
  "timeInterval": z.string().nullish(),
});

const StatusCodesRangeBasedTriggerUpdate: z.ZodType = z.object({
  "statusCodes": z.string().nullish(),
  "path": z.string().nullish(),
  "count": z.number().int().nullish(),
  "timeInterval": z.string().nullish(),
});

const AutoHealTriggersUpdate: z.ZodType = z.object({
  "requests": RequestsBasedTriggerUpdate.nullish(),
  "privateBytesInKB": z.number().int().nullish(),
  "statusCodes": z.array(StatusCodesBasedTriggerUpdate).nullish(),
  "slowRequests": SlowRequestsBasedTriggerUpdate.nullish(),
  "slowRequestsWithPath": z.array(SlowRequestsBasedTriggerUpdate).nullish(),
  "statusCodesRange": z.array(StatusCodesRangeBasedTriggerUpdate).nullish(),
});

const AutoHealCustomActionUpdate: z.ZodType = z.object({
  "exe": z.string().nullish(),
  "parameters": z.string().nullish(),
});

const AutoHealActionsUpdate: z.ZodType = z.object({
  "actionType": z.string().nullish(),
  "customAction": AutoHealCustomActionUpdate.nullish(),
  "minProcessExecutionTime": z.string().nullish(),
});

const AutoHealRulesUpdate: z.ZodType = z.object({
  "triggers": AutoHealTriggersUpdate.nullish(),
  "actions": AutoHealActionsUpdate.nullish(),
});

const CorsSettingsUpdate: z.ZodType = z.object({
  "allowedOrigins": z.array(z.string()).nullish(),
  "supportCredentials": z.boolean().nullish(),
});

const PushSettingsPropertiesUpdate: z.ZodType = z.object({
  "isPushEnabled": z.boolean().nullish(),
  "tagWhitelistJson": z.string().nullish(),
  "tagsRequiringAuth": z.string().nullish(),
  "dynamicTagsJson": z.string().nullish(),
});

const PushSettingsUpdate: z.ZodType = z.object({
  "kind": z.string().nullish(),
  "properties": PushSettingsPropertiesUpdate.nullish(),
});

const ApiDefinitionInfoUpdate: z.ZodType = z.object({
  "url": z.string().nullish(),
});

const ApiManagementConfigUpdate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const IpSecurityRestrictionUpdate: z.ZodType = z.object({
  "ipAddress": z.string().nullish(),
  "subnetMask": z.string().nullish(),
  "vnetSubnetResourceId": z.string().nullish(),
  "vnetTrafficTag": z.number().int().nullish(),
  "subnetTrafficTag": z.number().int().nullish(),
  "action": z.string().nullish(),
  "tag": z.string().nullish(),
  "priority": z.number().int().nullish(),
  "name": z.string().nullish(),
  "description": z.string().nullish(),
  "headers": z.record(z.string(), z.array(z.string()).nullable()).nullish(),
});

const AzureStorageInfoValueUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "accountName": z.string().nullish(),
  "shareName": z.string().nullish(),
  "accessKey": z.string().nullish(),
  "mountPath": z.string().nullish(),
  "protocol": z.string().nullish(),
});

const SiteConfigUpdate: z.ZodType = z.object({
  "numberOfWorkers": z.number().int().nullish(),
  "defaultDocuments": z.array(z.string()).nullish(),
  "netFrameworkVersion": z.string().nullish(),
  "phpVersion": z.string().nullish(),
  "pythonVersion": z.string().nullish(),
  "nodeVersion": z.string().nullish(),
  "powerShellVersion": z.string().nullish(),
  "linuxFxVersion": z.string().nullish(),
  "windowsFxVersion": z.string().nullish(),
  "requestTracingEnabled": z.boolean().nullish(),
  "requestTracingExpirationTime": z.string().nullish(),
  "remoteDebuggingEnabled": z.boolean().nullish(),
  "remoteDebuggingVersion": z.string().nullish(),
  "httpLoggingEnabled": z.boolean().nullish(),
  "acrUseManagedIdentityCreds": z.boolean().nullish(),
  "acrUserManagedIdentityID": z.string().nullish(),
  "logsDirectorySizeLimit": z.number().int().nullish(),
  "detailedErrorLoggingEnabled": z.boolean().nullish(),
  "publishingUsername": z.string().nullish(),
  "appSettings": z.array(NameValuePairUpdate).nullish(),
  "metadata": z.array(NameValuePairUpdate).nullish(),
  "connectionStrings": z.array(ConnStringInfoUpdate).nullish(),
  "handlerMappings": z.array(HandlerMappingUpdate).nullish(),
  "documentRoot": z.string().nullish(),
  "scmType": z.string().nullish(),
  "use32BitWorkerProcess": z.boolean().nullish(),
  "webSocketsEnabled": z.boolean().nullish(),
  "alwaysOn": z.boolean().nullish(),
  "javaVersion": z.string().nullish(),
  "javaContainer": z.string().nullish(),
  "javaContainerVersion": z.string().nullish(),
  "appCommandLine": z.string().nullish(),
  "managedPipelineMode": z.string().nullish(),
  "virtualApplications": z.array(VirtualApplicationUpdate).nullish(),
  "loadBalancing": z.string().nullish(),
  "experiments": ExperimentsUpdate.nullish(),
  "limits": SiteLimitsUpdate.nullish(),
  "autoHealEnabled": z.boolean().nullish(),
  "autoHealRules": AutoHealRulesUpdate.nullish(),
  "tracingOptions": z.string().nullish(),
  "vnetRouteAllEnabled": z.boolean().nullish(),
  "vnetPrivatePortsCount": z.number().int().nullish(),
  "cors": CorsSettingsUpdate.nullish(),
  "push": PushSettingsUpdate.nullish(),
  "apiDefinition": ApiDefinitionInfoUpdate.nullish(),
  "apiManagementConfig": ApiManagementConfigUpdate.nullish(),
  "autoSwapSlotName": z.string().nullish(),
  "localMySqlEnabled": z.boolean().nullish(),
  "managedServiceIdentityId": z.number().int().nullish(),
  "xManagedServiceIdentityId": z.number().int().nullish(),
  "keyVaultReferenceIdentity": z.string().nullish(),
  "ipSecurityRestrictions": z.array(IpSecurityRestrictionUpdate).nullish(),
  "ipSecurityRestrictionsDefaultAction": z.string().nullish(),
  "scmIpSecurityRestrictions": z.array(IpSecurityRestrictionUpdate).nullish(),
  "scmIpSecurityRestrictionsDefaultAction": z.string().nullish(),
  "scmIpSecurityRestrictionsUseMain": z.boolean().nullish(),
  "http20Enabled": z.boolean().nullish(),
  "http20ProxyFlag": z.number().int().nullish(),
  "minTlsVersion": z.string().nullish(),
  "minTlsCipherSuite": z.string().nullish(),
  "scmMinTlsVersion": z.string().nullish(),
  "ftpsState": z.string().nullish(),
  "preWarmedInstanceCount": z.number().int().nullish(),
  "functionAppScaleLimit": z.number().int().nullish(),
  "elasticWebAppScaleLimit": z.number().int().nullish(),
  "healthCheckPath": z.string().nullish(),
  "functionsRuntimeScaleMonitoringEnabled": z.boolean().nullish(),
  "websiteTimeZone": z.string().nullish(),
  "minimumElasticInstanceCount": z.number().int().nullish(),
  "azureStorageAccounts": z.record(
    z.string(),
    AzureStorageInfoValueUpdate.nullable(),
  ).nullish(),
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

const NameValuePair = z.looseObject({
  "name": z.string().describe("Pair name.").nullish(),
  "value": z.string().describe("Pair value.").nullish(),
});

const ConnStringInfo = z.looseObject({
  "name": z.string().describe("Name of connection string.").nullish(),
  "connectionString": z.string().meta({ sensitive: true }).describe(
    "Connection string value.",
  ).nullish(),
  "type": z.string().describe("Type of database.").nullish(),
});

const SiteMachineKey = z.looseObject({
  "validation": z.string().describe("MachineKey validation.").nullish(),
  "validationKey": z.string().describe("Validation key.").nullish(),
  "decryption": z.string().describe("Algorithm used for decryption.").nullish(),
  "decryptionKey": z.string().describe("Decryption key.").nullish(),
});

const HandlerMapping = z.looseObject({
  "extension": z.string().describe(
    "Requests with this extension will be handled using the specified FastCGI application.",
  ).nullish(),
  "scriptProcessor": z.string().describe(
    "The absolute path to the FastCGI application.",
  ).nullish(),
  "arguments": z.string().describe(
    "Command-line arguments to be passed to the script processor.",
  ).nullish(),
});

const VirtualDirectory = z.looseObject({
  "virtualPath": z.string().describe("Path to virtual application.").nullish(),
  "physicalPath": z.string().describe("Physical path.").nullish(),
});

const VirtualApplication = z.looseObject({
  "virtualPath": z.string().describe("Virtual path.").nullish(),
  "physicalPath": z.string().describe("Physical path.").nullish(),
  "preloadEnabled": z.boolean().describe(
    "<code>true</code> if preloading is enabled; otherwise, <code>false</code>.",
  ).nullish(),
  "virtualDirectories": z.array(VirtualDirectory).describe(
    "Virtual directories for virtual application.",
  ).nullish(),
});

const RampUpRule = z.looseObject({
  "actionHostName": z.string().describe(
    "Hostname of a slot to which the traffic will be redirected if decided to. E.g. myapp-stage.azurewebsites.net.",
  ).nullish(),
  "reroutePercentage": z.number().describe(
    "Percentage of the traffic which will be redirected to <code>ActionHostName</code>.",
  ).nullish(),
  "changeStep": z.number().describe(
    "In auto ramp up scenario this is the step to add/remove from <code>ReroutePercentage</code> until it reaches \\n<code>MinReroutePercentage</code> or\n<code>MaxReroutePercentage</code>. Site metrics are checked every N minutes specified in <code>ChangeIntervalInMinutes</code>.\\nCustom decision algorithm\ncan be provided in TiPCallback site extension which URL can be specified in <code>ChangeDecisionCallbackUrl</code>.",
  ).nullish(),
  "changeIntervalInMinutes": z.number().int().describe(
    "Specifies interval in minutes to reevaluate ReroutePercentage.",
  ).nullish(),
  "minReroutePercentage": z.number().describe(
    "Specifies lower boundary above which ReroutePercentage will stay.",
  ).nullish(),
  "maxReroutePercentage": z.number().describe(
    "Specifies upper boundary below which ReroutePercentage will stay.",
  ).nullish(),
  "changeDecisionCallbackUrl": z.string().describe(
    "Custom decision algorithm can be provided in TiPCallback site extension which URL can be specified.",
  ).nullish(),
  "name": z.string().describe(
    "Name of the routing rule. The recommended name would be to point to the slot which will receive the traffic in the experiment.",
  ).nullish(),
});

const Experiments = z.looseObject({
  "rampUpRules": z.array(RampUpRule).describe("List of ramp-up rules.")
    .nullish(),
});

const SiteLimits = z.looseObject({
  "maxPercentageCpu": z.number().describe(
    "Maximum allowed CPU usage percentage.",
  ).nullish(),
  "maxMemoryInMb": z.number().int().describe(
    "Maximum allowed memory usage in MB.",
  ).nullish(),
  "maxDiskSizeInMb": z.number().int().describe(
    "Maximum allowed disk size usage in MB.",
  ).nullish(),
});

const RequestsBasedTrigger = z.looseObject({
  "count": z.number().int().describe("Request Count.").nullish(),
  "timeInterval": z.string().describe("Time interval.").nullish(),
});

const StatusCodesBasedTrigger = z.looseObject({
  "status": z.number().int().describe("HTTP status code.").nullish(),
  "subStatus": z.number().int().describe("Request Sub Status.").nullish(),
  "win32Status": z.number().int().describe("Win32 error code.").nullish(),
  "count": z.number().int().describe("Request Count.").nullish(),
  "timeInterval": z.string().describe("Time interval.").nullish(),
  "path": z.string().describe("Request Path").nullish(),
});

const SlowRequestsBasedTrigger = z.looseObject({
  "timeTaken": z.string().describe("Time taken.").nullish(),
  "path": z.string().describe("Request Path.").nullish(),
  "count": z.number().int().describe("Request Count.").nullish(),
  "timeInterval": z.string().describe("Time interval.").nullish(),
});

const StatusCodesRangeBasedTrigger = z.looseObject({
  "statusCodes": z.string().describe("HTTP status code.").nullish(),
  "path": z.string().nullish(),
  "count": z.number().int().describe("Request Count.").nullish(),
  "timeInterval": z.string().describe("Time interval.").nullish(),
});

const AutoHealTriggers = z.looseObject({
  "requests": RequestsBasedTrigger.describe("A rule based on total requests.")
    .nullish(),
  "privateBytesInKB": z.number().int().describe(
    "A rule based on private bytes.",
  ).nullish(),
  "statusCodes": z.array(StatusCodesBasedTrigger).describe(
    "A rule based on status codes.",
  ).nullish(),
  "slowRequests": SlowRequestsBasedTrigger.describe(
    "A rule based on request execution time.",
  ).nullish(),
  "slowRequestsWithPath": z.array(SlowRequestsBasedTrigger).describe(
    "A rule based on multiple Slow Requests Rule with path",
  ).nullish(),
  "statusCodesRange": z.array(StatusCodesRangeBasedTrigger).describe(
    "A rule based on status codes ranges.",
  ).nullish(),
});

const AutoHealCustomAction = z.looseObject({
  "exe": z.string().describe("Executable to be run.").nullish(),
  "parameters": z.string().describe("Parameters for the executable.").nullish(),
});

const AutoHealActions = z.looseObject({
  "actionType": z.string().describe("Predefined action to be taken.").nullish(),
  "customAction": AutoHealCustomAction.describe("Custom action to be taken.")
    .nullish(),
  "minProcessExecutionTime": z.string().describe(
    "Minimum time the process must execute\nbefore taking the action",
  ).nullish(),
});

const AutoHealRules = z.looseObject({
  "triggers": AutoHealTriggers.describe(
    "Conditions that describe when to execute the auto-heal actions.",
  ).nullish(),
  "actions": AutoHealActions.describe(
    "Actions to be executed when a rule is triggered.",
  ).nullish(),
});

const CorsSettings = z.looseObject({
  "allowedOrigins": z.array(z.string()).describe(
    'Gets or sets the list of origins that should be allowed to make cross-origin\ncalls (for example: http://example.com:12345). Use "*" to allow all.',
  ).nullish(),
  "supportCredentials": z.boolean().describe(
    "Gets or sets whether CORS requests with credentials are allowed. See\nhttps://developer.mozilla.org/en-US/docs/Web/HTTP/CORS#Requests_with_credentials\nfor more details.",
  ).nullish(),
});

const PushSettingsProperties = z.looseObject({
  "isPushEnabled": z.boolean().describe(
    "Gets or sets a flag indicating whether the Push endpoint is enabled.",
  ).nullish(),
  "tagWhitelistJson": z.string().describe(
    "Gets or sets a JSON string containing a list of tags that are whitelisted for use by the push registration endpoint.",
  ).nullish(),
  "tagsRequiringAuth": z.string().describe(
    "Gets or sets a JSON string containing a list of tags that require user authentication to be used in the push registration endpoint.\nTags can consist of alphanumeric characters and the following:\n'_', '@', '#', '.', ':', '-'. \nValidation should be performed at the PushRequestHandler.",
  ).nullish(),
  "dynamicTagsJson": z.string().describe(
    "Gets or sets a JSON string containing a list of dynamic tags that will be evaluated from user claims in the push registration endpoint.",
  ).nullish(),
});

const PushSettings = z.looseObject({
  "id": z.string().describe("Resource Id.").nullish(),
  "name": z.string().describe("Resource Name.").nullish(),
  "kind": z.string().describe("Kind of resource.").nullish(),
  "type": z.string().describe("Resource type.").nullish(),
  "properties": PushSettingsProperties.describe(
    "PushSettings resource specific properties",
  ).nullish(),
});

const ApiDefinitionInfo = z.looseObject({
  "url": z.string().describe("The URL of the API definition.").nullish(),
});

const ApiManagementConfig = z.looseObject({
  "id": z.string().describe("APIM-Api Identifier.").nullish(),
});

const IpSecurityRestriction = z.looseObject({
  "ipAddress": z.string().describe(
    "IP address the security restriction is valid for.\nIt can be in form of pure ipv4 address (required SubnetMask property) or\nCIDR notation such as ipv4/mask (leading bit match). For CIDR,\nSubnetMask property must not be specified.",
  ).nullish(),
  "subnetMask": z.string().describe(
    "Subnet mask for the range of IP addresses the restriction is valid for.",
  ).nullish(),
  "vnetSubnetResourceId": z.string().describe("Virtual network resource id")
    .nullish(),
  "vnetTrafficTag": z.number().int().describe("(internal) Vnet traffic tag")
    .nullish(),
  "subnetTrafficTag": z.number().int().describe("(internal) Subnet traffic tag")
    .nullish(),
  "action": z.string().describe("Allow or Deny access for this IP range.")
    .nullish(),
  "tag": z.string().describe(
    "Defines what this IP filter will be used for. This is to support IP filtering on proxies.",
  ).nullish(),
  "priority": z.number().int().describe("Priority of IP restriction rule.")
    .nullish(),
  "name": z.string().describe("IP restriction rule name.").nullish(),
  "description": z.string().describe("IP restriction rule description.")
    .nullish(),
  "headers": z.record(z.string(), z.array(z.string()).nullable()).describe(
    "IP restriction rule headers.\nX-Forwarded-Host (https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/X-Forwarded-Host#Examples).\nThe matching logic is ..\n- If the property is null or empty (default), all hosts(or lack of) are allowed.\n- A value is compared using ordinal-ignore-case (excluding port number).\n- Subdomain wildcards are permitted but don't match the root domain. For example, *.contoso.com matches the subdomain foo.contoso.com\nbut not the root domain contoso.com or multi-level foo.bar.contoso.com\n- Unicode host names are allowed but are converted to Punycode for matching.\n\nX-Forwarded-For (https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/X-Forwarded-For#Examples).\nThe matching logic is ..\n- If the property is null or empty (default), any forwarded-for chains (or lack of) are allowed.\n- If any address (excluding port number) in the chain (comma separated) matches the CIDR defined by the property.\n\nX-Azure-FDID and X-FD-HealthProbe.\nThe matching logic is exact match.",
  ).nullish(),
});

const AzureStorageInfoValue = z.looseObject({
  "type": z.string().describe("Type of storage.").nullish(),
  "accountName": z.string().describe("Name of the storage account.").nullish(),
  "shareName": z.string().describe(
    "Name of the file share (container name, for Blob storage).",
  ).nullish(),
  "accessKey": z.string().meta({ sensitive: true }).describe(
    "Access key for the storage account.",
  ).nullish(),
  "mountPath": z.string().describe(
    "Path to mount the storage within the site's runtime environment.",
  ).nullish(),
  "state": z.string().describe("State of the storage account.").nullish(),
  "protocol": z.string().describe(
    "Mounting protocol to use for the storage account.",
  ).nullish(),
});

const SiteConfig = z.looseObject({
  "numberOfWorkers": z.number().int().describe("Number of workers.").nullish(),
  "defaultDocuments": z.array(z.string()).describe("Default documents.")
    .nullish(),
  "netFrameworkVersion": z.string().describe(".NET Framework version.")
    .nullish(),
  "phpVersion": z.string().describe("Version of PHP.").nullish(),
  "pythonVersion": z.string().describe("Version of Python.").nullish(),
  "nodeVersion": z.string().describe("Version of Node.js.").nullish(),
  "powerShellVersion": z.string().describe("Version of PowerShell.").nullish(),
  "linuxFxVersion": z.string().describe("Linux App Framework and version")
    .nullish(),
  "windowsFxVersion": z.string().describe("Xenon App Framework and version")
    .nullish(),
  "requestTracingEnabled": z.boolean().describe(
    "<code>true</code> if request tracing is enabled; otherwise, <code>false</code>.",
  ).nullish(),
  "requestTracingExpirationTime": z.string().describe(
    "Request tracing expiration time.",
  ).nullish(),
  "remoteDebuggingEnabled": z.boolean().describe(
    "<code>true</code> if remote debugging is enabled; otherwise, <code>false</code>.",
  ).nullish(),
  "remoteDebuggingVersion": z.string().describe("Remote debugging version.")
    .nullish(),
  "httpLoggingEnabled": z.boolean().describe(
    "<code>true</code> if HTTP logging is enabled; otherwise, <code>false</code>.",
  ).nullish(),
  "acrUseManagedIdentityCreds": z.boolean().describe(
    "Flag to use Managed Identity Creds for ACR pull",
  ).nullish(),
  "acrUserManagedIdentityID": z.string().describe(
    "If using user managed identity, the user managed identity ClientId",
  ).nullish(),
  "logsDirectorySizeLimit": z.number().int().describe(
    "HTTP logs directory size limit.",
  ).nullish(),
  "detailedErrorLoggingEnabled": z.boolean().describe(
    "<code>true</code> if detailed error logging is enabled; otherwise, <code>false</code>.",
  ).nullish(),
  "publishingUsername": z.string().describe("Publishing user name.").nullish(),
  "appSettings": z.array(NameValuePair).describe(
    "Application settings. This property is not returned in response to normal create and read requests since it may contain sensitive information.",
  ).nullish(),
  "metadata": z.array(NameValuePair).describe(
    "Application metadata. This property cannot be retrieved, since it may contain secrets.",
  ).nullish(),
  "connectionStrings": z.array(ConnStringInfo).describe(
    "Connection strings. This property is not returned in response to normal create and read requests since it may contain sensitive information.",
  ).nullish(),
  "machineKey": SiteMachineKey.describe("Site MachineKey.").nullish(),
  "handlerMappings": z.array(HandlerMapping).describe("Handler mappings.")
    .nullish(),
  "documentRoot": z.string().describe("Document root.").nullish(),
  "scmType": z.string().describe("SCM type.").nullish(),
  "use32BitWorkerProcess": z.boolean().describe(
    "<code>true</code> to use 32-bit worker process; otherwise, <code>false</code>.",
  ).nullish(),
  "webSocketsEnabled": z.boolean().describe(
    "<code>true</code> if WebSocket is enabled; otherwise, <code>false</code>.",
  ).nullish(),
  "alwaysOn": z.boolean().describe(
    "<code>true</code> if Always On is enabled; otherwise, <code>false</code>.",
  ).nullish(),
  "javaVersion": z.string().describe("Java version.").nullish(),
  "javaContainer": z.string().describe("Java container.").nullish(),
  "javaContainerVersion": z.string().describe("Java container version.")
    .nullish(),
  "appCommandLine": z.string().describe("App command line to launch.")
    .nullish(),
  "managedPipelineMode": z.string().describe("Managed pipeline mode.")
    .nullish(),
  "virtualApplications": z.array(VirtualApplication).describe(
    "Virtual applications.",
  ).nullish(),
  "loadBalancing": z.string().describe("Site load balancing.").nullish(),
  "experiments": Experiments.describe(
    "This is work around for polymorphic types.",
  ).nullish(),
  "limits": SiteLimits.describe("Site limits.").nullish(),
  "autoHealEnabled": z.boolean().describe(
    "<code>true</code> if Auto Heal is enabled; otherwise, <code>false</code>.",
  ).nullish(),
  "autoHealRules": AutoHealRules.describe("Auto Heal rules.").nullish(),
  "tracingOptions": z.string().describe("Tracing options.").nullish(),
  "vnetName": z.string().describe("Virtual Network name.").nullish(),
  "vnetRouteAllEnabled": z.boolean().describe(
    "Virtual Network Route All enabled. This causes all outbound traffic to have Virtual Network Security Groups and User Defined Routes applied.",
  ).nullish(),
  "vnetPrivatePortsCount": z.number().int().describe(
    "The number of private ports assigned to this app. These will be assigned dynamically on runtime.",
  ).nullish(),
  "cors": CorsSettings.describe(
    "Cross-Origin Resource Sharing (CORS) settings.",
  ).nullish(),
  "push": PushSettings.describe("Push endpoint settings.").nullish(),
  "apiDefinition": ApiDefinitionInfo.describe(
    "Information about the formal API definition for the app.",
  ).nullish(),
  "apiManagementConfig": ApiManagementConfig.describe(
    "Azure API management settings linked to the app.",
  ).nullish(),
  "autoSwapSlotName": z.string().describe("Auto-swap slot name.").nullish(),
  "localMySqlEnabled": z.boolean().describe(
    "<code>true</code> to enable local MySQL; otherwise, <code>false</code>.",
  ).nullish(),
  "managedServiceIdentityId": z.number().int().describe(
    "Managed Service Identity Id",
  ).nullish(),
  "xManagedServiceIdentityId": z.number().int().describe(
    "Explicit Managed Service Identity Id",
  ).nullish(),
  "keyVaultReferenceIdentity": z.string().describe(
    "Identity to use for Key Vault Reference authentication.",
  ).nullish(),
  "ipSecurityRestrictions": z.array(IpSecurityRestriction).describe(
    "IP security restrictions for main.",
  ).nullish(),
  "ipSecurityRestrictionsDefaultAction": z.string().describe(
    "Default action for main access restriction if no rules are matched.",
  ).nullish(),
  "scmIpSecurityRestrictions": z.array(IpSecurityRestriction).describe(
    "IP security restrictions for scm.",
  ).nullish(),
  "scmIpSecurityRestrictionsDefaultAction": z.string().describe(
    "Default action for scm access restriction if no rules are matched.",
  ).nullish(),
  "scmIpSecurityRestrictionsUseMain": z.boolean().describe(
    "IP security restrictions for scm to use main.",
  ).nullish(),
  "http20Enabled": z.boolean().describe(
    "Http20Enabled: configures a web site to allow clients to connect over http2.0",
  ).nullish(),
  "http20ProxyFlag": z.number().int().describe(
    "Http20ProxyFlag: Configures a website to allow http2.0 to pass be proxied all the way to the app. 0 = disabled, 1 = pass through all http2 traffic, 2 = pass through gRPC only.",
  ).nullish(),
  "minTlsVersion": z.string().describe(
    "MinTlsVersion: configures the minimum version of TLS required for SSL requests",
  ).nullish(),
  "minTlsCipherSuite": z.string().describe(
    "The minimum strength TLS cipher suite allowed for an application",
  ).nullish(),
  "scmMinTlsVersion": z.string().describe(
    "ScmMinTlsVersion: configures the minimum version of TLS required for SSL requests for SCM site",
  ).nullish(),
  "ftpsState": z.string().describe("State of FTP / FTPS service").nullish(),
  "preWarmedInstanceCount": z.number().int().describe(
    "Number of preWarmed instances.\nThis setting only applies to the Consumption and Elastic Plans",
  ).nullish(),
  "functionAppScaleLimit": z.number().int().describe(
    "Maximum number of workers that a site can scale out to.\nThis setting only applies to the Consumption and Elastic Premium Plans",
  ).nullish(),
  "elasticWebAppScaleLimit": z.number().int().describe(
    "Maximum number of workers that a site can scale out to.\nThis setting only applies to apps in plans where ElasticScaleEnabled is <code>true</code>",
  ).nullish(),
  "healthCheckPath": z.string().describe("Health check path").nullish(),
  "functionsRuntimeScaleMonitoringEnabled": z.boolean().describe(
    "Gets or sets a value indicating whether functions runtime scale monitoring is enabled. When enabled,\nthe ScaleController will not monitor event sources directly, but will instead call to the\nruntime to get scale status.",
  ).nullish(),
  "websiteTimeZone": z.string().describe(
    "Sets the time zone a site uses for generating timestamps. Compatible with Linux and Windows App Service. Setting the WEBSITE_TIME_ZONE app setting takes precedence over this config. For Linux, expects tz database values https://www.iana.org/time-zones (for a quick reference see https://en.wikipedia.org/wiki/List_of_tz_database_time_zones). For Windows, expects one of the time zones listed under HKEY_LOCAL_MACHINE\\SOFTWARE\\Microsoft\\Windows NT\\CurrentVersion\\Time Zones",
  ).nullish(),
  "minimumElasticInstanceCount": z.number().int().describe(
    "Number of minimum instance count for a site\nThis setting only applies to the Elastic Plans",
  ).nullish(),
  "azureStorageAccounts": z.record(z.string(), AzureStorageInfoValue.nullable())
    .describe("List of Azure Storage Accounts.").nullish(),
  "publicNetworkAccess": z.string().describe(
    "Property to allow or block all public traffic.",
  ).nullish(),
});

const SiteConfigResource = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": SiteConfig.describe("Core resource properties").nullish(),
  "kind": z.string().describe(
    "Kind of resource. If the resource is an app, you can refer to https://github.com/Azure/app-service-linux-docs/blob/master/Things_You_Should_Know/kind_property.md#app-service-resource-kind-reference for details supported values for kind.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": SiteConfigCreate.nullish(),
  "kind": z.string().nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": SiteConfigUpdate.nullish(),
  "kind": z.string().nullish(),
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
  "siteName": z.string().describe("Path parameter name.").optional(),
  "slot": z.string().describe("Path parameter slot.").optional(),
  "properties": SiteConfigInput.describe("Core resource properties").nullish(),
  "kind": z.string().describe(
    "Kind of resource. If the resource is an app, you can refer to https://github.com/Azure/app-service-linux-docs/blob/master/Things_You_Should_Know/kind_property.md#app-service-resource-kind-reference for details supported values for kind.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Web/sites/slots/config. Registered at `@swamp/azure/web-site/site-slot-config-web`. */
export const model = {
  type: "@swamp/azure/web-site/site-slot-config-web",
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
      description: "Microsoft.Web/sites/slots/config as last read from Azure",
      schema: SiteConfigResource,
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
        "A site-slot-config-web found by list, named from its ARM ID",
      schema: SiteConfigResource,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the site-slot-config-web, or converge it to the definition (PUT is idempotent).",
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
        "Description for Gets the configuration of an app, such as platform version and bitness, default documents, virtual applications, Always On, etc.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the site-slot-config-web is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Description for Updates the configuration of an app.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    list: {
      description:
        "List site-slot-config-web resources; each is stored as an item named from its ARM ID. Operations: listConfigurationsSlot.",
      arguments: z.object({
        listOperation: z.enum(["listConfigurationsSlot"]).default(
          "listConfigurationsSlot",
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
    "listConfigurationSnapshotInfoSlot": {
      description:
        "Description for Gets a list of web app configuration snapshots identifiers. Each element of the list contains a timestamp and the ID of the snapshot.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listConfigurationSnapshotInfoSlot"],
          "listConfigurationSnapshotInfoSlot",
          args,
          false,
        ),
    },
    "recoverSiteConfigurationSnapshotSlot": {
      description:
        "Description for Reverts the configuration of an app to a previous snapshot.",
      arguments: z.object({
        "snapshotId": z.string().describe("Path parameter snapshotId."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["recoverSiteConfigurationSnapshotSlot"],
          "recoverSiteConfigurationSnapshotSlot",
          args,
          true,
        ),
    },
  },
};
