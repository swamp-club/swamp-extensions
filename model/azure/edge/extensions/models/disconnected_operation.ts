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

// Auto-generated extension model for @swamp/azure/edge/disconnected-operation
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Edge/disconnectedOperations.
 *
 * Disconnected operation resource.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Edge/disconnectedOperations/{name}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-15",
      "2025-06-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Edge/disconnectedOperations/{name}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-15",
      "2025-06-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Edge/disconnectedOperations/{name}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-15",
      "2025-06-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Edge/disconnectedOperations/{name}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-03-15",
      "2025-06-01-preview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Edge/disconnectedOperations",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-15",
      "2025-06-01-preview",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Edge/disconnectedOperations",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-15",
      "2025-06-01-preview",
    ],
  },
  "listDeploymentManifest": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Edge/disconnectedOperations/{name}/listDeploymentManifest",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-15",
      "2025-06-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Edge",
    "resourceType": "disconnectedOperations",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Edge/disconnectedOperations/{name}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "name": "name",
    },
    "knownApiVersions": [
      "2026-03-15",
      "2025-06-01-preview",
    ],
    "fieldVersions": [
      [
        "properties.billingConfiguration",
        "2026-03-15",
        null,
      ],
      [
        "properties.benefitPlans",
        "2026-03-15",
        null,
      ],
      [
        "properties.benefitPlans.windowsServerVmCount",
        "2026-03-15",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const BillingPeriodInput = z.object({
  "cores": z.number().int().describe("The number of cores"),
  "pricingModel": z.string().describe(
    "The pricing model Known values: Trial, Annual.",
  ),
});

const BillingConfigurationInput = z.object({
  "autoRenew": z.string().describe(
    "The auto renew setting Known values: Enabled, Disabled.",
  ),
  "current": BillingPeriodInput.describe("The current billing configuration"),
  "upcoming": BillingPeriodInput.describe("The upcoming billing configuration")
    .nullish(),
});

const BenefitPlansInput = z.object({
  "azureHybridWindowsServerBenefit": z.string().describe(
    "Azure Hybrid Windows Server Benefit plan Known values: Enabled, Disabled.",
  ).nullish(),
  "windowsServerVmCount": z.number().int().describe(
    "Number of Windows Server VMs to license under the Azure Hybrid Benefit plan",
  ).nullish(),
});

const BillingPeriodCreate: z.ZodType = z.object({
  "cores": z.number().int().nullish(),
  "pricingModel": z.string().nullish(),
});

const BillingConfigurationCreate: z.ZodType = z.object({
  "autoRenew": z.string().nullish(),
  "current": BillingPeriodCreate.nullish(),
  "upcoming": BillingPeriodCreate.nullish(),
});

const BenefitPlansCreate: z.ZodType = z.object({
  "azureHybridWindowsServerBenefit": z.string().nullish(),
  "windowsServerVmCount": z.number().int().nullish(),
});

const DisconnectedOperationPropertiesCreate: z.ZodType = z.object({
  "connectionIntent": z.string().nullish(),
  "registrationStatus": z.string().nullish(),
  "deviceVersion": z.string().nullish(),
  "billingConfiguration": BillingConfigurationCreate.nullish(),
  "benefitPlans": BenefitPlansCreate.nullish(),
});

const BillingPeriodUpdate: z.ZodType = z.object({
  "cores": z.number().int().nullish(),
  "pricingModel": z.string().nullish(),
});

const BillingConfigurationUpdate: z.ZodType = z.object({
  "autoRenew": z.string().nullish(),
  "current": BillingPeriodUpdate.nullish(),
  "upcoming": BillingPeriodUpdate.nullish(),
});

const BenefitPlansUpdate: z.ZodType = z.object({
  "azureHybridWindowsServerBenefit": z.string().nullish(),
  "windowsServerVmCount": z.number().int().nullish(),
});

const ResourceUpdateModelPropertiesUpdate: z.ZodType = z.object({
  "connectionIntent": z.string().nullish(),
  "registrationStatus": z.string().nullish(),
  "deviceVersion": z.string().nullish(),
  "billingConfiguration": BillingConfigurationUpdate.nullish(),
  "benefitPlans": BenefitPlansUpdate.nullish(),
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

const BillingPeriod = z.looseObject({
  "cores": z.number().int().describe("The number of cores").nullish(),
  "pricingModel": z.string().describe("The pricing model").nullish(),
  "startDate": z.string().describe("The billing start date").nullish(),
  "endDate": z.string().describe("The billing end date").nullish(),
});

const BillingConfiguration = z.looseObject({
  "autoRenew": z.string().describe("The auto renew setting").nullish(),
  "billingStatus": z.string().describe("The billing status").nullish(),
  "current": BillingPeriod.describe("The current billing configuration")
    .nullish(),
  "upcoming": BillingPeriod.describe("The upcoming billing configuration")
    .nullish(),
});

const BenefitPlans = z.looseObject({
  "azureHybridWindowsServerBenefit": z.string().describe(
    "Azure Hybrid Windows Server Benefit plan",
  ).nullish(),
  "windowsServerVmCount": z.number().int().describe(
    "Number of Windows Server VMs to license under the Azure Hybrid Benefit plan",
  ).nullish(),
});

const DisconnectedOperationProperties = z.looseObject({
  "provisioningState": z.string().describe("The resource provisioning state")
    .nullish(),
  "stampId": z.string().describe("The unique GUID of the stamp").nullish(),
  "billingModel": z.string().describe("The billing model").nullish(),
  "connectionIntent": z.string().describe("The connection intent").nullish(),
  "connectionStatus": z.string().describe("The connection status").nullish(),
  "registrationStatus": z.string().describe("The registration intent")
    .nullish(),
  "deviceVersion": z.string().describe("The device version").nullish(),
  "billingConfiguration": BillingConfiguration.describe(
    "The billing configuration",
  ).nullish(),
  "benefitPlans": BenefitPlans.describe("The benefit plans").nullish(),
});

const DisconnectedOperation = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Name of the resource").nullish(),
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
  "properties": DisconnectedOperationProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": DisconnectedOperationPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": ResourceUpdateModelPropertiesUpdate.nullish(),
});

const REQUIRED: string[] = ["location"];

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
    "Name of the disconnected-operation (path parameter name).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": z.object({
    "connectionIntent": z.string().describe(
      "The connection intent Known values: Connected, Disconnected.",
    ).nullish(),
    "registrationStatus": z.string().describe(
      "The registration intent Known values: Registered, Unregistered.",
    ).nullish(),
    "deviceVersion": z.string().describe("The device version").nullish(),
    "billingConfiguration": BillingConfigurationInput.describe(
      "The billing configuration",
    ).nullish(),
    "benefitPlans": BenefitPlansInput.describe("The benefit plans").nullish(),
  }).describe("The resource-specific properties for this resource.").nullish(),
});

/** Swamp extension model for Microsoft.Edge/disconnectedOperations. Registered at `@swamp/azure/edge/disconnected-operation`. */
export const model = {
  type: "@swamp/azure/edge/disconnected-operation",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, name, tags, location, properties",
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
        "Microsoft.Edge/disconnectedOperations as last read from Azure",
      schema: DisconnectedOperation,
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
        "A disconnected-operation found by list, named from its ARM ID",
      schema: DisconnectedOperation,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the disconnected-operation, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a DisconnectedOperation",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the disconnected-operation is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update a DisconnectedOperation",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete a DisconnectedOperation",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List disconnected-operation resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
      arguments: z.object({
        listOperation: z.enum(["listByResourceGroup", "listBySubscription"])
          .default("listByResourceGroup")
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
    "listDeploymentManifest": {
      description: "get deployment manifest.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listDeploymentManifest"],
          "listDeploymentManifest",
          args,
          false,
        ),
    },
  },
};
