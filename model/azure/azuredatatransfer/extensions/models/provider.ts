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

// Auto-generated extension model for @swamp/azure/azuredatatransfer/provider
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.AzureDataTransfer operations with no resource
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
  "listApprovedSchemas": {
    "verb": "POST",
    "path": "/providers/Microsoft.AzureDataTransfer/listApprovedSchemas",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "pipeline",
        "wire": "pipeline",
      },
      {
        "arg": "direction",
        "wire": "direction",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-29-preview",
      "2026-02-06-preview",
      "2025-10-10-preview",
      "2025-05-30-preview",
      "2025-05-21",
      "2025-04-11-preview",
      "2025-03-01-preview",
      "2024-09-27",
      "2024-09-11",
      "2024-05-07",
      "2024-01-25",
      "2023-10-11-preview",
    ],
  },
  "listFlowProfiles": {
    "verb": "POST",
    "path": "/providers/Microsoft.AzureDataTransfer/listFlowProfiles",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "pipeline",
        "wire": "pipeline",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-29-preview",
      "2026-02-06-preview",
      "2025-10-10-preview",
      "2025-05-30-preview",
    ],
  },
  "listFlowProfilesOld": {
    "verb": "POST",
    "path": "/providers/Microsoft.AzureDataTransfer/listFlowProfilesOld",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "pipeline",
        "wire": "pipeline",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-05-30-preview",
    ],
  },
  "listPipelineMetadata": {
    "verb": "POST",
    "path": "/providers/Microsoft.AzureDataTransfer/listPipelineMetadata",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "pipeline",
        "wire": "pipeline",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-29-preview",
      "2026-02-06-preview",
    ],
  },
  "validateSchema": {
    "verb": "POST",
    "path": "/providers/Microsoft.AzureDataTransfer/validateSchema",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "id",
        "wire": "id",
      },
      {
        "arg": "connectionId",
        "wire": "connectionId",
      },
      {
        "arg": "status",
        "wire": "status",
      },
      {
        "arg": "name",
        "wire": "name",
      },
      {
        "arg": "content",
        "wire": "content",
      },
      {
        "arg": "direction",
        "wire": "direction",
      },
      {
        "arg": "schemaUri",
        "wire": "schemaUri",
      },
      {
        "arg": "schemaType",
        "wire": "schemaType",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-29-preview",
      "2026-02-06-preview",
      "2025-10-10-preview",
      "2025-05-30-preview",
      "2025-05-21",
      "2025-04-11-preview",
      "2025-03-01-preview",
      "2024-09-27",
      "2024-09-11",
      "2024-05-07",
      "2024-01-25",
      "2023-10-11-preview",
    ],
  },
};

/** One descriptor per method: the provider and the type its path names. */
const RES: Record<string, ResourceDescriptor> = {
  "listApprovedSchemas": {
    "provider": "Microsoft.AzureDataTransfer",
    "resourceType": "listApprovedSchemas",
    "instancePath": "/providers/Microsoft.AzureDataTransfer/provider",
    "pathParams": {},
    "knownApiVersions": [
      "2026-06-29-preview",
      "2026-02-06-preview",
      "2025-10-10-preview",
      "2025-05-30-preview",
      "2025-05-21",
      "2025-04-11-preview",
      "2025-03-01-preview",
      "2024-09-27",
      "2024-09-11",
      "2024-05-07",
      "2024-01-25",
      "2023-10-11-preview",
    ],
    "fieldVersions": [],
  },
  "listFlowProfiles": {
    "provider": "Microsoft.AzureDataTransfer",
    "resourceType": "listFlowProfiles",
    "instancePath": "/providers/Microsoft.AzureDataTransfer/provider",
    "pathParams": {},
    "knownApiVersions": [
      "2026-06-29-preview",
      "2026-02-06-preview",
      "2025-10-10-preview",
      "2025-05-30-preview",
    ],
    "fieldVersions": [],
  },
  "listFlowProfilesOld": {
    "provider": "Microsoft.AzureDataTransfer",
    "resourceType": "listFlowProfilesOld",
    "instancePath": "/providers/Microsoft.AzureDataTransfer/provider",
    "pathParams": {},
    "knownApiVersions": [
      "2025-05-30-preview",
    ],
    "fieldVersions": [],
  },
  "listPipelineMetadata": {
    "provider": "Microsoft.AzureDataTransfer",
    "resourceType": "listPipelineMetadata",
    "instancePath": "/providers/Microsoft.AzureDataTransfer/provider",
    "pathParams": {},
    "knownApiVersions": [
      "2026-06-29-preview",
      "2026-02-06-preview",
    ],
    "fieldVersions": [],
  },
  "validateSchema": {
    "provider": "Microsoft.AzureDataTransfer",
    "resourceType": "validateSchema",
    "instancePath": "/providers/Microsoft.AzureDataTransfer/provider",
    "pathParams": {},
    "knownApiVersions": [
      "2026-06-29-preview",
      "2026-02-06-preview",
      "2025-10-10-preview",
      "2025-05-30-preview",
      "2025-05-21",
      "2025-04-11-preview",
      "2025-03-01-preview",
      "2024-09-27",
      "2024-09-11",
      "2024-05-07",
      "2024-01-25",
      "2023-10-11-preview",
    ],
    "fieldVersions": [],
  },
};

const GlobalArgsSchema = z.object({
  accessToken: z.string().meta({ sensitive: true }).describe(
    "ARM bearer token; overrides AZURE_ACCESS_TOKEN. Wire with a vault.get(...) expression.",
  ).optional(),
  endpoint: z.string().describe(
    "ARM endpoint; selects the cloud and so the API version. Defaults to AZURE_ARM_ENDPOINT, AZURE_RESOURCE_MANAGER_ENDPOINT, then https://management.azure.com.",
  ).optional(),
});

/** Swamp extension model for Microsoft.AzureDataTransfer operations. Registered at `@swamp/azure/azuredatatransfer/provider`. */
export const model = {
  type: "@swamp/azure/azuredatatransfer/provider",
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
  },
  methods: {
    "listApprovedSchemas": {
      description:
        "Retrieves the list of approved schemas available for Azure Data Transfer. This operation has reached end of life support starting version 2025-05-30-preview. For schema support please create and use a FlowProfile resource.",
      arguments: z.object({
        "pipeline": z.string().describe(
          "The name of the pipeline to filter approved schemas.",
        ).nullish(),
        "direction": z.string().describe(
          "The direction pipeline to filter approved schemas. Known values: Send, Receive.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["listApprovedSchemas"],
          OPS["listApprovedSchemas"],
          "listApprovedSchemas",
          args,
          false,
        ),
    },
    "listFlowProfiles": {
      description:
        "Retrieves a list of FlowProfile resources associated with a specified pipeline.",
      arguments: z.object({
        "pipeline": z.string().describe(
          "The name of the pipeline for which to retrieve associated FlowProfiles.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["listFlowProfiles"],
          OPS["listFlowProfiles"],
          "listFlowProfiles",
          args,
          false,
        ),
    },
    "listFlowProfilesOld": {
      description:
        "Retrieves a list of FlowProfile resources associated with a specified pipeline.",
      arguments: z.object({
        "pipeline": z.string().describe(
          "The name of the pipeline for which to retrieve associated FlowProfiles.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["listFlowProfilesOld"],
          OPS["listFlowProfilesOld"],
          "listFlowProfilesOld",
          args,
          false,
        ),
    },
    "listPipelineMetadata": {
      description:
        "Retrieves the pipeline metadata associated with a specified pipeline.",
      arguments: z.object({
        "pipeline": z.string().describe(
          "The name of the pipeline for which to retrieve associated metadata.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["listPipelineMetadata"],
          OPS["listPipelineMetadata"],
          "listPipelineMetadata",
          args,
          false,
        ),
    },
    "validateSchema": {
      description:
        "Validates the structure and content of a schema for use in Azure Data Transfer. This operation has reached end of life support starting version 2025-05-30-preview. For schema support please create and use a FlowProfile resource.",
      arguments: z.object({
        "id": z.string().describe("ID associated with this schema").nullish(),
        "connectionId": z.string().describe(
          "Connection ID associated with this schema",
        ).nullish(),
        "status": z.string().describe(
          "Status of the schema Known values: New, Approved.",
        ).nullish(),
        "name": z.string().describe("Name of the schema").nullish(),
        "content": z.string().describe("Content of the schema").nullish(),
        "direction": z.string().describe(
          "The direction of the schema. Known values: Send, Receive.",
        ).nullish(),
        "schemaUri": z.string().describe(
          "Uri containing SAS token for the zipped schema",
        ).nullish(),
        "schemaType": z.string().describe(
          "The Schema Type Known values: Xsd, Zip.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["validateSchema"],
          OPS["validateSchema"],
          "validateSchema",
          args,
          false,
        ),
    },
  },
};
