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

// Auto-generated extension model for @swamp/azure/resourcegraph/offering-ontology-location-activation
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.ResourceGraph/offerings/ontologies/locations/activation.
 *
 * The activation of an ontology in a single Azure region. There is exactly one activation per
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
      "/subscriptions/{subscriptionId}/providers/Microsoft.ResourceGraph/offerings/{offeringName}/ontologies/{ontologyName}/locations/{location}/activation/default",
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
      "/subscriptions/{subscriptionId}/providers/Microsoft.ResourceGraph/offerings/{offeringName}/ontologies/{ontologyName}/locations/{location}/activation/default",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-05-01-preview",
    ],
  },
  "list:listByLocation": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.ResourceGraph/offerings/{offeringName}/ontologies/{ontologyName}/locations/{location}/activation",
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
    "resourceType": "offerings/ontologies/locations/activation",
    "instancePath":
      "/subscriptions/{subscriptionId}/providers/Microsoft.ResourceGraph/offerings/{offeringName}/ontologies/{ontologyName}/locations/{location}/activation/default",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "offeringName": "offeringName",
      "ontologyName": "ontologyName",
      "location": "location",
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
        "properties.ontologySnapshot",
        "2024-04-01",
        null,
      ],
      [
        "properties.ontologySnapshot.nodeTypeRefs",
        "2024-04-01",
        null,
      ],
      [
        "properties.ontologySnapshot.nodeTypeRefs[].resourceType",
        "2024-04-01",
        null,
      ],
      [
        "properties.ontologySnapshot.nodeTypeRefs[].alias",
        "2024-04-01",
        null,
      ],
      [
        "properties.ontologySnapshot.edgeTypeRefs",
        "2024-04-01",
        null,
      ],
      [
        "properties.ontologySnapshot.edgeTypeRefs[].relationshipType",
        "2024-04-01",
        null,
      ],
      [
        "properties.ontologySnapshot.edgeTypeRefs[].sourceNodeType",
        "2024-04-01",
        null,
      ],
      [
        "properties.ontologySnapshot.edgeTypeRefs[].targetNodeType",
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

const OntologySnapshotInput = z.object({
  "nodeTypeRefs": z.array(NodeTypeRefInput).describe(
    "The node types declared by the ontology at snapshot time.",
  ).nullish(),
  "edgeTypeRefs": z.array(EdgeTypeRefInput).describe(
    "The edge types declared by the ontology at snapshot time.",
  ).nullish(),
});

const RegionalActivationPropertiesInput = z.object({
  "ontologySnapshot": OntologySnapshotInput.describe(
    "The snapshot of the ontology body this activation was generated from. When supplied on create\nor update, Azure Resource Graph compares it against the currently approved global ontology and\nrejects the activation if they differ, enforcing the one-active-rollout invariant. When\nomitted, the drift check is skipped. It is persisted and returned on read.",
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

const OntologySnapshotCreate: z.ZodType = z.object({
  "nodeTypeRefs": z.array(NodeTypeRefCreate).nullish(),
  "edgeTypeRefs": z.array(EdgeTypeRefCreate).nullish(),
});

const RegionalActivationPropertiesCreate: z.ZodType = z.object({
  "ontologySnapshot": OntologySnapshotCreate.nullish(),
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

const OntologySnapshot = z.looseObject({
  "nodeTypeRefs": z.array(NodeTypeRef).describe(
    "The node types declared by the ontology at snapshot time.",
  ).nullish(),
  "edgeTypeRefs": z.array(EdgeTypeRef).describe(
    "The edge types declared by the ontology at snapshot time.",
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

const OntologyStorageAssignment = z.looseObject({
  "kind": z.string().describe(
    "Whether this assignment covers a node type or an edge type.",
  ).nullish(),
  "resourceType": z.string().describe(
    "The Azure resource type. Node assignments only.",
  ).nullish(),
  "relationshipType": z.string().describe(
    "The relationship type. Edge assignments only.",
  ).nullish(),
  "sourceNodeType": z.string().describe(
    "The Azure resource type at the source of the relationship. Edge assignments only.",
  ).nullish(),
  "targetNodeType": z.string().describe(
    "The Azure resource type at the target of the relationship. Edge assignments only.",
  ).nullish(),
  "scaleUnit": z.string().describe("The scale unit the type is placed on.")
    .nullish(),
  "dataset": z.string().describe("The dataset the type is placed in.")
    .nullish(),
  "logicalTableName": z.string().describe(
    "The logical table name the type is written to.",
  ).nullish(),
  "physicalTableName": z.string().describe(
    "The physical table name backing the logical table.",
  ).nullish(),
  "lookbackHours": z.number().int().describe(
    "How far back, in hours, the type's data is retained for reconciliation.",
  ).nullish(),
});

const IngestionEndpoint = z.looseObject({
  "uri": z.string().describe("The URI the publisher sends notifications to.")
    .nullish(),
  "supportedFormats": z.array(z.string()).describe(
    "The notification payload formats the endpoint accepts.",
  ).nullish(),
});

const RegionalActivationProperties = z.looseObject({
  "ontologySnapshot": OntologySnapshot.describe(
    "The snapshot of the ontology body this activation was generated from. When supplied on create\nor update, Azure Resource Graph compares it against the currently approved global ontology and\nrejects the activation if they differ, enforcing the one-active-rollout invariant. When\nomitted, the drift check is skipped. It is persisted and returned on read.",
  ).nullish(),
  "region": z.string().describe(
    "The Azure region this activation covers. It matches the `locations` segment of the resource\nidentifier.",
  ).nullish(),
  "provisioningState": z.union([
    z.string(),
    z.literal("Accepted"),
    z.literal("Running"),
    z.string(),
  ]).describe("The provisioning state of the activation.").nullish(),
  "reviewStatus": z.string().describe(
    "For data-onboarding activations, `UnderExecution` until the operator closes the region out\nas `Executed`; approval happens globally on the supply record. The shared field is unused\nfor ontology activations and is returned with its default value, `Submitted`.",
  ).nullish(),
  "validationDetails": z.array(ValidationDetail).describe(
    "The per-type gap-analysis results for this region.",
  ).nullish(),
  "assignments": z.array(OntologyStorageAssignment).describe(
    "The approved storage assignments this region has to execute, copied from the parent data\nonboarding's approved configuration so that a regional record is self-describing. It is also\nwhat a re-activation compares against to decide whether a region that already reported\n`Executed` still is. Empty for an ontology activation.",
  ).nullish(),
  "ingestionEndpoint": IngestionEndpoint.describe(
    "The ingestion endpoint resolved for this region.",
  ).nullish(),
  "materializedDataOnboardingRefs": z.array(z.string()).describe(
    "ARM resource identifiers of the data onboardings materialized for this region as a side effect\nof the activation. Empty when nothing was materialized.",
  ).nullish(),
});

const OntologyActivation = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the OntologyActivation").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": RegionalActivationProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": RegionalActivationPropertiesCreate.nullish(),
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
  "ontologyName": z.string().describe("Path parameter ontologyName.")
    .optional(),
  "location": z.string().describe("Path parameter location.").optional(),
  "properties": RegionalActivationPropertiesInput.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.ResourceGraph/offerings/ontologies/locations/activation. Registered at `@swamp/azure/resourcegraph/offering-ontology-location-activation`. */
export const model = {
  type: "@swamp/azure/resourcegraph/offering-ontology-location-activation",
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
        "Microsoft.ResourceGraph/offerings/ontologies/locations/activation as last read from Azure",
      schema: OntologyActivation,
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
        "A offering-ontology-location-activation found by list, named from its ARM ID",
      schema: OntologyActivation,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the offering-ontology-location-activation, or converge it to the definition (PUT is idempotent).",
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
        "Gets the activation of an ontology in a single Azure region.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the offering-ontology-location-activation is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List offering-ontology-location-activation resources; each is stored as an item named from its ARM ID. Operations: listByLocation.",
      arguments: z.object({
        listOperation: z.enum(["listByLocation"]).default("listByLocation")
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
