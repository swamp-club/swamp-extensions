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

// Auto-generated extension model for @swamp/azure/devtestlab/lab
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.DevTestLab/labs.
 *
 * A lab.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DevTestLab/labs/{labName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-09-15",
      "2016-05-15",
      "2015-05-21-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DevTestLab/labs/{labName}",
    "lro": false,
    "query": [
      {
        "arg": "$expand",
        "wire": "$expand",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-09-15",
      "2016-05-15",
      "2015-05-21-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DevTestLab/labs/{labName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-09-15",
      "2016-05-15",
      "2015-05-21-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DevTestLab/labs/{labName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2018-09-15",
      "2016-05-15",
      "2015-05-21-preview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DevTestLab/labs",
    "lro": false,
    "query": [
      {
        "arg": "$expand",
        "wire": "$expand",
      },
      {
        "arg": "$filter",
        "wire": "$filter",
      },
      {
        "arg": "$top",
        "wire": "$top",
      },
      {
        "arg": "$orderby",
        "wire": "$orderby",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-09-15",
      "2016-05-15",
      "2015-05-21-preview",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.DevTestLab/labs",
    "lro": false,
    "query": [
      {
        "arg": "$expand",
        "wire": "$expand",
      },
      {
        "arg": "$filter",
        "wire": "$filter",
      },
      {
        "arg": "$top",
        "wire": "$top",
      },
      {
        "arg": "$orderby",
        "wire": "$orderby",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-09-15",
      "2016-05-15",
      "2015-05-21-preview",
    ],
  },
  "claimAnyVm": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DevTestLab/labs/{labName}/claimAnyVm",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2018-09-15",
      "2016-05-15",
    ],
  },
  "createEnvironment": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DevTestLab/labs/{labName}/createEnvironment",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "propertiesArg",
        "wire": "properties",
      },
      {
        "arg": "nameArg",
        "wire": "name",
      },
      {
        "arg": "locationArg",
        "wire": "location",
      },
      {
        "arg": "tagsArg",
        "wire": "tags",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2018-09-15",
      "2016-05-15",
      "2015-05-21-preview",
    ],
  },
  "exportResourceUsage": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DevTestLab/labs/{labName}/exportResourceUsage",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "blobStorageAbsoluteSasUri",
        "wire": "blobStorageAbsoluteSasUri",
      },
      {
        "arg": "usageStartDate",
        "wire": "usageStartDate",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2018-09-15",
      "2016-05-15",
    ],
  },
  "generateUploadUri": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DevTestLab/labs/{labName}/generateUploadUri",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "blobName",
        "wire": "blobName",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-09-15",
      "2016-05-15",
      "2015-05-21-preview",
    ],
  },
  "importVirtualMachine": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DevTestLab/labs/{labName}/importVirtualMachine",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "sourceVirtualMachineResourceId",
        "wire": "sourceVirtualMachineResourceId",
      },
      {
        "arg": "destinationVirtualMachineName",
        "wire": "destinationVirtualMachineName",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2018-09-15",
    ],
  },
  "listVhds": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DevTestLab/labs/{labName}/listVhds",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-09-15",
      "2016-05-15",
      "2015-05-21-preview",
    ],
  },
  "evaluatePolicies": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DevTestLab/labs/{labName}/policysets/{name}/evaluatePolicies",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "policies",
        "wire": "policies",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-09-15",
      "2016-05-15",
      "2015-05-21-preview",
    ],
    "pathArgs": {
      "name": "nameArg",
    },
  },
  "galleryImagesList": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DevTestLab/labs/{labName}/galleryimages",
    "lro": false,
    "query": [
      {
        "arg": "$expand",
        "wire": "$expand",
      },
      {
        "arg": "$filter",
        "wire": "$filter",
      },
      {
        "arg": "$top",
        "wire": "$top",
      },
      {
        "arg": "$orderby",
        "wire": "$orderby",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2016-05-15",
      "2015-05-21-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.DevTestLab",
    "resourceType": "labs",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DevTestLab/labs/{labName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "labName": "name",
    },
    "knownApiVersions": [
      "2018-09-15",
      "2016-05-15",
      "2015-05-21-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2018-09-15",
        null,
      ],
      [
        "properties",
        "2016-05-15",
        null,
      ],
      [
        "properties.labStorageType",
        "2016-05-15",
        null,
      ],
      [
        "properties.mandatoryArtifactsResourceIdsLinux",
        "2018-09-15",
        null,
      ],
      [
        "properties.mandatoryArtifactsResourceIdsWindows",
        "2018-09-15",
        null,
      ],
      [
        "properties.premiumDataDisks",
        "2016-05-15",
        null,
      ],
      [
        "properties.environmentPermission",
        "2018-09-15",
        null,
      ],
      [
        "properties.announcement",
        "2018-09-15",
        null,
      ],
      [
        "properties.announcement.title",
        "2018-09-15",
        null,
      ],
      [
        "properties.announcement.markdown",
        "2018-09-15",
        null,
      ],
      [
        "properties.announcement.enabled",
        "2018-09-15",
        null,
      ],
      [
        "properties.announcement.expirationDate",
        "2018-09-15",
        null,
      ],
      [
        "properties.announcement.expired",
        "2018-09-15",
        null,
      ],
      [
        "properties.support",
        "2018-09-15",
        null,
      ],
      [
        "properties.support.enabled",
        "2018-09-15",
        null,
      ],
      [
        "properties.support.markdown",
        "2018-09-15",
        null,
      ],
      [
        "properties.extendedProperties",
        "2018-09-15",
        null,
      ],
      [
        "tags",
        "2016-05-15",
        null,
      ],
      [
        "location",
        "2016-05-15",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const LabAnnouncementPropertiesInput = z.object({
  "title": z.string().describe("The plain text title for the lab announcement")
    .nullish(),
  "markdown": z.string().describe(
    "The markdown text (if any) that this lab displays in the UI. If left empty/null, nothing will be shown.",
  ).nullish(),
  "enabled": z.string().describe(
    "Is the lab announcement active/enabled at this time? Known values: Enabled, Disabled.",
  ).nullish(),
  "expirationDate": z.string().describe(
    "The time at which the announcement expires (null for never)",
  ).nullish(),
  "expired": z.boolean().describe("Has this announcement expired?").nullish(),
});

const LabSupportPropertiesInput = z.object({
  "enabled": z.string().describe(
    "Is the lab support banner active/enabled at this time? Known values: Enabled, Disabled.",
  ).nullish(),
  "markdown": z.string().describe(
    "The markdown text (if any) that this lab displays in the UI. If left empty/null, nothing will be shown.",
  ).nullish(),
});

const LabPropertiesInput = z.object({
  "labStorageType": z.string().describe(
    "Type of storage used by the lab. It can be either Premium or Standard. Default is Premium. Known values: Standard, Premium, StandardSSD.",
  ).nullish(),
  "mandatoryArtifactsResourceIdsLinux": z.array(z.string()).describe(
    "The ordered list of artifact resource IDs that should be applied on all Linux VM creations by default, prior to the artifacts specified by the user.",
  ).nullish(),
  "mandatoryArtifactsResourceIdsWindows": z.array(z.string()).describe(
    "The ordered list of artifact resource IDs that should be applied on all Windows VM creations by default, prior to the artifacts specified by the user.",
  ).nullish(),
  "premiumDataDisks": z.string().describe(
    "The setting to enable usage of premium data disks.\nWhen its value is 'Enabled', creation of standard or premium data disks is allowed.\nWhen its value is 'Disabled', only creation of standard data disks is allowed. Known values: Disabled, Enabled.",
  ).nullish(),
  "environmentPermission": z.string().describe(
    "The access rights to be granted to the user when provisioning an environment Known values: Reader, Contributor.",
  ).nullish(),
  "announcement": LabAnnouncementPropertiesInput.describe(
    "The properties of any lab announcement associated with this lab",
  ).nullish(),
  "support": LabSupportPropertiesInput.describe(
    "The properties of any lab support message associated with this lab",
  ).nullish(),
  "extendedProperties": z.record(z.string(), z.string().nullable()).describe(
    "Extended properties of the lab used for experimental features",
  ).nullish(),
});

const LabAnnouncementPropertiesCreate: z.ZodType = z.object({
  "title": z.string().nullish(),
  "markdown": z.string().nullish(),
  "enabled": z.string().nullish(),
  "expirationDate": z.string().nullish(),
  "expired": z.boolean().nullish(),
});

const LabSupportPropertiesCreate: z.ZodType = z.object({
  "enabled": z.string().nullish(),
  "markdown": z.string().nullish(),
});

const LabPropertiesCreate: z.ZodType = z.object({
  "labStorageType": z.string().nullish(),
  "mandatoryArtifactsResourceIdsLinux": z.array(z.string()).nullish(),
  "mandatoryArtifactsResourceIdsWindows": z.array(z.string()).nullish(),
  "premiumDataDisks": z.string().nullish(),
  "environmentPermission": z.string().nullish(),
  "announcement": LabAnnouncementPropertiesCreate.nullish(),
  "support": LabSupportPropertiesCreate.nullish(),
  "extendedProperties": z.record(z.string(), z.string().nullable()).nullish(),
});

const BulkCreationParametersInput = z.object({
  "instanceCount": z.number().int().describe(
    "The number of virtual machine instances to create.",
  ).nullish(),
});

const ArtifactParameterPropertiesInput = z.object({
  "name": z.string().describe("The name of the artifact parameter.").nullish(),
  "value": z.string().describe("The value of the artifact parameter.")
    .nullish(),
});

const ArtifactInstallPropertiesInput = z.object({
  "artifactId": z.string().describe("The artifact's identifier.").nullish(),
  "artifactTitle": z.string().describe("The artifact's title.").nullish(),
  "parameters": z.array(ArtifactParameterPropertiesInput).describe(
    "The parameters of the artifact.",
  ).nullish(),
  "status": z.string().describe("The status of the artifact.").nullish(),
  "deploymentStatusMessage": z.string().describe(
    "The status message from the deployment.",
  ).nullish(),
  "vmExtensionStatusMessage": z.string().describe(
    "The status message from the virtual machine extension.",
  ).nullish(),
  "installTime": z.string().describe(
    "The time that the artifact starts to install on the virtual machine.",
  ).nullish(),
});

const GalleryImageReferenceInput = z.object({
  "offer": z.string().describe("The offer of the gallery image.").nullish(),
  "publisher": z.string().describe("The publisher of the gallery image.")
    .nullish(),
  "sku": z.string().describe("The SKU of the gallery image.").nullish(),
  "osType": z.string().describe("The OS type of the gallery image.").nullish(),
  "version": z.string().describe("The version of the gallery image.").nullish(),
});

const InboundNatRuleInput = z.object({
  "transportProtocol": z.string().describe(
    "The transport protocol for the endpoint. Known values: Tcp, Udp.",
  ).nullish(),
  "frontendPort": z.number().int().describe(
    "The external endpoint port of the inbound connection. Possible values range between 1 and 65535, inclusive. If unspecified, a value will be allocated automatically.",
  ).nullish(),
  "backendPort": z.number().int().describe(
    "The port to which the external traffic will be redirected.",
  ).nullish(),
});

const SharedPublicIpAddressConfigurationInput = z.object({
  "inboundNatRules": z.array(InboundNatRuleInput).describe(
    "The incoming NAT rules",
  ).nullish(),
});

const NetworkInterfacePropertiesInput = z.object({
  "virtualNetworkId": z.string().describe(
    "The resource ID of the virtual network.",
  ).nullish(),
  "subnetId": z.string().describe("The resource ID of the sub net.").nullish(),
  "publicIpAddressId": z.string().describe(
    "The resource ID of the public IP address.",
  ).nullish(),
  "publicIpAddress": z.string().describe("The public IP address.").nullish(),
  "privateIpAddress": z.string().describe("The private IP address.").nullish(),
  "dnsName": z.string().describe("The DNS name.").nullish(),
  "rdpAuthority": z.string().describe(
    "The RdpAuthority property is a server DNS host name or IP address followed by the service port number for RDP (Remote Desktop Protocol).",
  ).nullish(),
  "sshAuthority": z.string().describe(
    "The SshAuthority property is a server DNS host name or IP address followed by the service port number for SSH.",
  ).nullish(),
  "sharedPublicIpAddressConfiguration": SharedPublicIpAddressConfigurationInput
    .describe(
      "The configuration for sharing a public IP address across multiple virtual machines.",
    ).nullish(),
});

const AttachNewDataDiskOptionsInput = z.object({
  "diskSizeGiB": z.number().int().describe(
    "Size of the disk to be attached in Gibibytes.",
  ).nullish(),
  "diskName": z.string().describe("The name of the disk to be attached.")
    .nullish(),
  "diskType": z.string().describe(
    "The storage type for the disk (i.e. Standard, Premium). Known values: Standard, Premium, StandardSSD.",
  ).nullish(),
});

const DataDiskPropertiesInput = z.object({
  "attachNewDataDiskOptions": AttachNewDataDiskOptionsInput.describe(
    "Specifies options to attach a new disk to the virtual machine.",
  ).nullish(),
  "existingLabDiskId": z.string().describe(
    "Specifies the existing lab disk id to attach to virtual machine.",
  ).nullish(),
  "hostCaching": z.string().describe(
    "Caching option for a data disk (i.e. None, ReadOnly, ReadWrite). Known values: None, ReadOnly, ReadWrite.",
  ).nullish(),
});

const WeekDetailsInput = z.object({
  "weekdays": z.array(z.string()).describe(
    "The days of the week for which the schedule is set (e.g. Sunday, Monday, Tuesday, etc.).",
  ).nullish(),
  "time": z.string().describe("The time of the day the schedule will occur.")
    .nullish(),
});

const DayDetailsInput = z.object({
  "time": z.string().describe("The time of day the schedule will occur.")
    .nullish(),
});

const HourDetailsInput = z.object({
  "minute": z.number().int().describe(
    "Minutes of the hour the schedule will run.",
  ).nullish(),
});

const NotificationSettingsInput = z.object({
  "status": z.string().describe(
    "If notifications are enabled for this schedule (i.e. Enabled, Disabled). Known values: Enabled, Disabled.",
  ).nullish(),
  "timeInMinutes": z.number().int().describe(
    "Time in minutes before event at which notification will be sent.",
  ).nullish(),
  "webhookUrl": z.string().describe(
    "The webhook URL to which the notification will be sent.",
  ).nullish(),
  "emailRecipient": z.string().describe(
    "The email recipient to send notifications to (can be a list of semi-colon separated email addresses).",
  ).nullish(),
  "notificationLocale": z.string().describe(
    "The locale to use when sending a notification (fallback for unsupported languages is EN).",
  ).nullish(),
});

const ScheduleCreationParameterPropertiesInput = z.object({
  "status": z.string().describe(
    "The status of the schedule (i.e. Enabled, Disabled) Known values: Enabled, Disabled.",
  ).nullish(),
  "taskType": z.string().describe(
    "The task type of the schedule (e.g. LabVmsShutdownTask, LabVmAutoStart).",
  ).nullish(),
  "weeklyRecurrence": WeekDetailsInput.describe(
    "If the schedule will occur only some days of the week, specify the weekly recurrence.",
  ).nullish(),
  "dailyRecurrence": DayDetailsInput.describe(
    "If the schedule will occur once each day of the week, specify the daily recurrence.",
  ).nullish(),
  "hourlyRecurrence": HourDetailsInput.describe(
    "If the schedule will occur multiple times a day, specify the hourly recurrence.",
  ).nullish(),
  "timeZoneId": z.string().describe(
    "The time zone ID (e.g. China Standard Time, Greenland Standard Time, Pacific Standard time, etc.). The possible values for this property can be found in `IReadOnlyCollection<string> TimeZoneConverter.TZConvert.KnownWindowsTimeZoneIds` (https://github.com/mattjohnsonpint/TimeZoneConverter/blob/main/README.md)",
  ).nullish(),
  "notificationSettings": NotificationSettingsInput.describe(
    "Notification settings.",
  ).nullish(),
  "targetResourceId": z.string().describe(
    "The resource ID to which the schedule belongs",
  ).nullish(),
});

const ScheduleCreationParameterInput = z.object({
  "properties": ScheduleCreationParameterPropertiesInput.describe(
    "The properties of the schedule.",
  ).nullish(),
  "name": z.string().describe("The name of the virtual machine or environment")
    .nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "The tags of the resource.",
  ).nullish(),
});

const LabVirtualMachineCreationParameterPropertiesInput = z.object({
  "bulkCreationParameters": BulkCreationParametersInput.describe(
    "The number of virtual machine instances to create.",
  ).nullish(),
  "notes": z.string().describe("The notes of the virtual machine.").nullish(),
  "ownerObjectId": z.string().describe(
    "The object identifier of the owner of the virtual machine.",
  ).nullish(),
  "ownerUserPrincipalName": z.string().describe(
    "The user principal name of the virtual machine owner.",
  ).nullish(),
  "createdDate": z.string().describe(
    "The creation date of the virtual machine.",
  ).nullish(),
  "customImageId": z.string().describe(
    "The custom image identifier of the virtual machine.",
  ).nullish(),
  "size": z.string().describe("The size of the virtual machine.").nullish(),
  "userName": z.string().describe("The user name of the virtual machine.")
    .nullish(),
  "password": z.string().meta({ sensitive: true }).describe(
    "The password of the virtual machine administrator.",
  ).nullish(),
  "sshKey": z.string().describe(
    "The SSH key of the virtual machine administrator.",
  ).nullish(),
  "isAuthenticationWithSshKey": z.boolean().describe(
    "Indicates whether this virtual machine uses an SSH key for authentication.",
  ).nullish(),
  "labSubnetName": z.string().describe(
    "The lab subnet name of the virtual machine.",
  ).nullish(),
  "labVirtualNetworkId": z.string().describe(
    "The lab virtual network identifier of the virtual machine.",
  ).nullish(),
  "disallowPublicIpAddress": z.boolean().describe(
    "Indicates whether the virtual machine is to be created without a public IP address.",
  ).nullish(),
  "artifacts": z.array(ArtifactInstallPropertiesInput).describe(
    "The artifacts to be installed on the virtual machine.",
  ).nullish(),
  "galleryImageReference": GalleryImageReferenceInput.describe(
    "The Microsoft Azure Marketplace image reference of the virtual machine.",
  ).nullish(),
  "planId": z.string().describe(
    "The id of the plan associated with the virtual machine image",
  ).nullish(),
  "networkInterface": NetworkInterfacePropertiesInput.describe(
    "The network interface properties.",
  ).nullish(),
  "expirationDate": z.string().describe("The expiration date for VM.")
    .nullish(),
  "allowClaim": z.boolean().describe(
    "Indicates whether another user can take ownership of the virtual machine",
  ).nullish(),
  "storageType": z.string().describe(
    "Storage type to use for virtual machine (i.e. Standard, Premium).",
  ).nullish(),
  "environmentId": z.string().describe(
    "The resource ID of the environment that contains this virtual machine, if any.",
  ).nullish(),
  "dataDiskParameters": z.array(DataDiskPropertiesInput).describe(
    "New or existing data disks to attach to the virtual machine after creation",
  ).nullish(),
  "scheduleParameters": z.array(ScheduleCreationParameterInput).describe(
    "Virtual Machine schedules to be created",
  ).nullish(),
});

const EvaluatePoliciesPropertiesInput = z.object({
  "factName": z.string().describe("The fact name.").nullish(),
  "factData": z.string().describe("The fact data.").nullish(),
  "valueOffset": z.string().describe("The value offset.").nullish(),
  "userObjectId": z.string().describe(
    "The user for which policies will be evaluated",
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

const LabAnnouncementProperties = z.looseObject({
  "title": z.string().describe("The plain text title for the lab announcement")
    .nullish(),
  "markdown": z.string().describe(
    "The markdown text (if any) that this lab displays in the UI. If left empty/null, nothing will be shown.",
  ).nullish(),
  "enabled": z.string().describe(
    "Is the lab announcement active/enabled at this time?",
  ).nullish(),
  "expirationDate": z.string().describe(
    "The time at which the announcement expires (null for never)",
  ).nullish(),
  "expired": z.boolean().describe("Has this announcement expired?").nullish(),
  "provisioningState": z.string().describe(
    "The provisioning status of the resource.",
  ).nullish(),
  "uniqueIdentifier": z.string().describe(
    "The unique immutable identifier of a resource (Guid).",
  ).nullish(),
});

const LabSupportProperties = z.looseObject({
  "enabled": z.string().describe(
    "Is the lab support banner active/enabled at this time?",
  ).nullish(),
  "markdown": z.string().describe(
    "The markdown text (if any) that this lab displays in the UI. If left empty/null, nothing will be shown.",
  ).nullish(),
});

const LabProperties = z.looseObject({
  "defaultStorageAccount": z.string().describe(
    "The lab's default storage account.",
  ).nullish(),
  "defaultPremiumStorageAccount": z.string().describe(
    "The lab's default premium storage account.",
  ).nullish(),
  "artifactsStorageAccount": z.string().describe(
    "The lab's artifact storage account.",
  ).nullish(),
  "premiumDataDiskStorageAccount": z.string().describe(
    "The lab's premium data disk storage account.",
  ).nullish(),
  "vaultName": z.string().describe("The lab's Key vault.").nullish(),
  "labStorageType": z.string().describe(
    "Type of storage used by the lab. It can be either Premium or Standard. Default is Premium.",
  ).nullish(),
  "mandatoryArtifactsResourceIdsLinux": z.array(z.string()).describe(
    "The ordered list of artifact resource IDs that should be applied on all Linux VM creations by default, prior to the artifacts specified by the user.",
  ).nullish(),
  "mandatoryArtifactsResourceIdsWindows": z.array(z.string()).describe(
    "The ordered list of artifact resource IDs that should be applied on all Windows VM creations by default, prior to the artifacts specified by the user.",
  ).nullish(),
  "createdDate": z.string().describe("The creation date of the lab.").nullish(),
  "premiumDataDisks": z.string().describe(
    "The setting to enable usage of premium data disks.\nWhen its value is 'Enabled', creation of standard or premium data disks is allowed.\nWhen its value is 'Disabled', only creation of standard data disks is allowed.",
  ).nullish(),
  "environmentPermission": z.string().describe(
    "The access rights to be granted to the user when provisioning an environment",
  ).nullish(),
  "announcement": LabAnnouncementProperties.describe(
    "The properties of any lab announcement associated with this lab",
  ).nullish(),
  "support": LabSupportProperties.describe(
    "The properties of any lab support message associated with this lab",
  ).nullish(),
  "vmCreationResourceGroup": z.string().describe(
    "The resource group in which all new lab virtual machines will be created. To let DevTest Labs manage resource group creation, set this value to null.",
  ).nullish(),
  "publicIpId": z.string().describe(
    "The public IP address for the lab's load balancer.",
  ).nullish(),
  "loadBalancerId": z.string().describe(
    "The load balancer used to for lab VMs that use shared IP address.",
  ).nullish(),
  "networkSecurityGroupId": z.string().describe(
    "The Network Security Group attached to the lab VMs Network interfaces to restrict open ports.",
  ).nullish(),
  "extendedProperties": z.record(z.string(), z.string().nullable()).describe(
    "Extended properties of the lab used for experimental features",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning status of the resource.",
  ).nullish(),
  "uniqueIdentifier": z.string().describe(
    "The unique immutable identifier of a resource (Guid).",
  ).nullish(),
});

const Lab = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the lab.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": LabProperties.describe("The properties of the resource.")
    .nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe("The geo-location where the resource lives")
    .nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": LabPropertiesCreate.nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
});

const REQUIRED: string[] = ["properties"];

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
  "properties": LabPropertiesInput.describe("The properties of the resource.")
    .nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.DevTestLab/labs. Registered at `@swamp/azure/devtestlab/lab`. */
export const model = {
  type: "@swamp/azure/devtestlab/lab",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.19.1",
      description: "Methods added: galleryImagesList",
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
      description: "Microsoft.DevTestLab/labs as last read from Azure",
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
      description: "Get lab.",
      arguments: z.object({
        "$expand": z.string().describe(
          "Specify the $expand query. Example: 'properties($select=defaultStorageAccount)'",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the lab is gone.",
      arguments: z.object({
        "$expand": z.string().describe(
          "Specify the $expand query. Example: 'properties($select=defaultStorageAccount)'",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "Allows modifying tags of labs. All other properties will be ignored.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete lab. This operation can take a while to complete.",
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
        "$expand": z.string().describe(
          "Specify the $expand query. Example: 'properties($select=defaultStorageAccount)'",
        ).optional(),
        "$filter": z.string().describe(
          "The filter to apply to the operation. Example: '$filter=contains(name,'myName')",
        ).optional(),
        "$top": z.number().int().describe(
          "The maximum number of resources to return from the operation. Example: '$top=10'",
        ).optional(),
        "$orderby": z.string().describe(
          "The ordering expression for the results, using OData notation. Example: '$orderby=name desc'",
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
    "claimAnyVm": {
      description:
        "Claim a random claimable virtual machine in the lab. This operation can take a while to complete.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["claimAnyVm"],
          "claimAnyVm",
          args,
          true,
        ),
    },
    "createEnvironment": {
      description:
        "Create virtual machines in a lab. This operation can take a while to complete.",
      arguments: z.object({
        "propertiesArg": LabVirtualMachineCreationParameterPropertiesInput
          .describe("The properties of the resource.").nullish(),
        "nameArg": z.string().describe(
          "The name of the virtual machine or environment",
        ).nullish(),
        "locationArg": z.string().describe(
          "The location of the new virtual machine or environment",
        ).nullish(),
        "tagsArg": z.record(z.string(), z.string().nullable()).describe(
          "The tags of the resource.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["createEnvironment"],
          "createEnvironment",
          args,
          true,
        ),
    },
    "exportResourceUsage": {
      description:
        "Exports the lab resource usage into a storage account This operation can take a while to complete.",
      arguments: z.object({
        "blobStorageAbsoluteSasUri": z.string().meta({ sensitive: true })
          .describe(
            "The blob storage absolute sas uri with write permission to the container which the usage data needs to be uploaded to.",
          ).nullish(),
        "usageStartDate": z.string().describe(
          "The start time of the usage. If not provided, usage will be reported since the beginning of data collection.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["exportResourceUsage"],
          "exportResourceUsage",
          args,
          true,
        ),
    },
    "generateUploadUri": {
      description: "Generate a URI for uploading custom disk images to a Lab.",
      arguments: z.object({
        "blobName": z.string().describe("The blob name of the upload URI.")
          .nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["generateUploadUri"],
          "generateUploadUri",
          args,
          true,
        ),
    },
    "importVirtualMachine": {
      description:
        "Import a virtual machine into a different lab. This operation can take a while to complete.",
      arguments: z.object({
        "sourceVirtualMachineResourceId": z.string().describe(
          "The full resource ID of the virtual machine to be imported.",
        ).nullish(),
        "destinationVirtualMachineName": z.string().describe(
          "The name of the virtual machine in the destination lab",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["importVirtualMachine"],
          "importVirtualMachine",
          args,
          true,
        ),
    },
    "listVhds": {
      description: "List disk images available for custom image creation.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["listVhds"], "listVhds", args, false),
    },
    "evaluatePolicies": {
      description: "Evaluates lab policy.",
      arguments: z.object({
        "nameArg": z.string().describe("Path parameter name."),
        "policies": z.array(EvaluatePoliciesPropertiesInput).describe(
          "Policies to evaluate.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["evaluatePolicies"],
          "evaluatePolicies",
          args,
          true,
        ),
    },
    "galleryImagesList": {
      description: "List gallery images in a given lab.",
      arguments: z.object({
        "$expand": z.string().describe(
          "Specify the $expand query. Example: 'properties($select=displayName)'",
        ).optional(),
        "$filter": z.string().describe(
          "The filter to apply to the operation. Example: '$filter=contains(name,'myName')",
        ).optional(),
        "$top": z.number().int().describe(
          "The maximum number of resources to return from the operation. Example: '$top=10'",
        ).optional(),
        "$orderby": z.string().describe(
          "The ordering expression for the results, using OData notation. Example: '$orderby=name desc'",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["galleryImagesList"],
          "galleryImagesList",
          args,
          false,
        ),
    },
  },
};
