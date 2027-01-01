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

// Auto-generated extension model for @swamp/azure/awsconnector/ec2-image
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.AwsConnector/ec2Images.
 *
 * Get a Ec2Image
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/ec2Images/{name}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/ec2Images/{name}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/ec2Images/{name}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/ec2Images/{name}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/ec2Images",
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
      "/subscriptions/{subscriptionId}/providers/Microsoft.AwsConnector/ec2Images",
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
    "resourceType": "ec2Images",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/ec2Images/{name}",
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

const ArchitectureValuesEnumValueInput = z.object({
  "value": z.string().describe(
    "Property value Known values: arm64, arm64_mac, i386, x86_64, x86_64_mac.",
  ).nullish(),
});

const VolumeTypeEnumValueInput = z.object({
  "value": z.string().describe(
    "Property value Known values: gp2, gp3, io1, io2, sc1, st1, standard.",
  ).nullish(),
});

const EbsBlockDeviceInput = z.object({
  "deleteOnTermination": z.boolean().describe(
    "<p>Indicates whether the EBS volume is deleted on instance termination. For more information, see <a href='https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/terminating-instances.html#preserving-volumes-on-termination'>Preserving Amazon EBS volumes on instance termination</a> in the <i>Amazon EC2 User Guide</i>.</p>",
  ).nullish(),
  "encrypted": z.boolean().describe(
    "<p>Indicates whether the encryption state of an EBS volume is changed while being restored from a backing snapshot. The effect of setting the encryption state to <code>true</code> depends on the volume origin (new or from a snapshot), starting encryption state, ownership, and whether encryption by default is enabled. For more information, see <a href='https://docs.aws.amazon.com/ebs/latest/userguide/ebs-encryption.html#encryption-parameters'>Amazon EBS encryption</a> in the <i>Amazon EBS User Guide</i>.</p> <p>In no case can you remove encryption from an encrypted volume.</p> <p>Encrypted volumes can only be attached to instances that support Amazon EBS encryption. For more information, see <a href='https://docs.aws.amazon.com/ebs/latest/userguide/ebs-encryption-requirements.html#ebs-encryption_supported_instances'>Supported instance types</a>.</p> <p>This parameter is not returned by <a>DescribeImageAttribute</a>.</p> <p>For <a>CreateImage</a> and <a>RegisterImage</a>, whether you can include this parameter, and the allowed values differ depending on the type of block device mapping you are creating.</p> <ul> <li> <p>If you are creating a block device mapping for a <b>new (empty) volume</b>, you can include this parameter, and specify either <code>true</code> for an encrypted volume, or <code>false</code> for an unencrypted volume. If you omit this parameter, it defaults to <code>false</code> (unencrypted).</p> </li> <li> <p>If you are creating a block device mapping from an <b>existing encrypted or unencrypted snapshot</b>, you must omit this parameter. If you include this parameter, the request will fail, regardless of the value that you specify.</p> </li> <li> <p>If you are creating a block device mapping from an <b>existing unencrypted volume</b>, you can include this parameter, but you must specify <code>false</code>. If you specify <code>true</code>, the request will fail. In this case, we recommend that you omit the parameter.</p> </li> <li> <p>If you are creating a block device mapping from an <b>existing encrypted volume</b>, you can include this parameter, and specify either <code>true</code> or <code>false</code>. However, if you specify <code>false</code>, the parameter is ignored and the block device mapping is always encrypted. In this case, we recommend that you omit the parameter.</p> </li> </ul>",
  ).nullish(),
  "iops": z.number().int().describe(
    "<p>The number of I/O operations per second (IOPS). For <code>gp3</code>, <code>io1</code>, and <code>io2</code> volumes, this represents the number of IOPS that are provisioned for the volume. For <code>gp2</code> volumes, this represents the baseline performance of the volume and the rate at which the volume accumulates I/O credits for bursting.</p> <p>The following are the supported values for each volume type:</p> <ul> <li> <p> <code>gp3</code>: 3,000 - 16,000 IOPS</p> </li> <li> <p> <code>io1</code>: 100 - 64,000 IOPS</p> </li> <li> <p> <code>io2</code>: 100 - 256,000 IOPS</p> </li> </ul> <p>For <code>io2</code> volumes, you can achieve up to 256,000 IOPS on <a href='https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-types.html#ec2-nitro-instances'>instances built on the Nitro System</a>. On other instances, you can achieve performance up to 32,000 IOPS.</p> <p>This parameter is required for <code>io1</code> and <code>io2</code> volumes. The default for <code>gp3</code> volumes is 3,000 IOPS.</p>",
  ).nullish(),
  "kmsKeyId": z.string().describe(
    "<p>Identifier (key ID, key alias, ID ARN, or alias ARN) for a customer managed CMK under which the EBS volume is encrypted.</p> <p>This parameter is only supported on <code>BlockDeviceMapping</code> objects called by <a href='https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_RunInstances.html'>RunInstances</a>, <a href='https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_RequestSpotFleet.html'>RequestSpotFleet</a>, and <a href='https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_RequestSpotInstances.html'>RequestSpotInstances</a>.</p>",
  ).nullish(),
  "outpostArn": z.string().describe(
    "<p>The ARN of the Outpost on which the snapshot is stored.</p> <p>This parameter is not supported when using <a href='https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateImage.html'>CreateImage</a>.</p>",
  ).nullish(),
  "snapshotId": z.string().describe("<p>The ID of the snapshot.</p>").nullish(),
  "throughput": z.number().int().describe(
    "<p>The throughput that the volume supports, in MiB/s.</p> <p>This parameter is valid only for <code>gp3</code> volumes.</p> <p>Valid Range: Minimum value of 125. Maximum value of 1000.</p>",
  ).nullish(),
  "volumeSize": z.number().int().describe(
    "<p>The size of the volume, in GiBs. You must specify either a snapshot ID or a volume size. If you specify a snapshot, the default is the snapshot size. You can specify a volume size that is equal to or larger than the snapshot size.</p> <p>The following are the supported sizes for each volume type:</p> <ul> <li> <p> <code>gp2</code> and <code>gp3</code>: 1 - 16,384 GiB</p> </li> <li> <p> <code>io1</code>: 4 - 16,384 GiB</p> </li> <li> <p> <code>io2</code>: 4 - 65,536 GiB</p> </li> <li> <p> <code>st1</code> and <code>sc1</code>: 125 - 16,384 GiB</p> </li> <li> <p> <code>standard</code>: 1 - 1024 GiB</p> </li> </ul>",
  ).nullish(),
  "volumeType": VolumeTypeEnumValueInput.describe(
    "<p>The volume type. For more information, see <a href='https://docs.aws.amazon.com/ebs/latest/userguide/ebs-volume-types.html'>Amazon EBS volume types</a> in the <i>Amazon EBS User Guide</i>.</p>",
  ).nullish(),
});

const BlockDeviceMappingInput = z.object({
  "deviceName": z.string().describe(
    "<p>The device name (for example, <code>/dev/sdh</code> or <code>xvdh</code>).</p>",
  ).nullish(),
  "ebs": EbsBlockDeviceInput.describe(
    "<p>Parameters used to automatically set up EBS volumes when the instance is launched.</p>",
  ).nullish(),
  "noDevice": z.string().describe(
    "<p>To omit the device from the block device mapping, specify an empty string. When this property is specified, the device is removed from the block device mapping regardless of the assigned value.</p>",
  ).nullish(),
  "virtualName": z.string().describe(
    "<p>The virtual device name (<code>ephemeral</code>N). Instance store volumes are numbered starting from 0. An instance type with 2 available instance store volumes can specify mappings for <code>ephemeral0</code> and <code>ephemeral1</code>. The number of available instance store volumes depends on the instance type. After you connect to the instance, you must mount the volume.</p> <p>NVMe instance store volumes are automatically enumerated and assigned a device name. Including them in your block device mapping has no effect.</p> <p>Constraints: For M3 instances, you must specify instance store volumes in the block device mapping for the instance. When you launch an M3 instance, we ignore any instance store volumes specified in the block device mapping for the AMI.</p>",
  ).nullish(),
});

const BootModeValuesEnumValueInput = z.object({
  "value": z.string().describe(
    "Property value Known values: legacy-bios, uefi, uefi-preferred.",
  ).nullish(),
});

const HypervisorTypeEnumValueInput = z.object({
  "value": z.string().describe("Property value Known values: ovm, xen.")
    .nullish(),
});

const ImageTypeValuesEnumValueInput = z.object({
  "value": z.string().describe(
    "Property value Known values: kernel, machine, ramdisk.",
  ).nullish(),
});

const ImdsSupportValuesEnumValueInput = z.object({
  "value": z.string().describe("Property value Known values: v2.0.").nullish(),
});

const PlatformValuesEnumValueInput = z.object({
  "value": z.string().describe("Property value Known values: Windows.")
    .nullish(),
});

const ProductCodeValuesEnumValueInput = z.object({
  "value": z.string().describe(
    "Property value Known values: devpay, marketplace.",
  ).nullish(),
});

const ProductCodeInput = z.object({
  "productCodeId": z.string().describe("<p>The product code.</p>").nullish(),
  "productCodeType": ProductCodeValuesEnumValueInput.describe(
    "<p>The type of product code.</p>",
  ).nullish(),
});

const DeviceTypeEnumValueInput = z.object({
  "value": z.string().describe(
    "Property value Known values: ebs, instance-store.",
  ).nullish(),
});

const ImageStateEnumValueInput = z.object({
  "value": z.string().describe(
    "Property value Known values: available, deregistered, disabled, error, failed, invalid, pending, transient.",
  ).nullish(),
});

const StateReasonInput = z.object({
  "code": z.string().describe("<p>The reason code for the state change.</p>")
    .nullish(),
  "message": z.string().describe(
    "<p>The message for the state change.</p> <ul> <li> <p> <code>Server.InsufficientInstanceCapacity</code>: There was insufficient capacity available to satisfy the launch request.</p> </li> <li> <p> <code>Server.InternalError</code>: An internal error caused the instance to terminate during launch.</p> </li> <li> <p> <code>Server.ScheduledStop</code>: The instance was stopped due to a scheduled retirement.</p> </li> <li> <p> <code>Server.SpotInstanceShutdown</code>: The instance was stopped because the number of Spot requests with a maximum price equal to or higher than the Spot price exceeded available capacity or because of an increase in the Spot price.</p> </li> <li> <p> <code>Server.SpotInstanceTermination</code>: The instance was terminated because the number of Spot requests with a maximum price equal to or higher than the Spot price exceeded available capacity or because of an increase in the Spot price.</p> </li> <li> <p> <code>Client.InstanceInitiatedShutdown</code>: The instance was shut down from the operating system of the instance.</p> </li> <li> <p> <code>Client.InstanceTerminated</code>: The instance was terminated or rebooted during AMI creation.</p> </li> <li> <p> <code>Client.InternalError</code>: A client error caused the instance to terminate during launch.</p> </li> <li> <p> <code>Client.InvalidSnapshot.NotFound</code>: The specified snapshot was not found.</p> </li> <li> <p> <code>Client.UserInitiatedHibernate</code>: Hibernation was initiated on the instance.</p> </li> <li> <p> <code>Client.UserInitiatedShutdown</code>: The instance was shut down using the Amazon EC2 API.</p> </li> <li> <p> <code>Client.VolumeLimitExceeded</code>: The limit on the number of EBS volumes or total storage was exceeded. Decrease usage or request an increase in your account limits.</p> </li> </ul>",
  ).nullish(),
});

const TagInput = z.object({
  "key": z.string().describe(
    "<p>The key of the tag.</p> <p>Constraints: Tag keys are case-sensitive and accept a maximum of 127 Unicode characters. May not begin with <code>aws:</code>.</p>",
  ).nullish(),
  "value": z.string().describe(
    "<p>The value of the tag.</p> <p>Constraints: Tag values are case-sensitive and accept a maximum of 256 Unicode characters.</p>",
  ).nullish(),
});

const TpmSupportValuesEnumValueInput = z.object({
  "value": z.string().describe("Property value Known values: v2.0.").nullish(),
});

const VirtualizationTypeEnumValueInput = z.object({
  "value": z.string().describe("Property value Known values: hvm, paravirtual.")
    .nullish(),
});

const AwsEc2ImagePropertiesInput = z.object({
  "architecture": ArchitectureValuesEnumValueInput.describe(
    "<p>The architecture of the image.</p>",
  ).nullish(),
  "blockDeviceMappings": z.array(BlockDeviceMappingInput).describe(
    "<p>Any block device mapping entries.</p>",
  ).nullish(),
  "bootMode": BootModeValuesEnumValueInput.describe(
    "<p>The boot mode of the image. For more information, see <a href='https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ami-boot.html'>Boot modes</a> in the <i>Amazon EC2 User Guide</i>.</p>",
  ).nullish(),
  "creationDate": z.string().describe(
    "<p>The date and time the image was created.</p>",
  ).nullish(),
  "deprecationTime": z.string().describe(
    "<p>The date and time to deprecate the AMI, in UTC, in the following format: <i>YYYY</i>-<i>MM</i>-<i>DD</i>T<i>HH</i>:<i>MM</i>:<i>SS</i>Z. If you specified a value for seconds, Amazon EC2 rounds the seconds to the nearest minute.</p>",
  ).nullish(),
  "deregistrationProtection": z.string().describe(
    "<p>Indicates whether deregistration protection is enabled for the AMI.</p>",
  ).nullish(),
  "description": z.string().describe(
    "<p>The description of the AMI that was provided during image creation.</p>",
  ).nullish(),
  "enaSupport": z.boolean().describe(
    "<p>Specifies whether enhanced networking with ENA is enabled.</p>",
  ).nullish(),
  "hypervisor": HypervisorTypeEnumValueInput.describe(
    "<p>The hypervisor type of the image. Only <code>xen</code> is supported. <code>ovm</code> is not supported.</p>",
  ).nullish(),
  "imageId": z.string().describe("<p>The ID of the AMI.</p>").nullish(),
  "imageLocation": z.string().describe("<p>The location of the AMI.</p>")
    .nullish(),
  "imageOwnerAlias": z.string().describe(
    "<p>The owner alias (<code>amazon</code> | <code>aws-marketplace</code>).</p>",
  ).nullish(),
  "imageType": ImageTypeValuesEnumValueInput.describe(
    "<p>The type of image.</p>",
  ).nullish(),
  "imdsSupport": ImdsSupportValuesEnumValueInput.describe(
    "<p>If <code>v2.0</code>, it indicates that IMDSv2 is specified in the AMI. Instances launched from this AMI will have <code>HttpTokens</code> automatically set to <code>required</code> so that, by default, the instance requires that IMDSv2 is used when requesting instance metadata. In addition, <code>HttpPutResponseHopLimit</code> is set to <code>2</code>. For more information, see <a href='https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/configuring-IMDS-new-instances.html#configure-IMDS-new-instances-ami-configuration'>Configure the AMI</a> in the <i>Amazon EC2 User Guide</i>.</p>",
  ).nullish(),
  "kernelId": z.string().describe(
    "<p>The kernel associated with the image, if any. Only applicable for machine images.</p>",
  ).nullish(),
  "lastLaunchedTime": z.string().describe(
    "<p>The date and time, in <a href='http://www.iso.org/iso/iso8601'>ISO 8601 date-time format</a>, when the AMI was last used to launch an EC2 instance. When the AMI is used to launch an instance, there is a 24-hour delay before that usage is reported.</p> <note> <p> <code>lastLaunchedTime</code> data is available starting April 2017.</p> </note>",
  ).nullish(),
  "name": z.string().describe(
    "<p>The name of the AMI that was provided during image creation.</p>",
  ).nullish(),
  "ownerId": z.string().describe(
    "<p>The ID of the Amazon Web Services account that owns the image.</p>",
  ).nullish(),
  "platform": PlatformValuesEnumValueInput.describe(
    "<p>This value is set to <code>windows</code> for Windows AMIs; otherwise, it is blank.</p>",
  ).nullish(),
  "platformDetails": z.string().describe(
    "<p>The platform details associated with the billing code of the AMI. For more information, see <a href='https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ami-billing-info.html'>Understand AMI billing information</a> in the <i>Amazon EC2 User Guide</i>.</p>",
  ).nullish(),
  "productCodes": z.array(ProductCodeInput).describe(
    "<p>Any product codes associated with the AMI.</p>",
  ).nullish(),
  "public": z.boolean().describe(
    "<p>Indicates whether the image has public launch permissions. The value is <code>true</code> if this image has public launch permissions or <code>false</code> if it has only implicit and explicit launch permissions.</p>",
  ).nullish(),
  "ramdiskId": z.string().describe(
    "<p>The RAM disk associated with the image, if any. Only applicable for machine images.</p>",
  ).nullish(),
  "rootDeviceName": z.string().describe(
    "<p>The device name of the root device volume (for example, <code>/dev/sda1</code>).</p>",
  ).nullish(),
  "rootDeviceType": DeviceTypeEnumValueInput.describe(
    "<p>The type of root device used by the AMI. The AMI can use an Amazon EBS volume or an instance store volume.</p>",
  ).nullish(),
  "sourceInstanceId": z.string().describe(
    "<p>The ID of the instance that the AMI was created from if the AMI was created using <a href='https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateImage.html'>CreateImage</a>. This field only appears if the AMI was created using CreateImage.</p>",
  ).nullish(),
  "sriovNetSupport": z.string().describe(
    "<p>Specifies whether enhanced networking with the Intel 82599 Virtual Function interface is enabled.</p>",
  ).nullish(),
  "state": ImageStateEnumValueInput.describe(
    "<p>The current state of the AMI. If the state is <code>available</code>, the image is successfully registered and can be used to launch an instance.</p>",
  ).nullish(),
  "stateReason": StateReasonInput.describe(
    "<p>The reason for the state change.</p>",
  ).nullish(),
  "tags": z.array(TagInput).describe("<p>Any tags assigned to the image.</p>")
    .nullish(),
  "tpmSupport": TpmSupportValuesEnumValueInput.describe(
    "<p>If the image is configured for NitroTPM support, the value is <code>v2.0</code>. For more information, see <a href='https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/nitrotpm.html'>NitroTPM</a> in the <i>Amazon EC2 User Guide</i>.</p>",
  ).nullish(),
  "usageOperation": z.string().describe(
    "<p>The operation of the Amazon EC2 instance and the billing code that is associated with the AMI. <code>usageOperation</code> corresponds to the <a href='https://docs.aws.amazon.com/cur/latest/userguide/Lineitem-columns.html#Lineitem-details-O-Operation'>lineitem/Operation</a> column on your Amazon Web Services Cost and Usage Report and in the <a href='https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/price-changes.html'>Amazon Web Services Price List API</a>. You can view these fields on the <b>Instances</b> or <b>AMIs</b> pages in the Amazon EC2 console, or in the responses that are returned by the <a href='https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_DescribeImages.html'>DescribeImages</a> command in the Amazon EC2 API, or the <a href='https://docs.aws.amazon.com/cli/latest/reference/ec2/describe-images.html'>describe-images</a> command in the CLI.</p>",
  ).nullish(),
  "virtualizationType": VirtualizationTypeEnumValueInput.describe(
    "<p>The type of virtualization of the AMI.</p>",
  ).nullish(),
});

const Ec2ImagePropertiesInput = z.object({
  "awsProperties": AwsEc2ImagePropertiesInput.describe("AWS Properties")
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
});

const ArchitectureValuesEnumValueCreate: z.ZodType = z.object({
  "value": z.string().nullish(),
});

const VolumeTypeEnumValueCreate: z.ZodType = z.object({
  "value": z.string().nullish(),
});

const EbsBlockDeviceCreate: z.ZodType = z.object({
  "deleteOnTermination": z.boolean().nullish(),
  "encrypted": z.boolean().nullish(),
  "iops": z.number().int().nullish(),
  "kmsKeyId": z.string().nullish(),
  "outpostArn": z.string().nullish(),
  "snapshotId": z.string().nullish(),
  "throughput": z.number().int().nullish(),
  "volumeSize": z.number().int().nullish(),
  "volumeType": VolumeTypeEnumValueCreate.nullish(),
});

const BlockDeviceMappingCreate: z.ZodType = z.object({
  "deviceName": z.string().nullish(),
  "ebs": EbsBlockDeviceCreate.nullish(),
  "noDevice": z.string().nullish(),
  "virtualName": z.string().nullish(),
});

const BootModeValuesEnumValueCreate: z.ZodType = z.object({
  "value": z.string().nullish(),
});

const HypervisorTypeEnumValueCreate: z.ZodType = z.object({
  "value": z.string().nullish(),
});

const ImageTypeValuesEnumValueCreate: z.ZodType = z.object({
  "value": z.string().nullish(),
});

const ImdsSupportValuesEnumValueCreate: z.ZodType = z.object({
  "value": z.string().nullish(),
});

const PlatformValuesEnumValueCreate: z.ZodType = z.object({
  "value": z.string().nullish(),
});

const ProductCodeValuesEnumValueCreate: z.ZodType = z.object({
  "value": z.string().nullish(),
});

const ProductCodeCreate: z.ZodType = z.object({
  "productCodeId": z.string().nullish(),
  "productCodeType": ProductCodeValuesEnumValueCreate.nullish(),
});

const DeviceTypeEnumValueCreate: z.ZodType = z.object({
  "value": z.string().nullish(),
});

const ImageStateEnumValueCreate: z.ZodType = z.object({
  "value": z.string().nullish(),
});

const StateReasonCreate: z.ZodType = z.object({
  "code": z.string().nullish(),
  "message": z.string().nullish(),
});

const TagCreate: z.ZodType = z.object({
  "key": z.string().nullish(),
  "value": z.string().nullish(),
});

const TpmSupportValuesEnumValueCreate: z.ZodType = z.object({
  "value": z.string().nullish(),
});

const VirtualizationTypeEnumValueCreate: z.ZodType = z.object({
  "value": z.string().nullish(),
});

const AwsEc2ImagePropertiesCreate: z.ZodType = z.object({
  "architecture": ArchitectureValuesEnumValueCreate.nullish(),
  "blockDeviceMappings": z.array(BlockDeviceMappingCreate).nullish(),
  "bootMode": BootModeValuesEnumValueCreate.nullish(),
  "creationDate": z.string().nullish(),
  "deprecationTime": z.string().nullish(),
  "deregistrationProtection": z.string().nullish(),
  "description": z.string().nullish(),
  "enaSupport": z.boolean().nullish(),
  "hypervisor": HypervisorTypeEnumValueCreate.nullish(),
  "imageId": z.string().nullish(),
  "imageLocation": z.string().nullish(),
  "imageOwnerAlias": z.string().nullish(),
  "imageType": ImageTypeValuesEnumValueCreate.nullish(),
  "imdsSupport": ImdsSupportValuesEnumValueCreate.nullish(),
  "kernelId": z.string().nullish(),
  "lastLaunchedTime": z.string().nullish(),
  "name": z.string().nullish(),
  "ownerId": z.string().nullish(),
  "platform": PlatformValuesEnumValueCreate.nullish(),
  "platformDetails": z.string().nullish(),
  "productCodes": z.array(ProductCodeCreate).nullish(),
  "public": z.boolean().nullish(),
  "ramdiskId": z.string().nullish(),
  "rootDeviceName": z.string().nullish(),
  "rootDeviceType": DeviceTypeEnumValueCreate.nullish(),
  "sourceInstanceId": z.string().nullish(),
  "sriovNetSupport": z.string().nullish(),
  "state": ImageStateEnumValueCreate.nullish(),
  "stateReason": StateReasonCreate.nullish(),
  "tags": z.array(TagCreate).nullish(),
  "tpmSupport": TpmSupportValuesEnumValueCreate.nullish(),
  "usageOperation": z.string().nullish(),
  "virtualizationType": VirtualizationTypeEnumValueCreate.nullish(),
});

const Ec2ImagePropertiesCreate: z.ZodType = z.object({
  "awsProperties": AwsEc2ImagePropertiesCreate.nullish(),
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

const ArchitectureValuesEnumValue = z.looseObject({
  "value": z.string().describe("Property value").nullish(),
});

const VolumeTypeEnumValue = z.looseObject({
  "value": z.string().describe("Property value").nullish(),
});

const EbsBlockDevice = z.looseObject({
  "deleteOnTermination": z.boolean().describe(
    "<p>Indicates whether the EBS volume is deleted on instance termination. For more information, see <a href='https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/terminating-instances.html#preserving-volumes-on-termination'>Preserving Amazon EBS volumes on instance termination</a> in the <i>Amazon EC2 User Guide</i>.</p>",
  ).nullish(),
  "encrypted": z.boolean().describe(
    "<p>Indicates whether the encryption state of an EBS volume is changed while being restored from a backing snapshot. The effect of setting the encryption state to <code>true</code> depends on the volume origin (new or from a snapshot), starting encryption state, ownership, and whether encryption by default is enabled. For more information, see <a href='https://docs.aws.amazon.com/ebs/latest/userguide/ebs-encryption.html#encryption-parameters'>Amazon EBS encryption</a> in the <i>Amazon EBS User Guide</i>.</p> <p>In no case can you remove encryption from an encrypted volume.</p> <p>Encrypted volumes can only be attached to instances that support Amazon EBS encryption. For more information, see <a href='https://docs.aws.amazon.com/ebs/latest/userguide/ebs-encryption-requirements.html#ebs-encryption_supported_instances'>Supported instance types</a>.</p> <p>This parameter is not returned by <a>DescribeImageAttribute</a>.</p> <p>For <a>CreateImage</a> and <a>RegisterImage</a>, whether you can include this parameter, and the allowed values differ depending on the type of block device mapping you are creating.</p> <ul> <li> <p>If you are creating a block device mapping for a <b>new (empty) volume</b>, you can include this parameter, and specify either <code>true</code> for an encrypted volume, or <code>false</code> for an unencrypted volume. If you omit this parameter, it defaults to <code>false</code> (unencrypted).</p> </li> <li> <p>If you are creating a block device mapping from an <b>existing encrypted or unencrypted snapshot</b>, you must omit this parameter. If you include this parameter, the request will fail, regardless of the value that you specify.</p> </li> <li> <p>If you are creating a block device mapping from an <b>existing unencrypted volume</b>, you can include this parameter, but you must specify <code>false</code>. If you specify <code>true</code>, the request will fail. In this case, we recommend that you omit the parameter.</p> </li> <li> <p>If you are creating a block device mapping from an <b>existing encrypted volume</b>, you can include this parameter, and specify either <code>true</code> or <code>false</code>. However, if you specify <code>false</code>, the parameter is ignored and the block device mapping is always encrypted. In this case, we recommend that you omit the parameter.</p> </li> </ul>",
  ).nullish(),
  "iops": z.number().int().describe(
    "<p>The number of I/O operations per second (IOPS). For <code>gp3</code>, <code>io1</code>, and <code>io2</code> volumes, this represents the number of IOPS that are provisioned for the volume. For <code>gp2</code> volumes, this represents the baseline performance of the volume and the rate at which the volume accumulates I/O credits for bursting.</p> <p>The following are the supported values for each volume type:</p> <ul> <li> <p> <code>gp3</code>: 3,000 - 16,000 IOPS</p> </li> <li> <p> <code>io1</code>: 100 - 64,000 IOPS</p> </li> <li> <p> <code>io2</code>: 100 - 256,000 IOPS</p> </li> </ul> <p>For <code>io2</code> volumes, you can achieve up to 256,000 IOPS on <a href='https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-types.html#ec2-nitro-instances'>instances built on the Nitro System</a>. On other instances, you can achieve performance up to 32,000 IOPS.</p> <p>This parameter is required for <code>io1</code> and <code>io2</code> volumes. The default for <code>gp3</code> volumes is 3,000 IOPS.</p>",
  ).nullish(),
  "kmsKeyId": z.string().describe(
    "<p>Identifier (key ID, key alias, ID ARN, or alias ARN) for a customer managed CMK under which the EBS volume is encrypted.</p> <p>This parameter is only supported on <code>BlockDeviceMapping</code> objects called by <a href='https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_RunInstances.html'>RunInstances</a>, <a href='https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_RequestSpotFleet.html'>RequestSpotFleet</a>, and <a href='https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_RequestSpotInstances.html'>RequestSpotInstances</a>.</p>",
  ).nullish(),
  "outpostArn": z.string().describe(
    "<p>The ARN of the Outpost on which the snapshot is stored.</p> <p>This parameter is not supported when using <a href='https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateImage.html'>CreateImage</a>.</p>",
  ).nullish(),
  "snapshotId": z.string().describe("<p>The ID of the snapshot.</p>").nullish(),
  "throughput": z.number().int().describe(
    "<p>The throughput that the volume supports, in MiB/s.</p> <p>This parameter is valid only for <code>gp3</code> volumes.</p> <p>Valid Range: Minimum value of 125. Maximum value of 1000.</p>",
  ).nullish(),
  "volumeSize": z.number().int().describe(
    "<p>The size of the volume, in GiBs. You must specify either a snapshot ID or a volume size. If you specify a snapshot, the default is the snapshot size. You can specify a volume size that is equal to or larger than the snapshot size.</p> <p>The following are the supported sizes for each volume type:</p> <ul> <li> <p> <code>gp2</code> and <code>gp3</code>: 1 - 16,384 GiB</p> </li> <li> <p> <code>io1</code>: 4 - 16,384 GiB</p> </li> <li> <p> <code>io2</code>: 4 - 65,536 GiB</p> </li> <li> <p> <code>st1</code> and <code>sc1</code>: 125 - 16,384 GiB</p> </li> <li> <p> <code>standard</code>: 1 - 1024 GiB</p> </li> </ul>",
  ).nullish(),
  "volumeType": VolumeTypeEnumValue.describe(
    "<p>The volume type. For more information, see <a href='https://docs.aws.amazon.com/ebs/latest/userguide/ebs-volume-types.html'>Amazon EBS volume types</a> in the <i>Amazon EBS User Guide</i>.</p>",
  ).nullish(),
});

const BlockDeviceMapping = z.looseObject({
  "deviceName": z.string().describe(
    "<p>The device name (for example, <code>/dev/sdh</code> or <code>xvdh</code>).</p>",
  ).nullish(),
  "ebs": EbsBlockDevice.describe(
    "<p>Parameters used to automatically set up EBS volumes when the instance is launched.</p>",
  ).nullish(),
  "noDevice": z.string().describe(
    "<p>To omit the device from the block device mapping, specify an empty string. When this property is specified, the device is removed from the block device mapping regardless of the assigned value.</p>",
  ).nullish(),
  "virtualName": z.string().describe(
    "<p>The virtual device name (<code>ephemeral</code>N). Instance store volumes are numbered starting from 0. An instance type with 2 available instance store volumes can specify mappings for <code>ephemeral0</code> and <code>ephemeral1</code>. The number of available instance store volumes depends on the instance type. After you connect to the instance, you must mount the volume.</p> <p>NVMe instance store volumes are automatically enumerated and assigned a device name. Including them in your block device mapping has no effect.</p> <p>Constraints: For M3 instances, you must specify instance store volumes in the block device mapping for the instance. When you launch an M3 instance, we ignore any instance store volumes specified in the block device mapping for the AMI.</p>",
  ).nullish(),
});

const BootModeValuesEnumValue = z.looseObject({
  "value": z.string().describe("Property value").nullish(),
});

const HypervisorTypeEnumValue = z.looseObject({
  "value": z.string().describe("Property value").nullish(),
});

const ImageTypeValuesEnumValue = z.looseObject({
  "value": z.string().describe("Property value").nullish(),
});

const ImdsSupportValuesEnumValue = z.looseObject({
  "value": z.string().describe("Property value").nullish(),
});

const PlatformValuesEnumValue = z.looseObject({
  "value": z.string().describe("Property value").nullish(),
});

const ProductCodeValuesEnumValue = z.looseObject({
  "value": z.string().describe("Property value").nullish(),
});

const ProductCode = z.looseObject({
  "productCodeId": z.string().describe("<p>The product code.</p>").nullish(),
  "productCodeType": ProductCodeValuesEnumValue.describe(
    "<p>The type of product code.</p>",
  ).nullish(),
});

const DeviceTypeEnumValue = z.looseObject({
  "value": z.string().describe("Property value").nullish(),
});

const ImageStateEnumValue = z.looseObject({
  "value": z.string().describe("Property value").nullish(),
});

const StateReason = z.looseObject({
  "code": z.string().describe("<p>The reason code for the state change.</p>")
    .nullish(),
  "message": z.string().describe(
    "<p>The message for the state change.</p> <ul> <li> <p> <code>Server.InsufficientInstanceCapacity</code>: There was insufficient capacity available to satisfy the launch request.</p> </li> <li> <p> <code>Server.InternalError</code>: An internal error caused the instance to terminate during launch.</p> </li> <li> <p> <code>Server.ScheduledStop</code>: The instance was stopped due to a scheduled retirement.</p> </li> <li> <p> <code>Server.SpotInstanceShutdown</code>: The instance was stopped because the number of Spot requests with a maximum price equal to or higher than the Spot price exceeded available capacity or because of an increase in the Spot price.</p> </li> <li> <p> <code>Server.SpotInstanceTermination</code>: The instance was terminated because the number of Spot requests with a maximum price equal to or higher than the Spot price exceeded available capacity or because of an increase in the Spot price.</p> </li> <li> <p> <code>Client.InstanceInitiatedShutdown</code>: The instance was shut down from the operating system of the instance.</p> </li> <li> <p> <code>Client.InstanceTerminated</code>: The instance was terminated or rebooted during AMI creation.</p> </li> <li> <p> <code>Client.InternalError</code>: A client error caused the instance to terminate during launch.</p> </li> <li> <p> <code>Client.InvalidSnapshot.NotFound</code>: The specified snapshot was not found.</p> </li> <li> <p> <code>Client.UserInitiatedHibernate</code>: Hibernation was initiated on the instance.</p> </li> <li> <p> <code>Client.UserInitiatedShutdown</code>: The instance was shut down using the Amazon EC2 API.</p> </li> <li> <p> <code>Client.VolumeLimitExceeded</code>: The limit on the number of EBS volumes or total storage was exceeded. Decrease usage or request an increase in your account limits.</p> </li> </ul>",
  ).nullish(),
});

const Tag = z.looseObject({
  "key": z.string().describe(
    "<p>The key of the tag.</p> <p>Constraints: Tag keys are case-sensitive and accept a maximum of 127 Unicode characters. May not begin with <code>aws:</code>.</p>",
  ).nullish(),
  "value": z.string().describe(
    "<p>The value of the tag.</p> <p>Constraints: Tag values are case-sensitive and accept a maximum of 256 Unicode characters.</p>",
  ).nullish(),
});

const TpmSupportValuesEnumValue = z.looseObject({
  "value": z.string().describe("Property value").nullish(),
});

const VirtualizationTypeEnumValue = z.looseObject({
  "value": z.string().describe("Property value").nullish(),
});

const AwsEc2ImageProperties = z.looseObject({
  "architecture": ArchitectureValuesEnumValue.describe(
    "<p>The architecture of the image.</p>",
  ).nullish(),
  "blockDeviceMappings": z.array(BlockDeviceMapping).describe(
    "<p>Any block device mapping entries.</p>",
  ).nullish(),
  "bootMode": BootModeValuesEnumValue.describe(
    "<p>The boot mode of the image. For more information, see <a href='https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ami-boot.html'>Boot modes</a> in the <i>Amazon EC2 User Guide</i>.</p>",
  ).nullish(),
  "creationDate": z.string().describe(
    "<p>The date and time the image was created.</p>",
  ).nullish(),
  "deprecationTime": z.string().describe(
    "<p>The date and time to deprecate the AMI, in UTC, in the following format: <i>YYYY</i>-<i>MM</i>-<i>DD</i>T<i>HH</i>:<i>MM</i>:<i>SS</i>Z. If you specified a value for seconds, Amazon EC2 rounds the seconds to the nearest minute.</p>",
  ).nullish(),
  "deregistrationProtection": z.string().describe(
    "<p>Indicates whether deregistration protection is enabled for the AMI.</p>",
  ).nullish(),
  "description": z.string().describe(
    "<p>The description of the AMI that was provided during image creation.</p>",
  ).nullish(),
  "enaSupport": z.boolean().describe(
    "<p>Specifies whether enhanced networking with ENA is enabled.</p>",
  ).nullish(),
  "hypervisor": HypervisorTypeEnumValue.describe(
    "<p>The hypervisor type of the image. Only <code>xen</code> is supported. <code>ovm</code> is not supported.</p>",
  ).nullish(),
  "imageId": z.string().describe("<p>The ID of the AMI.</p>").nullish(),
  "imageLocation": z.string().describe("<p>The location of the AMI.</p>")
    .nullish(),
  "imageOwnerAlias": z.string().describe(
    "<p>The owner alias (<code>amazon</code> | <code>aws-marketplace</code>).</p>",
  ).nullish(),
  "imageType": ImageTypeValuesEnumValue.describe("<p>The type of image.</p>")
    .nullish(),
  "imdsSupport": ImdsSupportValuesEnumValue.describe(
    "<p>If <code>v2.0</code>, it indicates that IMDSv2 is specified in the AMI. Instances launched from this AMI will have <code>HttpTokens</code> automatically set to <code>required</code> so that, by default, the instance requires that IMDSv2 is used when requesting instance metadata. In addition, <code>HttpPutResponseHopLimit</code> is set to <code>2</code>. For more information, see <a href='https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/configuring-IMDS-new-instances.html#configure-IMDS-new-instances-ami-configuration'>Configure the AMI</a> in the <i>Amazon EC2 User Guide</i>.</p>",
  ).nullish(),
  "kernelId": z.string().describe(
    "<p>The kernel associated with the image, if any. Only applicable for machine images.</p>",
  ).nullish(),
  "lastLaunchedTime": z.string().describe(
    "<p>The date and time, in <a href='http://www.iso.org/iso/iso8601'>ISO 8601 date-time format</a>, when the AMI was last used to launch an EC2 instance. When the AMI is used to launch an instance, there is a 24-hour delay before that usage is reported.</p> <note> <p> <code>lastLaunchedTime</code> data is available starting April 2017.</p> </note>",
  ).nullish(),
  "name": z.string().describe(
    "<p>The name of the AMI that was provided during image creation.</p>",
  ).nullish(),
  "ownerId": z.string().describe(
    "<p>The ID of the Amazon Web Services account that owns the image.</p>",
  ).nullish(),
  "platform": PlatformValuesEnumValue.describe(
    "<p>This value is set to <code>windows</code> for Windows AMIs; otherwise, it is blank.</p>",
  ).nullish(),
  "platformDetails": z.string().describe(
    "<p>The platform details associated with the billing code of the AMI. For more information, see <a href='https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ami-billing-info.html'>Understand AMI billing information</a> in the <i>Amazon EC2 User Guide</i>.</p>",
  ).nullish(),
  "productCodes": z.array(ProductCode).describe(
    "<p>Any product codes associated with the AMI.</p>",
  ).nullish(),
  "public": z.boolean().describe(
    "<p>Indicates whether the image has public launch permissions. The value is <code>true</code> if this image has public launch permissions or <code>false</code> if it has only implicit and explicit launch permissions.</p>",
  ).nullish(),
  "ramdiskId": z.string().describe(
    "<p>The RAM disk associated with the image, if any. Only applicable for machine images.</p>",
  ).nullish(),
  "rootDeviceName": z.string().describe(
    "<p>The device name of the root device volume (for example, <code>/dev/sda1</code>).</p>",
  ).nullish(),
  "rootDeviceType": DeviceTypeEnumValue.describe(
    "<p>The type of root device used by the AMI. The AMI can use an Amazon EBS volume or an instance store volume.</p>",
  ).nullish(),
  "sourceInstanceId": z.string().describe(
    "<p>The ID of the instance that the AMI was created from if the AMI was created using <a href='https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateImage.html'>CreateImage</a>. This field only appears if the AMI was created using CreateImage.</p>",
  ).nullish(),
  "sriovNetSupport": z.string().describe(
    "<p>Specifies whether enhanced networking with the Intel 82599 Virtual Function interface is enabled.</p>",
  ).nullish(),
  "state": ImageStateEnumValue.describe(
    "<p>The current state of the AMI. If the state is <code>available</code>, the image is successfully registered and can be used to launch an instance.</p>",
  ).nullish(),
  "stateReason": StateReason.describe("<p>The reason for the state change.</p>")
    .nullish(),
  "tags": z.array(Tag).describe("<p>Any tags assigned to the image.</p>")
    .nullish(),
  "tpmSupport": TpmSupportValuesEnumValue.describe(
    "<p>If the image is configured for NitroTPM support, the value is <code>v2.0</code>. For more information, see <a href='https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/nitrotpm.html'>NitroTPM</a> in the <i>Amazon EC2 User Guide</i>.</p>",
  ).nullish(),
  "usageOperation": z.string().describe(
    "<p>The operation of the Amazon EC2 instance and the billing code that is associated with the AMI. <code>usageOperation</code> corresponds to the <a href='https://docs.aws.amazon.com/cur/latest/userguide/Lineitem-columns.html#Lineitem-details-O-Operation'>lineitem/Operation</a> column on your Amazon Web Services Cost and Usage Report and in the <a href='https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/price-changes.html'>Amazon Web Services Price List API</a>. You can view these fields on the <b>Instances</b> or <b>AMIs</b> pages in the Amazon EC2 console, or in the responses that are returned by the <a href='https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_DescribeImages.html'>DescribeImages</a> command in the Amazon EC2 API, or the <a href='https://docs.aws.amazon.com/cli/latest/reference/ec2/describe-images.html'>describe-images</a> command in the CLI.</p>",
  ).nullish(),
  "virtualizationType": VirtualizationTypeEnumValue.describe(
    "<p>The type of virtualization of the AMI.</p>",
  ).nullish(),
});

const Ec2ImageProperties = z.looseObject({
  "awsProperties": AwsEc2ImageProperties.describe("AWS Properties").nullish(),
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

const Ec2Image = z.looseObject({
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
  "properties": Ec2ImageProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": Ec2ImagePropertiesCreate.nullish(),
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
  "name": z.string().describe("Name of the ec2-image (path parameter name).")
    .optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": Ec2ImagePropertiesInput.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.AwsConnector/ec2Images. Registered at `@swamp/azure/awsconnector/ec2-image`. */
export const model = {
  type: "@swamp/azure/awsconnector/ec2-image",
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
      description: "Microsoft.AwsConnector/ec2Images as last read from Azure",
      schema: Ec2Image,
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
      description: "A ec2-image found by list, named from its ARM ID",
      schema: Ec2Image,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the ec2-image, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a Ec2Image",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the ec2-image is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update a Ec2Image",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete a Ec2Image",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List ec2-image resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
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
