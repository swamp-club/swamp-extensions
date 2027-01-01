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

// Auto-generated extension model for @swamp/azure/awsconnector/lightsail-instance
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.AwsConnector/lightsailInstances.
 *
 * Get a LightsailInstance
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
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/lightsailInstances/{name}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-12-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/lightsailInstances/{name}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-12-01",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/lightsailInstances/{name}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-12-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/lightsailInstances/{name}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2024-12-01",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/lightsailInstances",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-12-01",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.AwsConnector/lightsailInstances",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-12-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.AwsConnector",
    "resourceType": "lightsailInstances",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/lightsailInstances/{name}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "name": "name",
    },
    "knownApiVersions": [
      "2024-12-01",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const AutoSnapshotAddOnInput = z.object({
  "snapshotTimeOfDay": z.string().describe(
    "The daily time when an automatic snapshot will be created.",
  ).nullish(),
});

const AddOnInput = z.object({
  "addOnType": z.string().describe("The add-on type").nullish(),
  "autoSnapshotAddOnRequest": AutoSnapshotAddOnInput.describe(
    "An object that represents additional parameters when enabling or modifying the automatic snapshot add-on",
  ).nullish(),
  "status": z.string().describe(
    "Status of the Addon Known values: Disabled, Disabling, Enabled, Enabling, Failed, Terminated, Terminating.",
  ).nullish(),
});

const DiskInput = z.object({
  "attachedTo": z.string().describe("Instance attached to the disk.").nullish(),
  "attachmentState": z.string().describe("Attachment state of the disk.")
    .nullish(),
  "diskName": z.string().describe(
    "The names to use for your new Lightsail disk.",
  ).nullish(),
  "iops": z.number().int().describe("IOPS of disk.").nullish(),
  "isSystemDisk": z.boolean().describe(
    "Is the Attached disk is the system disk of the Instance.",
  ).nullish(),
  "path": z.string().describe("Path of the disk attached to the instance.")
    .nullish(),
  "sizeInGb": z.string().describe("Size of the disk attached to the Instance.")
    .nullish(),
});

const HardwareInput = z.object({
  "cpuCount": z.number().int().describe("CPU count of the Instance.").nullish(),
  "disks": z.array(DiskInput).describe("Disks attached to the Instance.")
    .nullish(),
  "ramSizeInGb": z.number().int().describe("RAM Size of the Instance.")
    .nullish(),
});

const LocationInput = z.object({
  "availabilityZone": z.string().describe(
    "The Availability Zone in which to create your instance. Use the following format: us-east-2a (case sensitive). Be sure to add the include Availability Zones parameter to your request.",
  ).nullish(),
  "regionName": z.string().describe(
    "The Region Name in which to create your instance.",
  ).nullish(),
});

const MonthlyTransferInput = z.object({
  "gbPerMonthAllocated": z.string().describe(
    "GbPerMonthAllocated of the Instance.",
  ).nullish(),
});

const PortInput = z.object({
  "accessDirection": z.string().describe(
    "Access Direction for Protocol of the Instance(inbound/outbound).",
  ).nullish(),
  "accessFrom": z.string().describe("Access From Protocol of the Instance.")
    .nullish(),
  "accessType": z.string().describe("Access Type Protocol of the Instance.")
    .nullish(),
  "cidrListAliases": z.array(z.string()).describe("cidr List Aliases")
    .nullish(),
  "cidrs": z.array(z.string()).describe("Property cidrs").nullish(),
  "commonName": z.string().describe("CommonName for Protocol of the Instance.")
    .nullish(),
  "fromPort": z.number().int().describe("From Port of the Instance.").nullish(),
  "ipv6Cidrs": z.array(z.string()).describe("IPv6 Cidrs").nullish(),
  "protocol": z.string().describe("Port Protocol of the Instance.").nullish(),
  "toPort": z.number().int().describe("To Port of the Instance.").nullish(),
});

const NetworkingInput = z.object({
  "monthlyTransfer": MonthlyTransferInput.describe(
    "Monthly Transfer of the Instance.",
  ).nullish(),
  "ports": z.array(PortInput).describe("Ports to the Instance.").nullish(),
});

const StateInput = z.object({
  "code": z.number().int().describe("Status code of the Instance.").nullish(),
  "name": z.string().describe("Status code of the Instance.").nullish(),
});

const TagInput = z.object({
  "key": z.string().describe(
    "The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  ).nullish(),
  "value": z.string().describe(
    "The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  ).nullish(),
});

const AwsLightsailInstancePropertiesInput = z.object({
  "addOns": z.array(AddOnInput).describe(
    "An array of objects representing the add-ons to enable for the new instance.",
  ).nullish(),
  "availabilityZone": z.string().describe(
    "The Availability Zone in which to create your instance. Use the following format: us-east-2a (case sensitive). Be sure to add the include Availability Zones parameter to your request.",
  ).nullish(),
  "blueprintId": z.string().describe(
    "The ID for a virtual private server image (e.g., app_wordpress_4_4 or app_lamp_7_0 ). Use the get blueprints operation to return a list of available images (or blueprints ).",
  ).nullish(),
  "bundleId": z.string().describe(
    "The bundle of specification information for your virtual private server (or instance ), including the pricing plan (e.g., micro_1_0 ).",
  ).nullish(),
  "hardware": HardwareInput.describe("Hardware of the Instance.").nullish(),
  "instanceArn": z.string().describe("Property instanceArn").nullish(),
  "instanceName": z.string().describe(
    "The names to use for your new Lightsail instance.",
  ).nullish(),
  "isStaticIp": z.boolean().describe(
    "Is the IP Address of the Instance is the static IP",
  ).nullish(),
  "keyPairName": z.string().describe("The name of your key pair.").nullish(),
  "location": LocationInput.describe("Location of a resource.").nullish(),
  "networking": NetworkingInput.describe("Networking of the Instance.")
    .nullish(),
  "privateIpAddress": z.string().describe("Private IP Address of the Instance")
    .nullish(),
  "publicIpAddress": z.string().describe("Public IP Address of the Instance")
    .nullish(),
  "resourceType": z.string().describe("Resource type of Lightsail instance.")
    .nullish(),
  "sshKeyName": z.string().describe("SSH Key Name of the  Lightsail instance.")
    .nullish(),
  "state": StateInput.describe("Current State of the Instance.").nullish(),
  "supportCode": z.string().describe("Support code to help identify any issues")
    .nullish(),
  "tags": z.array(TagInput).describe(
    "An array of key-value pairs to apply to this resource.",
  ).nullish(),
  "userData": z.string().describe(
    "A launch script you can create that configures a server with additional user data. For example, you might want to run apt-get -y update.",
  ).nullish(),
  "userName": z.string().describe("Username of the  Lightsail instance.")
    .nullish(),
});

const LightsailInstancePropertiesInput = z.object({
  "awsProperties": AwsLightsailInstancePropertiesInput.describe(
    "AWS Properties",
  ).nullish(),
  "publicCloudConnectorsResourceId": z.string().describe(
    "Public Cloud Connectors Resource ID",
  ).nullish(),
  "awsAccountId": z.string().describe("AWS Account ID").nullish(),
  "arn": z.string().describe("Amazon Resource Name (ARN)").nullish(),
  "publicCloudResourceName": z.string().describe("Public Cloud Resource Name")
    .nullish(),
  "awsSourceSchema": z.string().describe("AWS Source Schema").nullish(),
  "awsRegion": z.string().describe("AWS Region").nullish(),
  "awsTags": z.record(z.string(), z.string().nullable()).describe("AWS Tags")
    .nullish(),
});

const AutoSnapshotAddOnCreate: z.ZodType = z.object({
  "snapshotTimeOfDay": z.string().nullish(),
});

const AddOnCreate: z.ZodType = z.object({
  "addOnType": z.string().nullish(),
  "autoSnapshotAddOnRequest": AutoSnapshotAddOnCreate.nullish(),
  "status": z.string().nullish(),
});

const DiskCreate: z.ZodType = z.object({
  "attachedTo": z.string().nullish(),
  "attachmentState": z.string().nullish(),
  "diskName": z.string().nullish(),
  "iops": z.number().int().nullish(),
  "isSystemDisk": z.boolean().nullish(),
  "path": z.string().nullish(),
  "sizeInGb": z.string().nullish(),
});

const HardwareCreate: z.ZodType = z.object({
  "cpuCount": z.number().int().nullish(),
  "disks": z.array(DiskCreate).nullish(),
  "ramSizeInGb": z.number().int().nullish(),
});

const LocationCreate: z.ZodType = z.object({
  "availabilityZone": z.string().nullish(),
  "regionName": z.string().nullish(),
});

const MonthlyTransferCreate: z.ZodType = z.object({
  "gbPerMonthAllocated": z.string().nullish(),
});

const PortCreate: z.ZodType = z.object({
  "accessDirection": z.string().nullish(),
  "accessFrom": z.string().nullish(),
  "accessType": z.string().nullish(),
  "cidrListAliases": z.array(z.string()).nullish(),
  "cidrs": z.array(z.string()).nullish(),
  "commonName": z.string().nullish(),
  "fromPort": z.number().int().nullish(),
  "ipv6Cidrs": z.array(z.string()).nullish(),
  "protocol": z.string().nullish(),
  "toPort": z.number().int().nullish(),
});

const NetworkingCreate: z.ZodType = z.object({
  "monthlyTransfer": MonthlyTransferCreate.nullish(),
  "ports": z.array(PortCreate).nullish(),
});

const StateCreate: z.ZodType = z.object({
  "code": z.number().int().nullish(),
  "name": z.string().nullish(),
});

const TagCreate: z.ZodType = z.object({
  "key": z.string().nullish(),
  "value": z.string().nullish(),
});

const AwsLightsailInstancePropertiesCreate: z.ZodType = z.object({
  "addOns": z.array(AddOnCreate).nullish(),
  "availabilityZone": z.string().nullish(),
  "blueprintId": z.string().nullish(),
  "bundleId": z.string().nullish(),
  "hardware": HardwareCreate.nullish(),
  "instanceArn": z.string().nullish(),
  "instanceName": z.string().nullish(),
  "isStaticIp": z.boolean().nullish(),
  "keyPairName": z.string().nullish(),
  "location": LocationCreate.nullish(),
  "networking": NetworkingCreate.nullish(),
  "privateIpAddress": z.string().nullish(),
  "publicIpAddress": z.string().nullish(),
  "resourceType": z.string().nullish(),
  "sshKeyName": z.string().nullish(),
  "state": StateCreate.nullish(),
  "supportCode": z.string().nullish(),
  "tags": z.array(TagCreate).nullish(),
  "userData": z.string().nullish(),
  "userName": z.string().nullish(),
});

const LightsailInstancePropertiesCreate: z.ZodType = z.object({
  "awsProperties": AwsLightsailInstancePropertiesCreate.nullish(),
  "publicCloudConnectorsResourceId": z.string().nullish(),
  "awsAccountId": z.string().nullish(),
  "arn": z.string().nullish(),
  "publicCloudResourceName": z.string().nullish(),
  "awsSourceSchema": z.string().nullish(),
  "awsRegion": z.string().nullish(),
  "awsTags": z.record(z.string(), z.string().nullable()).nullish(),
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

const AutoSnapshotAddOn = z.looseObject({
  "snapshotTimeOfDay": z.string().describe(
    "The daily time when an automatic snapshot will be created.",
  ).nullish(),
});

const AddOn = z.looseObject({
  "addOnType": z.string().describe("The add-on type").nullish(),
  "autoSnapshotAddOnRequest": AutoSnapshotAddOn.describe(
    "An object that represents additional parameters when enabling or modifying the automatic snapshot add-on",
  ).nullish(),
  "status": z.string().describe("Status of the Addon").nullish(),
});

const Disk = z.looseObject({
  "attachedTo": z.string().describe("Instance attached to the disk.").nullish(),
  "attachmentState": z.string().describe("Attachment state of the disk.")
    .nullish(),
  "diskName": z.string().describe(
    "The names to use for your new Lightsail disk.",
  ).nullish(),
  "iops": z.number().int().describe("IOPS of disk.").nullish(),
  "isSystemDisk": z.boolean().describe(
    "Is the Attached disk is the system disk of the Instance.",
  ).nullish(),
  "path": z.string().describe("Path of the disk attached to the instance.")
    .nullish(),
  "sizeInGb": z.string().describe("Size of the disk attached to the Instance.")
    .nullish(),
});

const Hardware = z.looseObject({
  "cpuCount": z.number().int().describe("CPU count of the Instance.").nullish(),
  "disks": z.array(Disk).describe("Disks attached to the Instance.").nullish(),
  "ramSizeInGb": z.number().int().describe("RAM Size of the Instance.")
    .nullish(),
});

const Location = z.looseObject({
  "availabilityZone": z.string().describe(
    "The Availability Zone in which to create your instance. Use the following format: us-east-2a (case sensitive). Be sure to add the include Availability Zones parameter to your request.",
  ).nullish(),
  "regionName": z.string().describe(
    "The Region Name in which to create your instance.",
  ).nullish(),
});

const MonthlyTransfer = z.looseObject({
  "gbPerMonthAllocated": z.string().describe(
    "GbPerMonthAllocated of the Instance.",
  ).nullish(),
});

const Port = z.looseObject({
  "accessDirection": z.string().describe(
    "Access Direction for Protocol of the Instance(inbound/outbound).",
  ).nullish(),
  "accessFrom": z.string().describe("Access From Protocol of the Instance.")
    .nullish(),
  "accessType": z.string().describe("Access Type Protocol of the Instance.")
    .nullish(),
  "cidrListAliases": z.array(z.string()).describe("cidr List Aliases")
    .nullish(),
  "cidrs": z.array(z.string()).describe("Property cidrs").nullish(),
  "commonName": z.string().describe("CommonName for Protocol of the Instance.")
    .nullish(),
  "fromPort": z.number().int().describe("From Port of the Instance.").nullish(),
  "ipv6Cidrs": z.array(z.string()).describe("IPv6 Cidrs").nullish(),
  "protocol": z.string().describe("Port Protocol of the Instance.").nullish(),
  "toPort": z.number().int().describe("To Port of the Instance.").nullish(),
});

const Networking = z.looseObject({
  "monthlyTransfer": MonthlyTransfer.describe(
    "Monthly Transfer of the Instance.",
  ).nullish(),
  "ports": z.array(Port).describe("Ports to the Instance.").nullish(),
});

const State = z.looseObject({
  "code": z.number().int().describe("Status code of the Instance.").nullish(),
  "name": z.string().describe("Status code of the Instance.").nullish(),
});

const Tag = z.looseObject({
  "key": z.string().describe(
    "The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  ).nullish(),
  "value": z.string().describe(
    "The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  ).nullish(),
});

const AwsLightsailInstanceProperties = z.looseObject({
  "addOns": z.array(AddOn).describe(
    "An array of objects representing the add-ons to enable for the new instance.",
  ).nullish(),
  "availabilityZone": z.string().describe(
    "The Availability Zone in which to create your instance. Use the following format: us-east-2a (case sensitive). Be sure to add the include Availability Zones parameter to your request.",
  ).nullish(),
  "blueprintId": z.string().describe(
    "The ID for a virtual private server image (e.g., app_wordpress_4_4 or app_lamp_7_0 ). Use the get blueprints operation to return a list of available images (or blueprints ).",
  ).nullish(),
  "bundleId": z.string().describe(
    "The bundle of specification information for your virtual private server (or instance ), including the pricing plan (e.g., micro_1_0 ).",
  ).nullish(),
  "hardware": Hardware.describe("Hardware of the Instance.").nullish(),
  "instanceArn": z.string().describe("Property instanceArn").nullish(),
  "instanceName": z.string().describe(
    "The names to use for your new Lightsail instance.",
  ).nullish(),
  "isStaticIp": z.boolean().describe(
    "Is the IP Address of the Instance is the static IP",
  ).nullish(),
  "keyPairName": z.string().describe("The name of your key pair.").nullish(),
  "location": Location.describe("Location of a resource.").nullish(),
  "networking": Networking.describe("Networking of the Instance.").nullish(),
  "privateIpAddress": z.string().describe("Private IP Address of the Instance")
    .nullish(),
  "publicIpAddress": z.string().describe("Public IP Address of the Instance")
    .nullish(),
  "resourceType": z.string().describe("Resource type of Lightsail instance.")
    .nullish(),
  "sshKeyName": z.string().describe("SSH Key Name of the  Lightsail instance.")
    .nullish(),
  "state": State.describe("Current State of the Instance.").nullish(),
  "supportCode": z.string().describe("Support code to help identify any issues")
    .nullish(),
  "tags": z.array(Tag).describe(
    "An array of key-value pairs to apply to this resource.",
  ).nullish(),
  "userData": z.string().describe(
    "A launch script you can create that configures a server with additional user data. For example, you might want to run apt-get -y update.",
  ).nullish(),
  "userName": z.string().describe("Username of the  Lightsail instance.")
    .nullish(),
});

const LightsailInstanceProperties = z.looseObject({
  "awsProperties": AwsLightsailInstanceProperties.describe("AWS Properties")
    .nullish(),
  "publicCloudConnectorsResourceId": z.string().describe(
    "Public Cloud Connectors Resource ID",
  ).nullish(),
  "awsAccountId": z.string().describe("AWS Account ID").nullish(),
  "arn": z.string().describe("Amazon Resource Name (ARN)").nullish(),
  "publicCloudResourceName": z.string().describe("Public Cloud Resource Name")
    .nullish(),
  "awsSourceSchema": z.string().describe("AWS Source Schema").nullish(),
  "awsRegion": z.string().describe("AWS Region").nullish(),
  "awsTags": z.record(z.string(), z.string().nullable()).describe("AWS Tags")
    .nullish(),
  "provisioningState": z.string().describe("The status of the last operation.")
    .nullish(),
});

const LightsailInstance = z.looseObject({
  "id": z.string().describe(
    'Fully qualified resource ID for the resource. E.g. "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}"',
  ).nullish(),
  "name": z.string().describe("The name of the resource").nullish(),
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
  "properties": LightsailInstanceProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": LightsailInstancePropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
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
    "Name of the lightsail-instance (path parameter name).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": LightsailInstancePropertiesInput.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.AwsConnector/lightsailInstances. Registered at `@swamp/azure/awsconnector/lightsail-instance`. */
export const model = {
  type: "@swamp/azure/awsconnector/lightsail-instance",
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
        "Microsoft.AwsConnector/lightsailInstances as last read from Azure",
      schema: LightsailInstance,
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
      description: "A lightsail-instance found by list, named from its ARM ID",
      schema: LightsailInstance,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the lightsail-instance, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a LightsailInstance",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the lightsail-instance is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update a LightsailInstance",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete a LightsailInstance",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List lightsail-instance resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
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
  },
};
