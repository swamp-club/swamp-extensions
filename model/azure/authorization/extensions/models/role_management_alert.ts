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

// Auto-generated extension model for @swamp/azure/authorization/role-management-alert
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Authorization/roleManagementAlerts.
 *
 * The alert.
 *
 * One definition manages one resource; identity and desired state are global
 * arguments. The API version is chosen at run time from the target cloud.
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";
import {
  type BodySpec,
  listResources,
  type ModelContext,
  type OpDescriptor,
  patchResource,
  readState,
  type ResourceDescriptor,
  runAction,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "get": {
    "verb": "GET",
    "path":
      "/{scope}/providers/Microsoft.Authorization/roleManagementAlerts/{alertId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2022-08-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/{scope}/providers/Microsoft.Authorization/roleManagementAlerts/{alertId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2022-08-01-preview",
    ],
  },
  "list:listForScope": {
    "verb": "GET",
    "path": "/{scope}/providers/Microsoft.Authorization/roleManagementAlerts",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2022-08-01-preview",
    ],
  },
  "refresh": {
    "verb": "POST",
    "path":
      "/{scope}/providers/Microsoft.Authorization/roleManagementAlerts/{alertId}/refresh",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2022-08-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Authorization",
    "resourceType": "roleManagementAlerts",
    "instancePath":
      "/{scope}/providers/Microsoft.Authorization/roleManagementAlerts/{alertId}",
    "pathParams": {
      "scope": "scope",
      "alertId": "name",
    },
    "knownApiVersions": [
      "2022-08-01-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const AlertPropertiesInput = z.object({
  "isActive": z.boolean().describe(
    "False by default; true if the alert is active.",
  ).nullish(),
});

const AlertPropertiesUpdate: z.ZodType = z.object({
  "isActive": z.boolean().nullish(),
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

const AlertDefinitionProperties = z.looseObject({
  "displayName": z.string().describe("The alert display name.").nullish(),
  "scope": z.string().describe("The alert scope.").nullish(),
  "description": z.string().describe("The alert description.").nullish(),
  "severityLevel": z.string().describe("Severity level of the alert.")
    .nullish(),
  "securityImpact": z.string().describe("Security impact of the alert.")
    .nullish(),
  "mitigationSteps": z.string().describe("The methods to mitigate the alert.")
    .nullish(),
  "howToPrevent": z.string().describe("The ways to prevent the alert.")
    .nullish(),
  "isRemediatable": z.boolean().describe(
    "True if the alert can be remediated; false, otherwise.",
  ).nullish(),
  "isConfigurable": z.boolean().describe(
    "True if the alert configuration can be configured; false, otherwise.",
  ).nullish(),
});

const AlertDefinition = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the alert definition to get.")
    .nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": AlertDefinitionProperties.describe(
    "Alert definition properties.",
  ).nullish(),
});

const AlertIncidentProperties = z.looseObject({
  "alertIncidentType": z.string().describe("The alert incident type.")
    .nullish(),
});

const AlertIncident = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the alert incident to get.")
    .nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": AlertIncidentProperties.describe("Alert incident properties.")
    .nullish(),
});

const AlertConfigurationProperties = z.looseObject({
  "alertDefinitionId": z.string().describe("The alert definition ID.")
    .nullish(),
  "scope": z.string().describe("The alert scope.").nullish(),
  "isEnabled": z.boolean().describe(
    "True if the alert is enabled, false will disable the scanning for the specific alert.",
  ).nullish(),
  "alertConfigurationType": z.string().describe("The alert configuration type.")
    .nullish(),
  "alertDefinition": AlertDefinition.describe("The alert definition.")
    .nullish(),
});

const AlertConfiguration = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the alert configuration to get.")
    .nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": AlertConfigurationProperties.describe(
    "Alert configuration properties.",
  ).nullish(),
});

const AlertProperties = z.looseObject({
  "scope": z.string().describe("The alert scope.").nullish(),
  "isActive": z.boolean().describe(
    "False by default; true if the alert is active.",
  ).nullish(),
  "incidentCount": z.number().int().describe(
    "The number of generated incidents of the alert.",
  ).nullish(),
  "lastModifiedDateTime": z.string().describe(
    "The date time when the alert configuration was updated or new incidents were generated.",
  ).nullish(),
  "lastScannedDateTime": z.string().describe(
    "The date time when the alert was last scanned.",
  ).nullish(),
  "alertDefinition": AlertDefinition.describe("The alert definition.")
    .nullish(),
  "alertIncidents": z.array(AlertIncident).describe("The alert incidents.")
    .nullish(),
  "alertConfiguration": AlertConfiguration.describe("The alert configuration.")
    .nullish(),
});

const Alert = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the alert to get.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": AlertProperties.describe("Alert properties.").nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": AlertPropertiesUpdate.nullish(),
});

/** The PATCH body: the Update-visible fields of the global arguments. */
const UPDATE_BODY: BodySpec = { schema: UpdateBodySchema };

const GlobalArgsSchema = z.object({
  accessToken: z.string().meta({ sensitive: true }).describe(
    "ARM bearer token; overrides AZURE_ACCESS_TOKEN. Wire with a vault.get(...) expression.",
  ).optional(),
  endpoint: z.string().describe(
    "ARM endpoint; selects the cloud and so the API version. Defaults to AZURE_ARM_ENDPOINT, AZURE_RESOURCE_MANAGER_ENDPOINT, then https://management.azure.com.",
  ).optional(),
  "scope": z.string().describe(
    "Resource ID this role-management-alert applies to (path parameter scope).",
  ).optional(),
  "name": z.string().describe(
    "Name of the role-management-alert (path parameter alertId).",
  ).optional(),
  "properties": AlertPropertiesInput.describe("Alert properties.").nullish(),
});

/** Swamp extension model for Microsoft.Authorization/roleManagementAlerts. Registered at `@swamp/azure/authorization/role-management-alert`. */
export const model = {
  type: "@swamp/azure/authorization/role-management-alert",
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
        "Microsoft.Authorization/roleManagementAlerts as last read from Azure",
      schema: Alert,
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
        "A role-management-alert found by list, named from its ARM ID",
      schema: Alert,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description: "Get the specified alert.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the role-management-alert is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update an alert.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    list: {
      description:
        "List role-management-alert resources; each is stored as an item named from its ARM ID. Operations: listForScope.",
      arguments: z.object({
        listOperation: z.enum(["listForScope"]).default("listForScope")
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
    "refresh": {
      description: "Refresh an alert.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["refresh"], "refresh", args, true),
    },
  },
};
