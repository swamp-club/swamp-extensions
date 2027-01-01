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

// Auto-generated extension model for @swamp/azure/app/managed-environment-dapr-component-resiliency-policy
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.App/managedEnvironments/daprComponents/resiliencyPolicies.
 *
 * Dapr Component Resiliency Policy.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.App/managedEnvironments/{environmentName}/daprComponents/{componentName}/resiliencyPolicies/{name}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01",
      "2025-10-02-preview",
      "2025-02-02-preview",
      "2024-10-02-preview",
      "2024-08-02-preview",
      "2024-02-02-preview",
      "2023-11-02-preview",
      "2023-08-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.App/managedEnvironments/{environmentName}/daprComponents/{componentName}/resiliencyPolicies/{name}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01",
      "2025-10-02-preview",
      "2025-02-02-preview",
      "2024-10-02-preview",
      "2024-08-02-preview",
      "2024-02-02-preview",
      "2023-11-02-preview",
      "2023-08-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.App/managedEnvironments/{environmentName}/daprComponents/{componentName}/resiliencyPolicies/{name}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-07-01",
      "2025-10-02-preview",
      "2025-02-02-preview",
      "2024-10-02-preview",
      "2024-08-02-preview",
      "2024-02-02-preview",
      "2023-11-02-preview",
      "2023-08-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.App/managedEnvironments/{environmentName}/daprComponents/{componentName}/resiliencyPolicies",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01",
      "2025-10-02-preview",
      "2025-02-02-preview",
      "2024-10-02-preview",
      "2024-08-02-preview",
      "2024-02-02-preview",
      "2023-11-02-preview",
      "2023-08-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.App",
    "resourceType": "managedEnvironments/daprComponents/resiliencyPolicies",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.App/managedEnvironments/{environmentName}/daprComponents/{componentName}/resiliencyPolicies/{name}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "environmentName": "environmentName",
      "componentName": "componentName",
      "name": "name",
    },
    "knownApiVersions": [
      "2026-07-01",
      "2025-10-02-preview",
      "2025-02-02-preview",
      "2024-10-02-preview",
      "2024-08-02-preview",
      "2024-02-02-preview",
      "2023-11-02-preview",
      "2023-08-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2026-01-01",
        null,
      ],
      [
        "properties",
        "2026-01-01",
        null,
      ],
      [
        "properties.inboundPolicy",
        "2026-01-01",
        null,
      ],
      [
        "properties.inboundPolicy.httpRetryPolicy",
        "2026-01-01",
        null,
      ],
      [
        "properties.inboundPolicy.httpRetryPolicy.maxRetries",
        "2026-01-01",
        null,
      ],
      [
        "properties.inboundPolicy.httpRetryPolicy.retryBackOff",
        "2026-01-01",
        null,
      ],
      [
        "properties.inboundPolicy.httpRetryPolicy.retryBackOff.initialDelayInMilliseconds",
        "2026-01-01",
        null,
      ],
      [
        "properties.inboundPolicy.httpRetryPolicy.retryBackOff.maxIntervalInMilliseconds",
        "2026-01-01",
        null,
      ],
      [
        "properties.inboundPolicy.timeoutPolicy",
        "2026-01-01",
        null,
      ],
      [
        "properties.inboundPolicy.timeoutPolicy.responseTimeoutInSeconds",
        "2026-01-01",
        null,
      ],
      [
        "properties.inboundPolicy.circuitBreakerPolicy",
        "2026-01-01",
        null,
      ],
      [
        "properties.inboundPolicy.circuitBreakerPolicy.consecutiveErrors",
        "2026-01-01",
        null,
      ],
      [
        "properties.inboundPolicy.circuitBreakerPolicy.timeoutInSeconds",
        "2026-01-01",
        null,
      ],
      [
        "properties.inboundPolicy.circuitBreakerPolicy.intervalInSeconds",
        "2026-01-01",
        null,
      ],
      [
        "properties.outboundPolicy",
        "2026-01-01",
        null,
      ],
      [
        "properties.outboundPolicy.httpRetryPolicy",
        "2026-01-01",
        null,
      ],
      [
        "properties.outboundPolicy.httpRetryPolicy.maxRetries",
        "2026-01-01",
        null,
      ],
      [
        "properties.outboundPolicy.httpRetryPolicy.retryBackOff",
        "2026-01-01",
        null,
      ],
      [
        "properties.outboundPolicy.httpRetryPolicy.retryBackOff.initialDelayInMilliseconds",
        "2026-01-01",
        null,
      ],
      [
        "properties.outboundPolicy.httpRetryPolicy.retryBackOff.maxIntervalInMilliseconds",
        "2026-01-01",
        null,
      ],
      [
        "properties.outboundPolicy.timeoutPolicy",
        "2026-01-01",
        null,
      ],
      [
        "properties.outboundPolicy.timeoutPolicy.responseTimeoutInSeconds",
        "2026-01-01",
        null,
      ],
      [
        "properties.outboundPolicy.circuitBreakerPolicy",
        "2026-01-01",
        null,
      ],
      [
        "properties.outboundPolicy.circuitBreakerPolicy.consecutiveErrors",
        "2026-01-01",
        null,
      ],
      [
        "properties.outboundPolicy.circuitBreakerPolicy.timeoutInSeconds",
        "2026-01-01",
        null,
      ],
      [
        "properties.outboundPolicy.circuitBreakerPolicy.intervalInSeconds",
        "2026-01-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const DaprComponentResiliencyPolicyHttpRetryBackOffConfigurationInput = z
  .object({
    "initialDelayInMilliseconds": z.number().int().describe(
      "The optional initial delay in milliseconds before an operation is retried",
    ).nullish(),
    "maxIntervalInMilliseconds": z.number().int().describe(
      "The optional maximum time interval in milliseconds between retry attempts",
    ).nullish(),
  });

const DaprComponentResiliencyPolicyHttpRetryPolicyConfigurationInput = z.object(
  {
    "maxRetries": z.number().int().describe(
      "The optional maximum number of retries",
    ).nullish(),
    "retryBackOff":
      DaprComponentResiliencyPolicyHttpRetryBackOffConfigurationInput.describe(
        "The optional retry backoff configuration",
      ).nullish(),
  },
);

const DaprComponentResiliencyPolicyTimeoutPolicyConfigurationInput = z.object({
  "responseTimeoutInSeconds": z.number().int().describe(
    "The optional response timeout in seconds",
  ).nullish(),
});

const DaprComponentResiliencyPolicyCircuitBreakerPolicyConfigurationInput = z
  .object({
    "consecutiveErrors": z.number().int().describe(
      "The number of consecutive errors before the circuit is opened.",
    ).nullish(),
    "timeoutInSeconds": z.number().int().describe(
      "The interval in seconds until a retry attempt is made after the circuit is opened.",
    ).nullish(),
    "intervalInSeconds": z.number().int().describe(
      "The optional interval in seconds after which the error count resets to 0. An interval of 0 will never reset. If not specified, the timeoutInSeconds value will be used.",
    ).nullish(),
  });

const DaprComponentResiliencyPolicyConfigurationInput = z.object({
  "httpRetryPolicy":
    DaprComponentResiliencyPolicyHttpRetryPolicyConfigurationInput.describe(
      "The optional HTTP retry policy configuration",
    ).nullish(),
  "timeoutPolicy": DaprComponentResiliencyPolicyTimeoutPolicyConfigurationInput
    .describe("The optional timeout policy configuration").nullish(),
  "circuitBreakerPolicy":
    DaprComponentResiliencyPolicyCircuitBreakerPolicyConfigurationInput
      .describe("The optional circuit breaker policy configuration").nullish(),
});

const DaprComponentResiliencyPolicyPropertiesInput = z.object({
  "inboundPolicy": DaprComponentResiliencyPolicyConfigurationInput.describe(
    "The optional inbound component resiliency policy configuration",
  ).nullish(),
  "outboundPolicy": DaprComponentResiliencyPolicyConfigurationInput.describe(
    "The optional outbound component resiliency policy configuration",
  ).nullish(),
});

const DaprComponentResiliencyPolicyHttpRetryBackOffConfigurationCreate:
  z.ZodType = z.object({
    "initialDelayInMilliseconds": z.number().int().nullish(),
    "maxIntervalInMilliseconds": z.number().int().nullish(),
  });

const DaprComponentResiliencyPolicyHttpRetryPolicyConfigurationCreate:
  z.ZodType = z.object({
    "maxRetries": z.number().int().nullish(),
    "retryBackOff":
      DaprComponentResiliencyPolicyHttpRetryBackOffConfigurationCreate
        .nullish(),
  });

const DaprComponentResiliencyPolicyTimeoutPolicyConfigurationCreate: z.ZodType =
  z.object({
    "responseTimeoutInSeconds": z.number().int().nullish(),
  });

const DaprComponentResiliencyPolicyCircuitBreakerPolicyConfigurationCreate:
  z.ZodType = z.object({
    "consecutiveErrors": z.number().int().nullish(),
    "timeoutInSeconds": z.number().int().nullish(),
    "intervalInSeconds": z.number().int().nullish(),
  });

const DaprComponentResiliencyPolicyConfigurationCreate: z.ZodType = z.object({
  "httpRetryPolicy":
    DaprComponentResiliencyPolicyHttpRetryPolicyConfigurationCreate.nullish(),
  "timeoutPolicy": DaprComponentResiliencyPolicyTimeoutPolicyConfigurationCreate
    .nullish(),
  "circuitBreakerPolicy":
    DaprComponentResiliencyPolicyCircuitBreakerPolicyConfigurationCreate
      .nullish(),
});

const DaprComponentResiliencyPolicyPropertiesCreate: z.ZodType = z.object({
  "inboundPolicy": DaprComponentResiliencyPolicyConfigurationCreate.nullish(),
  "outboundPolicy": DaprComponentResiliencyPolicyConfigurationCreate.nullish(),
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

const DaprComponentResiliencyPolicyHttpRetryBackOffConfiguration = z
  .looseObject({
    "initialDelayInMilliseconds": z.number().int().describe(
      "The optional initial delay in milliseconds before an operation is retried",
    ).nullish(),
    "maxIntervalInMilliseconds": z.number().int().describe(
      "The optional maximum time interval in milliseconds between retry attempts",
    ).nullish(),
  });

const DaprComponentResiliencyPolicyHttpRetryPolicyConfiguration = z.looseObject(
  {
    "maxRetries": z.number().int().describe(
      "The optional maximum number of retries",
    ).nullish(),
    "retryBackOff": DaprComponentResiliencyPolicyHttpRetryBackOffConfiguration
      .describe("The optional retry backoff configuration").nullish(),
  },
);

const DaprComponentResiliencyPolicyTimeoutPolicyConfiguration = z.looseObject({
  "responseTimeoutInSeconds": z.number().int().describe(
    "The optional response timeout in seconds",
  ).nullish(),
});

const DaprComponentResiliencyPolicyCircuitBreakerPolicyConfiguration = z
  .looseObject({
    "consecutiveErrors": z.number().int().describe(
      "The number of consecutive errors before the circuit is opened.",
    ).nullish(),
    "timeoutInSeconds": z.number().int().describe(
      "The interval in seconds until a retry attempt is made after the circuit is opened.",
    ).nullish(),
    "intervalInSeconds": z.number().int().describe(
      "The optional interval in seconds after which the error count resets to 0. An interval of 0 will never reset. If not specified, the timeoutInSeconds value will be used.",
    ).nullish(),
  });

const DaprComponentResiliencyPolicyConfiguration = z.looseObject({
  "httpRetryPolicy": DaprComponentResiliencyPolicyHttpRetryPolicyConfiguration
    .describe("The optional HTTP retry policy configuration").nullish(),
  "timeoutPolicy": DaprComponentResiliencyPolicyTimeoutPolicyConfiguration
    .describe("The optional timeout policy configuration").nullish(),
  "circuitBreakerPolicy":
    DaprComponentResiliencyPolicyCircuitBreakerPolicyConfiguration.describe(
      "The optional circuit breaker policy configuration",
    ).nullish(),
});

const DaprComponentResiliencyPolicyProperties = z.looseObject({
  "inboundPolicy": DaprComponentResiliencyPolicyConfiguration.describe(
    "The optional inbound component resiliency policy configuration",
  ).nullish(),
  "outboundPolicy": DaprComponentResiliencyPolicyConfiguration.describe(
    "The optional outbound component resiliency policy configuration",
  ).nullish(),
});

const DaprComponentResiliencyPolicy = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Name of the Dapr Component Resiliency Policy.")
    .nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": DaprComponentResiliencyPolicyProperties.describe(
    "Dapr Component Resiliency Policy resource specific properties",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": DaprComponentResiliencyPolicyPropertiesCreate.nullish(),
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
  "environmentName": z.string().describe("Path parameter environmentName.")
    .optional(),
  "componentName": z.string().describe("Path parameter componentName.")
    .optional(),
  "name": z.string().describe(
    "Name of the managed-environment-dapr-component-resiliency-policy (path parameter name).",
  ).optional(),
  "properties": DaprComponentResiliencyPolicyPropertiesInput.describe(
    "Dapr Component Resiliency Policy resource specific properties",
  ).nullish(),
});

/** Swamp extension model for Microsoft.App/managedEnvironments/daprComponents/resiliencyPolicies. Registered at `@swamp/azure/app/managed-environment-dapr-component-resiliency-policy`. */
export const model = {
  type: "@swamp/azure/app/managed-environment-dapr-component-resiliency-policy",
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
        "Microsoft.App/managedEnvironments/daprComponents/resiliencyPolicies as last read from Azure",
      schema: DaprComponentResiliencyPolicy,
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
        "A managed-environment-dapr-component-resiliency-policy found by list, named from its ARM ID",
      schema: DaprComponentResiliencyPolicy,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the managed-environment-dapr-component-resiliency-policy, or converge it to the definition (PUT is idempotent).",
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
        "Gets the details of a resiliency policy for a Dapr component.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the managed-environment-dapr-component-resiliency-policy is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Delete a resiliency policy for a Dapr component.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List managed-environment-dapr-component-resiliency-policy resources; each is stored as an item named from its ARM ID. Operations: list.",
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
