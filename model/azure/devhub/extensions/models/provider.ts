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

// Auto-generated extension model for @swamp/azure/devhub/provider
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.DevHub operations with no resource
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
  "aDOOAuthList": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.DevHub/locations/{location}/adooauth",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-03-01-preview",
      "2024-08-01-preview",
    ],
    "pathArgs": {
      "location": "location",
    },
  },
  "aDOOAuthGet": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.DevHub/locations/{location}/adooauth/default",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-03-01-preview",
      "2024-08-01-preview",
    ],
    "pathArgs": {
      "location": "location",
    },
  },
  "getADOOAuthInfo": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.DevHub/locations/{location}/adooauth/default/getADOOAuthInfo",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "redirectUrl",
        "wire": "redirectUrl",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-03-01-preview",
      "2024-08-01-preview",
    ],
    "pathArgs": {
      "location": "location",
    },
  },
  "generatePreviewArtifacts": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.DevHub/locations/{location}/generatePreviewArtifacts",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "generationLanguage",
        "wire": "generationLanguage",
      },
      {
        "arg": "languageVersion",
        "wire": "languageVersion",
      },
      {
        "arg": "builderVersion",
        "wire": "builderVersion",
      },
      {
        "arg": "port",
        "wire": "port",
      },
      {
        "arg": "appName",
        "wire": "appName",
      },
      {
        "arg": "dockerfileOutputDirectory",
        "wire": "dockerfileOutputDirectory",
      },
      {
        "arg": "manifestOutputDirectory",
        "wire": "manifestOutputDirectory",
      },
      {
        "arg": "dockerfileGenerationMode",
        "wire": "dockerfileGenerationMode",
      },
      {
        "arg": "manifestGenerationMode",
        "wire": "manifestGenerationMode",
      },
      {
        "arg": "manifestType",
        "wire": "manifestType",
      },
      {
        "arg": "imageName",
        "wire": "imageName",
      },
      {
        "arg": "namespace",
        "wire": "namespace",
      },
      {
        "arg": "imageTag",
        "wire": "imageTag",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-03-01-preview",
      "2024-08-01-preview",
      "2024-05-01-preview",
      "2023-08-01",
      "2022-10-11-preview",
    ],
    "pathArgs": {
      "location": "location",
    },
  },
  "listGitHubOAuth": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.DevHub/locations/{location}/githuboauth",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-03-01-preview",
      "2024-08-01-preview",
      "2024-05-01-preview",
      "2023-08-01",
      "2022-10-11-preview",
      "2022-04-01-preview",
    ],
    "pathArgs": {
      "location": "location",
    },
  },
  "gitHubOAuthCallback": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.DevHub/locations/{location}/githuboauth/default",
    "lro": false,
    "query": [
      {
        "arg": "code",
        "wire": "code",
      },
      {
        "arg": "state",
        "wire": "state",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-03-01-preview",
      "2024-08-01-preview",
      "2024-05-01-preview",
      "2023-08-01",
      "2022-10-11-preview",
      "2022-04-01-preview",
    ],
    "pathArgs": {
      "location": "location",
    },
  },
  "gitHubOAuth": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.DevHub/locations/{location}/githuboauth/default/getGitHubOAuthInfo",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "redirectUrl",
        "wire": "redirectUrl",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-03-01-preview",
      "2024-08-01-preview",
      "2024-05-01-preview",
      "2023-08-01",
      "2022-10-11-preview",
      "2022-04-01-preview",
    ],
    "pathArgs": {
      "location": "location",
    },
  },
};

/** One descriptor per method: the provider and the type its path names. */
const RES: Record<string, ResourceDescriptor> = {
  "aDOOAuthList": {
    "provider": "Microsoft.DevHub",
    "resourceType": "locations/adooauth",
    "instancePath": "/providers/Microsoft.DevHub/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2025-03-01-preview",
      "2024-08-01-preview",
    ],
    "fieldVersions": [],
  },
  "aDOOAuthGet": {
    "provider": "Microsoft.DevHub",
    "resourceType": "locations/adooauth/default",
    "instancePath": "/providers/Microsoft.DevHub/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2025-03-01-preview",
      "2024-08-01-preview",
    ],
    "fieldVersions": [],
  },
  "getADOOAuthInfo": {
    "provider": "Microsoft.DevHub",
    "resourceType": "locations/adooauth/default/getADOOAuthInfo",
    "instancePath": "/providers/Microsoft.DevHub/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2025-03-01-preview",
      "2024-08-01-preview",
    ],
    "fieldVersions": [],
  },
  "generatePreviewArtifacts": {
    "provider": "Microsoft.DevHub",
    "resourceType": "locations/generatePreviewArtifacts",
    "instancePath": "/providers/Microsoft.DevHub/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2025-03-01-preview",
      "2024-08-01-preview",
      "2024-05-01-preview",
      "2023-08-01",
      "2022-10-11-preview",
    ],
    "fieldVersions": [],
  },
  "listGitHubOAuth": {
    "provider": "Microsoft.DevHub",
    "resourceType": "locations/githuboauth",
    "instancePath": "/providers/Microsoft.DevHub/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2025-03-01-preview",
      "2024-08-01-preview",
      "2024-05-01-preview",
      "2023-08-01",
      "2022-10-11-preview",
      "2022-04-01-preview",
    ],
    "fieldVersions": [],
  },
  "gitHubOAuthCallback": {
    "provider": "Microsoft.DevHub",
    "resourceType": "locations/githuboauth/default",
    "instancePath": "/providers/Microsoft.DevHub/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2025-03-01-preview",
      "2024-08-01-preview",
      "2024-05-01-preview",
      "2023-08-01",
      "2022-10-11-preview",
      "2022-04-01-preview",
    ],
    "fieldVersions": [],
  },
  "gitHubOAuth": {
    "provider": "Microsoft.DevHub",
    "resourceType": "locations/githuboauth/default/getGitHubOAuthInfo",
    "instancePath": "/providers/Microsoft.DevHub/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2025-03-01-preview",
      "2024-08-01-preview",
      "2024-05-01-preview",
      "2023-08-01",
      "2022-10-11-preview",
      "2022-04-01-preview",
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
  "subscriptionId": z.string().describe(
    "Subscription ID; defaults to AZURE_SUBSCRIPTION_ID.",
  ).optional(),
});

/** Swamp extension model for Microsoft.DevHub operations. Registered at `@swamp/azure/devhub/provider`. */
export const model = {
  type: "@swamp/azure/devhub/provider",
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
    "aDOOAuthList": {
      description:
        "Callback URL to hit once authenticated with ADO to have the service store the OAuth token.",
      arguments: z.object({
        "location": z.string().describe("Path parameter location."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["aDOOAuthList"],
          OPS["aDOOAuthList"],
          "aDOOAuthList",
          args,
          false,
        ),
    },
    "aDOOAuthGet": {
      description:
        "Callback URL to hit once authenticated with Entra ID to have the service store the OAuth token.",
      arguments: z.object({
        "location": z.string().describe("Path parameter location."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["aDOOAuthGet"],
          OPS["aDOOAuthGet"],
          "aDOOAuthGet",
          args,
          false,
        ),
    },
    "getADOOAuthInfo": {
      description: "Gets ADOOAuth info used to authenticate users with ADO.",
      arguments: z.object({
        "location": z.string().describe("Path parameter location."),
        "redirectUrl": z.string().describe(
          "The URL the client will redirect to on successful authentication. If empty, no redirect will occur.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["getADOOAuthInfo"],
          OPS["getADOOAuthInfo"],
          "getADOOAuthInfo",
          args,
          false,
        ),
    },
    "generatePreviewArtifacts": {
      description: "Generate preview dockerfile and manifests.",
      arguments: z.object({
        "location": z.string().describe("Path parameter location."),
        "generationLanguage": z.string().describe(
          "The programming language used. Known values: clojure, csharp, erlang, go, gomodule, gradle, java, javascript, php, python, ruby, rust, swift.",
        ).nullish(),
        "languageVersion": z.string().describe(
          "The version of the language image used for execution in the generated dockerfile.",
        ).nullish(),
        "builderVersion": z.string().describe(
          "The version of the language image used for building the code in the generated dockerfile.",
        ).nullish(),
        "port": z.string().describe("The port the application is exposed on.")
          .nullish(),
        "appName": z.string().describe("The name of the app.").nullish(),
        "dockerfileOutputDirectory": z.string().describe(
          "The directory to output the generated Dockerfile to.",
        ).nullish(),
        "manifestOutputDirectory": z.string().describe(
          "The directory to output the generated manifests to.",
        ).nullish(),
        "dockerfileGenerationMode": z.string().describe(
          "The mode of generation to be used for generating Dockerfiles. Known values: enabled, disabled.",
        ).nullish(),
        "manifestGenerationMode": z.string().describe(
          "The mode of generation to be used for generating Manifest. Known values: enabled, disabled.",
        ).nullish(),
        "manifestType": z.string().describe(
          "Determines the type of manifests to be generated. Known values: helm, kube.",
        ).nullish(),
        "imageName": z.string().describe(
          "The name of the image to be generated.",
        ).nullish(),
        "namespace": z.string().describe(
          "The namespace to deploy the application to.",
        ).nullish(),
        "imageTag": z.string().describe(
          "The tag to apply to the generated image.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["generatePreviewArtifacts"],
          OPS["generatePreviewArtifacts"],
          "generatePreviewArtifacts",
          args,
          false,
        ),
    },
    "listGitHubOAuth": {
      description:
        "Callback URL to hit once authenticated with GitHub App to have the service store the OAuth token.",
      arguments: z.object({
        "location": z.string().describe("Path parameter location."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["listGitHubOAuth"],
          OPS["listGitHubOAuth"],
          "listGitHubOAuth",
          args,
          false,
        ),
    },
    "gitHubOAuthCallback": {
      description:
        "Callback URL to hit once authenticated with GitHub App to have the service store the OAuth token.",
      arguments: z.object({
        "location": z.string().describe("Path parameter location."),
        "code": z.string().describe(
          "The code response from authenticating the GitHub App.",
        ),
        "state": z.string().describe(
          "The state response from authenticating the GitHub App.",
        ),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["gitHubOAuthCallback"],
          OPS["gitHubOAuthCallback"],
          "gitHubOAuthCallback",
          args,
          false,
        ),
    },
    "gitHubOAuth": {
      description:
        "Gets GitHubOAuth info used to authenticate users with the Developer Hub GitHub App.",
      arguments: z.object({
        "location": z.string().describe("Path parameter location."),
        "redirectUrl": z.string().describe(
          "The URL the client will redirect to on successful authentication. If empty, no redirect will occur.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["gitHubOAuth"],
          OPS["gitHubOAuth"],
          "gitHubOAuth",
          args,
          false,
        ),
    },
  },
};
