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

// Auto-generated extension model for @swamp/azure/app/managed-environment
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.App/managedEnvironments.
 *
 * An environment for hosting container apps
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.App/managedEnvironments/{environmentName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01",
      "2026-03-02-preview",
      "2026-01-01",
      "2025-10-02-preview",
      "2025-07-01",
      "2025-02-02-preview",
      "2025-01-01",
      "2024-10-02-preview",
      "2024-08-02-preview",
      "2024-03-01",
      "2024-02-02-preview",
      "2023-11-02-preview",
      "2023-08-01-preview",
      "2023-05-02-preview",
      "2023-05-01",
      "2023-04-01-preview",
      "2022-11-01-preview",
      "2022-10-01",
      "2022-06-01-preview",
      "2022-03-01",
      "2022-01-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.App/managedEnvironments/{environmentName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01",
      "2026-03-02-preview",
      "2026-01-01",
      "2025-10-02-preview",
      "2025-07-01",
      "2025-02-02-preview",
      "2025-01-01",
      "2024-10-02-preview",
      "2024-08-02-preview",
      "2024-03-01",
      "2024-02-02-preview",
      "2023-11-02-preview",
      "2023-08-01-preview",
      "2023-05-02-preview",
      "2023-05-01",
      "2023-04-01-preview",
      "2022-11-01-preview",
      "2022-10-01",
      "2022-06-01-preview",
      "2022-03-01",
      "2022-01-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.App/managedEnvironments/{environmentName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01",
      "2026-03-02-preview",
      "2026-01-01",
      "2025-10-02-preview",
      "2025-07-01",
      "2025-02-02-preview",
      "2025-01-01",
      "2024-10-02-preview",
      "2024-08-02-preview",
      "2024-03-01",
      "2024-02-02-preview",
      "2023-11-02-preview",
      "2023-08-01-preview",
      "2023-05-02-preview",
      "2023-05-01",
      "2023-04-01-preview",
      "2022-11-01-preview",
      "2022-10-01",
      "2022-06-01-preview",
      "2022-03-01",
      "2022-01-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.App/managedEnvironments/{environmentName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-07-01",
      "2026-03-02-preview",
      "2026-01-01",
      "2025-10-02-preview",
      "2025-07-01",
      "2025-02-02-preview",
      "2025-01-01",
      "2024-10-02-preview",
      "2024-08-02-preview",
      "2024-03-01",
      "2024-02-02-preview",
      "2023-11-02-preview",
      "2023-08-01-preview",
      "2023-05-02-preview",
      "2023-05-01",
      "2023-04-01-preview",
      "2022-11-01-preview",
      "2022-10-01",
      "2022-06-01-preview",
      "2022-03-01",
      "2022-01-01-preview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.App/managedEnvironments",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01",
      "2026-03-02-preview",
      "2026-01-01",
      "2025-10-02-preview",
      "2025-07-01",
      "2025-02-02-preview",
      "2025-01-01",
      "2024-10-02-preview",
      "2024-08-02-preview",
      "2024-03-01",
      "2024-02-02-preview",
      "2023-11-02-preview",
      "2023-08-01-preview",
      "2023-05-02-preview",
      "2023-05-01",
      "2023-04-01-preview",
      "2022-11-01-preview",
      "2022-10-01",
      "2022-06-01-preview",
      "2022-03-01",
      "2022-01-01-preview",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.App/managedEnvironments",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01",
      "2026-03-02-preview",
      "2026-01-01",
      "2025-10-02-preview",
      "2025-07-01",
      "2025-02-02-preview",
      "2025-01-01",
      "2024-10-02-preview",
      "2024-08-02-preview",
      "2024-03-01",
      "2024-02-02-preview",
      "2023-11-02-preview",
      "2023-08-01-preview",
      "2023-05-02-preview",
      "2023-05-01",
      "2023-04-01-preview",
      "2022-11-01-preview",
      "2022-10-01",
      "2022-06-01-preview",
      "2022-03-01",
      "2022-01-01-preview",
    ],
  },
  "getAuthToken": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.App/managedEnvironments/{environmentName}/getAuthtoken",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01",
      "2026-03-02-preview",
      "2026-01-01",
      "2025-10-02-preview",
      "2025-07-01",
      "2025-02-02-preview",
      "2025-01-01",
      "2024-10-02-preview",
      "2024-08-02-preview",
      "2024-03-01",
      "2024-02-02-preview",
      "2023-11-02-preview",
      "2023-08-01-preview",
      "2023-05-02-preview",
      "2023-05-01",
      "2023-04-01-preview",
      "2022-11-01-preview",
      "2022-10-01",
      "2022-06-01-preview",
    ],
  },
  "listWorkloadProfileStates": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.App/managedEnvironments/{environmentName}/workloadProfileStates",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01",
      "2026-03-02-preview",
      "2026-01-01",
      "2025-10-02-preview",
      "2025-07-01",
      "2025-02-02-preview",
      "2025-01-01",
      "2024-10-02-preview",
      "2024-08-02-preview",
      "2024-03-01",
      "2024-02-02-preview",
      "2023-11-02-preview",
      "2023-08-01-preview",
      "2023-05-02-preview",
      "2023-05-01",
      "2023-04-01-preview",
      "2022-11-01-preview",
      "2022-10-01",
      "2022-06-01-preview",
    ],
  },
  "checkNameAvailability": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.App/managedEnvironments/{environmentName}/checkNameAvailability",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "nameArg",
        "wire": "name",
      },
      {
        "arg": "type",
        "wire": "type",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01",
      "2026-03-02-preview",
      "2026-01-01",
      "2025-10-02-preview",
      "2025-07-01",
      "2025-02-02-preview",
      "2025-01-01",
      "2024-10-02-preview",
      "2024-08-02-preview",
      "2024-03-01",
      "2024-02-02-preview",
      "2023-11-02-preview",
      "2023-08-01-preview",
      "2023-05-02-preview",
      "2023-05-01",
      "2023-04-01-preview",
      "2022-11-01-preview",
      "2022-10-01",
      "2022-06-01-preview",
      "2022-03-01",
    ],
  },
  "checkMigrationEligibility": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.App/managedEnvironments/{environmentName}/checkMigrationEligibility",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "targetMode",
        "wire": "targetMode",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01",
    ],
  },
  "managedEnvironmentsList": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.App/managedEnvironments/{environmentName}/privateLinkResources",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01",
      "2026-03-02-preview",
      "2026-01-01",
      "2025-10-02-preview",
      "2025-07-01",
      "2025-02-02-preview",
      "2024-10-02-preview",
      "2024-08-02-preview",
      "2024-02-02-preview",
    ],
  },
  "managedEnvironmentUsagesList": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.App/managedEnvironments/{environmentName}/usages",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-07-01",
      "2025-02-02-preview",
      "2025-01-01",
      "2024-10-02-preview",
      "2024-08-02-preview",
      "2024-03-01",
      "2024-02-02-preview",
      "2023-11-02-preview",
      "2023-08-01-preview",
      "2023-05-02-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.App",
    "resourceType": "managedEnvironments",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.App/managedEnvironments/{environmentName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "environmentName": "name",
    },
    "knownApiVersions": [
      "2026-07-01",
      "2026-03-02-preview",
      "2026-01-01",
      "2025-10-02-preview",
      "2025-07-01",
      "2025-02-02-preview",
      "2025-01-01",
      "2024-10-02-preview",
      "2024-08-02-preview",
      "2024-03-01",
      "2024-02-02-preview",
      "2023-11-02-preview",
      "2023-08-01-preview",
      "2023-05-02-preview",
      "2023-05-01",
      "2023-04-01-preview",
      "2022-11-01-preview",
      "2022-10-01",
      "2022-06-01-preview",
      "2022-03-01",
      "2022-01-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2026-01-01",
        null,
      ],
      [
        "tags",
        "2022-03-01",
        null,
      ],
      [
        "location",
        "2022-03-01",
        null,
      ],
      [
        "properties",
        "2022-03-01",
        null,
      ],
      [
        "properties.daprAIInstrumentationKey",
        "2022-03-01",
        null,
      ],
      [
        "properties.daprAIConnectionString",
        "2022-03-01",
        null,
      ],
      [
        "properties.vnetConfiguration",
        "2022-03-01",
        null,
      ],
      [
        "properties.vnetConfiguration.internal",
        "2022-03-01",
        null,
      ],
      [
        "properties.vnetConfiguration.infrastructureSubnetId",
        "2022-03-01",
        null,
      ],
      [
        "properties.vnetConfiguration.dockerBridgeCidr",
        "2022-03-01",
        null,
      ],
      [
        "properties.vnetConfiguration.platformReservedCidr",
        "2022-03-01",
        null,
      ],
      [
        "properties.vnetConfiguration.platformReservedDnsIP",
        "2022-03-01",
        null,
      ],
      [
        "properties.appLogsConfiguration",
        "2022-03-01",
        null,
      ],
      [
        "properties.appLogsConfiguration.destination",
        "2022-03-01",
        null,
      ],
      [
        "properties.appLogsConfiguration.logAnalyticsConfiguration",
        "2022-03-01",
        null,
      ],
      [
        "properties.appLogsConfiguration.logAnalyticsConfiguration.customerId",
        "2022-03-01",
        null,
      ],
      [
        "properties.appLogsConfiguration.logAnalyticsConfiguration.sharedKey",
        "2022-03-01",
        null,
      ],
      [
        "properties.appLogsConfiguration.logAnalyticsConfiguration.dynamicJsonColumns",
        "2026-07-01",
        "2026-07-01",
      ],
      [
        "properties.appInsightsConfiguration",
        "2026-07-01",
        null,
      ],
      [
        "properties.appInsightsConfiguration.connectionString",
        "2026-01-01",
        null,
      ],
      [
        "properties.openTelemetryConfiguration",
        "2026-07-01",
        null,
      ],
      [
        "properties.openTelemetryConfiguration.destinationsConfiguration",
        "2026-01-01",
        null,
      ],
      [
        "properties.openTelemetryConfiguration.destinationsConfiguration.dataDogConfiguration",
        "2026-01-01",
        null,
      ],
      [
        "properties.openTelemetryConfiguration.destinationsConfiguration.dataDogConfiguration.site",
        "2026-01-01",
        null,
      ],
      [
        "properties.openTelemetryConfiguration.destinationsConfiguration.dataDogConfiguration.key",
        "2026-01-01",
        null,
      ],
      [
        "properties.openTelemetryConfiguration.destinationsConfiguration.otlpConfigurations",
        "2026-01-01",
        null,
      ],
      [
        "properties.openTelemetryConfiguration.destinationsConfiguration.otlpConfigurations[].name",
        "2026-01-01",
        null,
      ],
      [
        "properties.openTelemetryConfiguration.destinationsConfiguration.otlpConfigurations[].endpoint",
        "2026-01-01",
        null,
      ],
      [
        "properties.openTelemetryConfiguration.destinationsConfiguration.otlpConfigurations[].insecure",
        "2026-01-01",
        null,
      ],
      [
        "properties.openTelemetryConfiguration.destinationsConfiguration.otlpConfigurations[].headers",
        "2026-01-01",
        null,
      ],
      [
        "properties.openTelemetryConfiguration.destinationsConfiguration.otlpConfigurations[].headers[].key",
        "2026-01-01",
        null,
      ],
      [
        "properties.openTelemetryConfiguration.destinationsConfiguration.otlpConfigurations[].headers[].value",
        "2026-01-01",
        null,
      ],
      [
        "properties.openTelemetryConfiguration.tracesConfiguration",
        "2026-01-01",
        null,
      ],
      [
        "properties.openTelemetryConfiguration.tracesConfiguration.includeDapr",
        "2026-01-01",
        null,
      ],
      [
        "properties.openTelemetryConfiguration.tracesConfiguration.destinations",
        "2026-01-01",
        null,
      ],
      [
        "properties.openTelemetryConfiguration.logsConfiguration",
        "2026-01-01",
        null,
      ],
      [
        "properties.openTelemetryConfiguration.logsConfiguration.destinations",
        "2026-01-01",
        null,
      ],
      [
        "properties.openTelemetryConfiguration.metricsConfiguration",
        "2026-01-01",
        null,
      ],
      [
        "properties.openTelemetryConfiguration.metricsConfiguration.includeKeda",
        "2026-01-01",
        null,
      ],
      [
        "properties.openTelemetryConfiguration.metricsConfiguration.destinations",
        "2026-01-01",
        null,
      ],
      [
        "properties.zoneRedundant",
        "2022-03-01",
        null,
      ],
      [
        "properties.availabilityZones",
        "2026-07-01",
        "2026-07-01",
      ],
      [
        "properties.customDomainConfiguration",
        "2022-10-01",
        null,
      ],
      [
        "properties.customDomainConfiguration.dnsSuffix",
        "2022-10-01",
        null,
      ],
      [
        "properties.customDomainConfiguration.certificateKeyVaultProperties",
        "2025-01-01",
        null,
      ],
      [
        "properties.customDomainConfiguration.certificateKeyVaultProperties.identity",
        "2025-01-01",
        null,
      ],
      [
        "properties.customDomainConfiguration.certificateKeyVaultProperties.keyVaultUrl",
        "2025-01-01",
        null,
      ],
      [
        "properties.customDomainConfiguration.certificateValue",
        "2022-10-01",
        null,
      ],
      [
        "properties.customDomainConfiguration.certificatePassword",
        "2022-10-01",
        null,
      ],
      [
        "properties.workloadProfiles",
        "2022-10-01",
        null,
      ],
      [
        "properties.workloadProfiles[].name",
        "2023-05-01",
        null,
      ],
      [
        "properties.workloadProfiles[].enableFips",
        "2026-07-01",
        "2026-07-01",
      ],
      [
        "properties.workloadProfiles[].workloadProfileType",
        "2022-10-01",
        null,
      ],
      [
        "properties.workloadProfiles[].minimumCount",
        "2022-10-01",
        null,
      ],
      [
        "properties.workloadProfiles[].maximumCount",
        "2022-10-01",
        null,
      ],
      [
        "properties.kedaConfiguration",
        "2023-05-01",
        null,
      ],
      [
        "properties.daprConfiguration",
        "2023-05-01",
        null,
      ],
      [
        "properties.infrastructureResourceGroup",
        "2023-05-01",
        null,
      ],
      [
        "properties.peerAuthentication",
        "2023-05-01",
        null,
      ],
      [
        "properties.peerAuthentication.mtls",
        "2023-05-01",
        null,
      ],
      [
        "properties.peerAuthentication.mtls.enabled",
        "2023-05-01",
        null,
      ],
      [
        "properties.peerTrafficConfiguration",
        "2024-03-01",
        null,
      ],
      [
        "properties.peerTrafficConfiguration.encryption",
        "2024-03-01",
        null,
      ],
      [
        "properties.peerTrafficConfiguration.encryption.enabled",
        "2024-03-01",
        null,
      ],
      [
        "properties.ingressConfiguration",
        "2025-07-01",
        null,
      ],
      [
        "properties.ingressConfiguration.workloadProfileName",
        "2025-07-01",
        null,
      ],
      [
        "properties.ingressConfiguration.terminationGracePeriodSeconds",
        "2025-07-01",
        null,
      ],
      [
        "properties.ingressConfiguration.headerCountLimit",
        "2025-07-01",
        null,
      ],
      [
        "properties.ingressConfiguration.requestIdleTimeout",
        "2025-07-01",
        null,
      ],
      [
        "properties.environmentMode",
        "2026-07-01",
        null,
      ],
      [
        "properties.publicNetworkAccess",
        "2025-07-01",
        null,
      ],
      [
        "properties.diskEncryptionConfiguration",
        "2026-07-01",
        "2026-07-01",
      ],
      [
        "properties.diskEncryptionConfiguration.keyVaultConfiguration",
        "2026-01-01",
        null,
      ],
      [
        "properties.diskEncryptionConfiguration.keyVaultConfiguration.keyUrl",
        "2026-01-01",
        null,
      ],
      [
        "properties.diskEncryptionConfiguration.keyVaultConfiguration.auth",
        "2026-01-01",
        null,
      ],
      [
        "properties.diskEncryptionConfiguration.keyVaultConfiguration.auth.identity",
        "2026-01-01",
        null,
      ],
      [
        "kind",
        "2022-10-01",
        null,
      ],
      [
        "identity",
        "2025-01-01",
        null,
      ],
      [
        "identity.type",
        "2025-01-01",
        null,
      ],
      [
        "identity.userAssignedIdentities",
        "2025-01-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const VnetConfigurationInput = z.object({
  "internal": z.boolean().describe(
    "Boolean indicating the environment only has an internal load balancer. These environments do not have a public static IP resource. They must provide infrastructureSubnetId if enabling this property Set at create; cannot change.",
  ).nullish(),
  "infrastructureSubnetId": z.string().describe(
    "Resource ID of a subnet for infrastructure components. Must not overlap with any other provided IP ranges. Set at create; cannot change.",
  ).nullish(),
  "dockerBridgeCidr": z.string().describe(
    "CIDR notation IP range assigned to the Docker bridge, network. Must not overlap with any other provided IP ranges. Set at create; cannot change.",
  ).nullish(),
  "platformReservedCidr": z.string().describe(
    "IP range in CIDR notation that can be reserved for environment infrastructure IP addresses. Must not overlap with any other provided IP ranges. Set at create; cannot change.",
  ).nullish(),
  "platformReservedDnsIP": z.string().describe(
    "An IP address from the IP range defined by platformReservedCidr that will be reserved for the internal DNS server. Set at create; cannot change.",
  ).nullish(),
});

const LogAnalyticsConfigurationInput = z.object({
  "customerId": z.string().describe("Log analytics customer id").nullish(),
  "sharedKey": z.string().meta({ sensitive: true }).describe(
    "Log analytics customer key",
  ).nullish(),
  "dynamicJsonColumns": z.boolean().describe(
    "Boolean indicating whether to parse json string log into dynamic json columns",
  ).nullish(),
});

const AppLogsConfigurationInput = z.object({
  "destination": z.string().describe(
    "Logs destination, can be 'log-analytics', 'azure-monitor' or 'none'",
  ).nullish(),
  "logAnalyticsConfiguration": LogAnalyticsConfigurationInput.describe(
    "Log Analytics configuration, must only be provided when destination is configured as 'log-analytics'",
  ).nullish(),
});

const AppInsightsConfigurationInput = z.object({
  "connectionString": z.string().meta({ sensitive: true }).describe(
    "Application Insights connection string",
  ).nullish(),
});

const DataDogConfigurationInput = z.object({
  "site": z.string().describe("The data dog site").nullish(),
  "key": z.string().meta({ sensitive: true }).describe("The data dog api key")
    .nullish(),
});

const HeaderInput = z.object({
  "key": z.string().describe("The key of otlp configuration header").nullish(),
  "value": z.string().describe("The value of otlp configuration header")
    .nullish(),
});

const OtlpConfigurationInput = z.object({
  "name": z.string().describe("The name of otlp configuration").nullish(),
  "endpoint": z.string().describe("The endpoint of otlp configuration")
    .nullish(),
  "insecure": z.boolean().describe(
    "Boolean indicating if otlp configuration is insecure",
  ).nullish(),
  "headers": z.array(HeaderInput).describe("Headers of otlp configurations")
    .nullish(),
});

const DestinationsConfigurationInput = z.object({
  "dataDogConfiguration": DataDogConfigurationInput.describe(
    "Open telemetry datadog destination configuration",
  ).nullish(),
  "otlpConfigurations": z.array(OtlpConfigurationInput).describe(
    "Open telemetry otlp configurations",
  ).nullish(),
});

const TracesConfigurationInput = z.object({
  "includeDapr": z.boolean().describe(
    "Boolean indicating if including dapr traces",
  ).nullish(),
  "destinations": z.array(z.string()).describe(
    "Open telemetry traces destinations",
  ).nullish(),
});

const LogsConfigurationInput = z.object({
  "destinations": z.array(z.string()).describe(
    "Open telemetry logs destinations",
  ).nullish(),
});

const MetricsConfigurationInput = z.object({
  "includeKeda": z.boolean().describe(
    "Boolean indicating if including keda metrics",
  ).nullish(),
  "destinations": z.array(z.string()).describe(
    "Open telemetry metrics destinations",
  ).nullish(),
});

const OpenTelemetryConfigurationInput = z.object({
  "destinationsConfiguration": DestinationsConfigurationInput.describe(
    "Open telemetry destinations configuration",
  ).nullish(),
  "tracesConfiguration": TracesConfigurationInput.describe(
    "Open telemetry trace configuration",
  ).nullish(),
  "logsConfiguration": LogsConfigurationInput.describe(
    "Open telemetry logs configuration",
  ).nullish(),
  "metricsConfiguration": MetricsConfigurationInput.describe(
    "Open telemetry metrics configuration",
  ).nullish(),
});

const CertificateKeyVaultPropertiesInput = z.object({
  "identity": z.string().describe(
    "Resource ID of a managed identity to authenticate with Azure Key Vault, or System to use a system-assigned identity.",
  ).nullish(),
  "keyVaultUrl": z.string().describe(
    "URL pointing to the Azure Key Vault secret that holds the certificate.",
  ).nullish(),
});

const CustomDomainConfigurationInput = z.object({
  "dnsSuffix": z.string().describe(
    "Dns suffix for the environment domain Set at create; cannot change.",
  ).nullish(),
  "certificateKeyVaultProperties": CertificateKeyVaultPropertiesInput.describe(
    "Certificate stored in Azure Key Vault.",
  ).nullish(),
  "certificateValue": z.string().meta({ sensitive: true }).describe(
    "PFX or PEM blob",
  ).nullish(),
  "certificatePassword": z.string().meta({ sensitive: true }).describe(
    "Certificate password",
  ).nullish(),
});

const WorkloadProfileInput = z.object({
  "name": z.string().describe(
    "Workload profile type for the workloads to run on.",
  ),
  "enableFips": z.boolean().describe(
    "Whether to use a FIPS-enabled OS. Supported only for dedicated workload profiles.",
  ).nullish(),
  "workloadProfileType": z.string().describe(
    "Workload profile type for the workloads to run on.",
  ),
  "minimumCount": z.number().int().describe("The minimum capacity.").nullish(),
  "maximumCount": z.number().int().describe("The maximum capacity.").nullish(),
});

const KedaConfigurationInput = z.object({});

const DaprConfigurationInput = z.object({});

const MtlsInput = z.object({
  "enabled": z.boolean().describe(
    "Boolean indicating whether the mutual TLS authentication is enabled",
  ).nullish(),
});

const ManagedEnvironmentPropertiesPeerAuthenticationInput = z.object({
  "mtls": MtlsInput.describe(
    "Mutual TLS authentication settings for the Managed Environment",
  ).nullish(),
});

const ManagedEnvironmentPropertiesPeerTrafficConfigurationEncryptionInput = z
  .object({
    "enabled": z.boolean().describe(
      "Boolean indicating whether the peer traffic encryption is enabled",
    ).nullish(),
  });

const ManagedEnvironmentPropertiesPeerTrafficConfigurationInput = z.object({
  "encryption":
    ManagedEnvironmentPropertiesPeerTrafficConfigurationEncryptionInput
      .describe("Peer traffic encryption settings for the Managed Environment")
      .nullish(),
});

const IngressConfigurationInput = z.object({
  "workloadProfileName": z.string().describe(
    "Name of the workload profile used by the ingress component. Required.",
  ).nullish(),
  "terminationGracePeriodSeconds": z.number().int().describe(
    "Time (in seconds) to allow active connections to complete on termination. Must be between 0 and 3600. Defaults to 480 seconds.",
  ).nullish(),
  "headerCountLimit": z.number().int().describe(
    "Maximum number of headers per request allowed by the ingress. Must be at least 1. Defaults to 100.",
  ).nullish(),
  "requestIdleTimeout": z.number().int().describe(
    "Duration (in minutes) before idle requests are timed out. Must be between 4 and 30 inclusive. Defaults to 4 minutes.",
  ).nullish(),
});

const DiskEncryptionConfigurationKeyVaultConfigurationAuthInput = z.object({
  "identity": z.string().describe(
    "Resource ID of a user-assigned managed identity to authenticate to the Key Vault. The identity must be assigned to the managed environment, in the same tenant as the Key Vault, and it must have the following key permissions on the Key Vault: wrapkey, unwrapkey, get.",
  ).nullish(),
});

const DiskEncryptionConfigurationKeyVaultConfigurationInput = z.object({
  "keyUrl": z.string().describe(
    "Key URL pointing to a key in KeyVault. Version segment of the Url is required.",
  ).nullish(),
  "auth": DiskEncryptionConfigurationKeyVaultConfigurationAuthInput.describe(
    "Configuration properties for the authentication to the Key Vault",
  ).nullish(),
});

const DiskEncryptionConfigurationInput = z.object({
  "keyVaultConfiguration": DiskEncryptionConfigurationKeyVaultConfigurationInput
    .describe(
      "The Key Vault that contains your key to use for disk encryption. The Key Vault must be in the same region as the Managed Environment.",
    ).nullish(),
});

const ManagedEnvironmentPropertiesInput = z.object({
  "daprAIInstrumentationKey": z.string().meta({ sensitive: true }).describe(
    "Azure Monitor instrumentation key used by Dapr to export Service to Service communication telemetry",
  ).nullish(),
  "daprAIConnectionString": z.string().meta({ sensitive: true }).describe(
    "Application Insights connection string used by Dapr to export Service to Service communication telemetry",
  ).nullish(),
  "vnetConfiguration": VnetConfigurationInput.describe(
    "Vnet configuration for the environment",
  ).nullish(),
  "appLogsConfiguration": AppLogsConfigurationInput.describe(
    "Cluster configuration which enables the log daemon to export app logs to configured destination",
  ).nullish(),
  "appInsightsConfiguration": AppInsightsConfigurationInput.describe(
    "Environment level Application Insights configuration",
  ).nullish(),
  "openTelemetryConfiguration": OpenTelemetryConfigurationInput.describe(
    "Environment Open Telemetry configuration",
  ).nullish(),
  "zoneRedundant": z.boolean().describe(
    "Whether or not this Managed Environment is zone-redundant. Set at create; cannot change.",
  ).nullish(),
  "availabilityZones": z.array(z.string()).describe(
    "The list of availability zones to use for managed environment",
  ).nullish(),
  "customDomainConfiguration": CustomDomainConfigurationInput.describe(
    "Custom domain configuration for the environment",
  ).nullish(),
  "workloadProfiles": z.array(WorkloadProfileInput).describe(
    "Workload profiles configured for the Managed Environment.",
  ).nullish(),
  "kedaConfiguration": KedaConfigurationInput.describe(
    "The configuration of Keda component.",
  ).nullish(),
  "daprConfiguration": DaprConfigurationInput.describe(
    "The configuration of Dapr component.",
  ).nullish(),
  "infrastructureResourceGroup": z.string().describe(
    "Name of the platform-managed resource group created for the Managed Environment to host infrastructure resources. If a subnet ID is provided, this resource group will be created in the same subscription as the subnet. Set at create; cannot change.",
  ).nullish(),
  "peerAuthentication": ManagedEnvironmentPropertiesPeerAuthenticationInput
    .describe("Peer authentication settings for the Managed Environment")
    .nullish(),
  "peerTrafficConfiguration":
    ManagedEnvironmentPropertiesPeerTrafficConfigurationInput.describe(
      "Peer traffic settings for the Managed Environment",
    ).nullish(),
  "ingressConfiguration": IngressConfigurationInput.describe(
    "Ingress configuration for the Managed Environment.",
  ).nullish(),
  "environmentMode": z.string().describe(
    "Mode of the environment. Allowed Values: 'ConsumptionOnly', 'WorkloadProfiles', 'Express', 'Archived'. Known values: ConsumptionOnly, WorkloadProfiles, Express, Archived.",
  ).nullish(),
  "publicNetworkAccess": z.string().describe(
    "Property to allow or block all public traffic. Allowed Values: 'Enabled', 'Disabled'. Known values: Enabled, Disabled.",
  ).nullish(),
  "diskEncryptionConfiguration": DiskEncryptionConfigurationInput.describe(
    "Disk encryption configuration for the Managed Environment.",
  ).nullish(),
});

const UserAssignedIdentityInput = z.object({});

const ManagedServiceIdentityInput = z.object({
  "type": z.string().describe(
    "The type of managed identity assigned to this resource. Known values: None, SystemAssigned, UserAssigned, SystemAssigned,UserAssigned, SystemAssigned, UserAssigned.",
  ),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityInput.nullable().nullable(),
  ).describe("The identities assigned to this resource by the user.").nullish(),
});

const VnetConfigurationCreate: z.ZodType = z.object({
  "internal": z.boolean().nullish(),
  "infrastructureSubnetId": z.string().nullish(),
  "dockerBridgeCidr": z.string().nullish(),
  "platformReservedCidr": z.string().nullish(),
  "platformReservedDnsIP": z.string().nullish(),
});

const LogAnalyticsConfigurationCreate: z.ZodType = z.object({
  "customerId": z.string().nullish(),
  "sharedKey": z.string().nullish(),
  "dynamicJsonColumns": z.boolean().nullish(),
});

const AppLogsConfigurationCreate: z.ZodType = z.object({
  "destination": z.string().nullish(),
  "logAnalyticsConfiguration": LogAnalyticsConfigurationCreate.nullish(),
});

const AppInsightsConfigurationCreate: z.ZodType = z.object({
  "connectionString": z.string().nullish(),
});

const DataDogConfigurationCreate: z.ZodType = z.object({
  "site": z.string().nullish(),
  "key": z.string().nullish(),
});

const HeaderCreate: z.ZodType = z.object({
  "key": z.string().nullish(),
  "value": z.string().nullish(),
});

const OtlpConfigurationCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "endpoint": z.string().nullish(),
  "insecure": z.boolean().nullish(),
  "headers": z.array(HeaderCreate).nullish(),
});

const DestinationsConfigurationCreate: z.ZodType = z.object({
  "dataDogConfiguration": DataDogConfigurationCreate.nullish(),
  "otlpConfigurations": z.array(OtlpConfigurationCreate).nullish(),
});

const TracesConfigurationCreate: z.ZodType = z.object({
  "includeDapr": z.boolean().nullish(),
  "destinations": z.array(z.string()).nullish(),
});

const LogsConfigurationCreate: z.ZodType = z.object({
  "destinations": z.array(z.string()).nullish(),
});

const MetricsConfigurationCreate: z.ZodType = z.object({
  "includeKeda": z.boolean().nullish(),
  "destinations": z.array(z.string()).nullish(),
});

const OpenTelemetryConfigurationCreate: z.ZodType = z.object({
  "destinationsConfiguration": DestinationsConfigurationCreate.nullish(),
  "tracesConfiguration": TracesConfigurationCreate.nullish(),
  "logsConfiguration": LogsConfigurationCreate.nullish(),
  "metricsConfiguration": MetricsConfigurationCreate.nullish(),
});

const CertificateKeyVaultPropertiesCreate: z.ZodType = z.object({
  "identity": z.string().nullish(),
  "keyVaultUrl": z.string().nullish(),
});

const CustomDomainConfigurationCreate: z.ZodType = z.object({
  "dnsSuffix": z.string().nullish(),
  "certificateKeyVaultProperties": CertificateKeyVaultPropertiesCreate
    .nullish(),
  "certificateValue": z.string().nullish(),
  "certificatePassword": z.string().nullish(),
});

const WorkloadProfileCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "enableFips": z.boolean().nullish(),
  "workloadProfileType": z.string().nullish(),
  "minimumCount": z.number().int().nullish(),
  "maximumCount": z.number().int().nullish(),
});

const KedaConfigurationCreate: z.ZodType = z.object({});

const DaprConfigurationCreate: z.ZodType = z.object({});

const MtlsCreate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
});

const ManagedEnvironmentPropertiesPeerAuthenticationCreate: z.ZodType = z
  .object({
    "mtls": MtlsCreate.nullish(),
  });

const ManagedEnvironmentPropertiesPeerTrafficConfigurationEncryptionCreate:
  z.ZodType = z.object({
    "enabled": z.boolean().nullish(),
  });

const ManagedEnvironmentPropertiesPeerTrafficConfigurationCreate: z.ZodType = z
  .object({
    "encryption":
      ManagedEnvironmentPropertiesPeerTrafficConfigurationEncryptionCreate
        .nullish(),
  });

const IngressConfigurationCreate: z.ZodType = z.object({
  "workloadProfileName": z.string().nullish(),
  "terminationGracePeriodSeconds": z.number().int().nullish(),
  "headerCountLimit": z.number().int().nullish(),
  "requestIdleTimeout": z.number().int().nullish(),
});

const DiskEncryptionConfigurationKeyVaultConfigurationAuthCreate: z.ZodType = z
  .object({
    "identity": z.string().nullish(),
  });

const DiskEncryptionConfigurationKeyVaultConfigurationCreate: z.ZodType = z
  .object({
    "keyUrl": z.string().nullish(),
    "auth": DiskEncryptionConfigurationKeyVaultConfigurationAuthCreate
      .nullish(),
  });

const DiskEncryptionConfigurationCreate: z.ZodType = z.object({
  "keyVaultConfiguration":
    DiskEncryptionConfigurationKeyVaultConfigurationCreate.nullish(),
});

const ManagedEnvironmentPropertiesCreate: z.ZodType = z.object({
  "daprAIInstrumentationKey": z.string().nullish(),
  "daprAIConnectionString": z.string().nullish(),
  "vnetConfiguration": VnetConfigurationCreate.nullish(),
  "appLogsConfiguration": AppLogsConfigurationCreate.nullish(),
  "appInsightsConfiguration": AppInsightsConfigurationCreate.nullish(),
  "openTelemetryConfiguration": OpenTelemetryConfigurationCreate.nullish(),
  "zoneRedundant": z.boolean().nullish(),
  "availabilityZones": z.array(z.string()).nullish(),
  "customDomainConfiguration": CustomDomainConfigurationCreate.nullish(),
  "workloadProfiles": z.array(WorkloadProfileCreate).nullish(),
  "kedaConfiguration": KedaConfigurationCreate.nullish(),
  "daprConfiguration": DaprConfigurationCreate.nullish(),
  "infrastructureResourceGroup": z.string().nullish(),
  "peerAuthentication": ManagedEnvironmentPropertiesPeerAuthenticationCreate
    .nullish(),
  "peerTrafficConfiguration":
    ManagedEnvironmentPropertiesPeerTrafficConfigurationCreate.nullish(),
  "ingressConfiguration": IngressConfigurationCreate.nullish(),
  "environmentMode": z.string().nullish(),
  "publicNetworkAccess": z.string().nullish(),
  "diskEncryptionConfiguration": DiskEncryptionConfigurationCreate.nullish(),
});

const UserAssignedIdentityCreate: z.ZodType = z.object({});

const ManagedServiceIdentityCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityCreate.nullable().nullable(),
  ).nullish(),
});

const VnetConfigurationUpdate: z.ZodType = z.object({});

const LogAnalyticsConfigurationUpdate: z.ZodType = z.object({
  "customerId": z.string().nullish(),
  "sharedKey": z.string().nullish(),
  "dynamicJsonColumns": z.boolean().nullish(),
});

const AppLogsConfigurationUpdate: z.ZodType = z.object({
  "destination": z.string().nullish(),
  "logAnalyticsConfiguration": LogAnalyticsConfigurationUpdate.nullish(),
});

const AppInsightsConfigurationUpdate: z.ZodType = z.object({
  "connectionString": z.string().nullish(),
});

const DataDogConfigurationUpdate: z.ZodType = z.object({
  "site": z.string().nullish(),
  "key": z.string().nullish(),
});

const HeaderUpdate: z.ZodType = z.object({
  "key": z.string().nullish(),
  "value": z.string().nullish(),
});

const OtlpConfigurationUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "endpoint": z.string().nullish(),
  "insecure": z.boolean().nullish(),
  "headers": z.array(HeaderUpdate).nullish(),
});

const DestinationsConfigurationUpdate: z.ZodType = z.object({
  "dataDogConfiguration": DataDogConfigurationUpdate.nullish(),
  "otlpConfigurations": z.array(OtlpConfigurationUpdate).nullish(),
});

const TracesConfigurationUpdate: z.ZodType = z.object({
  "includeDapr": z.boolean().nullish(),
  "destinations": z.array(z.string()).nullish(),
});

const LogsConfigurationUpdate: z.ZodType = z.object({
  "destinations": z.array(z.string()).nullish(),
});

const MetricsConfigurationUpdate: z.ZodType = z.object({
  "includeKeda": z.boolean().nullish(),
  "destinations": z.array(z.string()).nullish(),
});

const OpenTelemetryConfigurationUpdate: z.ZodType = z.object({
  "destinationsConfiguration": DestinationsConfigurationUpdate.nullish(),
  "tracesConfiguration": TracesConfigurationUpdate.nullish(),
  "logsConfiguration": LogsConfigurationUpdate.nullish(),
  "metricsConfiguration": MetricsConfigurationUpdate.nullish(),
});

const CertificateKeyVaultPropertiesUpdate: z.ZodType = z.object({
  "identity": z.string().nullish(),
  "keyVaultUrl": z.string().nullish(),
});

const CustomDomainConfigurationUpdate: z.ZodType = z.object({
  "certificateKeyVaultProperties": CertificateKeyVaultPropertiesUpdate
    .nullish(),
  "certificateValue": z.string().nullish(),
  "certificatePassword": z.string().nullish(),
});

const WorkloadProfileUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "enableFips": z.boolean().nullish(),
  "workloadProfileType": z.string().nullish(),
  "minimumCount": z.number().int().nullish(),
  "maximumCount": z.number().int().nullish(),
});

const KedaConfigurationUpdate: z.ZodType = z.object({});

const DaprConfigurationUpdate: z.ZodType = z.object({});

const MtlsUpdate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
});

const ManagedEnvironmentPropertiesPeerAuthenticationUpdate: z.ZodType = z
  .object({
    "mtls": MtlsUpdate.nullish(),
  });

const ManagedEnvironmentPropertiesPeerTrafficConfigurationEncryptionUpdate:
  z.ZodType = z.object({
    "enabled": z.boolean().nullish(),
  });

const ManagedEnvironmentPropertiesPeerTrafficConfigurationUpdate: z.ZodType = z
  .object({
    "encryption":
      ManagedEnvironmentPropertiesPeerTrafficConfigurationEncryptionUpdate
        .nullish(),
  });

const IngressConfigurationUpdate: z.ZodType = z.object({
  "workloadProfileName": z.string().nullish(),
  "terminationGracePeriodSeconds": z.number().int().nullish(),
  "headerCountLimit": z.number().int().nullish(),
  "requestIdleTimeout": z.number().int().nullish(),
});

const DiskEncryptionConfigurationKeyVaultConfigurationAuthUpdate: z.ZodType = z
  .object({
    "identity": z.string().nullish(),
  });

const DiskEncryptionConfigurationKeyVaultConfigurationUpdate: z.ZodType = z
  .object({
    "keyUrl": z.string().nullish(),
    "auth": DiskEncryptionConfigurationKeyVaultConfigurationAuthUpdate
      .nullish(),
  });

const DiskEncryptionConfigurationUpdate: z.ZodType = z.object({
  "keyVaultConfiguration":
    DiskEncryptionConfigurationKeyVaultConfigurationUpdate.nullish(),
});

const ManagedEnvironmentPropertiesUpdate: z.ZodType = z.object({
  "daprAIInstrumentationKey": z.string().nullish(),
  "daprAIConnectionString": z.string().nullish(),
  "vnetConfiguration": VnetConfigurationUpdate.nullish(),
  "appLogsConfiguration": AppLogsConfigurationUpdate.nullish(),
  "appInsightsConfiguration": AppInsightsConfigurationUpdate.nullish(),
  "openTelemetryConfiguration": OpenTelemetryConfigurationUpdate.nullish(),
  "availabilityZones": z.array(z.string()).nullish(),
  "customDomainConfiguration": CustomDomainConfigurationUpdate.nullish(),
  "workloadProfiles": z.array(WorkloadProfileUpdate).nullish(),
  "kedaConfiguration": KedaConfigurationUpdate.nullish(),
  "daprConfiguration": DaprConfigurationUpdate.nullish(),
  "peerAuthentication": ManagedEnvironmentPropertiesPeerAuthenticationUpdate
    .nullish(),
  "peerTrafficConfiguration":
    ManagedEnvironmentPropertiesPeerTrafficConfigurationUpdate.nullish(),
  "ingressConfiguration": IngressConfigurationUpdate.nullish(),
  "environmentMode": z.string().nullish(),
  "publicNetworkAccess": z.string().nullish(),
  "diskEncryptionConfiguration": DiskEncryptionConfigurationUpdate.nullish(),
});

const UserAssignedIdentityUpdate: z.ZodType = z.object({});

const ManagedServiceIdentityUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityUpdate.nullable().nullable(),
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

const VnetConfiguration = z.looseObject({
  "internal": z.boolean().describe(
    "Boolean indicating the environment only has an internal load balancer. These environments do not have a public static IP resource. They must provide infrastructureSubnetId if enabling this property",
  ).nullish(),
  "infrastructureSubnetId": z.string().describe(
    "Resource ID of a subnet for infrastructure components. Must not overlap with any other provided IP ranges.",
  ).nullish(),
  "dockerBridgeCidr": z.string().describe(
    "CIDR notation IP range assigned to the Docker bridge, network. Must not overlap with any other provided IP ranges.",
  ).nullish(),
  "platformReservedCidr": z.string().describe(
    "IP range in CIDR notation that can be reserved for environment infrastructure IP addresses. Must not overlap with any other provided IP ranges.",
  ).nullish(),
  "platformReservedDnsIP": z.string().describe(
    "An IP address from the IP range defined by platformReservedCidr that will be reserved for the internal DNS server.",
  ).nullish(),
});

const LogAnalyticsConfiguration = z.looseObject({
  "customerId": z.string().describe("Log analytics customer id").nullish(),
  "sharedKey": z.string().meta({ sensitive: true }).describe(
    "Log analytics customer key",
  ).nullish(),
  "dynamicJsonColumns": z.boolean().describe(
    "Boolean indicating whether to parse json string log into dynamic json columns",
  ).nullish(),
});

const AppLogsConfiguration = z.looseObject({
  "destination": z.string().describe(
    "Logs destination, can be 'log-analytics', 'azure-monitor' or 'none'",
  ).nullish(),
  "logAnalyticsConfiguration": LogAnalyticsConfiguration.describe(
    "Log Analytics configuration, must only be provided when destination is configured as 'log-analytics'",
  ).nullish(),
});

const AppInsightsConfiguration = z.looseObject({
  "connectionString": z.string().meta({ sensitive: true }).describe(
    "Application Insights connection string",
  ).nullish(),
});

const DataDogConfiguration = z.looseObject({
  "site": z.string().describe("The data dog site").nullish(),
  "key": z.string().meta({ sensitive: true }).describe("The data dog api key")
    .nullish(),
});

const Header = z.looseObject({
  "key": z.string().describe("The key of otlp configuration header").nullish(),
  "value": z.string().describe("The value of otlp configuration header")
    .nullish(),
});

const OtlpConfiguration = z.looseObject({
  "name": z.string().describe("The name of otlp configuration").nullish(),
  "endpoint": z.string().describe("The endpoint of otlp configuration")
    .nullish(),
  "insecure": z.boolean().describe(
    "Boolean indicating if otlp configuration is insecure",
  ).nullish(),
  "headers": z.array(Header).describe("Headers of otlp configurations")
    .nullish(),
});

const DestinationsConfiguration = z.looseObject({
  "dataDogConfiguration": DataDogConfiguration.describe(
    "Open telemetry datadog destination configuration",
  ).nullish(),
  "otlpConfigurations": z.array(OtlpConfiguration).describe(
    "Open telemetry otlp configurations",
  ).nullish(),
});

const TracesConfiguration = z.looseObject({
  "includeDapr": z.boolean().describe(
    "Boolean indicating if including dapr traces",
  ).nullish(),
  "destinations": z.array(z.string()).describe(
    "Open telemetry traces destinations",
  ).nullish(),
});

const LogsConfiguration = z.looseObject({
  "destinations": z.array(z.string()).describe(
    "Open telemetry logs destinations",
  ).nullish(),
});

const MetricsConfiguration = z.looseObject({
  "includeKeda": z.boolean().describe(
    "Boolean indicating if including keda metrics",
  ).nullish(),
  "destinations": z.array(z.string()).describe(
    "Open telemetry metrics destinations",
  ).nullish(),
});

const OpenTelemetryConfiguration = z.looseObject({
  "destinationsConfiguration": DestinationsConfiguration.describe(
    "Open telemetry destinations configuration",
  ).nullish(),
  "tracesConfiguration": TracesConfiguration.describe(
    "Open telemetry trace configuration",
  ).nullish(),
  "logsConfiguration": LogsConfiguration.describe(
    "Open telemetry logs configuration",
  ).nullish(),
  "metricsConfiguration": MetricsConfiguration.describe(
    "Open telemetry metrics configuration",
  ).nullish(),
});

const CertificateKeyVaultProperties = z.looseObject({
  "identity": z.string().describe(
    "Resource ID of a managed identity to authenticate with Azure Key Vault, or System to use a system-assigned identity.",
  ).nullish(),
  "keyVaultUrl": z.string().describe(
    "URL pointing to the Azure Key Vault secret that holds the certificate.",
  ).nullish(),
});

const CustomDomainConfiguration = z.looseObject({
  "customDomainVerificationId": z.string().describe(
    "Id used to verify domain name ownership",
  ).nullish(),
  "dnsSuffix": z.string().describe("Dns suffix for the environment domain")
    .nullish(),
  "certificateKeyVaultProperties": CertificateKeyVaultProperties.describe(
    "Certificate stored in Azure Key Vault.",
  ).nullish(),
  "certificateValue": z.string().meta({ sensitive: true }).describe(
    "PFX or PEM blob",
  ).nullish(),
  "certificatePassword": z.string().meta({ sensitive: true }).describe(
    "Certificate password",
  ).nullish(),
  "expirationDate": z.string().describe("Certificate expiration date.")
    .nullish(),
  "thumbprint": z.string().describe("Certificate thumbprint.").nullish(),
  "subjectName": z.string().describe("Subject name of the certificate.")
    .nullish(),
});

const WorkloadProfile = z.looseObject({
  "name": z.string().describe(
    "Workload profile type for the workloads to run on.",
  ).nullish(),
  "enableFips": z.boolean().describe(
    "Whether to use a FIPS-enabled OS. Supported only for dedicated workload profiles.",
  ).nullish(),
  "workloadProfileType": z.string().describe(
    "Workload profile type for the workloads to run on.",
  ).nullish(),
  "minimumCount": z.number().int().describe("The minimum capacity.").nullish(),
  "maximumCount": z.number().int().describe("The maximum capacity.").nullish(),
});

const KedaConfiguration = z.looseObject({
  "version": z.string().describe("The version of Keda").nullish(),
});

const DaprConfiguration = z.looseObject({
  "version": z.string().describe("The version of Dapr").nullish(),
});

const Mtls = z.looseObject({
  "enabled": z.boolean().describe(
    "Boolean indicating whether the mutual TLS authentication is enabled",
  ).nullish(),
});

const ManagedEnvironmentPropertiesPeerAuthentication = z.looseObject({
  "mtls": Mtls.describe(
    "Mutual TLS authentication settings for the Managed Environment",
  ).nullish(),
});

const ManagedEnvironmentPropertiesPeerTrafficConfigurationEncryption = z
  .looseObject({
    "enabled": z.boolean().describe(
      "Boolean indicating whether the peer traffic encryption is enabled",
    ).nullish(),
  });

const ManagedEnvironmentPropertiesPeerTrafficConfiguration = z.looseObject({
  "encryption": ManagedEnvironmentPropertiesPeerTrafficConfigurationEncryption
    .describe("Peer traffic encryption settings for the Managed Environment")
    .nullish(),
});

const IngressConfiguration = z.looseObject({
  "workloadProfileName": z.string().describe(
    "Name of the workload profile used by the ingress component. Required.",
  ).nullish(),
  "terminationGracePeriodSeconds": z.number().int().describe(
    "Time (in seconds) to allow active connections to complete on termination. Must be between 0 and 3600. Defaults to 480 seconds.",
  ).nullish(),
  "headerCountLimit": z.number().int().describe(
    "Maximum number of headers per request allowed by the ingress. Must be at least 1. Defaults to 100.",
  ).nullish(),
  "requestIdleTimeout": z.number().int().describe(
    "Duration (in minutes) before idle requests are timed out. Must be between 4 and 30 inclusive. Defaults to 4 minutes.",
  ).nullish(),
});

const PrivateEndpoint = z.looseObject({
  "id": z.string().describe("The ARM identifier for Private Endpoint")
    .nullish(),
});

const PrivateLinkServiceConnectionState = z.looseObject({
  "status": z.string().describe(
    "Indicates whether the connection has been Approved/Rejected/Removed by the owner of the service.",
  ).nullish(),
  "description": z.string().describe(
    "The reason for approval/rejection of the connection.",
  ).nullish(),
  "actionsRequired": z.string().describe(
    "A message indicating if changes on the service provider require any updates on the consumer.",
  ).nullish(),
});

const PrivateEndpointConnectionProperties = z.looseObject({
  "groupIds": z.array(z.string()).describe(
    "The group ids for the private endpoint resource.",
  ).nullish(),
  "privateEndpoint": PrivateEndpoint.describe(
    "The resource of private end point.",
  ).nullish(),
  "privateLinkServiceConnectionState": PrivateLinkServiceConnectionState
    .describe(
      "A collection of information about the state of the connection between service consumer and provider.",
    ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the private endpoint connection resource.",
  ).nullish(),
});

const PrivateEndpointConnection = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe(
    "The name of the private endpoint connection associated with the Azure resource.",
  ).nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": PrivateEndpointConnectionProperties.describe(
    "Resource properties.",
  ).nullish(),
});

const DiskEncryptionConfigurationKeyVaultConfigurationAuth = z.looseObject({
  "identity": z.string().describe(
    "Resource ID of a user-assigned managed identity to authenticate to the Key Vault. The identity must be assigned to the managed environment, in the same tenant as the Key Vault, and it must have the following key permissions on the Key Vault: wrapkey, unwrapkey, get.",
  ).nullish(),
});

const DiskEncryptionConfigurationKeyVaultConfiguration = z.looseObject({
  "keyUrl": z.string().describe(
    "Key URL pointing to a key in KeyVault. Version segment of the Url is required.",
  ).nullish(),
  "auth": DiskEncryptionConfigurationKeyVaultConfigurationAuth.describe(
    "Configuration properties for the authentication to the Key Vault",
  ).nullish(),
});

const DiskEncryptionConfiguration = z.looseObject({
  "keyVaultConfiguration": DiskEncryptionConfigurationKeyVaultConfiguration
    .describe(
      "The Key Vault that contains your key to use for disk encryption. The Key Vault must be in the same region as the Managed Environment.",
    ).nullish(),
});

const ManagedEnvironmentProperties = z.looseObject({
  "provisioningState": z.string().describe(
    "Provisioning state of the Environment.",
  ).nullish(),
  "daprAIInstrumentationKey": z.string().meta({ sensitive: true }).describe(
    "Azure Monitor instrumentation key used by Dapr to export Service to Service communication telemetry",
  ).nullish(),
  "daprAIConnectionString": z.string().meta({ sensitive: true }).describe(
    "Application Insights connection string used by Dapr to export Service to Service communication telemetry",
  ).nullish(),
  "vnetConfiguration": VnetConfiguration.describe(
    "Vnet configuration for the environment",
  ).nullish(),
  "deploymentErrors": z.string().describe(
    "Any errors that occurred during deployment or deployment validation",
  ).nullish(),
  "defaultDomain": z.string().describe("Default Domain Name for the cluster")
    .nullish(),
  "privateLinkDefaultDomain": z.string().describe(
    "Private Link Default Domain Name for the environment",
  ).nullish(),
  "staticIp": z.string().describe("Static IP of the Environment").nullish(),
  "appLogsConfiguration": AppLogsConfiguration.describe(
    "Cluster configuration which enables the log daemon to export app logs to configured destination",
  ).nullish(),
  "appInsightsConfiguration": AppInsightsConfiguration.describe(
    "Environment level Application Insights configuration",
  ).nullish(),
  "openTelemetryConfiguration": OpenTelemetryConfiguration.describe(
    "Environment Open Telemetry configuration",
  ).nullish(),
  "zoneRedundant": z.boolean().describe(
    "Whether or not this Managed Environment is zone-redundant.",
  ).nullish(),
  "availabilityZones": z.array(z.string()).describe(
    "The list of availability zones to use for managed environment",
  ).nullish(),
  "customDomainConfiguration": CustomDomainConfiguration.describe(
    "Custom domain configuration for the environment",
  ).nullish(),
  "eventStreamEndpoint": z.string().describe(
    "The endpoint of the eventstream of the Environment.",
  ).nullish(),
  "workloadProfiles": z.array(WorkloadProfile).describe(
    "Workload profiles configured for the Managed Environment.",
  ).nullish(),
  "kedaConfiguration": KedaConfiguration.describe(
    "The configuration of Keda component.",
  ).nullish(),
  "daprConfiguration": DaprConfiguration.describe(
    "The configuration of Dapr component.",
  ).nullish(),
  "infrastructureResourceGroup": z.string().describe(
    "Name of the platform-managed resource group created for the Managed Environment to host infrastructure resources. If a subnet ID is provided, this resource group will be created in the same subscription as the subnet.",
  ).nullish(),
  "peerAuthentication": ManagedEnvironmentPropertiesPeerAuthentication.describe(
    "Peer authentication settings for the Managed Environment",
  ).nullish(),
  "peerTrafficConfiguration":
    ManagedEnvironmentPropertiesPeerTrafficConfiguration.describe(
      "Peer traffic settings for the Managed Environment",
    ).nullish(),
  "ingressConfiguration": IngressConfiguration.describe(
    "Ingress configuration for the Managed Environment.",
  ).nullish(),
  "environmentMode": z.string().describe(
    "Mode of the environment. Allowed Values: 'ConsumptionOnly', 'WorkloadProfiles', 'Express', 'Archived'.",
  ).nullish(),
  "privateEndpointConnections": z.array(PrivateEndpointConnection).describe(
    "Private endpoint connections to the resource.",
  ).nullish(),
  "publicNetworkAccess": z.string().describe(
    "Property to allow or block all public traffic. Allowed Values: 'Enabled', 'Disabled'.",
  ).nullish(),
  "diskEncryptionConfiguration": DiskEncryptionConfiguration.describe(
    "Disk encryption configuration for the Managed Environment.",
  ).nullish(),
});

const UserAssignedIdentity = z.looseObject({
  "principalId": z.string().describe(
    "The principal ID of the assigned identity.",
  ).nullish(),
  "clientId": z.string().describe("The client ID of the assigned identity.")
    .nullish(),
});

const ManagedServiceIdentity = z.looseObject({
  "principalId": z.string().describe(
    "The service principal ID of the system assigned identity. This property will only be provided for a system assigned identity.",
  ).nullish(),
  "tenantId": z.string().describe(
    "The tenant ID of the system assigned identity. This property will only be provided for a system assigned identity.",
  ).nullish(),
  "type": z.string().describe(
    "The type of managed identity assigned to this resource.",
  ).nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentity.nullable().nullable(),
  ).describe("The identities assigned to this resource by the user.").nullish(),
});

const ManagedEnvironment = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Name of the Environment.").nullish(),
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
  "properties": ManagedEnvironmentProperties.describe(
    "Managed environment resource specific properties",
  ).nullish(),
  "kind": z.string().describe("Kind of the Environment.").nullish(),
  "identity": ManagedServiceIdentity.describe(
    "The managed service identities assigned to this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": ManagedEnvironmentPropertiesCreate.nullish(),
  "kind": z.string().nullish(),
  "identity": ManagedServiceIdentityCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": ManagedEnvironmentPropertiesUpdate.nullish(),
  "kind": z.string().nullish(),
  "identity": ManagedServiceIdentityUpdate.nullish(),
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
    "Name of the managed-environment (path parameter environmentName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": ManagedEnvironmentPropertiesInput.describe(
    "Managed environment resource specific properties",
  ).nullish(),
  "kind": z.string().describe("Kind of the Environment.").nullish(),
  "identity": ManagedServiceIdentityInput.describe(
    "The managed service identities assigned to this resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.App/managedEnvironments. Registered at `@swamp/azure/app/managed-environment`. */
export const model = {
  type: "@swamp/azure/app/managed-environment",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.19.1",
      description: "Methods added: managedEnvironmentUsagesList",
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
      description: "Microsoft.App/managedEnvironments as last read from Azure",
      schema: ManagedEnvironment,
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
      description: "A managed-environment found by list, named from its ARM ID",
      schema: ManagedEnvironment,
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
        "Create the managed-environment, or converge it to the definition (PUT is idempotent).",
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
        "Get the properties of a Managed Environment used to host container apps.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the managed-environment is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Patches a Managed Environment using JSON Merge Patch",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description:
        "Delete a Managed Environment if it does not have any container apps.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List managed-environment resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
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
    "getAuthToken": {
      description: "Checks if resource name is available.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getAuthToken"],
          "getAuthToken",
          args,
          false,
          "secretResult",
        ),
    },
    "listWorkloadProfileStates": {
      description: "Get all workload Profile States for a Managed Environment.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listWorkloadProfileStates"],
          "listWorkloadProfileStates",
          args,
          false,
        ),
    },
    "checkNameAvailability": {
      description: "Checks if resource name is available.",
      arguments: z.object({
        "nameArg": z.string().describe(
          "The name of the resource for which availability needs to be checked.",
        ).nullish(),
        "type": z.string().describe("The resource type.").nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["checkNameAvailability"],
          "checkNameAvailability",
          args,
          true,
        ),
    },
    "checkMigrationEligibility": {
      description:
        "Checks whether a Managed Environment can be migrated to a target mode.",
      arguments: z.object({
        "targetMode": z.string().describe(
          "The target environment mode to check migration eligibility against.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["checkMigrationEligibility"],
          "checkMigrationEligibility",
          args,
          true,
        ),
    },
    "managedEnvironmentsList": {
      description:
        "List private link resources for a given managed environment.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["managedEnvironmentsList"],
          "managedEnvironmentsList",
          args,
          false,
        ),
    },
    "managedEnvironmentUsagesList": {
      description:
        "Gets the current usage information as well as the limits for environment.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["managedEnvironmentUsagesList"],
          "managedEnvironmentUsagesList",
          args,
          false,
        ),
    },
  },
};
