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

// Auto-generated extension model for @swamp/azure/network-front-door/network-experiment-profile-experiment
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Network/NetworkExperimentProfiles/Experiments.
 *
 * Gets an Experiment by ExperimentName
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
  runAction,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/NetworkExperimentProfiles/{profileName}/Experiments/{experimentName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-04-01",
      "2025-11-01",
      "2025-10-01",
      "2019-11-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/NetworkExperimentProfiles/{profileName}/Experiments/{experimentName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-04-01",
      "2025-11-01",
      "2025-10-01",
      "2019-11-01",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/NetworkExperimentProfiles/{profileName}/Experiments/{experimentName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-04-01",
      "2025-11-01",
      "2025-10-01",
      "2019-11-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/NetworkExperimentProfiles/{profileName}/Experiments/{experimentName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-04-01",
      "2025-11-01",
      "2025-10-01",
      "2019-11-01",
    ],
  },
  "list:listByProfile": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/NetworkExperimentProfiles/{profileName}/Experiments",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-04-01",
      "2025-11-01",
      "2025-10-01",
      "2019-11-01",
    ],
  },
  "getLatencyScorecards": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/NetworkExperimentProfiles/{profileName}/Experiments/{experimentName}/latencyScorecard",
    "lro": false,
    "query": [
      {
        "arg": "endDateTimeUTC",
        "wire": "endDateTimeUTC",
      },
      {
        "arg": "country",
        "wire": "country",
      },
      {
        "arg": "aggregationInterval",
        "wire": "aggregationInterval",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-04-01",
      "2025-11-01",
      "2025-10-01",
      "2019-11-01",
    ],
  },
  "getTimeseries": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/NetworkExperimentProfiles/{profileName}/Experiments/{experimentName}/timeseries",
    "lro": false,
    "query": [
      {
        "arg": "startDateTimeUTC",
        "wire": "startDateTimeUTC",
      },
      {
        "arg": "endDateTimeUTC",
        "wire": "endDateTimeUTC",
      },
      {
        "arg": "aggregationInterval",
        "wire": "aggregationInterval",
      },
      {
        "arg": "timeseriesType",
        "wire": "timeseriesType",
      },
      {
        "arg": "endpointArg",
        "wire": "endpoint",
      },
      {
        "arg": "country",
        "wire": "country",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-04-01",
      "2025-11-01",
      "2025-10-01",
      "2019-11-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Network",
    "resourceType": "NetworkExperimentProfiles/Experiments",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/NetworkExperimentProfiles/{profileName}/Experiments/{experimentName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "profileName": "profileName",
      "experimentName": "name",
    },
    "knownApiVersions": [
      "2026-04-01",
      "2025-11-01",
      "2025-10-01",
      "2019-11-01",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const EndpointInput = z.object({
  "name": z.string().describe("The name of the endpoint").nullish(),
  "endpoint": z.string().describe("The endpoint URL").nullish(),
});

const EndpointCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "endpoint": z.string().nullish(),
});

const ExperimentPropertiesCreate: z.ZodType = z.object({
  "description": z.string().nullish(),
  "endpointA": EndpointCreate.nullish(),
  "endpointB": EndpointCreate.nullish(),
  "enabledState": z.string().nullish(),
});

const ExperimentUpdatePropertiesUpdate: z.ZodType = z.object({
  "description": z.string().nullish(),
  "enabledState": z.string().nullish(),
});

const Endpoint = z.looseObject({
  "name": z.string().describe("The name of the endpoint").nullish(),
  "endpoint": z.string().describe("The endpoint URL").nullish(),
});

const ExperimentProperties = z.looseObject({
  "description": z.string().describe(
    "The description of the details or intents of the Experiment",
  ).nullish(),
  "endpointA": Endpoint.describe("The endpoint A of an experiment").nullish(),
  "endpointB": Endpoint.describe("The endpoint B of an experiment").nullish(),
  "enabledState": z.string().describe("The state of the Experiment").nullish(),
  "resourceState": z.string().describe("Resource status.").nullish(),
  "status": z.string().describe(
    "The description of Experiment status from the server side",
  ).nullish(),
  "scriptFileUri": z.string().describe(
    "The uri to the Script used in the Experiment",
  ).nullish(),
});

const Experiment = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "name": z.string().describe("Resource name.").nullish(),
  "type": z.string().describe("Resource type.").nullish(),
  "location": z.string().describe("Resource location.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "properties": ExperimentProperties.describe("The properties of an Experiment")
    .nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "location": z.string().nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": ExperimentPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": ExperimentUpdatePropertiesUpdate.nullish(),
});

const REQUIRED: string[] = [];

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
  "profileName": z.string().describe("Path parameter profileName.").optional(),
  "name": z.string().describe(
    "Name of the network-experiment-profile-experiment (path parameter experimentName).",
  ).optional(),
  "location": z.string().describe("Resource location.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "properties": z.object({
    "description": z.string().describe(
      "The description of the details or intents of the Experiment",
    ).nullish(),
    "endpointA": EndpointInput.describe("The endpoint A of an experiment")
      .nullish(),
    "endpointB": EndpointInput.describe("The endpoint B of an experiment")
      .nullish(),
    "enabledState": z.string().describe(
      "The state of the Experiment Known values: Enabled, Disabled.",
    ).nullish(),
  }).describe("The properties of an Experiment").nullish(),
});

/** Swamp extension model for Microsoft.Network/NetworkExperimentProfiles/Experiments. Registered at `@swamp/azure/network-front-door/network-experiment-profile-experiment`. */
export const model = {
  type: "@swamp/azure/network-front-door/network-experiment-profile-experiment",
  version: "2027.01.01.1",
  upgrades: [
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
        "Microsoft.Network/NetworkExperimentProfiles/Experiments as last read from Azure",
      schema: Experiment,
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
        "A network-experiment-profile-experiment found by list, named from its ARM ID",
      schema: Experiment,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the network-experiment-profile-experiment, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets an Experiment by ExperimentName",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the network-experiment-profile-experiment is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Updates an Experiment",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes an Experiment",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List network-experiment-profile-experiment resources; each is stored as an item named from its ARM ID. Operations: listByProfile.",
      arguments: z.object({
        listOperation: z.enum(["listByProfile"]).default("listByProfile")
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
    "getLatencyScorecards": {
      description: "Gets a Latency Scorecard for a given Experiment",
      arguments: z.object({
        "endDateTimeUTC": z.string().describe(
          "The end DateTime of the Latency Scorecard in UTC",
        ).optional(),
        "country": z.string().describe(
          "The country associated with the Latency Scorecard. Values are country ISO codes as specified here- https://www.iso.org/iso-3166-country-codes.html",
        ).optional(),
        "aggregationInterval": z.string().describe(
          "The aggregation interval of the Latency Scorecard Known values: Daily, Weekly, Monthly.",
        ),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getLatencyScorecards"],
          "getLatencyScorecards",
          args,
          false,
        ),
    },
    "getTimeseries": {
      description: "Gets a Timeseries for a given Experiment",
      arguments: z.object({
        "startDateTimeUTC": z.string().describe(
          "The start DateTime of the Timeseries in UTC",
        ),
        "endDateTimeUTC": z.string().describe(
          "The end DateTime of the Timeseries in UTC",
        ),
        "aggregationInterval": z.string().describe(
          "The aggregation interval of the Timeseries Known values: Hourly, Daily.",
        ),
        "timeseriesType": z.string().describe(
          "The type of Timeseries Known values: MeasurementCounts, LatencyP50, LatencyP75, LatencyP95.",
        ),
        "endpointArg": z.string().describe("The specific endpoint").optional(),
        "country": z.string().describe(
          "The country associated with the Timeseries. Values are country ISO codes as specified here- https://www.iso.org/iso-3166-country-codes.html",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getTimeseries"],
          "getTimeseries",
          args,
          false,
        ),
    },
  },
};
