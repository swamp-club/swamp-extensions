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

// Auto-generated extension model for @swamp/azure/gcpconnector/big-query-dataset
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.GcpConnector/bigQueryDatasets.
 *
 * A Microsoft.GcpConnector resource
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.GcpConnector/bigQueryDatasets/{name}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.GcpConnector/bigQueryDatasets/{name}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2027-01-01",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.GcpConnector/bigQueryDatasets/{name}",
    "lro": true,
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.GcpConnector/bigQueryDatasets/{name}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2027-01-01",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.GcpConnector/bigQueryDatasets",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2027-01-01",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.GcpConnector/bigQueryDatasets",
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
    "resourceType": "bigQueryDatasets",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.GcpConnector/bigQueryDatasets/{name}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "name": "name",
    },
    "knownApiVersions": [
      "2027-01-01",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const DatasetReferenceInput = z.object({
  "datasetId": z.string().describe("The ID of the dataset"),
  "projectId": z.string().describe(
    "The ID of the project containing this dataset",
  ),
});

const EncryptionConfigurationInput = z.object({
  "kmsKeyName": z.string().describe("Cloud KMS key name used for encryption")
    .nullish(),
});

const TableReferenceInput = z.object({
  "projectId": z.string().describe(
    "The ID of the project containing this table",
  ),
  "datasetId": z.string().describe(
    "The ID of the dataset containing this table",
  ),
  "tableId": z.string().describe("The ID of the table"),
});

const DatasetAccessEntryInput = z.object({
  "dataset": DatasetReferenceInput.describe("The dataset this entry applies to")
    .nullish(),
  "targetTypes": z.array(z.string()).describe(
    "Which resources in the dataset this entry applies to. Currently, only views are supported, but additional target types may be added in the future.",
  ).nullish(),
});

const RoutineReferenceInput = z.object({
  "projectId": z.string().describe(
    "The ID of the project containing this routine",
  ),
  "datasetId": z.string().describe(
    "The ID of the dataset containing this routine",
  ),
  "routineId": z.string().describe("The ID of the routine"),
});

const ExprInput = z.object({
  "expression": z.string().describe("Textual representation of an expression")
    .nullish(),
  "title": z.string().describe("Optional title for the expression").nullish(),
  "description": z.string().describe("Optional description of the expression")
    .nullish(),
  "location": z.string().describe("Optional location of the expression")
    .nullish(),
});

const DatasetAccessInput = z.object({
  "role": z.string().describe("Access role granted to the entity").nullish(),
  "userByEmail": z.string().describe("User email address to grant access to")
    .nullish(),
  "groupByEmail": z.string().describe("Group email address to grant access to")
    .nullish(),
  "domain": z.string().describe("Domain to grant access to").nullish(),
  "specialGroup": z.string().describe("Special group to grant access to")
    .nullish(),
  "iamMember": z.string().describe("IAM member to grant access to").nullish(),
  "view": TableReferenceInput.describe(
    "A view defined in a different dataset to grant access to",
  ).nullish(),
  "dataset": DatasetAccessEntryInput.describe(
    "The dataset this entry applies to",
  ).nullish(),
  "routine": RoutineReferenceInput.describe("The routine this entry applies to")
    .nullish(),
  "condition": ExprInput.describe("An IAM Condition for this access entry")
    .nullish(),
});

const LinkedDatasetSourceInput = z.object({
  "sourceDataset": DatasetReferenceInput.describe(
    "Reference to the source dataset",
  ).nullish(),
});

const LinkedDatasetMetadataInput = z.object({
  "status": z.string().describe("Status of the linked dataset").nullish(),
});

const ExternalDatasetReferenceInput = z.object({
  "source": z.string().describe("Source of the external dataset").nullish(),
  "externalSource": z.string().describe("External source identifier").nullish(),
});

const ExternalCatalogDatasetOptionsInput = z.object({
  "catalog": z.string().describe("The catalog name").nullish(),
  "schema": z.string().describe("The schema name").nullish(),
});

const GcpTagInput = z.object({
  "key": z.string().describe("Tag key in format tag_key_id/tag_key_name")
    .nullish(),
  "value": z.string().describe("Tag value short name").nullish(),
});

const GcpBigQueryDatasetPropertiesInput = z.object({
  "kind": z.string().describe("The resource type").nullish(),
  "etag": z.string().describe("A hash of this resource").nullish(),
  "id": z.string().describe("The fully-qualified, unique ID of the dataset")
    .nullish(),
  "selfLink": z.string().describe(
    "A URL that can be used to access this resource again",
  ).nullish(),
  "datasetReference": DatasetReferenceInput.describe(
    "The reference to the dataset",
  ),
  "friendlyName": z.string().describe("A descriptive name for the dataset")
    .nullish(),
  "description": z.string().describe(
    "A user-friendly description of the dataset",
  ).nullish(),
  "labels": z.record(z.string(), z.string().nullable()).describe(
    "The labels associated with this dataset",
  ).nullish(),
  "location": z.string().describe(
    "The geographic location where the dataset resides",
  ).nullish(),
  "defaultTableExpirationMs": z.string().describe(
    "Default expiration time for tables in milliseconds",
  ).nullish(),
  "defaultPartitionExpirationMs": z.string().describe(
    "Default partition expiration time in milliseconds",
  ).nullish(),
  "defaultEncryptionConfiguration": EncryptionConfigurationInput.describe(
    "The default encryption configuration for the dataset",
  ).nullish(),
  "defaultCollation": z.string().describe(
    "Default collation for new string fields",
  ).nullish(),
  "defaultRoundingMode": z.string().describe(
    "Default rounding mode for decimal fields",
  ).nullish(),
  "access": z.array(DatasetAccessInput).describe(
    "An array of objects that define dataset access for one or more entities",
  ).nullish(),
  "creationTime": z.string().describe("The time when this dataset was created")
    .nullish(),
  "lastModifiedTime": z.string().describe(
    "The time when this dataset was last modified",
  ).nullish(),
  "type": z.string().describe("The type of the dataset").nullish(),
  "linkedDatasetSource": LinkedDatasetSourceInput.describe(
    "The linked dataset source",
  ).nullish(),
  "linkedDatasetMetadata": LinkedDatasetMetadataInput.describe(
    "The linked dataset metadata",
  ).nullish(),
  "externalDatasetReference": ExternalDatasetReferenceInput.describe(
    "The external dataset reference",
  ).nullish(),
  "externalCatalogDatasetOptions": ExternalCatalogDatasetOptionsInput.describe(
    "The external catalog dataset options",
  ).nullish(),
  "satisfiesPzs": z.boolean().describe(
    "Whether this dataset satisfies Protected Zone Shared requirements",
  ).nullish(),
  "satisfiesPzi": z.boolean().describe(
    "Whether this dataset satisfies Protected Zone Isolated requirements",
  ).nullish(),
  "isCaseInsensitive": z.boolean().describe(
    "Whether this dataset is case insensitive",
  ).nullish(),
  "maxTimeTravelHours": z.string().describe(
    "The maximum time travel hours for this dataset",
  ).nullish(),
  "tags": z.array(GcpTagInput).describe(
    "The resource tags associated with this dataset",
  ).nullish(),
  "storageBillingModel": z.string().describe(
    "The storage billing model for this dataset",
  ).nullish(),
  "resourceTags": z.record(z.string(), z.string().nullable()).describe(
    "The resource tags associated with this dataset",
  ).nullish(),
});

const BigQueryDatasetPropertiesInput = z.object({
  "gcpProperties": GcpBigQueryDatasetPropertiesInput.describe("GCP Properties")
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

const DatasetReferenceCreate: z.ZodType = z.object({
  "datasetId": z.string().nullish(),
  "projectId": z.string().nullish(),
});

const EncryptionConfigurationCreate: z.ZodType = z.object({
  "kmsKeyName": z.string().nullish(),
});

const TableReferenceCreate: z.ZodType = z.object({
  "projectId": z.string().nullish(),
  "datasetId": z.string().nullish(),
  "tableId": z.string().nullish(),
});

const DatasetAccessEntryCreate: z.ZodType = z.object({
  "dataset": DatasetReferenceCreate.nullish(),
  "targetTypes": z.array(z.string()).nullish(),
});

const RoutineReferenceCreate: z.ZodType = z.object({
  "projectId": z.string().nullish(),
  "datasetId": z.string().nullish(),
  "routineId": z.string().nullish(),
});

const ExprCreate: z.ZodType = z.object({
  "expression": z.string().nullish(),
  "title": z.string().nullish(),
  "description": z.string().nullish(),
  "location": z.string().nullish(),
});

const DatasetAccessCreate: z.ZodType = z.object({
  "role": z.string().nullish(),
  "userByEmail": z.string().nullish(),
  "groupByEmail": z.string().nullish(),
  "domain": z.string().nullish(),
  "specialGroup": z.string().nullish(),
  "iamMember": z.string().nullish(),
  "view": TableReferenceCreate.nullish(),
  "dataset": DatasetAccessEntryCreate.nullish(),
  "routine": RoutineReferenceCreate.nullish(),
  "condition": ExprCreate.nullish(),
});

const LinkedDatasetSourceCreate: z.ZodType = z.object({
  "sourceDataset": DatasetReferenceCreate.nullish(),
});

const LinkedDatasetMetadataCreate: z.ZodType = z.object({
  "status": z.string().nullish(),
});

const ExternalDatasetReferenceCreate: z.ZodType = z.object({
  "source": z.string().nullish(),
  "externalSource": z.string().nullish(),
});

const ExternalCatalogDatasetOptionsCreate: z.ZodType = z.object({
  "catalog": z.string().nullish(),
  "schema": z.string().nullish(),
});

const GcpTagCreate: z.ZodType = z.object({
  "key": z.string().nullish(),
  "value": z.string().nullish(),
});

const GcpBigQueryDatasetPropertiesCreate: z.ZodType = z.object({
  "kind": z.string().nullish(),
  "etag": z.string().nullish(),
  "id": z.string().nullish(),
  "selfLink": z.string().nullish(),
  "datasetReference": DatasetReferenceCreate.nullish(),
  "friendlyName": z.string().nullish(),
  "description": z.string().nullish(),
  "labels": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "defaultTableExpirationMs": z.string().nullish(),
  "defaultPartitionExpirationMs": z.string().nullish(),
  "defaultEncryptionConfiguration": EncryptionConfigurationCreate.nullish(),
  "defaultCollation": z.string().nullish(),
  "defaultRoundingMode": z.string().nullish(),
  "access": z.array(DatasetAccessCreate).nullish(),
  "creationTime": z.string().nullish(),
  "lastModifiedTime": z.string().nullish(),
  "type": z.string().nullish(),
  "linkedDatasetSource": LinkedDatasetSourceCreate.nullish(),
  "linkedDatasetMetadata": LinkedDatasetMetadataCreate.nullish(),
  "externalDatasetReference": ExternalDatasetReferenceCreate.nullish(),
  "externalCatalogDatasetOptions": ExternalCatalogDatasetOptionsCreate
    .nullish(),
  "satisfiesPzs": z.boolean().nullish(),
  "satisfiesPzi": z.boolean().nullish(),
  "isCaseInsensitive": z.boolean().nullish(),
  "maxTimeTravelHours": z.string().nullish(),
  "tags": z.array(GcpTagCreate).nullish(),
  "storageBillingModel": z.string().nullish(),
  "resourceTags": z.record(z.string(), z.string().nullable()).nullish(),
});

const BigQueryDatasetPropertiesCreate: z.ZodType = z.object({
  "gcpProperties": GcpBigQueryDatasetPropertiesCreate.nullish(),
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

const DatasetReference = z.looseObject({
  "datasetId": z.string().describe("The ID of the dataset").nullish(),
  "projectId": z.string().describe(
    "The ID of the project containing this dataset",
  ).nullish(),
});

const EncryptionConfiguration = z.looseObject({
  "kmsKeyName": z.string().describe("Cloud KMS key name used for encryption")
    .nullish(),
});

const TableReference = z.looseObject({
  "projectId": z.string().describe(
    "The ID of the project containing this table",
  ).nullish(),
  "datasetId": z.string().describe(
    "The ID of the dataset containing this table",
  ).nullish(),
  "tableId": z.string().describe("The ID of the table").nullish(),
});

const DatasetAccessEntry = z.looseObject({
  "dataset": DatasetReference.describe("The dataset this entry applies to")
    .nullish(),
  "targetTypes": z.array(z.string()).describe(
    "Which resources in the dataset this entry applies to. Currently, only views are supported, but additional target types may be added in the future.",
  ).nullish(),
});

const RoutineReference = z.looseObject({
  "projectId": z.string().describe(
    "The ID of the project containing this routine",
  ).nullish(),
  "datasetId": z.string().describe(
    "The ID of the dataset containing this routine",
  ).nullish(),
  "routineId": z.string().describe("The ID of the routine").nullish(),
});

const Expr = z.looseObject({
  "expression": z.string().describe("Textual representation of an expression")
    .nullish(),
  "title": z.string().describe("Optional title for the expression").nullish(),
  "description": z.string().describe("Optional description of the expression")
    .nullish(),
  "location": z.string().describe("Optional location of the expression")
    .nullish(),
});

const DatasetAccess = z.looseObject({
  "role": z.string().describe("Access role granted to the entity").nullish(),
  "userByEmail": z.string().describe("User email address to grant access to")
    .nullish(),
  "groupByEmail": z.string().describe("Group email address to grant access to")
    .nullish(),
  "domain": z.string().describe("Domain to grant access to").nullish(),
  "specialGroup": z.string().describe("Special group to grant access to")
    .nullish(),
  "iamMember": z.string().describe("IAM member to grant access to").nullish(),
  "view": TableReference.describe(
    "A view defined in a different dataset to grant access to",
  ).nullish(),
  "dataset": DatasetAccessEntry.describe("The dataset this entry applies to")
    .nullish(),
  "routine": RoutineReference.describe("The routine this entry applies to")
    .nullish(),
  "condition": Expr.describe("An IAM Condition for this access entry")
    .nullish(),
});

const LinkedDatasetSource = z.looseObject({
  "sourceDataset": DatasetReference.describe("Reference to the source dataset")
    .nullish(),
});

const LinkedDatasetMetadata = z.looseObject({
  "status": z.string().describe("Status of the linked dataset").nullish(),
});

const ExternalDatasetReference = z.looseObject({
  "source": z.string().describe("Source of the external dataset").nullish(),
  "externalSource": z.string().describe("External source identifier").nullish(),
});

const ExternalCatalogDatasetOptions = z.looseObject({
  "catalog": z.string().describe("The catalog name").nullish(),
  "schema": z.string().describe("The schema name").nullish(),
});

const GcpTag = z.looseObject({
  "key": z.string().describe("Tag key in format tag_key_id/tag_key_name")
    .nullish(),
  "value": z.string().describe("Tag value short name").nullish(),
});

const GcpBigQueryDatasetProperties = z.looseObject({
  "kind": z.string().describe("The resource type").nullish(),
  "etag": z.string().describe("A hash of this resource").nullish(),
  "id": z.string().describe("The fully-qualified, unique ID of the dataset")
    .nullish(),
  "selfLink": z.string().describe(
    "A URL that can be used to access this resource again",
  ).nullish(),
  "datasetReference": DatasetReference.describe("The reference to the dataset")
    .nullish(),
  "friendlyName": z.string().describe("A descriptive name for the dataset")
    .nullish(),
  "description": z.string().describe(
    "A user-friendly description of the dataset",
  ).nullish(),
  "labels": z.record(z.string(), z.string().nullable()).describe(
    "The labels associated with this dataset",
  ).nullish(),
  "location": z.string().describe(
    "The geographic location where the dataset resides",
  ).nullish(),
  "defaultTableExpirationMs": z.string().describe(
    "Default expiration time for tables in milliseconds",
  ).nullish(),
  "defaultPartitionExpirationMs": z.string().describe(
    "Default partition expiration time in milliseconds",
  ).nullish(),
  "defaultEncryptionConfiguration": EncryptionConfiguration.describe(
    "The default encryption configuration for the dataset",
  ).nullish(),
  "defaultCollation": z.string().describe(
    "Default collation for new string fields",
  ).nullish(),
  "defaultRoundingMode": z.string().describe(
    "Default rounding mode for decimal fields",
  ).nullish(),
  "access": z.array(DatasetAccess).describe(
    "An array of objects that define dataset access for one or more entities",
  ).nullish(),
  "creationTime": z.string().describe("The time when this dataset was created")
    .nullish(),
  "lastModifiedTime": z.string().describe(
    "The time when this dataset was last modified",
  ).nullish(),
  "type": z.string().describe("The type of the dataset").nullish(),
  "linkedDatasetSource": LinkedDatasetSource.describe(
    "The linked dataset source",
  ).nullish(),
  "linkedDatasetMetadata": LinkedDatasetMetadata.describe(
    "The linked dataset metadata",
  ).nullish(),
  "externalDatasetReference": ExternalDatasetReference.describe(
    "The external dataset reference",
  ).nullish(),
  "externalCatalogDatasetOptions": ExternalCatalogDatasetOptions.describe(
    "The external catalog dataset options",
  ).nullish(),
  "satisfiesPzs": z.boolean().describe(
    "Whether this dataset satisfies Protected Zone Shared requirements",
  ).nullish(),
  "satisfiesPzi": z.boolean().describe(
    "Whether this dataset satisfies Protected Zone Isolated requirements",
  ).nullish(),
  "isCaseInsensitive": z.boolean().describe(
    "Whether this dataset is case insensitive",
  ).nullish(),
  "maxTimeTravelHours": z.string().describe(
    "The maximum time travel hours for this dataset",
  ).nullish(),
  "tags": z.array(GcpTag).describe(
    "The resource tags associated with this dataset",
  ).nullish(),
  "storageBillingModel": z.string().describe(
    "The storage billing model for this dataset",
  ).nullish(),
  "resourceTags": z.record(z.string(), z.string().nullable()).describe(
    "The resource tags associated with this dataset",
  ).nullish(),
});

const BigQueryDatasetProperties = z.looseObject({
  "gcpProperties": GcpBigQueryDatasetProperties.describe("GCP Properties")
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

const BigQueryDataset = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Name of BigQueryDataset").nullish(),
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
  "properties": BigQueryDatasetProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": BigQueryDatasetPropertiesCreate.nullish(),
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
    "Name of the big-query-dataset (path parameter name).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": BigQueryDatasetPropertiesInput.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.GcpConnector/bigQueryDatasets. Registered at `@swamp/azure/gcpconnector/big-query-dataset`. */
export const model = {
  type: "@swamp/azure/gcpconnector/big-query-dataset",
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
        "Microsoft.GcpConnector/bigQueryDatasets as last read from Azure",
      schema: BigQueryDataset,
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
      description: "A big-query-dataset found by list, named from its ARM ID",
      schema: BigQueryDataset,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the big-query-dataset, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a BigQueryDataset",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the big-query-dataset is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update a BigQueryDataset",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete a BigQueryDataset",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List big-query-dataset resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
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
