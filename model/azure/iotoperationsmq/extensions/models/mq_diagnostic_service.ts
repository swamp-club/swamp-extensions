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

// Auto-generated extension model for @swamp/azure/iotoperationsmq/mq-diagnostic-service
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.IoTOperationsMQ/mq/diagnosticService.
 *
 * MQ diagnostic services resource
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.IoTOperationsMQ/mq/{mqName}/diagnosticService/{diagnosticServiceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-10-04-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.IoTOperationsMQ/mq/{mqName}/diagnosticService/{diagnosticServiceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-10-04-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.IoTOperationsMQ/mq/{mqName}/diagnosticService/{diagnosticServiceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-10-04-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.IoTOperationsMQ/mq/{mqName}/diagnosticService/{diagnosticServiceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2023-10-04-preview",
    ],
  },
  "list:listByMqResource": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.IoTOperationsMQ/mq/{mqName}/diagnosticService",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-10-04-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.IoTOperationsMQ",
    "resourceType": "mq/diagnosticService",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.IoTOperationsMQ/mq/{mqName}/diagnosticService/{diagnosticServiceName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "mqName": "mqName",
      "diagnosticServiceName": "name",
    },
    "knownApiVersions": [
      "2023-10-04-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const ContainerImageInput = z.object({
  "pullPolicy": z.string().describe("Image pull policy.").nullish(),
  "pullSecrets": z.string().meta({ sensitive: true }).describe(
    "Image pull secrets.",
  ).nullish(),
  "repository": z.string().describe("The Docker image name."),
  "tag": z.string().describe("The Docker  image tag."),
});

const ExtendedLocationPropertyInput = z.object({
  "name": z.string().describe("The name of the extended location."),
  "type": z.string().describe(
    "Type of ExtendedLocation. Known values: CustomLocation.",
  ),
});

const ContainerImageCreate: z.ZodType = z.object({
  "pullPolicy": z.string().nullish(),
  "pullSecrets": z.string().nullish(),
  "repository": z.string().nullish(),
  "tag": z.string().nullish(),
});

const DiagnosticServicePropertiesCreate: z.ZodType = z.object({
  "dataExportFrequencySeconds": z.number().int().nullish(),
  "image": ContainerImageCreate.nullish(),
  "logFormat": z.string().nullish(),
  "logLevel": z.string().nullish(),
  "maxDataStorageSize": z.number().int().nullish(),
  "metricsPort": z.number().int().nullish(),
  "openTelemetryTracesCollectorAddr": z.string().nullish(),
  "staleDataTimeoutSeconds": z.number().int().nullish(),
});

const ExtendedLocationPropertyCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "type": z.string().nullish(),
});

const ContainerImageUpdate: z.ZodType = z.object({
  "pullPolicy": z.string().nullish(),
  "pullSecrets": z.string().nullish(),
  "repository": z.string().nullish(),
  "tag": z.string().nullish(),
});

const ResourceUpdateModelPropertiesUpdate: z.ZodType = z.object({
  "dataExportFrequencySeconds": z.number().int().nullish(),
  "image": ContainerImageUpdate.nullish(),
  "logFormat": z.string().nullish(),
  "logLevel": z.string().nullish(),
  "maxDataStorageSize": z.number().int().nullish(),
  "metricsPort": z.number().int().nullish(),
  "openTelemetryTracesCollectorAddr": z.string().nullish(),
  "staleDataTimeoutSeconds": z.number().int().nullish(),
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

const ContainerImage = z.looseObject({
  "pullPolicy": z.string().describe("Image pull policy.").nullish(),
  "pullSecrets": z.string().meta({ sensitive: true }).describe(
    "Image pull secrets.",
  ).nullish(),
  "repository": z.string().describe("The Docker image name.").nullish(),
  "tag": z.string().describe("The Docker  image tag.").nullish(),
});

const DiagnosticServiceProperties = z.looseObject({
  "dataExportFrequencySeconds": z.number().int().describe(
    "The frequency at which the data will be exported.",
  ).nullish(),
  "image": ContainerImage.describe(
    "The details of Diagnostic Service Docker Image.",
  ).nullish(),
  "logFormat": z.string().describe("The format for the logs generated.")
    .nullish(),
  "logLevel": z.string().describe("The format for the logs generated.")
    .nullish(),
  "maxDataStorageSize": z.number().int().describe(
    "The maximum data stored in MiB.",
  ).nullish(),
  "metricsPort": z.number().int().describe(
    "The port at which metrics is exposed.",
  ).nullish(),
  "openTelemetryTracesCollectorAddr": z.string().describe(
    "The destination to collect traces. Diagnostic service will push traces to this endpoint",
  ).nullish(),
  "provisioningState": z.union([
    z.string(),
    z.string(),
    z.literal("Provisioning"),
    z.literal("Updating"),
    z.literal("Deleting"),
    z.literal("Accepted"),
  ]).describe("The status of the last operation.").nullish(),
  "staleDataTimeoutSeconds": z.number().int().describe(
    "Metric inactivity timeout.",
  ).nullish(),
});

const ExtendedLocationProperty = z.looseObject({
  "name": z.string().describe("The name of the extended location.").nullish(),
  "type": z.string().describe("Type of ExtendedLocation.").nullish(),
});

const DiagnosticServiceResource = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Name of MQ diagnostic resource").nullish(),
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
  "properties": DiagnosticServiceProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
  "extendedLocation": ExtendedLocationProperty.describe("Extended Location")
    .nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": DiagnosticServicePropertiesCreate.nullish(),
  "extendedLocation": ExtendedLocationPropertyCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": ResourceUpdateModelPropertiesUpdate.nullish(),
});

const REQUIRED: string[] = ["location", "extendedLocation"];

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
  "mqName": z.string().describe("Path parameter mqName.").optional(),
  "name": z.string().describe(
    "Name of the mq-diagnostic-service (path parameter diagnosticServiceName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": z.object({
    "dataExportFrequencySeconds": z.number().int().describe(
      "The frequency at which the data will be exported.",
    ).nullish(),
    "image": ContainerImageInput.describe(
      "The details of Diagnostic Service Docker Image.",
    ).nullish(),
    "logFormat": z.string().describe("The format for the logs generated.")
      .nullish(),
    "logLevel": z.string().describe("The format for the logs generated.")
      .nullish(),
    "maxDataStorageSize": z.number().int().describe(
      "The maximum data stored in MiB.",
    ).nullish(),
    "metricsPort": z.number().int().describe(
      "The port at which metrics is exposed.",
    ).nullish(),
    "openTelemetryTracesCollectorAddr": z.string().describe(
      "The destination to collect traces. Diagnostic service will push traces to this endpoint",
    ).nullish(),
    "staleDataTimeoutSeconds": z.number().int().describe(
      "Metric inactivity timeout.",
    ).nullish(),
  }).describe("The resource-specific properties for this resource.").nullish(),
  "extendedLocation": ExtendedLocationPropertyInput.describe(
    "Extended Location Set at create; cannot change.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.IoTOperationsMQ/mq/diagnosticService. Registered at `@swamp/azure/iotoperationsmq/mq-diagnostic-service`. */
export const model = {
  type: "@swamp/azure/iotoperationsmq/mq-diagnostic-service",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, mqName, name, tags, location, properties, extendedLocation",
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
        "Microsoft.IoTOperationsMQ/mq/diagnosticService as last read from Azure",
      schema: DiagnosticServiceResource,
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
        "A mq-diagnostic-service found by list, named from its ARM ID",
      schema: DiagnosticServiceResource,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the mq-diagnostic-service, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a DiagnosticServiceResource",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the mq-diagnostic-service is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update a DiagnosticServiceResource",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete a DiagnosticServiceResource",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List mq-diagnostic-service resources; each is stored as an item named from its ARM ID. Operations: listByMqResource.",
      arguments: z.object({
        listOperation: z.enum(["listByMqResource"]).default("listByMqResource")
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
