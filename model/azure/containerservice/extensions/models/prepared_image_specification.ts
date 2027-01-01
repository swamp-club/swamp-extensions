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

// Auto-generated extension model for @swamp/azure/containerservice/prepared-image-specification
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.ContainerService/preparedImageSpecifications.
 *
 * The Prepared Image Specification resource.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerService/preparedImageSpecifications/{preparedImageSpecificationName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-05-02-preview",
      "2026-04-02-preview",
      "2026-03-02-preview",
      "2026-02-02-preview",
    ],
    "headers": [
      {
        "arg": "If-Match",
        "wire": "If-Match",
      },
      {
        "arg": "If-None-Match",
        "wire": "If-None-Match",
      },
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerService/preparedImageSpecifications/{preparedImageSpecificationName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-05-02-preview",
      "2026-04-02-preview",
      "2026-03-02-preview",
      "2026-02-02-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerService/preparedImageSpecifications/{preparedImageSpecificationName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-05-02-preview",
      "2026-04-02-preview",
      "2026-03-02-preview",
      "2026-02-02-preview",
    ],
    "headers": [
      {
        "arg": "If-Match",
        "wire": "If-Match",
      },
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerService/preparedImageSpecifications/{preparedImageSpecificationName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-05-02-preview",
      "2026-04-02-preview",
      "2026-03-02-preview",
      "2026-02-02-preview",
    ],
    "headers": [
      {
        "arg": "If-Match",
        "wire": "If-Match",
      },
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerService/preparedImageSpecifications",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-05-02-preview",
      "2026-04-02-preview",
      "2026-03-02-preview",
      "2026-02-02-preview",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.ContainerService/preparedImageSpecifications",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-05-02-preview",
      "2026-04-02-preview",
      "2026-03-02-preview",
      "2026-02-02-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.ContainerService",
    "resourceType": "preparedImageSpecifications",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerService/preparedImageSpecifications/{preparedImageSpecificationName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "preparedImageSpecificationName": "name",
    },
    "knownApiVersions": [
      "2026-05-02-preview",
      "2026-04-02-preview",
      "2026-03-02-preview",
      "2026-02-02-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const PreparedImageSpecificationManagedIdentityProfileInput = z.object({
  "resourceId": z.string().describe(
    "The resource ID of the user-assigned managed identity.",
  ),
});

const PreparedImageSpecificationScriptInput = z.object({
  "name": z.string().describe(
    "The name for the customization script. \nMust be unique within the prepared image specification resource.\nCan only contain lowercase alphanumeric,'-' or '.' characters. Set at create; cannot change.",
  ).nullish(),
  "executionPoint": z.string().describe(
    "The stage at which the script is executed.\nSpecifying `NodeImageBuildTime` will ensure changes are persisted into the node image. Known values: NodeImageBuildTime, NodeProvisionTime.",
  ),
  "scriptType": z.string().describe(
    "The runtime environment for the script (e.g. Bash). Known values: Bash, PowerShell.",
  ),
  "script": z.string().describe(
    "The script content to be executed in plain text. Do not include secrets.",
  ).nullish(),
  "postScriptAction": z.string().describe(
    "The action to take after successful script execution. Known values: None, RebootAfter.",
  ).nullish(),
});

const PreparedImageSpecificationPropertiesInput = z.object({
  "containerImages": z.array(z.string()).describe(
    "The list of container images to cache on nodes. See https://kubernetes.io/docs/concepts/containers/images/#image-names",
  ).nullish(),
  "identityProfile": PreparedImageSpecificationManagedIdentityProfileInput
    .describe(
      "The identity used to execute prepared image specification tasks during image build time and provisioning time. \nIf not specified the default agentpool identity will be used.\nThis does not affect provisioned nodes.",
    ).nullish(),
  "version": z.string().describe(
    "The client-provided version of the prepared image specification.",
  ).nullish(),
  "customizationScripts": z.array(PreparedImageSpecificationScriptInput)
    .describe(
      "The scripts to customize the node before or after image capture.",
    ).nullish(),
});

const PreparedImageSpecificationManagedIdentityProfileCreate: z.ZodType = z
  .object({
    "resourceId": z.string().nullish(),
  });

const PreparedImageSpecificationScriptCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "executionPoint": z.string().nullish(),
  "scriptType": z.string().nullish(),
  "script": z.string().nullish(),
  "postScriptAction": z.string().nullish(),
});

const PreparedImageSpecificationPropertiesCreate: z.ZodType = z.object({
  "containerImages": z.array(z.string()).nullish(),
  "identityProfile": PreparedImageSpecificationManagedIdentityProfileCreate
    .nullish(),
  "version": z.string().nullish(),
  "customizationScripts": z.array(PreparedImageSpecificationScriptCreate)
    .nullish(),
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

const PreparedImageSpecificationManagedIdentityProfile = z.looseObject({
  "resourceId": z.string().describe(
    "The resource ID of the user-assigned managed identity.",
  ).nullish(),
  "objectId": z.string().describe("The object ID of the managed identity.")
    .nullish(),
  "clientId": z.string().describe("The client ID of the managed identity.")
    .nullish(),
});

const PreparedImageSpecificationScript = z.looseObject({
  "name": z.string().describe(
    "The name for the customization script. \nMust be unique within the prepared image specification resource.\nCan only contain lowercase alphanumeric,'-' or '.' characters.",
  ).nullish(),
  "executionPoint": z.string().describe(
    "The stage at which the script is executed.\nSpecifying `NodeImageBuildTime` will ensure changes are persisted into the node image.",
  ).nullish(),
  "scriptType": z.string().describe(
    "The runtime environment for the script (e.g. Bash).",
  ).nullish(),
  "script": z.string().describe(
    "The script content to be executed in plain text. Do not include secrets.",
  ).nullish(),
  "postScriptAction": z.string().describe(
    "The action to take after successful script execution.",
  ).nullish(),
});

const PreparedImageSpecificationProperties = z.looseObject({
  "containerImages": z.array(z.string()).describe(
    "The list of container images to cache on nodes. See https://kubernetes.io/docs/concepts/containers/images/#image-names",
  ).nullish(),
  "identityProfile": PreparedImageSpecificationManagedIdentityProfile.describe(
    "The identity used to execute prepared image specification tasks during image build time and provisioning time. \nIf not specified the default agentpool identity will be used.\nThis does not affect provisioned nodes.",
  ).nullish(),
  "version": z.string().describe(
    "The client-provided version of the prepared image specification.",
  ).nullish(),
  "provisioningState": z.union([
    z.string(),
    z.literal("Provisioning"),
    z.literal("Updating"),
    z.literal("Deleting"),
    z.literal("Accepted"),
  ]).describe("The provisioning state of the prepared image specification.")
    .nullish(),
  "customizationScripts": z.array(PreparedImageSpecificationScript).describe(
    "The scripts to customize the node before or after image capture.",
  ).nullish(),
});

const PreparedImageSpecification = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe(
    "The name of the Prepared Image Specification resource.",
  ).nullish(),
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
  "properties": PreparedImageSpecificationProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
  "eTag": z.string().describe(
    "If eTag is provided in the response body, it may also be provided as a header per the normal etag convention.  Entity tags are used for comparing two or more entities from the same requested resource. HTTP/1.1 uses entity tags in the etag (section 14.19), If-Match (section 14.24), If-None-Match (section 14.26), and If-Range (section 14.27) header fields.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": PreparedImageSpecificationPropertiesCreate.nullish(),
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
    "Name of the prepared-image-specification (path parameter preparedImageSpecificationName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": PreparedImageSpecificationPropertiesInput.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.ContainerService/preparedImageSpecifications. Registered at `@swamp/azure/containerservice/prepared-image-specification`. */
export const model = {
  type: "@swamp/azure/containerservice/prepared-image-specification",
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
        "Microsoft.ContainerService/preparedImageSpecifications as last read from Azure",
      schema: PreparedImageSpecification,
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
        "A prepared-image-specification found by list, named from its ARM ID",
      schema: PreparedImageSpecification,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the prepared-image-specification, or converge it to the definition (PUT is idempotent).",
      arguments: z.object({
        "If-Match": z.string().describe(
          "The request should only proceed if the targeted resource's etag matches the value provided.",
        ).optional(),
        "If-None-Match": z.string().describe(
          "The request should only proceed if the targeted resource's etag does not match the value provided.",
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
      description: "Get a prepared image specification at the latest version.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the prepared-image-specification is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update the tags of a prepared image specification.",
      arguments: z.object({
        "If-Match": z.string().describe(
          "The request should only proceed if the targeted resource's etag matches the value provided.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description:
        "Delete a prepared image specification. This operation will be blocked if the resource is in use.",
      arguments: z.object({
        "If-Match": z.string().describe(
          "The request should only proceed if the targeted resource's etag matches the value provided.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List prepared-image-specification resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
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
