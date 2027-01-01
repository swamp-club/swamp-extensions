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

// Auto-generated extension model for @swamp/azure/eventgrid/partner-configuration
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.EventGrid/partnerConfigurations.
 *
 * Partner configuration information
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.EventGrid/partnerConfigurations/default",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-15-preview",
      "2025-11-15-preview",
      "2025-07-15-preview",
      "2025-04-01-preview",
      "2025-02-15",
      "2024-12-15-preview",
      "2024-06-01-preview",
      "2023-12-15-preview",
      "2023-06-01-preview",
      "2022-06-15",
      "2021-10-15-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.EventGrid/partnerConfigurations/default",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-15-preview",
      "2025-11-15-preview",
      "2025-07-15-preview",
      "2025-04-01-preview",
      "2025-02-15",
      "2024-12-15-preview",
      "2024-06-01-preview",
      "2023-12-15-preview",
      "2023-06-01-preview",
      "2022-06-15",
      "2021-10-15-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.EventGrid/partnerConfigurations/default",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-15-preview",
      "2025-11-15-preview",
      "2025-07-15-preview",
      "2025-04-01-preview",
      "2025-02-15",
      "2024-12-15-preview",
      "2024-06-01-preview",
      "2023-12-15-preview",
      "2023-06-01-preview",
      "2022-06-15",
      "2021-10-15-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.EventGrid/partnerConfigurations/default",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-06-15-preview",
      "2025-11-15-preview",
      "2025-07-15-preview",
      "2025-04-01-preview",
      "2025-02-15",
      "2024-12-15-preview",
      "2024-06-01-preview",
      "2023-12-15-preview",
      "2023-06-01-preview",
      "2022-06-15",
      "2021-10-15-preview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.EventGrid/partnerConfigurations",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-15-preview",
      "2025-11-15-preview",
      "2025-07-15-preview",
      "2025-04-01-preview",
      "2025-02-15",
      "2024-12-15-preview",
      "2024-06-01-preview",
      "2023-12-15-preview",
      "2023-06-01-preview",
      "2022-06-15",
      "2021-10-15-preview",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.EventGrid/partnerConfigurations",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
      {
        "arg": "$top",
        "wire": "$top",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-15-preview",
      "2025-11-15-preview",
      "2025-07-15-preview",
      "2025-04-01-preview",
      "2025-02-15",
      "2024-12-15-preview",
      "2024-06-01-preview",
      "2023-12-15-preview",
      "2023-06-01-preview",
      "2022-06-15",
      "2021-10-15-preview",
    ],
  },
  "authorizePartner": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.EventGrid/partnerConfigurations/default/authorizePartner",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "partnerRegistrationImmutableId",
        "wire": "partnerRegistrationImmutableId",
      },
      {
        "arg": "partnerName",
        "wire": "partnerName",
      },
      {
        "arg": "authorizationExpirationTimeInUtc",
        "wire": "authorizationExpirationTimeInUtc",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-15-preview",
      "2025-11-15-preview",
      "2025-07-15-preview",
      "2025-04-01-preview",
      "2025-02-15",
      "2024-12-15-preview",
      "2024-06-01-preview",
      "2023-12-15-preview",
      "2023-06-01-preview",
      "2022-06-15",
      "2021-10-15-preview",
    ],
  },
  "unauthorizePartner": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.EventGrid/partnerConfigurations/default/unauthorizePartner",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "partnerRegistrationImmutableId",
        "wire": "partnerRegistrationImmutableId",
      },
      {
        "arg": "partnerName",
        "wire": "partnerName",
      },
      {
        "arg": "authorizationExpirationTimeInUtc",
        "wire": "authorizationExpirationTimeInUtc",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-15-preview",
      "2025-11-15-preview",
      "2025-07-15-preview",
      "2025-04-01-preview",
      "2025-02-15",
      "2024-12-15-preview",
      "2024-06-01-preview",
      "2023-12-15-preview",
      "2023-06-01-preview",
      "2022-06-15",
      "2021-10-15-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.EventGrid",
    "resourceType": "partnerConfigurations",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.EventGrid/partnerConfigurations/default",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
    },
    "knownApiVersions": [
      "2026-06-15-preview",
      "2025-11-15-preview",
      "2025-07-15-preview",
      "2025-04-01-preview",
      "2025-02-15",
      "2024-12-15-preview",
      "2024-06-01-preview",
      "2023-12-15-preview",
      "2023-06-01-preview",
      "2022-06-15",
      "2021-10-15-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-11-15-preview",
        null,
      ],
      [
        "properties",
        "2022-06-15",
        null,
      ],
      [
        "properties.partnerAuthorization",
        "2022-06-15",
        null,
      ],
      [
        "properties.partnerAuthorization.defaultMaximumExpirationTimeInDays",
        "2022-06-15",
        null,
      ],
      [
        "properties.partnerAuthorization.authorizedPartnersList",
        "2022-06-15",
        null,
      ],
      [
        "properties.partnerAuthorization.authorizedPartnersList[].partnerRegistrationImmutableId",
        "2022-06-15",
        null,
      ],
      [
        "properties.partnerAuthorization.authorizedPartnersList[].partnerName",
        "2022-06-15",
        null,
      ],
      [
        "properties.partnerAuthorization.authorizedPartnersList[].authorizationExpirationTimeInUtc",
        "2022-06-15",
        null,
      ],
      [
        "properties.provisioningState",
        "2022-06-15",
        null,
      ],
      [
        "tags",
        "2022-06-15",
        null,
      ],
      [
        "location",
        "2022-06-15",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const PartnerInput = z.object({
  "partnerRegistrationImmutableId": z.string().describe(
    "The immutableId of the corresponding partner registration.",
  ).nullish(),
  "partnerName": z.string().describe("The partner name.").nullish(),
  "authorizationExpirationTimeInUtc": z.string().describe(
    "Expiration time of the partner authorization. If this timer expires, any request from this partner to create, update or delete resources in subscriber's\ncontext will fail. If specified, the allowed values are between 1 to the value of defaultMaximumExpirationTimeInDays specified in PartnerConfiguration.\nIf not specified, the default value will be the value of defaultMaximumExpirationTimeInDays specified in PartnerConfiguration or 7 if this value is not specified.",
  ).nullish(),
});

const PartnerAuthorizationInput = z.object({
  "defaultMaximumExpirationTimeInDays": z.number().int().describe(
    "Time used to validate the authorization expiration time for each authorized partner. If DefaultMaximumExpirationTimeInDays is\nnot specified, the default is 7 days. Otherwise, allowed values are between 1 and 365 days.",
  ).nullish(),
  "authorizedPartnersList": z.array(PartnerInput).describe(
    "The list of authorized partners.",
  ).nullish(),
});

const PartnerCreate: z.ZodType = z.object({
  "partnerRegistrationImmutableId": z.string().nullish(),
  "partnerName": z.string().nullish(),
  "authorizationExpirationTimeInUtc": z.string().nullish(),
});

const PartnerAuthorizationCreate: z.ZodType = z.object({
  "defaultMaximumExpirationTimeInDays": z.number().int().nullish(),
  "authorizedPartnersList": z.array(PartnerCreate).nullish(),
});

const PartnerConfigurationPropertiesCreate: z.ZodType = z.object({
  "partnerAuthorization": PartnerAuthorizationCreate.nullish(),
  "provisioningState": z.string().nullish(),
});

const PartnerConfigurationUpdateParameterPropertiesUpdate: z.ZodType = z.object(
  {
    "defaultMaximumExpirationTimeInDays": z.number().int().nullish(),
  },
);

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

const Partner = z.looseObject({
  "partnerRegistrationImmutableId": z.string().describe(
    "The immutableId of the corresponding partner registration.",
  ).nullish(),
  "partnerName": z.string().describe("The partner name.").nullish(),
  "authorizationExpirationTimeInUtc": z.string().describe(
    "Expiration time of the partner authorization. If this timer expires, any request from this partner to create, update or delete resources in subscriber's\ncontext will fail. If specified, the allowed values are between 1 to the value of defaultMaximumExpirationTimeInDays specified in PartnerConfiguration.\nIf not specified, the default value will be the value of defaultMaximumExpirationTimeInDays specified in PartnerConfiguration or 7 if this value is not specified.",
  ).nullish(),
});

const PartnerAuthorization = z.looseObject({
  "defaultMaximumExpirationTimeInDays": z.number().int().describe(
    "Time used to validate the authorization expiration time for each authorized partner. If DefaultMaximumExpirationTimeInDays is\nnot specified, the default is 7 days. Otherwise, allowed values are between 1 and 365 days.",
  ).nullish(),
  "authorizedPartnersList": z.array(Partner).describe(
    "The list of authorized partners.",
  ).nullish(),
});

const PartnerConfigurationProperties = z.looseObject({
  "partnerAuthorization": PartnerAuthorization.describe(
    "The details of authorized partners.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "Provisioning state of the partner configuration.",
  ).nullish(),
});

const PartnerConfiguration = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": PartnerConfigurationProperties.describe(
    "Properties of the partner configuration.",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "Tags of the resource.",
  ).nullish(),
  "location": z.string().describe("Location of the resource.").nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": PartnerConfigurationPropertiesCreate.nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": PartnerConfigurationUpdateParameterPropertiesUpdate.nullish(),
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
  "properties": z.object({
    "partnerAuthorization": PartnerAuthorizationInput.describe(
      "The details of authorized partners.",
    ).nullish(),
    "provisioningState": z.string().describe(
      "Provisioning state of the partner configuration. Known values: Creating, Updating, Deleting, Succeeded, Canceled, Failed.",
    ).nullish(),
    "defaultMaximumExpirationTimeInDays": z.number().int().describe(
      "The default time used to validate the maximum expiration time for each authorized partners in days. Allowed values ar between 1 and 365 days.",
    ).nullish(),
  }).describe("Properties of the partner configuration.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "Tags of the resource.",
  ).nullish(),
  "location": z.string().describe("Location of the resource.").nullish(),
});

/** Swamp extension model for Microsoft.EventGrid/partnerConfigurations. Registered at `@swamp/azure/eventgrid/partner-configuration`. */
export const model = {
  type: "@swamp/azure/eventgrid/partner-configuration",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, properties, tags, location",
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
        "Microsoft.EventGrid/partnerConfigurations as last read from Azure",
      schema: PartnerConfiguration,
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
        "A partner-configuration found by list, named from its ARM ID",
      schema: PartnerConfiguration,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the partner-configuration, or converge it to the definition (PUT is idempotent).",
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
      description: "Get properties of a partner configuration.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the partner-configuration is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "Synchronously updates a partner configuration with the specified parameters.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete existing partner configuration.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List partner-configuration resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
      arguments: z.object({
        listOperation: z.enum(["listByResourceGroup", "listBySubscription"])
          .default("listByResourceGroup")
          .describe("Which list operation to call"),
        "$filter": z.string().describe(
          "The query used to filter the search results using OData syntax. Filtering is permitted on the 'name' property only and with limited number of OData operations. These operations are: the 'contains' function as well as the following logical operations: not, and, or, eq (for equal), and ne (for not equal). No arithmetic operations are supported. The following is a valid filter example: $filter=contains(namE, 'PATTERN') and name ne 'PATTERN-1'. The following is not a valid filter example: $filter=location eq 'westus'.",
        ).optional(),
        "$top": z.number().int().describe(
          "The number of results to return per page for the list operation. Valid range for top parameter is 1 to 100. If not specified, the default number of results to be returned is 20 items per page.",
        ).optional(),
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
    "authorizePartner": {
      description:
        "Authorize a single partner either by partner registration immutable Id or by partner name.",
      arguments: z.object({
        "partnerRegistrationImmutableId": z.string().describe(
          "The immutableId of the corresponding partner registration.",
        ).nullish(),
        "partnerName": z.string().describe("The partner name.").nullish(),
        "authorizationExpirationTimeInUtc": z.string().describe(
          "Expiration time of the partner authorization. If this timer expires, any request from this partner to create, update or delete resources in subscriber's\ncontext will fail. If specified, the allowed values are between 1 to the value of defaultMaximumExpirationTimeInDays specified in PartnerConfiguration.\nIf not specified, the default value will be the value of defaultMaximumExpirationTimeInDays specified in PartnerConfiguration or 7 if this value is not specified.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["authorizePartner"],
          "authorizePartner",
          args,
          true,
        ),
    },
    "unauthorizePartner": {
      description:
        "Unauthorize a single partner either by partner registration immutable Id or by partner name.",
      arguments: z.object({
        "partnerRegistrationImmutableId": z.string().describe(
          "The immutableId of the corresponding partner registration.",
        ).nullish(),
        "partnerName": z.string().describe("The partner name.").nullish(),
        "authorizationExpirationTimeInUtc": z.string().describe(
          "Expiration time of the partner authorization. If this timer expires, any request from this partner to create, update or delete resources in subscriber's\ncontext will fail. If specified, the allowed values are between 1 to the value of defaultMaximumExpirationTimeInDays specified in PartnerConfiguration.\nIf not specified, the default value will be the value of defaultMaximumExpirationTimeInDays specified in PartnerConfiguration or 7 if this value is not specified.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["unauthorizePartner"],
          "unauthorizePartner",
          args,
          true,
        ),
    },
  },
};
