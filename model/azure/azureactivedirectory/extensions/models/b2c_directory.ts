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

// Auto-generated extension model for @swamp/azure/azureactivedirectory/b2c-directory
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.AzureActiveDirectory/b2cDirectories.
 *
 * Get the Azure AD B2C tenant resource.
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
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureActiveDirectory/b2cDirectories/{resourceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-05-17-preview",
      "2023-01-18-preview",
      "2021-04-01",
      "2019-01-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureActiveDirectory/b2cDirectories/{resourceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-05-17-preview",
      "2023-01-18-preview",
      "2021-04-01",
      "2019-01-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureActiveDirectory/b2cDirectories/{resourceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-05-17-preview",
      "2023-01-18-preview",
      "2021-04-01",
      "2019-01-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureActiveDirectory/b2cDirectories/{resourceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2023-05-17-preview",
      "2023-01-18-preview",
      "2021-04-01",
      "2019-01-01-preview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureActiveDirectory/b2cDirectories",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-05-17-preview",
      "2023-01-18-preview",
      "2021-04-01",
      "2019-01-01-preview",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.AzureActiveDirectory/b2cDirectories",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-05-17-preview",
      "2023-01-18-preview",
      "2021-04-01",
      "2019-01-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.AzureActiveDirectory",
    "resourceType": "b2cDirectories",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureActiveDirectory/b2cDirectories/{resourceName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "resourceName": "name",
    },
    "knownApiVersions": [
      "2023-05-17-preview",
      "2023-01-18-preview",
      "2021-04-01",
      "2019-01-01-preview",
    ],
    "fieldVersions": [
      [
        "location",
        "2021-04-01",
        null,
      ],
      [
        "properties",
        "2021-04-01",
        null,
      ],
      [
        "properties.createTenantProperties",
        "2021-04-01",
        null,
      ],
      [
        "properties.createTenantProperties.displayName",
        "2021-04-01",
        null,
      ],
      [
        "properties.createTenantProperties.countryCode",
        "2021-04-01",
        null,
      ],
      [
        "properties.createTenantProperties.isGoLocalTenant",
        "2023-01-18-preview",
        null,
      ],
      [
        "sku",
        "2021-04-01",
        null,
      ],
      [
        "sku.name",
        "2021-04-01",
        null,
      ],
      [
        "sku.tier",
        "2021-04-01",
        null,
      ],
      [
        "tags",
        "2021-04-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const CreateTenantPropertiesInput = z.object({
  "displayName": z.string().describe(
    "The display name of the Azure AD B2C tenant.",
  ).nullish(),
  "countryCode": z.string().describe(
    "Country code of Azure tenant (e.g. 'US'). Refer to [aka.ms/B2CDataResidency](https://aka.ms/B2CDataResidency) to see valid country codes and corresponding data residency locations. If you do not see a country code in an valid data residency location, choose one from the list.",
  ).nullish(),
  "isGoLocalTenant": z.boolean().describe(
    "Enable GoLocal add-on to store data at rest in the specific Geo. Refer to [aka.ms/B2CDataResidency](https://aka.ms/B2CDataResidency) to see local data residency options.",
  ).nullish(),
});

const B2CResourceSKUInput = z.object({
  "name": z.string().describe(
    "The name of the SKU for the tenant. Known values: Standard, PremiumP1, PremiumP2.",
  ).nullish(),
  "tier": z.string().describe("The tier of the tenant. Known values: A0.")
    .nullish(),
});

const CreateTenantPropertiesCreate: z.ZodType = z.object({
  "displayName": z.string().nullish(),
  "countryCode": z.string().nullish(),
  "isGoLocalTenant": z.boolean().nullish(),
});

const B2CResourceSKUCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "tier": z.string().nullish(),
});

const B2CResourceSKUUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "tier": z.string().nullish(),
});

const B2CTenantResourcePropertiesUpdate: z.ZodType = z.object({
  "billingConfig": z.object({
    "billingType": z.string().nullish(),
  }).nullish(),
  "tenantId": z.string().nullish(),
  "isGoLocalTenant": z.boolean().nullish(),
});

const B2CResourceSKU = z.looseObject({
  "name": z.string().describe("The name of the SKU for the tenant.").nullish(),
  "tier": z.string().describe("The tier of the tenant.").nullish(),
});

const B2CTenantResourceProperties = z.looseObject({
  "billingConfig": z.looseObject({
    "billingType": z.string().describe(
      "The type of billing. Will be MAU for all new customers. If 'Auths', it can be updated to 'MAU'. Cannot be changed if value is 'MAU'. Learn more about Azure AD B2C billing at [aka.ms/b2cBilling](https://aka.ms/b2cbilling).",
    ).nullish(),
    "effectiveStartDateUtc": z.string().describe(
      "The data from which the billing type took effect",
    ).nullish(),
  }).describe("The billing configuration for the tenant.").nullish(),
  "tenantId": z.string().describe("An identifier of the Azure AD B2C tenant.")
    .nullish(),
  "isGoLocalTenant": z.boolean().describe(
    "Enable GoLocal add-on to store data at rest in the specific Geo. Refer to [aka.ms/B2CDataResidency](https://aka.ms/B2CDataResidency) to see local data residency options.",
  ).nullish(),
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

const B2CTenantResource = z.looseObject({
  "type": z.string().describe("The type of the B2C tenant resource.").nullish(),
  "sku": B2CResourceSKU.describe(
    "SKU properties of the Azure AD B2C tenant. Learn more about Azure AD B2C billing at [aka.ms/b2cBilling](https://aka.ms/b2cBilling).",
  ).nullish(),
  "properties": B2CTenantResourceProperties.describe(
    "The Azure AD B2C tenant resource properties",
  ).nullish(),
  "id": z.string().describe(
    "An identifier that represents the Azure AD B2C tenant resource.",
  ).nullish(),
  "name": z.string().describe("The name of the Azure AD B2C tenant resource.")
    .nullish(),
  "location": z.string().describe(
    "The location in which the resource is hosted and data resides. Can be one of 'United States', 'Europe', 'Asia Pacific', or 'Australia'. Refer to [this documentation](https://aka.ms/B2CDataResidency) for more information.",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource Tags")
    .nullish(),
  "systemData": SystemData.describe(
    "Metadata pertaining to creation and last modification of the resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "location": z.string().nullish(),
  "properties": z.object({
    "createTenantProperties": CreateTenantPropertiesCreate.nullish(),
  }).nullish(),
  "sku": B2CResourceSKUCreate.nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "sku": B2CResourceSKUUpdate.nullish(),
  "properties": B2CTenantResourcePropertiesUpdate.nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
});

const REQUIRED: string[] = ["location", "properties", "sku"];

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
  "name": z.string().describe(
    "Name of the b2c-directory (path parameter resourceName).",
  ).optional(),
  "location": z.string().describe(
    "The location in which the resource is hosted and data resides. Can be one of 'United States', 'Europe', 'Asia Pacific', or 'Australia'. Refer to [this documentation](https://aka.ms/B2CDataResidency) for more information.",
  ).nullish(),
  "properties": z.object({
    "createTenantProperties": CreateTenantPropertiesInput.describe(
      "These properties are used to create the Azure AD B2C tenant. These properties are not part of the Azure resource.",
    ).nullish(),
    "billingConfig": z.object({
      "billingType": z.string().describe(
        "The type of billing. Will be MAU for all new customers. If 'Auths', it can be updated to 'MAU'. Cannot be changed if value is 'MAU'. Learn more about Azure AD B2C billing at [aka.ms/b2cBilling](https://aka.ms/b2cbilling). Known values: MAU, Auths.",
      ).nullish(),
    }).describe("The billing configuration for the tenant.").nullish(),
    "tenantId": z.string().describe("An identifier of the Azure AD B2C tenant.")
      .nullish(),
    "isGoLocalTenant": z.boolean().describe(
      "Enable GoLocal add-on to store data at rest in the specific Geo. Refer to [aka.ms/B2CDataResidency](https://aka.ms/B2CDataResidency) to see local data residency options.",
    ).nullish(),
  }).nullish(),
  "sku": B2CResourceSKUInput.describe(
    "SKU properties of the Azure AD B2C tenant. Learn more about Azure AD B2C billing at [aka.ms/b2cBilling](https://aka.ms/b2cBilling).",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource Tags")
    .nullish(),
});

/** Swamp extension model for Microsoft.AzureActiveDirectory/b2cDirectories. Registered at `@swamp/azure/azureactivedirectory/b2c-directory`. */
export const model = {
  type: "@swamp/azure/azureactivedirectory/b2c-directory",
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
        "Microsoft.AzureActiveDirectory/b2cDirectories as last read from Azure",
      schema: B2CTenantResource,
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
      description: "A b2c-directory found by list, named from its ARM ID",
      schema: B2CTenantResource,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the b2c-directory, or converge it to the definition (PUT is idempotent).",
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
      description: "Get the Azure AD B2C tenant resource.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the b2c-directory is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update the Azure AD B2C tenant resource.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description:
        "Initiates an async operation to delete the Azure AD B2C tenant and Azure resource. The resource deletion can only happen as the last step in [the tenant deletion process](https://aka.ms/deleteB2Ctenant).",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List b2c-directory resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
      arguments: z.object({
        listOperation: z.enum(["listByResourceGroup", "listBySubscription"])
          .default("listByResourceGroup")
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
