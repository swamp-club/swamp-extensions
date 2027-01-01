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

// Auto-generated extension model for @swamp/azure/resources/deployment-operation
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Resources/deployments/operations.
 *
 * Gets a deployments operation.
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
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "get": {
    "verb": "GET",
    "path":
      "/{scope}/providers/Microsoft.Resources/deployments/{deploymentName}/operations/{operationId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-01",
      "2025-04-01",
      "2025-03-01",
      "2024-11-01",
      "2024-07-01",
      "2024-03-01",
      "2023-07-01",
      "2022-09-01",
      "2021-04-01",
      "2021-01-01",
      "2020-10-01",
      "2020-08-01",
      "2020-06-01",
      "2019-10-01",
      "2019-08-01",
      "2019-07-01",
    ],
  },
  "list:listAtScope": {
    "verb": "GET",
    "path":
      "/{scope}/providers/Microsoft.Resources/deployments/{deploymentName}/operations",
    "lro": false,
    "query": [
      {
        "arg": "$top",
        "wire": "$top",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-01",
      "2025-04-01",
      "2025-03-01",
      "2024-11-01",
      "2024-07-01",
      "2024-03-01",
      "2023-07-01",
      "2022-09-01",
      "2021-04-01",
      "2021-01-01",
      "2020-10-01",
      "2020-08-01",
      "2020-06-01",
      "2019-10-01",
      "2019-08-01",
      "2019-07-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Resources",
    "resourceType": "deployments/operations",
    "instancePath":
      "/{scope}/providers/Microsoft.Resources/deployments/{deploymentName}/operations/{operationId}",
    "pathParams": {
      "scope": "scope",
      "deploymentName": "deploymentName",
      "operationId": "name",
    },
    "knownApiVersions": [
      "2026-06-01",
      "2025-04-01",
      "2025-03-01",
      "2024-11-01",
      "2024-07-01",
      "2024-03-01",
      "2023-07-01",
      "2022-09-01",
      "2021-04-01",
      "2021-01-01",
      "2020-10-01",
      "2020-08-01",
      "2020-06-01",
      "2019-10-01",
      "2019-08-01",
      "2019-07-01",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const ErrorAdditionalInfo: z.ZodType = z.looseObject({
  "type": z.string().describe("The additional info type.").nullish(),
  "info": z.unknown().describe("The additional info.").nullish(),
});

const ErrorResponse: z.ZodType = z.looseObject({
  "code": z.string().describe("The error code.").nullish(),
  "message": z.string().describe("The error message.").nullish(),
  "target": z.string().describe("The error target.").nullish(),
  "details": z.array(z.lazy(() => ErrorResponse)).describe("The error details.")
    .nullish(),
  "additionalInfo": z.array(ErrorAdditionalInfo).describe(
    "The error additional info.",
  ).nullish(),
});

const StatusMessage: z.ZodType = z.looseObject({
  "status": z.string().describe("Status of the deployment operation.")
    .nullish(),
  "error": ErrorResponse.describe("The error reported by the operation.")
    .nullish(),
});

const KeyVaultReference: z.ZodType = z.looseObject({
  "id": z.string().describe("Azure Key Vault resource id.").nullish(),
});

const KeyVaultParameterReference: z.ZodType = z.looseObject({
  "keyVault": KeyVaultReference.describe("Azure Key Vault reference.")
    .nullish(),
  "secretName": z.string().describe("Azure Key Vault secret name.").nullish(),
  "secretVersion": z.string().describe("Azure Key Vault secret version.")
    .nullish(),
});

const DeploymentExtensionConfigItem: z.ZodType = z.looseObject({
  "value": z.unknown().describe("The value of the extension config property.")
    .nullish(),
  "keyVaultReference": KeyVaultParameterReference.describe(
    "The Azure Key Vault reference used to retrieve the secret value of the extension config property.",
  ).nullish(),
});

const DeploymentExtensionDefinition: z.ZodType = z.looseObject({
  "alias": z.string().describe(
    "The alias of the extension as defined in the deployment template.",
  ).nullish(),
  "name": z.string().describe("The extension name.").nullish(),
  "version": z.string().describe("The extension version.").nullish(),
  "configId": z.string().describe(
    "The extension configuration ID. It uniquely identifies a deployment target within an extension.",
  ).nullish(),
  "configHash": z.string().describe(
    "The extension configuration hash. Can be used to distinguish different configurations that have the same config ID.",
  ).nullish(),
  "config": z.record(z.string(), DeploymentExtensionConfigItem.nullable())
    .describe("The extension configuration.").nullish(),
});

const TargetResource: z.ZodType = z.looseObject({
  "id": z.string().describe("The Azure resource ID of the resource.").nullish(),
  "resourceName": z.string().describe("The name of the resource.").nullish(),
  "resourceType": z.string().describe("The type of the resource.").nullish(),
  "extension": DeploymentExtensionDefinition.describe(
    "The extension the resource was deployed with.",
  ).nullish(),
  "identifiers": z.unknown().describe("The extensible resource identifiers.")
    .nullish(),
  "apiVersion": z.string().describe(
    "The API version the resource was deployed with.",
  ).nullish(),
  "symbolicName": z.string().describe(
    "The symbolic name of the resource as defined in the deployment template.",
  ).nullish(),
  "symbolicNamePath": z.array(z.string()).describe(
    "The symbolic name path to the resource in the deployment template, including nested deployment(s) and extension if applicable.",
  ).nullish(),
});

const HttpMessage: z.ZodType = z.looseObject({
  "content": z.unknown().describe("HTTP message content.").nullish(),
});

const DeploymentOperationProperties: z.ZodType = z.looseObject({
  "provisioningOperation": z.string().describe(
    "The name of the current provisioning operation.",
  ).nullish(),
  "provisioningState": z.string().describe("The state of the provisioning.")
    .nullish(),
  "timestamp": z.string().describe("The date and time of the operation.")
    .nullish(),
  "duration": z.string().describe("The duration of the operation.").nullish(),
  "serviceRequestId": z.string().describe(
    "Deployment operation service request id.",
  ).nullish(),
  "statusCode": z.string().describe(
    "Operation status code from the resource provider. This property may not be set if a response has not yet been received.",
  ).nullish(),
  "statusMessage": StatusMessage.describe(
    "Operation status message from the resource provider. This property is optional.  It will only be provided if an error was received from the resource provider.",
  ).nullish(),
  "targetResource": TargetResource.describe("The target resource.").nullish(),
  "request": HttpMessage.describe("The HTTP request message.").nullish(),
  "response": HttpMessage.describe("The HTTP response message.").nullish(),
});

const DeploymentOperation: z.ZodType = z.looseObject({
  "id": z.string().describe("Full deployment operation ID.").nullish(),
  "operationId": z.string().describe("Deployment operation ID.").nullish(),
  "properties": DeploymentOperationProperties.describe("Deployment properties.")
    .nullish(),
});

const GlobalArgsSchema = z.object({
  accessToken: z.string().meta({ sensitive: true }).describe(
    "ARM bearer token; overrides AZURE_ACCESS_TOKEN. Wire with a vault.get(...) expression.",
  ).optional(),
  endpoint: z.string().describe(
    "ARM endpoint; selects the cloud and so the API version. Defaults to AZURE_ARM_ENDPOINT, AZURE_RESOURCE_MANAGER_ENDPOINT, then https://management.azure.com.",
  ).optional(),
  "scope": z.string().describe(
    "Resource ID this deployment-operation applies to (path parameter scope).",
  ).optional(),
  "deploymentName": z.string().describe("Path parameter deploymentName.")
    .optional(),
  "name": z.string().describe(
    "Name of the deployment-operation (path parameter operationId).",
  ).optional(),
});

/** Swamp extension model for Microsoft.Resources/deployments/operations. Registered at `@swamp/azure/resources/deployment-operation`. */
export const model = {
  type: "@swamp/azure/resources/deployment-operation",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description: "Added: scope, deploymentName, name",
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
        "Microsoft.Resources/deployments/operations as last read from Azure",
      schema: DeploymentOperation,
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
        "A deployment-operation found by list, named from its ARM ID",
      schema: DeploymentOperation,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description: "Gets a deployments operation.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the deployment-operation is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List deployment-operation resources; each is stored as an item named from its ARM ID. Operations: listAtScope.",
      arguments: z.object({
        listOperation: z.enum(["listAtScope"]).default("listAtScope")
          .describe("Which list operation to call"),
        "$top": z.number().int().describe("The number of results to return.")
          .optional(),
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
