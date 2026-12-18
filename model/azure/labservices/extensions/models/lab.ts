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

// Auto-generated extension model for @swamp/azure/labservices/lab
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.LabServices/labs.
 *
 * Returns the properties of a lab resource.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.LabServices/labs/{labName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-06-07",
      "2022-08-01",
      "2021-11-15-preview",
      "2021-10-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.LabServices/labs/{labName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-06-07",
      "2022-08-01",
      "2021-11-15-preview",
      "2021-10-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.LabServices/labs/{labName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-06-07",
      "2022-08-01",
      "2021-11-15-preview",
      "2021-10-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.LabServices/labs/{labName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2023-06-07",
      "2022-08-01",
      "2021-11-15-preview",
      "2021-10-01-preview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.LabServices/labs",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-06-07",
      "2022-08-01",
      "2021-11-15-preview",
      "2021-10-01-preview",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.LabServices/labs",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-06-07",
      "2022-08-01",
      "2021-11-15-preview",
      "2021-10-01-preview",
    ],
  },
  "publish": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.LabServices/labs/{labName}/publish",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2023-06-07",
      "2022-08-01",
      "2021-11-15-preview",
      "2021-10-01-preview",
    ],
  },
  "syncGroup": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.LabServices/labs/{labName}/syncGroup",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2023-06-07",
      "2022-08-01",
      "2021-11-15-preview",
      "2021-10-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.LabServices",
    "resourceType": "labs",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.LabServices/labs/{labName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "labName": "name",
    },
    "knownApiVersions": [
      "2023-06-07",
      "2022-08-01",
      "2021-11-15-preview",
      "2021-10-01-preview",
    ],
    "fieldVersions": [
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
        "properties",
        "2022-08-01",
        null,
      ],
      [
        "properties.autoShutdownProfile",
        "2022-08-01",
        null,
      ],
      [
        "properties.autoShutdownProfile.shutdownOnDisconnect",
        "2022-08-01",
        null,
      ],
      [
        "properties.autoShutdownProfile.shutdownWhenNotConnected",
        "2022-08-01",
        null,
      ],
      [
        "properties.autoShutdownProfile.shutdownOnIdle",
        "2022-08-01",
        null,
      ],
      [
        "properties.autoShutdownProfile.disconnectDelay",
        "2022-08-01",
        null,
      ],
      [
        "properties.autoShutdownProfile.noConnectDelay",
        "2022-08-01",
        null,
      ],
      [
        "properties.autoShutdownProfile.idleDelay",
        "2022-08-01",
        null,
      ],
      [
        "properties.connectionProfile",
        "2022-08-01",
        null,
      ],
      [
        "properties.connectionProfile.webSshAccess",
        "2022-08-01",
        null,
      ],
      [
        "properties.connectionProfile.webRdpAccess",
        "2022-08-01",
        null,
      ],
      [
        "properties.connectionProfile.clientSshAccess",
        "2022-08-01",
        null,
      ],
      [
        "properties.connectionProfile.clientRdpAccess",
        "2022-08-01",
        null,
      ],
      [
        "properties.virtualMachineProfile",
        "2022-08-01",
        null,
      ],
      [
        "properties.virtualMachineProfile.createOption",
        "2022-08-01",
        null,
      ],
      [
        "properties.virtualMachineProfile.imageReference",
        "2022-08-01",
        null,
      ],
      [
        "properties.virtualMachineProfile.imageReference.id",
        "2022-08-01",
        null,
      ],
      [
        "properties.virtualMachineProfile.imageReference.offer",
        "2022-08-01",
        null,
      ],
      [
        "properties.virtualMachineProfile.imageReference.publisher",
        "2022-08-01",
        null,
      ],
      [
        "properties.virtualMachineProfile.imageReference.sku",
        "2022-08-01",
        null,
      ],
      [
        "properties.virtualMachineProfile.imageReference.version",
        "2022-08-01",
        null,
      ],
      [
        "properties.virtualMachineProfile.sku",
        "2022-08-01",
        null,
      ],
      [
        "properties.virtualMachineProfile.sku.name",
        "2022-08-01",
        null,
      ],
      [
        "properties.virtualMachineProfile.sku.tier",
        "2022-08-01",
        null,
      ],
      [
        "properties.virtualMachineProfile.sku.size",
        "2022-08-01",
        null,
      ],
      [
        "properties.virtualMachineProfile.sku.family",
        "2022-08-01",
        null,
      ],
      [
        "properties.virtualMachineProfile.sku.capacity",
        "2022-08-01",
        null,
      ],
      [
        "properties.virtualMachineProfile.additionalCapabilities",
        "2022-08-01",
        null,
      ],
      [
        "properties.virtualMachineProfile.additionalCapabilities.installGpuDrivers",
        "2022-08-01",
        null,
      ],
      [
        "properties.virtualMachineProfile.usageQuota",
        "2022-08-01",
        null,
      ],
      [
        "properties.virtualMachineProfile.useSharedPassword",
        "2022-08-01",
        null,
      ],
      [
        "properties.virtualMachineProfile.adminUser",
        "2022-08-01",
        null,
      ],
      [
        "properties.virtualMachineProfile.adminUser.username",
        "2022-08-01",
        null,
      ],
      [
        "properties.virtualMachineProfile.adminUser.password",
        "2022-08-01",
        null,
      ],
      [
        "properties.virtualMachineProfile.nonAdminUser",
        "2022-08-01",
        null,
      ],
      [
        "properties.virtualMachineProfile.nonAdminUser.username",
        "2022-08-01",
        null,
      ],
      [
        "properties.virtualMachineProfile.nonAdminUser.password",
        "2022-08-01",
        null,
      ],
      [
        "properties.securityProfile",
        "2022-08-01",
        null,
      ],
      [
        "properties.securityProfile.openAccess",
        "2022-08-01",
        null,
      ],
      [
        "properties.rosterProfile",
        "2022-08-01",
        null,
      ],
      [
        "properties.rosterProfile.activeDirectoryGroupId",
        "2022-08-01",
        null,
      ],
      [
        "properties.rosterProfile.ltiContextId",
        "2022-08-01",
        null,
      ],
      [
        "properties.rosterProfile.lmsInstance",
        "2022-08-01",
        null,
      ],
      [
        "properties.rosterProfile.ltiClientId",
        "2022-08-01",
        null,
      ],
      [
        "properties.rosterProfile.ltiRosterEndpoint",
        "2022-08-01",
        null,
      ],
      [
        "properties.labPlanId",
        "2022-08-01",
        null,
      ],
      [
        "properties.title",
        "2022-08-01",
        null,
      ],
      [
        "properties.description",
        "2022-08-01",
        null,
      ],
      [
        "properties.networkProfile",
        "2022-08-01",
        null,
      ],
      [
        "properties.networkProfile.subnetId",
        "2022-08-01",
        null,
      ],
      [
        "properties.networkProfile.loadBalancerId",
        "2022-08-01",
        null,
      ],
      [
        "properties.networkProfile.publicIpId",
        "2022-08-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const AutoShutdownProfileInput = z.object({
  "shutdownOnDisconnect": z.enum(["Enabled", "Disabled"]).describe(
    "Whether shutdown on disconnect is enabled",
  ).nullish(),
  "shutdownWhenNotConnected": z.enum(["Enabled", "Disabled"]).describe(
    "Whether a VM will get shutdown when it hasn't been connected to after a period of time.",
  ).nullish(),
  "shutdownOnIdle": z.enum(["None", "UserAbsence", "LowUsage"]).describe(
    "Whether a VM will get shutdown when it has idled for a period of time.",
  ).nullish(),
  "disconnectDelay": z.string().describe(
    "The amount of time a VM will stay running after a user disconnects if this behavior is enabled.",
  ).nullish(),
  "noConnectDelay": z.string().describe(
    "The amount of time a VM will stay running before it is shutdown if no connection is made and this behavior is enabled.",
  ).nullish(),
  "idleDelay": z.string().describe(
    "The amount of time a VM will idle before it is shutdown if this behavior is enabled.",
  ).nullish(),
});

const ConnectionProfileInput = z.object({
  "webSshAccess": z.enum(["Public", "Private", "None"]).describe(
    "The enabled access level for Web Access over SSH.",
  ).nullish(),
  "webRdpAccess": z.enum(["Public", "Private", "None"]).describe(
    "The enabled access level for Web Access over RDP.",
  ).nullish(),
  "clientSshAccess": z.enum(["Public", "Private", "None"]).describe(
    "The enabled access level for Client Access over SSH.",
  ).nullish(),
  "clientRdpAccess": z.enum(["Public", "Private", "None"]).describe(
    "The enabled access level for Client Access over RDP.",
  ).nullish(),
});

const ImageReferenceInput = z.object({
  "id": z.string().describe("Image resource ID").nullish(),
  "offer": z.string().describe("The image offer if applicable.").nullish(),
  "publisher": z.string().describe("The image publisher").nullish(),
  "sku": z.string().describe("The image SKU").nullish(),
  "version": z.string().describe("The image version specified on creation.")
    .nullish(),
});

const SkuInput = z.object({
  "name": z.string().describe(
    "The name of the SKU. Ex - P3. It is typically a letter+number code",
  ),
  "tier": z.enum(["Free", "Basic", "Standard", "Premium"]).describe(
    "This field is required to be implemented by the Resource Provider if the service has more than one tier, but is not required on a PUT.",
  ).nullish(),
  "size": z.string().describe(
    "The SKU size. When the name field is the combination of tier and some other value, this would be the standalone code. ",
  ).nullish(),
  "family": z.string().describe(
    "If the service has different generations of hardware, for the same SKU, then that can be captured here.",
  ).nullish(),
  "capacity": z.number().int().describe(
    "If the SKU supports scale out/in then the capacity integer should be included. If scale out/in is not possible for the resource this may be omitted.",
  ).nullish(),
});

const VirtualMachineAdditionalCapabilitiesInput = z.object({
  "installGpuDrivers": z.enum(["Enabled", "Disabled"]).describe(
    "Flag to pre-install dedicated GPU drivers.",
  ).nullish(),
});

const CredentialsInput = z.object({
  "username": z.string().describe(
    "The username to use when signing in to lab VMs. Set at create; cannot change.",
  ),
  "password": z.string().meta({ sensitive: true }).describe(
    "The password for the user. This is required for the TemplateVM createOption. Set at create; cannot change.",
  ).nullish(),
});

const VirtualMachineProfileInput = z.object({
  "createOption": z.enum(["Image", "TemplateVM"]).describe(
    "Indicates what lab virtual machines are created from. Set at create; cannot change.",
  ),
  "imageReference": ImageReferenceInput.describe(
    "The image configuration for lab virtual machines. Set at create; cannot change.",
  ),
  "sku": SkuInput.describe(
    "The SKU for the lab. Defines the type of virtual machines used in the lab. Set at create; cannot change.",
  ),
  "additionalCapabilities": VirtualMachineAdditionalCapabilitiesInput.describe(
    "Additional VM capabilities. Set at create; cannot change.",
  ).nullish(),
  "usageQuota": z.string().describe(
    "The initial quota alloted to each lab user. Must be a time span between 0 and 9999 hours.",
  ),
  "useSharedPassword": z.enum(["Enabled", "Disabled"]).describe(
    "Enabling this option will use the same password for all user VMs. Set at create; cannot change.",
  ).nullish(),
  "adminUser": CredentialsInput.describe(
    "Credentials for the admin user on the VM.",
  ),
  "nonAdminUser": CredentialsInput.describe(
    "Credentials for the non-admin user on the VM, if one exists.",
  ).nullish(),
});

const SecurityProfileInput = z.object({
  "openAccess": z.enum(["Enabled", "Disabled"]).describe(
    "Whether any user or only specified users can register to a lab.",
  ).nullish(),
});

const RosterProfileInput = z.object({
  "activeDirectoryGroupId": z.string().describe(
    "The AAD group ID which this lab roster is populated from. Having this set enables AAD sync mode.",
  ).nullish(),
  "ltiContextId": z.string().describe(
    "The unique context identifier for the lab in the lms.",
  ).nullish(),
  "lmsInstance": z.string().describe(
    "The base URI identifying the lms instance.",
  ).nullish(),
  "ltiClientId": z.string().describe(
    "The unique id of the azure lab services tool in the lms.",
  ).nullish(),
  "ltiRosterEndpoint": z.string().describe(
    "The uri of the names and roles service endpoint on the lms for the class attached to this lab.",
  ).nullish(),
});

const LabNetworkProfileInput = z.object({
  "subnetId": z.string().describe("The external subnet resource id").nullish(),
  "loadBalancerId": z.string().describe(
    "The external load balancer resource id",
  ).nullish(),
  "publicIpId": z.string().describe("The external public IP resource id")
    .nullish(),
});

const LabPropertiesInput = z.object({
  "autoShutdownProfile": AutoShutdownProfileInput.describe(
    "The resource auto shutdown configuration for the lab. This controls whether actions are taken on resources that are sitting idle.",
  ),
  "connectionProfile": ConnectionProfileInput.describe(
    "The connection profile for the lab. This controls settings such as web access to lab resources or whether RDP or SSH ports are open.",
  ),
  "virtualMachineProfile": VirtualMachineProfileInput.describe(
    "The profile used for creating lab virtual machines.",
  ),
  "securityProfile": SecurityProfileInput.describe("The lab security profile."),
  "rosterProfile": RosterProfileInput.describe(
    "The lab user list management profile.",
  ).nullish(),
  "labPlanId": z.string().describe(
    "The ID of the lab plan. Used during resource creation to provide defaults and acts as a permission container when creating a lab via labs.azure.com. Setting a labPlanId on an existing lab provides organization..",
  ).nullish(),
  "title": z.string().describe("The title of the lab.").nullish(),
  "description": z.string().describe("The description of the lab.").nullish(),
  "networkProfile": LabNetworkProfileInput.describe(
    "The network profile for the lab, typically applied via a lab plan. This profile cannot be modified once a lab has been created. Set at create; cannot change.",
  ).nullish(),
});

const AutoShutdownProfileCreate: z.ZodType = z.object({
  "shutdownOnDisconnect": z.string().nullish(),
  "shutdownWhenNotConnected": z.string().nullish(),
  "shutdownOnIdle": z.string().nullish(),
  "disconnectDelay": z.string().nullish(),
  "noConnectDelay": z.string().nullish(),
  "idleDelay": z.string().nullish(),
});

const ConnectionProfileCreate: z.ZodType = z.object({
  "webSshAccess": z.string().nullish(),
  "webRdpAccess": z.string().nullish(),
  "clientSshAccess": z.string().nullish(),
  "clientRdpAccess": z.string().nullish(),
});

const ImageReferenceCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "offer": z.string().nullish(),
  "publisher": z.string().nullish(),
  "sku": z.string().nullish(),
  "version": z.string().nullish(),
});

const SkuCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "tier": z.string().nullish(),
  "size": z.string().nullish(),
  "family": z.string().nullish(),
  "capacity": z.number().int().nullish(),
});

const VirtualMachineAdditionalCapabilitiesCreate: z.ZodType = z.object({
  "installGpuDrivers": z.string().nullish(),
});

const CredentialsCreate: z.ZodType = z.object({
  "username": z.string().nullish(),
  "password": z.string().nullish(),
});

const VirtualMachineProfileCreate: z.ZodType = z.object({
  "createOption": z.string().nullish(),
  "imageReference": ImageReferenceCreate.nullish(),
  "sku": SkuCreate.nullish(),
  "additionalCapabilities": VirtualMachineAdditionalCapabilitiesCreate
    .nullish(),
  "usageQuota": z.string().nullish(),
  "useSharedPassword": z.string().nullish(),
  "adminUser": CredentialsCreate.nullish(),
  "nonAdminUser": CredentialsCreate.nullish(),
});

const SecurityProfileCreate: z.ZodType = z.object({
  "openAccess": z.string().nullish(),
});

const RosterProfileCreate: z.ZodType = z.object({
  "activeDirectoryGroupId": z.string().nullish(),
  "ltiContextId": z.string().nullish(),
  "lmsInstance": z.string().nullish(),
  "ltiClientId": z.string().nullish(),
  "ltiRosterEndpoint": z.string().nullish(),
});

const LabNetworkProfileCreate: z.ZodType = z.object({
  "subnetId": z.string().nullish(),
  "loadBalancerId": z.string().nullish(),
  "publicIpId": z.string().nullish(),
});

const LabPropertiesCreate: z.ZodType = z.object({
  "autoShutdownProfile": AutoShutdownProfileCreate.nullish(),
  "connectionProfile": ConnectionProfileCreate.nullish(),
  "virtualMachineProfile": VirtualMachineProfileCreate.nullish(),
  "securityProfile": SecurityProfileCreate.nullish(),
  "rosterProfile": RosterProfileCreate.nullish(),
  "labPlanId": z.string().nullish(),
  "title": z.string().nullish(),
  "description": z.string().nullish(),
  "networkProfile": LabNetworkProfileCreate.nullish(),
});

const AutoShutdownProfileUpdate: z.ZodType = z.object({
  "shutdownOnDisconnect": z.string().nullish(),
  "shutdownWhenNotConnected": z.string().nullish(),
  "shutdownOnIdle": z.string().nullish(),
  "disconnectDelay": z.string().nullish(),
  "noConnectDelay": z.string().nullish(),
  "idleDelay": z.string().nullish(),
});

const ConnectionProfileUpdate: z.ZodType = z.object({
  "webSshAccess": z.string().nullish(),
  "webRdpAccess": z.string().nullish(),
  "clientSshAccess": z.string().nullish(),
  "clientRdpAccess": z.string().nullish(),
});

const CredentialsUpdate: z.ZodType = z.object({});

const VirtualMachineProfileUpdate: z.ZodType = z.object({
  "usageQuota": z.string().nullish(),
  "adminUser": CredentialsUpdate.nullish(),
  "nonAdminUser": CredentialsUpdate.nullish(),
});

const SecurityProfileUpdate: z.ZodType = z.object({
  "openAccess": z.string().nullish(),
});

const RosterProfileUpdate: z.ZodType = z.object({
  "activeDirectoryGroupId": z.string().nullish(),
  "ltiContextId": z.string().nullish(),
  "lmsInstance": z.string().nullish(),
  "ltiClientId": z.string().nullish(),
  "ltiRosterEndpoint": z.string().nullish(),
});

const LabUpdatePropertiesUpdate: z.ZodType = z.object({
  "autoShutdownProfile": AutoShutdownProfileUpdate.nullish(),
  "connectionProfile": ConnectionProfileUpdate.nullish(),
  "virtualMachineProfile": VirtualMachineProfileUpdate.nullish(),
  "securityProfile": SecurityProfileUpdate.nullish(),
  "rosterProfile": RosterProfileUpdate.nullish(),
  "labPlanId": z.string().nullish(),
  "title": z.string().nullish(),
  "description": z.string().nullish(),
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

const AutoShutdownProfile = z.looseObject({
  "shutdownOnDisconnect": z.string().describe(
    "Whether shutdown on disconnect is enabled",
  ).nullish(),
  "shutdownWhenNotConnected": z.string().describe(
    "Whether a VM will get shutdown when it hasn't been connected to after a period of time.",
  ).nullish(),
  "shutdownOnIdle": z.string().describe(
    "Whether a VM will get shutdown when it has idled for a period of time.",
  ).nullish(),
  "disconnectDelay": z.string().describe(
    "The amount of time a VM will stay running after a user disconnects if this behavior is enabled.",
  ).nullish(),
  "noConnectDelay": z.string().describe(
    "The amount of time a VM will stay running before it is shutdown if no connection is made and this behavior is enabled.",
  ).nullish(),
  "idleDelay": z.string().describe(
    "The amount of time a VM will idle before it is shutdown if this behavior is enabled.",
  ).nullish(),
});

const ConnectionProfile = z.looseObject({
  "webSshAccess": z.string().describe(
    "The enabled access level for Web Access over SSH.",
  ).nullish(),
  "webRdpAccess": z.string().describe(
    "The enabled access level for Web Access over RDP.",
  ).nullish(),
  "clientSshAccess": z.string().describe(
    "The enabled access level for Client Access over SSH.",
  ).nullish(),
  "clientRdpAccess": z.string().describe(
    "The enabled access level for Client Access over RDP.",
  ).nullish(),
});

const ImageReference = z.looseObject({
  "id": z.string().describe("Image resource ID").nullish(),
  "offer": z.string().describe("The image offer if applicable.").nullish(),
  "publisher": z.string().describe("The image publisher").nullish(),
  "sku": z.string().describe("The image SKU").nullish(),
  "version": z.string().describe("The image version specified on creation.")
    .nullish(),
  "exactVersion": z.string().describe(
    "The actual version of the image after use.",
  ).nullish(),
});

const Sku = z.looseObject({
  "name": z.string().describe(
    "The name of the SKU. Ex - P3. It is typically a letter+number code",
  ).nullish(),
  "tier": z.string().describe(
    "This field is required to be implemented by the Resource Provider if the service has more than one tier, but is not required on a PUT.",
  ).nullish(),
  "size": z.string().describe(
    "The SKU size. When the name field is the combination of tier and some other value, this would be the standalone code. ",
  ).nullish(),
  "family": z.string().describe(
    "If the service has different generations of hardware, for the same SKU, then that can be captured here.",
  ).nullish(),
  "capacity": z.number().int().describe(
    "If the SKU supports scale out/in then the capacity integer should be included. If scale out/in is not possible for the resource this may be omitted.",
  ).nullish(),
});

const VirtualMachineAdditionalCapabilities = z.looseObject({
  "installGpuDrivers": z.string().describe(
    "Flag to pre-install dedicated GPU drivers.",
  ).nullish(),
});

const Credentials = z.looseObject({
  "username": z.string().describe(
    "The username to use when signing in to lab VMs.",
  ).nullish(),
  "password": z.string().meta({ sensitive: true }).describe(
    "The password for the user. This is required for the TemplateVM createOption.",
  ).nullish(),
});

const VirtualMachineProfile = z.looseObject({
  "createOption": z.string().describe(
    "Indicates what lab virtual machines are created from.",
  ).nullish(),
  "imageReference": ImageReference.describe(
    "The image configuration for lab virtual machines.",
  ).nullish(),
  "osType": z.string().describe("The OS type of the image").nullish(),
  "sku": Sku.describe(
    "The SKU for the lab. Defines the type of virtual machines used in the lab.",
  ).nullish(),
  "additionalCapabilities": VirtualMachineAdditionalCapabilities.describe(
    "Additional VM capabilities.",
  ).nullish(),
  "usageQuota": z.string().describe(
    "The initial quota alloted to each lab user. Must be a time span between 0 and 9999 hours.",
  ).nullish(),
  "useSharedPassword": z.string().describe(
    "Enabling this option will use the same password for all user VMs.",
  ).nullish(),
  "adminUser": Credentials.describe("Credentials for the admin user on the VM.")
    .nullish(),
  "nonAdminUser": Credentials.describe(
    "Credentials for the non-admin user on the VM, if one exists.",
  ).nullish(),
});

const SecurityProfile = z.looseObject({
  "registrationCode": z.string().describe("The registration code for the lab.")
    .nullish(),
  "openAccess": z.string().describe(
    "Whether any user or only specified users can register to a lab.",
  ).nullish(),
});

const RosterProfile = z.looseObject({
  "activeDirectoryGroupId": z.string().describe(
    "The AAD group ID which this lab roster is populated from. Having this set enables AAD sync mode.",
  ).nullish(),
  "ltiContextId": z.string().describe(
    "The unique context identifier for the lab in the lms.",
  ).nullish(),
  "lmsInstance": z.string().describe(
    "The base URI identifying the lms instance.",
  ).nullish(),
  "ltiClientId": z.string().describe(
    "The unique id of the azure lab services tool in the lms.",
  ).nullish(),
  "ltiRosterEndpoint": z.string().describe(
    "The uri of the names and roles service endpoint on the lms for the class attached to this lab.",
  ).nullish(),
});

const LabNetworkProfile = z.looseObject({
  "subnetId": z.string().describe("The external subnet resource id").nullish(),
  "loadBalancerId": z.string().describe(
    "The external load balancer resource id",
  ).nullish(),
  "publicIpId": z.string().describe("The external public IP resource id")
    .nullish(),
});

const ResourceOperationError = z.looseObject({
  "timestamp": z.string().describe("The datetime of when the error occured")
    .nullish(),
  "code": z.string().describe(
    "The code that corresponds to the type of operation failure",
  ).nullish(),
  "message": z.string().describe("The operation failure message").nullish(),
  "action": z.string().describe("The operation action that failed").nullish(),
});

const LabProperties = z.looseObject({
  "autoShutdownProfile": AutoShutdownProfile.describe(
    "The resource auto shutdown configuration for the lab. This controls whether actions are taken on resources that are sitting idle.",
  ).nullish(),
  "connectionProfile": ConnectionProfile.describe(
    "The connection profile for the lab. This controls settings such as web access to lab resources or whether RDP or SSH ports are open.",
  ).nullish(),
  "virtualMachineProfile": VirtualMachineProfile.describe(
    "The profile used for creating lab virtual machines.",
  ).nullish(),
  "securityProfile": SecurityProfile.describe("The lab security profile.")
    .nullish(),
  "rosterProfile": RosterProfile.describe(
    "The lab user list management profile.",
  ).nullish(),
  "labPlanId": z.string().describe(
    "The ID of the lab plan. Used during resource creation to provide defaults and acts as a permission container when creating a lab via labs.azure.com. Setting a labPlanId on an existing lab provides organization..",
  ).nullish(),
  "title": z.string().describe("The title of the lab.").nullish(),
  "description": z.string().describe("The description of the lab.").nullish(),
  "provisioningState": z.string().describe(
    "Current provisioning state of the lab.",
  ).nullish(),
  "networkProfile": LabNetworkProfile.describe(
    "The network profile for the lab, typically applied via a lab plan. This profile cannot be modified once a lab has been created.",
  ).nullish(),
  "state": z.string().describe("The lab state.").nullish(),
  "resourceOperationError": ResourceOperationError.describe(
    "Error details of last operation done on lab.",
  ).nullish(),
});

const Lab = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the resource").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe("The geo-location where the resource lives")
    .nullish(),
  "systemData": SystemData.describe(
    "Metadata pertaining to creation and last modification of the lab.",
  ).nullish(),
  "properties": LabProperties.describe("Lab resource properties").nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": LabPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.array(z.string()).nullish(),
  "properties": LabUpdatePropertiesUpdate.nullish(),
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
  "name": z.string().describe("Name of the lab (path parameter labName).")
    .optional(),
  "tags": z.union([
    z.record(z.string(), z.string().nullable()),
    z.array(z.string()),
  ]).describe("Resource tags.").nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": z.object({
    "autoShutdownProfile": AutoShutdownProfileInput.describe(
      "The resource auto shutdown configuration for the lab. This controls whether actions are taken on resources that are sitting idle.",
    ).nullish(),
    "connectionProfile": ConnectionProfileInput.describe(
      "The connection profile for the lab. This controls settings such as web access to lab resources or whether RDP or SSH ports are open.",
    ).nullish(),
    "virtualMachineProfile": VirtualMachineProfileInput.describe(
      "The profile used for creating lab virtual machines.",
    ).nullish(),
    "securityProfile": SecurityProfileInput.describe(
      "The lab security profile.",
    ).nullish(),
    "rosterProfile": RosterProfileInput.describe(
      "The lab user list management profile.",
    ).nullish(),
    "labPlanId": z.string().describe(
      "The ID of the lab plan. Used during resource creation to provide defaults and acts as a permission container when creating a lab via labs.azure.com. Setting a labPlanId on an existing lab provides organization..",
    ).nullish(),
    "title": z.string().describe("The title of the lab.").nullish(),
    "description": z.string().describe("The description of the lab.").nullish(),
    "networkProfile": LabNetworkProfileInput.describe(
      "The network profile for the lab, typically applied via a lab plan. This profile cannot be modified once a lab has been created. Set at create; cannot change.",
    ).nullish(),
  }).describe("Lab resource properties").nullish(),
});

/** Swamp extension model for Microsoft.LabServices/labs. Registered at `@swamp/azure/labservices/lab`. */
export const model = {
  type: "@swamp/azure/labservices/lab",
  version: "2026.12.17.1",
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description: "Microsoft.LabServices/labs as last read from Azure",
      schema: Lab,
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
      description: "A lab found by list, named from its ARM ID",
      schema: Lab,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the lab, or converge it to the definition (PUT is idempotent).",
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
      description: "Returns the properties of a lab resource.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the lab is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Operation to update a lab resource.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Operation to delete a lab resource.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List lab resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
      arguments: z.object({
        listOperation: z.enum(["listByResourceGroup", "listBySubscription"])
          .default("listByResourceGroup")
          .describe("Which list operation to call"),
        "$filter": z.string().describe("The filter to apply to the operation.")
          .optional(),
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
    "publish": {
      description:
        "Publish or re-publish a lab. This will create or update all lab resources, such as virtual machines.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["publish"], "publish", args, true),
    },
    "syncGroup": {
      description: "Action used to manually kick off an AAD group sync job.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["syncGroup"], "syncGroup", args, true),
    },
  },
};
