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

// Auto-generated extension model for @swamp/azure/workloads/monitor-provider-instance
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Workloads/monitors/providerInstances.
 *
 * A provider instance associated with SAP monitor.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Workloads/monitors/{monitorName}/providerInstances/{providerInstanceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-02-01-preview",
      "2023-12-01-preview",
      "2023-10-01-preview",
      "2023-04-01",
      "2022-11-01-preview",
      "2021-12-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Workloads/monitors/{monitorName}/providerInstances/{providerInstanceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-02-01-preview",
      "2023-12-01-preview",
      "2023-10-01-preview",
      "2023-04-01",
      "2022-11-01-preview",
      "2021-12-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Workloads/monitors/{monitorName}/providerInstances/{providerInstanceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2024-02-01-preview",
      "2023-12-01-preview",
      "2023-10-01-preview",
      "2023-04-01",
      "2022-11-01-preview",
      "2021-12-01-preview",
    ],
  },
  "list:listByMonitor": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Workloads/monitors/{monitorName}/providerInstances",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-02-01-preview",
      "2023-12-01-preview",
      "2023-10-01-preview",
      "2023-04-01",
      "2022-11-01-preview",
      "2021-12-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Workloads",
    "resourceType": "monitors/providerInstances",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Workloads/monitors/{monitorName}/providerInstances/{providerInstanceName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "monitorName": "monitorName",
      "providerInstanceName": "name",
    },
    "knownApiVersions": [
      "2024-02-01-preview",
      "2023-12-01-preview",
      "2023-10-01-preview",
      "2023-04-01",
      "2022-11-01-preview",
      "2021-12-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2023-12-01-preview",
        null,
      ],
      [
        "properties",
        "2023-04-01",
        null,
      ],
      [
        "properties.providerSettings",
        "2023-04-01",
        null,
      ],
      [
        "properties.providerSettings.providerType",
        "2023-04-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const ProviderSpecificPropertiesInput: z.ZodType = z.looseObject({
  "providerType": z.string().describe(
    "The provider type. For example, the value can be SapHana. Set at create; cannot change.",
  ),
});

const ProviderInstancePropertiesInput: z.ZodType = z.object({
  "providerSettings": ProviderSpecificPropertiesInput.describe(
    "Defines the provider specific properties.",
  ).nullish(),
});

const HanaDbProviderInstancePropertiesCreate: z.ZodType = z.object({
  "providerType": z.literal("SapHana"),
  "hostname": z.string().nullish(),
  "dbName": z.string().nullish(),
  "sqlPort": z.string().nullish(),
  "instanceNumber": z.string().nullish(),
  "dbUsername": z.string().nullish(),
  "dbPassword": z.string().nullish(),
  "dbPasswordUri": z.string().nullish(),
  "sslCertificateUri": z.string().nullish(),
  "sslHostNameInCertificate": z.string().nullish(),
  "sslPreference": z.string().nullish(),
  "sapSid": z.string().nullish(),
});

const SapNetWeaverProviderInstancePropertiesCreate: z.ZodType = z.object({
  "providerType": z.literal("SapNetWeaver"),
  "sapSid": z.string().nullish(),
  "sapHostname": z.string().nullish(),
  "sapInstanceNr": z.string().nullish(),
  "sapHostFileEntries": z.array(z.string()).nullish(),
  "sapUsername": z.string().nullish(),
  "sapPassword": z.string().nullish(),
  "sapPasswordUri": z.string().nullish(),
  "sapClientId": z.string().nullish(),
  "sapPortNumber": z.string().nullish(),
  "sslCertificateUri": z.string().nullish(),
  "sslPreference": z.string().nullish(),
});

const PrometheusOsProviderInstancePropertiesCreate: z.ZodType = z.object({
  "providerType": z.literal("PrometheusOS"),
  "prometheusUrl": z.string().nullish(),
  "sslPreference": z.string().nullish(),
  "sslCertificateUri": z.string().nullish(),
  "sapSid": z.string().nullish(),
});

const Db2ProviderInstancePropertiesCreate: z.ZodType = z.object({
  "providerType": z.literal("Db2"),
  "hostname": z.string().nullish(),
  "dbName": z.string().nullish(),
  "dbPort": z.string().nullish(),
  "dbUsername": z.string().nullish(),
  "dbPassword": z.string().nullish(),
  "dbPasswordUri": z.string().nullish(),
  "sapSid": z.string().nullish(),
  "sslPreference": z.string().nullish(),
  "sslCertificateUri": z.string().nullish(),
});

const PrometheusHaClusterProviderInstancePropertiesCreate: z.ZodType = z.object(
  {
    "providerType": z.literal("PrometheusHaCluster"),
    "prometheusUrl": z.string().nullish(),
    "hostname": z.string().nullish(),
    "sid": z.string().nullish(),
    "clusterName": z.string().nullish(),
    "sslPreference": z.string().nullish(),
    "sslCertificateUri": z.string().nullish(),
  },
);

const MsSqlServerProviderInstancePropertiesCreate: z.ZodType = z.object({
  "providerType": z.literal("MsSqlServer"),
  "hostname": z.string().nullish(),
  "dbPort": z.string().nullish(),
  "dbUsername": z.string().nullish(),
  "dbPassword": z.string().nullish(),
  "dbPasswordUri": z.string().nullish(),
  "sapSid": z.string().nullish(),
  "sslPreference": z.string().nullish(),
  "sslCertificateUri": z.string().nullish(),
});

const OracleProviderInstancePropertiesCreate: z.ZodType = z.object({
  "providerType": z.literal("Oracle"),
  "hostname": z.string().nullish(),
  "dbPort": z.string().nullish(),
  "dbName": z.string().nullish(),
  "dbUsername": z.string().nullish(),
  "dbPassword": z.string().nullish(),
  "dbPasswordUri": z.string().nullish(),
  "sapSid": z.string().nullish(),
  "sslPreference": z.string().nullish(),
  "sslCertificateUri": z.string().nullish(),
});

const ProviderSpecificPropertiesCreate: z.ZodType = z.union([
  HanaDbProviderInstancePropertiesCreate,
  SapNetWeaverProviderInstancePropertiesCreate,
  PrometheusOsProviderInstancePropertiesCreate,
  Db2ProviderInstancePropertiesCreate,
  PrometheusHaClusterProviderInstancePropertiesCreate,
  MsSqlServerProviderInstancePropertiesCreate,
  OracleProviderInstancePropertiesCreate,
  z.object({
    "providerType": z.string().nullish(),
  }),
]);

const ProviderInstancePropertiesCreate: z.ZodType = z.object({
  "providerSettings": ProviderSpecificPropertiesCreate.nullish(),
});

const SystemData: z.ZodType = z.looseObject({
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

const Health: z.ZodType = z.looseObject({
  "healthState": z.string().describe("Health state of the resource").nullish(),
  "impactingReasons": z.string().describe("Reasons impacting health state")
    .nullish(),
});

const ErrorAdditionalInfo: z.ZodType = z.looseObject({
  "type": z.string().describe("The additional info type.").nullish(),
  "info": z.unknown().describe("The additional info.").nullish(),
});

const ErrorDetail: z.ZodType = z.looseObject({
  "code": z.string().describe("The error code.").nullish(),
  "message": z.string().describe("The error message.").nullish(),
  "target": z.string().describe("The error target.").nullish(),
  "details": z.array(z.lazy(() => ErrorDetail)).describe("The error details.")
    .nullish(),
  "additionalInfo": z.array(ErrorAdditionalInfo).describe(
    "The error additional info.",
  ).nullish(),
});

const ProviderSpecificProperties: z.ZodType = z.looseObject({
  "providerType": z.string().describe(
    "The provider type. For example, the value can be SapHana.",
  ).nullish(),
});

const ProviderInstanceProperties: z.ZodType = z.looseObject({
  "provisioningState": z.string().describe(
    "State of provisioning of the provider instance",
  ).nullish(),
  "health": Health.describe("Resource health details").nullish(),
  "errors": ErrorDetail.describe("Defines the provider instance errors.")
    .nullish(),
  "providerSettings": ProviderSpecificProperties.describe(
    "Defines the provider specific properties.",
  ).nullish(),
});

const ProviderInstance: z.ZodType = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Name of the provider instance.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": ProviderInstanceProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": ProviderInstancePropertiesCreate.nullish(),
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
  "resourceGroupName": z.string().describe("Path parameter resourceGroupName.")
    .optional(),
  "monitorName": z.string().describe("Path parameter monitorName.").optional(),
  "name": z.string().describe(
    "Name of the monitor-provider-instance (path parameter providerInstanceName).",
  ).optional(),
  "properties": ProviderInstancePropertiesInput.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Workloads/monitors/providerInstances. Registered at `@swamp/azure/workloads/monitor-provider-instance`. */
export const model = {
  type: "@swamp/azure/workloads/monitor-provider-instance",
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
        "Microsoft.Workloads/monitors/providerInstances as last read from Azure",
      schema: ProviderInstance,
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
        "A monitor-provider-instance found by list, named from its ARM ID",
      schema: ProviderInstance,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the monitor-provider-instance, or converge it to the definition (PUT is idempotent).",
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
        "Gets properties of a provider instance for the specified subscription, resource group, SAP monitor name, and resource name.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the monitor-provider-instance is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description:
        "Deletes a provider instance for the specified subscription, resource group, SAP monitor name, and resource name.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List monitor-provider-instance resources; each is stored as an item named from its ARM ID. Operations: listByMonitor.",
      arguments: z.object({
        listOperation: z.enum(["listByMonitor"]).default("listByMonitor")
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
