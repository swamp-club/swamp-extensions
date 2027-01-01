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

// Auto-generated extension model for @swamp/azure/resourcegraph/offering-ontology
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.ResourceGraph/offerings/ontologies.
 *
 * An ontology, the data-model blueprint that declares the node and edge types a partner's scenario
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
      "/subscriptions/{subscriptionId}/providers/Microsoft.ResourceGraph/offerings/{offeringName}/ontologies/{ontologyName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-05-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.ResourceGraph/offerings/{offeringName}/ontologies/{ontologyName}",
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
      "/subscriptions/{subscriptionId}/providers/Microsoft.ResourceGraph/offerings/{offeringName}/ontologies",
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
    "resourceType": "offerings/ontologies",
    "instancePath":
      "/subscriptions/{subscriptionId}/providers/Microsoft.ResourceGraph/offerings/{offeringName}/ontologies/{ontologyName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "offeringName": "offeringName",
      "ontologyName": "name",
    },
    "knownApiVersions": [
      "2026-05-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2024-04-01",
        null,
      ],
      [
        "properties",
        "2024-04-01",
        null,
      ],
      [
        "properties.displayName",
        "2024-04-01",
        null,
      ],
      [
        "properties.autoOnboard",
        "2024-04-01",
        null,
      ],
      [
        "properties.nodeTypeRefs",
        "2024-04-01",
        null,
      ],
      [
        "properties.nodeTypeRefs[].resourceType",
        "2024-04-01",
        null,
      ],
      [
        "properties.nodeTypeRefs[].alias",
        "2024-04-01",
        null,
      ],
      [
        "properties.edgeTypeRefs",
        "2024-04-01",
        null,
      ],
      [
        "properties.edgeTypeRefs[].relationshipType",
        "2024-04-01",
        null,
      ],
      [
        "properties.edgeTypeRefs[].sourceNodeType",
        "2024-04-01",
        null,
      ],
      [
        "properties.edgeTypeRefs[].targetNodeType",
        "2024-04-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const NodeTypeRefInput = z.object({
  "resourceType": z.string().describe(
    "The fully qualified Azure resource type, for example `microsoft.compute/virtualmachines`.",
  ),
  "alias": z.string().describe(
    "An optional partner-facing alias for the node type.",
  ).nullish(),
});

const EdgeTypeRefInput = z.object({
  "relationshipType": z.string().describe(
    "The fully qualified relationship type that connects the source and target node types.\nIts own provider namespace identifies the publisher.",
  ),
  "sourceNodeType": z.string().describe(
    "The source node's Azure resource type or its ontology-local alias.",
  ),
  "targetNodeType": z.string().describe(
    "The target node's Azure resource type or its ontology-local alias.",
  ),
});

const OntologyPropertiesInput = z.object({
  "displayName": z.string().describe(
    "The partner-facing display name of the ontology.",
  ).nullish(),
  "autoOnboard": z.boolean().describe(
    "When `true`, creating or updating the ontology immediately materializes global data\nonboardings for every unmet type. When `false`, gap analysis still runs and\n`validationDetails` reports the gaps, but no new supply is created. Existing approved supply\ncan still satisfy the ontology; unmet demand keeps its derived `reviewStatus` at `Submitted`.",
  ).nullish(),
  "nodeTypeRefs": z.array(NodeTypeRefInput).describe(
    "The node types the ontology declares.",
  ).nullish(),
  "edgeTypeRefs": z.array(EdgeTypeRefInput).describe(
    "The edge types the ontology declares.",
  ).nullish(),
});

const NodeTypeRefCreate: z.ZodType = z.object({
  "resourceType": z.string().nullish(),
  "alias": z.string().nullish(),
});

const EdgeTypeRefCreate: z.ZodType = z.object({
  "relationshipType": z.string().nullish(),
  "sourceNodeType": z.string().nullish(),
  "targetNodeType": z.string().nullish(),
});

const OntologyPropertiesCreate: z.ZodType = z.object({
  "displayName": z.string().nullish(),
  "autoOnboard": z.boolean().nullish(),
  "nodeTypeRefs": z.array(NodeTypeRefCreate).nullish(),
  "edgeTypeRefs": z.array(EdgeTypeRefCreate).nullish(),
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

const NodeTypeRef = z.looseObject({
  "resourceType": z.string().describe(
    "The fully qualified Azure resource type, for example `microsoft.compute/virtualmachines`.",
  ).nullish(),
  "alias": z.string().describe(
    "An optional partner-facing alias for the node type.",
  ).nullish(),
});

const EdgeTypeRef = z.looseObject({
  "relationshipType": z.string().describe(
    "The fully qualified relationship type that connects the source and target node types.\nIts own provider namespace identifies the publisher.",
  ).nullish(),
  "sourceNodeType": z.string().describe(
    "The source node's Azure resource type or its ontology-local alias.",
  ).nullish(),
  "targetNodeType": z.string().describe(
    "The target node's Azure resource type or its ontology-local alias.",
  ).nullish(),
});

const ValidationDetail = z.looseObject({
  "kind": z.string().describe(
    "Whether this detail describes a declared node type or edge type.",
  ).nullish(),
  "resourceType": z.string().describe(
    "The Azure resource type. Node entries only.",
  ).nullish(),
  "relationshipType": z.string().describe(
    "The relationship type. Edge entries only.",
  ).nullish(),
  "sourceNodeType": z.string().describe(
    "The Azure resource type at the source of the relationship. Edge entries only.",
  ).nullish(),
  "targetNodeType": z.string().describe(
    "The Azure resource type at the target of the relationship. Edge entries only.",
  ).nullish(),
  "availability": z.string().describe("The availability of the type.")
    .nullish(),
  "dataOnboardingRef": z.string().describe(
    "The ARM resource identifier of the data onboarding that covers this type.",
  ).nullish(),
  "reviewStatus": z.string().describe(
    "The review status of the data onboarding named by `dataOnboardingRef`. The ontology's own\n`reviewStatus` is a roll-up of these: it reads `Approved` only when every entry does, and\nregional activation is rejected while any entry is still `Submitted`.",
  ).nullish(),
  "message": z.string().describe(
    "A human-readable explanation of the availability result. Emitted only when `availability` is\nnot `Available`, that is, only when there is something to explain.",
  ).nullish(),
});

const OntologyProperties = z.looseObject({
  "displayName": z.string().describe(
    "The partner-facing display name of the ontology.",
  ).nullish(),
  "autoOnboard": z.boolean().describe(
    "When `true`, creating or updating the ontology immediately materializes global data\nonboardings for every unmet type. When `false`, gap analysis still runs and\n`validationDetails` reports the gaps, but no new supply is created. Existing approved supply\ncan still satisfy the ontology; unmet demand keeps its derived `reviewStatus` at `Submitted`.",
  ).nullish(),
  "nodeTypeRefs": z.array(NodeTypeRef).describe(
    "The node types the ontology declares.",
  ).nullish(),
  "edgeTypeRefs": z.array(EdgeTypeRef).describe(
    "The edge types the ontology declares.",
  ).nullish(),
  "provisioningState": z.union([
    z.string(),
    z.literal("Accepted"),
    z.literal("Running"),
    z.string(),
  ]).describe("The provisioning state of the ontology.").nullish(),
  "reviewStatus": z.string().describe(
    "The review lifecycle of the ontology. It is derived from the data onboardings referenced by\n`validationDetails` and reaches `Approved` only once every one of them is approved. Regional\nactivation is blocked until then.",
  ).nullish(),
  "rejectionReason": z.string().describe(
    "The rejection reason propagated from backing supply. Rejected supply leaves the ontology's\nderived review status at `Submitted`.",
  ).nullish(),
  "approvedBy": z.string().describe(
    "The reviewer who last approved the ontology.",
  ).nullish(),
  "approvedAt": z.string().describe("When the ontology was last approved.")
    .nullish(),
  "rejectedBy": z.string().describe(
    "The reviewer who last rejected the ontology.",
  ).nullish(),
  "rejectedAt": z.string().describe("When the ontology was last rejected.")
    .nullish(),
  "validationStatus": z.string().describe(
    "The aggregate availability of every type the ontology declares. It is the worst per-type\navailability across `validationDetails`.",
  ).nullish(),
  "validationDetails": z.array(ValidationDetail).describe(
    "The per-type gap-analysis results for the ontology.",
  ).nullish(),
});

const Ontology = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the Ontology").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": OntologyProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": OntologyPropertiesCreate.nullish(),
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
  "offeringName": z.string().describe("Path parameter offeringName.")
    .optional(),
  "name": z.string().describe(
    "Name of the offering-ontology (path parameter ontologyName).",
  ).optional(),
  "properties": OntologyPropertiesInput.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.ResourceGraph/offerings/ontologies. Registered at `@swamp/azure/resourcegraph/offering-ontology`. */
export const model = {
  type: "@swamp/azure/resourcegraph/offering-ontology",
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
        "Microsoft.ResourceGraph/offerings/ontologies as last read from Azure",
      schema: Ontology,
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
      description: "A offering-ontology found by list, named from its ARM ID",
      schema: Ontology,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the offering-ontology, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets an ontology.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the offering-ontology is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List offering-ontology resources; each is stored as an item named from its ARM ID. Operations: listByOffering.",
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
