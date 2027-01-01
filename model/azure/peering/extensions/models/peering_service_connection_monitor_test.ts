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

// Auto-generated extension model for @swamp/azure/peering/peering-service-connection-monitor-test
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Peering/peeringServices/connectionMonitorTests.
 *
 * The Connection Monitor Test class.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Peering/peeringServices/{peeringServiceName}/connectionMonitorTests/{connectionMonitorTestName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-05-01",
      "2022-10-01",
      "2022-06-01",
      "2022-01-01",
      "2021-06-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Peering/peeringServices/{peeringServiceName}/connectionMonitorTests/{connectionMonitorTestName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-05-01",
      "2022-10-01",
      "2022-06-01",
      "2022-01-01",
      "2021-06-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Peering/peeringServices/{peeringServiceName}/connectionMonitorTests/{connectionMonitorTestName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2025-05-01",
      "2022-10-01",
      "2022-06-01",
      "2022-01-01",
      "2021-06-01",
    ],
  },
  "list:listByPeeringService": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Peering/peeringServices/{peeringServiceName}/connectionMonitorTests",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-05-01",
      "2022-10-01",
      "2022-06-01",
      "2022-01-01",
      "2021-06-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Peering",
    "resourceType": "peeringServices/connectionMonitorTests",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Peering/peeringServices/{peeringServiceName}/connectionMonitorTests/{connectionMonitorTestName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "peeringServiceName": "peeringServiceName",
      "connectionMonitorTestName": "name",
    },
    "knownApiVersions": [
      "2025-05-01",
      "2022-10-01",
      "2022-06-01",
      "2022-01-01",
      "2021-06-01",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-05-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const ConnectionMonitorTestPropertiesInput = z.object({
  "sourceAgent": z.string().describe("The Connection Monitor test source agent")
    .nullish(),
  "destination": z.string().describe("The Connection Monitor test destination")
    .nullish(),
  "destinationPort": z.number().int().describe(
    "The Connection Monitor test destination port",
  ).nullish(),
  "testFrequencyInSec": z.number().int().describe(
    "The Connection Monitor test frequency in seconds",
  ).nullish(),
});

const ConnectionMonitorTestPropertiesCreate: z.ZodType = z.object({
  "sourceAgent": z.string().nullish(),
  "destination": z.string().nullish(),
  "destinationPort": z.number().int().nullish(),
  "testFrequencyInSec": z.number().int().nullish(),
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

const ConnectionMonitorTestProperties = z.looseObject({
  "sourceAgent": z.string().describe("The Connection Monitor test source agent")
    .nullish(),
  "destination": z.string().describe("The Connection Monitor test destination")
    .nullish(),
  "destinationPort": z.number().int().describe(
    "The Connection Monitor test destination port",
  ).nullish(),
  "testFrequencyInSec": z.number().int().describe(
    "The Connection Monitor test frequency in seconds",
  ).nullish(),
  "isTestSuccessful": z.boolean().describe(
    "The flag that indicates if the Connection Monitor test is successful or not.",
  ).nullish(),
  "path": z.array(z.string()).describe(
    "The path representing the Connection Monitor test.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the resource.",
  ).nullish(),
});

const ConnectionMonitorTest = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the connection monitor test")
    .nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": ConnectionMonitorTestProperties.describe(
    "The properties that define a Connection Monitor Test.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": ConnectionMonitorTestPropertiesCreate.nullish(),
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
  "peeringServiceName": z.string().describe(
    "Path parameter peeringServiceName.",
  ).optional(),
  "name": z.string().describe(
    "Name of the peering-service-connection-monitor-test (path parameter connectionMonitorTestName).",
  ).optional(),
  "properties": ConnectionMonitorTestPropertiesInput.describe(
    "The properties that define a Connection Monitor Test.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Peering/peeringServices/connectionMonitorTests. Registered at `@swamp/azure/peering/peering-service-connection-monitor-test`. */
export const model = {
  type: "@swamp/azure/peering/peering-service-connection-monitor-test",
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
        "Microsoft.Peering/peeringServices/connectionMonitorTests as last read from Azure",
      schema: ConnectionMonitorTest,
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
        "A peering-service-connection-monitor-test found by list, named from its ARM ID",
      schema: ConnectionMonitorTest,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the peering-service-connection-monitor-test, or converge it to the definition (PUT is idempotent).",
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
        "Gets an existing connection monitor test with the specified name under the given subscription, resource group and peering service.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the peering-service-connection-monitor-test is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description:
        "Deletes an existing connection monitor test with the specified name under the given subscription, resource group and peering service.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List peering-service-connection-monitor-test resources; each is stored as an item named from its ARM ID. Operations: listByPeeringService.",
      arguments: z.object({
        listOperation: z.enum(["listByPeeringService"]).default(
          "listByPeeringService",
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
