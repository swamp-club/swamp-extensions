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

// Auto-generated extension model for @swamp/azure/awsconnector/ec2-instance
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.AwsConnector/ec2Instances.
 *
 * Get a Ec2Instance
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
  readState,
  type ResourceDescriptor,
  runAction,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/{resourceUri}/providers/Microsoft.AwsConnector/ec2Instances/default",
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
      "/{resourceUri}/providers/Microsoft.AwsConnector/ec2Instances/default",
    "lro": false,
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
      "/{resourceUri}/providers/Microsoft.AwsConnector/ec2Instances/default",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2024-12-01",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path": "/{resourceUri}/providers/Microsoft.AwsConnector/ec2Instances",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-12-01",
    ],
  },
  "start": {
    "verb": "POST",
    "path":
      "/{resourceUri}/providers/Microsoft.AwsConnector/ec2Instances/default/start",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-12-01",
    ],
  },
  "stop": {
    "verb": "POST",
    "path":
      "/{resourceUri}/providers/Microsoft.AwsConnector/ec2Instances/default/stop",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "force",
        "wire": "force",
      },
      {
        "arg": "hibernate",
        "wire": "hibernate",
      },
    ],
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
    "resourceType": "ec2Instances",
    "instancePath":
      "/{resourceUri}/providers/Microsoft.AwsConnector/ec2Instances/default",
    "pathParams": {
      "resourceUri": "resourceUri",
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

const AttachmentStatusEnumValueInput = z.object({
  "value": z.string().describe(
    "Property value Known values: attached, attaching, detached, detaching.",
  ).nullish(),
});

const EbsInstanceBlockDeviceInput = z.object({
  "associatedResource": z.string().describe(
    "<p>The ARN of the Amazon ECS or Fargate task to which the volume is attached.</p>",
  ).nullish(),
  "attachTime": z.string().describe(
    "<p>The time stamp when the attachment initiated.</p>",
  ).nullish(),
  "deleteOnTermination": z.boolean().describe(
    "<p>Indicates whether the volume is deleted on instance termination.</p>",
  ).nullish(),
  "status": AttachmentStatusEnumValueInput.describe(
    "<p>The attachment state.</p>",
  ).nullish(),
  "volumeId": z.string().describe("<p>The ID of the EBS volume.</p>").nullish(),
  "volumeOwnerId": z.string().describe(
    "<p>The ID of the Amazon Web Services account that owns the volume.</p> <p>This parameter is returned only for volumes that are attached to Fargate tasks.</p>",
  ).nullish(),
});

const InstanceBlockDeviceMappingInput = z.object({
  "deviceName": z.string().describe(
    "<p>The device name (for example, <code>/dev/sdh</code> or <code>xvdh</code>).</p>",
  ).nullish(),
  "ebs": EbsInstanceBlockDeviceInput.describe(
    "<p>Parameters used to automatically set up EBS volumes when the instance is launched.</p>",
  ).nullish(),
});

const BootModeValuesEnumValueInput = z.object({
  "value": z.string().describe(
    "Property value Known values: legacy-bios, uefi, uefi-preferred.",
  ).nullish(),
});

const CapacityReservationPreferenceEnumValueInput = z.object({
  "value": z.string().describe("Property value Known values: none, open.")
    .nullish(),
});

const CapacityReservationTargetResponseInput = z.object({
  "capacityReservationId": z.string().describe(
    "<p>The ID of the targeted Capacity Reservation.</p>",
  ).nullish(),
  "capacityReservationResourceGroupArn": z.string().describe(
    "<p>The ARN of the targeted Capacity Reservation group.</p>",
  ).nullish(),
});

const CapacityReservationSpecificationResponseInput = z.object({
  "capacityReservationPreference": CapacityReservationPreferenceEnumValueInput
    .describe(
      "<p>Describes the instance's Capacity Reservation preferences. Possible preferences include:</p> <ul> <li> <p> <code>open</code> - The instance can run in any <code>open</code> Capacity Reservation that has matching attributes (instance type, platform, Availability Zone).</p> </li> <li> <p> <code>none</code> - The instance avoids running in a Capacity Reservation even if one is available. The instance runs in On-Demand capacity.</p> </li> </ul>",
    ).nullish(),
  "capacityReservationTarget": CapacityReservationTargetResponseInput.describe(
    "<p>Information about the targeted Capacity Reservation or Capacity Reservation group.</p>",
  ).nullish(),
});

const AmdSevSnpSpecificationEnumValueInput = z.object({
  "value": z.string().describe(
    "Property value Known values: disabled, enabled.",
  ).nullish(),
});

const CpuOptionsInput = z.object({
  "amdSevSnp": AmdSevSnpSpecificationEnumValueInput.describe(
    "<p>Indicates whether the instance is enabled for AMD SEV-SNP. For more information, see <a href='https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/sev-snp.html'>AMD SEV-SNP</a>.</p>",
  ).nullish(),
  "coreCount": z.number().int().describe(
    "<p>The number of CPU cores for the instance.</p>",
  ).nullish(),
  "threadsPerCore": z.number().int().describe(
    "<p>The number of threads per CPU core.</p>",
  ).nullish(),
});

const InstanceBootModeValuesEnumValueInput = z.object({
  "value": z.string().describe(
    "Property value Known values: legacy-bios, uefi.",
  ).nullish(),
});

const ElasticGpuAssociationInput = z.object({
  "elasticGpuAssociationId": z.string().describe(
    "<p>The ID of the association.</p>",
  ).nullish(),
  "elasticGpuAssociationState": z.string().describe(
    "<p>The state of the association between the instance and the Elastic Graphics accelerator.</p>",
  ).nullish(),
  "elasticGpuAssociationTime": z.string().describe(
    "<p>The time the Elastic Graphics accelerator was associated with the instance.</p>",
  ).nullish(),
  "elasticGpuId": z.string().describe(
    "<p>The ID of the Elastic Graphics accelerator.</p>",
  ).nullish(),
});

const ElasticInferenceAcceleratorAssociationInput = z.object({
  "elasticInferenceAcceleratorArn": z.string().describe(
    "<p> The Amazon Resource Name (ARN) of the elastic inference accelerator. </p>",
  ).nullish(),
  "elasticInferenceAcceleratorAssociationId": z.string().describe(
    "<p> The ID of the association. </p>",
  ).nullish(),
  "elasticInferenceAcceleratorAssociationState": z.string().describe(
    "<p> The state of the elastic inference accelerator. </p>",
  ).nullish(),
  "elasticInferenceAcceleratorAssociationTime": z.string().describe(
    "<p> The time at which the elastic inference accelerator is associated with an instance. </p>",
  ).nullish(),
});

const EnclaveOptionsInput = z.object({
  "enabled": z.boolean().describe(
    "<p>If this parameter is set to <code>true</code>, the instance is enabled for Amazon Web Services Nitro Enclaves; otherwise, it is not enabled for Amazon Web Services Nitro Enclaves.</p>",
  ).nullish(),
});

const HibernationOptionsInput = z.object({
  "configured": z.boolean().describe(
    "<p>If <code>true</code>, your instance is enabled for hibernation; otherwise, it is not enabled for hibernation.</p>",
  ).nullish(),
});

const HypervisorTypeEnumValueInput = z.object({
  "value": z.string().describe("Property value Known values: ovm, xen.")
    .nullish(),
});

const IamInstanceProfileInput = z.object({
  "arn": z.string().describe(
    "<p>The Amazon Resource Name (ARN) of the instance profile.</p>",
  ).nullish(),
  "id": z.string().describe("<p>The ID of the instance profile.</p>").nullish(),
});

const InstanceLifecycleTypeEnumValueInput = z.object({
  "value": z.string().describe(
    "Property value Known values: capacity-block, scheduled, spot.",
  ).nullish(),
});

const InstanceTypeEnumValueInput = z.object({
  "value": z.string().describe(
    "Property value Known values: a1.2xlarge, a1.4xlarge, a1.large, a1.medium, a1.metal, a1.xlarge, c1.medium, c1.xlarge, c3.2xlarge, c3.4xlarge, c3.8xlarge, c3.large, c3.xlarge, c4.2xlarge, c4.4xlarge, c4.8xlarge, c4.large, c4.xlarge, c5.12xlarge, c5.18xlarge, c5.24xlarge, c5.2xlarge, c5.4xlarge, c5.9xlarge, c5.large, c5.metal, c5.xlarge, c5a.12xlarge, c5a.16xlarge, c5a.24xlarge, c5a.2xlarge, c5a.4xlarge, c5a.8xlarge, c5a.large, c5a.xlarge, c5ad.12xlarge, c5ad.16xlarge, c5ad.24xlarge, c5ad.2xlarge, c5ad.4xlarge, c5ad.8xlarge, c5ad.large, c5ad.xlarge, c5d.12xlarge, c5d.18xlarge, c5d.24xlarge, c5d.2xlarge, c5d.4xlarge, c5d.9xlarge, c5d.large, c5d.metal, c5d.xlarge, c5n.18xlarge, c5n.2xlarge, c5n.4xlarge, c5n.9xlarge, c5n.large, c5n.metal, c5n.xlarge, c6a.12xlarge, c6a.16xlarge, c6a.24xlarge, c6a.2xlarge, c6a.32xlarge, c6a.48xlarge, c6a.4xlarge, c6a.8xlarge, c6a.large, c6a.metal, c6a.xlarge, c6g.12xlarge, c6g.16xlarge, c6g.2xlarge, c6g.4xlarge, c6g.8xlarge, c6g.large, c6g.medium, c6g.metal, c6g.xlarge, c6gd.12xlarge, c6gd.16xlarge, c6gd.2xlarge, c6gd.4xlarge, c6gd.8xlarge, c6gd.large, c6gd.medium, c6gd.metal, c6gd.xlarge, c6gn.12xlarge, c6gn.16xlarge, c6gn.2xlarge, c6gn.4xlarge, c6gn.8xlarge, c6gn.large, c6gn.medium, c6gn.xlarge, c6i.12xlarge, c6i.16xlarge, c6i.24xlarge, c6i.2xlarge, c6i.32xlarge, c6i.4xlarge, c6i.8xlarge, c6i.large, c6i.metal, c6i.xlarge, c6id.12xlarge, c6id.16xlarge, c6id.24xlarge, c6id.2xlarge, c6id.32xlarge, c6id.4xlarge, c6id.8xlarge, c6id.large, c6id.metal, c6id.xlarge, c6in.12xlarge, c6in.16xlarge, c6in.24xlarge, c6in.2xlarge, c6in.32xlarge, c6in.4xlarge, c6in.8xlarge, c6in.large, c6in.metal, c6in.xlarge, c7a.12xlarge, c7a.16xlarge, c7a.24xlarge, c7a.2xlarge, c7a.32xlarge, c7a.48xlarge, c7a.4xlarge, c7a.8xlarge, c7a.large, c7a.medium, c7a.metal-48xl, c7a.xlarge, c7g.12xlarge, c7g.16xlarge, c7g.2xlarge, c7g.4xlarge, c7g.8xlarge, c7g.large, c7g.medium, c7g.metal, c7g.xlarge, c7gd.12xlarge, c7gd.16xlarge, c7gd.2xlarge, c7gd.4xlarge, c7gd.8xlarge, c7gd.large, c7gd.medium, c7gd.metal, c7gd.xlarge, c7gn.12xlarge, c7gn.16xlarge, c7gn.2xlarge, c7gn.4xlarge, c7gn.8xlarge, c7gn.large, c7gn.medium, c7gn.xlarge, c7i.12xlarge, c7i.16xlarge, c7i.24xlarge, c7i.2xlarge, c7i.48xlarge, c7i.4xlarge, c7i.8xlarge, c7i.large, c7i.metal-24xl, c7i.metal-48xl, c7i.xlarge, cc1.4xlarge, cc2.8xlarge, cg1.4xlarge, cr1.8xlarge, d2.2xlarge, d2.4xlarge, d2.8xlarge, d2.xlarge, d3.2xlarge, d3.4xlarge, d3.8xlarge, d3.xlarge, d3en.12xlarge, d3en.2xlarge, d3en.4xlarge, d3en.6xlarge, d3en.8xlarge, d3en.xlarge, dl1.24xlarge, dl2q.24xlarge, f1.16xlarge, f1.2xlarge, f1.4xlarge, g2.2xlarge, g2.8xlarge, g3.16xlarge, g3.4xlarge, g3.8xlarge, g3s.xlarge, g4ad.16xlarge, g4ad.2xlarge, g4ad.4xlarge, g4ad.8xlarge, g4ad.xlarge, g4dn.12xlarge, g4dn.16xlarge, g4dn.2xlarge, g4dn.4xlarge, g4dn.8xlarge, g4dn.metal, g4dn.xlarge, g5.12xlarge, g5.16xlarge, g5.24xlarge, g5.2xlarge, g5.48xlarge, g5.4xlarge, g5.8xlarge, g5.xlarge, g5g.16xlarge, g5g.2xlarge, g5g.4xlarge, g5g.8xlarge, g5g.metal, g5g.xlarge, g6.12xlarge, g6.16xlarge, g6.24xlarge, g6.2xlarge, g6.48xlarge, g6.4xlarge, g6.8xlarge, g6.xlarge, gr6.4xlarge, gr6.8xlarge, h1.16xlarge, h1.2xlarge, h1.4xlarge, h1.8xlarge, hi1.4xlarge, hpc6a.48xlarge, hpc6id.32xlarge, hpc7a.12xlarge, hpc7a.24xlarge, hpc7a.48xlarge, hpc7a.96xlarge, hpc7g.16xlarge, hpc7g.4xlarge, hpc7g.8xlarge, hs1.8xlarge, i2.2xlarge, i2.4xlarge, i2.8xlarge, i2.xlarge, i3.16xlarge, i3.2xlarge, i3.4xlarge, i3.8xlarge, i3.large, i3.metal, i3.xlarge, i3en.12xlarge, i3en.24xlarge, i3en.2xlarge, i3en.3xlarge, i3en.6xlarge, i3en.large, i3en.metal, i3en.xlarge, i4g.16xlarge, i4g.2xlarge, i4g.4xlarge, i4g.8xlarge, i4g.large, i4g.xlarge, i4i.12xlarge, i4i.16xlarge, i4i.24xlarge, i4i.2xlarge, i4i.32xlarge, i4i.4xlarge, i4i.8xlarge, i4i.large, i4i.metal, i4i.xlarge, im4gn.16xlarge, im4gn.2xlarge, im4gn.4xlarge, im4gn.8xlarge, im4gn.large, im4gn.xlarge, inf1.24xlarge, inf1.2xlarge, inf1.6xlarge, inf1.xlarge, inf2.24xlarge, inf2.48xlarge, inf2.8xlarge, inf2.xlarge, is4gen.2xlarge, is4gen.4xlarge, is4gen.8xlarge, is4gen.large, is4gen.medium, is4gen.xlarge, m1.large, m1.medium, m1.small, m1.xlarge, m2.2xlarge, m2.4xlarge, m2.xlarge, m3.2xlarge, m3.large, m3.medium, m3.xlarge, m4.10xlarge, m4.16xlarge, m4.2xlarge, m4.4xlarge, m4.large, m4.xlarge, m5.12xlarge, m5.16xlarge, m5.24xlarge, m5.2xlarge, m5.4xlarge, m5.8xlarge, m5.large, m5.metal, m5.xlarge, m5a.12xlarge, m5a.16xlarge, m5a.24xlarge, m5a.2xlarge, m5a.4xlarge, m5a.8xlarge, m5a.large, m5a.xlarge, m5ad.12xlarge, m5ad.16xlarge, m5ad.24xlarge, m5ad.2xlarge, m5ad.4xlarge, m5ad.8xlarge, m5ad.large, m5ad.xlarge, m5d.12xlarge, m5d.16xlarge, m5d.24xlarge, m5d.2xlarge, m5d.4xlarge, m5d.8xlarge, m5d.large, m5d.metal, m5d.xlarge, m5dn.12xlarge, m5dn.16xlarge, m5dn.24xlarge, m5dn.2xlarge, m5dn.4xlarge, m5dn.8xlarge, m5dn.large, m5dn.metal, m5dn.xlarge, m5n.12xlarge, m5n.16xlarge, m5n.24xlarge, m5n.2xlarge, m5n.4xlarge, m5n.8xlarge, m5n.large, m5n.metal, m5n.xlarge, m5zn.12xlarge, m5zn.2xlarge, m5zn.3xlarge, m5zn.6xlarge, m5zn.large, m5zn.metal, m5zn.xlarge, m6a.12xlarge, m6a.16xlarge, m6a.24xlarge, m6a.2xlarge, m6a.32xlarge, m6a.48xlarge, m6a.4xlarge, m6a.8xlarge, m6a.large, m6a.metal, m6a.xlarge, m6g.12xlarge, m6g.16xlarge, m6g.2xlarge, m6g.4xlarge, m6g.8xlarge, m6g.large, m6g.medium, m6g.metal, m6g.xlarge, m6gd.12xlarge, m6gd.16xlarge, m6gd.2xlarge, m6gd.4xlarge, m6gd.8xlarge, m6gd.large, m6gd.medium, m6gd.metal, m6gd.xlarge, m6i.12xlarge, m6i.16xlarge, m6i.24xlarge, m6i.2xlarge, m6i.32xlarge, m6i.4xlarge, m6i.8xlarge, m6i.large, m6i.metal, m6i.xlarge, m6id.12xlarge, m6id.16xlarge, m6id.24xlarge, m6id.2xlarge, m6id.32xlarge, m6id.4xlarge, m6id.8xlarge, m6id.large, m6id.metal, m6id.xlarge, m6idn.12xlarge, m6idn.16xlarge, m6idn.24xlarge, m6idn.2xlarge, m6idn.32xlarge, m6idn.4xlarge, m6idn.8xlarge, m6idn.large, m6idn.metal, m6idn.xlarge, m6in.12xlarge, m6in.16xlarge, m6in.24xlarge, m6in.2xlarge, m6in.32xlarge, m6in.4xlarge, m6in.8xlarge, m6in.large, m6in.metal, m6in.xlarge, m7a.12xlarge, m7a.16xlarge, m7a.24xlarge, m7a.2xlarge, m7a.32xlarge, m7a.48xlarge, m7a.4xlarge, m7a.8xlarge, m7a.large, m7a.medium, m7a.metal-48xl, m7a.xlarge, m7g.12xlarge, m7g.16xlarge, m7g.2xlarge, m7g.4xlarge, m7g.8xlarge, m7g.large, m7g.medium, m7g.metal, m7g.xlarge, m7gd.12xlarge, m7gd.16xlarge, m7gd.2xlarge, m7gd.4xlarge, m7gd.8xlarge, m7gd.large, m7gd.medium, m7gd.metal, m7gd.xlarge, m7i-flex.2xlarge, m7i-flex.4xlarge, m7i-flex.8xlarge, m7i-flex.large, m7i-flex.xlarge, m7i.12xlarge, m7i.16xlarge, m7i.24xlarge, m7i.2xlarge, m7i.48xlarge, m7i.4xlarge, m7i.8xlarge, m7i.large, m7i.metal-24xl, m7i.metal-48xl, m7i.xlarge, mac1.metal, mac2-m2.metal, mac2-m2pro.metal, mac2.metal, p2.16xlarge, p2.8xlarge, p2.xlarge, p3.16xlarge, p3.2xlarge, p3.8xlarge, p3dn.24xlarge, p4d.24xlarge, p4de.24xlarge, p5.48xlarge, r3.2xlarge, r3.4xlarge, r3.8xlarge, r3.large, r3.xlarge, r4.16xlarge, r4.2xlarge, r4.4xlarge, r4.8xlarge, r4.large, r4.xlarge, r5.12xlarge, r5.16xlarge, r5.24xlarge, r5.2xlarge, r5.4xlarge, r5.8xlarge, r5.large, r5.metal, r5.xlarge, r5a.12xlarge, r5a.16xlarge, r5a.24xlarge, r5a.2xlarge, r5a.4xlarge, r5a.8xlarge, r5a.large, r5a.xlarge, r5ad.12xlarge, r5ad.16xlarge, r5ad.24xlarge, r5ad.2xlarge, r5ad.4xlarge, r5ad.8xlarge, r5ad.large, r5ad.xlarge, r5b.12xlarge, r5b.16xlarge, r5b.24xlarge, r5b.2xlarge, r5b.4xlarge, r5b.8xlarge, r5b.large, r5b.metal, r5b.xlarge, r5d.12xlarge, r5d.16xlarge, r5d.24xlarge, r5d.2xlarge, r5d.4xlarge, r5d.8xlarge, r5d.large, r5d.metal, r5d.xlarge, r5dn.12xlarge, r5dn.16xlarge, r5dn.24xlarge, r5dn.2xlarge, r5dn.4xlarge, r5dn.8xlarge, r5dn.large, r5dn.metal, r5dn.xlarge, r5n.12xlarge, r5n.16xlarge, r5n.24xlarge, r5n.2xlarge, r5n.4xlarge, r5n.8xlarge, r5n.large, r5n.metal, r5n.xlarge, r6a.12xlarge, r6a.16xlarge, r6a.24xlarge, r6a.2xlarge, r6a.32xlarge, r6a.48xlarge, r6a.4xlarge, r6a.8xlarge, r6a.large, r6a.metal, r6a.xlarge, r6g.12xlarge, r6g.16xlarge, r6g.2xlarge, r6g.4xlarge, r6g.8xlarge, r6g.large, r6g.medium, r6g.metal, r6g.xlarge, r6gd.12xlarge, r6gd.16xlarge, r6gd.2xlarge, r6gd.4xlarge, r6gd.8xlarge, r6gd.large, r6gd.medium, r6gd.metal, r6gd.xlarge, r6i.12xlarge, r6i.16xlarge, r6i.24xlarge, r6i.2xlarge, r6i.32xlarge, r6i.4xlarge, r6i.8xlarge, r6i.large, r6i.metal, r6i.xlarge, r6id.12xlarge, r6id.16xlarge, r6id.24xlarge, r6id.2xlarge, r6id.32xlarge, r6id.4xlarge, r6id.8xlarge, r6id.large, r6id.metal, r6id.xlarge, r6idn.12xlarge, r6idn.16xlarge, r6idn.24xlarge, r6idn.2xlarge, r6idn.32xlarge, r6idn.4xlarge, r6idn.8xlarge, r6idn.large, r6idn.metal, r6idn.xlarge, r6in.12xlarge, r6in.16xlarge, r6in.24xlarge, r6in.2xlarge, r6in.32xlarge, r6in.4xlarge, r6in.8xlarge, r6in.large, r6in.metal, r6in.xlarge, r7a.12xlarge, r7a.16xlarge, r7a.24xlarge, r7a.2xlarge, r7a.32xlarge, r7a.48xlarge, r7a.4xlarge, r7a.8xlarge, r7a.large, r7a.medium, r7a.metal-48xl, r7a.xlarge, r7g.12xlarge, r7g.16xlarge, r7g.2xlarge, r7g.4xlarge, r7g.8xlarge, r7g.large, r7g.medium, r7g.metal, r7g.xlarge, r7gd.12xlarge, r7gd.16xlarge, r7gd.2xlarge, r7gd.4xlarge, r7gd.8xlarge, r7gd.large, r7gd.medium, r7gd.metal, r7gd.xlarge, r7i.12xlarge, r7i.16xlarge, r7i.24xlarge, r7i.2xlarge, r7i.48xlarge, r7i.4xlarge, r7i.8xlarge, r7i.large, r7i.metal-24xl, r7i.metal-48xl, r7i.xlarge, r7iz.12xlarge, r7iz.16xlarge, r7iz.2xlarge, r7iz.32xlarge, r7iz.4xlarge, r7iz.8xlarge, r7iz.large, r7iz.metal-16xl, r7iz.metal-32xl, r7iz.xlarge, t1.micro, t2.2xlarge, t2.large, t2.medium, t2.micro, t2.nano, t2.small, t2.xlarge, t3.2xlarge, t3.large, t3.medium, t3.micro, t3.nano, t3.small, t3.xlarge, t3a.2xlarge, t3a.large, t3a.medium, t3a.micro, t3a.nano, t3a.small, t3a.xlarge, t4g.2xlarge, t4g.large, t4g.medium, t4g.micro, t4g.nano, t4g.small, t4g.xlarge, trn1.2xlarge, trn1.32xlarge, trn1n.32xlarge, u-12tb1.112xlarge, u-12tb1.metal, u-18tb1.112xlarge, u-18tb1.metal, u-24tb1.112xlarge, u-24tb1.metal, u-3tb1.56xlarge, u-6tb1.112xlarge, u-6tb1.56xlarge, u-6tb1.metal, u-9tb1.112xlarge, u-9tb1.metal, vt1.24xlarge, vt1.3xlarge, vt1.6xlarge, x1.16xlarge, x1.32xlarge, x1e.16xlarge, x1e.2xlarge, x1e.32xlarge, x1e.4xlarge, x1e.8xlarge, x1e.xlarge, x2gd.12xlarge, x2gd.16xlarge, x2gd.2xlarge, x2gd.4xlarge, x2gd.8xlarge, x2gd.large, x2gd.medium, x2gd.metal, x2gd.xlarge, x2idn.16xlarge, x2idn.24xlarge, x2idn.32xlarge, x2idn.metal, x2iedn.16xlarge, x2iedn.24xlarge, x2iedn.2xlarge, x2iedn.32xlarge, x2iedn.4xlarge, x2iedn.8xlarge, x2iedn.metal, x2iedn.xlarge, x2iezn.12xlarge, x2iezn.2xlarge, x2iezn.4xlarge, x2iezn.6xlarge, x2iezn.8xlarge, x2iezn.metal, z1d.12xlarge, z1d.2xlarge, z1d.3xlarge, z1d.6xlarge, z1d.large, z1d.metal, z1d.xlarge.",
  ).nullish(),
});

const LicenseConfigurationInput = z.object({
  "licenseConfigurationArn": z.string().describe(
    "<p>The Amazon Resource Name (ARN) of the license configuration.</p>",
  ).nullish(),
});

const InstanceAutoRecoveryStateEnumValueInput = z.object({
  "value": z.string().describe(
    "Property value Known values: default, disabled.",
  ).nullish(),
});

const InstanceMaintenanceOptionsInput = z.object({
  "autoRecovery": InstanceAutoRecoveryStateEnumValueInput.describe(
    "<p>Provides information on the current automatic recovery behavior of your instance.</p>",
  ).nullish(),
});

const InstanceMetadataEndpointStateEnumValueInput = z.object({
  "value": z.string().describe(
    "Property value Known values: disabled, enabled.",
  ).nullish(),
});

const InstanceMetadataProtocolStateEnumValueInput = z.object({
  "value": z.string().describe(
    "Property value Known values: disabled, enabled.",
  ).nullish(),
});

const HttpTokensStateEnumValueInput = z.object({
  "value": z.string().describe(
    "Property value Known values: optional, required.",
  ).nullish(),
});

const InstanceMetadataTagsStateEnumValueInput = z.object({
  "value": z.string().describe(
    "Property value Known values: disabled, enabled.",
  ).nullish(),
});

const InstanceMetadataOptionsStateEnumValueInput = z.object({
  "value": z.string().describe("Property value Known values: applied, pending.")
    .nullish(),
});

const InstanceMetadataOptionsResponseInput = z.object({
  "httpEndpoint": InstanceMetadataEndpointStateEnumValueInput.describe(
    "<p>Indicates whether the HTTP metadata endpoint on your instances is enabled or disabled.</p> <p>If the value is <code>disabled</code>, you cannot access your instance metadata.</p>",
  ).nullish(),
  "httpProtocolIpv6": InstanceMetadataProtocolStateEnumValueInput.describe(
    "<p>Indicates whether the IPv6 endpoint for the instance metadata service is enabled or disabled.</p> <p>Default: <code>disabled</code> </p>",
  ).nullish(),
  "httpPutResponseHopLimit": z.number().int().describe(
    "<p>The maximum number of hops that the metadata token can travel.</p> <p>Possible values: Integers from <code>1</code> to <code>64</code> </p>",
  ).nullish(),
  "httpTokens": HttpTokensStateEnumValueInput.describe(
    "<p>Indicates whether IMDSv2 is required.</p> <ul> <li> <p> <code>optional</code> - IMDSv2 is optional, which means that you can use either IMDSv2 or IMDSv1.</p> </li> <li> <p> <code>required</code> - IMDSv2 is required, which means that IMDSv1 is disabled, and you must use IMDSv2.</p> </li> </ul>",
  ).nullish(),
  "instanceMetadataTags": InstanceMetadataTagsStateEnumValueInput.describe(
    "<p>Indicates whether access to instance tags from the instance metadata is enabled or disabled. For more information, see <a href='https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/Using_Tags.html#work-with-tags-in-IMDS'>Work with instance tags using the instance metadata</a>.</p>",
  ).nullish(),
  "state": InstanceMetadataOptionsStateEnumValueInput.describe(
    "<p>The state of the metadata option changes.</p> <p> <code>pending</code> - The metadata options are being updated and the instance is not ready to process metadata traffic with the new selection.</p> <p> <code>applied</code> - The metadata options have been successfully applied on the instance.</p>",
  ).nullish(),
});

const MonitoringStateEnumValueInput = z.object({
  "value": z.string().describe(
    "Property value Known values: disabled, disabling, enabled, pending.",
  ).nullish(),
});

const MonitoringInput = z.object({
  "state": MonitoringStateEnumValueInput.describe(
    "<p>Indicates whether detailed monitoring is enabled. Otherwise, basic monitoring is enabled.</p>",
  ).nullish(),
});

const InstanceNetworkInterfaceAssociationInput = z.object({
  "carrierIp": z.string().describe(
    "<p>The carrier IP address associated with the network interface.</p>",
  ).nullish(),
  "customerOwnedIp": z.string().describe(
    "<p>The customer-owned IP address associated with the network interface.</p>",
  ).nullish(),
  "ipOwnerId": z.string().describe(
    "<p>The ID of the owner of the Elastic IP address.</p>",
  ).nullish(),
  "publicDnsName": z.string().describe("<p>The public DNS name.</p>").nullish(),
  "publicIp": z.string().describe(
    "<p>The public IP address or Elastic IP address bound to the network interface.</p>",
  ).nullish(),
});

const InstanceAttachmentEnaSrdUdpSpecificationInput = z.object({
  "enaSrdUdpEnabled": z.boolean().describe(
    "<p>Indicates whether UDP traffic to and from the instance uses ENA Express. To specify this setting, you must first enable ENA Express.</p>",
  ).nullish(),
});

const InstanceAttachmentEnaSrdSpecificationInput = z.object({
  "enaSrdEnabled": z.boolean().describe(
    "<p>Indicates whether ENA Express is enabled for the network interface.</p>",
  ).nullish(),
  "enaSrdUdpSpecification": InstanceAttachmentEnaSrdUdpSpecificationInput
    .describe("<p>Configures ENA Express for UDP network traffic.</p>")
    .nullish(),
});

const InstanceNetworkInterfaceAttachmentInput = z.object({
  "attachTime": z.string().describe(
    "<p>The time stamp when the attachment initiated.</p>",
  ).nullish(),
  "attachmentId": z.string().describe(
    "<p>The ID of the network interface attachment.</p>",
  ).nullish(),
  "deleteOnTermination": z.boolean().describe(
    "<p>Indicates whether the network interface is deleted when the instance is terminated.</p>",
  ).nullish(),
  "deviceIndex": z.number().int().describe(
    "<p>The index of the device on the instance for the network interface attachment.</p>",
  ).nullish(),
  "enaSrdSpecification": InstanceAttachmentEnaSrdSpecificationInput.describe(
    "<p>Contains the ENA Express settings for the network interface that's attached to the instance.</p>",
  ).nullish(),
  "networkCardIndex": z.number().int().describe(
    "<p>The index of the network card.</p>",
  ).nullish(),
  "status": AttachmentStatusEnumValueInput.describe(
    "<p>The attachment state.</p>",
  ).nullish(),
});

const ConnectionTrackingSpecificationResponseInput = z.object({
  "tcpEstablishedTimeout": z.number().int().describe(
    "<p>Timeout (in seconds) for idle TCP connections in an established state. Min: 60 seconds. Max: 432000 seconds (5 days). Default: 432000 seconds. Recommended: Less than 432000 seconds.</p>",
  ).nullish(),
  "udpStreamTimeout": z.number().int().describe(
    "<p>Timeout (in seconds) for idle UDP flows classified as streams which have seen more than one request-response transaction. Min: 60 seconds. Max: 180 seconds (3 minutes). Default: 180 seconds.</p>",
  ).nullish(),
  "udpTimeout": z.number().int().describe(
    "<p>Timeout (in seconds) for idle UDP flows that have seen traffic only in a single direction or a single request-response transaction. Min: 30 seconds. Max: 60 seconds. Default: 30 seconds.</p>",
  ).nullish(),
});

const GroupIdentifierInput = z.object({
  "groupId": z.string().describe("<p>The ID of the security group.</p>")
    .nullish(),
  "groupName": z.string().describe("<p>The name of the security group.</p>")
    .nullish(),
});

const InstanceIpv4PrefixInput = z.object({
  "ipv4Prefix": z.string().describe(
    "<p>One or more IPv4 prefixes assigned to the network interface.</p>",
  ).nullish(),
});

const InstanceIpv6AddressInput = z.object({
  "ipv6Address": z.string().describe("<p>The IPv6 address.</p>").nullish(),
  "isPrimaryIpv6": z.boolean().describe(
    "<p>Determines if an IPv6 address associated with a network interface is the primary IPv6 address. When you enable an IPv6 GUA address to be a primary IPv6, the first IPv6 GUA will be made the primary IPv6 address until the instance is terminated or the network interface is detached. For more information, see <a href='https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_RunInstances.html'>RunInstances</a>.</p>",
  ).nullish(),
});

const InstanceIpv6PrefixInput = z.object({
  "ipv6Prefix": z.string().describe(
    "<p>One or more IPv6 prefixes assigned to the network interface.</p>",
  ).nullish(),
});

const InstancePrivateIpAddressInput = z.object({
  "association": InstanceNetworkInterfaceAssociationInput.describe(
    "<p>The association information for an Elastic IP address for the network interface.</p>",
  ).nullish(),
  "primary": z.boolean().describe(
    "<p>Indicates whether this IPv4 address is the primary private IP address of the network interface.</p>",
  ).nullish(),
  "privateDnsName": z.string().describe("<p>The private IPv4 DNS name.</p>")
    .nullish(),
  "privateIpAddress": z.string().describe(
    "<p>The private IPv4 address of the network interface.</p>",
  ).nullish(),
});

const NetworkInterfaceStatusEnumValueInput = z.object({
  "value": z.string().describe(
    "Property value Known values: associated, attaching, available, detaching, in-use.",
  ).nullish(),
});

const InstanceNetworkInterfaceInput = z.object({
  "association": InstanceNetworkInterfaceAssociationInput.describe(
    "<p>The association information for an Elastic IPv4 associated with the network interface.</p>",
  ).nullish(),
  "attachment": InstanceNetworkInterfaceAttachmentInput.describe(
    "<p>The network interface attachment.</p>",
  ).nullish(),
  "connectionTrackingConfiguration":
    ConnectionTrackingSpecificationResponseInput.describe(
      "<p>A security group connection tracking configuration that enables you to set the timeout for connection tracking on an Elastic network interface. For more information, see <a href='https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/security-group-connection-tracking.html#connection-tracking-timeouts'>Connection tracking timeouts</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p>",
    ).nullish(),
  "description": z.string().describe("<p>The description.</p>").nullish(),
  "groups": z.array(GroupIdentifierInput).describe(
    "<p>The security groups.</p>",
  ).nullish(),
  "interfaceType": z.string().describe(
    "<p>The type of network interface.</p> <p>Valid values: <code>interface</code> | <code>efa</code> | <code>trunk</code> </p>",
  ).nullish(),
  "ipv4Prefixes": z.array(InstanceIpv4PrefixInput).describe(
    "<p>The IPv4 delegated prefixes that are assigned to the network interface.</p>",
  ).nullish(),
  "ipv6Addresses": z.array(InstanceIpv6AddressInput).describe(
    "<p>The IPv6 addresses associated with the network interface.</p>",
  ).nullish(),
  "ipv6Prefixes": z.array(InstanceIpv6PrefixInput).describe(
    "<p>The IPv6 delegated prefixes that are assigned to the network interface.</p>",
  ).nullish(),
  "macAddress": z.string().describe("<p>The MAC address.</p>").nullish(),
  "networkInterfaceId": z.string().describe(
    "<p>The ID of the network interface.</p>",
  ).nullish(),
  "ownerId": z.string().describe(
    "<p>The ID of the Amazon Web Services account that created the network interface.</p>",
  ).nullish(),
  "privateDnsName": z.string().describe("<p>The private DNS name.</p>")
    .nullish(),
  "privateIpAddress": z.string().describe(
    "<p>The IPv4 address of the network interface within the subnet.</p>",
  ).nullish(),
  "privateIpAddresses": z.array(InstancePrivateIpAddressInput).describe(
    "<p>The private IPv4 addresses associated with the network interface.</p>",
  ).nullish(),
  "sourceDestCheck": z.boolean().describe(
    "<p>Indicates whether source/destination checking is enabled.</p>",
  ).nullish(),
  "status": NetworkInterfaceStatusEnumValueInput.describe(
    "<p>The status of the network interface.</p>",
  ).nullish(),
  "subnetId": z.string().describe("<p>The ID of the subnet.</p>").nullish(),
  "vpcId": z.string().describe("<p>The ID of the VPC.</p>").nullish(),
});

const TenancyEnumValueInput = z.object({
  "value": z.string().describe(
    "Property value Known values: dedicated, default, host.",
  ).nullish(),
});

const PlacementInput = z.object({
  "affinity": z.string().describe(
    "<p>The affinity setting for the instance on the Dedicated Host.</p> <p>This parameter is not supported for <a href='https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateFleet'>CreateFleet</a> or <a href='https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_ImportInstance.html'>ImportInstance</a>.</p>",
  ).nullish(),
  "availabilityZone": z.string().describe(
    "<p>The Availability Zone of the instance.</p> <p>If not specified, an Availability Zone will be automatically chosen for you based on the load balancing criteria for the Region.</p> <p>This parameter is not supported for <a href='https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateFleet'>CreateFleet</a>.</p>",
  ).nullish(),
  "groupId": z.string().describe(
    "<p>The ID of the placement group that the instance is in. If you specify <code>GroupId</code>, you can't specify <code>GroupName</code>.</p>",
  ).nullish(),
  "groupName": z.string().describe(
    "<p>The name of the placement group that the instance is in. If you specify <code>GroupName</code>, you can't specify <code>GroupId</code>.</p>",
  ).nullish(),
  "hostId": z.string().describe(
    "<p>The ID of the Dedicated Host on which the instance resides.</p> <p>This parameter is not supported for <a href='https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateFleet'>CreateFleet</a> or <a href='https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_ImportInstance.html'>ImportInstance</a>.</p>",
  ).nullish(),
  "hostResourceGroupArn": z.string().describe(
    "<p>The ARN of the host resource group in which to launch the instances.</p> <p>If you specify this parameter, either omit the <b>Tenancy</b> parameter or set it to <code>host</code>.</p> <p>This parameter is not supported for <a href='https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateFleet'>CreateFleet</a>.</p>",
  ).nullish(),
  "partitionNumber": z.number().int().describe(
    "<p>The number of the partition that the instance is in. Valid only if the placement group strategy is set to <code>partition</code>.</p> <p>This parameter is not supported for <a href='https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateFleet'>CreateFleet</a>.</p>",
  ).nullish(),
  "spreadDomain": z.string().describe("<p>Reserved for future use.</p>")
    .nullish(),
  "tenancy": TenancyEnumValueInput.describe(
    "<p>The tenancy of the instance. An instance with a tenancy of <code>dedicated</code> runs on single-tenant hardware.</p> <p>This parameter is not supported for <a href='https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateFleet'>CreateFleet</a>. The <code>host</code> tenancy is not supported for <a href='https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_ImportInstance.html'>ImportInstance</a> or for T3 instances that are configured for the <code>unlimited</code> CPU credit option.</p>",
  ).nullish(),
});

const PlatformValuesEnumValueInput = z.object({
  "value": z.string().describe("Property value Known values: Windows.")
    .nullish(),
});

const HostnameTypeEnumValueInput = z.object({
  "value": z.string().describe(
    "Property value Known values: ip-name, resource-name.",
  ).nullish(),
});

const PrivateDnsNameOptionsResponseInput = z.object({
  "enableResourceNameDnsAAAARecord": z.boolean().describe(
    "<p>Indicates whether to respond to DNS queries for instance hostnames with DNS AAAA records.</p>",
  ).nullish(),
  "enableResourceNameDnsARecord": z.boolean().describe(
    "<p>Indicates whether to respond to DNS queries for instance hostnames with DNS A records.</p>",
  ).nullish(),
  "hostnameType": HostnameTypeEnumValueInput.describe(
    "<p>The type of hostname to assign to an instance.</p>",
  ).nullish(),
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

const InstanceStateNameEnumValueInput = z.object({
  "value": z.string().describe(
    "Property value Known values: pending, running, shutting-down, stopped, stopping, terminated.",
  ).nullish(),
});

const InstanceStateInput = z.object({
  "code": z.number().int().describe(
    "<p>The state of the instance as a 16-bit unsigned integer. </p> <p>The high byte is all of the bits between 2^8 and (2^16)-1, which equals decimal values between 256 and 65,535. These numerical values are used for internal purposes and should be ignored.</p> <p>The low byte is all of the bits between 2^0 and (2^8)-1, which equals decimal values between 0 and 255. </p> <p>The valid values for instance-state-code will all be in the range of the low byte and they are:</p> <ul> <li> <p> <code>0</code> : <code>pending</code> </p> </li> <li> <p> <code>16</code> : <code>running</code> </p> </li> <li> <p> <code>32</code> : <code>shutting-down</code> </p> </li> <li> <p> <code>48</code> : <code>terminated</code> </p> </li> <li> <p> <code>64</code> : <code>stopping</code> </p> </li> <li> <p> <code>80</code> : <code>stopped</code> </p> </li> </ul> <p>You can ignore the high byte value by zeroing out all of the bits above 2^8 or 256 in decimal.</p>",
  ).nullish(),
  "name": InstanceStateNameEnumValueInput.describe(
    "<p>The current state of the instance.</p>",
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

const VirtualizationTypeEnumValueInput = z.object({
  "value": z.string().describe("Property value Known values: hvm, paravirtual.")
    .nullish(),
});

const AwsEc2InstancePropertiesInput = z.object({
  "amiLaunchIndex": z.number().int().describe(
    "<p>The AMI launch index, which can be used to find this instance in the launch group.</p>",
  ).nullish(),
  "architecture": ArchitectureValuesEnumValueInput.describe(
    "<p>The architecture of the image.</p>",
  ).nullish(),
  "blockDeviceMappings": z.array(InstanceBlockDeviceMappingInput).describe(
    "<p>Any block device mapping entries for the instance.</p>",
  ).nullish(),
  "bootMode": BootModeValuesEnumValueInput.describe(
    "<p>The boot mode that was specified by the AMI. If the value is <code>uefi-preferred</code>, the AMI supports both UEFI and Legacy BIOS. The <code>currentInstanceBootMode</code> parameter is the boot mode that is used to boot the instance at launch or start.</p> <note> <p>The operating system contained in the AMI must be configured to support the specified boot mode.</p> </note> <p>For more information, see <a href='https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ami-boot.html'>Boot modes</a> in the <i>Amazon EC2 User Guide</i>.</p>",
  ).nullish(),
  "capacityReservationId": z.string().describe(
    "<p>The ID of the Capacity Reservation.</p>",
  ).nullish(),
  "capacityReservationSpecification":
    CapacityReservationSpecificationResponseInput.describe(
      "<p>Information about the Capacity Reservation targeting option.</p>",
    ).nullish(),
  "clientToken": z.string().describe(
    "<p>The idempotency token you provided when you launched the instance, if applicable.</p>",
  ).nullish(),
  "cpuOptions": CpuOptionsInput.describe(
    "<p>The CPU options for the instance.</p>",
  ).nullish(),
  "currentInstanceBootMode": InstanceBootModeValuesEnumValueInput.describe(
    "<p>The boot mode that is used to boot the instance at launch or start. For more information, see <a href='https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ami-boot.html'>Boot modes</a> in the <i>Amazon EC2 User Guide</i>.</p>",
  ).nullish(),
  "ebsOptimized": z.boolean().describe(
    "<p>Indicates whether the instance is optimized for Amazon EBS I/O. This optimization provides dedicated throughput to Amazon EBS and an optimized configuration stack to provide optimal I/O performance. This optimization isn't available with all instance types. Additional usage charges apply when using an EBS Optimized instance.</p>",
  ).nullish(),
  "elasticGpuAssociations": z.array(ElasticGpuAssociationInput).describe(
    "<p>Deprecated.</p> <note> <p>Amazon Elastic Graphics reached end of life on January 8, 2024. For workloads that require graphics acceleration, we recommend that you use Amazon EC2 G4ad, G4dn, or G5 instances.</p> </note>",
  ).nullish(),
  "elasticInferenceAcceleratorAssociations": z.array(
    ElasticInferenceAcceleratorAssociationInput,
  ).describe(
    "<p>The elastic inference accelerator associated with the instance.</p>",
  ).nullish(),
  "enaSupport": z.boolean().describe(
    "<p>Specifies whether enhanced networking with ENA is enabled.</p>",
  ).nullish(),
  "enclaveOptions": EnclaveOptionsInput.describe(
    "<p>Indicates whether the instance is enabled for Amazon Web Services Nitro Enclaves.</p>",
  ).nullish(),
  "hibernationOptions": HibernationOptionsInput.describe(
    "<p>Indicates whether the instance is enabled for hibernation.</p>",
  ).nullish(),
  "hypervisor": HypervisorTypeEnumValueInput.describe(
    "<p>The hypervisor type of the instance. The value <code>xen</code> is used for both Xen and Nitro hypervisors.</p>",
  ).nullish(),
  "iamInstanceProfile": IamInstanceProfileInput.describe(
    "<p>The IAM instance profile associated with the instance, if applicable.</p>",
  ).nullish(),
  "imageId": z.string().describe(
    "<p>The ID of the AMI used to launch the instance.</p>",
  ).nullish(),
  "instanceId": z.string().describe("<p>The ID of the instance.</p>").nullish(),
  "instanceLifecycle": InstanceLifecycleTypeEnumValueInput.describe(
    "<p>Indicates whether this is a Spot Instance or a Scheduled Instance.</p>",
  ).nullish(),
  "instanceType": InstanceTypeEnumValueInput.describe(
    "<p>The instance type.</p>",
  ).nullish(),
  "ipv6Address": z.string().describe(
    "<p>The IPv6 address assigned to the instance.</p>",
  ).nullish(),
  "kernelId": z.string().describe(
    "<p>The kernel associated with this instance, if applicable.</p>",
  ).nullish(),
  "keyName": z.string().describe(
    "<p>The name of the key pair, if this instance was launched with an associated key pair.</p>",
  ).nullish(),
  "launchTime": z.string().describe(
    "<p>The time the instance was launched.</p>",
  ).nullish(),
  "licenses": z.array(LicenseConfigurationInput).describe(
    "<p>The license configurations for the instance.</p>",
  ).nullish(),
  "maintenanceOptions": InstanceMaintenanceOptionsInput.describe(
    "<p>Provides information on the recovery and maintenance options of your instance.</p>",
  ).nullish(),
  "metadataOptions": InstanceMetadataOptionsResponseInput.describe(
    "<p>The metadata options for the instance.</p>",
  ).nullish(),
  "monitoring": MonitoringInput.describe(
    "<p>The monitoring for the instance.</p>",
  ).nullish(),
  "networkInterfaces": z.array(InstanceNetworkInterfaceInput).describe(
    "<p>The network interfaces for the instance.</p>",
  ).nullish(),
  "outpostArn": z.string().describe(
    "<p>The Amazon Resource Name (ARN) of the Outpost.</p>",
  ).nullish(),
  "placement": PlacementInput.describe(
    "<p>The location where the instance launched, if applicable.</p>",
  ).nullish(),
  "platform": PlatformValuesEnumValueInput.describe(
    "<p>The platform. This value is <code>windows</code> for Windows instances; otherwise, it is empty.</p>",
  ).nullish(),
  "platformDetails": z.string().describe(
    "<p>The platform details value for the instance. For more information, see <a href='https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/billing-info-fields.html'>AMI billing information fields</a> in the <i>Amazon EC2 User Guide</i>.</p>",
  ).nullish(),
  "privateDnsName": z.string().describe(
    "<p>[IPv4 only] The private DNS hostname name assigned to the instance. This DNS hostname can only be used inside the Amazon EC2 network. This name is not available until the instance enters the <code>running</code> state. </p> <p>The Amazon-provided DNS server resolves Amazon-provided private DNS hostnames if you've enabled DNS resolution and DNS hostnames in your VPC. If you are not using the Amazon-provided DNS server in your VPC, your custom domain name servers must resolve the hostname as appropriate.</p>",
  ).nullish(),
  "privateDnsNameOptions": PrivateDnsNameOptionsResponseInput.describe(
    "<p>The options for the instance hostname.</p>",
  ).nullish(),
  "privateIpAddress": z.string().describe(
    "<p>The private IPv4 address assigned to the instance.</p>",
  ).nullish(),
  "productCodes": z.array(ProductCodeInput).describe(
    "<p>The product codes attached to this instance, if applicable.</p>",
  ).nullish(),
  "publicDnsName": z.string().describe(
    "<p>[IPv4 only] The public DNS name assigned to the instance. This name is not available until the instance enters the <code>running</code> state. This name is only available if you've enabled DNS hostnames for your VPC.</p>",
  ).nullish(),
  "publicIpAddress": z.string().describe(
    "<p>The public IPv4 address, or the Carrier IP address assigned to the instance, if applicable.</p> <p>A Carrier IP address only applies to an instance launched in a subnet associated with a Wavelength Zone.</p>",
  ).nullish(),
  "ramdiskId": z.string().describe(
    "<p>The RAM disk associated with this instance, if applicable.</p>",
  ).nullish(),
  "rootDeviceName": z.string().describe(
    "<p>The device name of the root device volume (for example, <code>/dev/sda1</code>).</p>",
  ).nullish(),
  "rootDeviceType": DeviceTypeEnumValueInput.describe(
    "<p>The root device type used by the AMI. The AMI can use an EBS volume or an instance store volume.</p>",
  ).nullish(),
  "securityGroups": z.array(GroupIdentifierInput).describe(
    "<p>The security groups for the instance.</p>",
  ).nullish(),
  "sourceDestCheck": z.boolean().describe(
    "<p>Indicates whether source/destination checking is enabled.</p>",
  ).nullish(),
  "spotInstanceRequestId": z.string().describe(
    "<p>If the request is a Spot Instance request, the ID of the request.</p>",
  ).nullish(),
  "sriovNetSupport": z.string().describe(
    "<p>Specifies whether enhanced networking with the Intel 82599 Virtual Function interface is enabled.</p>",
  ).nullish(),
  "state": InstanceStateInput.describe(
    "<p>The current state of the instance.</p>",
  ).nullish(),
  "stateReason": StateReasonInput.describe(
    "<p>The reason for the most recent state transition.</p>",
  ).nullish(),
  "stateTransitionReason": z.string().describe(
    "<p>The reason for the most recent state transition. This might be an empty string.</p>",
  ).nullish(),
  "subnetId": z.string().describe(
    "<p>The ID of the subnet in which the instance is running.</p>",
  ).nullish(),
  "tags": z.array(TagInput).describe(
    "<p>Any tags assigned to the instance.</p>",
  ).nullish(),
  "tpmSupport": z.string().describe(
    "<p>If the instance is configured for NitroTPM support, the value is <code>v2.0</code>. For more information, see <a href='https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/nitrotpm.html'>NitroTPM</a> in the <i>Amazon EC2 User Guide</i>.</p>",
  ).nullish(),
  "usageOperation": z.string().describe(
    "<p>The usage operation value for the instance. For more information, see <a href='https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/billing-info-fields.html'>AMI billing information fields</a> in the <i>Amazon EC2 User Guide</i>.</p>",
  ).nullish(),
  "usageOperationUpdateTime": z.string().describe(
    "<p>The time that the usage operation was last updated.</p>",
  ).nullish(),
  "virtualizationType": VirtualizationTypeEnumValueInput.describe(
    "<p>The virtualization type of the instance.</p>",
  ).nullish(),
  "vpcId": z.string().describe(
    "<p>The ID of the VPC in which the instance is running.</p>",
  ).nullish(),
});

const Ec2InstancePropertiesInput = z.object({
  "awsProperties": AwsEc2InstancePropertiesInput.describe("AWS Properties")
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

const AttachmentStatusEnumValueCreate: z.ZodType = z.object({
  "value": z.string().nullish(),
});

const EbsInstanceBlockDeviceCreate: z.ZodType = z.object({
  "associatedResource": z.string().nullish(),
  "attachTime": z.string().nullish(),
  "deleteOnTermination": z.boolean().nullish(),
  "status": AttachmentStatusEnumValueCreate.nullish(),
  "volumeId": z.string().nullish(),
  "volumeOwnerId": z.string().nullish(),
});

const InstanceBlockDeviceMappingCreate: z.ZodType = z.object({
  "deviceName": z.string().nullish(),
  "ebs": EbsInstanceBlockDeviceCreate.nullish(),
});

const BootModeValuesEnumValueCreate: z.ZodType = z.object({
  "value": z.string().nullish(),
});

const CapacityReservationPreferenceEnumValueCreate: z.ZodType = z.object({
  "value": z.string().nullish(),
});

const CapacityReservationTargetResponseCreate: z.ZodType = z.object({
  "capacityReservationId": z.string().nullish(),
  "capacityReservationResourceGroupArn": z.string().nullish(),
});

const CapacityReservationSpecificationResponseCreate: z.ZodType = z.object({
  "capacityReservationPreference": CapacityReservationPreferenceEnumValueCreate
    .nullish(),
  "capacityReservationTarget": CapacityReservationTargetResponseCreate
    .nullish(),
});

const AmdSevSnpSpecificationEnumValueCreate: z.ZodType = z.object({
  "value": z.string().nullish(),
});

const CpuOptionsCreate: z.ZodType = z.object({
  "amdSevSnp": AmdSevSnpSpecificationEnumValueCreate.nullish(),
  "coreCount": z.number().int().nullish(),
  "threadsPerCore": z.number().int().nullish(),
});

const InstanceBootModeValuesEnumValueCreate: z.ZodType = z.object({
  "value": z.string().nullish(),
});

const ElasticGpuAssociationCreate: z.ZodType = z.object({
  "elasticGpuAssociationId": z.string().nullish(),
  "elasticGpuAssociationState": z.string().nullish(),
  "elasticGpuAssociationTime": z.string().nullish(),
  "elasticGpuId": z.string().nullish(),
});

const ElasticInferenceAcceleratorAssociationCreate: z.ZodType = z.object({
  "elasticInferenceAcceleratorArn": z.string().nullish(),
  "elasticInferenceAcceleratorAssociationId": z.string().nullish(),
  "elasticInferenceAcceleratorAssociationState": z.string().nullish(),
  "elasticInferenceAcceleratorAssociationTime": z.string().nullish(),
});

const EnclaveOptionsCreate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
});

const HibernationOptionsCreate: z.ZodType = z.object({
  "configured": z.boolean().nullish(),
});

const HypervisorTypeEnumValueCreate: z.ZodType = z.object({
  "value": z.string().nullish(),
});

const IamInstanceProfileCreate: z.ZodType = z.object({
  "arn": z.string().nullish(),
  "id": z.string().nullish(),
});

const InstanceLifecycleTypeEnumValueCreate: z.ZodType = z.object({
  "value": z.string().nullish(),
});

const InstanceTypeEnumValueCreate: z.ZodType = z.object({
  "value": z.string().nullish(),
});

const LicenseConfigurationCreate: z.ZodType = z.object({
  "licenseConfigurationArn": z.string().nullish(),
});

const InstanceAutoRecoveryStateEnumValueCreate: z.ZodType = z.object({
  "value": z.string().nullish(),
});

const InstanceMaintenanceOptionsCreate: z.ZodType = z.object({
  "autoRecovery": InstanceAutoRecoveryStateEnumValueCreate.nullish(),
});

const InstanceMetadataEndpointStateEnumValueCreate: z.ZodType = z.object({
  "value": z.string().nullish(),
});

const InstanceMetadataProtocolStateEnumValueCreate: z.ZodType = z.object({
  "value": z.string().nullish(),
});

const HttpTokensStateEnumValueCreate: z.ZodType = z.object({
  "value": z.string().nullish(),
});

const InstanceMetadataTagsStateEnumValueCreate: z.ZodType = z.object({
  "value": z.string().nullish(),
});

const InstanceMetadataOptionsStateEnumValueCreate: z.ZodType = z.object({
  "value": z.string().nullish(),
});

const InstanceMetadataOptionsResponseCreate: z.ZodType = z.object({
  "httpEndpoint": InstanceMetadataEndpointStateEnumValueCreate.nullish(),
  "httpProtocolIpv6": InstanceMetadataProtocolStateEnumValueCreate.nullish(),
  "httpPutResponseHopLimit": z.number().int().nullish(),
  "httpTokens": HttpTokensStateEnumValueCreate.nullish(),
  "instanceMetadataTags": InstanceMetadataTagsStateEnumValueCreate.nullish(),
  "state": InstanceMetadataOptionsStateEnumValueCreate.nullish(),
});

const MonitoringStateEnumValueCreate: z.ZodType = z.object({
  "value": z.string().nullish(),
});

const MonitoringCreate: z.ZodType = z.object({
  "state": MonitoringStateEnumValueCreate.nullish(),
});

const InstanceNetworkInterfaceAssociationCreate: z.ZodType = z.object({
  "carrierIp": z.string().nullish(),
  "customerOwnedIp": z.string().nullish(),
  "ipOwnerId": z.string().nullish(),
  "publicDnsName": z.string().nullish(),
  "publicIp": z.string().nullish(),
});

const InstanceAttachmentEnaSrdUdpSpecificationCreate: z.ZodType = z.object({
  "enaSrdUdpEnabled": z.boolean().nullish(),
});

const InstanceAttachmentEnaSrdSpecificationCreate: z.ZodType = z.object({
  "enaSrdEnabled": z.boolean().nullish(),
  "enaSrdUdpSpecification": InstanceAttachmentEnaSrdUdpSpecificationCreate
    .nullish(),
});

const InstanceNetworkInterfaceAttachmentCreate: z.ZodType = z.object({
  "attachTime": z.string().nullish(),
  "attachmentId": z.string().nullish(),
  "deleteOnTermination": z.boolean().nullish(),
  "deviceIndex": z.number().int().nullish(),
  "enaSrdSpecification": InstanceAttachmentEnaSrdSpecificationCreate.nullish(),
  "networkCardIndex": z.number().int().nullish(),
  "status": AttachmentStatusEnumValueCreate.nullish(),
});

const ConnectionTrackingSpecificationResponseCreate: z.ZodType = z.object({
  "tcpEstablishedTimeout": z.number().int().nullish(),
  "udpStreamTimeout": z.number().int().nullish(),
  "udpTimeout": z.number().int().nullish(),
});

const GroupIdentifierCreate: z.ZodType = z.object({
  "groupId": z.string().nullish(),
  "groupName": z.string().nullish(),
});

const InstanceIpv4PrefixCreate: z.ZodType = z.object({
  "ipv4Prefix": z.string().nullish(),
});

const InstanceIpv6AddressCreate: z.ZodType = z.object({
  "ipv6Address": z.string().nullish(),
  "isPrimaryIpv6": z.boolean().nullish(),
});

const InstanceIpv6PrefixCreate: z.ZodType = z.object({
  "ipv6Prefix": z.string().nullish(),
});

const InstancePrivateIpAddressCreate: z.ZodType = z.object({
  "association": InstanceNetworkInterfaceAssociationCreate.nullish(),
  "primary": z.boolean().nullish(),
  "privateDnsName": z.string().nullish(),
  "privateIpAddress": z.string().nullish(),
});

const NetworkInterfaceStatusEnumValueCreate: z.ZodType = z.object({
  "value": z.string().nullish(),
});

const InstanceNetworkInterfaceCreate: z.ZodType = z.object({
  "association": InstanceNetworkInterfaceAssociationCreate.nullish(),
  "attachment": InstanceNetworkInterfaceAttachmentCreate.nullish(),
  "connectionTrackingConfiguration":
    ConnectionTrackingSpecificationResponseCreate.nullish(),
  "description": z.string().nullish(),
  "groups": z.array(GroupIdentifierCreate).nullish(),
  "interfaceType": z.string().nullish(),
  "ipv4Prefixes": z.array(InstanceIpv4PrefixCreate).nullish(),
  "ipv6Addresses": z.array(InstanceIpv6AddressCreate).nullish(),
  "ipv6Prefixes": z.array(InstanceIpv6PrefixCreate).nullish(),
  "macAddress": z.string().nullish(),
  "networkInterfaceId": z.string().nullish(),
  "ownerId": z.string().nullish(),
  "privateDnsName": z.string().nullish(),
  "privateIpAddress": z.string().nullish(),
  "privateIpAddresses": z.array(InstancePrivateIpAddressCreate).nullish(),
  "sourceDestCheck": z.boolean().nullish(),
  "status": NetworkInterfaceStatusEnumValueCreate.nullish(),
  "subnetId": z.string().nullish(),
  "vpcId": z.string().nullish(),
});

const TenancyEnumValueCreate: z.ZodType = z.object({
  "value": z.string().nullish(),
});

const PlacementCreate: z.ZodType = z.object({
  "affinity": z.string().nullish(),
  "availabilityZone": z.string().nullish(),
  "groupId": z.string().nullish(),
  "groupName": z.string().nullish(),
  "hostId": z.string().nullish(),
  "hostResourceGroupArn": z.string().nullish(),
  "partitionNumber": z.number().int().nullish(),
  "spreadDomain": z.string().nullish(),
  "tenancy": TenancyEnumValueCreate.nullish(),
});

const PlatformValuesEnumValueCreate: z.ZodType = z.object({
  "value": z.string().nullish(),
});

const HostnameTypeEnumValueCreate: z.ZodType = z.object({
  "value": z.string().nullish(),
});

const PrivateDnsNameOptionsResponseCreate: z.ZodType = z.object({
  "enableResourceNameDnsAAAARecord": z.boolean().nullish(),
  "enableResourceNameDnsARecord": z.boolean().nullish(),
  "hostnameType": HostnameTypeEnumValueCreate.nullish(),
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

const InstanceStateNameEnumValueCreate: z.ZodType = z.object({
  "value": z.string().nullish(),
});

const InstanceStateCreate: z.ZodType = z.object({
  "code": z.number().int().nullish(),
  "name": InstanceStateNameEnumValueCreate.nullish(),
});

const StateReasonCreate: z.ZodType = z.object({
  "code": z.string().nullish(),
  "message": z.string().nullish(),
});

const TagCreate: z.ZodType = z.object({
  "key": z.string().nullish(),
  "value": z.string().nullish(),
});

const VirtualizationTypeEnumValueCreate: z.ZodType = z.object({
  "value": z.string().nullish(),
});

const AwsEc2InstancePropertiesCreate: z.ZodType = z.object({
  "amiLaunchIndex": z.number().int().nullish(),
  "architecture": ArchitectureValuesEnumValueCreate.nullish(),
  "blockDeviceMappings": z.array(InstanceBlockDeviceMappingCreate).nullish(),
  "bootMode": BootModeValuesEnumValueCreate.nullish(),
  "capacityReservationId": z.string().nullish(),
  "capacityReservationSpecification":
    CapacityReservationSpecificationResponseCreate.nullish(),
  "clientToken": z.string().nullish(),
  "cpuOptions": CpuOptionsCreate.nullish(),
  "currentInstanceBootMode": InstanceBootModeValuesEnumValueCreate.nullish(),
  "ebsOptimized": z.boolean().nullish(),
  "elasticGpuAssociations": z.array(ElasticGpuAssociationCreate).nullish(),
  "elasticInferenceAcceleratorAssociations": z.array(
    ElasticInferenceAcceleratorAssociationCreate,
  ).nullish(),
  "enaSupport": z.boolean().nullish(),
  "enclaveOptions": EnclaveOptionsCreate.nullish(),
  "hibernationOptions": HibernationOptionsCreate.nullish(),
  "hypervisor": HypervisorTypeEnumValueCreate.nullish(),
  "iamInstanceProfile": IamInstanceProfileCreate.nullish(),
  "imageId": z.string().nullish(),
  "instanceId": z.string().nullish(),
  "instanceLifecycle": InstanceLifecycleTypeEnumValueCreate.nullish(),
  "instanceType": InstanceTypeEnumValueCreate.nullish(),
  "ipv6Address": z.string().nullish(),
  "kernelId": z.string().nullish(),
  "keyName": z.string().nullish(),
  "launchTime": z.string().nullish(),
  "licenses": z.array(LicenseConfigurationCreate).nullish(),
  "maintenanceOptions": InstanceMaintenanceOptionsCreate.nullish(),
  "metadataOptions": InstanceMetadataOptionsResponseCreate.nullish(),
  "monitoring": MonitoringCreate.nullish(),
  "networkInterfaces": z.array(InstanceNetworkInterfaceCreate).nullish(),
  "outpostArn": z.string().nullish(),
  "placement": PlacementCreate.nullish(),
  "platform": PlatformValuesEnumValueCreate.nullish(),
  "platformDetails": z.string().nullish(),
  "privateDnsName": z.string().nullish(),
  "privateDnsNameOptions": PrivateDnsNameOptionsResponseCreate.nullish(),
  "privateIpAddress": z.string().nullish(),
  "productCodes": z.array(ProductCodeCreate).nullish(),
  "publicDnsName": z.string().nullish(),
  "publicIpAddress": z.string().nullish(),
  "ramdiskId": z.string().nullish(),
  "rootDeviceName": z.string().nullish(),
  "rootDeviceType": DeviceTypeEnumValueCreate.nullish(),
  "securityGroups": z.array(GroupIdentifierCreate).nullish(),
  "sourceDestCheck": z.boolean().nullish(),
  "spotInstanceRequestId": z.string().nullish(),
  "sriovNetSupport": z.string().nullish(),
  "state": InstanceStateCreate.nullish(),
  "stateReason": StateReasonCreate.nullish(),
  "stateTransitionReason": z.string().nullish(),
  "subnetId": z.string().nullish(),
  "tags": z.array(TagCreate).nullish(),
  "tpmSupport": z.string().nullish(),
  "usageOperation": z.string().nullish(),
  "usageOperationUpdateTime": z.string().nullish(),
  "virtualizationType": VirtualizationTypeEnumValueCreate.nullish(),
  "vpcId": z.string().nullish(),
});

const Ec2InstancePropertiesCreate: z.ZodType = z.object({
  "awsProperties": AwsEc2InstancePropertiesCreate.nullish(),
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

const AttachmentStatusEnumValue = z.looseObject({
  "value": z.string().describe("Property value").nullish(),
});

const EbsInstanceBlockDevice = z.looseObject({
  "associatedResource": z.string().describe(
    "<p>The ARN of the Amazon ECS or Fargate task to which the volume is attached.</p>",
  ).nullish(),
  "attachTime": z.string().describe(
    "<p>The time stamp when the attachment initiated.</p>",
  ).nullish(),
  "deleteOnTermination": z.boolean().describe(
    "<p>Indicates whether the volume is deleted on instance termination.</p>",
  ).nullish(),
  "status": AttachmentStatusEnumValue.describe("<p>The attachment state.</p>")
    .nullish(),
  "volumeId": z.string().describe("<p>The ID of the EBS volume.</p>").nullish(),
  "volumeOwnerId": z.string().describe(
    "<p>The ID of the Amazon Web Services account that owns the volume.</p> <p>This parameter is returned only for volumes that are attached to Fargate tasks.</p>",
  ).nullish(),
});

const InstanceBlockDeviceMapping = z.looseObject({
  "deviceName": z.string().describe(
    "<p>The device name (for example, <code>/dev/sdh</code> or <code>xvdh</code>).</p>",
  ).nullish(),
  "ebs": EbsInstanceBlockDevice.describe(
    "<p>Parameters used to automatically set up EBS volumes when the instance is launched.</p>",
  ).nullish(),
});

const BootModeValuesEnumValue = z.looseObject({
  "value": z.string().describe("Property value").nullish(),
});

const CapacityReservationPreferenceEnumValue = z.looseObject({
  "value": z.string().describe("Property value").nullish(),
});

const CapacityReservationTargetResponse = z.looseObject({
  "capacityReservationId": z.string().describe(
    "<p>The ID of the targeted Capacity Reservation.</p>",
  ).nullish(),
  "capacityReservationResourceGroupArn": z.string().describe(
    "<p>The ARN of the targeted Capacity Reservation group.</p>",
  ).nullish(),
});

const CapacityReservationSpecificationResponse = z.looseObject({
  "capacityReservationPreference": CapacityReservationPreferenceEnumValue
    .describe(
      "<p>Describes the instance's Capacity Reservation preferences. Possible preferences include:</p> <ul> <li> <p> <code>open</code> - The instance can run in any <code>open</code> Capacity Reservation that has matching attributes (instance type, platform, Availability Zone).</p> </li> <li> <p> <code>none</code> - The instance avoids running in a Capacity Reservation even if one is available. The instance runs in On-Demand capacity.</p> </li> </ul>",
    ).nullish(),
  "capacityReservationTarget": CapacityReservationTargetResponse.describe(
    "<p>Information about the targeted Capacity Reservation or Capacity Reservation group.</p>",
  ).nullish(),
});

const AmdSevSnpSpecificationEnumValue = z.looseObject({
  "value": z.string().describe("Property value").nullish(),
});

const CpuOptions = z.looseObject({
  "amdSevSnp": AmdSevSnpSpecificationEnumValue.describe(
    "<p>Indicates whether the instance is enabled for AMD SEV-SNP. For more information, see <a href='https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/sev-snp.html'>AMD SEV-SNP</a>.</p>",
  ).nullish(),
  "coreCount": z.number().int().describe(
    "<p>The number of CPU cores for the instance.</p>",
  ).nullish(),
  "threadsPerCore": z.number().int().describe(
    "<p>The number of threads per CPU core.</p>",
  ).nullish(),
});

const InstanceBootModeValuesEnumValue = z.looseObject({
  "value": z.string().describe("Property value").nullish(),
});

const ElasticGpuAssociation = z.looseObject({
  "elasticGpuAssociationId": z.string().describe(
    "<p>The ID of the association.</p>",
  ).nullish(),
  "elasticGpuAssociationState": z.string().describe(
    "<p>The state of the association between the instance and the Elastic Graphics accelerator.</p>",
  ).nullish(),
  "elasticGpuAssociationTime": z.string().describe(
    "<p>The time the Elastic Graphics accelerator was associated with the instance.</p>",
  ).nullish(),
  "elasticGpuId": z.string().describe(
    "<p>The ID of the Elastic Graphics accelerator.</p>",
  ).nullish(),
});

const ElasticInferenceAcceleratorAssociation = z.looseObject({
  "elasticInferenceAcceleratorArn": z.string().describe(
    "<p> The Amazon Resource Name (ARN) of the elastic inference accelerator. </p>",
  ).nullish(),
  "elasticInferenceAcceleratorAssociationId": z.string().describe(
    "<p> The ID of the association. </p>",
  ).nullish(),
  "elasticInferenceAcceleratorAssociationState": z.string().describe(
    "<p> The state of the elastic inference accelerator. </p>",
  ).nullish(),
  "elasticInferenceAcceleratorAssociationTime": z.string().describe(
    "<p> The time at which the elastic inference accelerator is associated with an instance. </p>",
  ).nullish(),
});

const EnclaveOptions = z.looseObject({
  "enabled": z.boolean().describe(
    "<p>If this parameter is set to <code>true</code>, the instance is enabled for Amazon Web Services Nitro Enclaves; otherwise, it is not enabled for Amazon Web Services Nitro Enclaves.</p>",
  ).nullish(),
});

const HibernationOptions = z.looseObject({
  "configured": z.boolean().describe(
    "<p>If <code>true</code>, your instance is enabled for hibernation; otherwise, it is not enabled for hibernation.</p>",
  ).nullish(),
});

const HypervisorTypeEnumValue = z.looseObject({
  "value": z.string().describe("Property value").nullish(),
});

const IamInstanceProfile = z.looseObject({
  "arn": z.string().describe(
    "<p>The Amazon Resource Name (ARN) of the instance profile.</p>",
  ).nullish(),
  "id": z.string().describe("<p>The ID of the instance profile.</p>").nullish(),
});

const InstanceLifecycleTypeEnumValue = z.looseObject({
  "value": z.string().describe("Property value").nullish(),
});

const InstanceTypeEnumValue = z.looseObject({
  "value": z.string().describe("Property value").nullish(),
});

const LicenseConfiguration = z.looseObject({
  "licenseConfigurationArn": z.string().describe(
    "<p>The Amazon Resource Name (ARN) of the license configuration.</p>",
  ).nullish(),
});

const InstanceAutoRecoveryStateEnumValue = z.looseObject({
  "value": z.string().describe("Property value").nullish(),
});

const InstanceMaintenanceOptions = z.looseObject({
  "autoRecovery": InstanceAutoRecoveryStateEnumValue.describe(
    "<p>Provides information on the current automatic recovery behavior of your instance.</p>",
  ).nullish(),
});

const InstanceMetadataEndpointStateEnumValue = z.looseObject({
  "value": z.string().describe("Property value").nullish(),
});

const InstanceMetadataProtocolStateEnumValue = z.looseObject({
  "value": z.string().describe("Property value").nullish(),
});

const HttpTokensStateEnumValue = z.looseObject({
  "value": z.string().describe("Property value").nullish(),
});

const InstanceMetadataTagsStateEnumValue = z.looseObject({
  "value": z.string().describe("Property value").nullish(),
});

const InstanceMetadataOptionsStateEnumValue = z.looseObject({
  "value": z.string().describe("Property value").nullish(),
});

const InstanceMetadataOptionsResponse = z.looseObject({
  "httpEndpoint": InstanceMetadataEndpointStateEnumValue.describe(
    "<p>Indicates whether the HTTP metadata endpoint on your instances is enabled or disabled.</p> <p>If the value is <code>disabled</code>, you cannot access your instance metadata.</p>",
  ).nullish(),
  "httpProtocolIpv6": InstanceMetadataProtocolStateEnumValue.describe(
    "<p>Indicates whether the IPv6 endpoint for the instance metadata service is enabled or disabled.</p> <p>Default: <code>disabled</code> </p>",
  ).nullish(),
  "httpPutResponseHopLimit": z.number().int().describe(
    "<p>The maximum number of hops that the metadata token can travel.</p> <p>Possible values: Integers from <code>1</code> to <code>64</code> </p>",
  ).nullish(),
  "httpTokens": HttpTokensStateEnumValue.describe(
    "<p>Indicates whether IMDSv2 is required.</p> <ul> <li> <p> <code>optional</code> - IMDSv2 is optional, which means that you can use either IMDSv2 or IMDSv1.</p> </li> <li> <p> <code>required</code> - IMDSv2 is required, which means that IMDSv1 is disabled, and you must use IMDSv2.</p> </li> </ul>",
  ).nullish(),
  "instanceMetadataTags": InstanceMetadataTagsStateEnumValue.describe(
    "<p>Indicates whether access to instance tags from the instance metadata is enabled or disabled. For more information, see <a href='https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/Using_Tags.html#work-with-tags-in-IMDS'>Work with instance tags using the instance metadata</a>.</p>",
  ).nullish(),
  "state": InstanceMetadataOptionsStateEnumValue.describe(
    "<p>The state of the metadata option changes.</p> <p> <code>pending</code> - The metadata options are being updated and the instance is not ready to process metadata traffic with the new selection.</p> <p> <code>applied</code> - The metadata options have been successfully applied on the instance.</p>",
  ).nullish(),
});

const MonitoringStateEnumValue = z.looseObject({
  "value": z.string().describe("Property value").nullish(),
});

const Monitoring = z.looseObject({
  "state": MonitoringStateEnumValue.describe(
    "<p>Indicates whether detailed monitoring is enabled. Otherwise, basic monitoring is enabled.</p>",
  ).nullish(),
});

const InstanceNetworkInterfaceAssociation = z.looseObject({
  "carrierIp": z.string().describe(
    "<p>The carrier IP address associated with the network interface.</p>",
  ).nullish(),
  "customerOwnedIp": z.string().describe(
    "<p>The customer-owned IP address associated with the network interface.</p>",
  ).nullish(),
  "ipOwnerId": z.string().describe(
    "<p>The ID of the owner of the Elastic IP address.</p>",
  ).nullish(),
  "publicDnsName": z.string().describe("<p>The public DNS name.</p>").nullish(),
  "publicIp": z.string().describe(
    "<p>The public IP address or Elastic IP address bound to the network interface.</p>",
  ).nullish(),
});

const InstanceAttachmentEnaSrdUdpSpecification = z.looseObject({
  "enaSrdUdpEnabled": z.boolean().describe(
    "<p>Indicates whether UDP traffic to and from the instance uses ENA Express. To specify this setting, you must first enable ENA Express.</p>",
  ).nullish(),
});

const InstanceAttachmentEnaSrdSpecification = z.looseObject({
  "enaSrdEnabled": z.boolean().describe(
    "<p>Indicates whether ENA Express is enabled for the network interface.</p>",
  ).nullish(),
  "enaSrdUdpSpecification": InstanceAttachmentEnaSrdUdpSpecification.describe(
    "<p>Configures ENA Express for UDP network traffic.</p>",
  ).nullish(),
});

const InstanceNetworkInterfaceAttachment = z.looseObject({
  "attachTime": z.string().describe(
    "<p>The time stamp when the attachment initiated.</p>",
  ).nullish(),
  "attachmentId": z.string().describe(
    "<p>The ID of the network interface attachment.</p>",
  ).nullish(),
  "deleteOnTermination": z.boolean().describe(
    "<p>Indicates whether the network interface is deleted when the instance is terminated.</p>",
  ).nullish(),
  "deviceIndex": z.number().int().describe(
    "<p>The index of the device on the instance for the network interface attachment.</p>",
  ).nullish(),
  "enaSrdSpecification": InstanceAttachmentEnaSrdSpecification.describe(
    "<p>Contains the ENA Express settings for the network interface that's attached to the instance.</p>",
  ).nullish(),
  "networkCardIndex": z.number().int().describe(
    "<p>The index of the network card.</p>",
  ).nullish(),
  "status": AttachmentStatusEnumValue.describe("<p>The attachment state.</p>")
    .nullish(),
});

const ConnectionTrackingSpecificationResponse = z.looseObject({
  "tcpEstablishedTimeout": z.number().int().describe(
    "<p>Timeout (in seconds) for idle TCP connections in an established state. Min: 60 seconds. Max: 432000 seconds (5 days). Default: 432000 seconds. Recommended: Less than 432000 seconds.</p>",
  ).nullish(),
  "udpStreamTimeout": z.number().int().describe(
    "<p>Timeout (in seconds) for idle UDP flows classified as streams which have seen more than one request-response transaction. Min: 60 seconds. Max: 180 seconds (3 minutes). Default: 180 seconds.</p>",
  ).nullish(),
  "udpTimeout": z.number().int().describe(
    "<p>Timeout (in seconds) for idle UDP flows that have seen traffic only in a single direction or a single request-response transaction. Min: 30 seconds. Max: 60 seconds. Default: 30 seconds.</p>",
  ).nullish(),
});

const GroupIdentifier = z.looseObject({
  "groupId": z.string().describe("<p>The ID of the security group.</p>")
    .nullish(),
  "groupName": z.string().describe("<p>The name of the security group.</p>")
    .nullish(),
});

const InstanceIpv4Prefix = z.looseObject({
  "ipv4Prefix": z.string().describe(
    "<p>One or more IPv4 prefixes assigned to the network interface.</p>",
  ).nullish(),
});

const InstanceIpv6Address = z.looseObject({
  "ipv6Address": z.string().describe("<p>The IPv6 address.</p>").nullish(),
  "isPrimaryIpv6": z.boolean().describe(
    "<p>Determines if an IPv6 address associated with a network interface is the primary IPv6 address. When you enable an IPv6 GUA address to be a primary IPv6, the first IPv6 GUA will be made the primary IPv6 address until the instance is terminated or the network interface is detached. For more information, see <a href='https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_RunInstances.html'>RunInstances</a>.</p>",
  ).nullish(),
});

const InstanceIpv6Prefix = z.looseObject({
  "ipv6Prefix": z.string().describe(
    "<p>One or more IPv6 prefixes assigned to the network interface.</p>",
  ).nullish(),
});

const InstancePrivateIpAddress = z.looseObject({
  "association": InstanceNetworkInterfaceAssociation.describe(
    "<p>The association information for an Elastic IP address for the network interface.</p>",
  ).nullish(),
  "primary": z.boolean().describe(
    "<p>Indicates whether this IPv4 address is the primary private IP address of the network interface.</p>",
  ).nullish(),
  "privateDnsName": z.string().describe("<p>The private IPv4 DNS name.</p>")
    .nullish(),
  "privateIpAddress": z.string().describe(
    "<p>The private IPv4 address of the network interface.</p>",
  ).nullish(),
});

const NetworkInterfaceStatusEnumValue = z.looseObject({
  "value": z.string().describe("Property value").nullish(),
});

const InstanceNetworkInterface = z.looseObject({
  "association": InstanceNetworkInterfaceAssociation.describe(
    "<p>The association information for an Elastic IPv4 associated with the network interface.</p>",
  ).nullish(),
  "attachment": InstanceNetworkInterfaceAttachment.describe(
    "<p>The network interface attachment.</p>",
  ).nullish(),
  "connectionTrackingConfiguration": ConnectionTrackingSpecificationResponse
    .describe(
      "<p>A security group connection tracking configuration that enables you to set the timeout for connection tracking on an Elastic network interface. For more information, see <a href='https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/security-group-connection-tracking.html#connection-tracking-timeouts'>Connection tracking timeouts</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p>",
    ).nullish(),
  "description": z.string().describe("<p>The description.</p>").nullish(),
  "groups": z.array(GroupIdentifier).describe("<p>The security groups.</p>")
    .nullish(),
  "interfaceType": z.string().describe(
    "<p>The type of network interface.</p> <p>Valid values: <code>interface</code> | <code>efa</code> | <code>trunk</code> </p>",
  ).nullish(),
  "ipv4Prefixes": z.array(InstanceIpv4Prefix).describe(
    "<p>The IPv4 delegated prefixes that are assigned to the network interface.</p>",
  ).nullish(),
  "ipv6Addresses": z.array(InstanceIpv6Address).describe(
    "<p>The IPv6 addresses associated with the network interface.</p>",
  ).nullish(),
  "ipv6Prefixes": z.array(InstanceIpv6Prefix).describe(
    "<p>The IPv6 delegated prefixes that are assigned to the network interface.</p>",
  ).nullish(),
  "macAddress": z.string().describe("<p>The MAC address.</p>").nullish(),
  "networkInterfaceId": z.string().describe(
    "<p>The ID of the network interface.</p>",
  ).nullish(),
  "ownerId": z.string().describe(
    "<p>The ID of the Amazon Web Services account that created the network interface.</p>",
  ).nullish(),
  "privateDnsName": z.string().describe("<p>The private DNS name.</p>")
    .nullish(),
  "privateIpAddress": z.string().describe(
    "<p>The IPv4 address of the network interface within the subnet.</p>",
  ).nullish(),
  "privateIpAddresses": z.array(InstancePrivateIpAddress).describe(
    "<p>The private IPv4 addresses associated with the network interface.</p>",
  ).nullish(),
  "sourceDestCheck": z.boolean().describe(
    "<p>Indicates whether source/destination checking is enabled.</p>",
  ).nullish(),
  "status": NetworkInterfaceStatusEnumValue.describe(
    "<p>The status of the network interface.</p>",
  ).nullish(),
  "subnetId": z.string().describe("<p>The ID of the subnet.</p>").nullish(),
  "vpcId": z.string().describe("<p>The ID of the VPC.</p>").nullish(),
});

const TenancyEnumValue = z.looseObject({
  "value": z.string().describe("Property value").nullish(),
});

const Placement = z.looseObject({
  "affinity": z.string().describe(
    "<p>The affinity setting for the instance on the Dedicated Host.</p> <p>This parameter is not supported for <a href='https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateFleet'>CreateFleet</a> or <a href='https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_ImportInstance.html'>ImportInstance</a>.</p>",
  ).nullish(),
  "availabilityZone": z.string().describe(
    "<p>The Availability Zone of the instance.</p> <p>If not specified, an Availability Zone will be automatically chosen for you based on the load balancing criteria for the Region.</p> <p>This parameter is not supported for <a href='https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateFleet'>CreateFleet</a>.</p>",
  ).nullish(),
  "groupId": z.string().describe(
    "<p>The ID of the placement group that the instance is in. If you specify <code>GroupId</code>, you can't specify <code>GroupName</code>.</p>",
  ).nullish(),
  "groupName": z.string().describe(
    "<p>The name of the placement group that the instance is in. If you specify <code>GroupName</code>, you can't specify <code>GroupId</code>.</p>",
  ).nullish(),
  "hostId": z.string().describe(
    "<p>The ID of the Dedicated Host on which the instance resides.</p> <p>This parameter is not supported for <a href='https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateFleet'>CreateFleet</a> or <a href='https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_ImportInstance.html'>ImportInstance</a>.</p>",
  ).nullish(),
  "hostResourceGroupArn": z.string().describe(
    "<p>The ARN of the host resource group in which to launch the instances.</p> <p>If you specify this parameter, either omit the <b>Tenancy</b> parameter or set it to <code>host</code>.</p> <p>This parameter is not supported for <a href='https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateFleet'>CreateFleet</a>.</p>",
  ).nullish(),
  "partitionNumber": z.number().int().describe(
    "<p>The number of the partition that the instance is in. Valid only if the placement group strategy is set to <code>partition</code>.</p> <p>This parameter is not supported for <a href='https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateFleet'>CreateFleet</a>.</p>",
  ).nullish(),
  "spreadDomain": z.string().describe("<p>Reserved for future use.</p>")
    .nullish(),
  "tenancy": TenancyEnumValue.describe(
    "<p>The tenancy of the instance. An instance with a tenancy of <code>dedicated</code> runs on single-tenant hardware.</p> <p>This parameter is not supported for <a href='https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateFleet'>CreateFleet</a>. The <code>host</code> tenancy is not supported for <a href='https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_ImportInstance.html'>ImportInstance</a> or for T3 instances that are configured for the <code>unlimited</code> CPU credit option.</p>",
  ).nullish(),
});

const PlatformValuesEnumValue = z.looseObject({
  "value": z.string().describe("Property value").nullish(),
});

const HostnameTypeEnumValue = z.looseObject({
  "value": z.string().describe("Property value").nullish(),
});

const PrivateDnsNameOptionsResponse = z.looseObject({
  "enableResourceNameDnsAAAARecord": z.boolean().describe(
    "<p>Indicates whether to respond to DNS queries for instance hostnames with DNS AAAA records.</p>",
  ).nullish(),
  "enableResourceNameDnsARecord": z.boolean().describe(
    "<p>Indicates whether to respond to DNS queries for instance hostnames with DNS A records.</p>",
  ).nullish(),
  "hostnameType": HostnameTypeEnumValue.describe(
    "<p>The type of hostname to assign to an instance.</p>",
  ).nullish(),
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

const InstanceStateNameEnumValue = z.looseObject({
  "value": z.string().describe("Property value").nullish(),
});

const InstanceState = z.looseObject({
  "code": z.number().int().describe(
    "<p>The state of the instance as a 16-bit unsigned integer. </p> <p>The high byte is all of the bits between 2^8 and (2^16)-1, which equals decimal values between 256 and 65,535. These numerical values are used for internal purposes and should be ignored.</p> <p>The low byte is all of the bits between 2^0 and (2^8)-1, which equals decimal values between 0 and 255. </p> <p>The valid values for instance-state-code will all be in the range of the low byte and they are:</p> <ul> <li> <p> <code>0</code> : <code>pending</code> </p> </li> <li> <p> <code>16</code> : <code>running</code> </p> </li> <li> <p> <code>32</code> : <code>shutting-down</code> </p> </li> <li> <p> <code>48</code> : <code>terminated</code> </p> </li> <li> <p> <code>64</code> : <code>stopping</code> </p> </li> <li> <p> <code>80</code> : <code>stopped</code> </p> </li> </ul> <p>You can ignore the high byte value by zeroing out all of the bits above 2^8 or 256 in decimal.</p>",
  ).nullish(),
  "name": InstanceStateNameEnumValue.describe(
    "<p>The current state of the instance.</p>",
  ).nullish(),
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

const VirtualizationTypeEnumValue = z.looseObject({
  "value": z.string().describe("Property value").nullish(),
});

const AwsEc2InstanceProperties = z.looseObject({
  "amiLaunchIndex": z.number().int().describe(
    "<p>The AMI launch index, which can be used to find this instance in the launch group.</p>",
  ).nullish(),
  "architecture": ArchitectureValuesEnumValue.describe(
    "<p>The architecture of the image.</p>",
  ).nullish(),
  "blockDeviceMappings": z.array(InstanceBlockDeviceMapping).describe(
    "<p>Any block device mapping entries for the instance.</p>",
  ).nullish(),
  "bootMode": BootModeValuesEnumValue.describe(
    "<p>The boot mode that was specified by the AMI. If the value is <code>uefi-preferred</code>, the AMI supports both UEFI and Legacy BIOS. The <code>currentInstanceBootMode</code> parameter is the boot mode that is used to boot the instance at launch or start.</p> <note> <p>The operating system contained in the AMI must be configured to support the specified boot mode.</p> </note> <p>For more information, see <a href='https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ami-boot.html'>Boot modes</a> in the <i>Amazon EC2 User Guide</i>.</p>",
  ).nullish(),
  "capacityReservationId": z.string().describe(
    "<p>The ID of the Capacity Reservation.</p>",
  ).nullish(),
  "capacityReservationSpecification": CapacityReservationSpecificationResponse
    .describe(
      "<p>Information about the Capacity Reservation targeting option.</p>",
    ).nullish(),
  "clientToken": z.string().describe(
    "<p>The idempotency token you provided when you launched the instance, if applicable.</p>",
  ).nullish(),
  "cpuOptions": CpuOptions.describe("<p>The CPU options for the instance.</p>")
    .nullish(),
  "currentInstanceBootMode": InstanceBootModeValuesEnumValue.describe(
    "<p>The boot mode that is used to boot the instance at launch or start. For more information, see <a href='https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ami-boot.html'>Boot modes</a> in the <i>Amazon EC2 User Guide</i>.</p>",
  ).nullish(),
  "ebsOptimized": z.boolean().describe(
    "<p>Indicates whether the instance is optimized for Amazon EBS I/O. This optimization provides dedicated throughput to Amazon EBS and an optimized configuration stack to provide optimal I/O performance. This optimization isn't available with all instance types. Additional usage charges apply when using an EBS Optimized instance.</p>",
  ).nullish(),
  "elasticGpuAssociations": z.array(ElasticGpuAssociation).describe(
    "<p>Deprecated.</p> <note> <p>Amazon Elastic Graphics reached end of life on January 8, 2024. For workloads that require graphics acceleration, we recommend that you use Amazon EC2 G4ad, G4dn, or G5 instances.</p> </note>",
  ).nullish(),
  "elasticInferenceAcceleratorAssociations": z.array(
    ElasticInferenceAcceleratorAssociation,
  ).describe(
    "<p>The elastic inference accelerator associated with the instance.</p>",
  ).nullish(),
  "enaSupport": z.boolean().describe(
    "<p>Specifies whether enhanced networking with ENA is enabled.</p>",
  ).nullish(),
  "enclaveOptions": EnclaveOptions.describe(
    "<p>Indicates whether the instance is enabled for Amazon Web Services Nitro Enclaves.</p>",
  ).nullish(),
  "hibernationOptions": HibernationOptions.describe(
    "<p>Indicates whether the instance is enabled for hibernation.</p>",
  ).nullish(),
  "hypervisor": HypervisorTypeEnumValue.describe(
    "<p>The hypervisor type of the instance. The value <code>xen</code> is used for both Xen and Nitro hypervisors.</p>",
  ).nullish(),
  "iamInstanceProfile": IamInstanceProfile.describe(
    "<p>The IAM instance profile associated with the instance, if applicable.</p>",
  ).nullish(),
  "imageId": z.string().describe(
    "<p>The ID of the AMI used to launch the instance.</p>",
  ).nullish(),
  "instanceId": z.string().describe("<p>The ID of the instance.</p>").nullish(),
  "instanceLifecycle": InstanceLifecycleTypeEnumValue.describe(
    "<p>Indicates whether this is a Spot Instance or a Scheduled Instance.</p>",
  ).nullish(),
  "instanceType": InstanceTypeEnumValue.describe("<p>The instance type.</p>")
    .nullish(),
  "ipv6Address": z.string().describe(
    "<p>The IPv6 address assigned to the instance.</p>",
  ).nullish(),
  "kernelId": z.string().describe(
    "<p>The kernel associated with this instance, if applicable.</p>",
  ).nullish(),
  "keyName": z.string().describe(
    "<p>The name of the key pair, if this instance was launched with an associated key pair.</p>",
  ).nullish(),
  "launchTime": z.string().describe(
    "<p>The time the instance was launched.</p>",
  ).nullish(),
  "licenses": z.array(LicenseConfiguration).describe(
    "<p>The license configurations for the instance.</p>",
  ).nullish(),
  "maintenanceOptions": InstanceMaintenanceOptions.describe(
    "<p>Provides information on the recovery and maintenance options of your instance.</p>",
  ).nullish(),
  "metadataOptions": InstanceMetadataOptionsResponse.describe(
    "<p>The metadata options for the instance.</p>",
  ).nullish(),
  "monitoring": Monitoring.describe("<p>The monitoring for the instance.</p>")
    .nullish(),
  "networkInterfaces": z.array(InstanceNetworkInterface).describe(
    "<p>The network interfaces for the instance.</p>",
  ).nullish(),
  "outpostArn": z.string().describe(
    "<p>The Amazon Resource Name (ARN) of the Outpost.</p>",
  ).nullish(),
  "placement": Placement.describe(
    "<p>The location where the instance launched, if applicable.</p>",
  ).nullish(),
  "platform": PlatformValuesEnumValue.describe(
    "<p>The platform. This value is <code>windows</code> for Windows instances; otherwise, it is empty.</p>",
  ).nullish(),
  "platformDetails": z.string().describe(
    "<p>The platform details value for the instance. For more information, see <a href='https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/billing-info-fields.html'>AMI billing information fields</a> in the <i>Amazon EC2 User Guide</i>.</p>",
  ).nullish(),
  "privateDnsName": z.string().describe(
    "<p>[IPv4 only] The private DNS hostname name assigned to the instance. This DNS hostname can only be used inside the Amazon EC2 network. This name is not available until the instance enters the <code>running</code> state. </p> <p>The Amazon-provided DNS server resolves Amazon-provided private DNS hostnames if you've enabled DNS resolution and DNS hostnames in your VPC. If you are not using the Amazon-provided DNS server in your VPC, your custom domain name servers must resolve the hostname as appropriate.</p>",
  ).nullish(),
  "privateDnsNameOptions": PrivateDnsNameOptionsResponse.describe(
    "<p>The options for the instance hostname.</p>",
  ).nullish(),
  "privateIpAddress": z.string().describe(
    "<p>The private IPv4 address assigned to the instance.</p>",
  ).nullish(),
  "productCodes": z.array(ProductCode).describe(
    "<p>The product codes attached to this instance, if applicable.</p>",
  ).nullish(),
  "publicDnsName": z.string().describe(
    "<p>[IPv4 only] The public DNS name assigned to the instance. This name is not available until the instance enters the <code>running</code> state. This name is only available if you've enabled DNS hostnames for your VPC.</p>",
  ).nullish(),
  "publicIpAddress": z.string().describe(
    "<p>The public IPv4 address, or the Carrier IP address assigned to the instance, if applicable.</p> <p>A Carrier IP address only applies to an instance launched in a subnet associated with a Wavelength Zone.</p>",
  ).nullish(),
  "ramdiskId": z.string().describe(
    "<p>The RAM disk associated with this instance, if applicable.</p>",
  ).nullish(),
  "rootDeviceName": z.string().describe(
    "<p>The device name of the root device volume (for example, <code>/dev/sda1</code>).</p>",
  ).nullish(),
  "rootDeviceType": DeviceTypeEnumValue.describe(
    "<p>The root device type used by the AMI. The AMI can use an EBS volume or an instance store volume.</p>",
  ).nullish(),
  "securityGroups": z.array(GroupIdentifier).describe(
    "<p>The security groups for the instance.</p>",
  ).nullish(),
  "sourceDestCheck": z.boolean().describe(
    "<p>Indicates whether source/destination checking is enabled.</p>",
  ).nullish(),
  "spotInstanceRequestId": z.string().describe(
    "<p>If the request is a Spot Instance request, the ID of the request.</p>",
  ).nullish(),
  "sriovNetSupport": z.string().describe(
    "<p>Specifies whether enhanced networking with the Intel 82599 Virtual Function interface is enabled.</p>",
  ).nullish(),
  "state": InstanceState.describe("<p>The current state of the instance.</p>")
    .nullish(),
  "stateReason": StateReason.describe(
    "<p>The reason for the most recent state transition.</p>",
  ).nullish(),
  "stateTransitionReason": z.string().describe(
    "<p>The reason for the most recent state transition. This might be an empty string.</p>",
  ).nullish(),
  "subnetId": z.string().describe(
    "<p>The ID of the subnet in which the instance is running.</p>",
  ).nullish(),
  "tags": z.array(Tag).describe("<p>Any tags assigned to the instance.</p>")
    .nullish(),
  "tpmSupport": z.string().describe(
    "<p>If the instance is configured for NitroTPM support, the value is <code>v2.0</code>. For more information, see <a href='https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/nitrotpm.html'>NitroTPM</a> in the <i>Amazon EC2 User Guide</i>.</p>",
  ).nullish(),
  "usageOperation": z.string().describe(
    "<p>The usage operation value for the instance. For more information, see <a href='https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/billing-info-fields.html'>AMI billing information fields</a> in the <i>Amazon EC2 User Guide</i>.</p>",
  ).nullish(),
  "usageOperationUpdateTime": z.string().describe(
    "<p>The time that the usage operation was last updated.</p>",
  ).nullish(),
  "virtualizationType": VirtualizationTypeEnumValue.describe(
    "<p>The virtualization type of the instance.</p>",
  ).nullish(),
  "vpcId": z.string().describe(
    "<p>The ID of the VPC in which the instance is running.</p>",
  ).nullish(),
});

const Ec2InstanceProperties = z.looseObject({
  "awsProperties": AwsEc2InstanceProperties.describe("AWS Properties")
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

const Ec2Instance = z.looseObject({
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
  "properties": Ec2InstanceProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": Ec2InstancePropertiesCreate.nullish(),
});

const REQUIRED: string[] = [];

/** The PUT body: the Create-visible fields of the global arguments. */
const CREATE_BODY: BodySpec = { schema: CreateBodySchema };

const GlobalArgsSchema = z.object({
  accessToken: z.string().meta({ sensitive: true }).describe(
    "ARM bearer token; overrides AZURE_ACCESS_TOKEN. Wire with a vault.get(...) expression.",
  ).optional(),
  endpoint: z.string().describe(
    "ARM endpoint; selects the cloud and so the API version. Defaults to AZURE_ARM_ENDPOINT, AZURE_RESOURCE_MANAGER_ENDPOINT, then https://management.azure.com.",
  ).optional(),
  "resourceUri": z.string().describe(
    "Resource ID this ec2-instance applies to (path parameter resourceUri).",
  ).optional(),
  "properties": Ec2InstancePropertiesInput.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.AwsConnector/ec2Instances. Registered at `@swamp/azure/awsconnector/ec2-instance`. */
export const model = {
  type: "@swamp/azure/awsconnector/ec2-instance",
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
        "Microsoft.AwsConnector/ec2Instances as last read from Azure",
      schema: Ec2Instance,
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
      description: "A ec2-instance found by list, named from its ARM ID",
      schema: Ec2Instance,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the ec2-instance, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a Ec2Instance",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the ec2-instance is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Delete a Ec2Instance",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List ec2-instance resources; each is stored as an item named from its ARM ID. Operations: list.",
      arguments: z.object({
        listOperation: z.enum(["list"]).default("list")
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
      description: "A long-running resource action.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["start"], "start", args, true),
    },
    "stop": {
      description: "A long-running resource action.",
      arguments: z.object({
        "force": z.boolean().describe(
          "Forces the instance to stop. The instance does not have an opportunity to flush file system caches or file system metadata. If you use this option, you must perform file system check and repair procedures. This option is not recommended for Windows instances. Defaults to false.",
        ).nullish(),
        "hibernate": z.boolean().describe(
          "Hibernates the instance if the instance was enabled for hibernation at launch. If the instance cannot hibernate successfully, a normal shutdown occurs. Defaults to false.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["stop"], "stop", args, true),
    },
  },
};
