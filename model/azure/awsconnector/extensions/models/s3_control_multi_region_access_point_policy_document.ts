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

// Auto-generated extension model for @swamp/azure/awsconnector/s3-control-multi-region-access-point-policy-document
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.AwsConnector/s3ControlMultiRegionAccessPointPolicyDocuments.
 *
 * Get a S3ControlMultiRegionAccessPointPolicyDocument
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/s3ControlMultiRegionAccessPointPolicyDocuments/{name}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/s3ControlMultiRegionAccessPointPolicyDocuments/{name}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/s3ControlMultiRegionAccessPointPolicyDocuments/{name}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/s3ControlMultiRegionAccessPointPolicyDocuments/{name}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/s3ControlMultiRegionAccessPointPolicyDocuments",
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
      "/subscriptions/{subscriptionId}/providers/Microsoft.AwsConnector/s3ControlMultiRegionAccessPointPolicyDocuments",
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
    "resourceType": "s3ControlMultiRegionAccessPointPolicyDocuments",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/s3ControlMultiRegionAccessPointPolicyDocuments/{name}",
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

const EstablishedMultiRegionAccessPointPolicyInput = z.object({
  "policy": z.string().describe(
    "<p>The details of the last established policy.</p>",
  ).nullish(),
});

const ProposedMultiRegionAccessPointPolicyInput = z.object({
  "policy": z.string().describe("<p>The details of the proposed policy.</p>")
    .nullish(),
});

const AwsS3ControlMultiRegionAccessPointPolicyDocumentPropertiesInput = z
  .object({
    "established": EstablishedMultiRegionAccessPointPolicyInput.describe(
      "<p>The last established policy for the Multi-Region Access Point.</p>",
    ).nullish(),
    "proposed": ProposedMultiRegionAccessPointPolicyInput.describe(
      "<p>The proposed policy for the Multi-Region Access Point.</p>",
    ).nullish(),
  });

const S3ControlMultiRegionAccessPointPolicyDocumentPropertiesInput = z.object({
  "awsProperties":
    AwsS3ControlMultiRegionAccessPointPolicyDocumentPropertiesInput.describe(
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

const EstablishedMultiRegionAccessPointPolicyCreate: z.ZodType = z.object({
  "policy": z.string().nullish(),
});

const ProposedMultiRegionAccessPointPolicyCreate: z.ZodType = z.object({
  "policy": z.string().nullish(),
});

const AwsS3ControlMultiRegionAccessPointPolicyDocumentPropertiesCreate:
  z.ZodType = z.object({
    "established": EstablishedMultiRegionAccessPointPolicyCreate.nullish(),
    "proposed": ProposedMultiRegionAccessPointPolicyCreate.nullish(),
  });

const S3ControlMultiRegionAccessPointPolicyDocumentPropertiesCreate: z.ZodType =
  z.object({
    "awsProperties":
      AwsS3ControlMultiRegionAccessPointPolicyDocumentPropertiesCreate
        .nullish(),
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

const EstablishedMultiRegionAccessPointPolicy = z.looseObject({
  "policy": z.string().describe(
    "<p>The details of the last established policy.</p>",
  ).nullish(),
});

const ProposedMultiRegionAccessPointPolicy = z.looseObject({
  "policy": z.string().describe("<p>The details of the proposed policy.</p>")
    .nullish(),
});

const AwsS3ControlMultiRegionAccessPointPolicyDocumentProperties = z
  .looseObject({
    "established": EstablishedMultiRegionAccessPointPolicy.describe(
      "<p>The last established policy for the Multi-Region Access Point.</p>",
    ).nullish(),
    "proposed": ProposedMultiRegionAccessPointPolicy.describe(
      "<p>The proposed policy for the Multi-Region Access Point.</p>",
    ).nullish(),
  });

const S3ControlMultiRegionAccessPointPolicyDocumentProperties = z.looseObject({
  "awsProperties": AwsS3ControlMultiRegionAccessPointPolicyDocumentProperties
    .describe("AWS Properties").nullish(),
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

const S3ControlMultiRegionAccessPointPolicyDocument = z.looseObject({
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
  "properties": S3ControlMultiRegionAccessPointPolicyDocumentProperties
    .describe("The resource-specific properties for this resource.").nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": S3ControlMultiRegionAccessPointPolicyDocumentPropertiesCreate
    .nullish(),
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
    "Name of the s3-control-multi-region-access-point-policy-document (path parameter name).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": S3ControlMultiRegionAccessPointPolicyDocumentPropertiesInput
    .describe("The resource-specific properties for this resource.").nullish(),
});

/** Swamp extension model for Microsoft.AwsConnector/s3ControlMultiRegionAccessPointPolicyDocuments. Registered at `@swamp/azure/awsconnector/s3-control-multi-region-access-point-policy-document`. */
export const model = {
  type:
    "@swamp/azure/awsconnector/s3-control-multi-region-access-point-policy-document",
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
        "Microsoft.AwsConnector/s3ControlMultiRegionAccessPointPolicyDocuments as last read from Azure",
      schema: S3ControlMultiRegionAccessPointPolicyDocument,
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
      description:
        "A s3-control-multi-region-access-point-policy-document found by list, named from its ARM ID",
      schema: S3ControlMultiRegionAccessPointPolicyDocument,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the s3-control-multi-region-access-point-policy-document, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a S3ControlMultiRegionAccessPointPolicyDocument",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the s3-control-multi-region-access-point-policy-document is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update a S3ControlMultiRegionAccessPointPolicyDocument",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete a S3ControlMultiRegionAccessPointPolicyDocument",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List s3-control-multi-region-access-point-policy-document resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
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
