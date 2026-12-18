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

// Auto-generated extension model for @swamp/azure/mission/virtual-enclave
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Mission/virtualEnclaves.
 *
 * Virtual Enclave Model Resource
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Mission/virtualEnclaves/{virtualEnclaveName}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Mission/virtualEnclaves/{virtualEnclaveName}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Mission/virtualEnclaves/{virtualEnclaveName}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Mission/virtualEnclaves/{virtualEnclaveName}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Mission/virtualEnclaves",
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
      "/subscriptions/{subscriptionId}/providers/Microsoft.Mission/virtualEnclaves",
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
  "handleApprovalCreation": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Mission/virtualEnclaves/{virtualEnclaveName}/handleApprovalCreation",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "resourceId",
        "wire": "resourceId",
      },
      {
        "arg": "resourceRequestAction",
        "wire": "resourceRequestAction",
      },
      {
        "arg": "approvalStatus",
        "wire": "approvalStatus",
      },
      {
        "arg": "approvalCallbackPayload",
        "wire": "approvalCallbackPayload",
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
    ],
  },
  "handleApprovalDeletion": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Mission/virtualEnclaves/{virtualEnclaveName}/handleApprovalDeletion",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "resourceRequestAction",
        "wire": "resourceRequestAction",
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
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Mission",
    "resourceType": "virtualEnclaves",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Mission/virtualEnclaves/{virtualEnclaveName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "virtualEnclaveName": "name",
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
        "properties.enclaveVirtualNetwork",
        null,
        "2026-10-01-preview",
      ],
      [
        "properties.enclaveVirtualNetwork.subnetConfigurations[].subnetPurpose",
        "2026-10-01-preview",
        null,
      ],
      [
        "properties.enclaveVirtualNetwork.connectToAzureServices",
        null,
        "2026-04-01",
      ],
      [
        "properties.workloadResourceVisibility",
        "2026-04-01",
        null,
      ],
      [
        "properties.rbacInheritance",
        "2026-04-01",
        null,
      ],
      [
        "properties.enclaveRoleAssignments",
        "2026-04-01",
        null,
      ],
      [
        "properties.enclaveRoleAssignments[].condition",
        "2026-04-01",
        null,
      ],
      [
        "properties.workloadRoleAssignments",
        "2026-04-01",
        null,
      ],
      [
        "properties.workloadRoleAssignments[].condition",
        "2026-04-01",
        null,
      ],
      [
        "properties.governedServiceList",
        "2026-04-01",
        null,
      ],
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
        "properties.addressSpaces",
        "2026-10-01-preview",
        null,
      ],
      [
        "properties.subnetConfigurations",
        "2026-10-01-preview",
        null,
      ],
      [
        "properties.subnetConfigurations[].subnetPurpose",
        "2026-10-01-preview",
        null,
      ],
      [
        "properties.allowSubnetCommunication",
        "2026-10-01-preview",
        null,
      ],
      [
        "properties.dedicatedHubResourceId",
        "2026-04-01",
        null,
      ],
      [
        "properties.approvalSettings",
        "2026-04-01",
        null,
      ],
      [
        "properties.monitoringSettings",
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

const AddressSpaceEntryInput = z.object({
  "prefixLength": z.number().int().describe(
    "CIDR prefix length (e.g., 22, 23, 24). Determines the size of the address space.",
  ).nullish(),
  "addressSpace": z.string().describe(
    "CIDR notation address space (e.g., '10.0.0.0/23'). Optional — if omitted, RP allocates based on prefixLength. If provided, used as-is (custom address space).",
  ).nullish(),
});

const EnclaveDefaultSettingsModelInput = z.object({
  "diagnosticDestination": z.string().describe(
    "Diagnostic Destination. Known values: CommunityOnly, EnclaveOnly, Both, Unspecified.",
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

const MandatoryApproverInput = z.object({
  "approverEntraId": z.string().describe("EntraId of the approver"),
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

const VirtualEnclaveApprovalSettingsInput = z.object({
  "enclaveEndpointUpdate": ApprovalSettingConfigurationInput.describe(
    "Approval configuration for enclave endpoint updates.",
  ).nullish(),
  "connectionCreation": ApprovalSettingConfigurationInput.describe(
    "Approval configuration for connection creation.",
  ).nullish(),
  "connectionUpdate": ApprovalSettingConfigurationInput.describe(
    "Approval configuration for connection updates.",
  ).nullish(),
  "enclaveMaintenanceMode": ApprovalSettingConfigurationInput.describe(
    "Approval configuration for enclave maintenance mode.",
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

const VirtualEnclavePropertiesInput = z.object({
  "enclaveVirtualNetwork": EnclaveVirtualNetworkModelInput.describe(
    "Virtual Network.",
  ),
  "communityResourceId": z.string().describe(
    "Community Resource Id. Set at create; cannot change.",
  ),
  "bastionEnabled": z.boolean().describe(
    "Deploy Bastion service (True or False).",
  ).nullish(),
  "workloadResourceVisibility": z.string().describe(
    "Specifies whether resources in the workload resource group(s) are visible through standard RBAC Known values: Enabled, Disabled.",
  ).nullish(),
  "rbacInheritance": z.string().describe(
    "Controls whether standard Azure RBAC role inheritance applies to the workload resource group(s) Known values: Enabled, Disabled.",
  ).nullish(),
  "enclaveRoleAssignments": z.array(RoleAssignmentItemInput).describe(
    "Enclave role assignments",
  ).nullish(),
  "workloadRoleAssignments": z.array(RoleAssignmentItemInput).describe(
    "Workload role assignments",
  ).nullish(),
  "governedServiceList": z.array(GovernedServiceItemInput).describe(
    "Enclave specific policies",
  ).nullish(),
  "addressSpaces": z.array(AddressSpaceEntryInput).describe(
    "Customer-requested address spaces for the enclave. Supports multiple entries. Each entry specifies a prefixLength for the RP to allocate, or a custom addressSpace CIDR. The RP returns these entries exactly as provided; allocated values are reported in computedAddressSpaces.",
  ).nullish(),
  "subnetConfigurations": z.array(SubnetConfigurationInput).describe(
    "Subnet configurations for the enclave network.",
  ).nullish(),
  "allowSubnetCommunication": z.boolean().describe(
    "Whether subnets within the enclave can communicate with each other. Set at create; cannot change.",
  ).nullish(),
  "enclaveDefaultSettings": EnclaveDefaultSettingsModelInput.describe(
    "Enclave default settings.",
  ).nullish(),
  "maintenanceModeConfiguration": MaintenanceModeConfigurationModelInput
    .describe("Maintenance Mode configuration.").nullish(),
  "dedicatedHubResourceId": z.string().describe("DedicatedHub Resource ID.")
    .nullish(),
  "approvalSettings": VirtualEnclaveApprovalSettingsInput.describe(
    "Approval requirements for various actions on the enclave's resources.",
  ).nullish(),
  "monitoringSettings": MonitoringSettingsModelInput.describe(
    "Virtual Enclave Monitoring Settings for diagnostic and virtual network flow logs",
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

const SubnetConfigurationCreate: z.ZodType = z.object({
  "subnetName": z.string().nullish(),
  "networkPrefixSize": z.number().int().nullish(),
  "subnetDelegation": z.string().nullish(),
  "subnetPurpose": z.string().nullish(),
});

const EnclaveVirtualNetworkModelCreate: z.ZodType = z.object({
  "networkName": z.string().nullish(),
  "networkSize": z.string().nullish(),
  "customCidrRange": z.string().nullish(),
  "subnetConfigurations": z.array(SubnetConfigurationCreate).nullish(),
  "allowSubnetCommunication": z.boolean().nullish(),
  "connectToAzureServices": z.boolean().nullish(),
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

const GovernedServiceItemCreate: z.ZodType = z.object({
  "serviceId": z.string().nullish(),
  "option": z.string().nullish(),
  "enforcement": z.string().nullish(),
  "auditOnly": z.boolean().nullish(),
  "policyAction": z.string().nullish(),
});

const AddressSpaceEntryCreate: z.ZodType = z.object({
  "prefixLength": z.number().int().nullish(),
  "addressSpace": z.string().nullish(),
});

const EnclaveDefaultSettingsModelCreate: z.ZodType = z.object({
  "diagnosticDestination": z.string().nullish(),
});

const MaintenanceModeConfigurationModelCreate: z.ZodType = z.object({
  "mode": z.string().nullish(),
  "principals": z.array(PrincipalCreate).nullish(),
  "justification": z.string().nullish(),
});

const MandatoryApproverCreate: z.ZodType = z.object({
  "approverEntraId": z.string().nullish(),
});

const ApprovalSettingConfigurationCreate: z.ZodType = z.object({
  "approvalPolicy": z.string().nullish(),
  "minimumApproversRequired": z.number().int().nullish(),
  "mandatoryApprovers": z.array(MandatoryApproverCreate).nullish(),
});

const VirtualEnclaveApprovalSettingsCreate: z.ZodType = z.object({
  "enclaveEndpointUpdate": ApprovalSettingConfigurationCreate.nullish(),
  "connectionCreation": ApprovalSettingConfigurationCreate.nullish(),
  "connectionUpdate": ApprovalSettingConfigurationCreate.nullish(),
  "enclaveMaintenanceMode": ApprovalSettingConfigurationCreate.nullish(),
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

const VirtualEnclavePropertiesCreate: z.ZodType = z.object({
  "enclaveVirtualNetwork": EnclaveVirtualNetworkModelCreate.nullish(),
  "communityResourceId": z.string().nullish(),
  "bastionEnabled": z.boolean().nullish(),
  "workloadResourceVisibility": z.string().nullish(),
  "rbacInheritance": z.string().nullish(),
  "enclaveRoleAssignments": z.array(RoleAssignmentItemCreate).nullish(),
  "workloadRoleAssignments": z.array(RoleAssignmentItemCreate).nullish(),
  "governedServiceList": z.array(GovernedServiceItemCreate).nullish(),
  "addressSpaces": z.array(AddressSpaceEntryCreate).nullish(),
  "subnetConfigurations": z.array(SubnetConfigurationCreate).nullish(),
  "allowSubnetCommunication": z.boolean().nullish(),
  "enclaveDefaultSettings": EnclaveDefaultSettingsModelCreate.nullish(),
  "maintenanceModeConfiguration": MaintenanceModeConfigurationModelCreate
    .nullish(),
  "dedicatedHubResourceId": z.string().nullish(),
  "approvalSettings": VirtualEnclaveApprovalSettingsCreate.nullish(),
  "monitoringSettings": MonitoringSettingsModelCreate.nullish(),
});

const UserAssignedIdentityCreate: z.ZodType = z.object({});

const ManagedServiceIdentityCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityCreate.nullable().nullable(),
  ).nullish(),
});

const SubnetConfigurationUpdate: z.ZodType = z.object({
  "subnetName": z.string().nullish(),
  "networkPrefixSize": z.number().int().nullish(),
  "subnetDelegation": z.string().nullish(),
  "subnetPurpose": z.string().nullish(),
});

const EnclaveVirtualNetworkModelUpdate: z.ZodType = z.object({
  "networkName": z.string().nullish(),
  "subnetConfigurations": z.array(SubnetConfigurationUpdate).nullish(),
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

const GovernedServiceItemUpdate: z.ZodType = z.object({
  "serviceId": z.string().nullish(),
  "option": z.string().nullish(),
  "enforcement": z.string().nullish(),
  "auditOnly": z.boolean().nullish(),
  "policyAction": z.string().nullish(),
});

const AddressSpaceEntryUpdate: z.ZodType = z.object({
  "prefixLength": z.number().int().nullish(),
  "addressSpace": z.string().nullish(),
});

const EnclaveDefaultSettingsPatchModelUpdate: z.ZodType = z.object({
  "diagnosticDestination": z.string().nullish(),
});

const MaintenanceModeConfigurationPatchModelUpdate: z.ZodType = z.object({
  "mode": z.string().nullish(),
  "principals": z.array(PrincipalUpdate).nullish(),
  "justification": z.string().nullish(),
});

const MandatoryApproverUpdate: z.ZodType = z.object({
  "approverEntraId": z.string().nullish(),
});

const ApprovalSettingConfigurationUpdate: z.ZodType = z.object({
  "approvalPolicy": z.string().nullish(),
  "minimumApproversRequired": z.number().int().nullish(),
  "mandatoryApprovers": z.array(MandatoryApproverUpdate).nullish(),
});

const VirtualEnclaveApprovalSettingsPatchPropertiesUpdate: z.ZodType = z.object(
  {
    "enclaveEndpointUpdate": ApprovalSettingConfigurationUpdate.nullish(),
    "connectionCreation": ApprovalSettingConfigurationUpdate.nullish(),
    "connectionUpdate": ApprovalSettingConfigurationUpdate.nullish(),
    "enclaveMaintenanceMode": ApprovalSettingConfigurationUpdate.nullish(),
  },
);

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

const VirtualEnclavePatchPropertiesUpdate: z.ZodType = z.object({
  "enclaveVirtualNetwork": EnclaveVirtualNetworkModelUpdate.nullish(),
  "bastionEnabled": z.boolean().nullish(),
  "workloadResourceVisibility": z.string().nullish(),
  "rbacInheritance": z.string().nullish(),
  "enclaveRoleAssignments": z.array(RoleAssignmentItemUpdate).nullish(),
  "workloadRoleAssignments": z.array(RoleAssignmentItemUpdate).nullish(),
  "governedServiceList": z.array(GovernedServiceItemUpdate).nullish(),
  "addressSpaces": z.array(AddressSpaceEntryUpdate).nullish(),
  "subnetConfigurations": z.array(SubnetConfigurationUpdate).nullish(),
  "enclaveDefaultSettings": EnclaveDefaultSettingsPatchModelUpdate.nullish(),
  "maintenanceModeConfiguration": MaintenanceModeConfigurationPatchModelUpdate
    .nullish(),
  "dedicatedHubResourceId": z.string().nullish(),
  "approvalSettings": VirtualEnclaveApprovalSettingsPatchPropertiesUpdate
    .nullish(),
  "monitoringSettings": MonitoringSettingsPatchModelUpdate.nullish(),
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

const SubnetConfiguration = z.looseObject({
  "subnetName": z.string().describe("Subnet name.").nullish(),
  "subnetResourceId": z.string().describe("Subnet Resource ID.").nullish(),
  "networkPrefixSize": z.number().int().describe("Network prefix size.")
    .nullish(),
  "subnetDelegation": z.string().describe("Subnet delegation.").nullish(),
  "addressPrefix": z.string().describe("Address prefix.").nullish(),
  "networkSecurityGroupResourceId": z.string().describe(
    "Network security group ID.",
  ).nullish(),
  "subnetPurpose": z.string().describe(
    "The purpose of the subnet, used to determine automatic configuration behavior.",
  ).nullish(),
});

const EnclaveVirtualNetworkModel = z.looseObject({
  "networkName": z.string().describe("Network Name.").nullish(),
  "networkSize": z.string().describe("Network Size.").nullish(),
  "customCidrRange": z.string().describe("Custom CIDR Range.").nullish(),
  "subnetConfigurations": z.array(SubnetConfiguration).describe(
    "Subnet Configurations.",
  ).nullish(),
  "allowSubnetCommunication": z.boolean().describe(
    "Allow Subnet Communication.",
  ).nullish(),
  "connectToAzureServices": z.boolean().describe(
    "Connect to Azure Services (True or False).",
  ).nullish(),
});

const EnclaveAddressSpacesModel = z.looseObject({
  "enclaveAddressSpace": z.string().describe("Enclave Address Space").nullish(),
  "managedAddressSpace": z.string().describe("Managed Address Space").nullish(),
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

const AddressSpaceEntry = z.looseObject({
  "prefixLength": z.number().int().describe(
    "CIDR prefix length (e.g., 22, 23, 24). Determines the size of the address space.",
  ).nullish(),
  "addressSpace": z.string().describe(
    "CIDR notation address space (e.g., '10.0.0.0/23'). Optional — if omitted, RP allocates based on prefixLength. If provided, used as-is (custom address space).",
  ).nullish(),
});

const ComputedAddressSpaceEntry = z.looseObject({
  "prefixLength": z.number().int().describe(
    "CIDR prefix length of the address space.",
  ).nullish(),
  "addressSpace": z.string().describe(
    "CIDR notation address space allocated to the enclave (e.g., '10.0.0.0/23').",
  ).nullish(),
  "ownership": z.string().describe(
    "Indicates whether this address space is customer-managed or product-managed.",
  ).nullish(),
});

const EnclaveDefaultSettingsModel = z.looseObject({
  "keyVaultResourceId": z.string().describe("Key Vault Resource Id.").nullish(),
  "storageAccountResourceId": z.string().describe(
    "Storage Account Resource Id.",
  ).nullish(),
  "logAnalyticsResourceIdCollection": z.array(z.string()).describe(
    "Log Analytics Resource Ids.",
  ).nullish(),
  "diagnosticDestination": z.string().describe("Diagnostic Destination.")
    .nullish(),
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

const MandatoryApprover = z.looseObject({
  "approverEntraId": z.string().describe("EntraId of the approver").nullish(),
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

const VirtualEnclaveApprovalSettings = z.looseObject({
  "enclaveEndpointUpdate": ApprovalSettingConfiguration.describe(
    "Approval configuration for enclave endpoint updates.",
  ).nullish(),
  "connectionCreation": ApprovalSettingConfiguration.describe(
    "Approval configuration for connection creation.",
  ).nullish(),
  "connectionUpdate": ApprovalSettingConfiguration.describe(
    "Approval configuration for connection updates.",
  ).nullish(),
  "enclaveMaintenanceMode": ApprovalSettingConfiguration.describe(
    "Approval configuration for enclave maintenance mode.",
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

const VirtualEnclaveProperties = z.looseObject({
  "provisioningState": z.union([
    z.string(),
    z.literal("Accepted"),
    z.literal("Creating"),
    z.literal("Deleting"),
    z.literal("NotSpecified"),
    z.literal("Running"),
    z.literal("Updating"),
  ]).describe("Provisioning State.").nullish(),
  "enclaveVirtualNetwork": EnclaveVirtualNetworkModel.describe(
    "Virtual Network.",
  ).nullish(),
  "enclaveAddressSpaces": EnclaveAddressSpacesModel.describe(
    "Enclave Address Spaces",
  ).nullish(),
  "communityResourceId": z.string().describe("Community Resource Id.")
    .nullish(),
  "resourceCollection": z.array(z.string()).describe(
    "List of resource ids created by Virtual Enclave.",
  ).nullish(),
  "managedResourceGroupName": z.string().describe(
    "Managed resource group name.",
  ).nullish(),
  "managedOnBehalfOfConfiguration": ManagedOnBehalfOfConfiguration.describe(
    "Managed On Behalf Of Configuration.",
  ).nullish(),
  "bastionEnabled": z.boolean().describe(
    "Deploy Bastion service (True or False).",
  ).nullish(),
  "workloadResourceVisibility": z.string().describe(
    "Specifies whether resources in the workload resource group(s) are visible through standard RBAC",
  ).nullish(),
  "rbacInheritance": z.string().describe(
    "Controls whether standard Azure RBAC role inheritance applies to the workload resource group(s)",
  ).nullish(),
  "enclaveRoleAssignments": z.array(RoleAssignmentItem).describe(
    "Enclave role assignments",
  ).nullish(),
  "workloadRoleAssignments": z.array(RoleAssignmentItem).describe(
    "Workload role assignments",
  ).nullish(),
  "governedServiceList": z.array(GovernedServiceItem).describe(
    "Enclave specific policies",
  ).nullish(),
  "addressSpaces": z.array(AddressSpaceEntry).describe(
    "Customer-requested address spaces for the enclave. Supports multiple entries. Each entry specifies a prefixLength for the RP to allocate, or a custom addressSpace CIDR. The RP returns these entries exactly as provided; allocated values are reported in computedAddressSpaces.",
  ).nullish(),
  "computedAddressSpaces": z.array(ComputedAddressSpaceEntry).describe(
    "Address spaces computed by the RP for the enclave. Contains an entry for each customer-requested address space with its allocated CIDR, followed by the product-managed address space.",
  ).nullish(),
  "networkName": z.string().describe(
    "The name of the enclave's virtual network.",
  ).nullish(),
  "subnetConfigurations": z.array(SubnetConfiguration).describe(
    "Subnet configurations for the enclave network.",
  ).nullish(),
  "allowSubnetCommunication": z.boolean().describe(
    "Whether subnets within the enclave can communicate with each other.",
  ).nullish(),
  "enclaveDefaultSettings": EnclaveDefaultSettingsModel.describe(
    "Enclave default settings.",
  ).nullish(),
  "maintenanceModeConfiguration": MaintenanceModeConfigurationModel.describe(
    "Maintenance Mode configuration.",
  ).nullish(),
  "dedicatedHubResourceId": z.string().describe("DedicatedHub Resource ID.")
    .nullish(),
  "approvalSettings": VirtualEnclaveApprovalSettings.describe(
    "Approval requirements for various actions on the enclave's resources.",
  ).nullish(),
  "monitoringSettings": MonitoringSettingsModel.describe(
    "Virtual Enclave Monitoring Settings for diagnostic and virtual network flow logs",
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

const EnclaveResource = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the enclaveResource Resource")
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
  "properties": VirtualEnclaveProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
  "identity": ManagedServiceIdentity.describe(
    "The managed service identities assigned to this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": VirtualEnclavePropertiesCreate.nullish(),
  "identity": ManagedServiceIdentityCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": VirtualEnclavePatchPropertiesUpdate.nullish(),
  "identity": ManagedServiceIdentityUpdate.nullish(),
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
  "name": z.string().describe(
    "Name of the virtual-enclave (path parameter virtualEnclaveName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": z.object({
    "enclaveVirtualNetwork": EnclaveVirtualNetworkModelInput.describe(
      "Virtual Network.",
    ).nullish(),
    "communityResourceId": z.string().describe(
      "Community Resource Id. Set at create; cannot change.",
    ).nullish(),
    "bastionEnabled": z.boolean().describe(
      "Deploy Bastion service (True or False).",
    ).nullish(),
    "workloadResourceVisibility": z.string().describe(
      "Specifies whether resources in the workload resource group(s) are visible through standard RBAC Known values: Enabled, Disabled.",
    ).nullish(),
    "rbacInheritance": z.string().describe(
      "Controls whether standard Azure RBAC role inheritance applies to the workload resource group(s) Known values: Enabled, Disabled.",
    ).nullish(),
    "enclaveRoleAssignments": z.array(RoleAssignmentItemInput).describe(
      "Enclave role assignments",
    ).nullish(),
    "workloadRoleAssignments": z.array(RoleAssignmentItemInput).describe(
      "Workload role assignments",
    ).nullish(),
    "governedServiceList": z.array(GovernedServiceItemInput).describe(
      "Enclave specific policies",
    ).nullish(),
    "addressSpaces": z.array(AddressSpaceEntryInput).describe(
      "Customer-requested address spaces for the enclave. Supports multiple entries. Each entry specifies a prefixLength for the RP to allocate, or a custom addressSpace CIDR. The RP returns these entries exactly as provided; allocated values are reported in computedAddressSpaces.",
    ).nullish(),
    "subnetConfigurations": z.array(SubnetConfigurationInput).describe(
      "Subnet configurations for the enclave network.",
    ).nullish(),
    "allowSubnetCommunication": z.boolean().describe(
      "Whether subnets within the enclave can communicate with each other. Set at create; cannot change.",
    ).nullish(),
    "enclaveDefaultSettings": z.object({
      "diagnosticDestination": z.string().describe(
        "Diagnostic Destination. Known values: CommunityOnly, EnclaveOnly, Both, Unspecified.",
      ).nullish(),
    }).describe("Enclave default settings.").nullish(),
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
    "dedicatedHubResourceId": z.string().describe("DedicatedHub Resource ID.")
      .nullish(),
    "approvalSettings": z.object({
      "enclaveEndpointUpdate": ApprovalSettingConfigurationInput.describe(
        "Approval configuration for enclave endpoint updates.",
      ).nullish(),
      "connectionCreation": ApprovalSettingConfigurationInput.describe(
        "Approval configuration for connection creation.",
      ).nullish(),
      "connectionUpdate": ApprovalSettingConfigurationInput.describe(
        "Approval configuration for connection updates.",
      ).nullish(),
      "enclaveMaintenanceMode": ApprovalSettingConfigurationInput.describe(
        "Approval configuration for enclave maintenance mode.",
      ).nullish(),
    }).describe(
      "Approval requirements for various actions on the enclave's resources.",
    ).nullish(),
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
      "Virtual Enclave Monitoring Settings for diagnostic and virtual network flow logs",
    ).nullish(),
  }).describe("The resource-specific properties for this resource.").nullish(),
  "identity": ManagedServiceIdentityInput.describe(
    "The managed service identities assigned to this resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Mission/virtualEnclaves. Registered at `@swamp/azure/mission/virtual-enclave`. */
export const model = {
  type: "@swamp/azure/mission/virtual-enclave",
  version: "2026.12.17.1",
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description: "Microsoft.Mission/virtualEnclaves as last read from Azure",
      schema: EnclaveResource,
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
      description: "A virtual-enclave found by list, named from its ARM ID",
      schema: EnclaveResource,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the virtual-enclave, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a EnclaveResource",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the virtual-enclave is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update a EnclaveResource",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete a EnclaveResource",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List virtual-enclave resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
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
    "handleApprovalCreation": {
      description: "Callback that triggers on approval state change.",
      arguments: z.object({
        "resourceId": z.string().describe(
          "Resource Id of the item being approved or rejected",
        ).nullish(),
        "resourceRequestAction": z.string().describe(
          "Resource request action indicating action which needed to be performed upon calling approval-callback post action Known values: Create, Delete, Update, Reset.",
        ).nullish(),
        "approvalStatus": z.string().describe(
          "Approval status indicating 'Approved' or 'Rejected' Known values: Approved, Rejected.",
        ).nullish(),
        "approvalCallbackPayload": z.string().describe(
          "Payload requested by client upon approval action",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["handleApprovalCreation"],
          "handleApprovalCreation",
          args,
          true,
        ),
    },
    "handleApprovalDeletion": {
      description: "Callback that triggers on approval deletion state change.",
      arguments: z.object({
        "resourceRequestAction": z.string().describe(
          "Resource request action indicating action which needed to be performed upon calling approval-deletion-callback post action Known values: Create, Delete, Update.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["handleApprovalDeletion"],
          "handleApprovalDeletion",
          args,
          true,
        ),
    },
  },
};
