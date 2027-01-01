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

// Auto-generated extension model for @swamp/azure/network-front-door/front-door-frontend-endpoint
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Network/frontDoors/frontendEndpoints.
 *
 * Gets a Frontend endpoint with the specified name within the specified Front Door.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/frontDoors/{frontDoorName}/frontendEndpoints/{frontendEndpointName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-04-01",
      "2025-11-01",
      "2025-10-01",
      "2021-06-01",
      "2020-05-01",
      "2020-04-01",
      "2020-01-01",
      "2019-05-01",
      "2019-04-01",
      "2018-08-01-preview",
    ],
  },
  "list:listByFrontDoor": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/frontDoors/{frontDoorName}/frontendEndpoints",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-04-01",
      "2025-11-01",
      "2025-10-01",
      "2021-06-01",
      "2020-05-01",
      "2020-04-01",
      "2020-01-01",
      "2019-05-01",
      "2019-04-01",
      "2018-08-01-preview",
    ],
  },
  "disableHttps": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/frontDoors/{frontDoorName}/frontendEndpoints/{frontendEndpointName}/disableHttps",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-04-01",
      "2025-11-01",
      "2025-10-01",
      "2021-06-01",
      "2020-05-01",
      "2020-04-01",
      "2020-01-01",
      "2019-05-01",
      "2019-04-01",
      "2018-08-01-preview",
    ],
  },
  "enableHttps": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/frontDoors/{frontDoorName}/frontendEndpoints/{frontendEndpointName}/enableHttps",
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
        "arg": "keyVaultCertificateSourceParameters",
        "wire": "keyVaultCertificateSourceParameters",
      },
      {
        "arg": "frontDoorCertificateSourceParameters",
        "wire": "frontDoorCertificateSourceParameters",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-04-01",
      "2025-11-01",
      "2025-10-01",
      "2021-06-01",
      "2020-05-01",
      "2020-04-01",
      "2020-01-01",
      "2019-05-01",
      "2019-04-01",
      "2018-08-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Network",
    "resourceType": "frontDoors/frontendEndpoints",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/frontDoors/{frontDoorName}/frontendEndpoints/{frontendEndpointName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "frontDoorName": "frontDoorName",
      "frontendEndpointName": "name",
    },
    "knownApiVersions": [
      "2026-04-01",
      "2025-11-01",
      "2025-10-01",
      "2021-06-01",
      "2020-05-01",
      "2020-04-01",
      "2020-01-01",
      "2019-05-01",
      "2019-04-01",
      "2018-08-01-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const KeyVaultCertificateSourceParametersVaultInput = z.object({
  "id": z.string().describe("Resource ID.").nullish(),
});

const KeyVaultCertificateSourceParametersInput = z.object({
  "vault": KeyVaultCertificateSourceParametersVaultInput.describe(
    "The Key Vault containing the SSL certificate",
  ).nullish(),
  "secretName": z.string().describe(
    "The name of the Key Vault secret representing the full certificate PFX",
  ).nullish(),
  "secretVersion": z.string().describe(
    "The version of the Key Vault secret representing the full certificate PFX",
  ).nullish(),
});

const FrontDoorCertificateSourceParametersInput = z.object({
  "certificateType": z.string().describe(
    "Defines the type of the certificate used for secure connections to a frontendEndpoint Known values: Dedicated.",
  ).nullish(),
});

const FrontendEndpointUpdateParametersWebApplicationFirewallPolicyLink = z
  .looseObject({
    "id": z.string().describe("Resource ID.").nullish(),
  });

const KeyVaultCertificateSourceParametersVault = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
});

const KeyVaultCertificateSourceParameters = z.looseObject({
  "vault": KeyVaultCertificateSourceParametersVault.describe(
    "The Key Vault containing the SSL certificate",
  ).nullish(),
  "secretName": z.string().describe(
    "The name of the Key Vault secret representing the full certificate PFX",
  ).nullish(),
  "secretVersion": z.string().describe(
    "The version of the Key Vault secret representing the full certificate PFX",
  ).nullish(),
});

const FrontDoorCertificateSourceParameters = z.looseObject({
  "certificateType": z.string().describe(
    "Defines the type of the certificate used for secure connections to a frontendEndpoint",
  ).nullish(),
});

const CustomHttpsConfiguration = z.looseObject({
  "certificateSource": z.string().describe(
    "Defines the source of the SSL certificate",
  ).nullish(),
  "protocolType": z.string().describe(
    "Defines the TLS extension protocol that is used for secure delivery",
  ).nullish(),
  "minimumTlsVersion": z.string().describe(
    "The minimum TLS version required from the clients to establish an SSL handshake with Front Door.",
  ).nullish(),
  "keyVaultCertificateSourceParameters": KeyVaultCertificateSourceParameters
    .describe(
      "KeyVault certificate source parameters (if certificateSource=AzureKeyVault)",
    ).nullish(),
  "frontDoorCertificateSourceParameters": FrontDoorCertificateSourceParameters
    .describe(
      "Parameters required for enabling SSL with Front Door-managed certificates (if certificateSource=FrontDoor)",
    ).nullish(),
});

const FrontendEndpointProperties = z.looseObject({
  "hostName": z.string().describe(
    "The host name of the frontendEndpoint. Must be a domain name.",
  ).nullish(),
  "sessionAffinityEnabledState": z.string().describe(
    "Whether to allow session affinity on this host. Valid options are 'Enabled' or 'Disabled'",
  ).nullish(),
  "sessionAffinityTtlSeconds": z.number().int().describe(
    "UNUSED. This field will be ignored. The TTL to use in seconds for session affinity, if applicable.",
  ).nullish(),
  "webApplicationFirewallPolicyLink":
    FrontendEndpointUpdateParametersWebApplicationFirewallPolicyLink.describe(
      "Defines the Web Application Firewall policy for each host (if applicable)",
    ).nullish(),
  "resourceState": z.string().describe("Resource status.").nullish(),
  "customHttpsProvisioningState": z.string().describe(
    "Provisioning status of Custom Https of the frontendEndpoint.",
  ).nullish(),
  "customHttpsProvisioningSubstate": z.string().describe(
    "Provisioning substate shows the progress of custom HTTPS enabling/disabling process step by step.",
  ).nullish(),
  "customHttpsConfiguration": CustomHttpsConfiguration.describe(
    "The configuration specifying how to enable HTTPS",
  ).nullish(),
});

const FrontendEndpoint = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "name": z.string().describe("Resource name.").nullish(),
  "type": z.string().describe("Resource type.").nullish(),
  "properties": FrontendEndpointProperties.describe(
    "Properties of the Frontend endpoint",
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
  "resourceGroupName": z.string().describe("Path parameter resourceGroupName.")
    .optional(),
  "frontDoorName": z.string().describe("Path parameter frontDoorName.")
    .optional(),
  "name": z.string().describe(
    "Name of the front-door-frontend-endpoint (path parameter frontendEndpointName).",
  ).optional(),
});

/** Swamp extension model for Microsoft.Network/frontDoors/frontendEndpoints. Registered at `@swamp/azure/network-front-door/front-door-frontend-endpoint`. */
export const model = {
  type: "@swamp/azure/network-front-door/front-door-frontend-endpoint",
  version: "2027.01.01.1",
  upgrades: [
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
        "Microsoft.Network/frontDoors/frontendEndpoints as last read from Azure",
      schema: FrontendEndpoint,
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
        "A front-door-frontend-endpoint found by list, named from its ARM ID",
      schema: FrontendEndpoint,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description:
        "Gets a Frontend endpoint with the specified name within the specified Front Door.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the front-door-frontend-endpoint is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List front-door-frontend-endpoint resources; each is stored as an item named from its ARM ID. Operations: listByFrontDoor.",
      arguments: z.object({
        listOperation: z.enum(["listByFrontDoor"]).default("listByFrontDoor")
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
    "disableHttps": {
      description: "Disables a frontendEndpoint for HTTPS traffic",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["disableHttps"],
          "disableHttps",
          args,
          true,
        ),
    },
    "enableHttps": {
      description: "Enables a frontendEndpoint for HTTPS traffic",
      arguments: z.object({
        "certificateSource": z.string().describe(
          "Defines the source of the SSL certificate Known values: AzureKeyVault, FrontDoor.",
        ).nullish(),
        "protocolType": z.string().describe(
          "Defines the TLS extension protocol that is used for secure delivery Known values: ServerNameIndication.",
        ).nullish(),
        "minimumTlsVersion": z.string().describe(
          "The minimum TLS version required from the clients to establish an SSL handshake with Front Door. Known values: 1.0, 1.2.",
        ).nullish(),
        "keyVaultCertificateSourceParameters":
          KeyVaultCertificateSourceParametersInput.describe(
            "KeyVault certificate source parameters (if certificateSource=AzureKeyVault)",
          ).nullish(),
        "frontDoorCertificateSourceParameters":
          FrontDoorCertificateSourceParametersInput.describe(
            "Parameters required for enabling SSL with Front Door-managed certificates (if certificateSource=FrontDoor)",
          ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["enableHttps"],
          "enableHttps",
          args,
          true,
        ),
    },
  },
};
