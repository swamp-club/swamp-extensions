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

// Auto-generated extension model for @swamp/azure/azurestack/cloud-manifest-file
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.AzureStack/cloudManifestFiles.
 *
 * Returns a cloud specific manifest JSON file.
 *
 * One definition manages one resource; identity and desired state are global
 * arguments. The API version is chosen at run time from the target cloud.
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";
import {
  type ModelContext,
  type OpDescriptor,
  readState,
  type ResourceDescriptor,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "get": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.AzureStack/cloudManifestFiles/{verificationVersion}",
    "lro": false,
    "query": [
      {
        "arg": "versionCreationDate",
        "wire": "versionCreationDate",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2022-06-01",
      "2020-06-01-preview",
      "2017-06-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.AzureStack",
    "resourceType": "cloudManifestFiles",
    "instancePath":
      "/providers/Microsoft.AzureStack/cloudManifestFiles/{verificationVersion}",
    "pathParams": {
      "verificationVersion": "name",
    },
    "knownApiVersions": [
      "2022-06-01",
      "2020-06-01-preview",
      "2017-06-01",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const CloudManifestFileEnvironmentEndpoints = z.looseObject({
  "customCloudArmEndpoint": z.string().describe("ARM endpoint.").nullish(),
  "externalDsmsEndpoint": z.string().describe("Dsms endpoint.").nullish(),
});

const CloudManifestFileDeploymentData = z.looseObject({
  "externalDsmsCertificates": z.string().describe("Dsms external certificates.")
    .nullish(),
  "customCloudVerificationKey": z.string().describe(
    "Signing verification public key.",
  ).nullish(),
  "customEnvironmentEndpoints": CloudManifestFileEnvironmentEndpoints.describe(
    "Environment endpoints.",
  ).nullish(),
});

const CloudManifestFileProperties = z.looseObject({
  "deploymentData": CloudManifestFileDeploymentData.describe(
    "Cloud specific manifest data.",
  ).nullish(),
  "signature": z.string().describe(
    "Signature of the cloud specific manifest data.",
  ).nullish(),
});

const CloudManifestFileResponse = z.looseObject({
  "id": z.string().describe("ID of the resource.").nullish(),
  "name": z.string().describe("Name of the resource.").nullish(),
  "type": z.string().describe("Type of Resource.").nullish(),
  "etag": z.string().describe(
    "The entity tag used for optimistic concurrency when modifying the resource.",
  ).nullish(),
  "properties": CloudManifestFileProperties.describe(
    "Cloud specific manifest data.",
  ).nullish(),
});

const GlobalArgsSchema = z.object({
  accessToken: z.string().meta({ sensitive: true }).describe(
    "ARM bearer token; overrides AZURE_ACCESS_TOKEN. Wire with a vault.get(...) expression.",
  ).optional(),
  endpoint: z.string().describe(
    "ARM endpoint; selects the cloud and so the API version. Defaults to AZURE_ARM_ENDPOINT, AZURE_RESOURCE_MANAGER_ENDPOINT, then https://management.azure.com.",
  ).optional(),
  "name": z.string().describe(
    "Name of the cloud-manifest-file (path parameter verificationVersion).",
  ).optional(),
});

/** Swamp extension model for Microsoft.AzureStack/cloudManifestFiles. Registered at `@swamp/azure/azurestack/cloud-manifest-file`. */
export const model = {
  type: "@swamp/azure/azurestack/cloud-manifest-file",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description: "Added: name",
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
        "Microsoft.AzureStack/cloudManifestFiles as last read from Azure",
      schema: CloudManifestFileResponse,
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
    get: {
      description: "Returns a cloud specific manifest JSON file.",
      arguments: z.object({
        "versionCreationDate": z.string().describe(
          "Signing verification key version creation date.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the cloud-manifest-file is gone.",
      arguments: z.object({
        "versionCreationDate": z.string().describe(
          "Signing verification key version creation date.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
  },
};
