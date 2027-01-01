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

// Auto-generated extension model for @swamp/azure/computebulkactions/provider
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.ComputeBulkActions operations with no resource
 * behind them: name checks, a location's capabilities and usages, queries.
 *
 * Methods only: each calls one operation and stores its response as
 * provider-<method>, one version per run. The API version is chosen at run
 * time from the provider registration.
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";
import {
  type ModelContext,
  type OpDescriptor,
  type ResourceDescriptor,
  runAction,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.ComputeBulkActions/locations/{location}/launchBulkInstancesOperations",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-02-01-preview",
    ],
    "pathArgs": {
      "location": "location",
    },
  },
  "virtualMachinesCancelOperations": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.ComputeBulkActions/locations/{location}/virtualMachinesCancelOperations",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "operationIds",
        "wire": "operationIds",
      },
      {
        "arg": "correlationid",
        "wire": "correlationid",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-02-01-preview",
    ],
    "pathArgs": {
      "location": "location",
    },
  },
  "virtualMachinesExecuteCreate": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.ComputeBulkActions/locations/{location}/virtualMachinesExecuteCreate",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "resourceConfigParameters",
        "wire": "resourceConfigParameters",
      },
      {
        "arg": "executionParameters",
        "wire": "executionParameters",
      },
      {
        "arg": "correlationid",
        "wire": "correlationid",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-02-01-preview",
    ],
    "pathArgs": {
      "location": "location",
    },
  },
  "virtualMachinesExecuteDeallocate": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.ComputeBulkActions/locations/{location}/virtualMachinesExecuteDeallocate",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "executionParameters",
        "wire": "executionParameters",
      },
      {
        "arg": "resources",
        "wire": "resources",
      },
      {
        "arg": "correlationid",
        "wire": "correlationid",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-02-01-preview",
    ],
    "pathArgs": {
      "location": "location",
    },
  },
  "virtualMachinesExecuteDelete": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.ComputeBulkActions/locations/{location}/virtualMachinesExecuteDelete",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "executionParameters",
        "wire": "executionParameters",
      },
      {
        "arg": "resources",
        "wire": "resources",
      },
      {
        "arg": "correlationid",
        "wire": "correlationid",
      },
      {
        "arg": "forceDeletion",
        "wire": "forceDeletion",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-02-01-preview",
    ],
    "pathArgs": {
      "location": "location",
    },
  },
  "virtualMachinesExecuteHibernate": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.ComputeBulkActions/locations/{location}/virtualMachinesExecuteHibernate",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "executionParameters",
        "wire": "executionParameters",
      },
      {
        "arg": "resources",
        "wire": "resources",
      },
      {
        "arg": "correlationid",
        "wire": "correlationid",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-02-01-preview",
    ],
    "pathArgs": {
      "location": "location",
    },
  },
  "virtualMachinesExecuteStart": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.ComputeBulkActions/locations/{location}/virtualMachinesExecuteStart",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "executionParameters",
        "wire": "executionParameters",
      },
      {
        "arg": "resources",
        "wire": "resources",
      },
      {
        "arg": "correlationid",
        "wire": "correlationid",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-02-01-preview",
    ],
    "pathArgs": {
      "location": "location",
    },
  },
};

/** One descriptor per method: the provider and the type its path names. */
const RES: Record<string, ResourceDescriptor> = {
  "listBySubscription": {
    "provider": "Microsoft.ComputeBulkActions",
    "resourceType": "locations/launchBulkInstancesOperations",
    "instancePath": "/providers/Microsoft.ComputeBulkActions/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-02-01-preview",
    ],
    "fieldVersions": [],
  },
  "virtualMachinesCancelOperations": {
    "provider": "Microsoft.ComputeBulkActions",
    "resourceType": "locations/virtualMachinesCancelOperations",
    "instancePath": "/providers/Microsoft.ComputeBulkActions/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-02-01-preview",
    ],
    "fieldVersions": [],
  },
  "virtualMachinesExecuteCreate": {
    "provider": "Microsoft.ComputeBulkActions",
    "resourceType": "locations/virtualMachinesExecuteCreate",
    "instancePath": "/providers/Microsoft.ComputeBulkActions/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-02-01-preview",
    ],
    "fieldVersions": [],
  },
  "virtualMachinesExecuteDeallocate": {
    "provider": "Microsoft.ComputeBulkActions",
    "resourceType": "locations/virtualMachinesExecuteDeallocate",
    "instancePath": "/providers/Microsoft.ComputeBulkActions/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-02-01-preview",
    ],
    "fieldVersions": [],
  },
  "virtualMachinesExecuteDelete": {
    "provider": "Microsoft.ComputeBulkActions",
    "resourceType": "locations/virtualMachinesExecuteDelete",
    "instancePath": "/providers/Microsoft.ComputeBulkActions/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-02-01-preview",
    ],
    "fieldVersions": [],
  },
  "virtualMachinesExecuteHibernate": {
    "provider": "Microsoft.ComputeBulkActions",
    "resourceType": "locations/virtualMachinesExecuteHibernate",
    "instancePath": "/providers/Microsoft.ComputeBulkActions/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-02-01-preview",
    ],
    "fieldVersions": [],
  },
  "virtualMachinesExecuteStart": {
    "provider": "Microsoft.ComputeBulkActions",
    "resourceType": "locations/virtualMachinesExecuteStart",
    "instancePath": "/providers/Microsoft.ComputeBulkActions/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-02-01-preview",
    ],
    "fieldVersions": [],
  },
};

const ResourceProvisionPayloadInput = z.object({
  "baseProfile": z.record(z.string(), z.unknown().nullable()).describe(
    "JSON object that contains VM properties that are common across all VMs in this batch (if you want to create 100 VMs in this request, and they all have same vmSize, then include vmSize in baseProfile)",
  ).nullish(),
  "resourceOverrides": z.array(z.record(z.string(), z.unknown().nullable()))
    .describe(
      "JSON array, that contains VM properties that should to be overridden for each VM in the batch (if you want to create 100 VMs, they all need a distinct computerName property, you pass computerNames for each VM in batch in this array), service will merge baseProfile with VM specific overrides and create a merged VMProfile.",
    ).nullish(),
  "resourceCount": z.number().int().describe("Number of VMs to be created"),
  "resourcePrefix": z.string().describe(
    'if resourceOverrides doesn\'t contain "name", service will create name based of prefix and ResourceCount e.g. resourceprefix-0,resourceprefix-1..',
  ).nullish(),
});

const RetryPolicyInput = z.object({
  "retryCount": z.number().int().describe("Retry count for user request")
    .nullish(),
  "retryWindowInMinutes": z.number().int().describe(
    "Retry window in minutes for user request",
  ).nullish(),
});

const ExecutionParametersInput = z.object({
  "optimizationPreference": z.string().describe(
    "Details that could optimize the user's request Known values: Cost, Availability, CostAvailabilityBalanced.",
  ).nullish(),
  "retryPolicy": RetryPolicyInput.describe("Retry policy the user can pass")
    .nullish(),
});

const ResourcesInput = z.object({
  "ids": z.array(z.string()).describe("The resource ids used for the request"),
});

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
});

/** Swamp extension model for Microsoft.ComputeBulkActions operations. Registered at `@swamp/azure/computebulkactions/provider`. */
export const model = {
  type: "@swamp/azure/computebulkactions/provider",
  version: "2027.01.01.1",
  upgrades: [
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
    result: {
      description:
        "Response body of a method, stored as provider-<method>; each run is a new version",
      schema: z.looseObject({}),
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
    secretResult: {
      description:
        "Response body of a method that can return secrets; stored in a vault",
      schema: z.looseObject({}),
      sensitiveOutput: true,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    "listBySubscription": {
      description:
        "List LaunchBulkInstancesOperation resources by subscriptionId.",
      arguments: z.object({
        "location": z.string().describe("Path parameter location."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["listBySubscription"],
          OPS["listBySubscription"],
          "listBySubscription",
          args,
          false,
          "secretResult",
        ),
    },
    "virtualMachinesCancelOperations": {
      description:
        "VirtualMachinesCancelOperations: Cancel a previously submitted (start/deallocate/hibernate) request",
      arguments: z.object({
        "location": z.string().describe("Path parameter location."),
        "operationIds": z.array(z.string()).describe(
          "The list of operation ids to cancel operations on",
        ).nullish(),
        "correlationid": z.string().describe("CorrelationId item").nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["virtualMachinesCancelOperations"],
          OPS["virtualMachinesCancelOperations"],
          "virtualMachinesCancelOperations",
          args,
          false,
        ),
    },
    "virtualMachinesExecuteCreate": {
      description:
        "VirtualMachinesExecuteCreate: Execute create operation for a batch of virtual machines, this operation is triggered as soon as Computeschedule receives it.",
      arguments: z.object({
        "location": z.string().describe("Path parameter location."),
        "resourceConfigParameters": ResourceProvisionPayloadInput.describe(
          "resource creation payload",
        ).nullish(),
        "executionParameters": ExecutionParametersInput.describe(
          "The execution parameters for the request",
        ).nullish(),
        "correlationid": z.string().describe("CorrelationId item").nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["virtualMachinesExecuteCreate"],
          OPS["virtualMachinesExecuteCreate"],
          "virtualMachinesExecuteCreate",
          args,
          false,
        ),
    },
    "virtualMachinesExecuteDeallocate": {
      description:
        "VirtualMachinesExecuteDeallocate: Execute deallocate operation for a batch of virtual machines, this operation is triggered as soon as Computeschedule receives it.",
      arguments: z.object({
        "location": z.string().describe("Path parameter location."),
        "executionParameters": ExecutionParametersInput.describe(
          "The execution parameters for the request",
        ).nullish(),
        "resources": ResourcesInput.describe("The resources for the request")
          .nullish(),
        "correlationid": z.string().describe("CorrelationId item").nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["virtualMachinesExecuteDeallocate"],
          OPS["virtualMachinesExecuteDeallocate"],
          "virtualMachinesExecuteDeallocate",
          args,
          false,
        ),
    },
    "virtualMachinesExecuteDelete": {
      description:
        "VirtualMachinesExecuteDelete: Execute delete operation for a batch of virtual machines, this operation is triggered as soon as Computeschedule receives it.",
      arguments: z.object({
        "location": z.string().describe("Path parameter location."),
        "executionParameters": ExecutionParametersInput.describe(
          "The execution parameters for the request",
        ).nullish(),
        "resources": ResourcesInput.describe("The resources for the request")
          .nullish(),
        "correlationid": z.string().describe("CorrelationId item").nullish(),
        "forceDeletion": z.boolean().describe("Forced delete resource item")
          .nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["virtualMachinesExecuteDelete"],
          OPS["virtualMachinesExecuteDelete"],
          "virtualMachinesExecuteDelete",
          args,
          false,
        ),
    },
    "virtualMachinesExecuteHibernate": {
      description:
        "VirtualMachinesExecuteHibernate: Execute hibernate operation for a batch of virtual machines, this operation is triggered as soon as Computeschedule receives it.",
      arguments: z.object({
        "location": z.string().describe("Path parameter location."),
        "executionParameters": ExecutionParametersInput.describe(
          "The execution parameters for the request",
        ).nullish(),
        "resources": ResourcesInput.describe("The resources for the request")
          .nullish(),
        "correlationid": z.string().describe("CorrelationId item").nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["virtualMachinesExecuteHibernate"],
          OPS["virtualMachinesExecuteHibernate"],
          "virtualMachinesExecuteHibernate",
          args,
          false,
        ),
    },
    "virtualMachinesExecuteStart": {
      description:
        "VirtualMachinesExecuteStart: Execute start operation for a batch of virtual machines, this operation is triggered as soon as Computeschedule receives it.",
      arguments: z.object({
        "location": z.string().describe("Path parameter location."),
        "executionParameters": ExecutionParametersInput.describe(
          "The execution parameters for the request",
        ).nullish(),
        "resources": ResourcesInput.describe("The resources for the request")
          .nullish(),
        "correlationid": z.string().describe("CorrelationId item").nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["virtualMachinesExecuteStart"],
          OPS["virtualMachinesExecuteStart"],
          "virtualMachinesExecuteStart",
          args,
          false,
        ),
    },
  },
};
