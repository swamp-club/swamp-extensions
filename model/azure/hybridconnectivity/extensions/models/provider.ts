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

// Auto-generated extension model for @swamp/azure/hybridconnectivity/provider
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.HybridConnectivity operations with no resource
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
  "post": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.HybridConnectivity/generateAwsTemplate",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "connectorId",
        "wire": "connectorId",
      },
      {
        "arg": "solutionTypes",
        "wire": "solutionTypes",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2027-01-01",
      "2024-12-01",
    ],
  },
  "generateGcpTemplatePost": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.HybridConnectivity/generateGcpTemplate",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "connectorId",
        "wire": "connectorId",
      },
      {
        "arg": "solutionTypes",
        "wire": "solutionTypes",
      },
      {
        "arg": "gcpCloudProfile",
        "wire": "gcpCloudProfile",
      },
      {
        "arg": "gcpTemplateFormat",
        "wire": "gcpTemplateFormat",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2027-01-01",
    ],
  },
  "listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.HybridConnectivity/solutionTypes",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2027-01-01",
      "2024-12-01",
    ],
  },
};

/** One descriptor per method: the provider and the type its path names. */
const RES: Record<string, ResourceDescriptor> = {
  "post": {
    "provider": "Microsoft.HybridConnectivity",
    "resourceType": "generateAwsTemplate",
    "instancePath": "/providers/Microsoft.HybridConnectivity/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2027-01-01",
      "2024-12-01",
    ],
    "fieldVersions": [],
  },
  "generateGcpTemplatePost": {
    "provider": "Microsoft.HybridConnectivity",
    "resourceType": "generateGcpTemplate",
    "instancePath": "/providers/Microsoft.HybridConnectivity/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2027-01-01",
    ],
    "fieldVersions": [],
  },
  "listBySubscription": {
    "provider": "Microsoft.HybridConnectivity",
    "resourceType": "solutionTypes",
    "instancePath": "/providers/Microsoft.HybridConnectivity/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2027-01-01",
      "2024-12-01",
    ],
    "fieldVersions": [],
  },
};

const SolutionTypeSettingsInput = z.object({
  "solutionType": z.string().describe("The type of the solution"),
  "solutionSettings": z.record(z.string(), z.string().nullable()).describe(
    "Solution settings",
  ).nullish(),
});

const GcpProjectPropertiesInput = z.object({
  "projectNumber": z.string().describe(
    "The project number of the GCP project. Set at create; cannot change.",
  ),
  "projectId": z.string().describe(
    "The project id of the GCP project. Set at create; cannot change.",
  ),
});

const GcpOrganizationPropertiesInput = z.object({
  "organizationId": z.string().describe(
    "The organization id of the GCP organization. Set at create; cannot change.",
  ),
  "managementProjectNumber": z.string().describe(
    "The project number of the management project under the GCP organization. Set at create; cannot change.",
  ),
  "managementProjectId": z.string().describe(
    "The project Id of the management project under the GCP organization. Set at create; cannot change.",
  ),
  "excludedProjectNumbers": z.array(z.string()).describe(
    "List of GCP projects which need to be excluded. Set at create; cannot change.",
  ).nullish(),
  "excludedFolderIds": z.array(z.string()).describe(
    "List of GCP folders which need to be excluded. Set at create; cannot change.",
  ).nullish(),
});

const GcpCloudProfileInput = z.object({
  "projectProperties": GcpProjectPropertiesInput.describe(
    "The project properties of the GCP project. Set at create; cannot change.",
  ).nullish(),
  "organizationProperties": GcpOrganizationPropertiesInput.describe(
    "The organization properties of the GCP organization. Set at create; cannot change.",
  ).nullish(),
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

/** Swamp extension model for Microsoft.HybridConnectivity operations. Registered at `@swamp/azure/hybridconnectivity/provider`. */
export const model = {
  type: "@swamp/azure/hybridconnectivity/provider",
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
    "post": {
      description: "Retrieve AWS Cloud Formation template",
      arguments: z.object({
        "connectorId": z.string().describe("The name of public cloud connector")
          .nullish(),
        "solutionTypes": z.array(SolutionTypeSettingsInput).describe(
          "The list of solution types and their settings",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RES["post"], OPS["post"], "post", args, false),
    },
    "generateGcpTemplatePost": {
      description: "Retrieve GCP Access Control template",
      arguments: z.object({
        "connectorId": z.string().describe("The name of public cloud connector")
          .nullish(),
        "solutionTypes": z.array(SolutionTypeSettingsInput).describe(
          "The list of solution types and their settings",
        ).nullish(),
        "gcpCloudProfile": GcpCloudProfileInput.describe(
          "The GCP cloud profile.",
        ).nullish(),
        "gcpTemplateFormat": z.string().describe(
          "Optional template output format. Defaults to 'terraform' if not provided Known values: terraform, shellscript.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["generateGcpTemplatePost"],
          OPS["generateGcpTemplatePost"],
          "generateGcpTemplatePost",
          args,
          false,
        ),
    },
    "listBySubscription": {
      description: "List SolutionTypeResource resources by subscription ID",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["listBySubscription"],
          OPS["listBySubscription"],
          "listBySubscription",
          args,
          false,
        ),
    },
  },
};
