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

// Auto-generated extension model for @swamp/azure/app/agent
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.App/agents.
 *
 * Site Reliability Engineer (SRE) Agent resource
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.App/agents/{agentName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01",
      "2026-01-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.App/agents/{agentName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01",
      "2026-01-01",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.App/agents/{agentName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01",
      "2026-01-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.App/agents/{agentName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-07-01",
      "2026-01-01",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.App/agents",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01",
      "2026-01-01",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path": "/subscriptions/{subscriptionId}/providers/Microsoft.App/agents",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01",
      "2026-01-01",
    ],
  },
  "start": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.App/agents/{agentName}/start",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01",
      "2026-01-01",
    ],
  },
  "stop": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.App/agents/{agentName}/stop",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01",
      "2026-01-01",
    ],
  },
  "listWithSecretsByAgentV1": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.App/agents/{agentName}/listConnectorsWithSecrets",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01",
      "2026-01-01",
    ],
  },
  "listWithSecretsByAgent": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.App/agents/{agentName}/listConnectorsWithSecrets",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01",
      "2026-01-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.App",
    "resourceType": "agents",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.App/agents/{agentName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "agentName": "name",
    },
    "knownApiVersions": [
      "2026-07-01",
      "2026-01-01",
    ],
    "fieldVersions": [
      [
        "properties.vnetConfiguration",
        "2026-07-01",
        null,
      ],
      [
        "properties.sandboxConfiguration",
        "2026-07-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const KnowledgeGraphConfigurationInput = z.object({
  "identity": z.string().describe(
    "The identity used to access the knowledge graph",
  ).nullish(),
  "managedResources": z.array(z.string()).describe(
    "The list of resources managed by agent",
  ).nullish(),
});

const ActionConfigurationInput = z.object({
  "identity": z.string().describe("The identity used by the action").nullish(),
  "mode": z.string().describe(
    "The mode of the action Known values: Autonomous, Review, ReadOnly.",
  ).nullish(),
  "accessLevel": z.string().describe(
    "The access level of the action Known values: Low, High.",
  ).nullish(),
});

const ApplicationInsightsConfigurationInput = z.object({
  "appId": z.string().describe(
    "The Application ID for the Application Insights resource",
  ).nullish(),
  "connectionString": z.string().meta({ sensitive: true }).describe(
    "The connection string supplied when creating or updating the Application Insights configuration.",
  ).nullish(),
});

const LogConfigurationInput = z.object({
  "applicationInsightsConfiguration": ApplicationInsightsConfigurationInput
    .describe("Application Insights Configuration").nullish(),
});

const IncidentManagementConfigurationInput = z.object({
  "type": z.string().describe("The type of incident management system")
    .nullish(),
  "connectionName": z.string().describe("The name of the connection").nullish(),
  "connectionUrl": z.string().describe("The URL of the connection").nullish(),
  "connectionKey": z.string().meta({ sensitive: true }).describe(
    "The key supplied when creating or updating the connection.",
  ).nullish(),
  "oboUser": z.string().describe("The user for the connection").nullish(),
});

const AgentIdentityInput = z.object({
  "initialSponsorGroupId": z.string().describe(
    "Initial sponsor group ID (required for agent identity)",
  ),
});

const DefaultModelInput = z.object({
  "provider": z.string().describe(
    "AI provider name (e.g., MicrosoftFoundry, Anthropic)",
  ).nullish(),
  "name": z.string().describe(
    "Model name (e.g., gpt-5, claude-opus-4-5, claude-sonnet-4-5)",
  ).nullish(),
});

const VnetConfigurationInput = z.object({
  "subnetResourceId": z.string().describe(
    "Azure resource ID of the subnet used with AzureVNet egress mode.\nIn PATCH, omission preserves the subnet and JSON merge-patch null clears it.\nSetting or replacing a subnet requires the resulting egress mode to be AzureVNet.\nWhen clearing the subnet, also update sandbox egress in the same PATCH request so the resulting mode is not AzureVNet.\nThe detach example explicitly selects Limited.",
  ).nullish(),
});

const SandboxHttpProxyConfigurationInput = z.object({
  "httpUrl": z.string().describe(
    "Optional proxy endpoint used for HTTP destinations. When set, it must be the same proxy origin as httpsUrl;\ndifferent HTTP and HTTPS proxies are not supported.\nThe value must be an absolute http:// origin with a host. Credentials, paths other than '/', query strings,\nfragments, and ports 0, 80, and 443 are not supported.\nIn PATCH, omission preserves the endpoint and JSON merge-patch null clears it.",
  ).nullish(),
  "httpsUrl": z.string().describe(
    "Proxy endpoint used for HTTPS destinations and CONNECT tunneling. Required whenever a proxy configuration is stored.\nThe proxy URL itself must use http:// for CONNECT tunneling and must be an origin with a host.\nCredentials, paths other than '/', query strings, fragments, and ports 0, 80, and 443 are not supported.\nIn PATCH, omission preserves the endpoint.",
  ).nullish(),
  "noProxy": z.array(z.string()).describe(
    "Additional destinations that bypass the forward proxy.\nEntries can be DNS hostnames, leading-dot or '*.' suffix patterns, or exact IPv4 addresses.\nCIDR blocks, IPv6 addresses, ports, empty entries, and a bare '*' are invalid.\nIn PATCH, omission preserves the list, a supplied array replaces it, and JSON merge-patch null clears it.",
  ).nullish(),
});

const SandboxEgressConfigurationInput = z.object({
  "mode": z.string().describe(
    "Sandbox egress mode. AzureVNet requires a subnet, and a configured subnet requires AzureVNet.\nIn PATCH, omission preserves the mode and JSON merge-patch null clears it.\nClearing the mode is invalid while a subnet remains configured.\nNo unconditional default applies. Known values: Unrestricted, Limited, AzureVNet.",
  ).nullish(),
  "allowHttpMcpServerNetworkAccess": z.boolean().describe(
    "Whether remote HTTP MCP servers can use the managed network path.\nIn PATCH, omission preserves the setting and JSON merge-patch null clears it.",
  ).nullish(),
  "allowedHosts": z.array(z.string()).describe(
    "Additional hostnames allowed on the managed network path.\nEntries are DNS hostnames or leading wildcard patterns such as '*.example.com'; a bare '*' is invalid.\nEach entry has at most 253 characters and each DNS label at most 63 characters.\nWildcard patterns must contain at least two labels after '*.'.\nIn PATCH, omission preserves the list, a supplied array replaces it, and JSON merge-patch null clears it.",
  ).nullish(),
  "allowedRegistries": z.array(z.string()).describe(
    "Package registry identifiers allowed on the managed network path. Values are matched without regard to case.\nKnown values are 'pypi', 'npmjs', 'nuget-org' and 'ubuntu'. The service validates the values.\nIn PATCH, omission preserves the list, a supplied array replaces it, and JSON merge-patch null clears it.",
  ).nullish(),
  "allowedCodeRepositories": z.array(z.string()).describe(
    "Code repository provider identifiers allowed on the managed network path. Values are matched case-sensitively.\nKnown values are 'Github', 'GithubEnterprise', 'AzureDevOps' and 'GitLab'. The service validates the values.\nIn PATCH, omission preserves the list, a supplied array replaces it, and JSON merge-patch null clears it.",
  ).nullish(),
  "httpProxy": SandboxHttpProxyConfigurationInput.describe(
    "Forward-proxy configuration for sandbox outbound requests.\nUsed only when forward-proxy support is enabled for the Agent and the egress mode is AzureVNet.\nSupplying this configuration does not enable forward-proxy support.\nIn PATCH, omission preserves the configuration, JSON merge-patch null clears it, and a supplied object merges its members.\nThe resulting proxy configuration must include httpsUrl.",
  ).nullish(),
});

const SandboxPackageSpecInput = z.object({
  "name": z.string().describe(
    "Package name, optionally including a scope or namespace prefix.",
  ),
  "version": z.string().describe(
    "Optional package version or version constraint. Omit it to leave the version unspecified.",
  ).nullish(),
  "packageManager": z.string().describe(
    "Package manager used to install the package. Values are case-sensitive. Known values: pip, npm, nuget.",
  ),
});

const SandboxConfigurationInput = z.object({
  "egress": SandboxEgressConfigurationInput.describe(
    "Sandbox egress configuration. In PATCH, omission preserves egress and JSON merge-patch null clears it.\nClearing egress is invalid while a subnet remains configured.",
  ).nullish(),
  "packages": z.array(SandboxPackageSpecInput).describe(
    "Packages to preinstall in the sandbox. In PATCH, omission preserves the package list.\nA supplied array replaces the entire list; JSON merge-patch null clears it. An empty array selects no packages.\nEach supplied package must include its name and package manager.",
  ).nullish(),
});

const AgentPropertiesInput = z.object({
  "knowledgeGraphConfiguration": KnowledgeGraphConfigurationInput.describe(
    "Knowledge graph configuration for agent",
  ).nullish(),
  "actionConfiguration": ActionConfigurationInput.describe(
    "Configuration for action",
  ).nullish(),
  "logConfiguration": LogConfigurationInput.describe("Log configurations")
    .nullish(),
  "incidentManagementConfiguration": IncidentManagementConfigurationInput
    .describe("Incident management configurations").nullish(),
  "upgradeChannel": z.string().describe(
    "The upgrade channel of the agent Known values: Preview, Stable.",
  ).nullish(),
  "agentIdentity": AgentIdentityInput.describe(
    "Agent identity configuration for accessing resources",
  ).nullish(),
  "defaultModel": DefaultModelInput.describe(
    "Default AI model configuration for the agent",
  ).nullish(),
  "vnetConfiguration": VnetConfigurationInput.describe(
    "Desired virtual network configuration. A subnet and AzureVNet egress mode must be configured together.\nUse PATCH for selective updates. Omitting networking settings from PUT can clear them or fail validation.",
  ).nullish(),
  "sandboxConfiguration": SandboxConfigurationInput.describe(
    "Desired sandbox configuration. PUT represents the complete desired configuration and does not preserve an existing\nvalue when this property is omitted.\nUse PATCH to preserve the stored configuration while updating other properties.",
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

const KnowledgeGraphConfigurationCreate: z.ZodType = z.object({
  "identity": z.string().nullish(),
  "managedResources": z.array(z.string()).nullish(),
});

const ActionConfigurationCreate: z.ZodType = z.object({
  "identity": z.string().nullish(),
  "mode": z.string().nullish(),
  "accessLevel": z.string().nullish(),
});

const ApplicationInsightsConfigurationCreate: z.ZodType = z.object({
  "appId": z.string().nullish(),
  "connectionString": z.string().nullish(),
});

const LogConfigurationCreate: z.ZodType = z.object({
  "applicationInsightsConfiguration": ApplicationInsightsConfigurationCreate
    .nullish(),
});

const IncidentManagementConfigurationCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "connectionName": z.string().nullish(),
  "connectionUrl": z.string().nullish(),
  "connectionKey": z.string().nullish(),
  "oboUser": z.string().nullish(),
});

const AgentIdentityCreate: z.ZodType = z.object({
  "initialSponsorGroupId": z.string().nullish(),
});

const DefaultModelCreate: z.ZodType = z.object({
  "provider": z.string().nullish(),
  "name": z.string().nullish(),
});

const VnetConfigurationCreate: z.ZodType = z.object({
  "subnetResourceId": z.string().nullish(),
});

const SandboxHttpProxyConfigurationCreate: z.ZodType = z.object({
  "httpUrl": z.string().nullish(),
  "httpsUrl": z.string().nullish(),
  "noProxy": z.array(z.string()).nullish(),
});

const SandboxEgressConfigurationCreate: z.ZodType = z.object({
  "mode": z.string().nullish(),
  "allowHttpMcpServerNetworkAccess": z.boolean().nullish(),
  "allowedHosts": z.array(z.string()).nullish(),
  "allowedRegistries": z.array(z.string()).nullish(),
  "allowedCodeRepositories": z.array(z.string()).nullish(),
  "httpProxy": SandboxHttpProxyConfigurationCreate.nullish(),
});

const SandboxPackageSpecCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "version": z.string().nullish(),
  "packageManager": z.string().nullish(),
});

const SandboxConfigurationCreate: z.ZodType = z.object({
  "egress": SandboxEgressConfigurationCreate.nullish(),
  "packages": z.array(SandboxPackageSpecCreate).nullish(),
});

const AgentPropertiesCreate: z.ZodType = z.object({
  "knowledgeGraphConfiguration": KnowledgeGraphConfigurationCreate.nullish(),
  "actionConfiguration": ActionConfigurationCreate.nullish(),
  "logConfiguration": LogConfigurationCreate.nullish(),
  "incidentManagementConfiguration": IncidentManagementConfigurationCreate
    .nullish(),
  "upgradeChannel": z.string().nullish(),
  "agentIdentity": AgentIdentityCreate.nullish(),
  "defaultModel": DefaultModelCreate.nullish(),
  "vnetConfiguration": VnetConfigurationCreate.nullish(),
  "sandboxConfiguration": SandboxConfigurationCreate.nullish(),
});

const UserAssignedIdentityCreate: z.ZodType = z.object({});

const ManagedServiceIdentityCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityCreate.nullable().nullable(),
  ).nullish(),
});

const UserAssignedIdentityUpdate: z.ZodType = z.object({});

const ManagedServiceIdentityUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityUpdate.nullable().nullable(),
  ).nullish(),
});

const KnowledgeGraphConfigurationUpdate: z.ZodType = z.object({
  "identity": z.string().nullish(),
  "managedResources": z.array(z.string()).nullish(),
});

const ActionConfigurationUpdate: z.ZodType = z.object({
  "identity": z.string().nullish(),
  "mode": z.string().nullish(),
  "accessLevel": z.string().nullish(),
});

const ApplicationInsightsConfigurationUpdate: z.ZodType = z.object({
  "appId": z.string().nullish(),
  "connectionString": z.string().nullish(),
});

const LogConfigurationUpdate: z.ZodType = z.object({
  "applicationInsightsConfiguration": ApplicationInsightsConfigurationUpdate
    .nullish(),
});

const IncidentManagementConfigurationUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "connectionName": z.string().nullish(),
  "connectionUrl": z.string().nullish(),
  "connectionKey": z.string().nullish(),
  "oboUser": z.string().nullish(),
});

const AgentIdentityPatchUpdate: z.ZodType = z.object({
  "initialSponsorGroupId": z.string().nullish(),
});

const DefaultModelUpdate: z.ZodType = z.object({
  "provider": z.string().nullish(),
  "name": z.string().nullish(),
});

const VnetConfigurationUpdate: z.ZodType = z.object({
  "subnetResourceId": z.string().nullish(),
});

const SandboxHttpProxyConfigurationUpdate: z.ZodType = z.object({
  "httpUrl": z.string().nullish(),
  "httpsUrl": z.string().nullish(),
  "noProxy": z.array(z.string()).nullish(),
});

const SandboxEgressConfigurationUpdate: z.ZodType = z.object({
  "mode": z.string().nullish(),
  "allowHttpMcpServerNetworkAccess": z.boolean().nullish(),
  "allowedHosts": z.array(z.string()).nullish(),
  "allowedRegistries": z.array(z.string()).nullish(),
  "allowedCodeRepositories": z.array(z.string()).nullish(),
  "httpProxy": SandboxHttpProxyConfigurationUpdate.nullish(),
});

const SandboxPackageSpecUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "version": z.string().nullish(),
  "packageManager": z.string().nullish(),
});

const SandboxConfigurationUpdate: z.ZodType = z.object({
  "egress": SandboxEgressConfigurationUpdate.nullish(),
  "packages": z.array(SandboxPackageSpecUpdate).nullish(),
});

const AgentPatchPropertiesUpdate: z.ZodType = z.object({
  "knowledgeGraphConfiguration": KnowledgeGraphConfigurationUpdate.nullish(),
  "actionConfiguration": ActionConfigurationUpdate.nullish(),
  "logConfiguration": LogConfigurationUpdate.nullish(),
  "incidentManagementConfiguration": IncidentManagementConfigurationUpdate
    .nullish(),
  "upgradeChannel": z.string().nullish(),
  "agentIdentity": AgentIdentityPatchUpdate.nullish(),
  "defaultModel": DefaultModelUpdate.nullish(),
  "vnetConfiguration": VnetConfigurationUpdate.nullish(),
  "sandboxConfiguration": SandboxConfigurationUpdate.nullish(),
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

const KnowledgeGraphConfiguration = z.looseObject({
  "identity": z.string().describe(
    "The identity used to access the knowledge graph",
  ).nullish(),
  "managedResources": z.array(z.string()).describe(
    "The list of resources managed by agent",
  ).nullish(),
});

const ActionConfiguration = z.looseObject({
  "identity": z.string().describe("The identity used by the action").nullish(),
  "mode": z.string().describe("The mode of the action").nullish(),
  "accessLevel": z.string().describe("The access level of the action")
    .nullish(),
});

const ApplicationInsightsConfiguration = z.looseObject({
  "appId": z.string().describe(
    "The Application ID for the Application Insights resource",
  ).nullish(),
  "connectionString": z.string().meta({ sensitive: true }).describe(
    "The connection string supplied when creating or updating the Application Insights configuration.",
  ).nullish(),
});

const LogConfiguration = z.looseObject({
  "applicationInsightsConfiguration": ApplicationInsightsConfiguration.describe(
    "Application Insights Configuration",
  ).nullish(),
});

const IncidentManagementConfiguration = z.looseObject({
  "type": z.string().describe("The type of incident management system")
    .nullish(),
  "connectionName": z.string().describe("The name of the connection").nullish(),
  "connectionUrl": z.string().describe("The URL of the connection").nullish(),
  "connectionKey": z.string().meta({ sensitive: true }).describe(
    "The key supplied when creating or updating the connection.",
  ).nullish(),
  "oboUser": z.string().describe("The user for the connection").nullish(),
});

const AgentIdentity = z.looseObject({
  "enabled": z.boolean().describe(
    "Indicates whether the agent identity is enabled",
  ).nullish(),
  "clientId": z.string().describe("Client ID (GUID) for the agent identity")
    .nullish(),
  "initialSponsorGroupId": z.string().describe(
    "Initial sponsor group ID (required for agent identity)",
  ).nullish(),
});

const DefaultModel = z.looseObject({
  "provider": z.string().describe(
    "AI provider name (e.g., MicrosoftFoundry, Anthropic)",
  ).nullish(),
  "name": z.string().describe(
    "Model name (e.g., gpt-5, claude-opus-4-5, claude-sonnet-4-5)",
  ).nullish(),
});

const VnetConfiguration = z.looseObject({
  "subnetResourceId": z.string().describe(
    "Azure resource ID of the subnet used with AzureVNet egress mode.\nIn PATCH, omission preserves the subnet and JSON merge-patch null clears it.\nSetting or replacing a subnet requires the resulting egress mode to be AzureVNet.\nWhen clearing the subnet, also update sandbox egress in the same PATCH request so the resulting mode is not AzureVNet.\nThe detach example explicitly selects Limited.",
  ).nullish(),
});

const SandboxHttpProxyConfiguration = z.looseObject({
  "httpUrl": z.string().describe(
    "Optional proxy endpoint used for HTTP destinations. When set, it must be the same proxy origin as httpsUrl;\ndifferent HTTP and HTTPS proxies are not supported.\nThe value must be an absolute http:// origin with a host. Credentials, paths other than '/', query strings,\nfragments, and ports 0, 80, and 443 are not supported.\nIn PATCH, omission preserves the endpoint and JSON merge-patch null clears it.",
  ).nullish(),
  "httpsUrl": z.string().describe(
    "Proxy endpoint used for HTTPS destinations and CONNECT tunneling. Required whenever a proxy configuration is stored.\nThe proxy URL itself must use http:// for CONNECT tunneling and must be an origin with a host.\nCredentials, paths other than '/', query strings, fragments, and ports 0, 80, and 443 are not supported.\nIn PATCH, omission preserves the endpoint.",
  ).nullish(),
  "noProxy": z.array(z.string()).describe(
    "Additional destinations that bypass the forward proxy.\nEntries can be DNS hostnames, leading-dot or '*.' suffix patterns, or exact IPv4 addresses.\nCIDR blocks, IPv6 addresses, ports, empty entries, and a bare '*' are invalid.\nIn PATCH, omission preserves the list, a supplied array replaces it, and JSON merge-patch null clears it.",
  ).nullish(),
});

const SandboxEgressConfiguration = z.looseObject({
  "mode": z.string().describe(
    "Sandbox egress mode. AzureVNet requires a subnet, and a configured subnet requires AzureVNet.\nIn PATCH, omission preserves the mode and JSON merge-patch null clears it.\nClearing the mode is invalid while a subnet remains configured.\nNo unconditional default applies.",
  ).nullish(),
  "allowHttpMcpServerNetworkAccess": z.boolean().describe(
    "Whether remote HTTP MCP servers can use the managed network path.\nIn PATCH, omission preserves the setting and JSON merge-patch null clears it.",
  ).nullish(),
  "allowedHosts": z.array(z.string()).describe(
    "Additional hostnames allowed on the managed network path.\nEntries are DNS hostnames or leading wildcard patterns such as '*.example.com'; a bare '*' is invalid.\nEach entry has at most 253 characters and each DNS label at most 63 characters.\nWildcard patterns must contain at least two labels after '*.'.\nIn PATCH, omission preserves the list, a supplied array replaces it, and JSON merge-patch null clears it.",
  ).nullish(),
  "allowedRegistries": z.array(z.string()).describe(
    "Package registry identifiers allowed on the managed network path. Values are matched without regard to case.\nKnown values are 'pypi', 'npmjs', 'nuget-org' and 'ubuntu'. The service validates the values.\nIn PATCH, omission preserves the list, a supplied array replaces it, and JSON merge-patch null clears it.",
  ).nullish(),
  "allowedCodeRepositories": z.array(z.string()).describe(
    "Code repository provider identifiers allowed on the managed network path. Values are matched case-sensitively.\nKnown values are 'Github', 'GithubEnterprise', 'AzureDevOps' and 'GitLab'. The service validates the values.\nIn PATCH, omission preserves the list, a supplied array replaces it, and JSON merge-patch null clears it.",
  ).nullish(),
  "httpProxy": SandboxHttpProxyConfiguration.describe(
    "Forward-proxy configuration for sandbox outbound requests.\nUsed only when forward-proxy support is enabled for the Agent and the egress mode is AzureVNet.\nSupplying this configuration does not enable forward-proxy support.\nIn PATCH, omission preserves the configuration, JSON merge-patch null clears it, and a supplied object merges its members.\nThe resulting proxy configuration must include httpsUrl.",
  ).nullish(),
});

const SandboxPackageSpec = z.looseObject({
  "name": z.string().describe(
    "Package name, optionally including a scope or namespace prefix.",
  ).nullish(),
  "version": z.string().describe(
    "Optional package version or version constraint. Omit it to leave the version unspecified.",
  ).nullish(),
  "packageManager": z.string().describe(
    "Package manager used to install the package. Values are case-sensitive.",
  ).nullish(),
});

const SandboxConfiguration = z.looseObject({
  "egress": SandboxEgressConfiguration.describe(
    "Sandbox egress configuration. In PATCH, omission preserves egress and JSON merge-patch null clears it.\nClearing egress is invalid while a subnet remains configured.",
  ).nullish(),
  "packages": z.array(SandboxPackageSpec).describe(
    "Packages to preinstall in the sandbox. In PATCH, omission preserves the package list.\nA supplied array replaces the entire list; JSON merge-patch null clears it. An empty array selects no packages.\nEach supplied package must include its name and package manager.",
  ).nullish(),
});

const AgentProperties = z.looseObject({
  "provisioningState": z.union([
    z.string(),
    z.string(),
    z.literal("InProgress"),
    z.literal("Succeeded"),
    z.literal("Failed"),
    z.literal("Canceled"),
    z.literal("Deleting"),
  ]).describe("Provisioning state of the Agent").nullish(),
  "agentEndpoint": z.string().describe("The endpoint of the Agent").nullish(),
  "outboundIpAddresses": z.array(z.string()).describe(
    "Outbound IP addresses reported for the Agent's provisioned networking resources.",
  ).nullish(),
  "runningState": z.string().describe("The running state of the Agent")
    .nullish(),
  "powerState": z.string().describe("The power state of the Agent").nullish(),
  "knowledgeGraphConfiguration": KnowledgeGraphConfiguration.describe(
    "Knowledge graph configuration for agent",
  ).nullish(),
  "actionConfiguration": ActionConfiguration.describe(
    "Configuration for action",
  ).nullish(),
  "logConfiguration": LogConfiguration.describe("Log configurations").nullish(),
  "incidentManagementConfiguration": IncidentManagementConfiguration.describe(
    "Incident management configurations",
  ).nullish(),
  "upgradeChannel": z.string().describe("The upgrade channel of the agent")
    .nullish(),
  "agentIdentity": AgentIdentity.describe(
    "Agent identity configuration for accessing resources",
  ).nullish(),
  "defaultModel": DefaultModel.describe(
    "Default AI model configuration for the agent",
  ).nullish(),
  "vnetConfiguration": VnetConfiguration.describe(
    "Desired virtual network configuration. A subnet and AzureVNet egress mode must be configured together.\nUse PATCH for selective updates. Omitting networking settings from PUT can clear them or fail validation.",
  ).nullish(),
  "sandboxConfiguration": SandboxConfiguration.describe(
    "Desired sandbox configuration. PUT represents the complete desired configuration and does not preserve an existing\nvalue when this property is omitted.\nUse PATCH to preserve the stored configuration while updating other properties.",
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

const Agent = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the Agent").nullish(),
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
  "properties": AgentProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
  "identity": ManagedServiceIdentity.describe(
    "The managed service identities assigned to this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": AgentPropertiesCreate.nullish(),
  "identity": ManagedServiceIdentityCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "identity": ManagedServiceIdentityUpdate.nullish(),
  "properties": AgentPatchPropertiesUpdate.nullish(),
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
  "name": z.string().describe("Name of the agent (path parameter agentName).")
    .optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": z.object({
    "knowledgeGraphConfiguration": KnowledgeGraphConfigurationInput.describe(
      "Knowledge graph configuration for agent",
    ).nullish(),
    "actionConfiguration": ActionConfigurationInput.describe(
      "Configuration for action",
    ).nullish(),
    "logConfiguration": LogConfigurationInput.describe("Log configurations")
      .nullish(),
    "incidentManagementConfiguration": IncidentManagementConfigurationInput
      .describe("Incident management configurations").nullish(),
    "upgradeChannel": z.string().describe(
      "The upgrade channel of the agent Known values: Preview, Stable.",
    ).nullish(),
    "agentIdentity": z.object({
      "initialSponsorGroupId": z.string().describe(
        "Initial sponsor group ID (required for agent identity)",
      ).nullish(),
    }).describe("Agent identity configuration for accessing resources")
      .nullish(),
    "defaultModel": DefaultModelInput.describe(
      "Default AI model configuration for the agent",
    ).nullish(),
    "vnetConfiguration": VnetConfigurationInput.describe(
      "Desired virtual network configuration. A subnet and AzureVNet egress mode must be configured together.\nUse PATCH for selective updates. Omitting networking settings from PUT can clear them or fail validation.",
    ).nullish(),
    "sandboxConfiguration": SandboxConfigurationInput.describe(
      "Desired sandbox configuration. PUT represents the complete desired configuration and does not preserve an existing\nvalue when this property is omitted.\nUse PATCH to preserve the stored configuration while updating other properties.",
    ).nullish(),
  }).describe("The resource-specific properties for this resource.").nullish(),
  "identity": ManagedServiceIdentityInput.describe(
    "The managed service identities assigned to this resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.App/agents. Registered at `@swamp/azure/app/agent`. */
export const model = {
  type: "@swamp/azure/app/agent",
  version: "2026.12.17.1",
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description: "Microsoft.App/agents as last read from Azure",
      schema: Agent,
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
      description: "A agent found by list, named from its ARM ID",
      schema: Agent,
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
        "Create the agent, or converge it to the definition (PUT is idempotent).",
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
      description: "Get the properties of an Agent",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the agent is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update Agent's properties",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete an Agent",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List agent resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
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
    "start": {
      description: "Start an Agent",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["start"],
          "start",
          args,
          true,
          "secretResult",
        ),
    },
    "stop": {
      description: "Stop an Agent",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["stop"],
          "stop",
          args,
          true,
          "secretResult",
        ),
    },
    "listWithSecretsByAgentV1": {
      description: "List all Data Connectors with secrets from an Agent",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listWithSecretsByAgentV1"],
          "listWithSecretsByAgentV1",
          args,
          false,
          "secretResult",
        ),
    },
    "listWithSecretsByAgent": {
      description: "List all Data Connectors with secrets from an Agent.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listWithSecretsByAgent"],
          "listWithSecretsByAgent",
          args,
          false,
          "secretResult",
        ),
    },
  },
};
