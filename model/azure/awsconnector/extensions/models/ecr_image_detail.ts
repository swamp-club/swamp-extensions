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

// Auto-generated extension model for @swamp/azure/awsconnector/ecr-image-detail
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.AwsConnector/ecrImageDetails.
 *
 * Get a EcrImageDetail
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/ecrImageDetails/{name}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/ecrImageDetails/{name}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/ecrImageDetails/{name}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/ecrImageDetails/{name}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/ecrImageDetails",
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
      "/subscriptions/{subscriptionId}/providers/Microsoft.AwsConnector/ecrImageDetails",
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
    "resourceType": "ecrImageDetails",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/ecrImageDetails/{name}",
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

const ImageScanFindingsSummaryInput = z.object({
  "findingSeverityCounts": z.record(z.string(), z.number().int().nullable())
    .describe("<p>The image vulnerability counts, sorted by severity.</p>")
    .nullish(),
  "imageScanCompletedAt": z.string().describe(
    "<p>The time of the last completed image scan.</p>",
  ).nullish(),
  "vulnerabilitySourceUpdatedAt": z.string().describe(
    "<p>The time when the vulnerability data was last scanned.</p>",
  ).nullish(),
});

const ScanStatusEnumValueInput = z.object({
  "value": z.string().describe(
    "Property value Known values: ACTIVE, COMPLETE, FAILED, FINDINGS_UNAVAILABLE, IN_PROGRESS, PENDING, SCAN_ELIGIBILITY_EXPIRED, UNSUPPORTED_IMAGE.",
  ).nullish(),
});

const ImageScanStatusInput = z.object({
  "description": z.string().describe(
    "<p>The description of the image scan status.</p>",
  ).nullish(),
  "status": ScanStatusEnumValueInput.describe(
    "<p>The current state of an image scan.</p>",
  ).nullish(),
});

const AwsEcrImageDetailPropertiesInput = z.object({
  "artifactMediaType": z.string().describe(
    "<p>The artifact media type of the image.</p>",
  ).nullish(),
  "imageDigest": z.string().describe(
    "<p>The <code>sha256</code> digest of the image manifest.</p>",
  ).nullish(),
  "imageManifestMediaType": z.string().describe(
    "<p>The media type of the image manifest.</p>",
  ).nullish(),
  "imagePushedAt": z.string().describe(
    "<p>The date and time, expressed in standard JavaScript date format, at which the current image was pushed to the repository. </p>",
  ).nullish(),
  "imageScanFindingsSummary": ImageScanFindingsSummaryInput.describe(
    "<p>A summary of the last completed image scan.</p>",
  ).nullish(),
  "imageScanStatus": ImageScanStatusInput.describe(
    "<p>The current state of the scan.</p>",
  ).nullish(),
  "imageSizeInBytes": z.number().int().describe(
    "<p>The size, in bytes, of the image in the repository.</p> <p>If the image is a manifest list, this will be the max size of all manifests in the list.</p> <note> <p>Beginning with Docker version 1.9, the Docker client compresses image layers before pushing them to a V2 Docker registry. The output of the <code>docker images</code> command shows the uncompressed image size, so it may return a larger image size than the image sizes returned by <a>DescribeImages</a>.</p> </note>",
  ).nullish(),
  "imageTags": z.array(z.string()).describe(
    "<p>The list of tags associated with this image.</p>",
  ).nullish(),
  "lastRecordedPullTime": z.string().describe(
    "<p>The date and time, expressed in standard JavaScript date format, when Amazon ECR recorded the last image pull.</p> <note> <p>Amazon ECR refreshes the last image pull timestamp at least once every 24 hours. For example, if you pull an image once a day then the <code>lastRecordedPullTime</code> timestamp will indicate the exact time that the image was last pulled. However, if you pull an image once an hour, because Amazon ECR refreshes the <code>lastRecordedPullTime</code> timestamp at least once every 24 hours, the result may not be the exact time that the image was last pulled.</p> </note>",
  ).nullish(),
  "registryId": z.string().describe(
    "<p>The Amazon Web Services account ID associated with the registry to which this image belongs.</p>",
  ).nullish(),
  "repositoryName": z.string().describe(
    "<p>The name of the repository to which this image belongs.</p>",
  ).nullish(),
});

const EcrImageDetailPropertiesInput = z.object({
  "awsProperties": AwsEcrImageDetailPropertiesInput.describe("AWS Properties")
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

const ImageScanFindingsSummaryCreate: z.ZodType = z.object({
  "findingSeverityCounts": z.record(z.string(), z.number().int().nullable())
    .nullish(),
  "imageScanCompletedAt": z.string().nullish(),
  "vulnerabilitySourceUpdatedAt": z.string().nullish(),
});

const ScanStatusEnumValueCreate: z.ZodType = z.object({
  "value": z.string().nullish(),
});

const ImageScanStatusCreate: z.ZodType = z.object({
  "description": z.string().nullish(),
  "status": ScanStatusEnumValueCreate.nullish(),
});

const AwsEcrImageDetailPropertiesCreate: z.ZodType = z.object({
  "artifactMediaType": z.string().nullish(),
  "imageDigest": z.string().nullish(),
  "imageManifestMediaType": z.string().nullish(),
  "imagePushedAt": z.string().nullish(),
  "imageScanFindingsSummary": ImageScanFindingsSummaryCreate.nullish(),
  "imageScanStatus": ImageScanStatusCreate.nullish(),
  "imageSizeInBytes": z.number().int().nullish(),
  "imageTags": z.array(z.string()).nullish(),
  "lastRecordedPullTime": z.string().nullish(),
  "registryId": z.string().nullish(),
  "repositoryName": z.string().nullish(),
});

const EcrImageDetailPropertiesCreate: z.ZodType = z.object({
  "awsProperties": AwsEcrImageDetailPropertiesCreate.nullish(),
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

const ImageScanFindingsSummary = z.looseObject({
  "findingSeverityCounts": z.record(z.string(), z.number().int().nullable())
    .describe("<p>The image vulnerability counts, sorted by severity.</p>")
    .nullish(),
  "imageScanCompletedAt": z.string().describe(
    "<p>The time of the last completed image scan.</p>",
  ).nullish(),
  "vulnerabilitySourceUpdatedAt": z.string().describe(
    "<p>The time when the vulnerability data was last scanned.</p>",
  ).nullish(),
});

const ScanStatusEnumValue = z.looseObject({
  "value": z.string().describe("Property value").nullish(),
});

const ImageScanStatus = z.looseObject({
  "description": z.string().describe(
    "<p>The description of the image scan status.</p>",
  ).nullish(),
  "status": ScanStatusEnumValue.describe(
    "<p>The current state of an image scan.</p>",
  ).nullish(),
});

const AwsEcrImageDetailProperties = z.looseObject({
  "artifactMediaType": z.string().describe(
    "<p>The artifact media type of the image.</p>",
  ).nullish(),
  "imageDigest": z.string().describe(
    "<p>The <code>sha256</code> digest of the image manifest.</p>",
  ).nullish(),
  "imageManifestMediaType": z.string().describe(
    "<p>The media type of the image manifest.</p>",
  ).nullish(),
  "imagePushedAt": z.string().describe(
    "<p>The date and time, expressed in standard JavaScript date format, at which the current image was pushed to the repository. </p>",
  ).nullish(),
  "imageScanFindingsSummary": ImageScanFindingsSummary.describe(
    "<p>A summary of the last completed image scan.</p>",
  ).nullish(),
  "imageScanStatus": ImageScanStatus.describe(
    "<p>The current state of the scan.</p>",
  ).nullish(),
  "imageSizeInBytes": z.number().int().describe(
    "<p>The size, in bytes, of the image in the repository.</p> <p>If the image is a manifest list, this will be the max size of all manifests in the list.</p> <note> <p>Beginning with Docker version 1.9, the Docker client compresses image layers before pushing them to a V2 Docker registry. The output of the <code>docker images</code> command shows the uncompressed image size, so it may return a larger image size than the image sizes returned by <a>DescribeImages</a>.</p> </note>",
  ).nullish(),
  "imageTags": z.array(z.string()).describe(
    "<p>The list of tags associated with this image.</p>",
  ).nullish(),
  "lastRecordedPullTime": z.string().describe(
    "<p>The date and time, expressed in standard JavaScript date format, when Amazon ECR recorded the last image pull.</p> <note> <p>Amazon ECR refreshes the last image pull timestamp at least once every 24 hours. For example, if you pull an image once a day then the <code>lastRecordedPullTime</code> timestamp will indicate the exact time that the image was last pulled. However, if you pull an image once an hour, because Amazon ECR refreshes the <code>lastRecordedPullTime</code> timestamp at least once every 24 hours, the result may not be the exact time that the image was last pulled.</p> </note>",
  ).nullish(),
  "registryId": z.string().describe(
    "<p>The Amazon Web Services account ID associated with the registry to which this image belongs.</p>",
  ).nullish(),
  "repositoryName": z.string().describe(
    "<p>The name of the repository to which this image belongs.</p>",
  ).nullish(),
});

const EcrImageDetailProperties = z.looseObject({
  "awsProperties": AwsEcrImageDetailProperties.describe("AWS Properties")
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

const EcrImageDetail = z.looseObject({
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
  "properties": EcrImageDetailProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": EcrImageDetailPropertiesCreate.nullish(),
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
    "Name of the ecr-image-detail (path parameter name).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": EcrImageDetailPropertiesInput.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.AwsConnector/ecrImageDetails. Registered at `@swamp/azure/awsconnector/ecr-image-detail`. */
export const model = {
  type: "@swamp/azure/awsconnector/ecr-image-detail",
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
        "Microsoft.AwsConnector/ecrImageDetails as last read from Azure",
      schema: EcrImageDetail,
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
      description: "A ecr-image-detail found by list, named from its ARM ID",
      schema: EcrImageDetail,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the ecr-image-detail, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a EcrImageDetail",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the ecr-image-detail is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update a EcrImageDetail",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete a EcrImageDetail",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List ecr-image-detail resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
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
