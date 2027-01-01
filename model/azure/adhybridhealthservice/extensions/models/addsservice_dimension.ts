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

// Auto-generated extension model for @swamp/azure/adhybridhealthservice/addsservice-dimension
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.ADHybridHealthService/addsservices/dimensions.
 *
 * Gets the dimensions for a given dimension type in a server.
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
      "/providers/Microsoft.ADHybridHealthService/addsservices/{serviceName}/dimensions/{dimension}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2014-01-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.ADHybridHealthService",
    "resourceType": "addsservices/dimensions",
    "instancePath":
      "/providers/Microsoft.ADHybridHealthService/addsservices/{serviceName}/dimensions/{dimension}",
    "pathParams": {
      "serviceName": "serviceName",
      "dimension": "name",
    },
    "knownApiVersions": [
      "2014-01-01",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const Dimension = z.looseObject({
  "health": z.string().describe("The health status for the domain controller.")
    .nullish(),
  "simpleProperties": z.unknown().describe(
    "List of service specific configuration properties.",
  ).nullish(),
  "activeAlerts": z.number().int().describe(
    "The count of alerts that are currently active for the service.",
  ).nullish(),
  "additionalInformation": z.string().describe(
    "The additional information related to the service.",
  ).nullish(),
  "lastUpdated": z.string().describe(
    "The date or time , in UTC, when the service properties were last updated.",
  ).nullish(),
  "displayName": z.string().describe("The display name of the service.")
    .nullish(),
  "resolvedAlerts": z.number().int().describe(
    "The total count of alerts that has been resolved for the service.",
  ).nullish(),
  "signature": z.string().describe("The signature of the service.").nullish(),
  "type": z.string().describe(
    "The service type for the services onboarded to Azure Active Directory Connect Health. Depending on whether the service is monitoring, ADFS, Sync or ADDS roles, the service type can either be AdFederationService or AadSyncService or AdDomainService.",
  ).nullish(),
});

const Dimensions = z.looseObject({
  "nextLink": z.string().describe(
    "The link used to get the next page of operations.",
  ).nullish(),
  "value": z.array(Dimension).describe("The value returned by the operation.")
    .nullish(),
  "totalCount": z.number().int().describe("The total count of dimensions.")
    .nullish(),
  "continuationToken": z.string().describe(
    "The continuation token for paginated calls.",
  ).nullish(),
});

const GlobalArgsSchema = z.object({
  accessToken: z.string().meta({ sensitive: true }).describe(
    "ARM bearer token; overrides AZURE_ACCESS_TOKEN. Wire with a vault.get(...) expression.",
  ).optional(),
  endpoint: z.string().describe(
    "ARM endpoint; selects the cloud and so the API version. Defaults to AZURE_ARM_ENDPOINT, AZURE_RESOURCE_MANAGER_ENDPOINT, then https://management.azure.com.",
  ).optional(),
  "serviceName": z.string().describe("Path parameter serviceName.").optional(),
  "name": z.string().describe(
    "Name of the addsservice-dimension (path parameter dimension).",
  ).optional(),
});

/** Swamp extension model for Microsoft.ADHybridHealthService/addsservices/dimensions. Registered at `@swamp/azure/adhybridhealthservice/addsservice-dimension`. */
export const model = {
  type: "@swamp/azure/adhybridhealthservice/addsservice-dimension",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description: "Added: serviceName, name",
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
        "Microsoft.ADHybridHealthService/addsservices/dimensions as last read from Azure",
      schema: Dimensions,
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
      description:
        "Gets the dimensions for a given dimension type in a server.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the addsservice-dimension is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
  },
};
