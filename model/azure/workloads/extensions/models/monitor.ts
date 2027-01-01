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

// Auto-generated extension model for @swamp/azure/workloads/monitor
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Workloads/monitors.
 *
 * SAP monitor info on Azure (ARM properties and SAP monitor properties)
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Workloads/monitors/{monitorName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-02-01-preview",
      "2023-12-01-preview",
      "2023-10-01-preview",
      "2023-04-01",
      "2022-11-01-preview",
      "2021-12-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Workloads/monitors/{monitorName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-02-01-preview",
      "2023-12-01-preview",
      "2023-10-01-preview",
      "2023-04-01",
      "2022-11-01-preview",
      "2021-12-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Workloads/monitors/{monitorName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-02-01-preview",
      "2023-12-01-preview",
      "2023-10-01-preview",
      "2023-04-01",
      "2022-11-01-preview",
      "2021-12-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Workloads/monitors/{monitorName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2024-02-01-preview",
      "2023-12-01-preview",
      "2023-10-01-preview",
      "2023-04-01",
      "2022-11-01-preview",
      "2021-12-01-preview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Workloads/monitors",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-02-01-preview",
      "2023-12-01-preview",
      "2023-10-01-preview",
      "2023-04-01",
      "2022-11-01-preview",
      "2021-12-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Workloads/monitors",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-02-01-preview",
      "2023-12-01-preview",
      "2023-10-01-preview",
      "2023-04-01",
      "2022-11-01-preview",
      "2021-12-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Workloads",
    "resourceType": "monitors",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Workloads/monitors/{monitorName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "monitorName": "name",
    },
    "knownApiVersions": [
      "2024-02-01-preview",
      "2023-12-01-preview",
      "2023-10-01-preview",
      "2023-04-01",
      "2022-11-01-preview",
      "2021-12-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2023-12-01-preview",
        null,
      ],
      [
        "tags",
        "2023-04-01",
        null,
      ],
      [
        "location",
        "2023-04-01",
        null,
      ],
      [
        "properties",
        "2023-04-01",
        null,
      ],
      [
        "properties.appLocation",
        "2023-04-01",
        null,
      ],
      [
        "properties.routingPreference",
        "2023-04-01",
        null,
      ],
      [
        "properties.zoneRedundancyPreference",
        "2023-04-01",
        null,
      ],
      [
        "properties.managedResourceGroupConfiguration",
        "2023-04-01",
        null,
      ],
      [
        "properties.managedResourceGroupConfiguration.name",
        "2023-04-01",
        null,
      ],
      [
        "properties.logAnalyticsWorkspaceArmId",
        "2023-04-01",
        null,
      ],
      [
        "properties.monitorSubnet",
        "2023-04-01",
        null,
      ],
      [
        "properties.appServicePlanConfiguration",
        "2023-12-01-preview",
        null,
      ],
      [
        "properties.appServicePlanConfiguration.tier",
        "2023-12-01-preview",
        null,
      ],
      [
        "properties.appServicePlanConfiguration.capacity",
        "2023-12-01-preview",
        null,
      ],
      [
        "identity",
        "2023-04-01",
        null,
      ],
      [
        "identity.type",
        "2023-04-01",
        null,
      ],
      [
        "identity.userAssignedIdentities",
        "2023-04-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const ManagedResourceGroupConfigurationInput: z.ZodType = z.object({
  "name": z.string().describe("Managed resource group name").nullish(),
});

const AppServicePlanConfigurationInput: z.ZodType = z.object({
  "tier": z.string().describe(
    "The App Service plan tier. Known values: ElasticPremium, PremiumV3.",
  ).nullish(),
  "capacity": z.number().int().describe(
    "The number of workers in app service plan. If this is not set or set to 0, auto scale will be configured for the app service plan, otherwise, instance count is set to this number.",
  ).nullish(),
});

const MonitorPropertiesInput: z.ZodType = z.object({
  "appLocation": z.string().describe(
    "The SAP monitor resources will be deployed in the SAP monitoring region. The subnet region should be same as the SAP monitoring region.",
  ).nullish(),
  "routingPreference": z.string().describe(
    "Sets the routing preference of the SAP monitor. By default only RFC1918 traffic is routed to the customer VNET. Known values: Default, RouteAll.",
  ).nullish(),
  "zoneRedundancyPreference": z.string().describe(
    "Sets the preference for zone redundancy on resources created for the SAP monitor. By default resources will be created which do not support zone redundancy.",
  ).nullish(),
  "managedResourceGroupConfiguration": ManagedResourceGroupConfigurationInput
    .describe("Managed resource group configuration").nullish(),
  "logAnalyticsWorkspaceArmId": z.string().describe(
    "The ARM ID of the Log Analytics Workspace that is used for SAP monitoring.",
  ).nullish(),
  "monitorSubnet": z.string().describe(
    "The subnet which the SAP monitor will be deployed in",
  ).nullish(),
  "appServicePlanConfiguration": AppServicePlanConfigurationInput.describe(
    "App service plan configuration",
  ).nullish(),
});

const UserAssignedIdentityInput: z.ZodType = z.object({});

const ManagedServiceIdentityInput: z.ZodType = z.object({
  "type": z.string().describe(
    "The type of managed identity assigned to this resource. Known values: None, SystemAssigned, UserAssigned, SystemAssigned,UserAssigned, SystemAssigned, UserAssigned.",
  ),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityInput.nullable().nullable(),
  ).describe("The identities assigned to this resource by the user.").nullish(),
});

const ManagedResourceGroupConfigurationCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
});

const AppServicePlanConfigurationCreate: z.ZodType = z.object({
  "tier": z.string().nullish(),
  "capacity": z.number().int().nullish(),
});

const MonitorPropertiesCreate: z.ZodType = z.object({
  "appLocation": z.string().nullish(),
  "routingPreference": z.string().nullish(),
  "zoneRedundancyPreference": z.string().nullish(),
  "managedResourceGroupConfiguration": ManagedResourceGroupConfigurationCreate
    .nullish(),
  "logAnalyticsWorkspaceArmId": z.string().nullish(),
  "monitorSubnet": z.string().nullish(),
  "appServicePlanConfiguration": AppServicePlanConfigurationCreate.nullish(),
});

const UserAssignedIdentityCreate: z.ZodType = z.object({});

const ManagedServiceIdentityCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityCreate.nullable().nullable(),
  ).nullish(),
});

const UserAssignedIdentityUpdate: z.ZodType = z.object({});

const ManagedServiceIdentityUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityUpdate.nullable().nullable(),
  ).nullish(),
});

const SystemData: z.ZodType = z.looseObject({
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

const ErrorAdditionalInfo: z.ZodType = z.looseObject({
  "type": z.string().describe("The additional info type.").nullish(),
  "info": z.unknown().describe("The additional info.").nullish(),
});

const ErrorDetail: z.ZodType = z.looseObject({
  "code": z.string().describe("The error code.").nullish(),
  "message": z.string().describe("The error message.").nullish(),
  "target": z.string().describe("The error target.").nullish(),
  "details": z.array(z.lazy(() => ErrorDetail)).describe("The error details.")
    .nullish(),
  "additionalInfo": z.array(ErrorAdditionalInfo).describe(
    "The error additional info.",
  ).nullish(),
});

const ManagedResourceGroupConfiguration: z.ZodType = z.looseObject({
  "name": z.string().describe("Managed resource group name").nullish(),
});

const AppServicePlanConfiguration: z.ZodType = z.looseObject({
  "tier": z.string().describe("The App Service plan tier.").nullish(),
  "capacity": z.number().int().describe(
    "The number of workers in app service plan. If this is not set or set to 0, auto scale will be configured for the app service plan, otherwise, instance count is set to this number.",
  ).nullish(),
});

const MonitorProperties: z.ZodType = z.looseObject({
  "provisioningState": z.string().describe(
    "State of provisioning of the SAP monitor.",
  ).nullish(),
  "errors": ErrorDetail.describe("Defines the SAP monitor errors.").nullish(),
  "appLocation": z.string().describe(
    "The SAP monitor resources will be deployed in the SAP monitoring region. The subnet region should be same as the SAP monitoring region.",
  ).nullish(),
  "routingPreference": z.string().describe(
    "Sets the routing preference of the SAP monitor. By default only RFC1918 traffic is routed to the customer VNET.",
  ).nullish(),
  "zoneRedundancyPreference": z.string().describe(
    "Sets the preference for zone redundancy on resources created for the SAP monitor. By default resources will be created which do not support zone redundancy.",
  ).nullish(),
  "managedResourceGroupConfiguration": ManagedResourceGroupConfiguration
    .describe("Managed resource group configuration").nullish(),
  "logAnalyticsWorkspaceArmId": z.string().describe(
    "The ARM ID of the Log Analytics Workspace that is used for SAP monitoring.",
  ).nullish(),
  "monitorSubnet": z.string().describe(
    "The subnet which the SAP monitor will be deployed in",
  ).nullish(),
  "appServicePlanConfiguration": AppServicePlanConfiguration.describe(
    "App service plan configuration",
  ).nullish(),
  "msiArmId": z.string().describe(
    "The ARM ID of the MSI used for SAP monitoring.",
  ).nullish(),
  "storageAccountArmId": z.string().describe(
    "The ARM ID of the Storage account used for SAP monitoring.",
  ).nullish(),
});

const UserAssignedIdentity: z.ZodType = z.looseObject({
  "principalId": z.string().describe(
    "The principal ID of the assigned identity.",
  ).nullish(),
  "clientId": z.string().describe("The client ID of the assigned identity.")
    .nullish(),
});

const ManagedServiceIdentity: z.ZodType = z.looseObject({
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

const Monitor: z.ZodType = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Name of the SAP monitor resource.").nullish(),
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
  "properties": MonitorProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
  "identity": ManagedServiceIdentity.describe(
    "The managed service identities assigned to this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": MonitorPropertiesCreate.nullish(),
  "identity": ManagedServiceIdentityCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "identity": ManagedServiceIdentityUpdate.nullish(),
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
    "Name of the monitor (path parameter monitorName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": MonitorPropertiesInput.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
  "identity": ManagedServiceIdentityInput.describe(
    "The managed service identities assigned to this resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Workloads/monitors. Registered at `@swamp/azure/workloads/monitor`. */
export const model = {
  type: "@swamp/azure/workloads/monitor",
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
      description: "Microsoft.Workloads/monitors as last read from Azure",
      schema: Monitor,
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
      description: "A monitor found by list, named from its ARM ID",
      schema: Monitor,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the monitor, or converge it to the definition (PUT is idempotent).",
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
        "Gets properties of a SAP monitor for the specified subscription, resource group, and resource name.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the monitor is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "Patches the Tags field of a SAP monitor for the specified subscription, resource group, and SAP monitor name.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description:
        "Deletes a SAP monitor with the specified subscription, resource group, and SAP monitor name.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List monitor resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, list.",
      arguments: z.object({
        listOperation: z.enum(["listByResourceGroup", "list"]).default(
          "listByResourceGroup",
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
