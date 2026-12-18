// Copyright (C) 2026 Elder Swamp Club, Inc.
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

// Auto-generated extension model for @swamp/azure/managedops/managed-op
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.ManagedOps/managedOps.
 *
 * Gets the information of the ManagedOps instance.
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
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.ManagedOps/managedOps/{managedOpsName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-01-06-preview",
      "2025-07-28-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.ManagedOps/managedOps/{managedOpsName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-01-06-preview",
      "2025-07-28-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.ManagedOps/managedOps/{managedOpsName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-01-06-preview",
      "2025-07-28-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.ManagedOps/managedOps/{managedOpsName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-01-06-preview",
      "2025-07-28-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.ManagedOps/managedOps",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-01-06-preview",
      "2025-07-28-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.ManagedOps",
    "resourceType": "managedOps",
    "instancePath":
      "/subscriptions/{subscriptionId}/providers/Microsoft.ManagedOps/managedOps/{managedOpsName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "managedOpsName": "name",
    },
    "knownApiVersions": [
      "2026-01-06-preview",
      "2025-07-28-preview",
    ],
    "fieldVersions": [
      [
        "properties.sku",
        "2026-01-06-preview",
        null,
      ],
      [
        "properties.sku.name",
        "2026-01-06-preview",
        null,
      ],
      [
        "properties.sku.tier",
        "2026-01-06-preview",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const SkuInput = z.object({
  "name": z.string().describe("Name of the SKU. Known values: ManagedOps."),
  "tier": z.string().describe(
    "Pricing tier of the SKU. Known values: Essential.",
  ),
});

const ChangeTrackingConfigurationInput = z.object({
  "logAnalyticsWorkspaceId": z.string().describe(
    "Log analytics workspace resource ID used by the service.",
  ),
});

const AzureMonitorConfigurationInput = z.object({
  "azureMonitorWorkspaceId": z.string().describe(
    "Azure monitor workspace resource ID used by the service.",
  ),
});

const DesiredConfigurationInput = z.object({
  "changeTrackingAndInventory": ChangeTrackingConfigurationInput.describe(
    "Configuration for the Change Tracking and Inventory service. Set at create; cannot change.",
  ),
  "azureMonitorInsights": AzureMonitorConfigurationInput.describe(
    "Configuration for the Azure Monitor Insights service. Set at create; cannot change.",
  ),
  "userAssignedManagedIdentityId": z.string().describe(
    "User assigned Managed Identity used to perform operations on machines managed by Ops360. Set at create; cannot change.",
  ),
  "defenderForServers": z.string().describe(
    "Desired enablement state of the Defender For Servers service. Known values: Enable, Disable.",
  ).nullish(),
  "defenderCspm": z.string().describe(
    "Desired enablement state of the Defender Cloud Security Posture Management (CSPM) service. Known values: Enable, Disable.",
  ).nullish(),
});

const ManagedOpsPropertiesInput = z.object({
  "sku": SkuInput.describe(
    "Product plan details of this resource. Set at create; cannot change.",
  ).nullish(),
  "desiredConfiguration": DesiredConfigurationInput.describe(
    "Desired configuration input by the user.",
  ),
});

const SkuCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "tier": z.string().nullish(),
});

const ChangeTrackingConfigurationCreate: z.ZodType = z.object({
  "logAnalyticsWorkspaceId": z.string().nullish(),
});

const AzureMonitorConfigurationCreate: z.ZodType = z.object({
  "azureMonitorWorkspaceId": z.string().nullish(),
});

const DesiredConfigurationCreate: z.ZodType = z.object({
  "changeTrackingAndInventory": ChangeTrackingConfigurationCreate.nullish(),
  "azureMonitorInsights": AzureMonitorConfigurationCreate.nullish(),
  "userAssignedManagedIdentityId": z.string().nullish(),
  "defenderForServers": z.string().nullish(),
  "defenderCspm": z.string().nullish(),
});

const ManagedOpsPropertiesCreate: z.ZodType = z.object({
  "sku": SkuCreate.nullish(),
  "desiredConfiguration": DesiredConfigurationCreate.nullish(),
});

const DesiredConfigurationUpdateUpdate: z.ZodType = z.object({
  "defenderForServers": z.string().nullish(),
  "defenderCspm": z.string().nullish(),
});

const ManagedOpUpdatePropertiesUpdate: z.ZodType = z.object({
  "desiredConfiguration": DesiredConfigurationUpdateUpdate.nullish(),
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

const Sku = z.looseObject({
  "name": z.string().describe("Name of the SKU.").nullish(),
  "tier": z.string().describe("Pricing tier of the SKU.").nullish(),
});

const ChangeTrackingConfiguration = z.looseObject({
  "logAnalyticsWorkspaceId": z.string().describe(
    "Log analytics workspace resource ID used by the service.",
  ).nullish(),
});

const AzureMonitorConfiguration = z.looseObject({
  "azureMonitorWorkspaceId": z.string().describe(
    "Azure monitor workspace resource ID used by the service.",
  ).nullish(),
});

const DesiredConfiguration = z.looseObject({
  "changeTrackingAndInventory": ChangeTrackingConfiguration.describe(
    "Configuration for the Change Tracking and Inventory service.",
  ).nullish(),
  "azureMonitorInsights": AzureMonitorConfiguration.describe(
    "Configuration for the Azure Monitor Insights service.",
  ).nullish(),
  "userAssignedManagedIdentityId": z.string().describe(
    "User assigned Managed Identity used to perform operations on machines managed by Ops360.",
  ).nullish(),
  "defenderForServers": z.string().describe(
    "Desired enablement state of the Defender For Servers service.",
  ).nullish(),
  "defenderCspm": z.string().describe(
    "Desired enablement state of the Defender Cloud Security Posture Management (CSPM) service.",
  ).nullish(),
});

const ErrorDetails = z.looseObject({
  "code": z.string().describe("Error code.").nullish(),
  "message": z.string().describe("Detailed error message.").nullish(),
});

const ChangeTrackingInformation = z.looseObject({
  "dcrId": z.string().describe(
    "ID of Data Collection Rule (DCR) associated with this service.",
  ).nullish(),
  "enablementStatus": z.string().describe(
    "Indicates whether the service is enabled.",
  ).nullish(),
  "errorDetails": ErrorDetails.describe(
    "Optional error message if the service is in Failed state.",
  ).nullish(),
});

const AzureMonitorInformation = z.looseObject({
  "dcrId": z.string().describe(
    "ID of Data Collection Rule (DCR) associated with this service.",
  ).nullish(),
  "enablementStatus": z.string().describe(
    "Indicates whether the service is enabled.",
  ).nullish(),
  "errorDetails": ErrorDetails.describe(
    "Optional error message if the service is in Failed state.",
  ).nullish(),
});

const UpdateManagerInformation = z.looseObject({
  "enablementStatus": z.string().describe(
    "Indicates whether the service is enabled.",
  ).nullish(),
  "errorDetails": ErrorDetails.describe(
    "Optional error message if the service is in Failed state.",
  ).nullish(),
});

const GuestConfigurationInformation = z.looseObject({
  "enablementStatus": z.string().describe(
    "Indicates whether the service is enabled.",
  ).nullish(),
  "errorDetails": ErrorDetails.describe(
    "Optional error message if the service is in Failed state.",
  ).nullish(),
});

const DefenderForServersInformation = z.looseObject({
  "enablementStatus": z.string().describe(
    "Indicates whether the service is enabled.",
  ).nullish(),
  "errorDetails": ErrorDetails.describe(
    "Optional error message if the service is in Failed state.",
  ).nullish(),
});

const DefenderCspmInformation = z.looseObject({
  "enablementStatus": z.string().describe(
    "Indicates whether the service is enabled.",
  ).nullish(),
  "errorDetails": ErrorDetails.describe(
    "Optional error message if the service is in Failed state.",
  ).nullish(),
});

const ServiceInformation = z.looseObject({
  "changeTrackingAndInventory": ChangeTrackingInformation.describe(
    "Change Tracking and Inventory service information.",
  ).nullish(),
  "azureMonitorInsights": AzureMonitorInformation.describe(
    "Azure Monitor Insights service information.",
  ).nullish(),
  "azureUpdateManager": UpdateManagerInformation.describe(
    "Azure Update Manager service information.",
  ).nullish(),
  "azurePolicyAndMachineConfiguration": GuestConfigurationInformation.describe(
    "Azure Policy and Machine Configuration service information.",
  ).nullish(),
  "defenderForServers": DefenderForServersInformation.describe(
    "Defender for Servers service information.",
  ).nullish(),
  "defenderCspm": DefenderCspmInformation.describe(
    "Defender for Cloud's Cloud security posture management (CSPM) service information.",
  ).nullish(),
});

const PolicyAssignmentProperties = z.looseObject({
  "policyInitiativeAssignmentId": z.string().describe(
    "Policy initiative assignment ID.",
  ).nullish(),
});

const ManagedOpsProperties = z.looseObject({
  "sku": Sku.describe("Product plan details of this resource.").nullish(),
  "provisioningState": z.string().describe(
    "Provisioning state of the resource.",
  ).nullish(),
  "desiredConfiguration": DesiredConfiguration.describe(
    "Desired configuration input by the user.",
  ).nullish(),
  "services": ServiceInformation.describe(
    "Services provisioned by this resource.",
  ).nullish(),
  "policyAssignmentProperties": PolicyAssignmentProperties.describe(
    "Policy assignments created for managing services.",
  ).nullish(),
});

const ManagedOp = z.looseObject({
  "id": z.string().describe(
    'Fully qualified resource ID for the resource. E.g. "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}"',
  ).nullish(),
  "name": z.string().describe("The name of the resource").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": ManagedOpsProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": ManagedOpsPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": ManagedOpUpdatePropertiesUpdate.nullish(),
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
  "name": z.string().describe(
    "Name of the managed-op (path parameter managedOpsName).",
  ).optional(),
  "properties": z.object({
    "sku": SkuInput.describe(
      "Product plan details of this resource. Set at create; cannot change.",
    ).nullish(),
    "desiredConfiguration": z.object({
      "changeTrackingAndInventory": ChangeTrackingConfigurationInput.describe(
        "Configuration for the Change Tracking and Inventory service. Set at create; cannot change.",
      ).nullish(),
      "azureMonitorInsights": AzureMonitorConfigurationInput.describe(
        "Configuration for the Azure Monitor Insights service. Set at create; cannot change.",
      ).nullish(),
      "userAssignedManagedIdentityId": z.string().describe(
        "User assigned Managed Identity used to perform operations on machines managed by Ops360. Set at create; cannot change.",
      ).nullish(),
      "defenderForServers": z.string().describe(
        "Desired enablement state of the Defender For Servers service. Known values: Enable, Disable.",
      ).nullish(),
      "defenderCspm": z.string().describe(
        "Desired enablement state of the Defender Cloud Security Posture Management (CSPM) service. Known values: Enable, Disable.",
      ).nullish(),
    }).describe("Desired configuration input by the user.").nullish(),
  }).describe("The resource-specific properties for this resource.").nullish(),
});

/** Swamp extension model for Microsoft.ManagedOps/managedOps. Registered at `@swamp/azure/managedops/managed-op`. */
export const model = {
  type: "@swamp/azure/managedops/managed-op",
  version: "2026.12.17.1",
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description: "Microsoft.ManagedOps/managedOps as last read from Azure",
      schema: ManagedOp,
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
      description: "A managed-op found by list, named from its ARM ID",
      schema: ManagedOp,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the managed-op, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets the information of the ManagedOps instance.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the managed-op is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Updates the ManagedOps instance with the supplied fields.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes the ManagedOps instance.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List managed-op resources; each is stored as an item named from its ARM ID. Operations: list.",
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
