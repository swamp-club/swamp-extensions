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

// Auto-generated extension model for @swamp/azure/importexport/job
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.ImportExport/jobs.
 *
 * Gets information about an existing job.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ImportExport/jobs/{jobName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-01-01",
      "2020-08-01",
      "2016-11-01",
    ],
    "headers": [
      {
        "arg": "Accept-Language",
        "wire": "Accept-Language",
      },
      {
        "arg": "x-ms-client-tenant-id",
        "wire": "x-ms-client-tenant-id",
      },
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ImportExport/jobs/{jobName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-01-01",
      "2020-08-01",
      "2016-11-01",
    ],
    "headers": [
      {
        "arg": "Accept-Language",
        "wire": "Accept-Language",
      },
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ImportExport/jobs/{jobName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-01-01",
      "2020-08-01",
      "2016-11-01",
    ],
    "headers": [
      {
        "arg": "Accept-Language",
        "wire": "Accept-Language",
      },
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ImportExport/jobs/{jobName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2021-01-01",
      "2020-08-01",
      "2016-11-01",
    ],
    "headers": [
      {
        "arg": "Accept-Language",
        "wire": "Accept-Language",
      },
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ImportExport/jobs",
    "lro": false,
    "query": [
      {
        "arg": "$top",
        "wire": "$top",
      },
      {
        "arg": "$filter",
        "wire": "$filter",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-01-01",
      "2020-08-01",
      "2016-11-01",
    ],
    "headers": [
      {
        "arg": "Accept-Language",
        "wire": "Accept-Language",
      },
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.ImportExport/jobs",
    "lro": false,
    "query": [
      {
        "arg": "$top",
        "wire": "$top",
      },
      {
        "arg": "$filter",
        "wire": "$filter",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-01-01",
      "2020-08-01",
      "2016-11-01",
    ],
    "headers": [
      {
        "arg": "Accept-Language",
        "wire": "Accept-Language",
      },
    ],
  },
  "bitLockerKeysList": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ImportExport/jobs/{jobName}/listBitLockerKeys",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-01-01",
      "2020-08-01",
      "2016-11-01",
    ],
    "headers": [
      {
        "arg": "Accept-Language",
        "wire": "Accept-Language",
      },
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.ImportExport",
    "resourceType": "jobs",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ImportExport/jobs/{jobName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "jobName": "name",
    },
    "knownApiVersions": [
      "2021-01-01",
      "2020-08-01",
      "2016-11-01",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const ReturnAddressInput = z.object({
  "recipientName": z.string().describe(
    "The name of the recipient who will receive the hard drives when they are returned. ",
  ),
  "streetAddress1": z.string().describe(
    "The first line of the street address to use when returning the drives. ",
  ),
  "streetAddress2": z.string().describe(
    "The second line of the street address to use when returning the drives. ",
  ).nullish(),
  "city": z.string().describe(
    "The city name to use when returning the drives.",
  ),
  "stateOrProvince": z.string().describe(
    "The state or province to use when returning the drives.",
  ).nullish(),
  "postalCode": z.string().describe(
    "The postal code to use when returning the drives.",
  ),
  "countryOrRegion": z.string().describe(
    "The country or region to use when returning the drives. ",
  ),
  "phone": z.string().describe(
    "Phone number of the recipient of the returned drives.",
  ),
  "email": z.string().describe(
    "Email address of the recipient of the returned drives.",
  ),
});

const ReturnShippingInput = z.object({
  "carrierName": z.string().describe("The carrier's name."),
  "carrierAccountNumber": z.string().describe(
    "The customer's account number with the carrier.",
  ),
});

const ShippingInformationInput = z.object({
  "recipientName": z.string().describe(
    "The name of the recipient who will receive the hard drives when they are returned. ",
  ).nullish(),
  "streetAddress1": z.string().describe(
    "The first line of the street address to use when returning the drives. ",
  ).nullish(),
  "streetAddress2": z.string().describe(
    "The second line of the street address to use when returning the drives. ",
  ).nullish(),
  "city": z.string().describe("The city name to use when returning the drives.")
    .nullish(),
  "stateOrProvince": z.string().describe(
    "The state or province to use when returning the drives.",
  ).nullish(),
  "postalCode": z.string().describe(
    "The postal code to use when returning the drives.",
  ).nullish(),
  "countryOrRegion": z.string().describe(
    "The country or region to use when returning the drives. ",
  ).nullish(),
  "phone": z.string().describe(
    "Phone number of the recipient of the returned drives.",
  ).nullish(),
});

const DeliveryPackageInformationInput = z.object({
  "carrierName": z.string().describe(
    "The name of the carrier that is used to ship the import or export drives.",
  ),
  "trackingNumber": z.string().describe("The tracking number of the package."),
  "driveCount": z.number().int().describe(
    "The number of drives included in the package.",
  ).nullish(),
  "shipDate": z.string().describe("The date when the package is shipped.")
    .nullish(),
});

const PackageInformationInput = z.object({
  "carrierName": z.string().describe(
    "The name of the carrier that is used to ship the import or export drives.",
  ),
  "trackingNumber": z.string().describe("The tracking number of the package."),
  "driveCount": z.number().int().describe(
    "The number of drives included in the package.",
  ),
  "shipDate": z.string().describe("The date when the package is shipped."),
});

const DriveStatusInput = z.object({
  "driveId": z.string().describe(
    "The drive's hardware serial number, without spaces.",
  ).nullish(),
  "bitLockerKey": z.string().describe(
    "The BitLocker key used to encrypt the drive.",
  ).nullish(),
  "manifestFile": z.string().describe(
    "The relative path of the manifest file on the drive. ",
  ).nullish(),
  "manifestHash": z.string().describe(
    "The Base16-encoded MD5 hash of the manifest file on the drive.",
  ).nullish(),
  "driveHeaderHash": z.string().describe("The drive header hash value.")
    .nullish(),
  "state": z.string().describe(
    "The drive's current state.  Known values: Specified, Received, NeverReceived, Transferring, Completed, CompletedMoreInfo, ShippedBack.",
  ).nullish(),
  "copyStatus": z.string().describe(
    "Detailed status about the data transfer process. This field is not returned in the response until the drive is in the Transferring state.",
  ).nullish(),
  "percentComplete": z.number().int().describe(
    "Percentage completed for the drive. ",
  ).nullish(),
  "verboseLogUri": z.string().describe(
    "A URI that points to the blob containing the verbose log for the data transfer operation. ",
  ).nullish(),
  "errorLogUri": z.string().describe(
    "A URI that points to the blob containing the error log for the data transfer operation.",
  ).nullish(),
  "manifestUri": z.string().describe(
    "A URI that points to the blob containing the drive manifest file. ",
  ).nullish(),
  "bytesSucceeded": z.number().int().describe(
    "Bytes successfully transferred for the drive.",
  ).nullish(),
});

const ExportInput = z.object({
  "blobList": z.object({
    "blobPath": z.array(z.string()).describe(
      "A collection of blob-path strings.",
    ).nullish(),
    "blobPathPrefix": z.array(z.string()).describe(
      "A collection of blob-prefix strings.",
    ).nullish(),
  }).describe("A list of the blobs to be exported.").nullish(),
  "blobListBlobPath": z.string().describe(
    "The relative URI to the block blob that contains the list of blob paths or blob path prefixes as defined above, beginning with the container name. If the blob is in root container, the URI must begin with $root. ",
  ).nullish(),
});

const EncryptionKeyDetailsInput = z.object({
  "kekType": z.string().describe(
    "The type of kek encryption key Known values: MicrosoftManaged, CustomerManaged.",
  ).nullish(),
  "kekUrl": z.string().describe("Specifies the url for kek encryption key. ")
    .nullish(),
  "kekVaultResourceID": z.string().describe(
    "Specifies the keyvault resource id for kek encryption key. ",
  ).nullish(),
});

const JobDetailsInput = z.object({
  "storageAccountId": z.string().describe(
    "The resource identifier of the storage account where data will be imported to or exported from.",
  ).nullish(),
  "jobType": z.string().describe("The type of job").nullish(),
  "returnAddress": ReturnAddressInput.describe(
    "Specifies the return address information for the job. ",
  ).nullish(),
  "returnShipping": ReturnShippingInput.describe(
    "Specifies the return carrier and customer's account with the carrier. ",
  ).nullish(),
  "shippingInformation": ShippingInformationInput.describe(
    "Contains information about the Microsoft datacenter to which the drives should be shipped. ",
  ).nullish(),
  "deliveryPackage": DeliveryPackageInformationInput.describe(
    "Contains information about the package being shipped by the customer to the Microsoft data center. ",
  ).nullish(),
  "returnPackage": PackageInformationInput.describe(
    "Contains information about the package being shipped from the Microsoft data center to the customer to return the drives. The format is the same as the deliveryPackage property above. This property is not included if the drives have not yet been returned. ",
  ).nullish(),
  "diagnosticsPath": z.string().describe(
    "The virtual blob directory to which the copy logs and backups of drive manifest files (if enabled) will be stored.",
  ).nullish(),
  "logLevel": z.string().describe(
    "Default value is Error. Indicates whether error logging or verbose logging will be enabled.",
  ).nullish(),
  "backupDriveManifest": z.boolean().describe(
    "Default value is false. Indicates whether the manifest files on the drives should be copied to block blobs.",
  ).nullish(),
  "state": z.string().describe("Current state of the job.").nullish(),
  "cancelRequested": z.boolean().describe(
    "Indicates whether a request has been submitted to cancel the job.",
  ).nullish(),
  "percentComplete": z.number().int().describe(
    "Overall percentage completed for the job.",
  ).nullish(),
  "incompleteBlobListUri": z.string().describe(
    "A blob path that points to a block blob containing a list of blob names that were not exported due to insufficient drive space. If all blobs were exported successfully, then this element is not included in the response.",
  ).nullish(),
  "driveList": z.array(DriveStatusInput).describe(
    "List of up to ten drives that comprise the job. The drive list is a required element for an import job; it is not specified for export jobs.",
  ).nullish(),
  "export": ExportInput.describe(
    "A property containing information about the blobs to be exported for an export job. This property is included for export jobs only.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "Specifies the provisioning state of the job.",
  ).nullish(),
  "encryptionKey": EncryptionKeyDetailsInput.describe(
    "Contains information about the encryption key.",
  ).nullish(),
});

const ReturnAddressCreate: z.ZodType = z.object({
  "recipientName": z.string().nullish(),
  "streetAddress1": z.string().nullish(),
  "streetAddress2": z.string().nullish(),
  "city": z.string().nullish(),
  "stateOrProvince": z.string().nullish(),
  "postalCode": z.string().nullish(),
  "countryOrRegion": z.string().nullish(),
  "phone": z.string().nullish(),
  "email": z.string().nullish(),
});

const ReturnShippingCreate: z.ZodType = z.object({
  "carrierName": z.string().nullish(),
  "carrierAccountNumber": z.string().nullish(),
});

const ShippingInformationCreate: z.ZodType = z.object({
  "recipientName": z.string().nullish(),
  "streetAddress1": z.string().nullish(),
  "streetAddress2": z.string().nullish(),
  "city": z.string().nullish(),
  "stateOrProvince": z.string().nullish(),
  "postalCode": z.string().nullish(),
  "countryOrRegion": z.string().nullish(),
  "phone": z.string().nullish(),
});

const DeliveryPackageInformationCreate: z.ZodType = z.object({
  "carrierName": z.string().nullish(),
  "trackingNumber": z.string().nullish(),
  "driveCount": z.number().int().nullish(),
  "shipDate": z.string().nullish(),
});

const PackageInformationCreate: z.ZodType = z.object({
  "carrierName": z.string().nullish(),
  "trackingNumber": z.string().nullish(),
  "driveCount": z.number().int().nullish(),
  "shipDate": z.string().nullish(),
});

const DriveStatusCreate: z.ZodType = z.object({
  "driveId": z.string().nullish(),
  "bitLockerKey": z.string().nullish(),
  "manifestFile": z.string().nullish(),
  "manifestHash": z.string().nullish(),
  "driveHeaderHash": z.string().nullish(),
  "state": z.string().nullish(),
  "copyStatus": z.string().nullish(),
  "percentComplete": z.number().int().nullish(),
  "verboseLogUri": z.string().nullish(),
  "errorLogUri": z.string().nullish(),
  "manifestUri": z.string().nullish(),
  "bytesSucceeded": z.number().int().nullish(),
});

const ExportCreate: z.ZodType = z.object({
  "blobList": z.object({
    "blobPath": z.array(z.string()).nullish(),
    "blobPathPrefix": z.array(z.string()).nullish(),
  }).nullish(),
  "blobListBlobPath": z.string().nullish(),
});

const EncryptionKeyDetailsCreate: z.ZodType = z.object({
  "kekType": z.string().nullish(),
  "kekUrl": z.string().nullish(),
  "kekVaultResourceID": z.string().nullish(),
});

const JobDetailsCreate: z.ZodType = z.object({
  "storageAccountId": z.string().nullish(),
  "jobType": z.string().nullish(),
  "returnAddress": ReturnAddressCreate.nullish(),
  "returnShipping": ReturnShippingCreate.nullish(),
  "shippingInformation": ShippingInformationCreate.nullish(),
  "deliveryPackage": DeliveryPackageInformationCreate.nullish(),
  "returnPackage": PackageInformationCreate.nullish(),
  "diagnosticsPath": z.string().nullish(),
  "logLevel": z.string().nullish(),
  "backupDriveManifest": z.boolean().nullish(),
  "state": z.string().nullish(),
  "cancelRequested": z.boolean().nullish(),
  "percentComplete": z.number().int().nullish(),
  "incompleteBlobListUri": z.string().nullish(),
  "driveList": z.array(DriveStatusCreate).nullish(),
  "export": ExportCreate.nullish(),
  "provisioningState": z.string().nullish(),
  "encryptionKey": EncryptionKeyDetailsCreate.nullish(),
});

const ReturnAddressUpdate: z.ZodType = z.object({
  "recipientName": z.string().nullish(),
  "streetAddress1": z.string().nullish(),
  "streetAddress2": z.string().nullish(),
  "city": z.string().nullish(),
  "stateOrProvince": z.string().nullish(),
  "postalCode": z.string().nullish(),
  "countryOrRegion": z.string().nullish(),
  "phone": z.string().nullish(),
  "email": z.string().nullish(),
});

const ReturnShippingUpdate: z.ZodType = z.object({
  "carrierName": z.string().nullish(),
  "carrierAccountNumber": z.string().nullish(),
});

const DeliveryPackageInformationUpdate: z.ZodType = z.object({
  "carrierName": z.string().nullish(),
  "trackingNumber": z.string().nullish(),
  "driveCount": z.number().int().nullish(),
  "shipDate": z.string().nullish(),
});

const DriveStatusUpdate: z.ZodType = z.object({
  "driveId": z.string().nullish(),
  "bitLockerKey": z.string().nullish(),
  "manifestFile": z.string().nullish(),
  "manifestHash": z.string().nullish(),
  "driveHeaderHash": z.string().nullish(),
  "state": z.string().nullish(),
  "copyStatus": z.string().nullish(),
  "percentComplete": z.number().int().nullish(),
  "verboseLogUri": z.string().nullish(),
  "errorLogUri": z.string().nullish(),
  "manifestUri": z.string().nullish(),
  "bytesSucceeded": z.number().int().nullish(),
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

const ReturnAddress = z.looseObject({
  "recipientName": z.string().describe(
    "The name of the recipient who will receive the hard drives when they are returned. ",
  ).nullish(),
  "streetAddress1": z.string().describe(
    "The first line of the street address to use when returning the drives. ",
  ).nullish(),
  "streetAddress2": z.string().describe(
    "The second line of the street address to use when returning the drives. ",
  ).nullish(),
  "city": z.string().describe("The city name to use when returning the drives.")
    .nullish(),
  "stateOrProvince": z.string().describe(
    "The state or province to use when returning the drives.",
  ).nullish(),
  "postalCode": z.string().describe(
    "The postal code to use when returning the drives.",
  ).nullish(),
  "countryOrRegion": z.string().describe(
    "The country or region to use when returning the drives. ",
  ).nullish(),
  "phone": z.string().describe(
    "Phone number of the recipient of the returned drives.",
  ).nullish(),
  "email": z.string().describe(
    "Email address of the recipient of the returned drives.",
  ).nullish(),
});

const ReturnShipping = z.looseObject({
  "carrierName": z.string().describe("The carrier's name.").nullish(),
  "carrierAccountNumber": z.string().describe(
    "The customer's account number with the carrier.",
  ).nullish(),
});

const ShippingInformation = z.looseObject({
  "recipientName": z.string().describe(
    "The name of the recipient who will receive the hard drives when they are returned. ",
  ).nullish(),
  "streetAddress1": z.string().describe(
    "The first line of the street address to use when returning the drives. ",
  ).nullish(),
  "streetAddress2": z.string().describe(
    "The second line of the street address to use when returning the drives. ",
  ).nullish(),
  "city": z.string().describe("The city name to use when returning the drives.")
    .nullish(),
  "stateOrProvince": z.string().describe(
    "The state or province to use when returning the drives.",
  ).nullish(),
  "postalCode": z.string().describe(
    "The postal code to use when returning the drives.",
  ).nullish(),
  "countryOrRegion": z.string().describe(
    "The country or region to use when returning the drives. ",
  ).nullish(),
  "phone": z.string().describe(
    "Phone number of the recipient of the returned drives.",
  ).nullish(),
  "additionalInformation": z.string().describe(
    "Additional shipping information for customer, specific to datacenter to which customer should send their disks.",
  ).nullish(),
});

const DeliveryPackageInformation = z.looseObject({
  "carrierName": z.string().describe(
    "The name of the carrier that is used to ship the import or export drives.",
  ).nullish(),
  "trackingNumber": z.string().describe("The tracking number of the package.")
    .nullish(),
  "driveCount": z.number().int().describe(
    "The number of drives included in the package.",
  ).nullish(),
  "shipDate": z.string().describe("The date when the package is shipped.")
    .nullish(),
});

const PackageInformation = z.looseObject({
  "carrierName": z.string().describe(
    "The name of the carrier that is used to ship the import or export drives.",
  ).nullish(),
  "trackingNumber": z.string().describe("The tracking number of the package.")
    .nullish(),
  "driveCount": z.number().int().describe(
    "The number of drives included in the package.",
  ).nullish(),
  "shipDate": z.string().describe("The date when the package is shipped.")
    .nullish(),
});

const DriveStatus = z.looseObject({
  "driveId": z.string().describe(
    "The drive's hardware serial number, without spaces.",
  ).nullish(),
  "bitLockerKey": z.string().describe(
    "The BitLocker key used to encrypt the drive.",
  ).nullish(),
  "manifestFile": z.string().describe(
    "The relative path of the manifest file on the drive. ",
  ).nullish(),
  "manifestHash": z.string().describe(
    "The Base16-encoded MD5 hash of the manifest file on the drive.",
  ).nullish(),
  "driveHeaderHash": z.string().describe("The drive header hash value.")
    .nullish(),
  "state": z.string().describe("The drive's current state. ").nullish(),
  "copyStatus": z.string().describe(
    "Detailed status about the data transfer process. This field is not returned in the response until the drive is in the Transferring state.",
  ).nullish(),
  "percentComplete": z.number().int().describe(
    "Percentage completed for the drive. ",
  ).nullish(),
  "verboseLogUri": z.string().describe(
    "A URI that points to the blob containing the verbose log for the data transfer operation. ",
  ).nullish(),
  "errorLogUri": z.string().describe(
    "A URI that points to the blob containing the error log for the data transfer operation.",
  ).nullish(),
  "manifestUri": z.string().describe(
    "A URI that points to the blob containing the drive manifest file. ",
  ).nullish(),
  "bytesSucceeded": z.number().int().describe(
    "Bytes successfully transferred for the drive.",
  ).nullish(),
});

const Export = z.looseObject({
  "blobList": z.looseObject({
    "blobPath": z.array(z.string()).describe(
      "A collection of blob-path strings.",
    ).nullish(),
    "blobPathPrefix": z.array(z.string()).describe(
      "A collection of blob-prefix strings.",
    ).nullish(),
  }).describe("A list of the blobs to be exported.").nullish(),
  "blobListBlobPath": z.string().describe(
    "The relative URI to the block blob that contains the list of blob paths or blob path prefixes as defined above, beginning with the container name. If the blob is in root container, the URI must begin with $root. ",
  ).nullish(),
});

const EncryptionKeyDetails = z.looseObject({
  "kekType": z.string().describe("The type of kek encryption key").nullish(),
  "kekUrl": z.string().describe("Specifies the url for kek encryption key. ")
    .nullish(),
  "kekVaultResourceID": z.string().describe(
    "Specifies the keyvault resource id for kek encryption key. ",
  ).nullish(),
});

const JobDetails = z.looseObject({
  "storageAccountId": z.string().describe(
    "The resource identifier of the storage account where data will be imported to or exported from.",
  ).nullish(),
  "jobType": z.string().describe("The type of job").nullish(),
  "returnAddress": ReturnAddress.describe(
    "Specifies the return address information for the job. ",
  ).nullish(),
  "returnShipping": ReturnShipping.describe(
    "Specifies the return carrier and customer's account with the carrier. ",
  ).nullish(),
  "shippingInformation": ShippingInformation.describe(
    "Contains information about the Microsoft datacenter to which the drives should be shipped. ",
  ).nullish(),
  "deliveryPackage": DeliveryPackageInformation.describe(
    "Contains information about the package being shipped by the customer to the Microsoft data center. ",
  ).nullish(),
  "returnPackage": PackageInformation.describe(
    "Contains information about the package being shipped from the Microsoft data center to the customer to return the drives. The format is the same as the deliveryPackage property above. This property is not included if the drives have not yet been returned. ",
  ).nullish(),
  "diagnosticsPath": z.string().describe(
    "The virtual blob directory to which the copy logs and backups of drive manifest files (if enabled) will be stored.",
  ).nullish(),
  "logLevel": z.string().describe(
    "Default value is Error. Indicates whether error logging or verbose logging will be enabled.",
  ).nullish(),
  "backupDriveManifest": z.boolean().describe(
    "Default value is false. Indicates whether the manifest files on the drives should be copied to block blobs.",
  ).nullish(),
  "state": z.string().describe("Current state of the job.").nullish(),
  "cancelRequested": z.boolean().describe(
    "Indicates whether a request has been submitted to cancel the job.",
  ).nullish(),
  "percentComplete": z.number().int().describe(
    "Overall percentage completed for the job.",
  ).nullish(),
  "incompleteBlobListUri": z.string().describe(
    "A blob path that points to a block blob containing a list of blob names that were not exported due to insufficient drive space. If all blobs were exported successfully, then this element is not included in the response.",
  ).nullish(),
  "driveList": z.array(DriveStatus).describe(
    "List of up to ten drives that comprise the job. The drive list is a required element for an import job; it is not specified for export jobs.",
  ).nullish(),
  "export": Export.describe(
    "A property containing information about the blobs to be exported for an export job. This property is included for export jobs only.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "Specifies the provisioning state of the job.",
  ).nullish(),
  "encryptionKey": EncryptionKeyDetails.describe(
    "Contains information about the encryption key.",
  ).nullish(),
});

const IdentityDetails = z.looseObject({
  "type": z.string().describe("The type of identity").nullish(),
  "principalId": z.string().describe(
    "Specifies the principal id for the identity for the job. ",
  ).nullish(),
  "tenantId": z.string().describe(
    "Specifies the tenant id for the identity for the job. ",
  ).nullish(),
});

const JobResponse = z.looseObject({
  "systemData": SystemData.describe("SystemData of ImportExport Jobs.")
    .nullish(),
  "id": z.string().describe("Specifies the resource identifier of the job.")
    .nullish(),
  "name": z.string().describe("Specifies the name of the job.").nullish(),
  "type": z.string().describe("Specifies the type of the job resource.")
    .nullish(),
  "location": z.string().describe(
    "Specifies the Azure location where the job is created.",
  ).nullish(),
  "tags": z.unknown().describe(
    "Specifies the tags that are assigned to the job.",
  ).nullish(),
  "properties": JobDetails.describe("Specifies the job properties").nullish(),
  "identity": IdentityDetails.describe("Specifies the job identity details")
    .nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "location": z.string().nullish(),
  "tags": z.unknown().nullish(),
  "properties": JobDetailsCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.unknown().nullish(),
  "properties": z.object({
    "cancelRequested": z.boolean().nullish(),
    "state": z.string().nullish(),
    "returnAddress": ReturnAddressUpdate.nullish(),
    "returnShipping": ReturnShippingUpdate.nullish(),
    "deliveryPackage": DeliveryPackageInformationUpdate.nullish(),
    "logLevel": z.string().nullish(),
    "backupDriveManifest": z.boolean().nullish(),
    "driveList": z.array(DriveStatusUpdate).nullish(),
  }).nullish(),
});

const REQUIRED: string[] = [];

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
  "name": z.string().describe("Name of the job (path parameter jobName).")
    .optional(),
  "location": z.string().describe(
    "Specifies the supported Azure location where the job should be created",
  ).nullish(),
  "tags": z.unknown().describe(
    "Specifies the tags that will be assigned to the job.",
  ).nullish(),
  "properties": z.object({
    "storageAccountId": z.string().describe(
      "The resource identifier of the storage account where data will be imported to or exported from.",
    ).nullish(),
    "jobType": z.string().describe("The type of job").nullish(),
    "returnAddress": ReturnAddressInput.describe(
      "Specifies the return address information for the job. ",
    ).nullish(),
    "returnShipping": ReturnShippingInput.describe(
      "Specifies the return carrier and customer's account with the carrier. ",
    ).nullish(),
    "shippingInformation": ShippingInformationInput.describe(
      "Contains information about the Microsoft datacenter to which the drives should be shipped. ",
    ).nullish(),
    "deliveryPackage": DeliveryPackageInformationInput.describe(
      "Contains information about the package being shipped by the customer to the Microsoft data center. ",
    ).nullish(),
    "returnPackage": PackageInformationInput.describe(
      "Contains information about the package being shipped from the Microsoft data center to the customer to return the drives. The format is the same as the deliveryPackage property above. This property is not included if the drives have not yet been returned. ",
    ).nullish(),
    "diagnosticsPath": z.string().describe(
      "The virtual blob directory to which the copy logs and backups of drive manifest files (if enabled) will be stored.",
    ).nullish(),
    "logLevel": z.string().describe(
      "Default value is Error. Indicates whether error logging or verbose logging will be enabled.",
    ).nullish(),
    "backupDriveManifest": z.boolean().describe(
      "Default value is false. Indicates whether the manifest files on the drives should be copied to block blobs.",
    ).nullish(),
    "state": z.string().describe("Current state of the job.").nullish(),
    "cancelRequested": z.boolean().describe(
      "Indicates whether a request has been submitted to cancel the job.",
    ).nullish(),
    "percentComplete": z.number().int().describe(
      "Overall percentage completed for the job.",
    ).nullish(),
    "incompleteBlobListUri": z.string().describe(
      "A blob path that points to a block blob containing a list of blob names that were not exported due to insufficient drive space. If all blobs were exported successfully, then this element is not included in the response.",
    ).nullish(),
    "driveList": z.array(DriveStatusInput).describe(
      "List of up to ten drives that comprise the job. The drive list is a required element for an import job; it is not specified for export jobs.",
    ).nullish(),
    "export": ExportInput.describe(
      "A property containing information about the blobs to be exported for an export job. This property is included for export jobs only.",
    ).nullish(),
    "provisioningState": z.string().describe(
      "Specifies the provisioning state of the job.",
    ).nullish(),
    "encryptionKey": EncryptionKeyDetailsInput.describe(
      "Contains information about the encryption key.",
    ).nullish(),
  }).describe("Specifies the job properties").nullish(),
});

/** Swamp extension model for Microsoft.ImportExport/jobs. Registered at `@swamp/azure/importexport/job`. */
export const model = {
  type: "@swamp/azure/importexport/job",
  version: "2026.12.17.1",
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description: "Microsoft.ImportExport/jobs as last read from Azure",
      schema: JobResponse,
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
      description: "A job found by list, named from its ARM ID",
      schema: JobResponse,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the job, or converge it to the definition (PUT is idempotent).",
      arguments: z.object({
        "Accept-Language": z.string().describe(
          "Specifies the preferred language for the response.",
        ).optional(),
        "x-ms-client-tenant-id": z.string().describe(
          "The tenant ID of the client making the request.",
        ).optional(),
      }),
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
      description: "Gets information about an existing job.",
      arguments: z.object({
        "Accept-Language": z.string().describe(
          "Specifies the preferred language for the response.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the job is gone.",
      arguments: z.object({
        "Accept-Language": z.string().describe(
          "Specifies the preferred language for the response.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "Updates specific properties of a job. You can call this operation to notify the Import/Export service that the hard drives comprising the import or export job have been shipped to the Microsoft data center. It can also be used to cancel an existing job.",
      arguments: z.object({
        "Accept-Language": z.string().describe(
          "Specifies the preferred language for the response.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description:
        "Deletes an existing job. Only jobs in the Creating or Completed states can be deleted.",
      arguments: z.object({
        "Accept-Language": z.string().describe(
          "Specifies the preferred language for the response.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List job resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
      arguments: z.object({
        listOperation: z.enum(["listByResourceGroup", "listBySubscription"])
          .default("listByResourceGroup")
          .describe("Which list operation to call"),
        "Accept-Language": z.string().describe(
          "Specifies the preferred language for the response.",
        ).optional(),
        "$top": z.number().int().describe(
          "An integer value that specifies how many jobs at most should be returned. The value cannot exceed 100.",
        ).optional(),
        "$filter": z.string().describe(
          "Can be used to restrict the results to certain conditions.",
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
    "bitLockerKeysList": {
      description:
        "Returns the BitLocker Keys for all drives in the specified job.",
      arguments: z.object({
        "Accept-Language": z.string().describe(
          "Specifies the preferred language for the response.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["bitLockerKeysList"],
          "bitLockerKeysList",
          args,
          false,
        ),
    },
  },
};
