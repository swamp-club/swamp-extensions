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

// Auto-generated extension model for @swamp/azure/dashboard/grafana
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Dashboard/grafana.
 *
 * The grafana resource type.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Dashboard/grafana/{workspaceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-09-01-preview",
      "2025-08-01",
      "2024-11-01-preview",
      "2024-10-01",
      "2023-10-01-preview",
      "2023-09-01",
      "2022-10-01-preview",
      "2022-08-01",
      "2022-05-01-preview",
      "2021-09-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Dashboard/grafana/{workspaceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-09-01-preview",
      "2025-08-01",
      "2024-11-01-preview",
      "2024-10-01",
      "2023-10-01-preview",
      "2023-09-01",
      "2022-10-01-preview",
      "2022-08-01",
      "2022-05-01-preview",
      "2021-09-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Dashboard/grafana/{workspaceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-09-01-preview",
      "2025-08-01",
      "2024-11-01-preview",
      "2024-10-01",
      "2023-10-01-preview",
      "2023-09-01",
      "2022-10-01-preview",
      "2022-08-01",
      "2022-05-01-preview",
      "2021-09-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Dashboard/grafana/{workspaceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2025-09-01-preview",
      "2025-08-01",
      "2024-11-01-preview",
      "2024-10-01",
      "2023-10-01-preview",
      "2023-09-01",
      "2022-10-01-preview",
      "2022-08-01",
      "2022-05-01-preview",
      "2021-09-01-preview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Dashboard/grafana",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-09-01-preview",
      "2025-08-01",
      "2024-11-01-preview",
      "2024-10-01",
      "2023-10-01-preview",
      "2023-09-01",
      "2022-10-01-preview",
      "2022-08-01",
      "2022-05-01-preview",
      "2021-09-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Dashboard/grafana",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-09-01-preview",
      "2025-08-01",
      "2024-11-01-preview",
      "2024-10-01",
      "2023-10-01-preview",
      "2023-09-01",
      "2022-10-01-preview",
      "2022-08-01",
      "2022-05-01-preview",
      "2021-09-01-preview",
    ],
  },
  "checkEnterpriseDetails": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Dashboard/grafana/{workspaceName}/checkEnterpriseDetails",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-09-01-preview",
      "2025-08-01",
      "2024-11-01-preview",
      "2024-10-01",
      "2023-10-01-preview",
      "2023-09-01",
      "2022-10-01-preview",
    ],
  },
  "fetchAvailablePlugins": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Dashboard/grafana/{workspaceName}/fetchAvailablePlugins",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-09-01-preview",
      "2025-08-01",
      "2024-11-01-preview",
      "2024-10-01",
      "2023-10-01-preview",
      "2023-09-01",
      "2022-10-01-preview",
    ],
  },
  "refresh": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Dashboard/grafana/{workspaceName}/refreshManagedPrivateEndpoints",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2025-09-01-preview",
      "2025-08-01",
      "2024-11-01-preview",
      "2024-10-01",
      "2023-10-01-preview",
      "2023-09-01",
      "2022-10-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Dashboard",
    "resourceType": "grafana",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Dashboard/grafana/{workspaceName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "workspaceName": "name",
    },
    "knownApiVersions": [
      "2025-09-01-preview",
      "2025-08-01",
      "2024-11-01-preview",
      "2024-10-01",
      "2023-10-01-preview",
      "2023-09-01",
      "2022-10-01-preview",
      "2022-08-01",
      "2022-05-01-preview",
      "2021-09-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-08-01",
        null,
      ],
      [
        "properties",
        "2022-08-01",
        null,
      ],
      [
        "properties.publicNetworkAccess",
        "2022-08-01",
        null,
      ],
      [
        "properties.zoneRedundancy",
        "2022-08-01",
        null,
      ],
      [
        "properties.apiKey",
        "2022-08-01",
        null,
      ],
      [
        "properties.creatorCanAdmin",
        "2025-08-01",
        null,
      ],
      [
        "properties.deterministicOutboundIP",
        "2022-08-01",
        null,
      ],
      [
        "properties.autoGeneratedDomainNameLabelScope",
        "2022-08-01",
        null,
      ],
      [
        "properties.grafanaIntegrations",
        "2022-08-01",
        null,
      ],
      [
        "properties.grafanaIntegrations.azureMonitorWorkspaceIntegrations",
        "2022-08-01",
        null,
      ],
      [
        "properties.grafanaIntegrations.azureMonitorWorkspaceIntegrations[].azureMonitorWorkspaceResourceId",
        "2022-08-01",
        null,
      ],
      [
        "properties.enterpriseConfigurations",
        "2023-09-01",
        null,
      ],
      [
        "properties.enterpriseConfigurations.marketplacePlanId",
        "2023-09-01",
        null,
      ],
      [
        "properties.enterpriseConfigurations.marketplaceAutoRenew",
        "2023-09-01",
        null,
      ],
      [
        "properties.grafanaConfigurations",
        "2023-09-01",
        null,
      ],
      [
        "properties.grafanaConfigurations.smtp",
        "2023-09-01",
        null,
      ],
      [
        "properties.grafanaConfigurations.smtp.enabled",
        "2023-09-01",
        null,
      ],
      [
        "properties.grafanaConfigurations.smtp.host",
        "2023-09-01",
        null,
      ],
      [
        "properties.grafanaConfigurations.smtp.user",
        "2023-09-01",
        null,
      ],
      [
        "properties.grafanaConfigurations.smtp.password",
        "2023-09-01",
        null,
      ],
      [
        "properties.grafanaConfigurations.smtp.fromAddress",
        "2023-09-01",
        null,
      ],
      [
        "properties.grafanaConfigurations.smtp.fromName",
        "2023-09-01",
        null,
      ],
      [
        "properties.grafanaConfigurations.smtp.startTLSPolicy",
        "2023-09-01",
        null,
      ],
      [
        "properties.grafanaConfigurations.smtp.skipVerify",
        "2023-09-01",
        null,
      ],
      [
        "properties.grafanaConfigurations.snapshots",
        "2024-10-01",
        null,
      ],
      [
        "properties.grafanaConfigurations.snapshots.externalEnabled",
        "2024-10-01",
        null,
      ],
      [
        "properties.grafanaConfigurations.users",
        "2024-10-01",
        null,
      ],
      [
        "properties.grafanaConfigurations.users.viewersCanEdit",
        "2024-10-01",
        null,
      ],
      [
        "properties.grafanaConfigurations.users.editorsCanAdmin",
        "2025-08-01",
        null,
      ],
      [
        "properties.grafanaConfigurations.security",
        "2024-10-01",
        null,
      ],
      [
        "properties.grafanaConfigurations.security.csrfAlwaysCheck",
        "2024-10-01",
        null,
      ],
      [
        "properties.grafanaConfigurations.unifiedAlertingScreenshots",
        "2025-08-01",
        null,
      ],
      [
        "properties.grafanaConfigurations.unifiedAlertingScreenshots.captureEnabled",
        "2025-08-01",
        null,
      ],
      [
        "properties.grafanaPlugins",
        "2023-09-01",
        null,
      ],
      [
        "properties.grafanaMajorVersion",
        "2023-09-01",
        null,
      ],
      [
        "sku",
        "2022-08-01",
        null,
      ],
      [
        "sku.name",
        "2022-08-01",
        null,
      ],
      [
        "sku.size",
        "2025-08-01",
        null,
      ],
      [
        "tags",
        "2022-08-01",
        null,
      ],
      [
        "location",
        "2022-08-01",
        null,
      ],
      [
        "identity",
        "2022-08-01",
        null,
      ],
      [
        "identity.type",
        "2022-08-01",
        null,
      ],
      [
        "identity.userAssignedIdentities",
        "2022-08-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const AzureMonitorWorkspaceIntegrationInput = z.object({
  "azureMonitorWorkspaceResourceId": z.string().describe(
    "The resource Id of the connected Azure Monitor Workspace.",
  ).nullish(),
});

const GrafanaIntegrationsInput = z.object({
  "azureMonitorWorkspaceIntegrations": z.array(
    AzureMonitorWorkspaceIntegrationInput,
  ).nullish(),
});

const EnterpriseConfigurationsInput = z.object({
  "marketplacePlanId": z.string().describe(
    "The Plan Id of the Azure Marketplace subscription for the Enterprise plugins",
  ).nullish(),
  "marketplaceAutoRenew": z.string().describe(
    "The AutoRenew setting of the Enterprise subscription Known values: Disabled, Enabled.",
  ).nullish(),
});

const SmtpInput = z.object({
  "enabled": z.boolean().describe(
    "Enable this to allow Grafana to send email. Default is false",
  ).nullish(),
  "host": z.string().describe(
    "SMTP server hostname with port, e.g. test.email.net:587",
  ).nullish(),
  "user": z.string().describe("User of SMTP auth").nullish(),
  "password": z.string().meta({ sensitive: true }).describe(
    "Password of SMTP auth. If the password contains # or ;, then you have to wrap it with triple quotes",
  ).nullish(),
  "fromAddress": z.string().describe(
    "Address used when sending out emails\nhttps://pkg.go.dev/net/mail#Address",
  ).nullish(),
  "fromName": z.string().describe(
    'Name to be used when sending out emails. Default is "Azure Managed Grafana Notification"\nhttps://pkg.go.dev/net/mail#Address',
  ).nullish(),
  "startTLSPolicy": z.string().describe(
    "The StartTLSPolicy setting of the SMTP configuration\nhttps://pkg.go.dev/github.com/go-mail/mail#StartTLSPolicy Known values: OpportunisticStartTLS, MandatoryStartTLS, NoStartTLS.",
  ).nullish(),
  "skipVerify": z.boolean().describe(
    "Verify SSL for SMTP server. Default is false\nhttps://pkg.go.dev/crypto/tls#Config",
  ).nullish(),
});

const SnapshotsInput = z.object({
  "externalEnabled": z.boolean().describe(
    "Set to false to disable external snapshot publish endpoint",
  ).nullish(),
});

const UsersInput = z.object({
  "viewersCanEdit": z.boolean().describe(
    "Set to true so viewers can access and use explore and perform temporary edits on panels in dashboards they have access to. They cannot save their changes.",
  ).nullish(),
  "editorsCanAdmin": z.boolean().describe(
    "Set to true so editors can administrate dashboards, folders and teams they create.",
  ).nullish(),
});

const SecurityInput = z.object({
  "csrfAlwaysCheck": z.boolean().describe(
    "Set to true to execute the CSRF check even if the login cookie is not in a request (default false).",
  ).nullish(),
});

const UnifiedAlertingScreenshotsInput = z.object({
  "captureEnabled": z.boolean().describe(
    "Set to false to disable capture screenshot in Unified Alert due to performance issue.",
  ).nullish(),
});

const GrafanaConfigurationsInput = z.object({
  "smtp": SmtpInput.describe(
    "Email server settings.\nhttps://grafana.com/docs/grafana/v9.0/setup-grafana/configure-grafana/#smtp",
  ).nullish(),
  "snapshots": SnapshotsInput.describe("Grafana Snapshots settings").nullish(),
  "users": UsersInput.describe("Grafana users settings").nullish(),
  "security": SecurityInput.describe("Grafana security settings").nullish(),
  "unifiedAlertingScreenshots": UnifiedAlertingScreenshotsInput.describe(
    "Grafana Unified Alerting Screenshots settings",
  ).nullish(),
});

const GrafanaPluginInput = z.object({});

const ManagedGrafanaPropertiesInput = z.object({
  "publicNetworkAccess": z.string().describe(
    "Indicate the state for enable or disable traffic over the public interface. Known values: Enabled, Disabled.",
  ).nullish(),
  "zoneRedundancy": z.string().describe(
    "The zone redundancy setting of the Grafana instance. Known values: Disabled, Enabled.",
  ).nullish(),
  "apiKey": z.string().describe(
    "The api key setting of the Grafana instance. Known values: Disabled, Enabled.",
  ).nullish(),
  "creatorCanAdmin": z.string().describe(
    "The creator will have admin access for the Grafana instance. Known values: Disabled, Enabled.",
  ).nullish(),
  "deterministicOutboundIP": z.string().describe(
    "Whether a Grafana instance uses deterministic outbound IPs. Known values: Disabled, Enabled.",
  ).nullish(),
  "autoGeneratedDomainNameLabelScope": z.string().describe(
    "Scope for dns deterministic name hash calculation. Known values: TenantReuse. Set at create; cannot change.",
  ).nullish(),
  "grafanaIntegrations": GrafanaIntegrationsInput.describe(
    "GrafanaIntegrations is a bundled observability experience (e.g. pre-configured data source, tailored Grafana dashboards, alerting defaults) for common monitoring scenarios.",
  ).nullish(),
  "enterpriseConfigurations": EnterpriseConfigurationsInput.describe(
    "Enterprise settings of a Grafana instance",
  ).nullish(),
  "grafanaConfigurations": GrafanaConfigurationsInput.describe(
    "Server configurations of a Grafana instance",
  ).nullish(),
  "grafanaPlugins": z.record(z.string(), GrafanaPluginInput.nullable())
    .describe(
      "Installed plugin list of the Grafana instance. Key is plugin id, value is plugin definition.",
    ).nullish(),
  "grafanaMajorVersion": z.string().describe(
    "The major Grafana software version to target.",
  ).nullish(),
});

const ResourceSkuInput = z.object({
  "name": z.string().describe("The name of the SKU."),
  "size": z.string().describe(
    "Specifies the capacity tier of the Grafana instance. Known values: X1, X2.",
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

const AzureMonitorWorkspaceIntegrationCreate: z.ZodType = z.object({
  "azureMonitorWorkspaceResourceId": z.string().nullish(),
});

const GrafanaIntegrationsCreate: z.ZodType = z.object({
  "azureMonitorWorkspaceIntegrations": z.array(
    AzureMonitorWorkspaceIntegrationCreate,
  ).nullish(),
});

const EnterpriseConfigurationsCreate: z.ZodType = z.object({
  "marketplacePlanId": z.string().nullish(),
  "marketplaceAutoRenew": z.string().nullish(),
});

const SmtpCreate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
  "host": z.string().nullish(),
  "user": z.string().nullish(),
  "password": z.string().nullish(),
  "fromAddress": z.string().nullish(),
  "fromName": z.string().nullish(),
  "startTLSPolicy": z.string().nullish(),
  "skipVerify": z.boolean().nullish(),
});

const SnapshotsCreate: z.ZodType = z.object({
  "externalEnabled": z.boolean().nullish(),
});

const UsersCreate: z.ZodType = z.object({
  "viewersCanEdit": z.boolean().nullish(),
  "editorsCanAdmin": z.boolean().nullish(),
});

const SecurityCreate: z.ZodType = z.object({
  "csrfAlwaysCheck": z.boolean().nullish(),
});

const UnifiedAlertingScreenshotsCreate: z.ZodType = z.object({
  "captureEnabled": z.boolean().nullish(),
});

const GrafanaConfigurationsCreate: z.ZodType = z.object({
  "smtp": SmtpCreate.nullish(),
  "snapshots": SnapshotsCreate.nullish(),
  "users": UsersCreate.nullish(),
  "security": SecurityCreate.nullish(),
  "unifiedAlertingScreenshots": UnifiedAlertingScreenshotsCreate.nullish(),
});

const GrafanaPluginCreate: z.ZodType = z.object({});

const ManagedGrafanaPropertiesCreate: z.ZodType = z.object({
  "publicNetworkAccess": z.string().nullish(),
  "zoneRedundancy": z.string().nullish(),
  "apiKey": z.string().nullish(),
  "creatorCanAdmin": z.string().nullish(),
  "deterministicOutboundIP": z.string().nullish(),
  "autoGeneratedDomainNameLabelScope": z.string().nullish(),
  "grafanaIntegrations": GrafanaIntegrationsCreate.nullish(),
  "enterpriseConfigurations": EnterpriseConfigurationsCreate.nullish(),
  "grafanaConfigurations": GrafanaConfigurationsCreate.nullish(),
  "grafanaPlugins": z.record(z.string(), GrafanaPluginCreate.nullable())
    .nullish(),
  "grafanaMajorVersion": z.string().nullish(),
});

const ResourceSkuCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "size": z.string().nullish(),
});

const UserAssignedIdentityCreate: z.ZodType = z.object({});

const ManagedServiceIdentityCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityCreate.nullable().nullable(),
  ).nullish(),
});

const ResourceSkuUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "size": z.string().nullish(),
});

const UserAssignedIdentityUpdate: z.ZodType = z.object({});

const ManagedServiceIdentityUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityUpdate.nullable().nullable(),
  ).nullish(),
});

const AzureMonitorWorkspaceIntegrationUpdate: z.ZodType = z.object({
  "azureMonitorWorkspaceResourceId": z.string().nullish(),
});

const GrafanaIntegrationsUpdate: z.ZodType = z.object({
  "azureMonitorWorkspaceIntegrations": z.array(
    AzureMonitorWorkspaceIntegrationUpdate,
  ).nullish(),
});

const EnterpriseConfigurationsUpdate: z.ZodType = z.object({
  "marketplacePlanId": z.string().nullish(),
  "marketplaceAutoRenew": z.string().nullish(),
});

const SmtpUpdate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
  "host": z.string().nullish(),
  "user": z.string().nullish(),
  "password": z.string().nullish(),
  "fromAddress": z.string().nullish(),
  "fromName": z.string().nullish(),
  "startTLSPolicy": z.string().nullish(),
  "skipVerify": z.boolean().nullish(),
});

const SnapshotsUpdate: z.ZodType = z.object({
  "externalEnabled": z.boolean().nullish(),
});

const UsersUpdate: z.ZodType = z.object({
  "viewersCanEdit": z.boolean().nullish(),
  "editorsCanAdmin": z.boolean().nullish(),
});

const SecurityUpdate: z.ZodType = z.object({
  "csrfAlwaysCheck": z.boolean().nullish(),
});

const UnifiedAlertingScreenshotsUpdate: z.ZodType = z.object({
  "captureEnabled": z.boolean().nullish(),
});

const GrafanaConfigurationsUpdate: z.ZodType = z.object({
  "smtp": SmtpUpdate.nullish(),
  "snapshots": SnapshotsUpdate.nullish(),
  "users": UsersUpdate.nullish(),
  "security": SecurityUpdate.nullish(),
  "unifiedAlertingScreenshots": UnifiedAlertingScreenshotsUpdate.nullish(),
});

const GrafanaPluginUpdate: z.ZodType = z.object({});

const ManagedGrafanaPropertiesUpdateParametersUpdate: z.ZodType = z.object({
  "zoneRedundancy": z.string().nullish(),
  "apiKey": z.string().nullish(),
  "creatorCanAdmin": z.string().nullish(),
  "deterministicOutboundIP": z.string().nullish(),
  "publicNetworkAccess": z.string().nullish(),
  "grafanaIntegrations": GrafanaIntegrationsUpdate.nullish(),
  "enterpriseConfigurations": EnterpriseConfigurationsUpdate.nullish(),
  "grafanaConfigurations": GrafanaConfigurationsUpdate.nullish(),
  "grafanaPlugins": z.record(z.string(), GrafanaPluginUpdate.nullable())
    .nullish(),
  "grafanaMajorVersion": z.string().nullish(),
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

const PrivateEndpoint = z.looseObject({
  "id": z.string().describe("The resource identifier of the private endpoint")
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
  "privateEndpoint": PrivateEndpoint.describe(
    "The resource of private end point.",
  ).nullish(),
  "privateLinkServiceConnectionState": PrivateLinkServiceConnectionState
    .describe(
      "A collection of information about the state of the connection between service consumer and provider.",
    ).nullish(),
  "groupIds": z.array(z.string()).describe(
    "The private endpoint connection group ids.",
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
    "The private endpoint connection name of Azure Managed Grafana.",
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

const AzureMonitorWorkspaceIntegration = z.looseObject({
  "azureMonitorWorkspaceResourceId": z.string().describe(
    "The resource Id of the connected Azure Monitor Workspace.",
  ).nullish(),
});

const GrafanaIntegrations = z.looseObject({
  "azureMonitorWorkspaceIntegrations": z.array(AzureMonitorWorkspaceIntegration)
    .nullish(),
});

const EnterpriseConfigurations = z.looseObject({
  "marketplacePlanId": z.string().describe(
    "The Plan Id of the Azure Marketplace subscription for the Enterprise plugins",
  ).nullish(),
  "marketplaceAutoRenew": z.string().describe(
    "The AutoRenew setting of the Enterprise subscription",
  ).nullish(),
});

const Smtp = z.looseObject({
  "enabled": z.boolean().describe(
    "Enable this to allow Grafana to send email. Default is false",
  ).nullish(),
  "host": z.string().describe(
    "SMTP server hostname with port, e.g. test.email.net:587",
  ).nullish(),
  "user": z.string().describe("User of SMTP auth").nullish(),
  "password": z.string().meta({ sensitive: true }).describe(
    "Password of SMTP auth. If the password contains # or ;, then you have to wrap it with triple quotes",
  ).nullish(),
  "fromAddress": z.string().describe(
    "Address used when sending out emails\nhttps://pkg.go.dev/net/mail#Address",
  ).nullish(),
  "fromName": z.string().describe(
    'Name to be used when sending out emails. Default is "Azure Managed Grafana Notification"\nhttps://pkg.go.dev/net/mail#Address',
  ).nullish(),
  "startTLSPolicy": z.string().describe(
    "The StartTLSPolicy setting of the SMTP configuration\nhttps://pkg.go.dev/github.com/go-mail/mail#StartTLSPolicy",
  ).nullish(),
  "skipVerify": z.boolean().describe(
    "Verify SSL for SMTP server. Default is false\nhttps://pkg.go.dev/crypto/tls#Config",
  ).nullish(),
});

const Snapshots = z.looseObject({
  "externalEnabled": z.boolean().describe(
    "Set to false to disable external snapshot publish endpoint",
  ).nullish(),
});

const Users = z.looseObject({
  "viewersCanEdit": z.boolean().describe(
    "Set to true so viewers can access and use explore and perform temporary edits on panels in dashboards they have access to. They cannot save their changes.",
  ).nullish(),
  "editorsCanAdmin": z.boolean().describe(
    "Set to true so editors can administrate dashboards, folders and teams they create.",
  ).nullish(),
});

const Security = z.looseObject({
  "csrfAlwaysCheck": z.boolean().describe(
    "Set to true to execute the CSRF check even if the login cookie is not in a request (default false).",
  ).nullish(),
});

const UnifiedAlertingScreenshots = z.looseObject({
  "captureEnabled": z.boolean().describe(
    "Set to false to disable capture screenshot in Unified Alert due to performance issue.",
  ).nullish(),
});

const GrafanaConfigurations = z.looseObject({
  "smtp": Smtp.describe(
    "Email server settings.\nhttps://grafana.com/docs/grafana/v9.0/setup-grafana/configure-grafana/#smtp",
  ).nullish(),
  "snapshots": Snapshots.describe("Grafana Snapshots settings").nullish(),
  "users": Users.describe("Grafana users settings").nullish(),
  "security": Security.describe("Grafana security settings").nullish(),
  "unifiedAlertingScreenshots": UnifiedAlertingScreenshots.describe(
    "Grafana Unified Alerting Screenshots settings",
  ).nullish(),
});

const GrafanaPlugin = z.looseObject({
  "pluginId": z.string().describe("Grafana plugin id").nullish(),
});

const ManagedGrafanaProperties = z.looseObject({
  "provisioningState": z.string().describe(
    "Provisioning state of the resource.",
  ).nullish(),
  "grafanaVersion": z.string().describe("The Grafana software version.")
    .nullish(),
  "endpoint": z.string().describe("The endpoint of the Grafana instance.")
    .nullish(),
  "publicNetworkAccess": z.string().describe(
    "Indicate the state for enable or disable traffic over the public interface.",
  ).nullish(),
  "zoneRedundancy": z.string().describe(
    "The zone redundancy setting of the Grafana instance.",
  ).nullish(),
  "apiKey": z.string().describe("The api key setting of the Grafana instance.")
    .nullish(),
  "creatorCanAdmin": z.string().describe(
    "The creator will have admin access for the Grafana instance.",
  ).nullish(),
  "deterministicOutboundIP": z.string().describe(
    "Whether a Grafana instance uses deterministic outbound IPs.",
  ).nullish(),
  "outboundIPs": z.array(z.string()).describe(
    "List of outbound IPs if deterministicOutboundIP is enabled.",
  ).nullish(),
  "privateEndpointConnections": z.array(PrivateEndpointConnection).describe(
    "The private endpoint connections of the Grafana instance.",
  ).nullish(),
  "autoGeneratedDomainNameLabelScope": z.string().describe(
    "Scope for dns deterministic name hash calculation.",
  ).nullish(),
  "grafanaIntegrations": GrafanaIntegrations.describe(
    "GrafanaIntegrations is a bundled observability experience (e.g. pre-configured data source, tailored Grafana dashboards, alerting defaults) for common monitoring scenarios.",
  ).nullish(),
  "enterpriseConfigurations": EnterpriseConfigurations.describe(
    "Enterprise settings of a Grafana instance",
  ).nullish(),
  "grafanaConfigurations": GrafanaConfigurations.describe(
    "Server configurations of a Grafana instance",
  ).nullish(),
  "grafanaPlugins": z.record(z.string(), GrafanaPlugin.nullable()).describe(
    "Installed plugin list of the Grafana instance. Key is plugin id, value is plugin definition.",
  ).nullish(),
  "grafanaMajorVersion": z.string().describe(
    "The major Grafana software version to target.",
  ).nullish(),
});

const ResourceSku = z.looseObject({
  "name": z.string().describe("The name of the SKU.").nullish(),
  "size": z.string().describe(
    "Specifies the capacity tier of the Grafana instance.",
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

const ManagedGrafana = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The workspace name of Azure Managed Grafana.")
    .nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": ManagedGrafanaProperties.describe(
    "Properties specific to the grafana resource.",
  ).nullish(),
  "sku": ResourceSku.describe("The Sku of the grafana resource.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe("The geo-location where the resource lives")
    .nullish(),
  "identity": ManagedServiceIdentity.describe(
    "The managed service identities assigned to this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": ManagedGrafanaPropertiesCreate.nullish(),
  "sku": ResourceSkuCreate.nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "identity": ManagedServiceIdentityCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "sku": ResourceSkuUpdate.nullish(),
  "identity": ManagedServiceIdentityUpdate.nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": ManagedGrafanaPropertiesUpdateParametersUpdate.nullish(),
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
    "Name of the grafana (path parameter workspaceName).",
  ).optional(),
  "properties": z.object({
    "publicNetworkAccess": z.string().describe(
      "Indicate the state for enable or disable traffic over the public interface. Known values: Enabled, Disabled.",
    ).nullish(),
    "zoneRedundancy": z.string().describe(
      "The zone redundancy setting of the Grafana instance. Known values: Disabled, Enabled.",
    ).nullish(),
    "apiKey": z.string().describe(
      "The api key setting of the Grafana instance. Known values: Disabled, Enabled.",
    ).nullish(),
    "creatorCanAdmin": z.string().describe(
      "The creator will have admin access for the Grafana instance. Known values: Disabled, Enabled.",
    ).nullish(),
    "deterministicOutboundIP": z.string().describe(
      "Whether a Grafana instance uses deterministic outbound IPs. Known values: Disabled, Enabled.",
    ).nullish(),
    "autoGeneratedDomainNameLabelScope": z.string().describe(
      "Scope for dns deterministic name hash calculation. Known values: TenantReuse. Set at create; cannot change.",
    ).nullish(),
    "grafanaIntegrations": GrafanaIntegrationsInput.describe(
      "GrafanaIntegrations is a bundled observability experience (e.g. pre-configured data source, tailored Grafana dashboards, alerting defaults) for common monitoring scenarios.",
    ).nullish(),
    "enterpriseConfigurations": EnterpriseConfigurationsInput.describe(
      "Enterprise settings of a Grafana instance",
    ).nullish(),
    "grafanaConfigurations": GrafanaConfigurationsInput.describe(
      "Server configurations of a Grafana instance",
    ).nullish(),
    "grafanaPlugins": z.record(z.string(), GrafanaPluginInput.nullable())
      .describe(
        "Installed plugin list of the Grafana instance. Key is plugin id, value is plugin definition.",
      ).nullish(),
    "grafanaMajorVersion": z.string().describe(
      "The major Grafana software version to target.",
    ).nullish(),
  }).describe("Properties specific to the grafana resource.").nullish(),
  "sku": ResourceSkuInput.describe("The Sku of the grafana resource.")
    .nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "identity": ManagedServiceIdentityInput.describe(
    "The managed service identities assigned to this resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Dashboard/grafana. Registered at `@swamp/azure/dashboard/grafana`. */
export const model = {
  type: "@swamp/azure/dashboard/grafana",
  version: "2026.12.17.1",
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description: "Microsoft.Dashboard/grafana as last read from Azure",
      schema: ManagedGrafana,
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
      description: "A grafana found by list, named from its ARM ID",
      schema: ManagedGrafana,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the grafana, or converge it to the definition (PUT is idempotent).",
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
        "Get the properties of a specific workspace for Grafana resource.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the grafana is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update a workspace for Grafana resource.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete a workspace for Grafana resource.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List grafana resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, list.",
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
    "checkEnterpriseDetails": {
      description: "Retrieve enterprise add-on details information",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["checkEnterpriseDetails"],
          "checkEnterpriseDetails",
          args,
          true,
        ),
    },
    "fetchAvailablePlugins": {
      description: "A synchronous resource action.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["fetchAvailablePlugins"],
          "fetchAvailablePlugins",
          args,
          true,
        ),
    },
    "refresh": {
      description:
        "Refresh and sync managed private endpoints of a grafana resource to latest state.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["refresh"], "refresh", args, true),
    },
  },
};
