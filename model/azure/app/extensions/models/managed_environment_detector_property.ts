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

// Auto-generated extension model for @swamp/azure/app/managed-environment-detector-property
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.App/managedEnvironments/detectorProperties.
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
  type ModelContext,
  type OpDescriptor,
  readState,
  type ResourceDescriptor,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.App/managedEnvironments/{environmentName}/detectorProperties/rootApi/",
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
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.App",
    "resourceType": "managedEnvironments/detectorProperties",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.App/managedEnvironments/{environmentName}/detectorProperties/rootApi",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "environmentName": "environmentName",
    },
    "knownApiVersions": [
      "2026-07-01",
      "2026-03-02-preview",
      "2026-01-01",
      "2025-10-02-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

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
  "environmentName": z.string().describe("Path parameter environmentName.")
    .optional(),
});

/** Swamp extension model for Microsoft.App/managedEnvironments/detectorProperties. Registered at `@swamp/azure/app/managed-environment-detector-property`. */
export const model = {
  type: "@swamp/azure/app/managed-environment-detector-property",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description: "Added: subscriptionId, resourceGroupName, environmentName",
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
        "Microsoft.App/managedEnvironments/detectorProperties as last read from Azure",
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
  },
  methods: {
    get: {
      description:
        "Get the properties of a Managed Environment used to host container apps.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the managed-environment-detector-property is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
  },
};
