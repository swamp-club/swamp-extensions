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

// Auto-generated extension model for @swamp/azure/anyscale-platform/cloud-cloud-resource
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Anyscale.Platform/clouds/cloudResources.
 *
 * Anyscale cloud resource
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Anyscale.Platform/clouds/{cloudName}/cloudResources/{cloudResourceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Anyscale.Platform/clouds/{cloudName}/cloudResources/{cloudResourceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Anyscale.Platform/clouds/{cloudName}/cloudResources/{cloudResourceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Anyscale.Platform/clouds/{cloudName}/cloudResources/{cloudResourceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-09-01",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Anyscale.Platform/clouds/{cloudName}/cloudResources",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Anyscale.Platform",
    "resourceType": "clouds/cloudResources",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Anyscale.Platform/clouds/{cloudName}/cloudResources/{cloudResourceName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "cloudName": "cloudName",
      "cloudResourceName": "name",
    },
    "knownApiVersions": [
      "2026-09-01",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const CloudResourcePropertiesInput = z.object({
  "provider": z.string().describe(
    "Provider of the cloud resource Known values: Azure, Generic, AWS, GCP.",
  ),
  "computeStack": z.string().describe(
    "Compute stack of the cloud resource Known values: K8S.",
  ),
  "cloudStorageBucketName": z.string().describe(
    "A fully qualified storage bucket name for cloud storage,\ne.g. s3://bucket-name, gs://bucket-name, or\nabfss://bucket-name",
  ),
  "cloudStorageBucketEndpoint": z.string().describe(
    "The cloud storage bucket endpoint",
  ),
  "region": z.string().describe(
    "The cloud provider region of this cloud resource, e.g. us-west-2. For Generic clouds this is a\nfree-form routing label and need not match a real cloud provider region.\nDefaults to the resource location when unset. Immutable once the resource is created. Set at create; cannot change.",
  ).nullish(),
  "cloudStorageBucketRegion": z.string().describe(
    "The region of the cloud storage bucket. Defaults to `region` when unset.\nImmutable once the resource is created. Set at create; cannot change.",
  ).nullish(),
  "anyscaleOperatorIamIdentity": z.string().describe(
    "The principal ID of the managed identity that will be used by the Anyscale operator",
  ).nullish(),
});

const CloudResourcePropertiesCreate: z.ZodType = z.object({
  "provider": z.string().nullish(),
  "computeStack": z.string().nullish(),
  "cloudStorageBucketName": z.string().nullish(),
  "cloudStorageBucketEndpoint": z.string().nullish(),
  "region": z.string().nullish(),
  "cloudStorageBucketRegion": z.string().nullish(),
  "anyscaleOperatorIamIdentity": z.string().nullish(),
});

const ResourceUpdateModelPropertiesUpdate: z.ZodType = z.object({
  "provider": z.string().nullish(),
  "computeStack": z.string().nullish(),
  "cloudStorageBucketName": z.string().nullish(),
  "cloudStorageBucketEndpoint": z.string().nullish(),
  "anyscaleOperatorIamIdentity": z.string().nullish(),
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

const CloudResourceProperties = z.looseObject({
  "cloudResourceId": z.string().describe(
    "The cloud resource ID which is used during Anyscale operator bootstrap,\ngenerated by Anyscale control plane.",
  ).nullish(),
  "provider": z.string().describe("Provider of the cloud resource").nullish(),
  "computeStack": z.string().describe("Compute stack of the cloud resource")
    .nullish(),
  "cloudStorageBucketName": z.string().describe(
    "A fully qualified storage bucket name for cloud storage,\ne.g. s3://bucket-name, gs://bucket-name, or\nabfss://bucket-name",
  ).nullish(),
  "cloudStorageBucketEndpoint": z.string().describe(
    "The cloud storage bucket endpoint",
  ).nullish(),
  "region": z.string().describe(
    "The cloud provider region of this cloud resource, e.g. us-west-2. For Generic clouds this is a\nfree-form routing label and need not match a real cloud provider region.\nDefaults to the resource location when unset. Immutable once the resource is created.",
  ).nullish(),
  "cloudStorageBucketRegion": z.string().describe(
    "The region of the cloud storage bucket. Defaults to `region` when unset.\nImmutable once the resource is created.",
  ).nullish(),
  "anyscaleOperatorIamIdentity": z.string().describe(
    "The principal ID of the managed identity that will be used by the Anyscale operator",
  ).nullish(),
  "provisioningState": z.union([z.string(), z.string()]).describe(
    "The provisioning state of the cloud resource",
  ).nullish(),
});

const CloudResource = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the cloud resource").nullish(),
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
  "properties": CloudResourceProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": CloudResourcePropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": ResourceUpdateModelPropertiesUpdate.nullish(),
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
  "cloudName": z.string().describe("Path parameter cloudName.").optional(),
  "name": z.string().describe(
    "Name of the cloud-cloud-resource (path parameter cloudResourceName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": z.object({
    "provider": z.string().describe(
      "Provider of the cloud resource Known values: Azure, Generic, AWS, GCP.",
    ).nullish(),
    "computeStack": z.string().describe(
      "Compute stack of the cloud resource Known values: K8S.",
    ).nullish(),
    "cloudStorageBucketName": z.string().describe(
      "A fully qualified storage bucket name for cloud storage,\ne.g. s3://bucket-name, gs://bucket-name, or\nabfss://bucket-name",
    ).nullish(),
    "cloudStorageBucketEndpoint": z.string().describe(
      "The cloud storage bucket endpoint",
    ).nullish(),
    "region": z.string().describe(
      "The cloud provider region of this cloud resource, e.g. us-west-2. For Generic clouds this is a\nfree-form routing label and need not match a real cloud provider region.\nDefaults to the resource location when unset. Immutable once the resource is created. Set at create; cannot change.",
    ).nullish(),
    "cloudStorageBucketRegion": z.string().describe(
      "The region of the cloud storage bucket. Defaults to `region` when unset.\nImmutable once the resource is created. Set at create; cannot change.",
    ).nullish(),
    "anyscaleOperatorIamIdentity": z.string().describe(
      "The principal ID of the managed identity that will be used by the Anyscale operator",
    ).nullish(),
  }).describe("The resource-specific properties for this resource.").nullish(),
});

/** Swamp extension model for Anyscale.Platform/clouds/cloudResources. Registered at `@swamp/azure/anyscale-platform/cloud-cloud-resource`. */
export const model = {
  type: "@swamp/azure/anyscale-platform/cloud-cloud-resource",
  version: "2026.12.17.1",
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description:
        "Anyscale.Platform/clouds/cloudResources as last read from Azure",
      schema: CloudResource,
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
        "A cloud-cloud-resource found by list, named from its ARM ID",
      schema: CloudResource,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the cloud-cloud-resource, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a cloud resource",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the cloud-cloud-resource is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update a cloud resource",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete a cloud resource",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List cloud-cloud-resource resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup.",
      arguments: z.object({
        listOperation: z.enum(["listByResourceGroup"]).default(
          "listByResourceGroup",
        )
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
