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

// Auto-generated extension model for @swamp/azure/providerhub/provider-registration-resourcetype-registration-resourcetype-registration-resourcetype-registration-resourcetype-registration-endpoint
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.ProviderHub/providerRegistrations/resourcetypeRegistrations/resourcetypeRegistrations/resourcetypeRegistrations/resourcetypeRegistrations/endpoints.
 *
 * An independently managed endpoint definition for a Resource Type Registration.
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
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.ProviderHub/providerRegistrations/{providerNamespace}/resourcetypeRegistrations/{resourceType}/resourcetypeRegistrations/{nestedResourceTypeFirst}/resourcetypeRegistrations/{nestedResourceTypeSecond}/resourcetypeRegistrations/{nestedResourceTypeThird}/endpoints/{endpointName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01",
      "2026-09-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.ProviderHub/providerRegistrations/{providerNamespace}/resourcetypeRegistrations/{resourceType}/resourcetypeRegistrations/{nestedResourceTypeFirst}/resourcetypeRegistrations/{nestedResourceTypeSecond}/resourcetypeRegistrations/{nestedResourceTypeThird}/endpoints/{endpointName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01",
      "2026-09-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.ProviderHub/providerRegistrations/{providerNamespace}/resourcetypeRegistrations/{resourceType}/resourcetypeRegistrations/{nestedResourceTypeFirst}/resourcetypeRegistrations/{nestedResourceTypeSecond}/resourcetypeRegistrations/{nestedResourceTypeThird}/endpoints/{endpointName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-10-01",
      "2026-09-01-preview",
    ],
  },
  "list:listByResourceTypeRegistrationNestedResourceTypeThird": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.ProviderHub/providerRegistrations/{providerNamespace}/resourcetypeRegistrations/{resourceType}/resourcetypeRegistrations/{nestedResourceTypeFirst}/resourcetypeRegistrations/{nestedResourceTypeSecond}/resourcetypeRegistrations/{nestedResourceTypeThird}/endpoints",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01",
      "2026-09-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.ProviderHub",
    "resourceType":
      "providerRegistrations/resourcetypeRegistrations/resourcetypeRegistrations/resourcetypeRegistrations/resourcetypeRegistrations/endpoints",
    "instancePath":
      "/subscriptions/{subscriptionId}/providers/Microsoft.ProviderHub/providerRegistrations/{providerNamespace}/resourcetypeRegistrations/{resourceType}/resourcetypeRegistrations/{nestedResourceTypeFirst}/resourcetypeRegistrations/{nestedResourceTypeSecond}/resourcetypeRegistrations/{nestedResourceTypeThird}/endpoints/{endpointName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "providerNamespace": "providerNamespace",
      "resourceType": "resourceType",
      "nestedResourceTypeFirst": "nestedResourceTypeFirst",
      "nestedResourceTypeSecond": "nestedResourceTypeSecond",
      "nestedResourceTypeThird": "nestedResourceTypeThird",
      "endpointName": "name",
    },
    "knownApiVersions": [
      "2026-10-01",
      "2026-09-01-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const ResourceTypeEndpointFeaturesRuleInput = z.object({
  "requiredFeaturesPolicy": z.string().describe(
    "The required feature policy. Known values: Any, All.",
  ),
});

const ResourceTypeExtensionInput = z.object({
  "endpointUri": z.string().describe("The endpoint uri.").nullish(),
  "extensionCategories": z.array(z.string()).describe(
    "The extension categories.",
  ).nullish(),
  "timeout": z.string().describe("The timeout.").nullish(),
});

const TokenAuthConfigurationInput = z.object({
  "authenticationScheme": z.string().describe(
    "The authentication scheme. Known values: PoP, Bearer.",
  ).nullish(),
  "signedRequestScope": z.string().describe(
    "The signed request scope. Known values: ResourceUri, Endpoint.",
  ).nullish(),
  "disableCertificateAuthenticationFallback": z.boolean().describe(
    "Whether certification authentication fallback is disabled.",
  ).nullish(),
});

const EndpointRegistrationPropertiesInput = z.object({
  "enabled": z.boolean().describe("Whether the endpoint is enabled.").nullish(),
  "apiVersions": z.array(z.string()).describe("The api versions.").nullish(),
  "locations": z.array(z.string()).describe("The locations.").nullish(),
  "requiredFeatures": z.array(z.string()).describe("The required features.")
    .nullish(),
  "featuresRule": ResourceTypeEndpointFeaturesRuleInput.describe(
    "The features rule.",
  ).nullish(),
  "extensions": z.array(ResourceTypeExtensionInput).describe("The extensions.")
    .nullish(),
  "timeout": z.string().describe("The timeout.").nullish(),
  "endpointType": z.string().describe(
    "The endpoint type. Known values: NotSpecified, Canary, Production, TestInProduction.",
  ).nullish(),
  "tokenAuthConfiguration": TokenAuthConfigurationInput.describe(
    "The token auth configuration.",
  ).nullish(),
  "skuLink": z.string().describe("The sku link.").nullish(),
  "apiVersion": z.string().describe("Api version.").nullish(),
  "zones": z.array(z.string()).describe("List of zones.").nullish(),
  "dataBoundary": z.string().describe(
    "The data boundary. Known values: NotDefined, Global, EU, US.",
  ).nullish(),
  "endpointUri": z.string().describe("The URI of the endpoint.").nullish(),
});

const ResourceTypeEndpointFeaturesRuleCreate: z.ZodType = z.object({
  "requiredFeaturesPolicy": z.string().nullish(),
});

const ResourceTypeExtensionCreate: z.ZodType = z.object({
  "endpointUri": z.string().nullish(),
  "extensionCategories": z.array(z.string()).nullish(),
  "timeout": z.string().nullish(),
});

const TokenAuthConfigurationCreate: z.ZodType = z.object({
  "authenticationScheme": z.string().nullish(),
  "signedRequestScope": z.string().nullish(),
  "disableCertificateAuthenticationFallback": z.boolean().nullish(),
});

const EndpointRegistrationPropertiesCreate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
  "apiVersions": z.array(z.string()).nullish(),
  "locations": z.array(z.string()).nullish(),
  "requiredFeatures": z.array(z.string()).nullish(),
  "featuresRule": ResourceTypeEndpointFeaturesRuleCreate.nullish(),
  "extensions": z.array(ResourceTypeExtensionCreate).nullish(),
  "timeout": z.string().nullish(),
  "endpointType": z.string().nullish(),
  "tokenAuthConfiguration": TokenAuthConfigurationCreate.nullish(),
  "skuLink": z.string().nullish(),
  "apiVersion": z.string().nullish(),
  "zones": z.array(z.string()).nullish(),
  "dataBoundary": z.string().nullish(),
  "endpointUri": z.string().nullish(),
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

const ResourceTypeEndpointFeaturesRule = z.looseObject({
  "requiredFeaturesPolicy": z.string().describe("The required feature policy.")
    .nullish(),
});

const ResourceTypeExtension = z.looseObject({
  "endpointUri": z.string().describe("The endpoint uri.").nullish(),
  "extensionCategories": z.array(z.string()).describe(
    "The extension categories.",
  ).nullish(),
  "timeout": z.string().describe("The timeout.").nullish(),
});

const TokenAuthConfiguration = z.looseObject({
  "authenticationScheme": z.string().describe("The authentication scheme.")
    .nullish(),
  "signedRequestScope": z.string().describe("The signed request scope.")
    .nullish(),
  "disableCertificateAuthenticationFallback": z.boolean().describe(
    "Whether certification authentication fallback is disabled.",
  ).nullish(),
});

const EndpointRegistrationProperties = z.looseObject({
  "enabled": z.boolean().describe("Whether the endpoint is enabled.").nullish(),
  "apiVersions": z.array(z.string()).describe("The api versions.").nullish(),
  "locations": z.array(z.string()).describe("The locations.").nullish(),
  "requiredFeatures": z.array(z.string()).describe("The required features.")
    .nullish(),
  "featuresRule": ResourceTypeEndpointFeaturesRule.describe(
    "The features rule.",
  ).nullish(),
  "extensions": z.array(ResourceTypeExtension).describe("The extensions.")
    .nullish(),
  "timeout": z.string().describe("The timeout.").nullish(),
  "endpointType": z.string().describe("The endpoint type.").nullish(),
  "tokenAuthConfiguration": TokenAuthConfiguration.describe(
    "The token auth configuration.",
  ).nullish(),
  "skuLink": z.string().describe("The sku link.").nullish(),
  "apiVersion": z.string().describe("Api version.").nullish(),
  "zones": z.array(z.string()).describe("List of zones.").nullish(),
  "dataBoundary": z.string().describe("The data boundary.").nullish(),
  "endpointUri": z.string().describe("The URI of the endpoint.").nullish(),
});

const EndpointRegistration = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The endpoint registration name.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": EndpointRegistrationProperties.describe(
    "The endpoint configuration.",
  ).nullish(),
  "kind": z.string().describe(
    "The endpoint kind used to select the routing behavior.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": EndpointRegistrationPropertiesCreate.nullish(),
  "kind": z.string().nullish(),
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
  "providerNamespace": z.string().describe("Path parameter providerNamespace.")
    .optional(),
  "resourceType": z.string().describe("Path parameter resourceType.")
    .optional(),
  "nestedResourceTypeFirst": z.string().describe(
    "Path parameter nestedResourceTypeFirst.",
  ).optional(),
  "nestedResourceTypeSecond": z.string().describe(
    "Path parameter nestedResourceTypeSecond.",
  ).optional(),
  "nestedResourceTypeThird": z.string().describe(
    "Path parameter nestedResourceTypeThird.",
  ).optional(),
  "name": z.string().describe(
    "Name of the provider-registration-resourcetype-registration-resourcetype-registration-resourcetype-registration-resourcetype-registration-endpoint (path parameter endpointName).",
  ).optional(),
  "properties": EndpointRegistrationPropertiesInput.describe(
    "The endpoint configuration.",
  ).nullish(),
  "kind": z.string().describe(
    "The endpoint kind used to select the routing behavior. Known values: Managed, Direct.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.ProviderHub/providerRegistrations/resourcetypeRegistrations/resourcetypeRegistrations/resourcetypeRegistrations/resourcetypeRegistrations/endpoints. Registered at `@swamp/azure/providerhub/provider-registration-resourcetype-registration-resourcetype-registration-resourcetype-registration-resourcetype-registration-endpoint`. */
export const model = {
  type:
    "@swamp/azure/providerhub/provider-registration-resourcetype-registration-resourcetype-registration-resourcetype-registration-resourcetype-registration-endpoint",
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
        "Microsoft.ProviderHub/providerRegistrations/resourcetypeRegistrations/resourcetypeRegistrations/resourcetypeRegistrations/resourcetypeRegistrations/endpoints as last read from Azure",
      schema: EndpointRegistration,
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
        "A provider-registration-resourcetype-registration-resourcetype-registration-resourcetype-registration-resourcetype-registration-endpoint found by list, named from its ARM ID",
      schema: EndpointRegistration,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the provider-registration-resourcetype-registration-resourcetype-registration-resourcetype-registration-resourcetype-registration-endpoint, or converge it to the definition (PUT is idempotent).",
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
      description:
        "Gets an endpoint registration for a third-level nested resource type.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the provider-registration-resourcetype-registration-resourcetype-registration-resourcetype-registration-resourcetype-registration-endpoint is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description:
        "Deletes an endpoint registration for a third-level nested resource type.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List provider-registration-resourcetype-registration-resourcetype-registration-resourcetype-registration-resourcetype-registration-endpoint resources; each is stored as an item named from its ARM ID. Operations: listByResourceTypeRegistrationNestedResourceTypeThird.",
      arguments: z.object({
        listOperation: z.enum([
          "listByResourceTypeRegistrationNestedResourceTypeThird",
        ]).default("listByResourceTypeRegistrationNestedResourceTypeThird")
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
  },
};
