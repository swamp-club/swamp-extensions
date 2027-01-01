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

// Auto-generated extension model for @swamp/azure/deployment-admin/location-product-deployment
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Deployment.Admin/locations/productDeployments.
 *
 * Invokes bootstrap action on the product deployment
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
      "/subscriptions/{subscriptionId}/providers/Microsoft.Deployment.Admin/locations/global/productDeployments/{productId}",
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
      "/subscriptions/{subscriptionId}/providers/Microsoft.Deployment.Admin/locations/global/productDeployments",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2019-01-01",
    ],
  },
  "product": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Deployment.Admin/locations/global/productDeployments/{productId}/bootstrap",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "version",
        "wire": "version",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2019-01-01",
    ],
  },
  "deployActionProduct": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Deployment.Admin/locations/global/productDeployments/{productId}/deploy",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "version",
        "wire": "version",
      },
      {
        "arg": "parameters",
        "wire": "parameters",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2019-01-01",
    ],
  },
  "executeRunnerActionProduct": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Deployment.Admin/locations/global/productDeployments/{productId}/executeRunner",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "parameters",
        "wire": "parameters",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2019-01-01",
    ],
  },
  "removeActionProduct": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Deployment.Admin/locations/global/productDeployments/{productId}/remove",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2019-01-01",
    ],
  },
  "rotateSecretsActionProduct": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Deployment.Admin/locations/global/productDeployments/{productId}/rotateSecrets",
    "lro": true,
    "query": [],
    "bodyFields": null,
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
    "resourceType": "locations/productDeployments",
    "instancePath":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Deployment.Admin/locations/global/productDeployments/{productId}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "productId": "name",
    },
    "knownApiVersions": [
      "2019-01-01",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const DeploymentInfo: z.ZodType = z.looseObject({
  "version": z.string().describe("The product version").nullish(),
  "parameters": z.string().describe(
    "The latest deployment parameters as JToken",
  ).nullish(),
  "actionPlanInstanceResourceId": z.string().describe(
    "The identifier of the latest action plan instance resource.",
  ).nullish(),
  "eTag": z.string().describe("entity tag").nullish(),
});

const SecretRotationInfo: z.ZodType = z.looseObject({
  "secretRotationPlanInstanceResourceId": z.string().describe(
    "The identifier of the latest secret rotation plan instance resource.",
  ).nullish(),
});

const ProductDeploymentsInternalState: z.ZodType = z.looseObject({
  "jobId": z.string().describe("The latest deployment job identifier")
    .nullish(),
  "intermediateVaultId": z.string().describe(
    "The intermediate vault resource identifier",
  ).nullish(),
  "intermediateVaultUri": z.string().describe("The intermediate vault Uri.")
    .nullish(),
  "externalAccessRoleAssignmentId": z.string().describe(
    "The current external access role assignment identifier",
  ).nullish(),
});

const ErrorDefinition: z.ZodType = z.looseObject({
  "code": z.string().describe(
    "Service specific error code which serves as the substatus for the HTTP error code.",
  ).nullish(),
  "message": z.string().describe("Description of the error.").nullish(),
  "details": z.array(z.lazy(() => ErrorDefinition)).describe(
    "Internal error details.",
  ).nullish(),
});

const ExtendedErrorInfo: z.ZodType = z.looseObject({
  "error": ErrorDefinition.describe("The error details.").nullish(),
});

const ExternalAccessInfo: z.ZodType = z.looseObject({
  "principalId": z.string().describe(
    "The object identifier of the user, group or service principal that have access to resource provider subscription.",
  ).nullish(),
  "expirationTime": z.string().describe("The deployment start time").nullish(),
});

const ProductDeploymentsProperties: z.ZodType = z.looseObject({
  "status": z.string().describe("Status of the product deployment.").nullish(),
  "subscriptionId": z.string().describe("The product subscription identifier")
    .nullish(),
  "deployment": DeploymentInfo.describe("The current deployment information")
    .nullish(),
  "lastSuccessfulDeployment": DeploymentInfo.describe(
    "The last successful deployment information",
  ).nullish(),
  "secretRotation": SecretRotationInfo.describe(
    "Resource provider secret rotation information",
  ).nullish(),
  "internalState": ProductDeploymentsInternalState.describe(
    "Product deployment resource internal state",
  ).nullish(),
  "error": ExtendedErrorInfo.describe("Error Information").nullish(),
  "externalAccess": ExternalAccessInfo.describe(
    "Resource provider secret rotation information",
  ).nullish(),
  "provisioningState": z.string().describe("The provisioning state").nullish(),
  "productId": z.string().describe("The product identifier").nullish(),
});

const ProductDeploymentResourceEntity: z.ZodType = z.looseObject({
  "id": z.string().describe("ID of the resource.").nullish(),
  "name": z.string().describe("Name of the resource.").nullish(),
  "type": z.string().describe("Type of Resource.").nullish(),
  "location": z.string().describe("Location of the resource.").nullish(),
  "properties": ProductDeploymentsProperties.describe(
    "Product deployment resource properties",
  ).nullish(),
  "eTag": z.string().describe("entity tag").nullish(),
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
  "name": z.string().describe(
    "Name of the location-product-deployment (path parameter productId).",
  ).optional(),
});

/** Swamp extension model for Microsoft.Deployment.Admin/locations/productDeployments. Registered at `@swamp/azure/deployment-admin/location-product-deployment`. */
export const model = {
  type: "@swamp/azure/deployment-admin/location-product-deployment",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description: "Added: subscriptionId, name",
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
        "Microsoft.Deployment.Admin/locations/productDeployments as last read from Azure",
      schema: ProductDeploymentResourceEntity,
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
        "A location-product-deployment found by list, named from its ARM ID",
      schema: ProductDeploymentResourceEntity,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description: "Invokes bootstrap action on the product deployment",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the location-product-deployment is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List location-product-deployment resources; each is stored as an item named from its ARM ID. Operations: list.",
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
    "product": {
      description: "Invokes bootstrap action on the product deployment",
      arguments: z.object({
        "version": z.string().describe("Generic Version object").nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["product"], "product", args, true),
    },
    "deployActionProduct": {
      description: "Invokes deploy action on the product",
      arguments: z.object({
        "version": z.string().describe("Generic Version object").nullish(),
        "parameters": z.unknown().describe(
          "Deployment parameters, value in JToken",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["deployActionProduct"],
          "deployActionProduct",
          args,
          true,
        ),
    },
    "executeRunnerActionProduct": {
      description: "Invokes execute runner action on the product deployment",
      arguments: z.object({
        "parameters": z.unknown().describe(
          "Execute Runner parameters, value in JToken",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["executeRunnerActionProduct"],
          "executeRunnerActionProduct",
          args,
          true,
        ),
    },
    "removeActionProduct": {
      description: "Invokes remove action on the product deployment",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["removeActionProduct"],
          "removeActionProduct",
          args,
          true,
        ),
    },
    "rotateSecretsActionProduct": {
      description: "Invokes rotate secrets action on the product deployment",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["rotateSecretsActionProduct"],
          "rotateSecretsActionProduct",
          args,
          true,
        ),
    },
  },
};
