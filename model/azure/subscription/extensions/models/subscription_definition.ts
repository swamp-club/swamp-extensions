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

// Auto-generated extension model for @swamp/azure/subscription/subscription-definition
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Subscription/subscriptionDefinitions.
 *
 * Get an Azure subscription definition.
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
      "/providers/Microsoft.Subscription/subscriptionDefinitions/{subscriptionDefinitionName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2017-11-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.Subscription/subscriptionDefinitions/{subscriptionDefinitionName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2017-11-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path": "/providers/Microsoft.Subscription/subscriptionDefinitions",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2017-11-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Subscription",
    "resourceType": "subscriptionDefinitions",
    "instancePath":
      "/providers/Microsoft.Subscription/subscriptionDefinitions/{subscriptionDefinitionName}",
    "pathParams": {
      "subscriptionDefinitionName": "name",
    },
    "knownApiVersions": [
      "2017-11-01-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const SubscriptionDefinitionPropertiesInput = z.object({
  "subscriptionDisplayName": z.string().describe(
    "The display name of the subscription.",
  ).nullish(),
  "offerType": z.string().describe(
    "The offer type of the subscription. For example, MS-AZR-0017P (EnterpriseAgreement) and MS-AZR-0148P (EnterpriseAgreement devTest) are available. Set at create; cannot change.",
  ).nullish(),
  "etag": z.string().describe("The etag the subscription definition.")
    .nullish(),
});

const SubscriptionDefinitionPropertiesCreate: z.ZodType = z.object({
  "subscriptionDisplayName": z.string().nullish(),
  "offerType": z.string().nullish(),
  "etag": z.string().nullish(),
});

const SubscriptionDefinitionProperties = z.looseObject({
  "subscriptionId": z.string().describe("The ID of the subscription.")
    .nullish(),
  "subscriptionDisplayName": z.string().describe(
    "The display name of the subscription.",
  ).nullish(),
  "offerType": z.string().describe(
    "The offer type of the subscription. For example, MS-AZR-0017P (EnterpriseAgreement) and MS-AZR-0148P (EnterpriseAgreement devTest) are available.",
  ).nullish(),
  "etag": z.string().describe("The etag the subscription definition.")
    .nullish(),
});

const SubscriptionDefinition = z.looseObject({
  "id": z.string().describe("The resource ID.").nullish(),
  "name": z.string().describe("The name of the resource.").nullish(),
  "type": z.string().describe("The type of the resource.").nullish(),
  "properties": SubscriptionDefinitionProperties.describe(
    "the subscription definition properties",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": SubscriptionDefinitionPropertiesCreate.nullish(),
});

const REQUIRED: string[] = [];

/** The PUT body: the Create-visible fields of the global arguments. */
const CREATE_BODY: BodySpec = { schema: CreateBodySchema };

const GlobalArgsSchema = z.object({
  accessToken: z.string().meta({ sensitive: true }).describe(
    "ARM bearer token; overrides AZURE_ACCESS_TOKEN. Wire with a vault.get(...) expression.",
  ).optional(),
  endpoint: z.string().describe(
    "ARM endpoint; selects the cloud and so the API version. Defaults to AZURE_ARM_ENDPOINT, AZURE_RESOURCE_MANAGER_ENDPOINT, then https://management.azure.com.",
  ).optional(),
  "name": z.string().describe(
    "Name of the subscription-definition (path parameter subscriptionDefinitionName).",
  ).optional(),
  "properties": SubscriptionDefinitionPropertiesInput.describe(
    "the subscription definition properties",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Subscription/subscriptionDefinitions. Registered at `@swamp/azure/subscription/subscription-definition`. */
export const model = {
  type: "@swamp/azure/subscription/subscription-definition",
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
        "Microsoft.Subscription/subscriptionDefinitions as last read from Azure",
      schema: SubscriptionDefinition,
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
        "A subscription-definition found by list, named from its ARM ID",
      schema: SubscriptionDefinition,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the subscription-definition, or converge it to the definition (PUT is idempotent).",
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
      description: "Get an Azure subscription definition.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the subscription-definition is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List subscription-definition resources; each is stored as an item named from its ARM ID. Operations: list.",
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
  },
};
