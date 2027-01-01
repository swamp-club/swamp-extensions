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

// Auto-generated extension model for @swamp/azure/resourcegraph/offering-data-onboarding
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.ResourceGraph/offerings/dataOnboardings.
 *
 * A data onboarding, the publisher-side supply record for the types an ontology demands. Partners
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
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.ResourceGraph/offerings/{offeringName}/dataOnboardings/{dataOnboardingName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-05-01-preview",
    ],
  },
  "list:listByOffering": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.ResourceGraph/offerings/{offeringName}/dataOnboardings",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-05-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.ResourceGraph",
    "resourceType": "offerings/dataOnboardings",
    "instancePath":
      "/subscriptions/{subscriptionId}/providers/Microsoft.ResourceGraph/offerings/{offeringName}/dataOnboardings/{dataOnboardingName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "offeringName": "offeringName",
      "dataOnboardingName": "name",
    },
    "knownApiVersions": [
      "2026-05-01-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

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

const PeakNotificationRates = z.looseObject({
  "write": z.number().int().describe("Peak write notifications per minute.")
    .nullish(),
  "delete": z.number().int().describe("Peak delete notifications per minute.")
    .nullish(),
  "snapshot": z.number().int().describe(
    "Peak snapshot notifications per minute.",
  ).nullish(),
  "event": z.number().int().describe("Peak event notifications per minute.")
    .nullish(),
});

const IngestionEndpoint = z.looseObject({
  "uri": z.string().describe("The URI the publisher sends notifications to.")
    .nullish(),
  "supportedFormats": z.array(z.string()).describe(
    "The notification payload formats the endpoint accepts.",
  ).nullish(),
});

const OnboardingTypeSpec = z.looseObject({
  "kind": z.string().describe(
    "Whether this entry describes a node type or an edge type.",
  ).nullish(),
  "payloadSizeKb": z.number().describe(
    "The average notification payload size, in kilobytes.",
  ).nullish(),
  "peakNotificationRates": PeakNotificationRates.describe(
    "Peak per-minute notification rates for this type.",
  ).nullish(),
  "visibility": z.string().describe("The visibility of this type to consumers.")
    .nullish(),
  "status": z.string().describe("The review lifecycle state of this type.")
    .nullish(),
  "ingestionEndpoint": IngestionEndpoint.describe(
    "The ingestion endpoint resolved for this type during regional activation.",
  ).nullish(),
});

const DataOnboardingProperties = z.looseObject({
  "publisherNamespace": z.string().describe(
    "The provider namespace that owns every entry in `types`, for example `microsoft.compute`.\nRelationships use their own relationship type's namespace, not the source node's namespace.",
  ).nullish(),
  "types": z.array(OnboardingTypeSpec).describe(
    "Every node and edge type this publisher supplies.",
  ).nullish(),
  "targetRegions": z.array(z.string()).describe(
    "The regions this supply is intended to reach. This is the denominator for `activationStatus`:\nthe roll-up reports `Active` only once every declared region has a succeeded regional\nactivation. An empty list means no target set was declared, in which case `activationStatus`\nreports `Active` as soon as any region succeeds.",
  ).nullish(),
  "ontologyRef": z.string().describe(
    "The ARM resource identifier of the ontology whose declared types caused this data onboarding\nto be created. Reusing covered types within the same offering does not overwrite this\nprovenance. Newly unmet types are grouped by publisher within each generation batch, so a\npublisher namespace can have multiple onboarding records.",
  ).nullish(),
  "activatedRegions": z.array(z.string()).describe(
    "The regions that have completed control-plane activation, derived from the regional\nactivation children. This is the numerator to `targetRegions`, not an execution-readiness signal.",
  ).nullish(),
  "provisioningState": z.union([
    z.string(),
    z.literal("Accepted"),
    z.literal("Running"),
    z.string(),
  ]).describe("The provisioning state of the data onboarding.").nullish(),
  "reviewStatus": z.string().describe(
    "The review lifecycle of the data onboarding.",
  ).nullish(),
  "activationStatus": z.string().describe(
    "The aggregate regional rollout state of the data onboarding.",
  ).nullish(),
  "rejectionReason": z.string().describe(
    "The reason the data onboarding was rejected.",
  ).nullish(),
});

const DataOnboarding = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the DataOnboarding").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": DataOnboardingProperties.describe(
    "The resource-specific properties for this resource.",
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
  "offeringName": z.string().describe("Path parameter offeringName.")
    .optional(),
  "name": z.string().describe(
    "Name of the offering-data-onboarding (path parameter dataOnboardingName).",
  ).optional(),
});

/** Swamp extension model for Microsoft.ResourceGraph/offerings/dataOnboardings. Registered at `@swamp/azure/resourcegraph/offering-data-onboarding`. */
export const model = {
  type: "@swamp/azure/resourcegraph/offering-data-onboarding",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description: "Added: subscriptionId, offeringName, name",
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
        "Microsoft.ResourceGraph/offerings/dataOnboardings as last read from Azure",
      schema: DataOnboarding,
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
        "A offering-data-onboarding found by list, named from its ARM ID",
      schema: DataOnboarding,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description: "Gets a data onboarding.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the offering-data-onboarding is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List offering-data-onboarding resources; each is stored as an item named from its ARM ID. Operations: listByOffering.",
      arguments: z.object({
        listOperation: z.enum(["listByOffering"]).default("listByOffering")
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
