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

// Auto-generated extension model for @swamp/azure/mission/community
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Mission/communities.
 *
 * Community Model Resource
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Mission/communities/{communityName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01-preview",
      "2026-04-01",
      "2026-03-01-preview",
      "2025-11-01-preview",
      "2025-05-01-preview",
      "2024-12-01-preview",
      "2024-06-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Mission/communities/{communityName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01-preview",
      "2026-04-01",
      "2026-03-01-preview",
      "2025-11-01-preview",
      "2025-05-01-preview",
      "2024-12-01-preview",
      "2024-06-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Mission/communities/{communityName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01-preview",
      "2026-04-01",
      "2026-03-01-preview",
      "2025-11-01-preview",
      "2025-05-01-preview",
      "2024-12-01-preview",
      "2024-06-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Mission/communities/{communityName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-10-01-preview",
      "2026-04-01",
      "2026-03-01-preview",
      "2025-11-01-preview",
      "2025-05-01-preview",
      "2024-12-01-preview",
      "2024-06-01-preview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Mission/communities",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01-preview",
      "2026-04-01",
      "2026-03-01-preview",
      "2025-11-01-preview",
      "2025-05-01-preview",
      "2024-12-01-preview",
      "2024-06-01-preview",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Mission/communities",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01-preview",
      "2026-04-01",
      "2026-03-01-preview",
      "2025-11-01-preview",
      "2025-05-01-preview",
      "2024-12-01-preview",
      "2024-06-01-preview",
    ],
  },
  "checkAddressSpaceAvailability": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Mission/communities/{communityName}/checkAddressSpaceAvailability",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "communityResourceId",
        "wire": "communityResourceId",
      },
      {
        "arg": "enclaveVirtualNetwork",
        "wire": "enclaveVirtualNetwork",
      },
      {
        "arg": "prefixLength",
        "wire": "prefixLength",
      },
      {
        "arg": "addressSpace",
        "wire": "addressSpace",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01-preview",
      "2026-04-01",
      "2026-03-01-preview",
      "2025-11-01-preview",
      "2025-05-01-preview",
      "2024-12-01-preview",
      "2024-06-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Mission",
    "resourceType": "communities",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Mission/communities/{communityName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "communityName": "name",
    },
    "knownApiVersions": [
      "2026-10-01-preview",
      "2026-04-01",
      "2026-03-01-preview",
      "2025-11-01-preview",
      "2025-05-01-preview",
      "2024-12-01-preview",
      "2024-06-01-preview",
    ],
    "fieldVersions": [
      [
        "properties.governedServiceList[].auditOnly",
        null,
        "2026-04-01",
      ],
      [
        "properties.governedServiceList[].policyAction",
        "2026-04-01",
        null,
      ],
      [
        "properties.policyOverride",
        "2026-04-01",
        null,
      ],
      [
        "properties.communityRoleAssignments",
        "2026-04-01",
        null,
      ],
      [
        "properties.communityRoleAssignments[].condition",
        "2026-04-01",
        null,
      ],
      [
        "properties.firewallSku",
        "2026-04-01",
        null,
      ],
      [
        "properties.subnetJoinPolicyMode",
        "2026-10-01-preview",
        null,
      ],
      [
        "properties.approvalSettings",
        "2026-04-01",
        "2026-04-01",
      ],
      [
        "properties.approvalSettings.notificationOnApprovalCreation",
        "2026-04-01",
        null,
      ],
      [
        "properties.approvalSettings.notificationOnApprovalAction",
        "2026-04-01",
        null,
      ],
      [
        "properties.approvalSettings.notificationOnApprovalDeletion",
        "2026-04-01",
        null,
      ],
      [
        "properties.approvalSettings.mandatoryApprovers",
        "2026-04-01",
        null,
      ],
      [
        "properties.approvalSettings.minimumApproversRequired",
        "2026-04-01",
        null,
      ],
      [
        "properties.granularApprovalSettings",
        "2026-04-01",
        null,
      ],
      [
        "properties.maintenanceModeConfiguration",
        "2026-04-01",
        null,
      ],
      [
        "properties.monitoringSettings",
        "2026-04-01",
        null,
      ],
      [
        "properties.addressSpaces",
        "2026-04-01",
        null,
      ],
      [
        "identity",
        "2026-04-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const GovernedServiceItemInput = z.object({
  "serviceId": z.string().describe(
    "Service ID Known values: AKS, AppService, AzureFirewalls, ContainerRegistry, CosmosDB, DataConnectors, Insights, KeyVault, Logic, MicrosoftSQL, Monitoring, PostgreSQL, PrivateDNSZones, ServiceBus, Storage, AzureLocal.",
  ),
  "option": z.string().describe(
    "Governance option for this service (Allow, Deny, ExceptionOnly, or NotApplicable). Known values: Allow, Deny, ExceptionOnly, NotApplicable.",
  ).nullish(),
  "enforcement": z.string().describe(
    "Initiative enforcement (Enabled or Disabled). Known values: Enabled, Disabled.",
  ).nullish(),
  "auditOnly": z.boolean().describe(
    "Policies set to auditOnly (True or False).",
  ).nullish(),
  "policyAction": z.string().describe(
    "Enforcement mode for policy. AuditOnly, Enforce, or None. Known values: AuditOnly, Enforce, None.",
  ).nullish(),
});

const PrincipalInput = z.object({
  "id": z.string().describe("The object id associated with the principal"),
  "type": z.string().describe(
    "The type of the object id. We currently allow users, groups, and service principals Known values: User, Group, ServicePrincipal.",
  ),
});

const RoleAssignmentItemInput = z.object({
  "roleDefinitionId": z.string().describe("Role definition identifier"),
  "principals": z.array(PrincipalInput).describe(
    "List of principal IDs to which to assign this role definition",
  ).nullish(),
  "condition": z.string().describe(
    "Condition under which the principal can be granted permission",
  ).nullish(),
});

const MandatoryApproverInput = z.object({
  "approverEntraId": z.string().describe("EntraId of the approver"),
});

const LegacyApprovalSettingsInput = z.object({
  "endpointCreation": z.string().describe(
    "Approval required for endpoint creation (Required or NotRequired). Known values: Required, NotRequired. Set at create; cannot change.",
  ).nullish(),
  "endpointUpdate": z.string().describe(
    "Approval required for endpoint update (Required or NotRequired). Known values: Required, NotRequired. Set at create; cannot change.",
  ).nullish(),
  "endpointDeletion": z.string().describe(
    "Approval required for endpoint deletion (Required or NotRequired). Known values: Required, NotRequired. Set at create; cannot change.",
  ).nullish(),
  "connectionCreation": z.string().describe(
    "Approval required for enclave connection creation (Required or NotRequired). Known values: Required, NotRequired. Set at create; cannot change.",
  ).nullish(),
  "connectionUpdate": z.string().describe(
    "Approval required for enclave connection update (Required or NotRequired). Known values: Required, NotRequired. Set at create; cannot change.",
  ).nullish(),
  "connectionDeletion": z.string().describe(
    "Approval required for enclave connection deletion (Required or NotRequired). Known values: Required, NotRequired. Set at create; cannot change.",
  ).nullish(),
  "enclaveCreation": z.string().describe(
    "Approval required for virtual enclave creation (Required or NotRequired). Known values: Required, NotRequired. Set at create; cannot change.",
  ).nullish(),
  "enclaveDeletion": z.string().describe(
    "Approval required for virtual enclave deletion (Required or NotRequired). Known values: Required, NotRequired. Set at create; cannot change.",
  ).nullish(),
  "maintenanceMode": z.string().describe(
    "Approval required for toggling maintenance mode (Required or NotRequired). Known values: Required, NotRequired. Set at create; cannot change.",
  ).nullish(),
  "serviceCatalogDeployment": z.string().describe(
    "Approval required for deploying service catalog templates (Required or NotRequired). Known values: Required, NotRequired. Set at create; cannot change.",
  ).nullish(),
  "notificationOnApprovalCreation": z.string().describe(
    "Notification will be sent on creation of an Approval Request Known values: Required, NotRequired. Set at create; cannot change.",
  ).nullish(),
  "notificationOnApprovalAction": z.string().describe(
    "Notification will be sent on any action taken (Approve/Reject) on an Approval Request Known values: Required, NotRequired. Set at create; cannot change.",
  ).nullish(),
  "notificationOnApprovalDeletion": z.string().describe(
    "Notification will be sent on deletion of an Approval Request Known values: Required, NotRequired. Set at create; cannot change.",
  ).nullish(),
  "mandatoryApprovers": z.array(MandatoryApproverInput).describe(
    "List of mandatory approvers for the approval request",
  ).nullish(),
  "minimumApproversRequired": z.number().int().describe(
    "Minimum number of approvers required for the approval request Set at create; cannot change.",
  ).nullish(),
});

const ApprovalSettingConfigurationInput = z.object({
  "approvalPolicy": z.string().describe(
    "Approval policy (Required or NotRequired). Known values: Required, NotRequired.",
  ).nullish(),
  "minimumApproversRequired": z.number().int().describe(
    "Minimum number of approvers required for this approval setting.",
  ).nullish(),
  "mandatoryApprovers": z.array(MandatoryApproverInput).describe(
    "List of mandatory approvers for this approval setting.",
  ).nullish(),
});

const ApprovalSettingsInput = z.object({
  "communityEndpointUpdate": ApprovalSettingConfigurationInput.describe(
    "Approval configuration for community endpoint updates.",
  ).nullish(),
  "enclaveEndpointUpdate": ApprovalSettingConfigurationInput.describe(
    "Approval configuration for enclave endpoint updates.",
  ).nullish(),
  "enclaveCreation": ApprovalSettingConfigurationInput.describe(
    "Approval configuration for enclave creation.",
  ).nullish(),
  "connectionCreation": ApprovalSettingConfigurationInput.describe(
    "Approval configuration for connection creation.",
  ).nullish(),
  "connectionUpdate": ApprovalSettingConfigurationInput.describe(
    "Approval configuration for connection updates.",
  ).nullish(),
  "communityMaintenanceMode": ApprovalSettingConfigurationInput.describe(
    "Approval configuration for community maintenance mode.",
  ).nullish(),
  "enclaveMaintenanceMode": ApprovalSettingConfigurationInput.describe(
    "Approval configuration for enclave maintenance mode.",
  ).nullish(),
});

const MaintenanceModeConfigurationModelInput = z.object({
  "mode": z.string().describe(
    "Current mode of Maintenance Mode Configuration Known values: On, CanNotDelete, Off, General, Advanced.",
  ),
  "principals": z.array(PrincipalInput).describe(
    "The user, group or service principal object affected by Maintenance Mode",
  ).nullish(),
  "justification": z.string().describe(
    "Justification for entering or exiting Maintenance Mode Known values: Networking, Governance, Off.",
  ).nullish(),
});

const MonitoringDestinationInput = z.object({
  "destinationType": z.string().describe(
    "The type of monitoring workspace destination Known values: CommunityWorkspace, EnclaveWorkspace, CustomWorkspace.",
  ),
  "customWorkspaceResourceId": z.string().describe(
    "Log analytics workspace resource ID for custom workspace",
  ).nullish(),
  "diagnosticSettingsName": z.string().describe(
    "Custom name for diagnostic settings",
  ).nullish(),
});

const MonitoringSettingsModelInput = z.object({
  "diagnosticDestinations": z.array(MonitoringDestinationInput).describe(
    "Log Analytics workspace destinations where diagnostic logs will be stored.",
  ).nullish(),
  "flowLogDestination": MonitoringDestinationInput.describe(
    "Log Analytics workspace destination where virtual network flow logs will be stored.",
  ).nullish(),
});

const CommunityPropertiesInput = z.object({
  "addressSpace": z.string().describe(
    "Address Space. Set at create; cannot change.",
  ).nullish(),
  "dnsServers": z.array(z.string()).describe("DNS Servers.").nullish(),
  "governedServiceList": z.array(GovernedServiceItemInput).describe(
    "List of services governed by a community.",
  ).nullish(),
  "policyOverride": z.string().describe(
    "Policy override setting for the community. Specifies whether to apply enclave-specific policies or disable policy enforcement. Known values: Enclave, None.",
  ).nullish(),
  "communityRoleAssignments": z.array(RoleAssignmentItemInput).describe(
    "Community role assignments",
  ).nullish(),
  "firewallSku": z.string().describe(
    "SKU of the community's Azure Firewall (Basic, Standard, Premium). Standard is the default Known values: Basic, Standard, Premium.",
  ).nullish(),
  "subnetJoinPolicyMode": z.string().describe(
    "Desired enforcement mode for the subscription-scoped subnet join deny policy. Defaults to 'Deny' on api-version 2026-10-01-preview and later. Known values: Deny, Audit.",
  ).nullish(),
  "approvalSettings": LegacyApprovalSettingsInput.describe(
    "Approval requirements for various actions on the community's resources.",
  ).nullish(),
  "granularApprovalSettings": ApprovalSettingsInput.describe(
    "Granular approval requirements for various actions on the community's resources.",
  ).nullish(),
  "maintenanceModeConfiguration": MaintenanceModeConfigurationModelInput
    .describe("Maintenance Mode configuration.").nullish(),
  "monitoringSettings": MonitoringSettingsModelInput.describe(
    "Community Monitoring Settings for diagnostic and virtual network flow logs",
  ).nullish(),
  "addressSpaces": z.array(z.string()).describe("Address spaces list")
    .nullish(),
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

const MonitoringDestinationPatchModelInput = z.object({
  "destinationType": z.string().describe(
    "The type of monitoring workspace destination Known values: CommunityWorkspace, EnclaveWorkspace, CustomWorkspace.",
  ),
  "customWorkspaceResourceId": z.string().describe(
    "Log analytics workspace resource ID for custom workspace",
  ).nullish(),
  "diagnosticSettingsName": z.string().describe(
    "Custom name for diagnostic settings",
  ).nullish(),
});

const GovernedServiceItemCreate: z.ZodType = z.object({
  "serviceId": z.string().nullish(),
  "option": z.string().nullish(),
  "enforcement": z.string().nullish(),
  "auditOnly": z.boolean().nullish(),
  "policyAction": z.string().nullish(),
});

const PrincipalCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "type": z.string().nullish(),
});

const RoleAssignmentItemCreate: z.ZodType = z.object({
  "roleDefinitionId": z.string().nullish(),
  "principals": z.array(PrincipalCreate).nullish(),
  "condition": z.string().nullish(),
});

const MandatoryApproverCreate: z.ZodType = z.object({
  "approverEntraId": z.string().nullish(),
});

const LegacyApprovalSettingsCreate: z.ZodType = z.object({
  "endpointCreation": z.string().nullish(),
  "endpointUpdate": z.string().nullish(),
  "endpointDeletion": z.string().nullish(),
  "connectionCreation": z.string().nullish(),
  "connectionUpdate": z.string().nullish(),
  "connectionDeletion": z.string().nullish(),
  "enclaveCreation": z.string().nullish(),
  "enclaveDeletion": z.string().nullish(),
  "maintenanceMode": z.string().nullish(),
  "serviceCatalogDeployment": z.string().nullish(),
  "notificationOnApprovalCreation": z.string().nullish(),
  "notificationOnApprovalAction": z.string().nullish(),
  "notificationOnApprovalDeletion": z.string().nullish(),
  "mandatoryApprovers": z.array(MandatoryApproverCreate).nullish(),
  "minimumApproversRequired": z.number().int().nullish(),
});

const ApprovalSettingConfigurationCreate: z.ZodType = z.object({
  "approvalPolicy": z.string().nullish(),
  "minimumApproversRequired": z.number().int().nullish(),
  "mandatoryApprovers": z.array(MandatoryApproverCreate).nullish(),
});

const ApprovalSettingsCreate: z.ZodType = z.object({
  "communityEndpointUpdate": ApprovalSettingConfigurationCreate.nullish(),
  "enclaveEndpointUpdate": ApprovalSettingConfigurationCreate.nullish(),
  "enclaveCreation": ApprovalSettingConfigurationCreate.nullish(),
  "connectionCreation": ApprovalSettingConfigurationCreate.nullish(),
  "connectionUpdate": ApprovalSettingConfigurationCreate.nullish(),
  "communityMaintenanceMode": ApprovalSettingConfigurationCreate.nullish(),
  "enclaveMaintenanceMode": ApprovalSettingConfigurationCreate.nullish(),
});

const MaintenanceModeConfigurationModelCreate: z.ZodType = z.object({
  "mode": z.string().nullish(),
  "principals": z.array(PrincipalCreate).nullish(),
  "justification": z.string().nullish(),
});

const MonitoringDestinationCreate: z.ZodType = z.object({
  "destinationType": z.string().nullish(),
  "customWorkspaceResourceId": z.string().nullish(),
  "diagnosticSettingsName": z.string().nullish(),
});

const MonitoringSettingsModelCreate: z.ZodType = z.object({
  "diagnosticDestinations": z.array(MonitoringDestinationCreate).nullish(),
  "flowLogDestination": MonitoringDestinationCreate.nullish(),
});

const CommunityPropertiesCreate: z.ZodType = z.object({
  "addressSpace": z.string().nullish(),
  "dnsServers": z.array(z.string()).nullish(),
  "governedServiceList": z.array(GovernedServiceItemCreate).nullish(),
  "policyOverride": z.string().nullish(),
  "communityRoleAssignments": z.array(RoleAssignmentItemCreate).nullish(),
  "firewallSku": z.string().nullish(),
  "subnetJoinPolicyMode": z.string().nullish(),
  "approvalSettings": LegacyApprovalSettingsCreate.nullish(),
  "granularApprovalSettings": ApprovalSettingsCreate.nullish(),
  "maintenanceModeConfiguration": MaintenanceModeConfigurationModelCreate
    .nullish(),
  "monitoringSettings": MonitoringSettingsModelCreate.nullish(),
  "addressSpaces": z.array(z.string()).nullish(),
});

const UserAssignedIdentityCreate: z.ZodType = z.object({});

const ManagedServiceIdentityCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityCreate.nullable().nullable(),
  ).nullish(),
});

const GovernedServiceItemUpdate: z.ZodType = z.object({
  "serviceId": z.string().nullish(),
  "option": z.string().nullish(),
  "enforcement": z.string().nullish(),
  "auditOnly": z.boolean().nullish(),
  "policyAction": z.string().nullish(),
});

const PrincipalUpdate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "type": z.string().nullish(),
});

const RoleAssignmentItemUpdate: z.ZodType = z.object({
  "roleDefinitionId": z.string().nullish(),
  "principals": z.array(PrincipalUpdate).nullish(),
  "condition": z.string().nullish(),
});

const MandatoryApproverUpdate: z.ZodType = z.object({
  "approverEntraId": z.string().nullish(),
});

const LegacyApprovalSettingsPatchPropertiesUpdate: z.ZodType = z.object({
  "mandatoryApprovers": z.array(MandatoryApproverUpdate).nullish(),
});

const ApprovalSettingConfigurationUpdate: z.ZodType = z.object({
  "approvalPolicy": z.string().nullish(),
  "minimumApproversRequired": z.number().int().nullish(),
  "mandatoryApprovers": z.array(MandatoryApproverUpdate).nullish(),
});

const ApprovalSettingsPatchPropertiesUpdate: z.ZodType = z.object({
  "communityEndpointUpdate": ApprovalSettingConfigurationUpdate.nullish(),
  "enclaveEndpointUpdate": ApprovalSettingConfigurationUpdate.nullish(),
  "enclaveCreation": ApprovalSettingConfigurationUpdate.nullish(),
  "connectionCreation": ApprovalSettingConfigurationUpdate.nullish(),
  "connectionUpdate": ApprovalSettingConfigurationUpdate.nullish(),
  "communityMaintenanceMode": ApprovalSettingConfigurationUpdate.nullish(),
  "enclaveMaintenanceMode": ApprovalSettingConfigurationUpdate.nullish(),
});

const MaintenanceModeConfigurationPatchModelUpdate: z.ZodType = z.object({
  "mode": z.string().nullish(),
  "principals": z.array(PrincipalUpdate).nullish(),
  "justification": z.string().nullish(),
});

const MonitoringDestinationPatchModelUpdate: z.ZodType = z.object({
  "destinationType": z.string().nullish(),
  "customWorkspaceResourceId": z.string().nullish(),
  "diagnosticSettingsName": z.string().nullish(),
});

const MonitoringSettingsPatchModelUpdate: z.ZodType = z.object({
  "diagnosticDestinations": z.array(MonitoringDestinationPatchModelUpdate)
    .nullish(),
  "flowLogDestination": MonitoringDestinationPatchModelUpdate.nullish(),
});

const CommunityPatchPropertiesUpdate: z.ZodType = z.object({
  "dnsServers": z.array(z.string()).nullish(),
  "governedServiceList": z.array(GovernedServiceItemUpdate).nullish(),
  "policyOverride": z.string().nullish(),
  "communityRoleAssignments": z.array(RoleAssignmentItemUpdate).nullish(),
  "firewallSku": z.string().nullish(),
  "subnetJoinPolicyMode": z.string().nullish(),
  "approvalSettings": LegacyApprovalSettingsPatchPropertiesUpdate.nullish(),
  "granularApprovalSettings": ApprovalSettingsPatchPropertiesUpdate.nullish(),
  "maintenanceModeConfiguration": MaintenanceModeConfigurationPatchModelUpdate
    .nullish(),
  "monitoringSettings": MonitoringSettingsPatchModelUpdate.nullish(),
  "addressSpaces": z.array(z.string()).nullish(),
});

const UserAssignedIdentityUpdate: z.ZodType = z.object({});

const ManagedServiceIdentityUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityUpdate.nullable().nullable(),
  ).nullish(),
});

const SubnetConfigurationInput = z.object({
  "subnetName": z.string().describe("Subnet name."),
  "networkPrefixSize": z.number().int().describe("Network prefix size."),
  "subnetDelegation": z.string().describe("Subnet delegation.").nullish(),
  "subnetPurpose": z.string().describe(
    "The purpose of the subnet, used to determine automatic configuration behavior. Known values: General, AKS, AKSApiServer.",
  ).nullish(),
});

const EnclaveVirtualNetworkModelInput = z.object({
  "networkName": z.string().describe("Network Name.").nullish(),
  "networkSize": z.string().describe(
    "Network Size. Set at create; cannot change.",
  ).nullish(),
  "customCidrRange": z.string().describe(
    "Custom CIDR Range. Set at create; cannot change.",
  ).nullish(),
  "subnetConfigurations": z.array(SubnetConfigurationInput).describe(
    "Subnet Configurations.",
  ).nullish(),
  "allowSubnetCommunication": z.boolean().describe(
    "Allow Subnet Communication. Set at create; cannot change.",
  ).nullish(),
  "connectToAzureServices": z.boolean().describe(
    "Connect to Azure Services (True or False). Set at create; cannot change.",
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

const MoboBrokerResource = z.looseObject({
  "id": z.string().describe(
    "Resource identifier of a Managed-On-Behalf-Of broker resource",
  ).nullish(),
});

const ManagedOnBehalfOfConfiguration = z.looseObject({
  "moboBrokerResources": z.array(MoboBrokerResource).describe(
    "Managed-On-Behalf-Of broker resources",
  ).nullish(),
});

const GovernedServiceItem = z.looseObject({
  "serviceId": z.string().describe("Service ID").nullish(),
  "serviceName": z.string().describe("Service name.").nullish(),
  "option": z.string().describe(
    "Governance option for this service (Allow, Deny, ExceptionOnly, or NotApplicable).",
  ).nullish(),
  "enforcement": z.string().describe(
    "Initiative enforcement (Enabled or Disabled).",
  ).nullish(),
  "auditOnly": z.boolean().describe(
    "Policies set to auditOnly (True or False).",
  ).nullish(),
  "policyAction": z.string().describe(
    "Enforcement mode for policy. AuditOnly, Enforce, or None.",
  ).nullish(),
  "initiatives": z.array(z.string()).describe(
    "Initiatives associated with this service.",
  ).nullish(),
});

const Principal = z.looseObject({
  "id": z.string().describe("The object id associated with the principal")
    .nullish(),
  "type": z.string().describe(
    "The type of the object id. We currently allow users, groups, and service principals",
  ).nullish(),
});

const RoleAssignmentItem = z.looseObject({
  "roleDefinitionId": z.string().describe("Role definition identifier")
    .nullish(),
  "principals": z.array(Principal).describe(
    "List of principal IDs to which to assign this role definition",
  ).nullish(),
  "condition": z.string().describe(
    "Condition under which the principal can be granted permission",
  ).nullish(),
});

const MandatoryApprover = z.looseObject({
  "approverEntraId": z.string().describe("EntraId of the approver").nullish(),
});

const LegacyApprovalSettings = z.looseObject({
  "endpointCreation": z.string().describe(
    "Approval required for endpoint creation (Required or NotRequired).",
  ).nullish(),
  "endpointUpdate": z.string().describe(
    "Approval required for endpoint update (Required or NotRequired).",
  ).nullish(),
  "endpointDeletion": z.string().describe(
    "Approval required for endpoint deletion (Required or NotRequired).",
  ).nullish(),
  "connectionCreation": z.string().describe(
    "Approval required for enclave connection creation (Required or NotRequired).",
  ).nullish(),
  "connectionUpdate": z.string().describe(
    "Approval required for enclave connection update (Required or NotRequired).",
  ).nullish(),
  "connectionDeletion": z.string().describe(
    "Approval required for enclave connection deletion (Required or NotRequired).",
  ).nullish(),
  "enclaveCreation": z.string().describe(
    "Approval required for virtual enclave creation (Required or NotRequired).",
  ).nullish(),
  "enclaveDeletion": z.string().describe(
    "Approval required for virtual enclave deletion (Required or NotRequired).",
  ).nullish(),
  "maintenanceMode": z.string().describe(
    "Approval required for toggling maintenance mode (Required or NotRequired).",
  ).nullish(),
  "serviceCatalogDeployment": z.string().describe(
    "Approval required for deploying service catalog templates (Required or NotRequired).",
  ).nullish(),
  "notificationOnApprovalCreation": z.string().describe(
    "Notification will be sent on creation of an Approval Request",
  ).nullish(),
  "notificationOnApprovalAction": z.string().describe(
    "Notification will be sent on any action taken (Approve/Reject) on an Approval Request",
  ).nullish(),
  "notificationOnApprovalDeletion": z.string().describe(
    "Notification will be sent on deletion of an Approval Request",
  ).nullish(),
  "mandatoryApprovers": z.array(MandatoryApprover).describe(
    "List of mandatory approvers for the approval request",
  ).nullish(),
  "minimumApproversRequired": z.number().int().describe(
    "Minimum number of approvers required for the approval request",
  ).nullish(),
});

const ApprovalSettingConfiguration = z.looseObject({
  "approvalPolicy": z.string().describe(
    "Approval policy (Required or NotRequired).",
  ).nullish(),
  "minimumApproversRequired": z.number().int().describe(
    "Minimum number of approvers required for this approval setting.",
  ).nullish(),
  "mandatoryApprovers": z.array(MandatoryApprover).describe(
    "List of mandatory approvers for this approval setting.",
  ).nullish(),
});

const ApprovalSettings = z.looseObject({
  "communityEndpointUpdate": ApprovalSettingConfiguration.describe(
    "Approval configuration for community endpoint updates.",
  ).nullish(),
  "enclaveEndpointUpdate": ApprovalSettingConfiguration.describe(
    "Approval configuration for enclave endpoint updates.",
  ).nullish(),
  "enclaveCreation": ApprovalSettingConfiguration.describe(
    "Approval configuration for enclave creation.",
  ).nullish(),
  "connectionCreation": ApprovalSettingConfiguration.describe(
    "Approval configuration for connection creation.",
  ).nullish(),
  "connectionUpdate": ApprovalSettingConfiguration.describe(
    "Approval configuration for connection updates.",
  ).nullish(),
  "communityMaintenanceMode": ApprovalSettingConfiguration.describe(
    "Approval configuration for community maintenance mode.",
  ).nullish(),
  "enclaveMaintenanceMode": ApprovalSettingConfiguration.describe(
    "Approval configuration for enclave maintenance mode.",
  ).nullish(),
});

const MaintenanceModeConfigurationModel = z.looseObject({
  "mode": z.string().describe("Current mode of Maintenance Mode Configuration")
    .nullish(),
  "principals": z.array(Principal).describe(
    "The user, group or service principal object affected by Maintenance Mode",
  ).nullish(),
  "justification": z.string().describe(
    "Justification for entering or exiting Maintenance Mode",
  ).nullish(),
});

const DedicatedHubProperties = z.looseObject({
  "vHubResourceId": z.string().describe("Virtual Hub Resource ID").nullish(),
  "firewallResourceId": z.string().describe("Firewall Resource ID").nullish(),
  "firewallPolicyResourceId": z.string().describe("Firewall Policy Resource ID")
    .nullish(),
  "designation": z.string().describe(
    "Designation of hub resource allocation (Pooled or Reserved)",
  ).nullish(),
  "provisioningState": z.union([
    z.string(),
    z.literal("Accepted"),
    z.literal("Creating"),
    z.literal("Deleting"),
    z.literal("NotSpecified"),
    z.literal("Running"),
    z.literal("Updating"),
  ]).describe("The status of the last operation.").nullish(),
});

const DedicatedHubResource = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the Dedicated Hub Resource")
    .nullish(),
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
  "properties": DedicatedHubProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

const MonitoringDestination = z.looseObject({
  "destinationType": z.string().describe(
    "The type of monitoring workspace destination",
  ).nullish(),
  "customWorkspaceResourceId": z.string().describe(
    "Log analytics workspace resource ID for custom workspace",
  ).nullish(),
  "diagnosticSettingsName": z.string().describe(
    "Custom name for diagnostic settings",
  ).nullish(),
});

const MonitoringSettingsModel = z.looseObject({
  "diagnosticDestinations": z.array(MonitoringDestination).describe(
    "Log Analytics workspace destinations where diagnostic logs will be stored.",
  ).nullish(),
  "flowLogDestination": MonitoringDestination.describe(
    "Log Analytics workspace destination where virtual network flow logs will be stored.",
  ).nullish(),
});

const CommunityProperties = z.looseObject({
  "addressSpace": z.string().describe("Address Space.").nullish(),
  "dnsServers": z.array(z.string()).describe("DNS Servers.").nullish(),
  "provisioningState": z.union([
    z.string(),
    z.literal("Accepted"),
    z.literal("Creating"),
    z.literal("Deleting"),
    z.literal("NotSpecified"),
    z.literal("Running"),
    z.literal("Updating"),
  ]).describe("Provisioning State.").nullish(),
  "resourceCollection": z.array(z.string()).describe(
    "List of resource ids created by communities.",
  ).nullish(),
  "managedResourceGroupName": z.string().describe(
    "Managed resource group name.",
  ).nullish(),
  "managedOnBehalfOfConfiguration": ManagedOnBehalfOfConfiguration.describe(
    "Managed On Behalf Of Configuration.",
  ).nullish(),
  "governedServiceList": z.array(GovernedServiceItem).describe(
    "List of services governed by a community.",
  ).nullish(),
  "policyOverride": z.string().describe(
    "Policy override setting for the community. Specifies whether to apply enclave-specific policies or disable policy enforcement.",
  ).nullish(),
  "communityRoleAssignments": z.array(RoleAssignmentItem).describe(
    "Community role assignments",
  ).nullish(),
  "firewallSku": z.string().describe(
    "SKU of the community's Azure Firewall (Basic, Standard, Premium). Standard is the default",
  ).nullish(),
  "subnetJoinPolicyMode": z.string().describe(
    "Desired enforcement mode for the subscription-scoped subnet join deny policy. Defaults to 'Deny' on api-version 2026-10-01-preview and later.",
  ).nullish(),
  "approvalSettings": LegacyApprovalSettings.describe(
    "Approval requirements for various actions on the community's resources.",
  ).nullish(),
  "granularApprovalSettings": ApprovalSettings.describe(
    "Granular approval requirements for various actions on the community's resources.",
  ).nullish(),
  "maintenanceModeConfiguration": MaintenanceModeConfigurationModel.describe(
    "Maintenance Mode configuration.",
  ).nullish(),
  "dedicatedHubList": z.array(DedicatedHubResource).describe(
    "DedicatedHub List.",
  ).nullish(),
  "monitoringSettings": MonitoringSettingsModel.describe(
    "Community Monitoring Settings for diagnostic and virtual network flow logs",
  ).nullish(),
  "addressSpaces": z.array(z.string()).describe("Address spaces list")
    .nullish(),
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

const CommunityResource = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the communityResource Resource")
    .nullish(),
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
  "properties": CommunityProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
  "identity": ManagedServiceIdentity.describe(
    "The managed service identities assigned to this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": CommunityPropertiesCreate.nullish(),
  "identity": ManagedServiceIdentityCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": CommunityPatchPropertiesUpdate.nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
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
    "Name of the community (path parameter communityName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": z.object({
    "addressSpace": z.string().describe(
      "Address Space. Set at create; cannot change.",
    ).nullish(),
    "dnsServers": z.array(z.string()).describe("DNS Servers.").nullish(),
    "governedServiceList": z.array(GovernedServiceItemInput).describe(
      "List of services governed by a community.",
    ).nullish(),
    "policyOverride": z.string().describe(
      "Policy override setting for the community. Specifies whether to apply enclave-specific policies or disable policy enforcement. Known values: Enclave, None.",
    ).nullish(),
    "communityRoleAssignments": z.array(RoleAssignmentItemInput).describe(
      "Community role assignments",
    ).nullish(),
    "firewallSku": z.string().describe(
      "SKU of the community's Azure Firewall (Basic, Standard, Premium). Standard is the default Known values: Basic, Standard, Premium.",
    ).nullish(),
    "subnetJoinPolicyMode": z.string().describe(
      "Desired enforcement mode for the subscription-scoped subnet join deny policy. Defaults to 'Deny' on api-version 2026-10-01-preview and later. Known values: Deny, Audit.",
    ).nullish(),
    "approvalSettings": z.object({
      "endpointCreation": z.string().describe(
        "Approval required for endpoint creation (Required or NotRequired). Known values: Required, NotRequired. Set at create; cannot change.",
      ).nullish(),
      "endpointUpdate": z.string().describe(
        "Approval required for endpoint update (Required or NotRequired). Known values: Required, NotRequired. Set at create; cannot change.",
      ).nullish(),
      "endpointDeletion": z.string().describe(
        "Approval required for endpoint deletion (Required or NotRequired). Known values: Required, NotRequired. Set at create; cannot change.",
      ).nullish(),
      "connectionCreation": z.string().describe(
        "Approval required for enclave connection creation (Required or NotRequired). Known values: Required, NotRequired. Set at create; cannot change.",
      ).nullish(),
      "connectionUpdate": z.string().describe(
        "Approval required for enclave connection update (Required or NotRequired). Known values: Required, NotRequired. Set at create; cannot change.",
      ).nullish(),
      "connectionDeletion": z.string().describe(
        "Approval required for enclave connection deletion (Required or NotRequired). Known values: Required, NotRequired. Set at create; cannot change.",
      ).nullish(),
      "enclaveCreation": z.string().describe(
        "Approval required for virtual enclave creation (Required or NotRequired). Known values: Required, NotRequired. Set at create; cannot change.",
      ).nullish(),
      "enclaveDeletion": z.string().describe(
        "Approval required for virtual enclave deletion (Required or NotRequired). Known values: Required, NotRequired. Set at create; cannot change.",
      ).nullish(),
      "maintenanceMode": z.string().describe(
        "Approval required for toggling maintenance mode (Required or NotRequired). Known values: Required, NotRequired. Set at create; cannot change.",
      ).nullish(),
      "serviceCatalogDeployment": z.string().describe(
        "Approval required for deploying service catalog templates (Required or NotRequired). Known values: Required, NotRequired. Set at create; cannot change.",
      ).nullish(),
      "notificationOnApprovalCreation": z.string().describe(
        "Notification will be sent on creation of an Approval Request Known values: Required, NotRequired. Set at create; cannot change.",
      ).nullish(),
      "notificationOnApprovalAction": z.string().describe(
        "Notification will be sent on any action taken (Approve/Reject) on an Approval Request Known values: Required, NotRequired. Set at create; cannot change.",
      ).nullish(),
      "notificationOnApprovalDeletion": z.string().describe(
        "Notification will be sent on deletion of an Approval Request Known values: Required, NotRequired. Set at create; cannot change.",
      ).nullish(),
      "mandatoryApprovers": z.array(MandatoryApproverInput).describe(
        "List of mandatory approvers for the approval request",
      ).nullish(),
      "minimumApproversRequired": z.number().int().describe(
        "Minimum number of approvers required for the approval request Set at create; cannot change.",
      ).nullish(),
    }).describe(
      "Approval requirements for various actions on the community's resources.",
    ).nullish(),
    "granularApprovalSettings": z.object({
      "communityEndpointUpdate": ApprovalSettingConfigurationInput.describe(
        "Approval configuration for community endpoint updates.",
      ).nullish(),
      "enclaveEndpointUpdate": ApprovalSettingConfigurationInput.describe(
        "Approval configuration for enclave endpoint updates.",
      ).nullish(),
      "enclaveCreation": ApprovalSettingConfigurationInput.describe(
        "Approval configuration for enclave creation.",
      ).nullish(),
      "connectionCreation": ApprovalSettingConfigurationInput.describe(
        "Approval configuration for connection creation.",
      ).nullish(),
      "connectionUpdate": ApprovalSettingConfigurationInput.describe(
        "Approval configuration for connection updates.",
      ).nullish(),
      "communityMaintenanceMode": ApprovalSettingConfigurationInput.describe(
        "Approval configuration for community maintenance mode.",
      ).nullish(),
      "enclaveMaintenanceMode": ApprovalSettingConfigurationInput.describe(
        "Approval configuration for enclave maintenance mode.",
      ).nullish(),
    }).describe(
      "Granular approval requirements for various actions on the community's resources.",
    ).nullish(),
    "maintenanceModeConfiguration": z.object({
      "mode": z.string().describe(
        "Current mode of Maintenance Mode Configuration Known values: On, CanNotDelete, Off, General, Advanced.",
      ).nullish(),
      "principals": z.array(PrincipalInput).describe(
        "The user, group or service principal object affected by Maintenance Mode",
      ).nullish(),
      "justification": z.string().describe(
        "Justification for entering or exiting Maintenance Mode Known values: Networking, Governance, Off.",
      ).nullish(),
    }).describe("Maintenance Mode configuration.").nullish(),
    "monitoringSettings": z.object({
      "diagnosticDestinations": z.union([
        z.array(MonitoringDestinationInput),
        z.array(MonitoringDestinationPatchModelInput),
      ]).describe(
        "Log Analytics workspace destinations where diagnostic logs will be stored.",
      ).nullish(),
      "flowLogDestination": z.object({
        "destinationType": z.string().describe(
          "The type of monitoring workspace destination Known values: CommunityWorkspace, EnclaveWorkspace, CustomWorkspace.",
        ).nullish(),
        "customWorkspaceResourceId": z.string().describe(
          "Log analytics workspace resource ID for custom workspace",
        ).nullish(),
        "diagnosticSettingsName": z.string().describe(
          "Custom name for diagnostic settings",
        ).nullish(),
      }).describe(
        "Log Analytics workspace destination where virtual network flow logs will be stored.",
      ).nullish(),
    }).describe(
      "Community Monitoring Settings for diagnostic and virtual network flow logs",
    ).nullish(),
    "addressSpaces": z.array(z.string()).describe("Address spaces list")
      .nullish(),
  }).describe("The resource-specific properties for this resource.").nullish(),
  "identity": ManagedServiceIdentityInput.describe(
    "The managed service identities assigned to this resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Mission/communities. Registered at `@swamp/azure/mission/community`. */
export const model = {
  type: "@swamp/azure/mission/community",
  version: "2026.12.17.1",
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description: "Microsoft.Mission/communities as last read from Azure",
      schema: CommunityResource,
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
      description: "A community found by list, named from its ARM ID",
      schema: CommunityResource,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the community, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a CommunityResource",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the community is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update a CommunityResource",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete a CommunityResource",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List community resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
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
    "checkAddressSpaceAvailability": {
      description:
        "Checks that the IP Address Space to be allocated for this Community is available.",
      arguments: z.object({
        "communityResourceId": z.string().describe(
          "Resource Id of the Community",
        ).nullish(),
        "enclaveVirtualNetwork": EnclaveVirtualNetworkModelInput.describe(
          "Information about the enclave virtual network",
        ).nullish(),
        "prefixLength": z.number().int().describe(
          "CIDR prefix length (e.g., 22, 23, 24). Determines the size of the address space to check.",
        ).nullish(),
        "addressSpace": z.string().describe(
          "Specific CIDR address space to check availability for. If omitted, RP checks for any available space of the given prefixLength.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["checkAddressSpaceAvailability"],
          "checkAddressSpaceAvailability",
          args,
          true,
        ),
    },
  },
};
