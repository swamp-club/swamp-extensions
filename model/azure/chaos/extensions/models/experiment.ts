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

// Auto-generated extension model for @swamp/azure/chaos/experiment
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Chaos/experiments.
 *
 * Model that represents a Experiment resource.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Chaos/experiments/{experimentName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
      "2026-08-01-preview",
      "2026-05-01-preview",
      "2025-01-01",
      "2024-11-01-preview",
      "2024-03-22-preview",
      "2024-01-01",
      "2023-11-01",
      "2023-10-27-preview",
      "2023-09-01-preview",
      "2023-04-15-preview",
      "2023-04-01-preview",
      "2022-10-01-preview",
      "2022-07-01-preview",
      "2021-09-15-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Chaos/experiments/{experimentName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
      "2026-08-01-preview",
      "2026-05-01-preview",
      "2025-01-01",
      "2024-11-01-preview",
      "2024-03-22-preview",
      "2024-01-01",
      "2023-11-01",
      "2023-10-27-preview",
      "2023-09-01-preview",
      "2023-04-15-preview",
      "2023-04-01-preview",
      "2022-10-01-preview",
      "2022-07-01-preview",
      "2021-09-15-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Chaos/experiments/{experimentName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
      "2026-08-01-preview",
      "2026-05-01-preview",
      "2025-01-01",
      "2024-11-01-preview",
      "2024-03-22-preview",
      "2024-01-01",
      "2023-11-01",
      "2023-10-27-preview",
      "2023-09-01-preview",
      "2023-04-15-preview",
      "2023-04-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Chaos/experiments/{experimentName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-11-01",
      "2026-08-01-preview",
      "2026-05-01-preview",
      "2025-01-01",
      "2024-11-01-preview",
      "2024-03-22-preview",
      "2024-01-01",
      "2023-11-01",
      "2023-10-27-preview",
      "2023-09-01-preview",
      "2023-04-15-preview",
      "2023-04-01-preview",
      "2022-10-01-preview",
      "2022-07-01-preview",
      "2021-09-15-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Chaos/experiments",
    "lro": false,
    "query": [
      {
        "arg": "running",
        "wire": "running",
      },
      {
        "arg": "continuationToken",
        "wire": "continuationToken",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
      "2026-08-01-preview",
      "2026-05-01-preview",
      "2025-01-01",
      "2024-11-01-preview",
      "2024-03-22-preview",
      "2024-01-01",
      "2023-11-01",
      "2023-10-27-preview",
      "2023-09-01-preview",
      "2023-04-15-preview",
      "2023-04-01-preview",
      "2022-10-01-preview",
      "2022-07-01-preview",
      "2021-09-15-preview",
    ],
  },
  "list:listAll": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Chaos/experiments",
    "lro": false,
    "query": [
      {
        "arg": "running",
        "wire": "running",
      },
      {
        "arg": "continuationToken",
        "wire": "continuationToken",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
      "2026-08-01-preview",
      "2026-05-01-preview",
      "2025-01-01",
      "2024-11-01-preview",
      "2024-03-22-preview",
      "2024-01-01",
      "2023-11-01",
      "2023-10-27-preview",
      "2023-09-01-preview",
      "2023-04-15-preview",
      "2023-04-01-preview",
      "2022-10-01-preview",
      "2022-07-01-preview",
      "2021-09-15-preview",
    ],
  },
  "cancel": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Chaos/experiments/{experimentName}/cancel",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-11-01",
      "2026-08-01-preview",
      "2026-05-01-preview",
      "2025-01-01",
      "2024-11-01-preview",
      "2024-03-22-preview",
      "2024-01-01",
      "2023-11-01",
      "2023-10-27-preview",
      "2023-09-01-preview",
      "2023-04-15-preview",
      "2023-04-01-preview",
      "2022-10-01-preview",
      "2022-07-01-preview",
      "2021-09-15-preview",
    ],
  },
  "start": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Chaos/experiments/{experimentName}/start",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-11-01",
      "2026-08-01-preview",
      "2026-05-01-preview",
      "2025-01-01",
      "2024-11-01-preview",
      "2024-03-22-preview",
      "2024-01-01",
      "2023-11-01",
      "2023-10-27-preview",
      "2023-09-01-preview",
      "2023-04-15-preview",
      "2023-04-01-preview",
      "2022-10-01-preview",
      "2022-07-01-preview",
      "2021-09-15-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Chaos",
    "resourceType": "experiments",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Chaos/experiments/{experimentName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "experimentName": "name",
    },
    "knownApiVersions": [
      "2026-11-01",
      "2026-08-01-preview",
      "2026-05-01-preview",
      "2025-01-01",
      "2024-11-01-preview",
      "2024-03-22-preview",
      "2024-01-01",
      "2023-11-01",
      "2023-10-27-preview",
      "2023-09-01-preview",
      "2023-04-15-preview",
      "2023-04-01-preview",
      "2022-10-01-preview",
      "2022-07-01-preview",
      "2021-09-15-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-01-01",
        null,
      ],
      [
        "tags",
        "2023-11-01",
        null,
      ],
      [
        "location",
        "2023-11-01",
        null,
      ],
      [
        "identity",
        "2023-11-01",
        null,
      ],
      [
        "identity.type",
        "2023-11-01",
        null,
      ],
      [
        "identity.userAssignedIdentities",
        "2023-11-01",
        null,
      ],
      [
        "properties",
        "2023-11-01",
        null,
      ],
      [
        "properties.steps",
        "2023-11-01",
        null,
      ],
      [
        "properties.steps[].name",
        "2023-11-01",
        null,
      ],
      [
        "properties.steps[].branches",
        "2023-11-01",
        null,
      ],
      [
        "properties.steps[].branches[].name",
        "2023-11-01",
        null,
      ],
      [
        "properties.steps[].branches[].actions",
        "2023-11-01",
        null,
      ],
      [
        "properties.steps[].branches[].actions[].name",
        "2023-11-01",
        null,
      ],
      [
        "properties.steps[].branches[].actions[].type",
        "2023-11-01",
        null,
      ],
      [
        "properties.selectors",
        "2023-11-01",
        null,
      ],
      [
        "properties.selectors[].id",
        "2023-11-01",
        null,
      ],
      [
        "properties.selectors[].type",
        "2023-11-01",
        null,
      ],
      [
        "properties.selectors[].filter",
        "2023-11-01",
        null,
      ],
      [
        "properties.selectors[].filter.type",
        "2023-11-01",
        null,
      ],
      [
        "properties.customerDataStorage",
        "2026-11-01",
        null,
      ],
      [
        "properties.customerDataStorage.storageAccountResourceId",
        "2025-01-01",
        null,
      ],
      [
        "properties.customerDataStorage.blobContainerName",
        "2025-01-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const UserAssignedIdentityInput = z.object({});

const ManagedServiceIdentityInput = z.object({
  "type": z.string().describe(
    "The type of managed identity assigned to this resource. Known values: None, SystemAssigned, UserAssigned, SystemAssigned,UserAssigned, SystemAssigned, UserAssigned.",
  ),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityInput.nullable().nullable(),
  ).describe("The identities assigned to this resource by the user.").nullish(),
});

const ChaosExperimentActionInput = z.looseObject({
  "name": z.string().describe("String that represents a Capability URN."),
  "type": z.string().describe(
    "Chaos experiment action discriminator type Known values: delay, discrete, continuous.",
  ),
});

const ChaosExperimentBranchInput = z.object({
  "name": z.string().describe("String of the branch name."),
  "actions": z.array(ChaosExperimentActionInput).describe("List of actions."),
});

const ChaosExperimentStepInput = z.object({
  "name": z.string().describe("String of the step name."),
  "branches": z.array(ChaosExperimentBranchInput).describe("List of branches."),
});

const ChaosTargetFilterInput = z.looseObject({
  "type": z.string().describe(
    "Chaos target filter discriminator type Known values: Simple.",
  ),
});

const ChaosTargetSelectorInput = z.looseObject({
  "id": z.string().describe("String of the selector ID."),
  "type": z.string().describe(
    "Chaos target selector discriminator type Known values: List, Query.",
  ),
  "filter": ChaosTargetFilterInput.describe(
    "Model that represents available filter types that can be applied to a targets list.",
  ).nullish(),
});

const CustomerDataStoragePropertiesInput = z.object({
  "storageAccountResourceId": z.string().describe(
    "Azure Resource ID of the Storage account to use for Customer Data storage.",
  ).nullish(),
  "blobContainerName": z.string().describe(
    "Name of the Azure Blob Storage container to use or create.",
  ).nullish(),
});

const ExperimentPropertiesInput = z.object({
  "steps": z.array(ChaosExperimentStepInput).describe("List of steps."),
  "selectors": z.array(ChaosTargetSelectorInput).describe("List of selectors."),
  "customerDataStorage": CustomerDataStoragePropertiesInput.describe(
    "Optional customer-managed Storage account where Experiment schema will be stored.",
  ).nullish(),
});

const UserAssignedIdentityCreate: z.ZodType = z.object({});

const ManagedServiceIdentityCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityCreate.nullable().nullable(),
  ).nullish(),
});

const KeyValuePairCreate: z.ZodType = z.object({
  "key": z.string().nullish(),
  "value": z.string().nullish(),
});

const ContinuousActionCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "type": z.literal("continuous"),
  "duration": z.string().nullish(),
  "parameters": z.array(KeyValuePairCreate).nullish(),
  "selectorId": z.string().nullish(),
});

const DelayActionCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "type": z.literal("delay"),
  "duration": z.string().nullish(),
});

const DiscreteActionCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "type": z.literal("discrete"),
  "parameters": z.array(KeyValuePairCreate).nullish(),
  "selectorId": z.string().nullish(),
});

const ChaosExperimentActionCreate: z.ZodType = z.union([
  ContinuousActionCreate,
  DelayActionCreate,
  DiscreteActionCreate,
  z.object({
    "name": z.string().nullish(),
    "type": z.string().nullish(),
  }),
]);

const ChaosExperimentBranchCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "actions": z.array(ChaosExperimentActionCreate).nullish(),
});

const ChaosExperimentStepCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "branches": z.array(ChaosExperimentBranchCreate).nullish(),
});

const ChaosTargetSimpleFilterParametersCreate: z.ZodType = z.object({
  "zones": z.array(z.string()).nullish(),
});

const ChaosTargetSimpleFilterCreate: z.ZodType = z.object({
  "type": z.literal("Simple"),
  "parameters": ChaosTargetSimpleFilterParametersCreate.nullish(),
});

const ChaosTargetFilterCreate: z.ZodType = z.union([
  ChaosTargetSimpleFilterCreate,
  z.object({
    "type": z.string().nullish(),
  }),
]);

const TargetReferenceCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "id": z.string().nullish(),
});

const ChaosTargetListSelectorCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "type": z.literal("List"),
  "filter": ChaosTargetFilterCreate.nullish(),
  "targets": z.array(TargetReferenceCreate).nullish(),
});

const ChaosTargetQuerySelectorCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "type": z.literal("Query"),
  "filter": ChaosTargetFilterCreate.nullish(),
  "queryString": z.string().nullish(),
  "subscriptionIds": z.array(z.string()).nullish(),
});

const ChaosTargetSelectorCreate: z.ZodType = z.union([
  ChaosTargetListSelectorCreate,
  ChaosTargetQuerySelectorCreate,
  z.object({
    "id": z.string().nullish(),
    "type": z.string().nullish(),
    "filter": ChaosTargetFilterCreate.nullish(),
  }),
]);

const CustomerDataStoragePropertiesCreate: z.ZodType = z.object({
  "storageAccountResourceId": z.string().nullish(),
  "blobContainerName": z.string().nullish(),
});

const ExperimentPropertiesCreate: z.ZodType = z.object({
  "steps": z.array(ChaosExperimentStepCreate).nullish(),
  "selectors": z.array(ChaosTargetSelectorCreate).nullish(),
  "customerDataStorage": CustomerDataStoragePropertiesCreate.nullish(),
});

const UserAssignedIdentityUpdate: z.ZodType = z.object({});

const ManagedServiceIdentityUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityUpdate.nullable().nullable(),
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

const UserAssignedIdentity = z.looseObject({
  "principalId": z.string().describe(
    "The principal ID of the assigned identity.",
  ).nullish(),
  "clientId": z.string().describe("The client ID of the assigned identity.")
    .nullish(),
});

const ManagedServiceIdentity = z.looseObject({
  "principalId": z.string().describe(
    "The service principal ID of the system assigned identity. This property will only be provided for a system assigned identity.",
  ).nullish(),
  "tenantId": z.string().describe(
    "The tenant ID of the system assigned identity. This property will only be provided for a system assigned identity.",
  ).nullish(),
  "type": z.string().describe(
    "The type of managed identity assigned to this resource.",
  ).nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentity.nullable().nullable(),
  ).describe("The identities assigned to this resource by the user.").nullish(),
});

const ChaosExperimentAction = z.looseObject({
  "name": z.string().describe("String that represents a Capability URN.")
    .nullish(),
  "type": z.string().describe("Chaos experiment action discriminator type")
    .nullish(),
});

const ChaosExperimentBranch = z.looseObject({
  "name": z.string().describe("String of the branch name.").nullish(),
  "actions": z.array(ChaosExperimentAction).describe("List of actions.")
    .nullish(),
});

const ChaosExperimentStep = z.looseObject({
  "name": z.string().describe("String of the step name.").nullish(),
  "branches": z.array(ChaosExperimentBranch).describe("List of branches.")
    .nullish(),
});

const ChaosTargetFilter = z.looseObject({
  "type": z.string().describe("Chaos target filter discriminator type")
    .nullish(),
});

const ChaosTargetSelector = z.looseObject({
  "id": z.string().describe("String of the selector ID.").nullish(),
  "type": z.string().describe("Chaos target selector discriminator type")
    .nullish(),
  "filter": ChaosTargetFilter.describe(
    "Model that represents available filter types that can be applied to a targets list.",
  ).nullish(),
});

const CustomerDataStorageProperties = z.looseObject({
  "storageAccountResourceId": z.string().describe(
    "Azure Resource ID of the Storage account to use for Customer Data storage.",
  ).nullish(),
  "blobContainerName": z.string().describe(
    "Name of the Azure Blob Storage container to use or create.",
  ).nullish(),
});

const ExperimentProperties = z.looseObject({
  "provisioningState": z.union([
    z.string(),
    z.string(),
    z.literal("Creating"),
    z.literal("Updating"),
    z.literal("Deleting"),
    z.literal("Running"),
  ]).describe(
    "Most recent provisioning state for the given experiment resource.",
  ).nullish(),
  "steps": z.array(ChaosExperimentStep).describe("List of steps.").nullish(),
  "selectors": z.array(ChaosTargetSelector).describe("List of selectors.")
    .nullish(),
  "customerDataStorage": CustomerDataStorageProperties.describe(
    "Optional customer-managed Storage account where Experiment schema will be stored.",
  ).nullish(),
});

const Experiment = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe(
    "String that represents a Experiment resource name.",
  ).nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe("The geo-location where the resource lives")
    .nullish(),
  "identity": ManagedServiceIdentity.describe(
    "The managed service identities assigned to this resource.",
  ).nullish(),
  "properties": ExperimentProperties.describe(
    "The properties of the experiment resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "identity": ManagedServiceIdentityCreate.nullish(),
  "properties": ExperimentPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "identity": ManagedServiceIdentityUpdate.nullish(),
});

const REQUIRED: string[] = ["location", "properties"];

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
    "Name of the experiment (path parameter experimentName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "identity": ManagedServiceIdentityInput.describe(
    "The managed service identities assigned to this resource.",
  ).nullish(),
  "properties": ExperimentPropertiesInput.describe(
    "The properties of the experiment resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Chaos/experiments. Registered at `@swamp/azure/chaos/experiment`. */
export const model = {
  type: "@swamp/azure/chaos/experiment",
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
      description: "Microsoft.Chaos/experiments as last read from Azure",
      schema: Experiment,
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
      description: "A experiment found by list, named from its ARM ID",
      schema: Experiment,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the experiment, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a Experiment resource.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the experiment is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update an experiment.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete a Experiment resource.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List experiment resources; each is stored as an item named from its ARM ID. Operations: list, listAll.",
      arguments: z.object({
        listOperation: z.enum(["list", "listAll"]).default("list")
          .describe("Which list operation to call"),
        "running": z.boolean().describe(
          "Optional value that indicates whether to filter results based on if the Experiment is currently running. If null, then the results will not be filtered.",
        ).optional(),
        "continuationToken": z.string().describe(
          "String that sets the continuation token.",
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
    "cancel": {
      description: "Cancel a running Experiment resource.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["cancel"], "cancel", args, true),
    },
    "start": {
      description: "Start a Experiment resource.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["start"], "start", args, true),
    },
  },
};
