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

// Auto-generated extension model for @swamp/azure/deployment-admin/location-product-package-secret
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Deployment.Admin/locations/productPackages/secrets.
 *
 * Returns the specific product secret.
 *
 * One definition manages one resource; identity and desired state are global
 * arguments. The API version is chosen at run time from the target cloud.
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";
import {
  listResources,
  type ModelContext,
  type OpDescriptor,
  readState,
  type ResourceDescriptor,
  runAction,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Deployment.Admin/locations/global/productPackages/{packageId}/secrets/{secretName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2019-01-01",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Deployment.Admin/locations/global/productPackages/{packageId}/secrets",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2019-01-01",
    ],
  },
  "set": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Deployment.Admin/locations/global/productPackages/{packageId}/secrets/{secretName}/import",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "value",
        "wire": "value",
      },
      {
        "arg": "data",
        "wire": "data",
      },
      {
        "arg": "password",
        "wire": "password",
      },
      {
        "arg": "key",
        "wire": "key",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2019-01-01",
    ],
  },
  "validate": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Deployment.Admin/locations/global/productPackages/{packageId}/secrets/{secretName}/validate",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "value",
        "wire": "value",
      },
      {
        "arg": "data",
        "wire": "data",
      },
      {
        "arg": "password",
        "wire": "password",
      },
      {
        "arg": "key",
        "wire": "key",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2019-01-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Deployment.Admin",
    "resourceType": "locations/productPackages/secrets",
    "instancePath":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Deployment.Admin/locations/global/productPackages/{packageId}/secrets/{secretName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "packageId": "packageId",
      "secretName": "name",
    },
    "knownApiVersions": [
      "2019-01-01",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const SecretState = z.looseObject({
  "status": z.string().describe("The secret status.").nullish(),
  "rotationStatus": z.string().describe("the secret rotation status.")
    .nullish(),
  "expirationDate": z.string().describe("The secret expiration date.")
    .nullish(),
});

const SecretDescriptor = z.looseObject({
  "keyLength": z.number().int().describe("The key length.").nullish(),
  "alternativeDnsNames": z.array(z.string()).describe("Alternative DNS Names.")
    .nullish(),
  "secondaryKeyIsActive": z.boolean().describe(
    "A value indicating whether the secondary or primary storage account key is active as a secret.",
  ).nullish(),
  "rotationStatus": z.string().describe(
    "The storage account key secret rotation status.",
  ).nullish(),
  "passwordLength": z.number().int().describe(
    "The minimum password length is 8 characters, and the maximum password length is 128 characters.",
  ).nullish(),
  "allowedCharacters": z.string().describe(
    "The allowed characters in the password",
  ).nullish(),
  "passwordValidationRegex": z.string().describe(
    "Password validation regular expression.",
  ).nullish(),
  "subject": z.string().describe("Certificate's subject").nullish(),
  "alternativeIpAddresses": z.array(z.string()).describe(
    "The list of alternative IP addresses.",
  ).nullish(),
});

const ProductSecretProperties = z.looseObject({
  "secretState": SecretState.describe("The secret state.").nullish(),
  "secretDescriptor": SecretDescriptor.describe(
    "The secret type-specific descriptor.",
  ).nullish(),
  "expiresAfter": z.string().describe(
    "The expiration period of the secret (in ISO8601 format).",
  ).nullish(),
  "description": z.string().describe("The secret description.").nullish(),
  "provisioningState": z.string().describe(
    "Provisioning state of the resource.",
  ).nullish(),
  "secretKind": z.string().describe("Specifies the secret kind.").nullish(),
});

const ProductSecret = z.looseObject({
  "id": z.string().describe("ID of the resource.").nullish(),
  "name": z.string().describe("Name of the resource.").nullish(),
  "type": z.string().describe("Type of Resource.").nullish(),
  "location": z.string().describe("Location of the resource.").nullish(),
  "properties": ProductSecretProperties.describe(
    "Properties of a product secret.",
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
  "packageId": z.string().describe("Path parameter packageId.").optional(),
  "name": z.string().describe(
    "Name of the location-product-package-secret (path parameter secretName).",
  ).optional(),
});

/** Swamp extension model for Microsoft.Deployment.Admin/locations/productPackages/secrets. Registered at `@swamp/azure/deployment-admin/location-product-package-secret`. */
export const model = {
  type: "@swamp/azure/deployment-admin/location-product-package-secret",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description: "Added: subscriptionId, packageId, name",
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
        "Microsoft.Deployment.Admin/locations/productPackages/secrets as last read from Azure",
      schema: ProductSecret,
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
        "A location-product-package-secret found by list, named from its ARM ID",
      schema: ProductSecret,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description: "Returns the specific product secret.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the location-product-package-secret is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List location-product-package-secret resources; each is stored as an item named from its ARM ID. Operations: list.",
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
    "set": {
      description: "Imports a product secret.",
      arguments: z.object({
        "value": z.string().describe(
          "The secret value in a secure string format.",
        ).nullish(),
        "data": z.string().describe(
          "The pfx certificate converted Base64 data.",
        ).nullish(),
        "password": z.string().meta({ sensitive: true }).describe(
          "The pfx certificate file password.",
        ).nullish(),
        "key": z.string().describe("The symmetric key.").nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["set"], "set", args, true),
    },
    "validate": {
      description: "Validates a product secret.",
      arguments: z.object({
        "value": z.string().describe(
          "The secret value in a secure string format.",
        ).nullish(),
        "data": z.string().describe(
          "The pfx certificate converted Base64 data.",
        ).nullish(),
        "password": z.string().meta({ sensitive: true }).describe(
          "The pfx certificate file password.",
        ).nullish(),
        "key": z.string().describe("The symmetric key.").nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["validate"], "validate", args, true),
    },
  },
};
