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

// Auto-generated extension model for @swamp/azure/networkfunction/azure-traffic-collector-collector-policy
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.NetworkFunction/azureTrafficCollectors/collectorPolicies.
 *
 * Collector policy resource.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetworkFunction/azureTrafficCollectors/{azureTrafficCollectorName}/collectorPolicies/{collectorPolicyName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2022-11-01",
      "2022-08-01",
      "2022-05-01",
      "2021-09-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetworkFunction/azureTrafficCollectors/{azureTrafficCollectorName}/collectorPolicies/{collectorPolicyName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2022-11-01",
      "2022-08-01",
      "2022-05-01",
      "2021-09-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetworkFunction/azureTrafficCollectors/{azureTrafficCollectorName}/collectorPolicies/{collectorPolicyName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2022-11-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetworkFunction/azureTrafficCollectors/{azureTrafficCollectorName}/collectorPolicies/{collectorPolicyName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2022-11-01",
      "2022-08-01",
      "2022-05-01",
      "2021-09-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetworkFunction/azureTrafficCollectors/{azureTrafficCollectorName}/collectorPolicies",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2022-11-01",
      "2022-08-01",
      "2022-05-01",
      "2021-09-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.NetworkFunction",
    "resourceType": "azureTrafficCollectors/collectorPolicies",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetworkFunction/azureTrafficCollectors/{azureTrafficCollectorName}/collectorPolicies/{collectorPolicyName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "azureTrafficCollectorName": "azureTrafficCollectorName",
      "collectorPolicyName": "name",
    },
    "knownApiVersions": [
      "2022-11-01",
      "2022-08-01",
      "2022-05-01",
      "2021-09-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2022-11-01",
        null,
      ],
      [
        "properties",
        "2022-05-01",
        null,
      ],
      [
        "properties.ingestionPolicy",
        "2022-05-01",
        null,
      ],
      [
        "properties.ingestionPolicy.ingestionType",
        "2022-05-01",
        null,
      ],
      [
        "properties.ingestionPolicy.ingestionSources",
        "2022-05-01",
        null,
      ],
      [
        "properties.ingestionPolicy.ingestionSources[].sourceType",
        "2022-05-01",
        null,
      ],
      [
        "properties.ingestionPolicy.ingestionSources[].resourceId",
        "2022-05-01",
        null,
      ],
      [
        "properties.emissionPolicies",
        "2022-05-01",
        null,
      ],
      [
        "properties.emissionPolicies[].emissionType",
        "2022-05-01",
        null,
      ],
      [
        "properties.emissionPolicies[].emissionDestinations",
        "2022-05-01",
        null,
      ],
      [
        "properties.emissionPolicies[].emissionDestinations[].destinationType",
        "2022-05-01",
        null,
      ],
      [
        "location",
        "2022-08-01",
        null,
      ],
      [
        "tags",
        "2022-08-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const IngestionSourcesPropertiesFormatInput = z.object({
  "sourceType": z.string().describe(
    "Ingestion source type. Known values: Resource.",
  ).nullish(),
  "resourceId": z.string().describe("Resource ID.").nullish(),
});

const IngestionPolicyPropertiesFormatInput = z.object({
  "ingestionType": z.string().describe(
    "The ingestion type. Known values: IPFIX.",
  ).nullish(),
  "ingestionSources": z.array(IngestionSourcesPropertiesFormatInput).describe(
    "Ingestion Sources.",
  ).nullish(),
});

const EmissionPolicyDestinationInput = z.object({
  "destinationType": z.string().describe(
    "Emission destination type. Known values: AzureMonitor.",
  ).nullish(),
});

const EmissionPoliciesPropertiesFormatInput = z.object({
  "emissionType": z.string().describe(
    "Emission format type. Known values: IPFIX.",
  ).nullish(),
  "emissionDestinations": z.array(EmissionPolicyDestinationInput).describe(
    "Emission policy destinations.",
  ).nullish(),
});

const CollectorPolicyPropertiesFormatInput = z.object({
  "ingestionPolicy": IngestionPolicyPropertiesFormatInput.describe(
    "Ingestion policies.",
  ).nullish(),
  "emissionPolicies": z.array(EmissionPoliciesPropertiesFormatInput).describe(
    "Emission policies.",
  ).nullish(),
});

const IngestionSourcesPropertiesFormatCreate: z.ZodType = z.object({
  "sourceType": z.string().nullish(),
  "resourceId": z.string().nullish(),
});

const IngestionPolicyPropertiesFormatCreate: z.ZodType = z.object({
  "ingestionType": z.string().nullish(),
  "ingestionSources": z.array(IngestionSourcesPropertiesFormatCreate).nullish(),
});

const EmissionPolicyDestinationCreate: z.ZodType = z.object({
  "destinationType": z.string().nullish(),
});

const EmissionPoliciesPropertiesFormatCreate: z.ZodType = z.object({
  "emissionType": z.string().nullish(),
  "emissionDestinations": z.array(EmissionPolicyDestinationCreate).nullish(),
});

const CollectorPolicyPropertiesFormatCreate: z.ZodType = z.object({
  "ingestionPolicy": IngestionPolicyPropertiesFormatCreate.nullish(),
  "emissionPolicies": z.array(EmissionPoliciesPropertiesFormatCreate).nullish(),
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

const IngestionSourcesPropertiesFormat = z.looseObject({
  "sourceType": z.string().describe("Ingestion source type.").nullish(),
  "resourceId": z.string().describe("Resource ID.").nullish(),
});

const IngestionPolicyPropertiesFormat = z.looseObject({
  "ingestionType": z.string().describe("The ingestion type.").nullish(),
  "ingestionSources": z.array(IngestionSourcesPropertiesFormat).describe(
    "Ingestion Sources.",
  ).nullish(),
});

const EmissionPolicyDestination = z.looseObject({
  "destinationType": z.string().describe("Emission destination type.")
    .nullish(),
});

const EmissionPoliciesPropertiesFormat = z.looseObject({
  "emissionType": z.string().describe("Emission format type.").nullish(),
  "emissionDestinations": z.array(EmissionPolicyDestination).describe(
    "Emission policy destinations.",
  ).nullish(),
});

const CollectorPolicyPropertiesFormat = z.looseObject({
  "ingestionPolicy": IngestionPolicyPropertiesFormat.describe(
    "Ingestion policies.",
  ).nullish(),
  "emissionPolicies": z.array(EmissionPoliciesPropertiesFormat).describe(
    "Emission policies.",
  ).nullish(),
  "provisioningState": z.string().describe("The provisioning state.").nullish(),
});

const CollectorPolicy = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Collector Policy Name").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": CollectorPolicyPropertiesFormat.describe(
    "Properties of the Collector Policy.",
  ).nullish(),
  "location": z.string().describe("Resource location.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": CollectorPolicyPropertiesFormatCreate.nullish(),
  "location": z.string().nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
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
  "azureTrafficCollectorName": z.string().describe(
    "Path parameter azureTrafficCollectorName.",
  ).optional(),
  "name": z.string().describe(
    "Name of the azure-traffic-collector-collector-policy (path parameter collectorPolicyName).",
  ).optional(),
  "properties": CollectorPolicyPropertiesFormatInput.describe(
    "Properties of the Collector Policy.",
  ).nullish(),
  "location": z.string().describe("Resource location.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
});

/** Swamp extension model for Microsoft.NetworkFunction/azureTrafficCollectors/collectorPolicies. Registered at `@swamp/azure/networkfunction/azure-traffic-collector-collector-policy`. */
export const model = {
  type: "@swamp/azure/networkfunction/azure-traffic-collector-collector-policy",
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
        "Microsoft.NetworkFunction/azureTrafficCollectors/collectorPolicies as last read from Azure",
      schema: CollectorPolicy,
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
        "A azure-traffic-collector-collector-policy found by list, named from its ARM ID",
      schema: CollectorPolicy,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the azure-traffic-collector-collector-policy, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets the collector policy in a specified Traffic Collector",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the azure-traffic-collector-collector-policy is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Updates the specified Collector Policy tags.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes a specified Collector Policy resource.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List azure-traffic-collector-collector-policy resources; each is stored as an item named from its ARM ID. Operations: list.",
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
