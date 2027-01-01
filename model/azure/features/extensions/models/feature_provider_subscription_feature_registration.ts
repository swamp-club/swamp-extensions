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

// Auto-generated extension model for @swamp/azure/features/feature-provider-subscription-feature-registration
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Features/featureProviders/subscriptionFeatureRegistrations.
 *
 * Returns a feature registration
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
      "/subscriptions/{subscriptionId}/providers/Microsoft.Features/featureProviders/{providerNamespace}/subscriptionFeatureRegistrations/{featureName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-07-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Features/featureProviders/{providerNamespace}/subscriptionFeatureRegistrations/{featureName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-07-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Features/featureProviders/{providerNamespace}/subscriptionFeatureRegistrations/{featureName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2021-07-01",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Features/featureProviders/{providerNamespace}/subscriptionFeatureRegistrations",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-07-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Features",
    "resourceType": "featureProviders/subscriptionFeatureRegistrations",
    "instancePath":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Features/featureProviders/{providerNamespace}/subscriptionFeatureRegistrations/{featureName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "providerNamespace": "providerNamespace",
      "featureName": "name",
    },
    "knownApiVersions": [
      "2021-07-01",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const AuthorizationProfileInput = z.object({});

const AuthorizationProfileCreate: z.ZodType = z.object({});

const AuthorizationProfile = z.looseObject({
  "requestedTime": z.string().describe("The requested time").nullish(),
  "requester": z.string().describe("The requester").nullish(),
  "requesterObjectId": z.string().describe("The requester object id").nullish(),
  "approvedTime": z.string().describe("The approved time").nullish(),
  "approver": z.string().describe("The approver").nullish(),
});

const SubscriptionFeatureRegistration = z.looseObject({
  "id": z.string().describe("Azure resource Id.").nullish(),
  "name": z.string().describe("Azure resource name.").nullish(),
  "type": z.string().describe("Azure resource type.").nullish(),
  "properties": z.looseObject({
    "tenantId": z.string().describe("The tenantId.").nullish(),
    "subscriptionId": z.string().describe("The subscriptionId.").nullish(),
    "featureName": z.string().describe("The featureName.").nullish(),
    "displayName": z.string().describe("The featureDisplayName.").nullish(),
    "providerNamespace": z.string().describe("The providerNamespace.")
      .nullish(),
    "state": z.string().describe("The state.").nullish(),
    "authorizationProfile": AuthorizationProfile.describe(
      "Authorization Profile",
    ).nullish(),
    "metadata": z.record(z.string(), z.string().nullable()).describe(
      "Key-value pairs for meta data.",
    ).nullish(),
    "releaseDate": z.string().describe("The feature release date.").nullish(),
    "registrationDate": z.string().describe("The feature registration date.")
      .nullish(),
    "documentationLink": z.string().describe("The feature documentation link.")
      .nullish(),
    "approvalType": z.string().describe("The feature approval type.").nullish(),
    "shouldFeatureDisplayInPortal": z.boolean().describe(
      "Indicates whether feature should be displayed in Portal.",
    ).nullish(),
    "description": z.string().describe("The feature description.").nullish(),
  }).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": z.object({
    "state": z.string().nullish(),
    "authorizationProfile": AuthorizationProfileCreate.nullish(),
    "metadata": z.record(z.string(), z.string().nullable()).nullish(),
    "shouldFeatureDisplayInPortal": z.boolean().nullish(),
    "description": z.string().nullish(),
  }).nullish(),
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
  "providerNamespace": z.string().describe("Path parameter providerNamespace.")
    .optional(),
  "name": z.string().describe(
    "Name of the feature-provider-subscription-feature-registration (path parameter featureName).",
  ).optional(),
  "properties": z.object({
    "state": z.string().describe(
      "The state. Known values: NotSpecified, NotRegistered, Pending, Registering, Registered, Unregistering, Unregistered.",
    ).nullish(),
    "authorizationProfile": AuthorizationProfileInput.describe(
      "Authorization Profile",
    ).nullish(),
    "metadata": z.record(z.string(), z.string().nullable()).describe(
      "Key-value pairs for meta data.",
    ).nullish(),
    "shouldFeatureDisplayInPortal": z.boolean().describe(
      "Indicates whether feature should be displayed in Portal.",
    ).nullish(),
    "description": z.string().describe("The feature description.").nullish(),
  }).nullish(),
});

/** Swamp extension model for Microsoft.Features/featureProviders/subscriptionFeatureRegistrations. Registered at `@swamp/azure/features/feature-provider-subscription-feature-registration`. */
export const model = {
  type:
    "@swamp/azure/features/feature-provider-subscription-feature-registration",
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
        "Microsoft.Features/featureProviders/subscriptionFeatureRegistrations as last read from Azure",
      schema: SubscriptionFeatureRegistration,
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
        "A feature-provider-subscription-feature-registration found by list, named from its ARM ID",
      schema: SubscriptionFeatureRegistration,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the feature-provider-subscription-feature-registration, or converge it to the definition (PUT is idempotent).",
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
      description: "Returns a feature registration",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the feature-provider-subscription-feature-registration is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Deletes a feature registration",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List feature-provider-subscription-feature-registration resources; each is stored as an item named from its ARM ID. Operations: listBySubscription.",
      arguments: z.object({
        listOperation: z.enum(["listBySubscription"]).default(
          "listBySubscription",
        )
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
