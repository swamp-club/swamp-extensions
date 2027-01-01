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

// Auto-generated extension model for @swamp/azure/devtestlab/lab-virtualmachine
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.DevTestLab/labs/virtualmachines.
 *
 * A virtual machine.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DevTestLab/labs/{labName}/virtualmachines/{virtualMachineName}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DevTestLab/labs/{labName}/virtualmachines/{virtualMachineName}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DevTestLab/labs/{labName}/virtualmachines/{virtualMachineName}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DevTestLab/labs/{labName}/virtualmachines/{virtualMachineName}",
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
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DevTestLab/labs/{labName}/virtualmachines",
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
  "addDataDisk": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DevTestLab/labs/{labName}/virtualmachines/{virtualMachineName}/addDataDisk",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "attachNewDataDiskOptions",
        "wire": "attachNewDataDiskOptions",
      },
      {
        "arg": "existingLabDiskId",
        "wire": "existingLabDiskId",
      },
      {
        "arg": "hostCaching",
        "wire": "hostCaching",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2018-09-15",
      "2016-05-15",
    ],
  },
  "applyArtifacts": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DevTestLab/labs/{labName}/virtualmachines/{virtualMachineName}/applyArtifacts",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "artifacts",
        "wire": "artifacts",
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
  "claim": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DevTestLab/labs/{labName}/virtualmachines/{virtualMachineName}/claim",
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
  "detachDataDisk": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DevTestLab/labs/{labName}/virtualmachines/{virtualMachineName}/detachDataDisk",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "existingLabDiskId",
        "wire": "existingLabDiskId",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2018-09-15",
      "2016-05-15",
    ],
  },
  "getRdpFileContents": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DevTestLab/labs/{labName}/virtualmachines/{virtualMachineName}/getRdpFileContents",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-09-15",
    ],
  },
  "listApplicableSchedules": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DevTestLab/labs/{labName}/virtualmachines/{virtualMachineName}/listApplicableSchedules",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-09-15",
      "2016-05-15",
    ],
  },
  "redeploy": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DevTestLab/labs/{labName}/virtualmachines/{virtualMachineName}/redeploy",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2018-09-15",
    ],
  },
  "resize": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DevTestLab/labs/{labName}/virtualmachines/{virtualMachineName}/resize",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "size",
        "wire": "size",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2018-09-15",
    ],
  },
  "restart": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DevTestLab/labs/{labName}/virtualmachines/{virtualMachineName}/restart",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2018-09-15",
    ],
  },
  "start": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DevTestLab/labs/{labName}/virtualmachines/{virtualMachineName}/start",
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
  "stop": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DevTestLab/labs/{labName}/virtualmachines/{virtualMachineName}/stop",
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
  "transferDisks": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DevTestLab/labs/{labName}/virtualmachines/{virtualMachineName}/transferDisks",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2018-09-15",
    ],
  },
  "unClaim": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DevTestLab/labs/{labName}/virtualmachines/{virtualMachineName}/unClaim",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2018-09-15",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.DevTestLab",
    "resourceType": "labs/virtualmachines",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DevTestLab/labs/{labName}/virtualmachines/{virtualMachineName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "labName": "labName",
      "virtualMachineName": "name",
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
        "properties.notes",
        "2016-05-15",
        null,
      ],
      [
        "properties.ownerObjectId",
        "2016-05-15",
        null,
      ],
      [
        "properties.ownerUserPrincipalName",
        "2016-05-15",
        null,
      ],
      [
        "properties.createdDate",
        "2016-05-15",
        null,
      ],
      [
        "properties.customImageId",
        "2016-05-15",
        null,
      ],
      [
        "properties.size",
        "2016-05-15",
        null,
      ],
      [
        "properties.userName",
        "2016-05-15",
        null,
      ],
      [
        "properties.password",
        "2016-05-15",
        null,
      ],
      [
        "properties.sshKey",
        "2016-05-15",
        null,
      ],
      [
        "properties.isAuthenticationWithSshKey",
        "2016-05-15",
        null,
      ],
      [
        "properties.labSubnetName",
        "2016-05-15",
        null,
      ],
      [
        "properties.labVirtualNetworkId",
        "2016-05-15",
        null,
      ],
      [
        "properties.disallowPublicIpAddress",
        "2016-05-15",
        null,
      ],
      [
        "properties.artifacts",
        "2016-05-15",
        null,
      ],
      [
        "properties.artifacts[].artifactId",
        "2016-05-15",
        null,
      ],
      [
        "properties.artifacts[].artifactTitle",
        "2018-09-15",
        null,
      ],
      [
        "properties.artifacts[].parameters",
        "2016-05-15",
        null,
      ],
      [
        "properties.artifacts[].parameters[].name",
        "2016-05-15",
        null,
      ],
      [
        "properties.artifacts[].parameters[].value",
        "2016-05-15",
        null,
      ],
      [
        "properties.artifacts[].status",
        "2016-05-15",
        null,
      ],
      [
        "properties.artifacts[].deploymentStatusMessage",
        "2016-05-15",
        null,
      ],
      [
        "properties.artifacts[].vmExtensionStatusMessage",
        "2016-05-15",
        null,
      ],
      [
        "properties.artifacts[].installTime",
        "2016-05-15",
        null,
      ],
      [
        "properties.galleryImageReference",
        "2016-05-15",
        null,
      ],
      [
        "properties.galleryImageReference.offer",
        "2016-05-15",
        null,
      ],
      [
        "properties.galleryImageReference.publisher",
        "2016-05-15",
        null,
      ],
      [
        "properties.galleryImageReference.sku",
        "2016-05-15",
        null,
      ],
      [
        "properties.galleryImageReference.osType",
        "2016-05-15",
        null,
      ],
      [
        "properties.galleryImageReference.version",
        "2016-05-15",
        null,
      ],
      [
        "properties.planId",
        "2018-09-15",
        null,
      ],
      [
        "properties.networkInterface",
        "2016-05-15",
        null,
      ],
      [
        "properties.networkInterface.virtualNetworkId",
        "2016-05-15",
        null,
      ],
      [
        "properties.networkInterface.subnetId",
        "2016-05-15",
        null,
      ],
      [
        "properties.networkInterface.publicIpAddressId",
        "2016-05-15",
        null,
      ],
      [
        "properties.networkInterface.publicIpAddress",
        "2016-05-15",
        null,
      ],
      [
        "properties.networkInterface.privateIpAddress",
        "2016-05-15",
        null,
      ],
      [
        "properties.networkInterface.dnsName",
        "2016-05-15",
        null,
      ],
      [
        "properties.networkInterface.rdpAuthority",
        "2016-05-15",
        null,
      ],
      [
        "properties.networkInterface.sshAuthority",
        "2016-05-15",
        null,
      ],
      [
        "properties.networkInterface.sharedPublicIpAddressConfiguration",
        "2016-05-15",
        null,
      ],
      [
        "properties.networkInterface.sharedPublicIpAddressConfiguration.inboundNatRules",
        "2016-05-15",
        null,
      ],
      [
        "properties.networkInterface.sharedPublicIpAddressConfiguration.inboundNatRules[].transportProtocol",
        "2016-05-15",
        null,
      ],
      [
        "properties.networkInterface.sharedPublicIpAddressConfiguration.inboundNatRules[].frontendPort",
        "2016-05-15",
        null,
      ],
      [
        "properties.networkInterface.sharedPublicIpAddressConfiguration.inboundNatRules[].backendPort",
        "2016-05-15",
        null,
      ],
      [
        "properties.expirationDate",
        "2016-05-15",
        null,
      ],
      [
        "properties.allowClaim",
        "2016-05-15",
        null,
      ],
      [
        "properties.storageType",
        "2016-05-15",
        null,
      ],
      [
        "properties.environmentId",
        "2016-05-15",
        null,
      ],
      [
        "properties.dataDiskParameters",
        "2018-09-15",
        null,
      ],
      [
        "properties.dataDiskParameters[].attachNewDataDiskOptions",
        "2018-09-15",
        null,
      ],
      [
        "properties.dataDiskParameters[].attachNewDataDiskOptions.diskSizeGiB",
        "2018-09-15",
        null,
      ],
      [
        "properties.dataDiskParameters[].attachNewDataDiskOptions.diskName",
        "2018-09-15",
        null,
      ],
      [
        "properties.dataDiskParameters[].attachNewDataDiskOptions.diskType",
        "2018-09-15",
        null,
      ],
      [
        "properties.dataDiskParameters[].existingLabDiskId",
        "2018-09-15",
        null,
      ],
      [
        "properties.dataDiskParameters[].hostCaching",
        "2018-09-15",
        null,
      ],
      [
        "properties.scheduleParameters",
        "2018-09-15",
        null,
      ],
      [
        "properties.scheduleParameters[].properties",
        "2018-09-15",
        null,
      ],
      [
        "properties.scheduleParameters[].properties.status",
        "2018-09-15",
        null,
      ],
      [
        "properties.scheduleParameters[].properties.taskType",
        "2018-09-15",
        null,
      ],
      [
        "properties.scheduleParameters[].properties.weeklyRecurrence",
        "2018-09-15",
        null,
      ],
      [
        "properties.scheduleParameters[].properties.weeklyRecurrence.weekdays",
        "2018-09-15",
        null,
      ],
      [
        "properties.scheduleParameters[].properties.weeklyRecurrence.time",
        "2018-09-15",
        null,
      ],
      [
        "properties.scheduleParameters[].properties.dailyRecurrence",
        "2018-09-15",
        null,
      ],
      [
        "properties.scheduleParameters[].properties.dailyRecurrence.time",
        "2018-09-15",
        null,
      ],
      [
        "properties.scheduleParameters[].properties.hourlyRecurrence",
        "2018-09-15",
        null,
      ],
      [
        "properties.scheduleParameters[].properties.hourlyRecurrence.minute",
        "2018-09-15",
        null,
      ],
      [
        "properties.scheduleParameters[].properties.timeZoneId",
        "2018-09-15",
        null,
      ],
      [
        "properties.scheduleParameters[].properties.notificationSettings",
        "2018-09-15",
        null,
      ],
      [
        "properties.scheduleParameters[].properties.notificationSettings.status",
        "2018-09-15",
        null,
      ],
      [
        "properties.scheduleParameters[].properties.notificationSettings.timeInMinutes",
        "2018-09-15",
        null,
      ],
      [
        "properties.scheduleParameters[].properties.notificationSettings.webhookUrl",
        "2018-09-15",
        null,
      ],
      [
        "properties.scheduleParameters[].properties.notificationSettings.emailRecipient",
        "2018-09-15",
        null,
      ],
      [
        "properties.scheduleParameters[].properties.notificationSettings.notificationLocale",
        "2018-09-15",
        null,
      ],
      [
        "properties.scheduleParameters[].properties.targetResourceId",
        "2018-09-15",
        null,
      ],
      [
        "properties.scheduleParameters[].name",
        "2018-09-15",
        null,
      ],
      [
        "properties.scheduleParameters[].tags",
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

const LabVirtualMachinePropertiesInput = z.object({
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

const ArtifactParameterPropertiesCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "value": z.string().nullish(),
});

const ArtifactInstallPropertiesCreate: z.ZodType = z.object({
  "artifactId": z.string().nullish(),
  "artifactTitle": z.string().nullish(),
  "parameters": z.array(ArtifactParameterPropertiesCreate).nullish(),
  "status": z.string().nullish(),
  "deploymentStatusMessage": z.string().nullish(),
  "vmExtensionStatusMessage": z.string().nullish(),
  "installTime": z.string().nullish(),
});

const GalleryImageReferenceCreate: z.ZodType = z.object({
  "offer": z.string().nullish(),
  "publisher": z.string().nullish(),
  "sku": z.string().nullish(),
  "osType": z.string().nullish(),
  "version": z.string().nullish(),
});

const InboundNatRuleCreate: z.ZodType = z.object({
  "transportProtocol": z.string().nullish(),
  "frontendPort": z.number().int().nullish(),
  "backendPort": z.number().int().nullish(),
});

const SharedPublicIpAddressConfigurationCreate: z.ZodType = z.object({
  "inboundNatRules": z.array(InboundNatRuleCreate).nullish(),
});

const NetworkInterfacePropertiesCreate: z.ZodType = z.object({
  "virtualNetworkId": z.string().nullish(),
  "subnetId": z.string().nullish(),
  "publicIpAddressId": z.string().nullish(),
  "publicIpAddress": z.string().nullish(),
  "privateIpAddress": z.string().nullish(),
  "dnsName": z.string().nullish(),
  "rdpAuthority": z.string().nullish(),
  "sshAuthority": z.string().nullish(),
  "sharedPublicIpAddressConfiguration": SharedPublicIpAddressConfigurationCreate
    .nullish(),
});

const AttachNewDataDiskOptionsCreate: z.ZodType = z.object({
  "diskSizeGiB": z.number().int().nullish(),
  "diskName": z.string().nullish(),
  "diskType": z.string().nullish(),
});

const DataDiskPropertiesCreate: z.ZodType = z.object({
  "attachNewDataDiskOptions": AttachNewDataDiskOptionsCreate.nullish(),
  "existingLabDiskId": z.string().nullish(),
  "hostCaching": z.string().nullish(),
});

const WeekDetailsCreate: z.ZodType = z.object({
  "weekdays": z.array(z.string()).nullish(),
  "time": z.string().nullish(),
});

const DayDetailsCreate: z.ZodType = z.object({
  "time": z.string().nullish(),
});

const HourDetailsCreate: z.ZodType = z.object({
  "minute": z.number().int().nullish(),
});

const NotificationSettingsCreate: z.ZodType = z.object({
  "status": z.string().nullish(),
  "timeInMinutes": z.number().int().nullish(),
  "webhookUrl": z.string().nullish(),
  "emailRecipient": z.string().nullish(),
  "notificationLocale": z.string().nullish(),
});

const ScheduleCreationParameterPropertiesCreate: z.ZodType = z.object({
  "status": z.string().nullish(),
  "taskType": z.string().nullish(),
  "weeklyRecurrence": WeekDetailsCreate.nullish(),
  "dailyRecurrence": DayDetailsCreate.nullish(),
  "hourlyRecurrence": HourDetailsCreate.nullish(),
  "timeZoneId": z.string().nullish(),
  "notificationSettings": NotificationSettingsCreate.nullish(),
  "targetResourceId": z.string().nullish(),
});

const ScheduleCreationParameterCreate: z.ZodType = z.object({
  "properties": ScheduleCreationParameterPropertiesCreate.nullish(),
  "name": z.string().nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
});

const LabVirtualMachinePropertiesCreate: z.ZodType = z.object({
  "notes": z.string().nullish(),
  "ownerObjectId": z.string().nullish(),
  "ownerUserPrincipalName": z.string().nullish(),
  "createdDate": z.string().nullish(),
  "customImageId": z.string().nullish(),
  "size": z.string().nullish(),
  "userName": z.string().nullish(),
  "password": z.string().nullish(),
  "sshKey": z.string().nullish(),
  "isAuthenticationWithSshKey": z.boolean().nullish(),
  "labSubnetName": z.string().nullish(),
  "labVirtualNetworkId": z.string().nullish(),
  "disallowPublicIpAddress": z.boolean().nullish(),
  "artifacts": z.array(ArtifactInstallPropertiesCreate).nullish(),
  "galleryImageReference": GalleryImageReferenceCreate.nullish(),
  "planId": z.string().nullish(),
  "networkInterface": NetworkInterfacePropertiesCreate.nullish(),
  "expirationDate": z.string().nullish(),
  "allowClaim": z.boolean().nullish(),
  "storageType": z.string().nullish(),
  "environmentId": z.string().nullish(),
  "dataDiskParameters": z.array(DataDiskPropertiesCreate).nullish(),
  "scheduleParameters": z.array(ScheduleCreationParameterCreate).nullish(),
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

const ArtifactParameterProperties = z.looseObject({
  "name": z.string().describe("The name of the artifact parameter.").nullish(),
  "value": z.string().describe("The value of the artifact parameter.")
    .nullish(),
});

const ArtifactInstallProperties = z.looseObject({
  "artifactId": z.string().describe("The artifact's identifier.").nullish(),
  "artifactTitle": z.string().describe("The artifact's title.").nullish(),
  "parameters": z.array(ArtifactParameterProperties).describe(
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

const ArtifactDeploymentStatusProperties = z.looseObject({
  "deploymentStatus": z.string().describe(
    "The deployment status of the artifact.",
  ).nullish(),
  "artifactsApplied": z.number().int().describe(
    "The total count of the artifacts that were successfully applied.",
  ).nullish(),
  "totalArtifacts": z.number().int().describe(
    "The total count of the artifacts that were tentatively applied.",
  ).nullish(),
});

const GalleryImageReference = z.looseObject({
  "offer": z.string().describe("The offer of the gallery image.").nullish(),
  "publisher": z.string().describe("The publisher of the gallery image.")
    .nullish(),
  "sku": z.string().describe("The SKU of the gallery image.").nullish(),
  "osType": z.string().describe("The OS type of the gallery image.").nullish(),
  "version": z.string().describe("The version of the gallery image.").nullish(),
});

const ComputeVmInstanceViewStatus = z.looseObject({
  "code": z.string().describe("Gets the status Code.").nullish(),
  "displayStatus": z.string().describe(
    "Gets the short localizable label for the status.",
  ).nullish(),
  "message": z.string().describe("Gets the message associated with the status.")
    .nullish(),
});

const ComputeDataDisk = z.looseObject({
  "name": z.string().describe("Gets data disk name.").nullish(),
  "diskUri": z.string().describe(
    "When backed by a blob, the URI of underlying blob.",
  ).nullish(),
  "managedDiskId": z.string().describe(
    "When backed by managed disk, this is the ID of the compute disk resource.",
  ).nullish(),
  "diskSizeGiB": z.number().int().describe("Gets data disk size in GiB.")
    .nullish(),
});

const ComputeVmProperties = z.looseObject({
  "statuses": z.array(ComputeVmInstanceViewStatus).describe(
    "Gets the statuses of the virtual machine.",
  ).nullish(),
  "osType": z.string().describe("Gets the OS type of the virtual machine.")
    .nullish(),
  "vmSize": z.string().describe("Gets the size of the virtual machine.")
    .nullish(),
  "networkInterfaceId": z.string().describe(
    "Gets the network interface ID of the virtual machine.",
  ).nullish(),
  "osDiskId": z.string().describe(
    "Gets OS disk blob uri for the virtual machine.",
  ).nullish(),
  "dataDiskIds": z.array(z.string()).describe(
    "Gets data disks blob uri for the virtual machine.",
  ).nullish(),
  "dataDisks": z.array(ComputeDataDisk).describe(
    "Gets all data disks attached to the virtual machine.",
  ).nullish(),
});

const InboundNatRule = z.looseObject({
  "transportProtocol": z.string().describe(
    "The transport protocol for the endpoint.",
  ).nullish(),
  "frontendPort": z.number().int().describe(
    "The external endpoint port of the inbound connection. Possible values range between 1 and 65535, inclusive. If unspecified, a value will be allocated automatically.",
  ).nullish(),
  "backendPort": z.number().int().describe(
    "The port to which the external traffic will be redirected.",
  ).nullish(),
});

const SharedPublicIpAddressConfiguration = z.looseObject({
  "inboundNatRules": z.array(InboundNatRule).describe("The incoming NAT rules")
    .nullish(),
});

const NetworkInterfaceProperties = z.looseObject({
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
  "sharedPublicIpAddressConfiguration": SharedPublicIpAddressConfiguration
    .describe(
      "The configuration for sharing a public IP address across multiple virtual machines.",
    ).nullish(),
});

const WeekDetails = z.looseObject({
  "weekdays": z.array(z.string()).describe(
    "The days of the week for which the schedule is set (e.g. Sunday, Monday, Tuesday, etc.).",
  ).nullish(),
  "time": z.string().describe("The time of the day the schedule will occur.")
    .nullish(),
});

const DayDetails = z.looseObject({
  "time": z.string().describe("The time of day the schedule will occur.")
    .nullish(),
});

const HourDetails = z.looseObject({
  "minute": z.number().int().describe(
    "Minutes of the hour the schedule will run.",
  ).nullish(),
});

const NotificationSettings = z.looseObject({
  "status": z.string().describe(
    "If notifications are enabled for this schedule (i.e. Enabled, Disabled).",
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

const ScheduleProperties = z.looseObject({
  "status": z.string().describe(
    "The status of the schedule (i.e. Enabled, Disabled)",
  ).nullish(),
  "taskType": z.string().describe(
    "The task type of the schedule (e.g. LabVmsShutdownTask, LabVmAutoStart).",
  ).nullish(),
  "weeklyRecurrence": WeekDetails.describe(
    "If the schedule will occur only some days of the week, specify the weekly recurrence.",
  ).nullish(),
  "dailyRecurrence": DayDetails.describe(
    "If the schedule will occur once each day of the week, specify the daily recurrence.",
  ).nullish(),
  "hourlyRecurrence": HourDetails.describe(
    "If the schedule will occur multiple times a day, specify the hourly recurrence.",
  ).nullish(),
  "timeZoneId": z.string().describe(
    "The time zone ID (e.g. China Standard Time, Greenland Standard Time, Pacific Standard time, etc.). The possible values for this property can be found in `IReadOnlyCollection<string> TimeZoneConverter.TZConvert.KnownWindowsTimeZoneIds` (https://github.com/mattjohnsonpint/TimeZoneConverter/blob/main/README.md)",
  ).nullish(),
  "notificationSettings": NotificationSettings.describe(
    "Notification settings.",
  ).nullish(),
  "createdDate": z.string().describe("The creation date of the schedule.")
    .nullish(),
  "targetResourceId": z.string().describe(
    "The resource ID to which the schedule belongs",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning status of the resource.",
  ).nullish(),
  "uniqueIdentifier": z.string().describe(
    "The unique immutable identifier of a resource (Guid).",
  ).nullish(),
});

const Schedule = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the schedule.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": ScheduleProperties.describe("The properties of the resource.")
    .nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe("The geo-location where the resource lives")
    .nullish(),
});

const ApplicableScheduleProperties = z.looseObject({
  "labVmsShutdown": Schedule.describe(
    "The auto-shutdown schedule, if one has been set at the lab or lab resource level.",
  ).nullish(),
  "labVmsStartup": Schedule.describe(
    "The auto-startup schedule, if one has been set at the lab or lab resource level.",
  ).nullish(),
});

const ApplicableSchedule = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the resource").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "location": z.string().describe("The location of the resource.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "The tags of the resource.",
  ).nullish(),
  "properties": ApplicableScheduleProperties.describe(
    "The properties of the resource.",
  ).nullish(),
});

const AttachNewDataDiskOptions = z.looseObject({
  "diskSizeGiB": z.number().int().describe(
    "Size of the disk to be attached in Gibibytes.",
  ).nullish(),
  "diskName": z.string().describe("The name of the disk to be attached.")
    .nullish(),
  "diskType": z.string().describe(
    "The storage type for the disk (i.e. Standard, Premium).",
  ).nullish(),
});

const DataDiskProperties = z.looseObject({
  "attachNewDataDiskOptions": AttachNewDataDiskOptions.describe(
    "Specifies options to attach a new disk to the virtual machine.",
  ).nullish(),
  "existingLabDiskId": z.string().describe(
    "Specifies the existing lab disk id to attach to virtual machine.",
  ).nullish(),
  "hostCaching": z.string().describe(
    "Caching option for a data disk (i.e. None, ReadOnly, ReadWrite).",
  ).nullish(),
});

const ScheduleCreationParameterProperties = z.looseObject({
  "status": z.string().describe(
    "The status of the schedule (i.e. Enabled, Disabled)",
  ).nullish(),
  "taskType": z.string().describe(
    "The task type of the schedule (e.g. LabVmsShutdownTask, LabVmAutoStart).",
  ).nullish(),
  "weeklyRecurrence": WeekDetails.describe(
    "If the schedule will occur only some days of the week, specify the weekly recurrence.",
  ).nullish(),
  "dailyRecurrence": DayDetails.describe(
    "If the schedule will occur once each day of the week, specify the daily recurrence.",
  ).nullish(),
  "hourlyRecurrence": HourDetails.describe(
    "If the schedule will occur multiple times a day, specify the hourly recurrence.",
  ).nullish(),
  "timeZoneId": z.string().describe(
    "The time zone ID (e.g. China Standard Time, Greenland Standard Time, Pacific Standard time, etc.). The possible values for this property can be found in `IReadOnlyCollection<string> TimeZoneConverter.TZConvert.KnownWindowsTimeZoneIds` (https://github.com/mattjohnsonpint/TimeZoneConverter/blob/main/README.md)",
  ).nullish(),
  "notificationSettings": NotificationSettings.describe(
    "Notification settings.",
  ).nullish(),
  "targetResourceId": z.string().describe(
    "The resource ID to which the schedule belongs",
  ).nullish(),
});

const ScheduleCreationParameter = z.looseObject({
  "properties": ScheduleCreationParameterProperties.describe(
    "The properties of the schedule.",
  ).nullish(),
  "name": z.string().describe("The name of the virtual machine or environment")
    .nullish(),
  "location": z.string().describe(
    "The location of the new virtual machine or environment",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "The tags of the resource.",
  ).nullish(),
});

const LabVirtualMachineProperties = z.looseObject({
  "notes": z.string().describe("The notes of the virtual machine.").nullish(),
  "ownerObjectId": z.string().describe(
    "The object identifier of the owner of the virtual machine.",
  ).nullish(),
  "ownerUserPrincipalName": z.string().describe(
    "The user principal name of the virtual machine owner.",
  ).nullish(),
  "createdByUserId": z.string().describe(
    "The object identifier of the creator of the virtual machine.",
  ).nullish(),
  "createdByUser": z.string().describe(
    "The email address of creator of the virtual machine.",
  ).nullish(),
  "createdDate": z.string().describe(
    "The creation date of the virtual machine.",
  ).nullish(),
  "computeId": z.string().describe(
    "The resource identifier (Microsoft.Compute) of the virtual machine.",
  ).nullish(),
  "customImageId": z.string().describe(
    "The custom image identifier of the virtual machine.",
  ).nullish(),
  "osType": z.string().describe("The OS type of the virtual machine.")
    .nullish(),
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
  "fqdn": z.string().describe(
    "The fully-qualified domain name of the virtual machine.",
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
  "artifacts": z.array(ArtifactInstallProperties).describe(
    "The artifacts to be installed on the virtual machine.",
  ).nullish(),
  "artifactDeploymentStatus": ArtifactDeploymentStatusProperties.describe(
    "The artifact deployment status for the virtual machine.",
  ).nullish(),
  "galleryImageReference": GalleryImageReference.describe(
    "The Microsoft Azure Marketplace image reference of the virtual machine.",
  ).nullish(),
  "planId": z.string().describe(
    "The id of the plan associated with the virtual machine image",
  ).nullish(),
  "computeVm": ComputeVmProperties.describe(
    "The compute virtual machine properties.",
  ).nullish(),
  "networkInterface": NetworkInterfaceProperties.describe(
    "The network interface properties.",
  ).nullish(),
  "applicableSchedule": ApplicableSchedule.describe(
    "The applicable schedule for the virtual machine.",
  ).nullish(),
  "expirationDate": z.string().describe("The expiration date for VM.")
    .nullish(),
  "allowClaim": z.boolean().describe(
    "Indicates whether another user can take ownership of the virtual machine",
  ).nullish(),
  "storageType": z.string().describe(
    "Storage type to use for virtual machine (i.e. Standard, Premium).",
  ).nullish(),
  "virtualMachineCreationSource": z.string().describe(
    "Tells source of creation of lab virtual machine. Output property only.",
  ).nullish(),
  "environmentId": z.string().describe(
    "The resource ID of the environment that contains this virtual machine, if any.",
  ).nullish(),
  "dataDiskParameters": z.array(DataDiskProperties).describe(
    "New or existing data disks to attach to the virtual machine after creation",
  ).nullish(),
  "scheduleParameters": z.array(ScheduleCreationParameter).describe(
    "Virtual Machine schedules to be created",
  ).nullish(),
  "lastKnownPowerState": z.string().describe(
    "Last known compute power state captured in DTL",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning status of the resource.",
  ).nullish(),
  "uniqueIdentifier": z.string().describe(
    "The unique immutable identifier of a resource (Guid).",
  ).nullish(),
});

const LabVirtualMachine = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the virtual machine.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": LabVirtualMachineProperties.describe(
    "The properties of the resource.",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe("The geo-location where the resource lives")
    .nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": LabVirtualMachinePropertiesCreate.nullish(),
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
  "labName": z.string().describe("Path parameter labName.").optional(),
  "name": z.string().describe(
    "Name of the lab-virtualmachine (path parameter virtualMachineName).",
  ).optional(),
  "properties": LabVirtualMachinePropertiesInput.describe(
    "The properties of the resource.",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.DevTestLab/labs/virtualmachines. Registered at `@swamp/azure/devtestlab/lab-virtualmachine`. */
export const model = {
  type: "@swamp/azure/devtestlab/lab-virtualmachine",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description: "No schema changes",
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
        "Microsoft.DevTestLab/labs/virtualmachines as last read from Azure",
      schema: LabVirtualMachine,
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
      description: "A lab-virtualmachine found by list, named from its ARM ID",
      schema: LabVirtualMachine,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the lab-virtualmachine, or converge it to the definition (PUT is idempotent).",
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
      description: "Get virtual machine.",
      arguments: z.object({
        "$expand": z.string().describe(
          "Specify the $expand query. Example: 'properties($expand=artifacts,computeVm,networkInterface,applicableSchedule)'",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the lab-virtualmachine is gone.",
      arguments: z.object({
        "$expand": z.string().describe(
          "Specify the $expand query. Example: 'properties($expand=artifacts,computeVm,networkInterface,applicableSchedule)'",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "Allows modifying tags of virtual machines. All other properties will be ignored.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description:
        "Delete virtual machine. This operation can take a while to complete.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List lab-virtualmachine resources; each is stored as an item named from its ARM ID. Operations: list.",
      arguments: z.object({
        listOperation: z.enum(["list"]).default("list")
          .describe("Which list operation to call"),
        "$expand": z.string().describe(
          "Specify the $expand query. Example: 'properties($expand=artifacts,computeVm,networkInterface,applicableSchedule)'",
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
    "addDataDisk": {
      description:
        "Attach a new or existing data disk to virtual machine. This operation can take a while to complete.",
      arguments: z.object({
        "attachNewDataDiskOptions": AttachNewDataDiskOptionsInput.describe(
          "Specifies options to attach a new disk to the virtual machine.",
        ).nullish(),
        "existingLabDiskId": z.string().describe(
          "Specifies the existing lab disk id to attach to virtual machine.",
        ).nullish(),
        "hostCaching": z.string().describe(
          "Caching option for a data disk (i.e. None, ReadOnly, ReadWrite). Known values: None, ReadOnly, ReadWrite.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["addDataDisk"],
          "addDataDisk",
          args,
          true,
        ),
    },
    "applyArtifacts": {
      description:
        "Apply artifacts to virtual machine. This operation can take a while to complete.",
      arguments: z.object({
        "artifacts": z.array(ArtifactInstallPropertiesInput).describe(
          "The list of artifacts to apply.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["applyArtifacts"],
          "applyArtifacts",
          args,
          true,
        ),
    },
    "claim": {
      description:
        "Take ownership of an existing virtual machine This operation can take a while to complete.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["claim"], "claim", args, true),
    },
    "detachDataDisk": {
      description:
        "Detach the specified disk from the virtual machine. This operation can take a while to complete.",
      arguments: z.object({
        "existingLabDiskId": z.string().describe(
          "Specifies the disk resource ID to detach from virtual machine.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["detachDataDisk"],
          "detachDataDisk",
          args,
          true,
        ),
    },
    "getRdpFileContents": {
      description:
        "Gets a string that represents the contents of the RDP file for the virtual machine",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getRdpFileContents"],
          "getRdpFileContents",
          args,
          false,
        ),
    },
    "listApplicableSchedules": {
      description: "Lists the applicable start/stop schedules, if any.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listApplicableSchedules"],
          "listApplicableSchedules",
          args,
          false,
        ),
    },
    "redeploy": {
      description:
        "Redeploy a virtual machine This operation can take a while to complete.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["redeploy"], "redeploy", args, true),
    },
    "resize": {
      description:
        "Resize Virtual Machine. This operation can take a while to complete.",
      arguments: z.object({
        "size": z.string().describe(
          "Specifies the size of the virtual machine.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["resize"], "resize", args, true),
    },
    "restart": {
      description:
        "Restart a virtual machine. This operation can take a while to complete.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["restart"], "restart", args, true),
    },
    "start": {
      description:
        "Start a virtual machine. This operation can take a while to complete.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["start"], "start", args, true),
    },
    "stop": {
      description:
        "Stop a virtual machine This operation can take a while to complete.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["stop"], "stop", args, true),
    },
    "transferDisks": {
      description:
        "Transfers all data disks attached to the virtual machine to be owned by the current user. This operation can take a while to complete.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["transferDisks"],
          "transferDisks",
          args,
          true,
        ),
    },
    "unClaim": {
      description:
        "Release ownership of an existing virtual machine This operation can take a while to complete.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["unClaim"], "unClaim", args, true),
    },
  },
};
