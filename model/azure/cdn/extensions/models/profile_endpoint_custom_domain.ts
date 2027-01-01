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

// Auto-generated extension model for @swamp/azure/cdn/profile-endpoint-custom-domain
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Cdn/profiles/endpoints/customDomains.
 *
 * Friendly domain name mapping to the endpoint hostname that the customer provides for branding purposes, e.g. www.contoso.com.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Cdn/profiles/{profileName}/endpoints/{endpointName}/customDomains/{customDomainName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01",
      "2026-09-01-preview",
      "2026-08-01-preview",
      "2026-07-01",
      "2026-04-01-preview",
      "2025-12-01",
      "2025-09-01-preview",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-05-01-preview",
      "2025-04-15",
      "2025-01-01-preview",
      "2024-09-01",
      "2024-06-01-preview",
      "2024-05-01-preview",
      "2024-02-01",
      "2023-07-01-preview",
      "2023-05-01",
      "2022-11-01-preview",
      "2022-05-01-preview",
      "2021-06-01",
      "2020-09-01",
      "2020-04-15",
      "2020-03-31",
      "2019-12-31",
      "2019-06-15-preview",
      "2019-06-15",
      "2019-04-15",
      "2017-10-12",
      "2017-04-02",
      "2016-10-02",
      "2016-04-02",
      "2015-06-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Cdn/profiles/{profileName}/endpoints/{endpointName}/customDomains/{customDomainName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01",
      "2026-09-01-preview",
      "2026-08-01-preview",
      "2026-07-01",
      "2026-04-01-preview",
      "2025-12-01",
      "2025-09-01-preview",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-05-01-preview",
      "2025-04-15",
      "2025-01-01-preview",
      "2024-09-01",
      "2024-06-01-preview",
      "2024-05-01-preview",
      "2024-02-01",
      "2023-07-01-preview",
      "2023-05-01",
      "2022-11-01-preview",
      "2022-05-01-preview",
      "2021-06-01",
      "2020-09-01",
      "2020-04-15",
      "2020-03-31",
      "2019-12-31",
      "2019-06-15-preview",
      "2019-06-15",
      "2019-04-15",
      "2017-10-12",
      "2017-04-02",
      "2016-10-02",
      "2016-04-02",
      "2015-06-01",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Cdn/profiles/{profileName}/endpoints/{endpointName}/customDomains/{customDomainName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2016-04-02",
      "2015-06-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Cdn/profiles/{profileName}/endpoints/{endpointName}/customDomains/{customDomainName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01",
      "2026-09-01-preview",
      "2026-08-01-preview",
      "2026-07-01",
      "2026-04-01-preview",
      "2025-12-01",
      "2025-09-01-preview",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-05-01-preview",
      "2025-04-15",
      "2025-01-01-preview",
      "2024-09-01",
      "2024-06-01-preview",
      "2024-05-01-preview",
      "2024-02-01",
      "2023-07-01-preview",
      "2023-05-01",
      "2022-11-01-preview",
      "2022-05-01-preview",
      "2021-06-01",
      "2020-09-01",
      "2020-04-15",
      "2020-03-31",
      "2019-12-31",
      "2019-06-15-preview",
      "2019-06-15",
      "2019-04-15",
      "2017-10-12",
      "2017-04-02",
      "2016-10-02",
      "2016-04-02",
      "2015-06-01",
    ],
  },
  "list:listByEndpoint": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Cdn/profiles/{profileName}/endpoints/{endpointName}/customDomains",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01",
      "2026-09-01-preview",
      "2026-08-01-preview",
      "2026-07-01",
      "2026-04-01-preview",
      "2025-12-01",
      "2025-09-01-preview",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-05-01-preview",
      "2025-04-15",
      "2025-01-01-preview",
      "2024-09-01",
      "2024-06-01-preview",
      "2024-05-01-preview",
      "2024-02-01",
      "2023-07-01-preview",
      "2023-05-01",
      "2022-11-01-preview",
      "2022-05-01-preview",
      "2021-06-01",
      "2020-09-01",
      "2020-04-15",
      "2020-03-31",
      "2019-12-31",
      "2019-06-15-preview",
      "2019-06-15",
      "2019-04-15",
      "2017-10-12",
      "2017-04-02",
      "2016-10-02",
      "2016-04-02",
      "2015-06-01",
    ],
  },
  "disableCustomHttps": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Cdn/profiles/{profileName}/endpoints/{endpointName}/customDomains/{customDomainName}/disableCustomHttps",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01",
      "2026-09-01-preview",
      "2026-08-01-preview",
      "2026-07-01",
      "2026-04-01-preview",
      "2025-12-01",
      "2025-09-01-preview",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-05-01-preview",
      "2025-04-15",
      "2025-01-01-preview",
      "2024-09-01",
      "2024-06-01-preview",
      "2024-05-01-preview",
      "2024-02-01",
      "2023-07-01-preview",
      "2023-05-01",
      "2022-11-01-preview",
      "2022-05-01-preview",
      "2021-06-01",
      "2020-09-01",
      "2020-04-15",
      "2020-03-31",
      "2019-12-31",
      "2019-06-15-preview",
      "2019-06-15",
      "2019-04-15",
      "2017-10-12",
      "2017-04-02",
      "2016-10-02",
    ],
  },
  "enableCustomHttps": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Cdn/profiles/{profileName}/endpoints/{endpointName}/customDomains/{customDomainName}/enableCustomHttps",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "certificateSource",
        "wire": "certificateSource",
      },
      {
        "arg": "protocolType",
        "wire": "protocolType",
      },
      {
        "arg": "minimumTlsVersion",
        "wire": "minimumTlsVersion",
      },
      {
        "arg": "certificateSourceParameters",
        "wire": "certificateSourceParameters",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01",
      "2026-09-01-preview",
      "2026-08-01-preview",
      "2026-07-01",
      "2026-04-01-preview",
      "2025-12-01",
      "2025-09-01-preview",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-05-01-preview",
      "2025-04-15",
      "2025-01-01-preview",
      "2024-09-01",
      "2024-06-01-preview",
      "2024-05-01-preview",
      "2024-02-01",
      "2023-07-01-preview",
      "2023-05-01",
      "2022-11-01-preview",
      "2022-05-01-preview",
      "2021-06-01",
      "2020-09-01",
      "2020-04-15",
      "2020-03-31",
      "2019-12-31",
      "2019-06-15-preview",
      "2019-06-15",
      "2019-04-15",
      "2017-10-12",
      "2017-04-02",
      "2016-10-02",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Cdn",
    "resourceType": "profiles/endpoints/customDomains",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Cdn/profiles/{profileName}/endpoints/{endpointName}/customDomains/{customDomainName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "profileName": "profileName",
      "endpointName": "endpointName",
      "customDomainName": "name",
    },
    "knownApiVersions": [
      "2026-10-01",
      "2026-09-01-preview",
      "2026-08-01-preview",
      "2026-07-01",
      "2026-04-01-preview",
      "2025-12-01",
      "2025-09-01-preview",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-05-01-preview",
      "2025-04-15",
      "2025-01-01-preview",
      "2024-09-01",
      "2024-06-01-preview",
      "2024-05-01-preview",
      "2024-02-01",
      "2023-07-01-preview",
      "2023-05-01",
      "2022-11-01-preview",
      "2022-05-01-preview",
      "2021-06-01",
      "2020-09-01",
      "2020-04-15",
      "2020-03-31",
      "2019-12-31",
      "2019-06-15-preview",
      "2019-06-15",
      "2019-04-15",
      "2017-10-12",
      "2017-04-02",
      "2016-10-02",
      "2016-04-02",
      "2015-06-01",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const CustomDomainPropertiesParametersCreate: z.ZodType = z.object({
  "hostName": z.string().nullish(),
});

const CustomDomainPropertiesParametersUpdate: z.ZodType = z.object({
  "hostName": z.string().nullish(),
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

const CustomDomainHttpsParameters = z.looseObject({
  "certificateSource": z.string().describe(
    "Defines the source of the SSL certificate.",
  ).nullish(),
  "protocolType": z.string().describe(
    "Defines the TLS extension protocol that is used for secure delivery.",
  ).nullish(),
  "minimumTlsVersion": z.string().describe(
    "TLS protocol version that will be used for Https",
  ).nullish(),
});

const CustomDomainProperties = z.looseObject({
  "hostName": z.string().describe(
    "The host name of the custom domain. Must be a domain name.",
  ).nullish(),
  "resourceState": z.string().describe("Resource status of the custom domain.")
    .nullish(),
  "customHttpsProvisioningState": z.string().describe(
    "Provisioning status of the custom domain.",
  ).nullish(),
  "customHttpsProvisioningSubstate": z.string().describe(
    "Provisioning substate shows the progress of custom HTTPS enabling/disabling process step by step.",
  ).nullish(),
  "customHttpsParameters": CustomDomainHttpsParameters.describe(
    "Certificate parameters for securing custom HTTPS",
  ).nullish(),
  "validationData": z.string().describe(
    "Special validation or data may be required when delivering CDN to some regions due to local compliance reasons. E.g. ICP license number of a custom domain is required to deliver content in China.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "Provisioning status of Custom Https of the custom domain.",
  ).nullish(),
});

const CustomDomain = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Name of the custom domain within an endpoint.")
    .nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": CustomDomainProperties.describe(
    "The JSON object that contains the properties of the custom domain to create.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": CustomDomainPropertiesParametersCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": CustomDomainPropertiesParametersUpdate.nullish(),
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
  "endpointName": z.string().describe("Path parameter endpointName.")
    .optional(),
  "name": z.string().describe(
    "Name of the profile-endpoint-custom-domain (path parameter customDomainName).",
  ).optional(),
  "properties": z.object({
    "hostName": z.string().describe(
      "The host name of the custom domain. Must be a domain name.",
    ).nullish(),
  }).describe(
    "The JSON object that contains the properties of the custom domain to create.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Cdn/profiles/endpoints/customDomains. Registered at `@swamp/azure/cdn/profile-endpoint-custom-domain`. */
export const model = {
  type: "@swamp/azure/cdn/profile-endpoint-custom-domain",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.19.1",
      description: "Methods added: update",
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
        "Microsoft.Cdn/profiles/endpoints/customDomains as last read from Azure",
      schema: CustomDomain,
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
        "A profile-endpoint-custom-domain found by list, named from its ARM ID",
      schema: CustomDomain,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the profile-endpoint-custom-domain, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets an existing custom domain within an endpoint.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the profile-endpoint-custom-domain is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Updates an existing CDN custom domain within an endpoint.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes an existing custom domain within an endpoint.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List profile-endpoint-custom-domain resources; each is stored as an item named from its ARM ID. Operations: listByEndpoint.",
      arguments: z.object({
        listOperation: z.enum(["listByEndpoint"]).default("listByEndpoint")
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
    "disableCustomHttps": {
      description: "Disable https delivery of the custom domain.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["disableCustomHttps"],
          "disableCustomHttps",
          args,
          true,
        ),
    },
    "enableCustomHttps": {
      description: "Enable https delivery of the custom domain.",
      arguments: z.object({
        "certificateSource": z.union([
          z.string(),
          z.literal("Cdn"),
          z.literal("AzureKeyVault"),
        ]).describe(
          "Defines the source of the SSL certificate. Known values: AzureKeyVault, Cdn.",
        ).nullish(),
        "protocolType": z.string().describe(
          "Defines the TLS extension protocol that is used for secure delivery. Known values: ServerNameIndication, IPBased.",
        ).nullish(),
        "minimumTlsVersion": z.enum(["None", "TLS10", "TLS12"]).describe(
          "TLS protocol version that will be used for Https",
        ).nullish(),
        "certificateSourceParameters": z.object({
          "typeName": z.union([
            z.literal("CdnCertificateSourceParameters"),
            z.literal("KeyVaultCertificateSourceParameters"),
          ]).nullish(),
          "certificateType": z.string().describe(
            "Type of certificate used Known values: Shared, Dedicated.",
          ).nullish(),
          "subscriptionId": z.string().describe(
            "Subscription Id of the user's Key Vault containing the SSL certificate",
          ).nullish(),
          "resourceGroupName": z.string().describe(
            "Resource group of the user's Key Vault containing the SSL certificate",
          ).nullish(),
          "vaultName": z.string().describe(
            "The name of the user's Key Vault containing the SSL certificate",
          ).nullish(),
          "secretName": z.string().describe(
            "The name of Key Vault Secret (representing the full certificate PFX) in Key Vault.",
          ).nullish(),
          "secretVersion": z.string().describe(
            "The version(GUID) of Key Vault Secret in Key Vault.",
          ).nullish(),
          "updateRule": z.string().describe(
            "Describes the action that shall be taken when the certificate is updated in Key Vault. Known values: NoAction.",
          ).nullish(),
          "deleteRule": z.string().describe(
            "Describes the action that shall be taken when the certificate is removed from Key Vault. Known values: NoAction.",
          ).nullish(),
        }).describe(
          "Defines the certificate source parameters using CDN managed certificate for enabling SSL.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["enableCustomHttps"],
          "enableCustomHttps",
          args,
          true,
        ),
    },
  },
};
