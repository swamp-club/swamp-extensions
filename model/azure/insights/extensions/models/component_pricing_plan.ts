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

// Auto-generated extension model for @swamp/azure/insights/component-pricing-plan
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for microsoft.insights/components/pricingPlans.
 *
 * Returns the current pricing plan setting for an Application Insights component.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/microsoft.insights/components/{resourceName}/pricingPlans/current",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2017-10-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/microsoft.insights/components/{resourceName}/pricingPlans/current",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2017-10-01",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/microsoft.insights/components/{resourceName}/pricingPlans/current",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2017-10-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "microsoft.insights",
    "resourceType": "components/pricingPlans",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/microsoft.insights/components/{resourceName}/pricingPlans/current",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "resourceName": "resourceName",
    },
    "knownApiVersions": [
      "2017-10-01",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const PricingPlanPropertiesInput = z.object({
  "planType": z.string().describe("Pricing Plan Type Name.").nullish(),
  "cap": z.number().describe("Daily data volume cap in GB.").nullish(),
  "warningThreshold": z.number().int().describe("Reserved, not used for now.")
    .nullish(),
  "stopSendNotificationWhenHitThreshold": z.boolean().describe(
    "Reserved, not used for now.",
  ).nullish(),
  "stopSendNotificationWhenHitCap": z.boolean().describe(
    "Do not send a notification email when the daily data volume cap is met.",
  ).nullish(),
});

const PricingPlanPropertiesCreate: z.ZodType = z.object({
  "planType": z.string().nullish(),
  "cap": z.number().nullish(),
  "warningThreshold": z.number().int().nullish(),
  "stopSendNotificationWhenHitThreshold": z.boolean().nullish(),
  "stopSendNotificationWhenHitCap": z.boolean().nullish(),
});

const PricingPlanPropertiesUpdate: z.ZodType = z.object({
  "planType": z.string().nullish(),
  "cap": z.number().nullish(),
  "warningThreshold": z.number().int().nullish(),
  "stopSendNotificationWhenHitThreshold": z.boolean().nullish(),
  "stopSendNotificationWhenHitCap": z.boolean().nullish(),
});

const PricingPlanProperties = z.looseObject({
  "planType": z.string().describe("Pricing Plan Type Name.").nullish(),
  "cap": z.number().describe("Daily data volume cap in GB.").nullish(),
  "resetHour": z.number().int().describe(
    "Daily data volume cap UTC reset hour.",
  ).nullish(),
  "warningThreshold": z.number().int().describe("Reserved, not used for now.")
    .nullish(),
  "stopSendNotificationWhenHitThreshold": z.boolean().describe(
    "Reserved, not used for now.",
  ).nullish(),
  "stopSendNotificationWhenHitCap": z.boolean().describe(
    "Do not send a notification email when the daily data volume cap is met.",
  ).nullish(),
  "maxHistoryCap": z.number().describe(
    "Maximum daily data volume cap that the user can set for this component.",
  ).nullish(),
});

const ApplicationInsightsComponentPricingPlan = z.looseObject({
  "id": z.string().describe("Azure resource Id.").nullish(),
  "name": z.string().describe("Azure resource name.").nullish(),
  "type": z.string().describe("Azure resource type.").nullish(),
  "properties": PricingPlanProperties.describe(
    "The properties of the suppression.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": PricingPlanPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": PricingPlanPropertiesUpdate.nullish(),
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
  "resourceName": z.string().describe("Path parameter resourceName.")
    .optional(),
  "properties": PricingPlanPropertiesInput.describe(
    "The properties of the suppression.",
  ).nullish(),
});

/** Swamp extension model for microsoft.insights/components/pricingPlans. Registered at `@swamp/azure/insights/component-pricing-plan`. */
export const model = {
  type: "@swamp/azure/insights/component-pricing-plan",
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
        "microsoft.insights/components/pricingPlans as last read from Azure",
      schema: ApplicationInsightsComponentPricingPlan,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
    result: {
      description: "Response body of an action",
      schema: z.looseObject({}),
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the component-pricing-plan, or converge it to the definition (PUT is idempotent).",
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
        "Returns the current pricing plan setting for an Application Insights component.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the component-pricing-plan is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "Update current pricing plan for an Application Insights component.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
  },
};
