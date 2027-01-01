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

// Auto-generated extension model for @swamp/azure/gcpconnector/compute-instance
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.GcpConnector/computeInstances.
 *
 * A Microsoft.GCPConnector resource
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
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/{resourceUri}/providers/Microsoft.GcpConnector/computeInstances/default",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2027-01-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/{resourceUri}/providers/Microsoft.GcpConnector/computeInstances/default",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2027-01-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/{resourceUri}/providers/Microsoft.GcpConnector/computeInstances/default",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2027-01-01",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path": "/{resourceUri}/providers/Microsoft.GcpConnector/computeInstances",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2027-01-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.GcpConnector",
    "resourceType": "computeInstances",
    "instancePath":
      "/{resourceUri}/providers/Microsoft.GcpConnector/computeInstances/default",
    "pathParams": {
      "resourceUri": "resourceUri",
    },
    "knownApiVersions": [
      "2027-01-01",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const AdvancedMachineFeaturesInput = z.object({
  "enableNestedVirtualization": z.boolean().describe(
    "Whether to enable nested virtualization or not (default is false).",
  ).nullish(),
  "enableUefiNetworking": z.boolean().describe(
    "Whether to enable UEFI networking for instance creation.",
  ).nullish(),
  "threadsPerCore": z.number().int().describe(
    "The number of threads per physical core. To disable simultaneous multithreading (SMT) set this to 1. If unset, the maximum number of threads supported per core by the underlying processor is assumed.",
  ).nullish(),
  "visibleCoreCount": z.number().int().describe(
    "The number of physical cores to expose to an instance. Multiply by the number of threads per core to compute the total number of virtual CPUs to expose to the instance. If unset, the number of cores is inferred from the instance's nominal CPU count and the underlying platform's SMT width.",
  ).nullish(),
});

const ConfidentialInstanceConfigInput = z.object({
  "enableConfidentialCompute": z.boolean().describe(
    "Defines whether the instance should have confidential compute enabled.",
  ).nullish(),
});

const CustomerEncryptionKeyInput = z.object({
  "kmsKeyName": z.string().describe(
    'The name of the encryption key that is stored in Google Cloud KMS. For example: "kmsKeyName": "projects/kms_project_id/locations/region/keyRings/ key_region/cryptoKeys/key The fully-qualifed key name may be returned for resource GET requests. For example: "kmsKeyName": "projects/kms_project_id/locations/region/keyRings/ key_region/cryptoKeys/key /cryptoKeyVersions/1',
  ).nullish(),
  "kmsKeyServiceAccount": z.string().describe(
    'The service account being used for the encryption request for the given KMS key. If absent, the Compute Engine default service account is used. For example: "kmsKeyServiceAccount": "name@project_id.iam.gserviceaccount.com/ ',
  ).nullish(),
  "rawKey": z.string().meta({ sensitive: true }).describe(
    'Specifies a 256-bit customer-supplied encryption key, encoded in RFC 4648 base64 to either encrypt or decrypt this resource. You can provide either the rawKey or the rsaEncryptedKey. For example: "rawKey": "SGVsbG8gZnJvbSBHb29nbGUgQ2xvdWQgUGxhdGZvcm0="',
  ).nullish(),
  "rsaEncryptedKey": z.string().meta({ sensitive: true }).describe(
    'Specifies an RFC 4648 base64 encoded, RSA-wrapped 2048-bit customer-supplied encryption key to either encrypt or decrypt this resource. You can provide either the rawKey or the rsaEncryptedKey. For example: "rsaEncryptedKey": "ieCx/NcW06PcT7Ep1X6LUTc/hLvUDYyzSZPPVCVPTVEohpeHASqC8uw5TzyO9U+Fka9JFH z0mBibXUInrC/jEk014kCK/NPjYgEMOyssZ4ZINPKxlUh2zn1bV+MCaTICrdmuSBTWlUUiFoD D6PYznLwh8ZNdaheCeZ8ewEXgFQ8V+sDroLaN3Xs3MDTXQEMMoNUXMCZEIpg9Vtp9x2oe==" The key must meet the following requirements before you can provide it to Compute Engine: 1. The key is wrapped using a RSA public key certificate provided by Google. 2. After being wrapped, the key must be encoded in RFC 4648 base64 encoding. Gets the RSA public key certificate provided by Google at: https://cloud-certs.storage.googleapis.com/google-cloud-csek-ingress.pem',
  ).nullish(),
  "sha256": z.string().meta({ sensitive: true }).describe(
    "[Output only] The RFC 4648 base64 encoded SHA-256 hash of the customer-supplied encryption key that protects this resource.",
  ).nullish(),
});

const GuestOsFeatureInput = z.object({
  "type": z.string().describe(
    "The ID of a supported feature. To add multiple values, use commas to separate values. Set to one or more of the following values: - VIRTIO_SCSI_MULTIQUEUE - WINDOWS - MULTI_IP_SUBNET - UEFI_COMPATIBLE - GVNIC - SEV_CAPABLE - SUSPEND_RESUME_COMPATIBLE - SEV_LIVE_MIGRATABLE - SEV_SNP_CAPABLE - TDX_CAPABLE - IDPF For more information, see Enabling guest operating system features. Known values: BARE_METAL_LINUX_COMPATIBLE, BMSAI_CAPABLE, CCA_CAPABLE, FEATURE_TYPE_UNSPECIFIED, GVNIC, IDPF, MULTI_IP_SUBNET, SECURE_BOOT, SEV_CAPABLE, SEV_LIVE_MIGRATABLE, SEV_LIVE_MIGRATABLE_V2, SEV_SNP_CAPABLE, SNP_SVSM_CAPABLE, SUSPEND_SAFE_FPR, TDX_CAPABLE, UEFI_COMPATIBLE, VIRTIO_SCSI_MULTIQUEUE, WINDOWS.",
  ).nullish(),
});

const AttachedDiskInitializeParamsInput = z.object({
  "architecture": z.string().describe(
    "The architecture of the attached disk. Valid values are arm64 or x86_64. Known values: ARCHITECTURE_UNSPECIFIED, ARM64, X86_64.",
  ).nullish(),
  "description": z.string().describe(
    "An optional description. Provide this property when creating the disk.",
  ).nullish(),
  "diskName": z.string().describe(
    "Specifies the disk name. If not specified, the default is to use the name of the instance. If a disk with the same name already exists in the given region, the existing disk is attached to the new instance and the new disk is not created.",
  ).nullish(),
  "diskSizeGb": z.string().describe(
    "Specifies the size of the disk in base-2 GB. The size must be at least 10 GB. If you specify a sourceImage, which is required for boot disks, the default size is the size of the sourceImage. If you do not specify a sourceImage, the default disk size is 500 GB.",
  ).nullish(),
  "diskType": z.string().describe(
    "Specifies the disk type to use to create the instance. If not specified, the default is pd-standard, specified using the full URL. For example: https://www.googleapis.com/compute/v1/projects/project/zones/zone /diskTypes/pd-standard For a full list of acceptable values, see Persistent disk types. If you specify this field when creating a VM, you can provide either the full or partial URL. For example, the following values are valid: - https://www.googleapis.com/compute/v1/projects/project/zones/zone /diskTypes/diskType - projects/project/zones/zone/diskTypes/diskType - zones/zone/diskTypes/diskType If you specify this field when creating or updating an instance template or all-instances configuration, specify the type of the disk, not the URL. For example: pd-standard.",
  ).nullish(),
  "enableConfidentialCompute": z.boolean().describe(
    "Whether this disk is using confidential compute mode.",
  ).nullish(),
  "labels": z.record(z.string(), z.string().nullable()).describe(
    "Labels to apply to this disk. These can be later modified by the disks.setLabels method. This field is only applicable for persistent disks.",
  ).nullish(),
  "licenses": z.array(z.string()).describe(
    "A list of publicly visible licenses. Reserved for Google's use.",
  ).nullish(),
  "onUpdateAction": z.string().describe(
    "Specifies which action to take on instance update with this disk. Default is to use the existing disk. Known values: RECREATE_DISK, RECREATE_DISK_IF_SOURCE_CHANGED, USE_EXISTING_DISK.",
  ).nullish(),
  "provisionedIops": z.string().describe(
    "Indicates how many IOPS to provision for the disk. This sets the number of I/O operations per second that the disk can handle. Values must be between 10,000 and 120,000. For more details, see the Extreme persistent disk documentation.",
  ).nullish(),
  "provisionedThroughput": z.string().describe(
    "Indicates how much throughput to provision for the disk. This sets the number of throughput mb per second that the disk can handle. Values must greater than or equal to 1.",
  ).nullish(),
  "replicaZones": z.array(z.string()).describe(
    "Required for each regional disk associated with the instance. Specify the URLs of the zones where the disk should be replicated to. You must provide exactly two replica zones, and one zone must be the same as the instance zone.",
  ).nullish(),
  "resourceManagerTags": z.record(z.string(), z.string().nullable()).describe(
    "Resource manager tags to be bound to the disk. Tag keys and values have the same definition as resource manager tags. Keys must be in the format `tagKeys/{tag_key_id}`, and values are in the format `tagValues/456`. The field is ignored (both PUT & PATCH) when empty.",
  ).nullish(),
  "resourcePolicies": z.array(z.string()).describe(
    "Resource policies applied to this disk for automatic snapshot creations. Specified using the full or partial URL. For instance template, specify only the resource policy name.",
  ).nullish(),
  "sourceImage": z.string().describe(
    "The source image to create this disk. When creating a new instance, one of initializeParams.sourceImage or initializeParams.sourceSnapshot or disks.source is required except for local SSD. To create a disk with one of the public operating system images, specify the image by its family name. For example, specify family/debian-9 to use the latest Debian 9 image: projects/debian-cloud/global/images/family/debian-9 Alternatively, use a specific version of a public operating system image: projects/debian-cloud/global/images/debian-9-stretch-vYYYYMMDD To create a disk with a custom image that you created, specify the image name in the following format: global/images/my-custom-image You can also specify a custom image by its image family, which returns the latest version of the image in that family. Replace the image name with family/family-name: global/images/family/my-image-family If the source image is deleted later, this field will not be set.",
  ).nullish(),
  "sourceImageEncryptionKey": CustomerEncryptionKeyInput.describe(
    "The customer-supplied encryption key of the source image. Required if the source image is protected by a customer-supplied encryption key. InstanceTemplate and InstancePropertiesPatch do not store customer-supplied encryption keys, so you cannot create disks for instances in a managed instance group if the source images are encrypted with your own keys.",
  ).nullish(),
  "sourceSnapshot": z.string().describe(
    "The source snapshot to create this disk. When creating a new instance, one of initializeParams.sourceSnapshot or initializeParams.sourceImage or disks.source is required except for local SSD. To create a disk with a snapshot that you created, specify the snapshot name in the following format: global/snapshots/my-backup If the source snapshot is deleted later, this field will not be set.",
  ).nullish(),
  "sourceSnapshotEncryptionKey": CustomerEncryptionKeyInput.describe(
    "The customer-supplied encryption key of the source snapshot.",
  ).nullish(),
});

const FileContentBufferInput = z.object({
  "content": z.string().describe("The raw content in the secure keys file.")
    .nullish(),
  "fileType": z.string().describe(
    "The file type of source file. Known values: BIN, UNDEFINED, X509.",
  ).nullish(),
});

const InitialStateConfigInput = z.object({
  "dbs": z.array(FileContentBufferInput).describe("The Key Database (db).")
    .nullish(),
  "dbxs": z.array(FileContentBufferInput).describe(
    "The forbidden key database (dbx).",
  ).nullish(),
  "keks": z.array(FileContentBufferInput).describe(
    "The Key Exchange Key (KEK).",
  ).nullish(),
  "pk": FileContentBufferInput.describe("The Platform Key (PK).").nullish(),
});

const AttachedDiskInput = z.object({
  "architecture": z.string().describe(
    "[Output Only] The architecture of the attached disk. Valid values are ARM64 or X86_64. Known values: ARCHITECTURE_UNSPECIFIED, ARM64, X86_64.",
  ).nullish(),
  "autoDelete": z.boolean().describe(
    "Specifies whether the disk will be auto-deleted when the instance is deleted (but not when the disk is detached from the instance).",
  ).nullish(),
  "boot": z.boolean().describe(
    "Indicates that this is a boot disk. The virtual machine will use the first partition of the disk for its root filesystem.",
  ).nullish(),
  "deviceName": z.string().describe(
    "Specifies a unique device name of your choice that is reflected into the /dev/disk/by-id/google-* tree of a Linux operating system running within the instance. This name can be used to reference the device for mounting, resizing, and so on, from within the instance. If not specified, the server chooses a default device name to apply to this disk, in the form persistent-disk-x, where x is a number assigned by Google Compute Engine. This field is only applicable for persistent disks.",
  ).nullish(),
  "diskEncryptionKey": CustomerEncryptionKeyInput.describe(
    "Encrypts or decrypts a disk using a customer-supplied encryption key. If you are creating a new disk, this field encrypts the new disk using an encryption key that you provide. If you are attaching an existing disk that is already encrypted, this field decrypts the disk using the customer-supplied encryption key. If you encrypt a disk using a customer-supplied key, you must provide the same key again when you attempt to use this resource at a later time. For example, you must provide the key when you create a snapshot or an image from the disk or when you attach the disk to a virtual machine instance. If you do not provide an encryption key, then the disk will be encrypted using an automatically generated key and you do not need to provide a key to use the disk later. Instance templates do not store customer-supplied encryption keys, so you cannot use your own keys to encrypt disks in a managed instance group.",
  ).nullish(),
  "diskSizeGb": z.string().describe("The size of the disk in GB.").nullish(),
  "forceAttach": z.boolean().describe(
    "[Input Only] Whether to force attach the regional disk even if it's currently attached to another instance. If you try to force attach a zonal disk to an instance, you will receive an error.",
  ).nullish(),
  "guestOsFeatures": z.array(GuestOsFeatureInput).describe(
    "A list of features to enable on the guest operating system. Applicable only for bootable images. Read Enabling guest operating system features to see a list of available options.",
  ).nullish(),
  "index": z.number().int().describe(
    "[Output Only] A zero-based index to this disk, where 0 is reserved for the boot disk. If you have many disks attached to an instance, each disk would have a unique index number.",
  ).nullish(),
  "initializeParams": AttachedDiskInitializeParamsInput.describe(
    "[Input Only] Specifies the parameters for a new disk that will be created alongside the new instance. Use initialization parameters to create boot disks or local SSDs attached to the new instance. This property is mutually exclusive with the source property; you can only define one or the other, but not both.",
  ).nullish(),
  "interface": z.string().describe(
    "Specifies the disk interface to use for attaching this disk, which is either SCSI or NVME. For most machine types, the default is SCSI. Local SSDs can use either NVME or SCSI. In certain configurations, persistent disks can use NVMe. For more information, see About persistent disks. Known values: NVME, SCSI.",
  ).nullish(),
  "kind": z.string().describe(
    "[Output Only] Type of the resource. Always compute#attachedDisk for attached disks.",
  ).nullish(),
  "licenses": z.array(z.string()).describe(
    "[Output Only] Any valid publicly visible licenses.",
  ).nullish(),
  "mode": z.string().describe(
    "The mode in which to attach this disk, either READ_WRITE or READ_ONLY. If not specified, the default is to attach the disk in READ_WRITE mode. Known values: READ_ONLY, READ_WRITE.",
  ).nullish(),
  "savedState": z.string().describe(
    "For LocalSSD disks on VM Instances in STOPPED or SUSPENDED state, this field is set to PRESERVED if the LocalSSD data has been saved to a persistent location by customer request. (see the discard_local_ssd option on Stop/Suspend). Read-only in the api. Known values: DISK_SAVED_STATE_UNSPECIFIED, PRESERVED.",
  ).nullish(),
  "shieldedInstanceInitialState": InitialStateConfigInput.describe(
    "[Output Only] shielded vm initial state stored on disk",
  ).nullish(),
  "source": z.string().describe(
    "Specifies a valid partial or full URL to an existing Persistent Disk resource. When creating a new instance, one of initializeParams.sourceImage or initializeParams.sourceSnapshot or disks.source is required except for local SSD. If desired, you can also attach existing non-root persistent disks using this property. This field is only applicable for persistent disks. Note that for InstanceTemplate, specify the disk name for zonal disk, and the URL for regional disk.",
  ).nullish(),
  "type": z.string().describe(
    "Specifies the type of the disk, either SCRATCH or PERSISTENT. If not specified, the default is PERSISTENT. Known values: PERSISTENT, SCRATCH.",
  ).nullish(),
});

const DisplayDeviceInput = z.object({
  "enableDisplay": z.boolean().describe(
    "Defines whether the instance has Display enabled.",
  ).nullish(),
});

const AcceleratorConfigInput = z.object({
  "acceleratorCount": z.number().int().describe(
    "The number of the guest accelerator cards exposed to this instance.",
  ).nullish(),
  "acceleratorType": z.string().describe(
    "Full or partial URL of the accelerator type resource to attach to this instance. For example: projects/my-project/zones/us-central1-c/acceleratorTypes/nvidia-tesla-p100 If you are creating an instance template, specify only the accelerator name. See GPUs on Compute Engine for a full list of accelerator types.",
  ).nullish(),
});

const MetadataInput = z.object({
  "fingerprint": z.string().describe(
    "Specifies a fingerprint for this request, which is essentially a hash of the metadata's contents and used for optimistic locking. The fingerprint is initially generated by Compute Engine and changes after every request to modify or update metadata. You must always provide an up-to-date fingerprint hash in order to update or change metadata, otherwise the request will fail with error 412 conditionNotMet. To see the latest fingerprint, make a get() request to retrieve the resource.",
  ).nullish(),
  "items": z.array(z.object({
    "key": z.string().nullish(),
    "value": z.string().nullish(),
  })).describe(
    "Array of key/value pairs. The total size of all keys and values must be less than 512 KB.",
  ).nullish(),
  "kind": z.string().describe(
    "[Output Only] Type of the resource. Always compute#metadata for metadata.",
  ).nullish(),
});

const AccessConfigInput = z.object({
  "externalIpv6": z.string().describe(
    "Applies to ipv6AccessConfigs only. The first IPv6 address of the external IPv6 range associated with this instance, prefix length is stored in externalIpv6PrefixLength in ipv6AccessConfig. To use a static external IP address, it must be unused and in the same region as the instance's zone. If not specified, Google Cloud will automatically assign an external IPv6 address from the instance's subnetwork.",
  ).nullish(),
  "externalIpv6PrefixLength": z.number().int().describe(
    "Applies to ipv6AccessConfigs only. The prefix length of the external IPv6 range.",
  ).nullish(),
  "kind": z.string().describe(
    "[Output Only] Type of the resource. Always compute#accessConfig for access configs.",
  ).nullish(),
  "name": z.string().describe(
    "The name of this access configuration. In accessConfigs (IPv4), the default and recommended name is External NAT, but you can use any arbitrary string, such as My external IP or Network Access. In ipv6AccessConfigs, the recommend name is External IPv6.",
  ).nullish(),
  "natIP": z.string().describe(
    "Applies to accessConfigs (IPv4) only. An external IP address associated with this instance. Specify an unused static external IP address available to the project or leave this field undefined to use an IP from a shared ephemeral IP address pool. If you specify a static external IP address, it must live in the same region as the zone of the instance.",
  ).nullish(),
  "networkTier": z.string().describe(
    "This signifies the networking tier used for configuring this access configuration and can only take the following values: PREMIUM, STANDARD. If an AccessConfig is specified without a valid external IP address, an ephemeral IP will be created with this networkTier. If an AccessConfig with a valid external IP address is specified, it must match that of the networkTier associated with the Address resource owning that IP. Known values: FIXED_STANDARD, PREMIUM, STANDARD, STANDARD_OVERRIDES_FIXED_STANDARD.",
  ).nullish(),
  "publicPtrDomainName": z.string().describe(
    "The DNS domain name for the public PTR record. You can set this field only if the `setPublicPtr` field is enabled in accessConfig. If this field is unspecified in ipv6AccessConfig, a default PTR record will be createc for first IP in associated external IPv6 range.",
  ).nullish(),
  "securityPolicy": z.string().describe(
    "[Output Only] The resource URL for the security policy associated with this access config.",
  ).nullish(),
  "setPublicPtr": z.boolean().describe(
    "Specifies whether a public DNS 'PTR' record should be created to map the external IP address of the instance to a DNS domain name. This field is not used in ipv6AccessConfig. A default PTR record will be created if the VM has external IPv6 range associated.",
  ).nullish(),
  "type": z.string().describe(
    "The type of configuration. In accessConfigs (IPv4), the default and only option is ONE_TO_ONE_NAT. In ipv6AccessConfigs, the default and only option is DIRECT_IPV6. Known values: DIRECT_IPV6, ONE_TO_ONE_NAT.",
  ).nullish(),
});

const AliasIpRangeInput = z.object({
  "ipCidrRange": z.string().describe(
    "The IP alias ranges to allocate for this interface. This IP CIDR range must belong to the specified subnetwork and cannot contain IP addresses reserved by system or used by other network interfaces. This range may be a single IP address (such as 10.2.3.4), a netmask (such as /24) or a CIDR-formatted string (such as 10.1.2.0/24).",
  ).nullish(),
  "subnetworkRangeName": z.string().describe(
    "The name of a subnetwork secondary IP range from which to allocate an IP alias range. If not specified, the primary range of the subnetwork is used.",
  ).nullish(),
});

const NetworkInterfaceInput = z.object({
  "accessConfigs": z.array(AccessConfigInput).describe(
    "An array of configurations for this interface. Currently, only one access config, ONE_TO_ONE_NAT, is supported. If there are no accessConfigs specified, then this instance will have no external internet access.",
  ).nullish(),
  "aliasIpRanges": z.array(AliasIpRangeInput).describe(
    "An array of alias IP ranges for this network interface. You can only specify this field for network interfaces in VPC networks.",
  ).nullish(),
  "fingerprint": z.string().describe(
    "Fingerprint hash of contents stored in this network interface. This field will be ignored when inserting an Instance or adding a NetworkInterface. An up-to-date fingerprint must be provided in order to update the NetworkInterface. The request will fail with error 400 Bad Request if the fingerprint is not provided, or 412 Precondition Failed if the fingerprint is out of date.",
  ).nullish(),
  "internalIpv6PrefixLength": z.number().int().describe(
    "The prefix length of the primary internal IPv6 range.",
  ).nullish(),
  "ipv6AccessConfigs": z.array(AccessConfigInput).describe(
    "An array of IPv6 access configurations for this interface. Currently, only one IPv6 access config, DIRECT_IPV6, is supported. If there is no ipv6AccessConfig specified, then this instance will have no external IPv6 Internet access.",
  ).nullish(),
  "ipv6AccessType": z.string().describe(
    "[Output Only] One of EXTERNAL, INTERNAL to indicate whether the IP can be accessed from the Internet. This field is always inherited from its subnetwork. Valid only if stackType is IPV4_IPV6. Known values: EXTERNAL, INTERNAL.",
  ).nullish(),
  "ipv6Address": z.string().describe(
    "An IPv6 internal network address for this network interface. To use a static internal IP address, it must be unused and in the same region as the instance's zone. If not specified, Google Cloud will automatically assign an internal IPv6 address from the instance's subnetwork.",
  ).nullish(),
  "kind": z.string().describe(
    "[Output Only] Type of the resource. Always compute#networkInterface for network interfaces.",
  ).nullish(),
  "name": z.string().describe(
    "[Output Only] The name of the network interface, which is generated by the server. For a VM, the network interface uses the nicN naming format. Where N is a value between 0 and 7. The default interface value is nic0.",
  ).nullish(),
  "network": z.string().describe(
    "URL of the VPC network resource for this instance. When creating an instance, if neither the network nor the subnetwork is specified, the default network global/networks/default is used. If the selected project doesn't have the default network, you must specify a network or subnet. If the network is not specified but the subnetwork is specified, the network is inferred. If you specify this property, you can specify the network as a full or partial URL. For example, the following are all valid URLs: - https://www.googleapis.com/compute/v1/projects/project/global/networks/ network - projects/project/global/networks/network - global/networks/default",
  ).nullish(),
  "networkAttachment": z.string().describe(
    "The URL of the network attachment that this interface should connect to in the following format: projects/{project_number}/regions/{region_name}/networkAttachments/{network_attachment_name}.",
  ).nullish(),
  "networkIP": z.string().describe(
    "An IPv4 internal IP address to assign to the instance for this network interface. If not specified by the user, an unused internal IP is assigned by the system.",
  ).nullish(),
  "nicType": z.string().describe(
    "The type of vNIC to be used on this interface. This may be gVNIC or VirtioNet. Known values: GVNIC, IDPF, IRDMA, MRDMA, UNSPECIFIED_NIC_TYPE, VIRTIO_NET.",
  ).nullish(),
  "queueCount": z.number().int().describe(
    "The networking queue count that's specified by users for the network interface. Both Rx and Tx queues will be set to this number. It'll be empty if not specified by the users.",
  ).nullish(),
  "stackType": z.string().describe(
    "The stack type for this network interface. To assign only IPv4 addresses, use IPV4_ONLY. To assign both IPv4 and IPv6 addresses, use IPV4_IPV6. If not specified, IPV4_ONLY is used. This field can be both set at instance creation and update network interface operations. Known values: IPV4_IPV6, IPV4_ONLY, IPV6_ONLY.",
  ).nullish(),
  "subnetwork": z.string().describe(
    "The URL of the Subnetwork resource for this instance. If the network resource is in legacy mode, do not specify this field. If the network is in auto subnet mode, specifying the subnetwork is optional. If the network is in custom subnet mode, specifying the subnetwork is required. If you specify this field, you can specify the subnetwork as a full or partial URL. For example, the following are all valid URLs: - https://www.googleapis.com/compute/v1/projects/project/regions/region /subnetworks/subnetwork - regions/region/subnetworks/subnetwork",
  ).nullish(),
});

const NetworkPerformanceConfigInput = z.object({
  "totalEgressBandwidthTier": z.string().describe(
    "Total Egress Bandwidth Tier. Known values: DEFAULT, TIER_1.",
  ).nullish(),
});

const InstanceParamsInput = z.object({
  "resourceManagerTags": z.record(z.string(), z.string().nullable()).describe(
    "Resource manager tags to be bound to the instance. Tag keys and values have the same definition as resource manager tags. Keys must be in the format `tagKeys/{tag_key_id}`, and values are in the format `tagValues/456`. The field is ignored (both PUT & PATCH) when empty.",
  ).nullish(),
});

const ReservationAffinityInput = z.object({
  "consumeReservationType": z.string().describe(
    "Specifies the type of reservation from which this instance can consume resources: ANY_RESERVATION (default), SPECIFIC_RESERVATION, or NO_RESERVATION. See Consuming reserved instances for examples. Known values: ANY_RESERVATION, NO_RESERVATION, SPECIFIC_RESERVATION, UNSPECIFIED.",
  ).nullish(),
  "key": z.string().describe(
    "Corresponds to the label key of a reservation resource. To target a SPECIFIC_RESERVATION by name, specify googleapis.com/reservation-name as the key and specify the name of your reservation as its value.",
  ).nullish(),
  "values": z.array(z.string()).describe(
    'Corresponds to the label values of a reservation resource. This can be either a name to a reservation in the same project or "projects/different-project/reservations/some-reservation-name" to target a shared reservation in the same zone but in a different project.',
  ).nullish(),
});

const UpcomingMaintenanceInput = z.object({
  "canReschedule": z.boolean().describe(
    "Indicates if the maintenance can be customer triggered.",
  ).nullish(),
  "latestWindowStartTime": z.string().describe(
    "The latest time for the planned maintenance window to start. This timestamp value is in RFC3339 text format.",
  ).nullish(),
  "maintenanceStatus": z.string().describe(
    "Maintenance Status. Known values: ONGOING, PENDING, UNKNOWN.",
  ).nullish(),
  "type": z.string().describe(
    "Defines the type of maintenance. Known values: MULTIPLE, SCHEDULED, UNKNOWN_TYPE, UNSCHEDULED.",
  ).nullish(),
  "windowEndTime": z.string().describe(
    "The time by which the maintenance disruption will be completed. This timestamp value is in RFC3339 text format.",
  ).nullish(),
  "windowStartTime": z.string().describe(
    "The current start time of the maintenance window. This timestamp value is in RFC3339 text format.",
  ).nullish(),
});

const ResourceStatusInput = z.object({
  "physicalHost": z.string().describe(
    "[Output Only] An opaque ID of the host on which the VM is running.",
  ).nullish(),
  "upcomingMaintenance": UpcomingMaintenanceInput.describe(
    "Upcoming Maintenance.",
  ).nullish(),
});

const DurationInput = z.object({
  "nanos": z.number().int().describe(
    "Span of time that's a fraction of a second at nanosecond resolution. Durations less than one second are represented with a 0 `seconds` field and a positive `nanos` field. Must be from 0 to 999,999,999 inclusive.",
  ).nullish(),
  "seconds": z.string().describe(
    "Span of time at a resolution of a second. Must be from 0 to 315,576,000,000 inclusive. Note: these bounds are computed from: 60 sec/min * 60 min/hr * 24 hr/day * 365.25 days/year * 10000 years",
  ).nullish(),
});

const SchedulingNodeAffinityInput = z.object({
  "key": z.string().describe("Corresponds to the label key of Node resource.")
    .nullish(),
  "operator": z.string().describe(
    "Defines the operation of node selection. Valid operators are IN for affinity and NOT_IN for anti-affinity. Known values: IN, NOT_IN, OPERATOR_UNSPECIFIED.",
  ).nullish(),
  "values": z.array(z.string()).describe(
    "Corresponds to the label values of Node resource.",
  ).nullish(),
});

const SchedulingInput = z.object({
  "automaticRestart": z.boolean().describe(
    "Specifies whether the instance should be automatically restarted if it is terminated by Compute Engine (not terminated by a user). You can only set the automatic restart option for standard instances. Preemptible instances cannot be automatically restarted. By default, this is set to true so an instance is automatically restarted if it is terminated by Compute Engine.",
  ).nullish(),
  "instanceTerminationAction": z.string().describe(
    "Specifies the termination action for the instance. Known values: DELETE, INSTANCE_TERMINATION_ACTION_UNSPECIFIED, STOP.",
  ).nullish(),
  "localSsdRecoveryTimeout": DurationInput.describe(
    "Specifies the maximum amount of time a Local Ssd Vm should wait while recovery of the Local Ssd state is attempted. Its value should be in between 0 and 168 hours with hour granularity and the default value being 1 hour.",
  ).nullish(),
  "locationHint": z.string().describe(
    "An opaque location hint used to place the instance close to other resources. This field is for use by internal tools that use the public API.",
  ).nullish(),
  "minNodeCpus": z.number().int().describe(
    "The minimum number of virtual CPUs this instance will consume when running on a sole-tenant node.",
  ).nullish(),
  "nodeAffinities": z.array(SchedulingNodeAffinityInput).describe(
    "A set of node affinity and anti-affinity configurations. Refer to Configuring node affinity for more information. Overrides reservationAffinity.",
  ).nullish(),
  "onHostMaintenance": z.string().describe(
    "Defines the maintenance behavior for this instance. For standard instances, the default behavior is MIGRATE. For preemptible instances, the default and only possible behavior is TERMINATE. For more information, see Set VM host maintenance policy. Known values: MIGRATE, TERMINATE.",
  ).nullish(),
  "preemptible": z.boolean().describe(
    "Defines whether the instance is preemptible. This can only be set during instance creation or while the instance is stopped and therefore, in a `TERMINATED` state. See Instance Life Cycle for more information on the possible instance states.",
  ).nullish(),
  "provisioningModel": z.string().describe(
    "Specifies the provisioning model of the instance. Known values: FLEX_START, RESERVATION_BOUND, SPOT, STANDARD.",
  ).nullish(),
});

const ServiceAccountInput = z.object({
  "email": z.string().describe("Email address of the service account.")
    .nullish(),
  "scopes": z.array(z.string()).describe(
    "The list of scopes to be made available for this service account.",
  ).nullish(),
});

const ShieldedInstanceConfigInput = z.object({
  "enableIntegrityMonitoring": z.boolean().describe(
    "Defines whether the instance has integrity monitoring enabled. Enabled by default.",
  ).nullish(),
  "enableSecureBoot": z.boolean().describe(
    "Defines whether the instance has Secure Boot enabled. Disabled by default.",
  ).nullish(),
  "enableVtpm": z.boolean().describe(
    "Defines whether the instance has the vTPM enabled. Enabled by default.",
  ).nullish(),
});

const ShieldedInstanceIntegrityPolicyInput = z.object({
  "updateAutoLearnPolicy": z.boolean().describe(
    "Updates the integrity policy baseline using the measurements from the VM instance's most recent boot.",
  ).nullish(),
});

const TagsInput = z.object({
  "fingerprint": z.string().describe(
    "Specifies a fingerprint for this request, which is essentially a hash of the tags' contents and used for optimistic locking. The fingerprint is initially generated by Compute Engine and changes after every request to modify or update tags. You must always provide an up-to-date fingerprint hash in order to update or change tags. To see the latest fingerprint, make get() request to the instance.",
  ).nullish(),
  "items": z.array(z.string()).describe(
    "An array of tags. Each tag must be 1-63 characters long, and comply with RFC1035.",
  ).nullish(),
});

const GcpComputeInstancePropertiesInput = z.object({
  "advancedMachineFeatures": AdvancedMachineFeaturesInput.describe(
    "Controls for advanced machine-related behavior features.",
  ).nullish(),
  "canIpForward": z.boolean().describe(
    "Allows this instance to send and receive packets with non-matching destination or source IPs. This is required if you plan to use this instance to forward routes. For more information, see Enabling IP Forwarding .",
  ).nullish(),
  "confidentialInstanceConfig": ConfidentialInstanceConfigInput.describe(
    "Confidential Instance Config.",
  ).nullish(),
  "cpuPlatform": z.string().describe(
    "[Output Only] The CPU platform used by this instance.",
  ).nullish(),
  "creationTimestamp": z.string().describe(
    "[Output Only] Creation timestamp in RFC3339 text format.",
  ).nullish(),
  "deletionProtection": z.boolean().describe(
    "Whether the resource should be protected against deletion.",
  ).nullish(),
  "description": z.string().describe(
    "An optional description of this resource. Provide this property when you create the resource.",
  ).nullish(),
  "disks": z.array(AttachedDiskInput).describe(
    "Array of disks associated with this instance. Persistent disks must be created before you can assign them.",
  ).nullish(),
  "displayDevice": DisplayDeviceInput.describe(
    "Enables display device for the instance.",
  ).nullish(),
  "fingerprint": z.string().describe(
    "Specifies a fingerprint for this resource, which is essentially a hash of the instance's contents and used for optimistic locking. The fingerprint is initially generated by Compute Engine and changes after every request to modify or update the instance. You must always provide an up-to-date fingerprint hash in order to update the instance. To see the latest fingerprint, make get() request to the instance.",
  ).nullish(),
  "guestAccelerators": z.array(AcceleratorConfigInput).describe(
    "A list of the type and count of accelerator cards attached to the instance.",
  ).nullish(),
  "hostname": z.string().describe(
    "Specifies the hostname of the instance. The specified hostname must be RFC1035 compliant. If hostname is not specified, the default hostname is [INSTANCE_NAME].c.[PROJECT_ID].internal when using the global DNS, and [INSTANCE_NAME].[ZONE].c.[PROJECT_ID].internal when using zonal DNS.",
  ).nullish(),
  "id": z.string().describe(
    "[Output Only] The unique identifier for the resource. This identifier is defined by the server.",
  ).nullish(),
  "instanceEncryptionKey": CustomerEncryptionKeyInput.describe(
    "Encrypts suspended data for an instance with a customer-managed encryption key. If you are creating a new instance, this field will encrypt the local SSD and in-memory contents of the instance during the suspend operation. If you do not provide an encryption key when creating the instance, then the local SSD and in-memory contents will be encrypted using an automatically generated key during the suspend operation.",
  ).nullish(),
  "keyRevocationActionType": z.string().describe(
    'KeyRevocationActionType of the instance. Supported options are "STOP" and "NONE". The default value is "NONE" if it is not specified. Known values: KEY_REVOCATION_ACTION_TYPE_UNSPECIFIED, NONE, STOP.',
  ).nullish(),
  "kind": z.string().describe(
    "[Output Only] Type of the resource. Always compute#instance for instances.",
  ).nullish(),
  "labelFingerprint": z.string().describe(
    "A fingerprint for this request, which is essentially a hash of the label's contents and used for optimistic locking. The fingerprint is initially generated by Compute Engine and changes after every request to modify or update labels. You must always provide an up-to-date fingerprint hash in order to update or change labels. To see the latest fingerprint, make get() request to the instance.",
  ).nullish(),
  "labels": z.record(z.string(), z.string().nullable()).describe(
    "Labels to apply to this instance. These can be later modified by the setLabels method.",
  ).nullish(),
  "lastStartTimestamp": z.string().describe(
    "[Output Only] Last start timestamp in RFC3339 text format.",
  ).nullish(),
  "lastStopTimestamp": z.string().describe(
    "[Output Only] Last stop timestamp in RFC3339 text format.",
  ).nullish(),
  "lastSuspendedTimestamp": z.string().describe(
    "[Output Only] Last suspended timestamp in RFC3339 text format.",
  ).nullish(),
  "machineType": z.string().describe(
    "Full or partial URL of the machine type resource to use for this instance, in the format: zones/zone/machineTypes/machine-type. This is provided by the client when the instance is created. For example, the following is a valid partial url to a predefined machine type: zones/us-central1-f/machineTypes/n1-standard-1 To create a custom machine type, provide a URL to a machine type in the following format, where CPUS is 1 or an even number up to 32 (2, 4, 6, ... 24, etc), and MEMORY is the total memory for this instance. Memory must be a multiple of 256 MB and must be supplied in MB (e.g. 5 GB of memory is 5120 MB): zones/zone/machineTypes/custom-CPUS-MEMORY For example: zones/us-central1-f/machineTypes/custom-4-5120 For a full list of restrictions, read the Specifications for custom machine types.",
  ).nullish(),
  "metadata": MetadataInput.describe(
    "The metadata key/value pairs assigned to this instance. This includes custom metadata and predefined keys.",
  ).nullish(),
  "minCpuPlatform": z.string().describe(
    'Specifies a minimum CPU platform for the VM instance. Applicable values are the friendly names of CPU platforms, such as minCpuPlatform: "Intel Haswell" or minCpuPlatform: "Intel Sandy Bridge".',
  ).nullish(),
  "name": z.string().describe(
    "The name of the resource, provided by the client when initially creating the resource. The resource name must be 1-63 characters long, and comply with RFC1035. Specifically, the name must be 1-63 characters long and match the regular expression `[a-z]([-a-z0-9]*[a-z0-9])?` which means the first character must be a lowercase letter, and all following characters must be a dash, lowercase letter, or digit, except the last character, which cannot be a dash.",
  ).nullish(),
  "networkInterfaces": z.array(NetworkInterfaceInput).describe(
    "An array of network configurations for this instance. These specify how interfaces are configured to interact with other network services, such as connecting to the internet. Multiple interfaces are supported per instance.",
  ).nullish(),
  "networkPerformanceConfig": NetworkPerformanceConfigInput.describe(
    "The network performance configuration for the instance.",
  ).nullish(),
  "params": InstanceParamsInput.describe(
    "Input only. [Input Only] Additional params passed with the request, but not persisted as part of resource payload.",
  ).nullish(),
  "privateIpv6GoogleAccess": z.string().describe(
    "The private IPv6 google access type for the VM. If not specified, use INHERIT_FROM_SUBNETWORK as default. Known values: ENABLE_BIDIRECTIONAL_ACCESS_TO_GOOGLE, ENABLE_OUTBOUND_VM_ACCESS_TO_GOOGLE, INHERIT_FROM_SUBNETWORK.",
  ).nullish(),
  "reservationAffinity": ReservationAffinityInput.describe(
    "Specifies the reservations that this instance can consume from.",
  ).nullish(),
  "resourcePolicies": z.array(z.string()).describe(
    "Resource policies applied to this instance.",
  ).nullish(),
  "resourceStatus": ResourceStatusInput.describe(
    "[Output Only] Specifies values set for instance attributes as compared to the values requested by user in the corresponding input only field.",
  ).nullish(),
  "satisfiesPzi": z.boolean().describe("[Output Only] Reserved for future use.")
    .nullish(),
  "satisfiesPzs": z.boolean().describe("[Output Only] Reserved for future use.")
    .nullish(),
  "scheduling": SchedulingInput.describe(
    "Sets the scheduling options for this instance.",
  ).nullish(),
  "selfLink": z.string().describe(
    "[Output Only] Server-defined URL for this resource.",
  ).nullish(),
  "serviceAccounts": z.array(ServiceAccountInput).describe(
    "A list of service accounts, with their specified scopes, authorized for this instance. Only one service account per VM instance is supported. Service accounts generate access tokens that can be accessed through the metadata server and used to authenticate applications on the instance. See Service Accounts for more information.",
  ).nullish(),
  "shieldedInstanceConfig": ShieldedInstanceConfigInput.describe(
    "Shielded Instance Config.",
  ).nullish(),
  "shieldedInstanceIntegrityPolicy": ShieldedInstanceIntegrityPolicyInput
    .describe("ShieldedInstance Integrity Policy.").nullish(),
  "sourceMachineImage": z.string().describe("Source machine image").nullish(),
  "sourceMachineImageEncryptionKey": CustomerEncryptionKeyInput.describe(
    "Source machine image encryption key when creating an instance from a machine image.",
  ).nullish(),
  "startRestricted": z.boolean().describe(
    "[Output Only] Whether a VM has been restricted for start because Compute Engine has detected suspicious activity.",
  ).nullish(),
  "status": z.string().describe(
    "[Output Only] The status of the instance. One of the following values: PROVISIONING, STAGING, RUNNING, STOPPING, SUSPENDING, SUSPENDED, REPAIRING, and TERMINATED. For more information about the status of the instance, see Instance life cycle. Known values: DEPROVISIONING, PENDING, PENDING_STOP, PROVISIONING, REPAIRING, RUNNING, STAGING, STOPPED, STOPPING, SUSPENDED, SUSPENDING, TERMINATED.",
  ).nullish(),
  "statusMessage": z.string().describe(
    "[Output Only] An optional, human-readable explanation of the status.",
  ).nullish(),
  "tags": TagsInput.describe(
    "Tags to apply to this instance. Tags are used to identify valid sources or targets for network firewalls and are specified by the client during instance creation. The tags can be later modified by the setTags method. Each tag within the list must comply with RFC1035. Multiple tags can be specified via the 'tags.items' field.",
  ).nullish(),
  "zone": z.string().describe(
    "[Output Only] URL of the zone where the instance resides. You must specify this field as part of the HTTP request URL. It is not settable as a field in the request body.",
  ).nullish(),
});

const InstancePropertiesInput = z.object({
  "gcpProperties": GcpComputeInstancePropertiesInput.describe("GCP Properties")
    .nullish(),
  "publicCloudConnectorsResourceId": z.string().describe(
    "Public Cloud Connectors Resource ID",
  ).nullish(),
  "gcpProjectNumber": z.string().describe("GCP Project Number").nullish(),
  "gcpProjectId": z.string().describe("GCP Project Id").nullish(),
  "resourceName": z.string().describe(
    "Fully qualified resource name of the GCP resource",
  ).nullish(),
  "publicCloudResourceName": z.string().describe("Public Cloud Resource Name")
    .nullish(),
  "gcpSourceSchema": z.string().describe("GCP Source Schema").nullish(),
  "gcpRegion": z.string().describe("GCP Region").nullish(),
  "gcpTags": z.record(z.string(), z.string().nullable()).describe("GCP Tags")
    .nullish(),
});

const AdvancedMachineFeaturesCreate: z.ZodType = z.object({
  "enableNestedVirtualization": z.boolean().nullish(),
  "enableUefiNetworking": z.boolean().nullish(),
  "threadsPerCore": z.number().int().nullish(),
  "visibleCoreCount": z.number().int().nullish(),
});

const ConfidentialInstanceConfigCreate: z.ZodType = z.object({
  "enableConfidentialCompute": z.boolean().nullish(),
});

const CustomerEncryptionKeyCreate: z.ZodType = z.object({
  "kmsKeyName": z.string().nullish(),
  "kmsKeyServiceAccount": z.string().nullish(),
  "rawKey": z.string().nullish(),
  "rsaEncryptedKey": z.string().nullish(),
  "sha256": z.string().nullish(),
});

const GuestOsFeatureCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
});

const AttachedDiskInitializeParamsCreate: z.ZodType = z.object({
  "architecture": z.string().nullish(),
  "description": z.string().nullish(),
  "diskName": z.string().nullish(),
  "diskSizeGb": z.string().nullish(),
  "diskType": z.string().nullish(),
  "enableConfidentialCompute": z.boolean().nullish(),
  "labels": z.record(z.string(), z.string().nullable()).nullish(),
  "licenses": z.array(z.string()).nullish(),
  "onUpdateAction": z.string().nullish(),
  "provisionedIops": z.string().nullish(),
  "provisionedThroughput": z.string().nullish(),
  "replicaZones": z.array(z.string()).nullish(),
  "resourceManagerTags": z.record(z.string(), z.string().nullable()).nullish(),
  "resourcePolicies": z.array(z.string()).nullish(),
  "sourceImage": z.string().nullish(),
  "sourceImageEncryptionKey": CustomerEncryptionKeyCreate.nullish(),
  "sourceSnapshot": z.string().nullish(),
  "sourceSnapshotEncryptionKey": CustomerEncryptionKeyCreate.nullish(),
});

const FileContentBufferCreate: z.ZodType = z.object({
  "content": z.string().nullish(),
  "fileType": z.string().nullish(),
});

const InitialStateConfigCreate: z.ZodType = z.object({
  "dbs": z.array(FileContentBufferCreate).nullish(),
  "dbxs": z.array(FileContentBufferCreate).nullish(),
  "keks": z.array(FileContentBufferCreate).nullish(),
  "pk": FileContentBufferCreate.nullish(),
});

const AttachedDiskCreate: z.ZodType = z.object({
  "architecture": z.string().nullish(),
  "autoDelete": z.boolean().nullish(),
  "boot": z.boolean().nullish(),
  "deviceName": z.string().nullish(),
  "diskEncryptionKey": CustomerEncryptionKeyCreate.nullish(),
  "diskSizeGb": z.string().nullish(),
  "forceAttach": z.boolean().nullish(),
  "guestOsFeatures": z.array(GuestOsFeatureCreate).nullish(),
  "index": z.number().int().nullish(),
  "initializeParams": AttachedDiskInitializeParamsCreate.nullish(),
  "interface": z.string().nullish(),
  "kind": z.string().nullish(),
  "licenses": z.array(z.string()).nullish(),
  "mode": z.string().nullish(),
  "savedState": z.string().nullish(),
  "shieldedInstanceInitialState": InitialStateConfigCreate.nullish(),
  "source": z.string().nullish(),
  "type": z.string().nullish(),
});

const DisplayDeviceCreate: z.ZodType = z.object({
  "enableDisplay": z.boolean().nullish(),
});

const AcceleratorConfigCreate: z.ZodType = z.object({
  "acceleratorCount": z.number().int().nullish(),
  "acceleratorType": z.string().nullish(),
});

const MetadataCreate: z.ZodType = z.object({
  "fingerprint": z.string().nullish(),
  "items": z.array(z.object({
    "key": z.string().nullish(),
    "value": z.string().nullish(),
  })).nullish(),
  "kind": z.string().nullish(),
});

const AccessConfigCreate: z.ZodType = z.object({
  "externalIpv6": z.string().nullish(),
  "externalIpv6PrefixLength": z.number().int().nullish(),
  "kind": z.string().nullish(),
  "name": z.string().nullish(),
  "natIP": z.string().nullish(),
  "networkTier": z.string().nullish(),
  "publicPtrDomainName": z.string().nullish(),
  "securityPolicy": z.string().nullish(),
  "setPublicPtr": z.boolean().nullish(),
  "type": z.string().nullish(),
});

const AliasIpRangeCreate: z.ZodType = z.object({
  "ipCidrRange": z.string().nullish(),
  "subnetworkRangeName": z.string().nullish(),
});

const NetworkInterfaceCreate: z.ZodType = z.object({
  "accessConfigs": z.array(AccessConfigCreate).nullish(),
  "aliasIpRanges": z.array(AliasIpRangeCreate).nullish(),
  "fingerprint": z.string().nullish(),
  "internalIpv6PrefixLength": z.number().int().nullish(),
  "ipv6AccessConfigs": z.array(AccessConfigCreate).nullish(),
  "ipv6AccessType": z.string().nullish(),
  "ipv6Address": z.string().nullish(),
  "kind": z.string().nullish(),
  "name": z.string().nullish(),
  "network": z.string().nullish(),
  "networkAttachment": z.string().nullish(),
  "networkIP": z.string().nullish(),
  "nicType": z.string().nullish(),
  "queueCount": z.number().int().nullish(),
  "stackType": z.string().nullish(),
  "subnetwork": z.string().nullish(),
});

const NetworkPerformanceConfigCreate: z.ZodType = z.object({
  "totalEgressBandwidthTier": z.string().nullish(),
});

const InstanceParamsCreate: z.ZodType = z.object({
  "resourceManagerTags": z.record(z.string(), z.string().nullable()).nullish(),
});

const ReservationAffinityCreate: z.ZodType = z.object({
  "consumeReservationType": z.string().nullish(),
  "key": z.string().nullish(),
  "values": z.array(z.string()).nullish(),
});

const UpcomingMaintenanceCreate: z.ZodType = z.object({
  "canReschedule": z.boolean().nullish(),
  "latestWindowStartTime": z.string().nullish(),
  "maintenanceStatus": z.string().nullish(),
  "type": z.string().nullish(),
  "windowEndTime": z.string().nullish(),
  "windowStartTime": z.string().nullish(),
});

const ResourceStatusCreate: z.ZodType = z.object({
  "physicalHost": z.string().nullish(),
  "upcomingMaintenance": UpcomingMaintenanceCreate.nullish(),
});

const DurationCreate: z.ZodType = z.object({
  "nanos": z.number().int().nullish(),
  "seconds": z.string().nullish(),
});

const SchedulingNodeAffinityCreate: z.ZodType = z.object({
  "key": z.string().nullish(),
  "operator": z.string().nullish(),
  "values": z.array(z.string()).nullish(),
});

const SchedulingCreate: z.ZodType = z.object({
  "automaticRestart": z.boolean().nullish(),
  "instanceTerminationAction": z.string().nullish(),
  "localSsdRecoveryTimeout": DurationCreate.nullish(),
  "locationHint": z.string().nullish(),
  "minNodeCpus": z.number().int().nullish(),
  "nodeAffinities": z.array(SchedulingNodeAffinityCreate).nullish(),
  "onHostMaintenance": z.string().nullish(),
  "preemptible": z.boolean().nullish(),
  "provisioningModel": z.string().nullish(),
});

const ServiceAccountCreate: z.ZodType = z.object({
  "email": z.string().nullish(),
  "scopes": z.array(z.string()).nullish(),
});

const ShieldedInstanceConfigCreate: z.ZodType = z.object({
  "enableIntegrityMonitoring": z.boolean().nullish(),
  "enableSecureBoot": z.boolean().nullish(),
  "enableVtpm": z.boolean().nullish(),
});

const ShieldedInstanceIntegrityPolicyCreate: z.ZodType = z.object({
  "updateAutoLearnPolicy": z.boolean().nullish(),
});

const TagsCreate: z.ZodType = z.object({
  "fingerprint": z.string().nullish(),
  "items": z.array(z.string()).nullish(),
});

const GcpComputeInstancePropertiesCreate: z.ZodType = z.object({
  "advancedMachineFeatures": AdvancedMachineFeaturesCreate.nullish(),
  "canIpForward": z.boolean().nullish(),
  "confidentialInstanceConfig": ConfidentialInstanceConfigCreate.nullish(),
  "cpuPlatform": z.string().nullish(),
  "creationTimestamp": z.string().nullish(),
  "deletionProtection": z.boolean().nullish(),
  "description": z.string().nullish(),
  "disks": z.array(AttachedDiskCreate).nullish(),
  "displayDevice": DisplayDeviceCreate.nullish(),
  "fingerprint": z.string().nullish(),
  "guestAccelerators": z.array(AcceleratorConfigCreate).nullish(),
  "hostname": z.string().nullish(),
  "id": z.string().nullish(),
  "instanceEncryptionKey": CustomerEncryptionKeyCreate.nullish(),
  "keyRevocationActionType": z.string().nullish(),
  "kind": z.string().nullish(),
  "labelFingerprint": z.string().nullish(),
  "labels": z.record(z.string(), z.string().nullable()).nullish(),
  "lastStartTimestamp": z.string().nullish(),
  "lastStopTimestamp": z.string().nullish(),
  "lastSuspendedTimestamp": z.string().nullish(),
  "machineType": z.string().nullish(),
  "metadata": MetadataCreate.nullish(),
  "minCpuPlatform": z.string().nullish(),
  "name": z.string().nullish(),
  "networkInterfaces": z.array(NetworkInterfaceCreate).nullish(),
  "networkPerformanceConfig": NetworkPerformanceConfigCreate.nullish(),
  "params": InstanceParamsCreate.nullish(),
  "privateIpv6GoogleAccess": z.string().nullish(),
  "reservationAffinity": ReservationAffinityCreate.nullish(),
  "resourcePolicies": z.array(z.string()).nullish(),
  "resourceStatus": ResourceStatusCreate.nullish(),
  "satisfiesPzi": z.boolean().nullish(),
  "satisfiesPzs": z.boolean().nullish(),
  "scheduling": SchedulingCreate.nullish(),
  "selfLink": z.string().nullish(),
  "serviceAccounts": z.array(ServiceAccountCreate).nullish(),
  "shieldedInstanceConfig": ShieldedInstanceConfigCreate.nullish(),
  "shieldedInstanceIntegrityPolicy": ShieldedInstanceIntegrityPolicyCreate
    .nullish(),
  "sourceMachineImage": z.string().nullish(),
  "sourceMachineImageEncryptionKey": CustomerEncryptionKeyCreate.nullish(),
  "startRestricted": z.boolean().nullish(),
  "status": z.string().nullish(),
  "statusMessage": z.string().nullish(),
  "tags": TagsCreate.nullish(),
  "zone": z.string().nullish(),
});

const InstancePropertiesCreate: z.ZodType = z.object({
  "gcpProperties": GcpComputeInstancePropertiesCreate.nullish(),
  "publicCloudConnectorsResourceId": z.string().nullish(),
  "gcpProjectNumber": z.string().nullish(),
  "gcpProjectId": z.string().nullish(),
  "resourceName": z.string().nullish(),
  "publicCloudResourceName": z.string().nullish(),
  "gcpSourceSchema": z.string().nullish(),
  "gcpRegion": z.string().nullish(),
  "gcpTags": z.record(z.string(), z.string().nullable()).nullish(),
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

const AdvancedMachineFeatures = z.looseObject({
  "enableNestedVirtualization": z.boolean().describe(
    "Whether to enable nested virtualization or not (default is false).",
  ).nullish(),
  "enableUefiNetworking": z.boolean().describe(
    "Whether to enable UEFI networking for instance creation.",
  ).nullish(),
  "threadsPerCore": z.number().int().describe(
    "The number of threads per physical core. To disable simultaneous multithreading (SMT) set this to 1. If unset, the maximum number of threads supported per core by the underlying processor is assumed.",
  ).nullish(),
  "visibleCoreCount": z.number().int().describe(
    "The number of physical cores to expose to an instance. Multiply by the number of threads per core to compute the total number of virtual CPUs to expose to the instance. If unset, the number of cores is inferred from the instance's nominal CPU count and the underlying platform's SMT width.",
  ).nullish(),
});

const ConfidentialInstanceConfig = z.looseObject({
  "enableConfidentialCompute": z.boolean().describe(
    "Defines whether the instance should have confidential compute enabled.",
  ).nullish(),
});

const CustomerEncryptionKey = z.looseObject({
  "kmsKeyName": z.string().describe(
    'The name of the encryption key that is stored in Google Cloud KMS. For example: "kmsKeyName": "projects/kms_project_id/locations/region/keyRings/ key_region/cryptoKeys/key The fully-qualifed key name may be returned for resource GET requests. For example: "kmsKeyName": "projects/kms_project_id/locations/region/keyRings/ key_region/cryptoKeys/key /cryptoKeyVersions/1',
  ).nullish(),
  "kmsKeyServiceAccount": z.string().describe(
    'The service account being used for the encryption request for the given KMS key. If absent, the Compute Engine default service account is used. For example: "kmsKeyServiceAccount": "name@project_id.iam.gserviceaccount.com/ ',
  ).nullish(),
  "rawKey": z.string().meta({ sensitive: true }).describe(
    'Specifies a 256-bit customer-supplied encryption key, encoded in RFC 4648 base64 to either encrypt or decrypt this resource. You can provide either the rawKey or the rsaEncryptedKey. For example: "rawKey": "SGVsbG8gZnJvbSBHb29nbGUgQ2xvdWQgUGxhdGZvcm0="',
  ).nullish(),
  "rsaEncryptedKey": z.string().meta({ sensitive: true }).describe(
    'Specifies an RFC 4648 base64 encoded, RSA-wrapped 2048-bit customer-supplied encryption key to either encrypt or decrypt this resource. You can provide either the rawKey or the rsaEncryptedKey. For example: "rsaEncryptedKey": "ieCx/NcW06PcT7Ep1X6LUTc/hLvUDYyzSZPPVCVPTVEohpeHASqC8uw5TzyO9U+Fka9JFH z0mBibXUInrC/jEk014kCK/NPjYgEMOyssZ4ZINPKxlUh2zn1bV+MCaTICrdmuSBTWlUUiFoD D6PYznLwh8ZNdaheCeZ8ewEXgFQ8V+sDroLaN3Xs3MDTXQEMMoNUXMCZEIpg9Vtp9x2oe==" The key must meet the following requirements before you can provide it to Compute Engine: 1. The key is wrapped using a RSA public key certificate provided by Google. 2. After being wrapped, the key must be encoded in RFC 4648 base64 encoding. Gets the RSA public key certificate provided by Google at: https://cloud-certs.storage.googleapis.com/google-cloud-csek-ingress.pem',
  ).nullish(),
  "sha256": z.string().meta({ sensitive: true }).describe(
    "[Output only] The RFC 4648 base64 encoded SHA-256 hash of the customer-supplied encryption key that protects this resource.",
  ).nullish(),
});

const GuestOsFeature = z.looseObject({
  "type": z.string().describe(
    "The ID of a supported feature. To add multiple values, use commas to separate values. Set to one or more of the following values: - VIRTIO_SCSI_MULTIQUEUE - WINDOWS - MULTI_IP_SUBNET - UEFI_COMPATIBLE - GVNIC - SEV_CAPABLE - SUSPEND_RESUME_COMPATIBLE - SEV_LIVE_MIGRATABLE - SEV_SNP_CAPABLE - TDX_CAPABLE - IDPF For more information, see Enabling guest operating system features.",
  ).nullish(),
});

const AttachedDiskInitializeParams = z.looseObject({
  "architecture": z.string().describe(
    "The architecture of the attached disk. Valid values are arm64 or x86_64.",
  ).nullish(),
  "description": z.string().describe(
    "An optional description. Provide this property when creating the disk.",
  ).nullish(),
  "diskName": z.string().describe(
    "Specifies the disk name. If not specified, the default is to use the name of the instance. If a disk with the same name already exists in the given region, the existing disk is attached to the new instance and the new disk is not created.",
  ).nullish(),
  "diskSizeGb": z.string().describe(
    "Specifies the size of the disk in base-2 GB. The size must be at least 10 GB. If you specify a sourceImage, which is required for boot disks, the default size is the size of the sourceImage. If you do not specify a sourceImage, the default disk size is 500 GB.",
  ).nullish(),
  "diskType": z.string().describe(
    "Specifies the disk type to use to create the instance. If not specified, the default is pd-standard, specified using the full URL. For example: https://www.googleapis.com/compute/v1/projects/project/zones/zone /diskTypes/pd-standard For a full list of acceptable values, see Persistent disk types. If you specify this field when creating a VM, you can provide either the full or partial URL. For example, the following values are valid: - https://www.googleapis.com/compute/v1/projects/project/zones/zone /diskTypes/diskType - projects/project/zones/zone/diskTypes/diskType - zones/zone/diskTypes/diskType If you specify this field when creating or updating an instance template or all-instances configuration, specify the type of the disk, not the URL. For example: pd-standard.",
  ).nullish(),
  "enableConfidentialCompute": z.boolean().describe(
    "Whether this disk is using confidential compute mode.",
  ).nullish(),
  "labels": z.record(z.string(), z.string().nullable()).describe(
    "Labels to apply to this disk. These can be later modified by the disks.setLabels method. This field is only applicable for persistent disks.",
  ).nullish(),
  "licenses": z.array(z.string()).describe(
    "A list of publicly visible licenses. Reserved for Google's use.",
  ).nullish(),
  "onUpdateAction": z.string().describe(
    "Specifies which action to take on instance update with this disk. Default is to use the existing disk.",
  ).nullish(),
  "provisionedIops": z.string().describe(
    "Indicates how many IOPS to provision for the disk. This sets the number of I/O operations per second that the disk can handle. Values must be between 10,000 and 120,000. For more details, see the Extreme persistent disk documentation.",
  ).nullish(),
  "provisionedThroughput": z.string().describe(
    "Indicates how much throughput to provision for the disk. This sets the number of throughput mb per second that the disk can handle. Values must greater than or equal to 1.",
  ).nullish(),
  "replicaZones": z.array(z.string()).describe(
    "Required for each regional disk associated with the instance. Specify the URLs of the zones where the disk should be replicated to. You must provide exactly two replica zones, and one zone must be the same as the instance zone.",
  ).nullish(),
  "resourceManagerTags": z.record(z.string(), z.string().nullable()).describe(
    "Resource manager tags to be bound to the disk. Tag keys and values have the same definition as resource manager tags. Keys must be in the format `tagKeys/{tag_key_id}`, and values are in the format `tagValues/456`. The field is ignored (both PUT & PATCH) when empty.",
  ).nullish(),
  "resourcePolicies": z.array(z.string()).describe(
    "Resource policies applied to this disk for automatic snapshot creations. Specified using the full or partial URL. For instance template, specify only the resource policy name.",
  ).nullish(),
  "sourceImage": z.string().describe(
    "The source image to create this disk. When creating a new instance, one of initializeParams.sourceImage or initializeParams.sourceSnapshot or disks.source is required except for local SSD. To create a disk with one of the public operating system images, specify the image by its family name. For example, specify family/debian-9 to use the latest Debian 9 image: projects/debian-cloud/global/images/family/debian-9 Alternatively, use a specific version of a public operating system image: projects/debian-cloud/global/images/debian-9-stretch-vYYYYMMDD To create a disk with a custom image that you created, specify the image name in the following format: global/images/my-custom-image You can also specify a custom image by its image family, which returns the latest version of the image in that family. Replace the image name with family/family-name: global/images/family/my-image-family If the source image is deleted later, this field will not be set.",
  ).nullish(),
  "sourceImageEncryptionKey": CustomerEncryptionKey.describe(
    "The customer-supplied encryption key of the source image. Required if the source image is protected by a customer-supplied encryption key. InstanceTemplate and InstancePropertiesPatch do not store customer-supplied encryption keys, so you cannot create disks for instances in a managed instance group if the source images are encrypted with your own keys.",
  ).nullish(),
  "sourceSnapshot": z.string().describe(
    "The source snapshot to create this disk. When creating a new instance, one of initializeParams.sourceSnapshot or initializeParams.sourceImage or disks.source is required except for local SSD. To create a disk with a snapshot that you created, specify the snapshot name in the following format: global/snapshots/my-backup If the source snapshot is deleted later, this field will not be set.",
  ).nullish(),
  "sourceSnapshotEncryptionKey": CustomerEncryptionKey.describe(
    "The customer-supplied encryption key of the source snapshot.",
  ).nullish(),
});

const FileContentBuffer = z.looseObject({
  "content": z.string().describe("The raw content in the secure keys file.")
    .nullish(),
  "fileType": z.string().describe("The file type of source file.").nullish(),
});

const InitialStateConfig = z.looseObject({
  "dbs": z.array(FileContentBuffer).describe("The Key Database (db).")
    .nullish(),
  "dbxs": z.array(FileContentBuffer).describe(
    "The forbidden key database (dbx).",
  ).nullish(),
  "keks": z.array(FileContentBuffer).describe("The Key Exchange Key (KEK).")
    .nullish(),
  "pk": FileContentBuffer.describe("The Platform Key (PK).").nullish(),
});

const AttachedDisk = z.looseObject({
  "architecture": z.string().describe(
    "[Output Only] The architecture of the attached disk. Valid values are ARM64 or X86_64.",
  ).nullish(),
  "autoDelete": z.boolean().describe(
    "Specifies whether the disk will be auto-deleted when the instance is deleted (but not when the disk is detached from the instance).",
  ).nullish(),
  "boot": z.boolean().describe(
    "Indicates that this is a boot disk. The virtual machine will use the first partition of the disk for its root filesystem.",
  ).nullish(),
  "deviceName": z.string().describe(
    "Specifies a unique device name of your choice that is reflected into the /dev/disk/by-id/google-* tree of a Linux operating system running within the instance. This name can be used to reference the device for mounting, resizing, and so on, from within the instance. If not specified, the server chooses a default device name to apply to this disk, in the form persistent-disk-x, where x is a number assigned by Google Compute Engine. This field is only applicable for persistent disks.",
  ).nullish(),
  "diskEncryptionKey": CustomerEncryptionKey.describe(
    "Encrypts or decrypts a disk using a customer-supplied encryption key. If you are creating a new disk, this field encrypts the new disk using an encryption key that you provide. If you are attaching an existing disk that is already encrypted, this field decrypts the disk using the customer-supplied encryption key. If you encrypt a disk using a customer-supplied key, you must provide the same key again when you attempt to use this resource at a later time. For example, you must provide the key when you create a snapshot or an image from the disk or when you attach the disk to a virtual machine instance. If you do not provide an encryption key, then the disk will be encrypted using an automatically generated key and you do not need to provide a key to use the disk later. Instance templates do not store customer-supplied encryption keys, so you cannot use your own keys to encrypt disks in a managed instance group.",
  ).nullish(),
  "diskSizeGb": z.string().describe("The size of the disk in GB.").nullish(),
  "forceAttach": z.boolean().describe(
    "[Input Only] Whether to force attach the regional disk even if it's currently attached to another instance. If you try to force attach a zonal disk to an instance, you will receive an error.",
  ).nullish(),
  "guestOsFeatures": z.array(GuestOsFeature).describe(
    "A list of features to enable on the guest operating system. Applicable only for bootable images. Read Enabling guest operating system features to see a list of available options.",
  ).nullish(),
  "index": z.number().int().describe(
    "[Output Only] A zero-based index to this disk, where 0 is reserved for the boot disk. If you have many disks attached to an instance, each disk would have a unique index number.",
  ).nullish(),
  "initializeParams": AttachedDiskInitializeParams.describe(
    "[Input Only] Specifies the parameters for a new disk that will be created alongside the new instance. Use initialization parameters to create boot disks or local SSDs attached to the new instance. This property is mutually exclusive with the source property; you can only define one or the other, but not both.",
  ).nullish(),
  "interface": z.string().describe(
    "Specifies the disk interface to use for attaching this disk, which is either SCSI or NVME. For most machine types, the default is SCSI. Local SSDs can use either NVME or SCSI. In certain configurations, persistent disks can use NVMe. For more information, see About persistent disks.",
  ).nullish(),
  "kind": z.string().describe(
    "[Output Only] Type of the resource. Always compute#attachedDisk for attached disks.",
  ).nullish(),
  "licenses": z.array(z.string()).describe(
    "[Output Only] Any valid publicly visible licenses.",
  ).nullish(),
  "mode": z.string().describe(
    "The mode in which to attach this disk, either READ_WRITE or READ_ONLY. If not specified, the default is to attach the disk in READ_WRITE mode.",
  ).nullish(),
  "savedState": z.string().describe(
    "For LocalSSD disks on VM Instances in STOPPED or SUSPENDED state, this field is set to PRESERVED if the LocalSSD data has been saved to a persistent location by customer request. (see the discard_local_ssd option on Stop/Suspend). Read-only in the api.",
  ).nullish(),
  "shieldedInstanceInitialState": InitialStateConfig.describe(
    "[Output Only] shielded vm initial state stored on disk",
  ).nullish(),
  "source": z.string().describe(
    "Specifies a valid partial or full URL to an existing Persistent Disk resource. When creating a new instance, one of initializeParams.sourceImage or initializeParams.sourceSnapshot or disks.source is required except for local SSD. If desired, you can also attach existing non-root persistent disks using this property. This field is only applicable for persistent disks. Note that for InstanceTemplate, specify the disk name for zonal disk, and the URL for regional disk.",
  ).nullish(),
  "type": z.string().describe(
    "Specifies the type of the disk, either SCRATCH or PERSISTENT. If not specified, the default is PERSISTENT.",
  ).nullish(),
});

const DisplayDevice = z.looseObject({
  "enableDisplay": z.boolean().describe(
    "Defines whether the instance has Display enabled.",
  ).nullish(),
});

const AcceleratorConfig = z.looseObject({
  "acceleratorCount": z.number().int().describe(
    "The number of the guest accelerator cards exposed to this instance.",
  ).nullish(),
  "acceleratorType": z.string().describe(
    "Full or partial URL of the accelerator type resource to attach to this instance. For example: projects/my-project/zones/us-central1-c/acceleratorTypes/nvidia-tesla-p100 If you are creating an instance template, specify only the accelerator name. See GPUs on Compute Engine for a full list of accelerator types.",
  ).nullish(),
});

const Metadata = z.looseObject({
  "fingerprint": z.string().describe(
    "Specifies a fingerprint for this request, which is essentially a hash of the metadata's contents and used for optimistic locking. The fingerprint is initially generated by Compute Engine and changes after every request to modify or update metadata. You must always provide an up-to-date fingerprint hash in order to update or change metadata, otherwise the request will fail with error 412 conditionNotMet. To see the latest fingerprint, make a get() request to retrieve the resource.",
  ).nullish(),
  "items": z.array(z.looseObject({
    "key": z.string().nullish(),
    "value": z.string().nullish(),
  })).describe(
    "Array of key/value pairs. The total size of all keys and values must be less than 512 KB.",
  ).nullish(),
  "kind": z.string().describe(
    "[Output Only] Type of the resource. Always compute#metadata for metadata.",
  ).nullish(),
});

const AccessConfig = z.looseObject({
  "externalIpv6": z.string().describe(
    "Applies to ipv6AccessConfigs only. The first IPv6 address of the external IPv6 range associated with this instance, prefix length is stored in externalIpv6PrefixLength in ipv6AccessConfig. To use a static external IP address, it must be unused and in the same region as the instance's zone. If not specified, Google Cloud will automatically assign an external IPv6 address from the instance's subnetwork.",
  ).nullish(),
  "externalIpv6PrefixLength": z.number().int().describe(
    "Applies to ipv6AccessConfigs only. The prefix length of the external IPv6 range.",
  ).nullish(),
  "kind": z.string().describe(
    "[Output Only] Type of the resource. Always compute#accessConfig for access configs.",
  ).nullish(),
  "name": z.string().describe(
    "The name of this access configuration. In accessConfigs (IPv4), the default and recommended name is External NAT, but you can use any arbitrary string, such as My external IP or Network Access. In ipv6AccessConfigs, the recommend name is External IPv6.",
  ).nullish(),
  "natIP": z.string().describe(
    "Applies to accessConfigs (IPv4) only. An external IP address associated with this instance. Specify an unused static external IP address available to the project or leave this field undefined to use an IP from a shared ephemeral IP address pool. If you specify a static external IP address, it must live in the same region as the zone of the instance.",
  ).nullish(),
  "networkTier": z.string().describe(
    "This signifies the networking tier used for configuring this access configuration and can only take the following values: PREMIUM, STANDARD. If an AccessConfig is specified without a valid external IP address, an ephemeral IP will be created with this networkTier. If an AccessConfig with a valid external IP address is specified, it must match that of the networkTier associated with the Address resource owning that IP.",
  ).nullish(),
  "publicPtrDomainName": z.string().describe(
    "The DNS domain name for the public PTR record. You can set this field only if the `setPublicPtr` field is enabled in accessConfig. If this field is unspecified in ipv6AccessConfig, a default PTR record will be createc for first IP in associated external IPv6 range.",
  ).nullish(),
  "securityPolicy": z.string().describe(
    "[Output Only] The resource URL for the security policy associated with this access config.",
  ).nullish(),
  "setPublicPtr": z.boolean().describe(
    "Specifies whether a public DNS 'PTR' record should be created to map the external IP address of the instance to a DNS domain name. This field is not used in ipv6AccessConfig. A default PTR record will be created if the VM has external IPv6 range associated.",
  ).nullish(),
  "type": z.string().describe(
    "The type of configuration. In accessConfigs (IPv4), the default and only option is ONE_TO_ONE_NAT. In ipv6AccessConfigs, the default and only option is DIRECT_IPV6.",
  ).nullish(),
});

const AliasIpRange = z.looseObject({
  "ipCidrRange": z.string().describe(
    "The IP alias ranges to allocate for this interface. This IP CIDR range must belong to the specified subnetwork and cannot contain IP addresses reserved by system or used by other network interfaces. This range may be a single IP address (such as 10.2.3.4), a netmask (such as /24) or a CIDR-formatted string (such as 10.1.2.0/24).",
  ).nullish(),
  "subnetworkRangeName": z.string().describe(
    "The name of a subnetwork secondary IP range from which to allocate an IP alias range. If not specified, the primary range of the subnetwork is used.",
  ).nullish(),
});

const NetworkInterface = z.looseObject({
  "accessConfigs": z.array(AccessConfig).describe(
    "An array of configurations for this interface. Currently, only one access config, ONE_TO_ONE_NAT, is supported. If there are no accessConfigs specified, then this instance will have no external internet access.",
  ).nullish(),
  "aliasIpRanges": z.array(AliasIpRange).describe(
    "An array of alias IP ranges for this network interface. You can only specify this field for network interfaces in VPC networks.",
  ).nullish(),
  "fingerprint": z.string().describe(
    "Fingerprint hash of contents stored in this network interface. This field will be ignored when inserting an Instance or adding a NetworkInterface. An up-to-date fingerprint must be provided in order to update the NetworkInterface. The request will fail with error 400 Bad Request if the fingerprint is not provided, or 412 Precondition Failed if the fingerprint is out of date.",
  ).nullish(),
  "internalIpv6PrefixLength": z.number().int().describe(
    "The prefix length of the primary internal IPv6 range.",
  ).nullish(),
  "ipv6AccessConfigs": z.array(AccessConfig).describe(
    "An array of IPv6 access configurations for this interface. Currently, only one IPv6 access config, DIRECT_IPV6, is supported. If there is no ipv6AccessConfig specified, then this instance will have no external IPv6 Internet access.",
  ).nullish(),
  "ipv6AccessType": z.string().describe(
    "[Output Only] One of EXTERNAL, INTERNAL to indicate whether the IP can be accessed from the Internet. This field is always inherited from its subnetwork. Valid only if stackType is IPV4_IPV6.",
  ).nullish(),
  "ipv6Address": z.string().describe(
    "An IPv6 internal network address for this network interface. To use a static internal IP address, it must be unused and in the same region as the instance's zone. If not specified, Google Cloud will automatically assign an internal IPv6 address from the instance's subnetwork.",
  ).nullish(),
  "kind": z.string().describe(
    "[Output Only] Type of the resource. Always compute#networkInterface for network interfaces.",
  ).nullish(),
  "name": z.string().describe(
    "[Output Only] The name of the network interface, which is generated by the server. For a VM, the network interface uses the nicN naming format. Where N is a value between 0 and 7. The default interface value is nic0.",
  ).nullish(),
  "network": z.string().describe(
    "URL of the VPC network resource for this instance. When creating an instance, if neither the network nor the subnetwork is specified, the default network global/networks/default is used. If the selected project doesn't have the default network, you must specify a network or subnet. If the network is not specified but the subnetwork is specified, the network is inferred. If you specify this property, you can specify the network as a full or partial URL. For example, the following are all valid URLs: - https://www.googleapis.com/compute/v1/projects/project/global/networks/ network - projects/project/global/networks/network - global/networks/default",
  ).nullish(),
  "networkAttachment": z.string().describe(
    "The URL of the network attachment that this interface should connect to in the following format: projects/{project_number}/regions/{region_name}/networkAttachments/{network_attachment_name}.",
  ).nullish(),
  "networkIP": z.string().describe(
    "An IPv4 internal IP address to assign to the instance for this network interface. If not specified by the user, an unused internal IP is assigned by the system.",
  ).nullish(),
  "nicType": z.string().describe(
    "The type of vNIC to be used on this interface. This may be gVNIC or VirtioNet.",
  ).nullish(),
  "queueCount": z.number().int().describe(
    "The networking queue count that's specified by users for the network interface. Both Rx and Tx queues will be set to this number. It'll be empty if not specified by the users.",
  ).nullish(),
  "stackType": z.string().describe(
    "The stack type for this network interface. To assign only IPv4 addresses, use IPV4_ONLY. To assign both IPv4 and IPv6 addresses, use IPV4_IPV6. If not specified, IPV4_ONLY is used. This field can be both set at instance creation and update network interface operations.",
  ).nullish(),
  "subnetwork": z.string().describe(
    "The URL of the Subnetwork resource for this instance. If the network resource is in legacy mode, do not specify this field. If the network is in auto subnet mode, specifying the subnetwork is optional. If the network is in custom subnet mode, specifying the subnetwork is required. If you specify this field, you can specify the subnetwork as a full or partial URL. For example, the following are all valid URLs: - https://www.googleapis.com/compute/v1/projects/project/regions/region /subnetworks/subnetwork - regions/region/subnetworks/subnetwork",
  ).nullish(),
});

const NetworkPerformanceConfig = z.looseObject({
  "totalEgressBandwidthTier": z.string().describe(
    "Total Egress Bandwidth Tier.",
  ).nullish(),
});

const InstanceParams = z.looseObject({
  "resourceManagerTags": z.record(z.string(), z.string().nullable()).describe(
    "Resource manager tags to be bound to the instance. Tag keys and values have the same definition as resource manager tags. Keys must be in the format `tagKeys/{tag_key_id}`, and values are in the format `tagValues/456`. The field is ignored (both PUT & PATCH) when empty.",
  ).nullish(),
});

const ReservationAffinity = z.looseObject({
  "consumeReservationType": z.string().describe(
    "Specifies the type of reservation from which this instance can consume resources: ANY_RESERVATION (default), SPECIFIC_RESERVATION, or NO_RESERVATION. See Consuming reserved instances for examples.",
  ).nullish(),
  "key": z.string().describe(
    "Corresponds to the label key of a reservation resource. To target a SPECIFIC_RESERVATION by name, specify googleapis.com/reservation-name as the key and specify the name of your reservation as its value.",
  ).nullish(),
  "values": z.array(z.string()).describe(
    'Corresponds to the label values of a reservation resource. This can be either a name to a reservation in the same project or "projects/different-project/reservations/some-reservation-name" to target a shared reservation in the same zone but in a different project.',
  ).nullish(),
});

const UpcomingMaintenance = z.looseObject({
  "canReschedule": z.boolean().describe(
    "Indicates if the maintenance can be customer triggered.",
  ).nullish(),
  "latestWindowStartTime": z.string().describe(
    "The latest time for the planned maintenance window to start. This timestamp value is in RFC3339 text format.",
  ).nullish(),
  "maintenanceStatus": z.string().describe("Maintenance Status.").nullish(),
  "type": z.string().describe("Defines the type of maintenance.").nullish(),
  "windowEndTime": z.string().describe(
    "The time by which the maintenance disruption will be completed. This timestamp value is in RFC3339 text format.",
  ).nullish(),
  "windowStartTime": z.string().describe(
    "The current start time of the maintenance window. This timestamp value is in RFC3339 text format.",
  ).nullish(),
});

const ResourceStatus = z.looseObject({
  "physicalHost": z.string().describe(
    "[Output Only] An opaque ID of the host on which the VM is running.",
  ).nullish(),
  "upcomingMaintenance": UpcomingMaintenance.describe("Upcoming Maintenance.")
    .nullish(),
});

const Duration = z.looseObject({
  "nanos": z.number().int().describe(
    "Span of time that's a fraction of a second at nanosecond resolution. Durations less than one second are represented with a 0 `seconds` field and a positive `nanos` field. Must be from 0 to 999,999,999 inclusive.",
  ).nullish(),
  "seconds": z.string().describe(
    "Span of time at a resolution of a second. Must be from 0 to 315,576,000,000 inclusive. Note: these bounds are computed from: 60 sec/min * 60 min/hr * 24 hr/day * 365.25 days/year * 10000 years",
  ).nullish(),
});

const SchedulingNodeAffinity = z.looseObject({
  "key": z.string().describe("Corresponds to the label key of Node resource.")
    .nullish(),
  "operator": z.string().describe(
    "Defines the operation of node selection. Valid operators are IN for affinity and NOT_IN for anti-affinity.",
  ).nullish(),
  "values": z.array(z.string()).describe(
    "Corresponds to the label values of Node resource.",
  ).nullish(),
});

const Scheduling = z.looseObject({
  "automaticRestart": z.boolean().describe(
    "Specifies whether the instance should be automatically restarted if it is terminated by Compute Engine (not terminated by a user). You can only set the automatic restart option for standard instances. Preemptible instances cannot be automatically restarted. By default, this is set to true so an instance is automatically restarted if it is terminated by Compute Engine.",
  ).nullish(),
  "instanceTerminationAction": z.string().describe(
    "Specifies the termination action for the instance.",
  ).nullish(),
  "localSsdRecoveryTimeout": Duration.describe(
    "Specifies the maximum amount of time a Local Ssd Vm should wait while recovery of the Local Ssd state is attempted. Its value should be in between 0 and 168 hours with hour granularity and the default value being 1 hour.",
  ).nullish(),
  "locationHint": z.string().describe(
    "An opaque location hint used to place the instance close to other resources. This field is for use by internal tools that use the public API.",
  ).nullish(),
  "minNodeCpus": z.number().int().describe(
    "The minimum number of virtual CPUs this instance will consume when running on a sole-tenant node.",
  ).nullish(),
  "nodeAffinities": z.array(SchedulingNodeAffinity).describe(
    "A set of node affinity and anti-affinity configurations. Refer to Configuring node affinity for more information. Overrides reservationAffinity.",
  ).nullish(),
  "onHostMaintenance": z.string().describe(
    "Defines the maintenance behavior for this instance. For standard instances, the default behavior is MIGRATE. For preemptible instances, the default and only possible behavior is TERMINATE. For more information, see Set VM host maintenance policy.",
  ).nullish(),
  "preemptible": z.boolean().describe(
    "Defines whether the instance is preemptible. This can only be set during instance creation or while the instance is stopped and therefore, in a `TERMINATED` state. See Instance Life Cycle for more information on the possible instance states.",
  ).nullish(),
  "provisioningModel": z.string().describe(
    "Specifies the provisioning model of the instance.",
  ).nullish(),
});

const ServiceAccount = z.looseObject({
  "email": z.string().describe("Email address of the service account.")
    .nullish(),
  "scopes": z.array(z.string()).describe(
    "The list of scopes to be made available for this service account.",
  ).nullish(),
});

const ShieldedInstanceConfig = z.looseObject({
  "enableIntegrityMonitoring": z.boolean().describe(
    "Defines whether the instance has integrity monitoring enabled. Enabled by default.",
  ).nullish(),
  "enableSecureBoot": z.boolean().describe(
    "Defines whether the instance has Secure Boot enabled. Disabled by default.",
  ).nullish(),
  "enableVtpm": z.boolean().describe(
    "Defines whether the instance has the vTPM enabled. Enabled by default.",
  ).nullish(),
});

const ShieldedInstanceIntegrityPolicy = z.looseObject({
  "updateAutoLearnPolicy": z.boolean().describe(
    "Updates the integrity policy baseline using the measurements from the VM instance's most recent boot.",
  ).nullish(),
});

const Tags = z.looseObject({
  "fingerprint": z.string().describe(
    "Specifies a fingerprint for this request, which is essentially a hash of the tags' contents and used for optimistic locking. The fingerprint is initially generated by Compute Engine and changes after every request to modify or update tags. You must always provide an up-to-date fingerprint hash in order to update or change tags. To see the latest fingerprint, make get() request to the instance.",
  ).nullish(),
  "items": z.array(z.string()).describe(
    "An array of tags. Each tag must be 1-63 characters long, and comply with RFC1035.",
  ).nullish(),
});

const GcpComputeInstanceProperties = z.looseObject({
  "advancedMachineFeatures": AdvancedMachineFeatures.describe(
    "Controls for advanced machine-related behavior features.",
  ).nullish(),
  "canIpForward": z.boolean().describe(
    "Allows this instance to send and receive packets with non-matching destination or source IPs. This is required if you plan to use this instance to forward routes. For more information, see Enabling IP Forwarding .",
  ).nullish(),
  "confidentialInstanceConfig": ConfidentialInstanceConfig.describe(
    "Confidential Instance Config.",
  ).nullish(),
  "cpuPlatform": z.string().describe(
    "[Output Only] The CPU platform used by this instance.",
  ).nullish(),
  "creationTimestamp": z.string().describe(
    "[Output Only] Creation timestamp in RFC3339 text format.",
  ).nullish(),
  "deletionProtection": z.boolean().describe(
    "Whether the resource should be protected against deletion.",
  ).nullish(),
  "description": z.string().describe(
    "An optional description of this resource. Provide this property when you create the resource.",
  ).nullish(),
  "disks": z.array(AttachedDisk).describe(
    "Array of disks associated with this instance. Persistent disks must be created before you can assign them.",
  ).nullish(),
  "displayDevice": DisplayDevice.describe(
    "Enables display device for the instance.",
  ).nullish(),
  "fingerprint": z.string().describe(
    "Specifies a fingerprint for this resource, which is essentially a hash of the instance's contents and used for optimistic locking. The fingerprint is initially generated by Compute Engine and changes after every request to modify or update the instance. You must always provide an up-to-date fingerprint hash in order to update the instance. To see the latest fingerprint, make get() request to the instance.",
  ).nullish(),
  "guestAccelerators": z.array(AcceleratorConfig).describe(
    "A list of the type and count of accelerator cards attached to the instance.",
  ).nullish(),
  "hostname": z.string().describe(
    "Specifies the hostname of the instance. The specified hostname must be RFC1035 compliant. If hostname is not specified, the default hostname is [INSTANCE_NAME].c.[PROJECT_ID].internal when using the global DNS, and [INSTANCE_NAME].[ZONE].c.[PROJECT_ID].internal when using zonal DNS.",
  ).nullish(),
  "id": z.string().describe(
    "[Output Only] The unique identifier for the resource. This identifier is defined by the server.",
  ).nullish(),
  "instanceEncryptionKey": CustomerEncryptionKey.describe(
    "Encrypts suspended data for an instance with a customer-managed encryption key. If you are creating a new instance, this field will encrypt the local SSD and in-memory contents of the instance during the suspend operation. If you do not provide an encryption key when creating the instance, then the local SSD and in-memory contents will be encrypted using an automatically generated key during the suspend operation.",
  ).nullish(),
  "keyRevocationActionType": z.string().describe(
    'KeyRevocationActionType of the instance. Supported options are "STOP" and "NONE". The default value is "NONE" if it is not specified.',
  ).nullish(),
  "kind": z.string().describe(
    "[Output Only] Type of the resource. Always compute#instance for instances.",
  ).nullish(),
  "labelFingerprint": z.string().describe(
    "A fingerprint for this request, which is essentially a hash of the label's contents and used for optimistic locking. The fingerprint is initially generated by Compute Engine and changes after every request to modify or update labels. You must always provide an up-to-date fingerprint hash in order to update or change labels. To see the latest fingerprint, make get() request to the instance.",
  ).nullish(),
  "labels": z.record(z.string(), z.string().nullable()).describe(
    "Labels to apply to this instance. These can be later modified by the setLabels method.",
  ).nullish(),
  "lastStartTimestamp": z.string().describe(
    "[Output Only] Last start timestamp in RFC3339 text format.",
  ).nullish(),
  "lastStopTimestamp": z.string().describe(
    "[Output Only] Last stop timestamp in RFC3339 text format.",
  ).nullish(),
  "lastSuspendedTimestamp": z.string().describe(
    "[Output Only] Last suspended timestamp in RFC3339 text format.",
  ).nullish(),
  "machineType": z.string().describe(
    "Full or partial URL of the machine type resource to use for this instance, in the format: zones/zone/machineTypes/machine-type. This is provided by the client when the instance is created. For example, the following is a valid partial url to a predefined machine type: zones/us-central1-f/machineTypes/n1-standard-1 To create a custom machine type, provide a URL to a machine type in the following format, where CPUS is 1 or an even number up to 32 (2, 4, 6, ... 24, etc), and MEMORY is the total memory for this instance. Memory must be a multiple of 256 MB and must be supplied in MB (e.g. 5 GB of memory is 5120 MB): zones/zone/machineTypes/custom-CPUS-MEMORY For example: zones/us-central1-f/machineTypes/custom-4-5120 For a full list of restrictions, read the Specifications for custom machine types.",
  ).nullish(),
  "metadata": Metadata.describe(
    "The metadata key/value pairs assigned to this instance. This includes custom metadata and predefined keys.",
  ).nullish(),
  "minCpuPlatform": z.string().describe(
    'Specifies a minimum CPU platform for the VM instance. Applicable values are the friendly names of CPU platforms, such as minCpuPlatform: "Intel Haswell" or minCpuPlatform: "Intel Sandy Bridge".',
  ).nullish(),
  "name": z.string().describe(
    "The name of the resource, provided by the client when initially creating the resource. The resource name must be 1-63 characters long, and comply with RFC1035. Specifically, the name must be 1-63 characters long and match the regular expression `[a-z]([-a-z0-9]*[a-z0-9])?` which means the first character must be a lowercase letter, and all following characters must be a dash, lowercase letter, or digit, except the last character, which cannot be a dash.",
  ).nullish(),
  "networkInterfaces": z.array(NetworkInterface).describe(
    "An array of network configurations for this instance. These specify how interfaces are configured to interact with other network services, such as connecting to the internet. Multiple interfaces are supported per instance.",
  ).nullish(),
  "networkPerformanceConfig": NetworkPerformanceConfig.describe(
    "The network performance configuration for the instance.",
  ).nullish(),
  "params": InstanceParams.describe(
    "Input only. [Input Only] Additional params passed with the request, but not persisted as part of resource payload.",
  ).nullish(),
  "privateIpv6GoogleAccess": z.string().describe(
    "The private IPv6 google access type for the VM. If not specified, use INHERIT_FROM_SUBNETWORK as default.",
  ).nullish(),
  "reservationAffinity": ReservationAffinity.describe(
    "Specifies the reservations that this instance can consume from.",
  ).nullish(),
  "resourcePolicies": z.array(z.string()).describe(
    "Resource policies applied to this instance.",
  ).nullish(),
  "resourceStatus": ResourceStatus.describe(
    "[Output Only] Specifies values set for instance attributes as compared to the values requested by user in the corresponding input only field.",
  ).nullish(),
  "satisfiesPzi": z.boolean().describe("[Output Only] Reserved for future use.")
    .nullish(),
  "satisfiesPzs": z.boolean().describe("[Output Only] Reserved for future use.")
    .nullish(),
  "scheduling": Scheduling.describe(
    "Sets the scheduling options for this instance.",
  ).nullish(),
  "selfLink": z.string().describe(
    "[Output Only] Server-defined URL for this resource.",
  ).nullish(),
  "serviceAccounts": z.array(ServiceAccount).describe(
    "A list of service accounts, with their specified scopes, authorized for this instance. Only one service account per VM instance is supported. Service accounts generate access tokens that can be accessed through the metadata server and used to authenticate applications on the instance. See Service Accounts for more information.",
  ).nullish(),
  "shieldedInstanceConfig": ShieldedInstanceConfig.describe(
    "Shielded Instance Config.",
  ).nullish(),
  "shieldedInstanceIntegrityPolicy": ShieldedInstanceIntegrityPolicy.describe(
    "ShieldedInstance Integrity Policy.",
  ).nullish(),
  "sourceMachineImage": z.string().describe("Source machine image").nullish(),
  "sourceMachineImageEncryptionKey": CustomerEncryptionKey.describe(
    "Source machine image encryption key when creating an instance from a machine image.",
  ).nullish(),
  "startRestricted": z.boolean().describe(
    "[Output Only] Whether a VM has been restricted for start because Compute Engine has detected suspicious activity.",
  ).nullish(),
  "status": z.string().describe(
    "[Output Only] The status of the instance. One of the following values: PROVISIONING, STAGING, RUNNING, STOPPING, SUSPENDING, SUSPENDED, REPAIRING, and TERMINATED. For more information about the status of the instance, see Instance life cycle.",
  ).nullish(),
  "statusMessage": z.string().describe(
    "[Output Only] An optional, human-readable explanation of the status.",
  ).nullish(),
  "tags": Tags.describe(
    "Tags to apply to this instance. Tags are used to identify valid sources or targets for network firewalls and are specified by the client during instance creation. The tags can be later modified by the setTags method. Each tag within the list must comply with RFC1035. Multiple tags can be specified via the 'tags.items' field.",
  ).nullish(),
  "zone": z.string().describe(
    "[Output Only] URL of the zone where the instance resides. You must specify this field as part of the HTTP request URL. It is not settable as a field in the request body.",
  ).nullish(),
});

const InstanceProperties = z.looseObject({
  "gcpProperties": GcpComputeInstanceProperties.describe("GCP Properties")
    .nullish(),
  "publicCloudConnectorsResourceId": z.string().describe(
    "Public Cloud Connectors Resource ID",
  ).nullish(),
  "gcpProjectNumber": z.string().describe("GCP Project Number").nullish(),
  "gcpProjectId": z.string().describe("GCP Project Id").nullish(),
  "resourceName": z.string().describe(
    "Fully qualified resource name of the GCP resource",
  ).nullish(),
  "publicCloudResourceName": z.string().describe("Public Cloud Resource Name")
    .nullish(),
  "gcpSourceSchema": z.string().describe("GCP Source Schema").nullish(),
  "gcpRegion": z.string().describe("GCP Region").nullish(),
  "gcpTags": z.record(z.string(), z.string().nullable()).describe("GCP Tags")
    .nullish(),
  "provisioningState": z.union([
    z.string(),
    z.literal("Provisioning"),
    z.literal("Updating"),
    z.literal("Deleting"),
    z.literal("Accepted"),
    z.string(),
  ]).describe("The status of the last operation.").nullish(),
});

const ComputeInstance = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Name of ComputeInstance").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": InstanceProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": InstancePropertiesCreate.nullish(),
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
    "Resource ID this compute-instance applies to (path parameter resourceUri).",
  ).optional(),
  "properties": InstancePropertiesInput.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.GcpConnector/computeInstances. Registered at `@swamp/azure/gcpconnector/compute-instance`. */
export const model = {
  type: "@swamp/azure/gcpconnector/compute-instance",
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
        "Microsoft.GcpConnector/computeInstances as last read from Azure",
      schema: ComputeInstance,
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
      description: "A compute-instance found by list, named from its ARM ID",
      schema: ComputeInstance,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the compute-instance, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a ComputeInstance",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the compute-instance is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Delete a ComputeInstance",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List compute-instance resources; each is stored as an item named from its ARM ID. Operations: list.",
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
  },
};
