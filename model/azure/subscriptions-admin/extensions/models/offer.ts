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

// Auto-generated extension model for @swamp/azure/subscriptions-admin/offer
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Subscriptions.Admin/offers.
 *
 * Get the specified offer.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Subscriptions.Admin/offers/{offer}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2015-11-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Subscriptions.Admin/offers/{offer}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2015-11-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Subscriptions.Admin/offers/{offer}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2015-11-01",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Subscriptions.Admin/offers",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2015-11-01",
    ],
  },
  "list:listAll": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Subscriptions.Admin/offers",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2015-11-01",
    ],
  },
  "link": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Subscriptions.Admin/offers/{offer}/link",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "planName",
        "wire": "planName",
      },
      {
        "arg": "planLinkType",
        "wire": "planLinkType",
      },
      {
        "arg": "maxAcquisitionCount",
        "wire": "maxAcquisitionCount",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2015-11-01",
    ],
  },
  "listMetricDefinitions": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Subscriptions.Admin/offers/{offer}/metricDefinitions",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2015-11-01",
    ],
  },
  "listMetrics": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Subscriptions.Admin/offers/{offer}/metrics",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2015-11-01",
    ],
  },
  "unlink": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Subscriptions.Admin/offers/{offer}/unlink",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "planName",
        "wire": "planName",
      },
      {
        "arg": "planLinkType",
        "wire": "planLinkType",
      },
      {
        "arg": "maxAcquisitionCount",
        "wire": "maxAcquisitionCount",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2015-11-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Subscriptions.Admin",
    "resourceType": "offers",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Subscriptions.Admin/offers/{offer}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "offer": "name",
    },
    "knownApiVersions": [
      "2015-11-01",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const AddonPlanDefinitionInput = z.object({
  "planId": z.string().describe("Plan identifier.").nullish(),
  "maxAcquisitionCount": z.number().int().describe(
    "Maximum number of instances that can be acquired by a single subscription. If not specified, the assumed value is 1.",
  ).nullish(),
});

const OfferPropertiesInput = z.object({
  "name": z.string().describe("Name of the Offer.").nullish(),
  "displayName": z.string().describe("Display name of offer.").nullish(),
  "description": z.string().describe("Description of offer.").nullish(),
  "externalReferenceId": z.string().describe("External reference identifier.")
    .nullish(),
  "state": z.string().describe(
    "Offer accessibility state. Known values: Private, Public, Decommissioned.",
  ).nullish(),
  "subscriptionCount": z.number().int().describe("Current subscription count.")
    .nullish(),
  "maxSubscriptionsPerAccount": z.number().int().describe(
    "Maximum subscriptions per account.",
  ).nullish(),
  "basePlanIds": z.array(z.string()).describe(
    "Identifiers of the base plans that become available to the tenant immediately when a tenant subscribes to the offer.",
  ).nullish(),
  "addonPlans": z.array(AddonPlanDefinitionInput).describe(
    "References to add-on plans that a tenant can optionally acquire as a part of the offer.",
  ).nullish(),
});

const AddonPlanDefinitionCreate: z.ZodType = z.object({
  "planId": z.string().nullish(),
  "maxAcquisitionCount": z.number().int().nullish(),
});

const OfferPropertiesCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "displayName": z.string().nullish(),
  "description": z.string().nullish(),
  "externalReferenceId": z.string().nullish(),
  "state": z.string().nullish(),
  "subscriptionCount": z.number().int().nullish(),
  "maxSubscriptionsPerAccount": z.number().int().nullish(),
  "basePlanIds": z.array(z.string()).nullish(),
  "addonPlans": z.array(AddonPlanDefinitionCreate).nullish(),
});

const AddonPlanDefinition = z.looseObject({
  "planId": z.string().describe("Plan identifier.").nullish(),
  "maxAcquisitionCount": z.number().int().describe(
    "Maximum number of instances that can be acquired by a single subscription. If not specified, the assumed value is 1.",
  ).nullish(),
});

const OfferProperties = z.looseObject({
  "name": z.string().describe("Name of the Offer.").nullish(),
  "displayName": z.string().describe("Display name of offer.").nullish(),
  "description": z.string().describe("Description of offer.").nullish(),
  "externalReferenceId": z.string().describe("External reference identifier.")
    .nullish(),
  "state": z.string().describe("Offer accessibility state.").nullish(),
  "subscriptionCount": z.number().int().describe("Current subscription count.")
    .nullish(),
  "maxSubscriptionsPerAccount": z.number().int().describe(
    "Maximum subscriptions per account.",
  ).nullish(),
  "basePlanIds": z.array(z.string()).describe(
    "Identifiers of the base plans that become available to the tenant immediately when a tenant subscribes to the offer.",
  ).nullish(),
  "addonPlans": z.array(AddonPlanDefinition).describe(
    "References to add-on plans that a tenant can optionally acquire as a part of the offer.",
  ).nullish(),
});

const Offer = z.looseObject({
  "id": z.string().describe("URI of the resource.").nullish(),
  "name": z.string().describe("Name of the resource.").nullish(),
  "type": z.string().describe("Type of resource.").nullish(),
  "location": z.string().describe("Location of the resource").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "List of key-value pairs.",
  ).nullish(),
  "properties": OfferProperties.describe(
    "Represents an offering of services against which a subscription can be created.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "location": z.string().nullish(),
  "properties": OfferPropertiesCreate.nullish(),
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
  "subscriptionId": z.string().describe(
    "Subscription ID; defaults to AZURE_SUBSCRIPTION_ID.",
  ).optional(),
  "resourceGroupName": z.string().describe("Path parameter resourceGroupName.")
    .optional(),
  "name": z.string().describe("Name of the offer (path parameter offer).")
    .optional(),
  "location": z.string().describe("Location of the resource").nullish(),
  "properties": OfferPropertiesInput.describe(
    "Represents an offering of services against which a subscription can be created.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Subscriptions.Admin/offers. Registered at `@swamp/azure/subscriptions-admin/offer`. */
export const model = {
  type: "@swamp/azure/subscriptions-admin/offer",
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
        "Microsoft.Subscriptions.Admin/offers as last read from Azure",
      schema: Offer,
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
      description: "A offer found by list, named from its ARM ID",
      schema: Offer,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the offer, or converge it to the definition (PUT is idempotent).",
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
      description: "Get the specified offer.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the offer is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Delete the specified offer.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List offer resources; each is stored as an item named from its ARM ID. Operations: list, listAll.",
      arguments: z.object({
        listOperation: z.enum(["list", "listAll"]).default("list")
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
    "link": {
      description: "Links a plan to an offer.",
      arguments: z.object({
        "planName": z.string().describe("Name of the plan.").nullish(),
        "planLinkType": z.string().describe(
          "Type of the plan link. Known values: None, Base, Addon.",
        ).nullish(),
        "maxAcquisitionCount": z.number().int().describe(
          "The maximum acquisition count by subscribers",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["link"], "link", args, true),
    },
    "listMetricDefinitions": {
      description: "Get the metric definitions.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listMetricDefinitions"],
          "listMetricDefinitions",
          args,
          false,
        ),
    },
    "listMetrics": {
      description: "Get the offer metrics.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listMetrics"],
          "listMetrics",
          args,
          false,
        ),
    },
    "unlink": {
      description: "Unlink a plan from an offer.",
      arguments: z.object({
        "planName": z.string().describe("Name of the plan.").nullish(),
        "planLinkType": z.string().describe(
          "Type of the plan link. Known values: None, Base, Addon.",
        ).nullish(),
        "maxAcquisitionCount": z.number().int().describe(
          "The maximum acquisition count by subscribers",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["unlink"], "unlink", args, true),
    },
  },
};
