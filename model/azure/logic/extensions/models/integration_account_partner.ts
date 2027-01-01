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

// Auto-generated extension model for @swamp/azure/logic/integration-account-partner
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Logic/integrationAccounts/partners.
 *
 * Gets an integration account partner.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Logic/integrationAccounts/{integrationAccountName}/partners/{partnerName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2019-05-01",
      "2018-07-01-preview",
      "2016-06-01",
      "2015-08-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Logic/integrationAccounts/{integrationAccountName}/partners/{partnerName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2019-05-01",
      "2018-07-01-preview",
      "2016-06-01",
      "2015-08-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Logic/integrationAccounts/{integrationAccountName}/partners/{partnerName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2019-05-01",
      "2018-07-01-preview",
      "2016-06-01",
      "2015-08-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Logic/integrationAccounts/{integrationAccountName}/partners",
    "lro": false,
    "query": [
      {
        "arg": "$top",
        "wire": "$top",
      },
      {
        "arg": "$filter",
        "wire": "$filter",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2019-05-01",
      "2018-07-01-preview",
      "2016-06-01",
      "2015-08-01-preview",
    ],
  },
  "listContentCallbackUrl": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Logic/integrationAccounts/{integrationAccountName}/partners/{partnerName}/listContentCallbackUrl",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "notAfter",
        "wire": "notAfter",
      },
      {
        "arg": "keyType",
        "wire": "keyType",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2019-05-01",
      "2018-07-01-preview",
      "2016-06-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Logic",
    "resourceType": "integrationAccounts/partners",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Logic/integrationAccounts/{integrationAccountName}/partners/{partnerName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "integrationAccountName": "integrationAccountName",
      "partnerName": "name",
    },
    "knownApiVersions": [
      "2019-05-01",
      "2018-07-01-preview",
      "2016-06-01",
      "2015-08-01-preview",
    ],
    "fieldVersions": [
      [
        "location",
        "2016-06-01",
        null,
      ],
      [
        "tags",
        "2016-06-01",
        null,
      ],
      [
        "properties",
        "2016-06-01",
        null,
      ],
      [
        "properties.partnerType",
        "2016-06-01",
        null,
      ],
      [
        "properties.metadata",
        "2016-06-01",
        null,
      ],
      [
        "properties.content",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.b2b",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.b2b.businessIdentities",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.b2b.businessIdentities[].qualifier",
        "2016-06-01",
        null,
      ],
      [
        "properties.content.b2b.businessIdentities[].value",
        "2016-06-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const BusinessIdentityInput = z.object({
  "qualifier": z.string().describe(
    "The business identity qualifier e.g. as2identity, ZZ, ZZZ, 31, 32",
  ),
  "value": z.string().describe("The user defined business identity value."),
});

const B2BPartnerContentInput = z.object({
  "businessIdentities": z.array(BusinessIdentityInput).describe(
    "The list of partner business identities.",
  ).nullish(),
});

const PartnerContentInput = z.object({
  "b2b": B2BPartnerContentInput.describe("The B2B partner content.").nullish(),
});

const IntegrationAccountPartnerPropertiesInput = z.object({
  "partnerType": z.string().describe(
    "The partner type. Known values: NotSpecified, B2B.",
  ),
  "metadata": z.unknown().describe("The metadata.").nullish(),
  "content": PartnerContentInput.describe("The partner content."),
});

const BusinessIdentityCreate: z.ZodType = z.object({
  "qualifier": z.string().nullish(),
  "value": z.string().nullish(),
});

const B2BPartnerContentCreate: z.ZodType = z.object({
  "businessIdentities": z.array(BusinessIdentityCreate).nullish(),
});

const PartnerContentCreate: z.ZodType = z.object({
  "b2b": B2BPartnerContentCreate.nullish(),
});

const IntegrationAccountPartnerPropertiesCreate: z.ZodType = z.object({
  "partnerType": z.string().nullish(),
  "metadata": z.unknown().nullish(),
  "content": PartnerContentCreate.nullish(),
});

const BusinessIdentity = z.looseObject({
  "qualifier": z.string().describe(
    "The business identity qualifier e.g. as2identity, ZZ, ZZZ, 31, 32",
  ).nullish(),
  "value": z.string().describe("The user defined business identity value.")
    .nullish(),
});

const B2BPartnerContent = z.looseObject({
  "businessIdentities": z.array(BusinessIdentity).describe(
    "The list of partner business identities.",
  ).nullish(),
});

const PartnerContent = z.looseObject({
  "b2b": B2BPartnerContent.describe("The B2B partner content.").nullish(),
});

const IntegrationAccountPartnerProperties = z.looseObject({
  "partnerType": z.string().describe("The partner type.").nullish(),
  "createdTime": z.string().describe("The created time.").nullish(),
  "changedTime": z.string().describe("The changed time.").nullish(),
  "metadata": z.unknown().describe("The metadata.").nullish(),
  "content": PartnerContent.describe("The partner content.").nullish(),
});

const IntegrationAccountPartner = z.looseObject({
  "id": z.string().describe("The resource id.").nullish(),
  "name": z.string().describe("Gets the resource name.").nullish(),
  "type": z.string().describe("Gets the resource type.").nullish(),
  "location": z.string().describe("The resource location.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "The resource tags.",
  ).nullish(),
  "properties": IntegrationAccountPartnerProperties.describe(
    "The integration account partner properties.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "location": z.string().nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": IntegrationAccountPartnerPropertiesCreate.nullish(),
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
  "integrationAccountName": z.string().describe(
    "Path parameter integrationAccountName.",
  ).optional(),
  "name": z.string().describe(
    "Name of the integration-account-partner (path parameter partnerName).",
  ).optional(),
  "location": z.string().describe("The resource location.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "The resource tags.",
  ).nullish(),
  "properties": IntegrationAccountPartnerPropertiesInput.describe(
    "The integration account partner properties.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Logic/integrationAccounts/partners. Registered at `@swamp/azure/logic/integration-account-partner`. */
export const model = {
  type: "@swamp/azure/logic/integration-account-partner",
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
        "Microsoft.Logic/integrationAccounts/partners as last read from Azure",
      schema: IntegrationAccountPartner,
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
        "A integration-account-partner found by list, named from its ARM ID",
      schema: IntegrationAccountPartner,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
    secretResult: {
      description:
        "Response body of an action that can return secrets; stored in a vault",
      schema: z.looseObject({}),
      sensitiveOutput: true,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the integration-account-partner, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets an integration account partner.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the integration-account-partner is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Deletes an integration account partner.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List integration-account-partner resources; each is stored as an item named from its ARM ID. Operations: list.",
      arguments: z.object({
        listOperation: z.enum(["list"]).default("list")
          .describe("Which list operation to call"),
        "$top": z.number().int().describe(
          "The number of items to be included in the result.",
        ).optional(),
        "$filter": z.string().describe(
          "The filter to apply on the operation. Options for filters include: PartnerType.",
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
    "listContentCallbackUrl": {
      description: "Get the content callback url.",
      arguments: z.object({
        "notAfter": z.string().describe("The expiry time.").nullish(),
        "keyType": z.string().describe(
          "The key type. Known values: NotSpecified, Primary, Secondary.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listContentCallbackUrl"],
          "listContentCallbackUrl",
          args,
          false,
          "secretResult",
        ),
    },
  },
};
