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

// Auto-generated extension model for @swamp/azure/compute-admin/location-artifact-type-publisher-type-version
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Compute.Admin/locations/artifactTypes/publishers/types/versions.
 *
 * Returns requested Virtual Machine Extension Image matching publisher, type, version.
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
  type ModelContext,
  type OpDescriptor,
  readState,
  type ResourceDescriptor,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Compute.Admin/locations/{location}/artifactTypes/VMExtension/publishers/{publisher}/types/{type}/versions/{version}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2015-12-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Compute.Admin/locations/{location}/artifactTypes/VMExtension/publishers/{publisher}/types/{type}/versions/{version}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2015-12-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Compute.Admin/locations/{location}/artifactTypes/VMExtension/publishers/{publisher}/types/{type}/versions/{version}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2015-12-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Compute.Admin",
    "resourceType": "locations/artifactTypes/publishers/types/versions",
    "instancePath":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Compute.Admin/locations/{location}/artifactTypes/VMExtension/publishers/{publisher}/types/{type}/versions/{version}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "location": "location",
      "publisher": "publisher",
      "type": "type",
      "version": "name",
    },
    "knownApiVersions": [
      "2015-12-01-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const AzureBlobInput = z.object({
  "uri": z.string().describe("URI to Azure or AzureStack blob.").nullish(),
});

const VMExtensionPropertiesInput = z.object({
  "vmOsType": z.string().describe(
    "Target virtual machine operating system type necessary for deploying the extension handler. Known values: Unknown, Windows, Linux.",
  ).nullish(),
  "publisher": z.string().describe("The publisher of the VM Extension")
    .nullish(),
  "computeRole": z.string().describe("Compute role").nullish(),
  "vmScaleSetEnabled": z.boolean().describe(
    "Value indicating whether the extension is enabled for virtual machine scale set support.",
  ).nullish(),
  "supportMultipleExtensions": z.boolean().describe(
    "True if supports multiple extensions.",
  ).nullish(),
  "isSystemExtension": z.boolean().describe(
    "Indicates if the extension is for the system.",
  ).nullish(),
  "sourceBlob": AzureBlobInput.describe("URI to Azure or AzureStack blob.")
    .nullish(),
  "provisioningState": z.string().describe(
    "Provisioning state of extension. Known values: Creating, Failed, Succeeded, Canceled.",
  ).nullish(),
});

const AzureBlobCreate: z.ZodType = z.object({
  "uri": z.string().nullish(),
});

const VMExtensionPropertiesCreate: z.ZodType = z.object({
  "vmOsType": z.string().nullish(),
  "publisher": z.string().nullish(),
  "computeRole": z.string().nullish(),
  "vmScaleSetEnabled": z.boolean().nullish(),
  "supportMultipleExtensions": z.boolean().nullish(),
  "isSystemExtension": z.boolean().nullish(),
  "sourceBlob": AzureBlobCreate.nullish(),
  "provisioningState": z.string().nullish(),
});

const AzureBlob = z.looseObject({
  "uri": z.string().describe("URI to Azure or AzureStack blob.").nullish(),
});

const VMExtensionProperties = z.looseObject({
  "vmOsType": z.string().describe(
    "Target virtual machine operating system type necessary for deploying the extension handler.",
  ).nullish(),
  "publisher": z.string().describe("The publisher of the VM Extension")
    .nullish(),
  "computeRole": z.string().describe("Compute role").nullish(),
  "vmScaleSetEnabled": z.boolean().describe(
    "Value indicating whether the extension is enabled for virtual machine scale set support.",
  ).nullish(),
  "supportMultipleExtensions": z.boolean().describe(
    "True if supports multiple extensions.",
  ).nullish(),
  "isSystemExtension": z.boolean().describe(
    "Indicates if the extension is for the system.",
  ).nullish(),
  "sourceBlob": AzureBlob.describe("URI to Azure or AzureStack blob.")
    .nullish(),
  "provisioningState": z.string().describe("Provisioning state of extension.")
    .nullish(),
});

const VMExtension = z.looseObject({
  "id": z.string().describe("ID of the resource.").nullish(),
  "name": z.string().describe("Name of the resource.").nullish(),
  "type": z.string().describe("Type of Resource.").nullish(),
  "location": z.string().describe("Location of the resource.").nullish(),
  "properties": VMExtensionProperties.describe(
    "Inner properties of a Virtual Machine Extension Image.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": VMExtensionPropertiesCreate.nullish(),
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
  "subscriptionId": z.string().describe(
    "Subscription ID; defaults to AZURE_SUBSCRIPTION_ID.",
  ).optional(),
  "location": z.string().describe("Path parameter location.").optional(),
  "publisher": z.string().describe("Path parameter publisher.").optional(),
  "type": z.string().describe("Path parameter type.").optional(),
  "name": z.string().describe(
    "Name of the location-artifact-type-publisher-type-version (path parameter version).",
  ).optional(),
  "properties": VMExtensionPropertiesInput.describe(
    "Properties of a Virtual Machine Extension Image.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Compute.Admin/locations/artifactTypes/publishers/types/versions. Registered at `@swamp/azure/compute-admin/location-artifact-type-publisher-type-version`. */
export const model = {
  type:
    "@swamp/azure/compute-admin/location-artifact-type-publisher-type-version",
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
        "Microsoft.Compute.Admin/locations/artifactTypes/publishers/types/versions as last read from Azure",
      schema: VMExtension,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
    result: {
      description: "Response body of an action",
      schema: z.looseObject({}),
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the location-artifact-type-publisher-type-version, or converge it to the definition (PUT is idempotent).",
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
      description:
        "Returns requested Virtual Machine Extension Image matching publisher, type, version.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the location-artifact-type-publisher-type-version is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Deletes specified Virtual Machine Extension Image.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
  },
};
