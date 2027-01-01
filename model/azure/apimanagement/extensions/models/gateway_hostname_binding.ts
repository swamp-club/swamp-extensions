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

// Auto-generated extension model for @swamp/azure/apimanagement/gateway-hostname-binding
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.ApiManagement/gateways/hostnameBindings.
 *
 * A single API Management gateway hostname binding resource in List or Get response.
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
  runAction,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/gateways/{gatewayName}/hostnameBindings/{hostnameBindingName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-09-01-preview",
      "2025-03-01-preview",
    ],
    "headers": [
      {
        "arg": "If-Match",
        "wire": "If-Match",
      },
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/gateways/{gatewayName}/hostnameBindings/{hostnameBindingName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-09-01-preview",
      "2025-03-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/gateways/{gatewayName}/hostnameBindings/{hostnameBindingName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2025-09-01-preview",
      "2025-03-01-preview",
    ],
    "headers": [
      {
        "arg": "If-Match",
        "wire": "If-Match",
      },
    ],
  },
  "list:listByGateway": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/gateways/{gatewayName}/hostnameBindings",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-09-01-preview",
      "2025-03-01-preview",
    ],
  },
  "refreshSecret": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/gateways/{gatewayName}/hostnameBindings/{hostnameBindingName}/refreshSecret",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2025-09-01-preview",
      "2025-03-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.ApiManagement",
    "resourceType": "gateways/hostnameBindings",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/gateways/{gatewayName}/hostnameBindings/{hostnameBindingName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "gatewayName": "gatewayName",
      "hostnameBindingName": "name",
    },
    "knownApiVersions": [
      "2025-09-01-preview",
      "2025-03-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-09-01-preview",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const GatewayHostnameBindingKeyVaultLastStatusInput = z.object({});

const GatewayHostnameBindingKeyVaultInput = z.object({
  "secretId": z.string().describe(
    "The current provisioning state of the API Management gateway hostname binding.",
  ),
  "identityClientId": z.string().describe(
    "The default hostname of the data-plane gateway.",
  ).nullish(),
  "lastStatus": GatewayHostnameBindingKeyVaultLastStatusInput.describe(
    "The last status of the Key Vault certificate fetch process.",
  ).nullish(),
});

const GatewayHostnameBindingBasePropertiesInput = z.object({
  "hostname": z.string().describe(
    "The default hostname of the data-plane gateway.",
  ),
  "keyVault": GatewayHostnameBindingKeyVaultInput.describe(
    "The link to the API Management service workspace.",
  ),
});

const GatewayHostnameBindingKeyVaultLastStatusCreate: z.ZodType = z.object({});

const GatewayHostnameBindingKeyVaultCreate: z.ZodType = z.object({
  "secretId": z.string().nullish(),
  "identityClientId": z.string().nullish(),
  "lastStatus": GatewayHostnameBindingKeyVaultLastStatusCreate.nullish(),
});

const GatewayHostnameBindingBasePropertiesCreate: z.ZodType = z.object({
  "hostname": z.string().nullish(),
  "keyVault": GatewayHostnameBindingKeyVaultCreate.nullish(),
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

const GatewayHostnameBindingKeyVaultLastStatus = z.looseObject({
  "code": z.string().describe(
    "The last status of the Key Vault certificate fetch process.",
  ).nullish(),
  "timeStampUtc": z.string().describe(
    "The last time the Key Vault certificate fetch process was attempted. The date conforms to the following format: `yyyy-MM-ddTHH:mm:ssZ` as specified by the ISO 8601 standard.",
  ).nullish(),
  "lastSuccessTimeStampUtc": z.string().describe(
    "The last time the Key Vault certificate fetch process was successful. Only when the fetch process has succeeded at least once and current state is failed.  The date conforms to the following format: `yyyy-MM-ddTHH:mm:ssZ` as specified by the ISO 8601 standard.",
  ).nullish(),
});

const GatewayHostnameBindingKeyVault = z.looseObject({
  "secretId": z.string().describe(
    "The current provisioning state of the API Management gateway hostname binding.",
  ).nullish(),
  "identityClientId": z.string().describe(
    "The default hostname of the data-plane gateway.",
  ).nullish(),
  "lastStatus": GatewayHostnameBindingKeyVaultLastStatus.describe(
    "The last status of the Key Vault certificate fetch process.",
  ).nullish(),
});

const GatewayHostnameBindingCertificate = z.looseObject({
  "thumbprint": z.string().describe("The thumbprint of the certificate.")
    .nullish(),
  "subject": z.string().describe("The subject of the certificate.").nullish(),
  "expiry": z.string().describe("The expiration date of the certificate.")
    .nullish(),
});

const GatewayHostnameBindingBaseProperties = z.looseObject({
  "provisioningState": z.string().describe(
    "The current provisioning state of the API Management gateway hostname binding.",
  ).nullish(),
  "hostname": z.string().describe(
    "The default hostname of the data-plane gateway.",
  ).nullish(),
  "keyVault": GatewayHostnameBindingKeyVault.describe(
    "The link to the API Management service workspace.",
  ).nullish(),
  "certificate": GatewayHostnameBindingCertificate.describe(
    "The hostnames of the data-plane gateway to which requests can be sent.",
  ).nullish(),
});

const GatewayHostnameBindingResource = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe(
    "Gateway hostname binding identifier. Must be unique in the scope of parent Gateway entity.",
  ).nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": GatewayHostnameBindingBaseProperties.describe(
    "Properties of the API Management gateway hostname binding.",
  ).nullish(),
  "eTag": z.string().describe(
    "If eTag is provided in the response body, it may also be provided as a header per the normal etag convention.  Entity tags are used for comparing two or more entities from the same requested resource. HTTP/1.1 uses entity tags in the etag (section 14.19), If-Match (section 14.24), If-None-Match (section 14.26), and If-Range (section 14.27) header fields.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": GatewayHostnameBindingBasePropertiesCreate.nullish(),
});

const REQUIRED: string[] = ["properties"];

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
  "gatewayName": z.string().describe("Path parameter gatewayName.").optional(),
  "name": z.string().describe(
    "Name of the gateway-hostname-binding (path parameter hostnameBindingName).",
  ).optional(),
  "properties": GatewayHostnameBindingBasePropertiesInput.describe(
    "Properties of the API Management gateway hostname binding.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.ApiManagement/gateways/hostnameBindings. Registered at `@swamp/azure/apimanagement/gateway-hostname-binding`. */
export const model = {
  type: "@swamp/azure/apimanagement/gateway-hostname-binding",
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
        "Microsoft.ApiManagement/gateways/hostnameBindings as last read from Azure",
      schema: GatewayHostnameBindingResource,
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
        "A gateway-hostname-binding found by list, named from its ARM ID",
      schema: GatewayHostnameBindingResource,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the gateway-hostname-binding, or converge it to the definition (PUT is idempotent).",
      arguments: z.object({
        "If-Match": z.string().describe(
          "ETag of the Entity. Not required when creating an entity, but required when updating an entity.",
        ).optional(),
      }),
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
        "Gets an API Management gateway hostname binding resource description.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the gateway-hostname-binding is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description:
        "Deletes an existing API Management gateway hostname binding.",
      arguments: z.object({
        "If-Match": z.string().describe(
          "ETag of the Entity. ETag should match the current entity state from the header response of the GET request or it should be * for unconditional update.",
        ),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List gateway-hostname-binding resources; each is stored as an item named from its ARM ID. Operations: listByGateway.",
      arguments: z.object({
        listOperation: z.enum(["listByGateway"]).default("listByGateway")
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
    "refreshSecret": {
      description:
        "Refresh the secret for an API Management gateway hostname binding.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["refreshSecret"],
          "refreshSecret",
          args,
          true,
        ),
    },
  },
};
