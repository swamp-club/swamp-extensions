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

// Auto-generated extension model for @swamp/azure/guestconfiguration/guest-configuration-assignment
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.GuestConfiguration/guestConfigurationAssignments.
 *
 * Get information about a guest configuration assignment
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
  runAction,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/virtualMachines/{vmName}/providers/Microsoft.GuestConfiguration/guestConfigurationAssignments/{guestConfigurationAssignmentName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-04-05",
      "2022-01-25",
      "2021-01-25",
      "2020-06-25",
      "2018-11-20",
      "2018-06-30-preview",
      "2018-01-20-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/virtualMachines/{vmName}/providers/Microsoft.GuestConfiguration/guestConfigurationAssignments/{guestConfigurationAssignmentName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-04-05",
      "2022-01-25",
      "2021-01-25",
      "2020-06-25",
      "2018-11-20",
      "2018-06-30-preview",
      "2018-01-20-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/virtualMachines/{vmName}/providers/Microsoft.GuestConfiguration/guestConfigurationAssignments/{guestConfigurationAssignmentName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2024-04-05",
      "2022-01-25",
      "2021-01-25",
      "2020-06-25",
      "2018-11-20",
      "2018-06-30-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/virtualMachines/{vmName}/providers/Microsoft.GuestConfiguration/guestConfigurationAssignments",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-04-05",
      "2022-01-25",
      "2021-01-25",
      "2020-06-25",
      "2018-11-20",
      "2018-06-30-preview",
    ],
  },
  "guestConfigurationAssignmentReportsList": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/virtualMachines/{vmName}/providers/Microsoft.GuestConfiguration/guestConfigurationAssignments/{guestConfigurationAssignmentName}/reports",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-04-05",
      "2022-01-25",
      "2021-01-25",
      "2020-06-25",
      "2018-11-20",
      "2018-06-30-preview",
      "2018-01-20-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.GuestConfiguration",
    "resourceType": "guestConfigurationAssignments",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/virtualMachines/{vmName}/providers/Microsoft.GuestConfiguration/guestConfigurationAssignments/{guestConfigurationAssignmentName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "vmName": "vmName",
      "guestConfigurationAssignmentName": "name",
    },
    "knownApiVersions": [
      "2024-04-05",
      "2022-01-25",
      "2021-01-25",
      "2020-06-25",
      "2018-11-20",
      "2018-06-30-preview",
      "2018-01-20-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2018-11-20",
        null,
      ],
      [
        "location",
        "2018-11-20",
        null,
      ],
      [
        "properties",
        "2018-11-20",
        null,
      ],
      [
        "properties.guestConfiguration",
        "2018-11-20",
        null,
      ],
      [
        "properties.guestConfiguration.kind",
        "2018-11-20",
        null,
      ],
      [
        "properties.guestConfiguration.name",
        "2018-11-20",
        null,
      ],
      [
        "properties.guestConfiguration.version",
        "2018-11-20",
        null,
      ],
      [
        "properties.guestConfiguration.contentUri",
        "2018-11-20",
        null,
      ],
      [
        "properties.guestConfiguration.contentHash",
        "2018-11-20",
        null,
      ],
      [
        "properties.guestConfiguration.contentManagedIdentity",
        "2024-04-05",
        null,
      ],
      [
        "properties.guestConfiguration.assignmentType",
        "2018-11-20",
        null,
      ],
      [
        "properties.guestConfiguration.configurationParameter",
        "2018-11-20",
        null,
      ],
      [
        "properties.guestConfiguration.configurationParameter[].name",
        "2018-11-20",
        null,
      ],
      [
        "properties.guestConfiguration.configurationParameter[].value",
        "2018-11-20",
        null,
      ],
      [
        "properties.guestConfiguration.configurationProtectedParameter",
        "2018-11-20",
        null,
      ],
      [
        "properties.guestConfiguration.configurationProtectedParameter[].name",
        "2018-11-20",
        null,
      ],
      [
        "properties.guestConfiguration.configurationProtectedParameter[].value",
        "2018-11-20",
        null,
      ],
      [
        "properties.latestAssignmentReport",
        "2020-06-25",
        null,
      ],
      [
        "properties.latestAssignmentReport.assignment",
        "2020-06-25",
        null,
      ],
      [
        "properties.latestAssignmentReport.assignment.configuration",
        "2020-06-25",
        null,
      ],
      [
        "properties.latestAssignmentReport.vm",
        "2020-06-25",
        null,
      ],
      [
        "properties.latestAssignmentReport.resources",
        "2020-06-25",
        null,
      ],
      [
        "properties.latestAssignmentReport.resources[].reasons",
        "2020-06-25",
        null,
      ],
      [
        "properties.context",
        "2018-11-20",
        null,
      ],
      [
        "properties.vmssVMList",
        "2018-11-20",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const ConfigurationParameterInput = z.object({
  "name": z.string().describe("Name of the configuration parameter.").nullish(),
  "value": z.string().describe("Value of the configuration parameter.")
    .nullish(),
});

const GuestConfigurationNavigationInput = z.object({
  "kind": z.string().describe(
    "Kind of the guest configuration. For example:DSC Known values: DSC.",
  ).nullish(),
  "name": z.string().describe("Name of the guest configuration.").nullish(),
  "version": z.string().describe("Version of the guest configuration.")
    .nullish(),
  "contentUri": z.string().describe(
    "Uri of the storage where guest configuration package is uploaded.",
  ).nullish(),
  "contentHash": z.string().describe(
    "Combined hash of the guest configuration package and configuration parameters.",
  ).nullish(),
  "contentManagedIdentity": z.string().describe(
    "Managed identity with storage access of the guest configuration package and configuration parameters.",
  ).nullish(),
  "assignmentType": z.string().describe(
    "Specifies the assignment type and execution of the configuration. Possible values are Audit, DeployAndAutoCorrect, ApplyAndAutoCorrect and ApplyAndMonitor. Known values: Audit, DeployAndAutoCorrect, ApplyAndAutoCorrect, ApplyAndMonitor.",
  ).nullish(),
  "configurationParameter": z.array(ConfigurationParameterInput).describe(
    "The configuration parameters for the guest configuration.",
  ).nullish(),
  "configurationProtectedParameter": z.array(ConfigurationParameterInput)
    .describe(
      "The protected configuration parameters for the guest configuration.",
    ).nullish(),
});

const ConfigurationInfoInput = z.object({});

const AssignmentInfoInput = z.object({
  "configuration": ConfigurationInfoInput.describe(
    "Information about the configuration.",
  ).nullish(),
});

const VMInfoInput = z.object({});

const AssignmentReportResourceComplianceReasonInput = z.object({});

const AssignmentReportResourceInput = z.object({
  "reasons": z.array(AssignmentReportResourceComplianceReasonInput).describe(
    "Compliance reason and reason code for a resource.",
  ).nullish(),
});

const AssignmentReportInput = z.object({
  "assignment": AssignmentInfoInput.describe(
    "Configuration details of the guest configuration assignment.",
  ).nullish(),
  "vm": VMInfoInput.describe("Information about the VM.").nullish(),
  "resources": z.array(AssignmentReportResourceInput).describe(
    "The list of resources for which guest configuration assignment compliance is checked.",
  ).nullish(),
});

const VMSSVMInfoInput = z.object({});

const GuestConfigurationAssignmentPropertiesInput = z.object({
  "guestConfiguration": GuestConfigurationNavigationInput.describe(
    "The guest configuration to assign.",
  ).nullish(),
  "latestAssignmentReport": AssignmentReportInput.describe(
    "Last reported guest configuration assignment report.",
  ).nullish(),
  "context": z.string().describe(
    "The source which initiated the guest configuration assignment. Ex: Azure Policy",
  ).nullish(),
  "vmssVMList": z.array(VMSSVMInfoInput).describe(
    "The list of VM Compliance data for VMSS",
  ).nullish(),
});

const ConfigurationParameterCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "value": z.string().nullish(),
});

const GuestConfigurationNavigationCreate: z.ZodType = z.object({
  "kind": z.string().nullish(),
  "name": z.string().nullish(),
  "version": z.string().nullish(),
  "contentUri": z.string().nullish(),
  "contentHash": z.string().nullish(),
  "contentManagedIdentity": z.string().nullish(),
  "assignmentType": z.string().nullish(),
  "configurationParameter": z.array(ConfigurationParameterCreate).nullish(),
  "configurationProtectedParameter": z.array(ConfigurationParameterCreate)
    .nullish(),
});

const ConfigurationInfoCreate: z.ZodType = z.object({});

const AssignmentInfoCreate: z.ZodType = z.object({
  "configuration": ConfigurationInfoCreate.nullish(),
});

const VMInfoCreate: z.ZodType = z.object({});

const AssignmentReportResourceComplianceReasonCreate: z.ZodType = z.object({});

const AssignmentReportResourceCreate: z.ZodType = z.object({
  "reasons": z.array(AssignmentReportResourceComplianceReasonCreate).nullish(),
});

const AssignmentReportCreate: z.ZodType = z.object({
  "assignment": AssignmentInfoCreate.nullish(),
  "vm": VMInfoCreate.nullish(),
  "resources": z.array(AssignmentReportResourceCreate).nullish(),
});

const VMSSVMInfoCreate: z.ZodType = z.object({});

const GuestConfigurationAssignmentPropertiesCreate: z.ZodType = z.object({
  "guestConfiguration": GuestConfigurationNavigationCreate.nullish(),
  "latestAssignmentReport": AssignmentReportCreate.nullish(),
  "context": z.string().nullish(),
  "vmssVMList": z.array(VMSSVMInfoCreate).nullish(),
});

const ConfigurationParameter = z.looseObject({
  "name": z.string().describe("Name of the configuration parameter.").nullish(),
  "value": z.string().describe("Value of the configuration parameter.")
    .nullish(),
});

const ConfigurationSetting = z.looseObject({
  "configurationMode": z.string().describe(
    "Specifies how the LCM(Local Configuration Manager) actually applies the configuration to the target nodes. Possible values are ApplyOnly, ApplyAndMonitor, and ApplyAndAutoCorrect.",
  ).nullish(),
  "allowModuleOverwrite": z.boolean().describe(
    "If true - new configurations downloaded from the pull service are allowed to overwrite the old ones on the target node. Otherwise, false",
  ).nullish(),
  "actionAfterReboot": z.string().describe(
    "Specifies what happens after a reboot during the application of a configuration. The possible values are ContinueConfiguration and StopConfiguration",
  ).nullish(),
  "refreshFrequencyMins": z.number().describe(
    "The time interval, in minutes, at which the LCM checks a pull service to get updated configurations. This value is ignored if the LCM is not configured in pull mode. The default value is 30.",
  ).nullish(),
  "rebootIfNeeded": z.boolean().describe(
    "Set this to true to automatically reboot the node after a configuration that requires reboot is applied. Otherwise, you will have to manually reboot the node for any configuration that requires it. The default value is false. To use this setting when a reboot condition is enacted by something other than DSC (such as Windows Installer), combine this setting with the xPendingReboot module.",
  ).nullish(),
  "configurationModeFrequencyMins": z.number().describe(
    "How often, in minutes, the current configuration is checked and applied. This property is ignored if the ConfigurationMode property is set to ApplyOnly. The default value is 15.",
  ).nullish(),
});

const GuestConfigurationNavigation = z.looseObject({
  "kind": z.string().describe(
    "Kind of the guest configuration. For example:DSC",
  ).nullish(),
  "name": z.string().describe("Name of the guest configuration.").nullish(),
  "version": z.string().describe("Version of the guest configuration.")
    .nullish(),
  "contentUri": z.string().describe(
    "Uri of the storage where guest configuration package is uploaded.",
  ).nullish(),
  "contentHash": z.string().describe(
    "Combined hash of the guest configuration package and configuration parameters.",
  ).nullish(),
  "contentManagedIdentity": z.string().describe(
    "Managed identity with storage access of the guest configuration package and configuration parameters.",
  ).nullish(),
  "assignmentType": z.string().describe(
    "Specifies the assignment type and execution of the configuration. Possible values are Audit, DeployAndAutoCorrect, ApplyAndAutoCorrect and ApplyAndMonitor.",
  ).nullish(),
  "assignmentSource": z.string().describe(
    "Specifies the origin of the configuration.",
  ).nullish(),
  "contentType": z.string().describe(
    "Specifies the content type of the configuration. Possible values could be Builtin or Custom.",
  ).nullish(),
  "configurationParameter": z.array(ConfigurationParameter).describe(
    "The configuration parameters for the guest configuration.",
  ).nullish(),
  "configurationProtectedParameter": z.array(ConfigurationParameter).describe(
    "The protected configuration parameters for the guest configuration.",
  ).nullish(),
  "configurationSetting": ConfigurationSetting.describe(
    "The configuration setting for the guest configuration.",
  ).nullish(),
});

const ConfigurationInfo = z.looseObject({
  "name": z.string().describe("Name of the configuration.").nullish(),
  "version": z.string().describe("Version of the configuration.").nullish(),
});

const AssignmentInfo = z.looseObject({
  "name": z.string().describe("Name of the guest configuration assignment.")
    .nullish(),
  "configuration": ConfigurationInfo.describe(
    "Information about the configuration.",
  ).nullish(),
});

const VMInfo = z.looseObject({
  "id": z.string().describe("Azure resource Id of the VM.").nullish(),
  "uuid": z.string().describe("UUID(Universally Unique Identifier) of the VM.")
    .nullish(),
});

const AssignmentReportResourceComplianceReason = z.looseObject({
  "phrase": z.string().describe(
    "Reason for the compliance of the guest configuration assignment resource.",
  ).nullish(),
  "code": z.string().describe(
    "Code for the compliance of the guest configuration assignment resource.",
  ).nullish(),
});

const AssignmentReportResource = z.looseObject({
  "complianceStatus": z.string().describe(
    "A value indicating compliance status of the machine for the assigned guest configuration.",
  ).nullish(),
  "resourceId": z.string().describe(
    "Name of the guest configuration assignment resource setting.",
  ).nullish(),
  "reasons": z.array(AssignmentReportResourceComplianceReason).describe(
    "Compliance reason and reason code for a resource.",
  ).nullish(),
  "properties": z.unknown().describe(
    "Properties of a guest configuration assignment resource.",
  ).nullish(),
});

const AssignmentReport = z.looseObject({
  "id": z.string().describe(
    "ARM resource id of the report for the guest configuration assignment.",
  ).nullish(),
  "reportId": z.string().describe(
    "GUID that identifies the guest configuration assignment report under a subscription, resource group.",
  ).nullish(),
  "assignment": AssignmentInfo.describe(
    "Configuration details of the guest configuration assignment.",
  ).nullish(),
  "vm": VMInfo.describe("Information about the VM.").nullish(),
  "startTime": z.string().describe(
    "Start date and time of the guest configuration assignment compliance status check.",
  ).nullish(),
  "endTime": z.string().describe(
    "End date and time of the guest configuration assignment compliance status check.",
  ).nullish(),
  "complianceStatus": z.string().describe(
    "A value indicating compliance status of the machine for the assigned guest configuration.",
  ).nullish(),
  "operationType": z.string().describe("Type of report, Consistency or Initial")
    .nullish(),
  "resources": z.array(AssignmentReportResource).describe(
    "The list of resources for which guest configuration assignment compliance is checked.",
  ).nullish(),
});

const VMSSVMInfo = z.looseObject({
  "vmId": z.string().describe("UUID of the VM.").nullish(),
  "vmResourceId": z.string().describe("Azure resource Id of the VM.").nullish(),
  "complianceStatus": z.string().describe(
    "A value indicating compliance status of the machine for the assigned guest configuration.",
  ).nullish(),
  "latestReportId": z.string().describe(
    "Id of the latest report for the guest configuration assignment.",
  ).nullish(),
  "lastComplianceChecked": z.string().describe(
    "Date and time when last compliance status was checked.",
  ).nullish(),
});

const GuestConfigurationAssignmentProperties = z.looseObject({
  "targetResourceId": z.string().describe("VM resource Id.").nullish(),
  "guestConfiguration": GuestConfigurationNavigation.describe(
    "The guest configuration to assign.",
  ).nullish(),
  "complianceStatus": z.string().describe(
    "A value indicating compliance status of the machine for the assigned guest configuration.",
  ).nullish(),
  "lastComplianceStatusChecked": z.string().describe(
    "Date and time when last compliance status was checked.",
  ).nullish(),
  "latestReportId": z.string().describe(
    "Id of the latest report for the guest configuration assignment.",
  ).nullish(),
  "parameterHash": z.string().describe(
    "parameter hash for the guest configuration assignment.",
  ).nullish(),
  "latestAssignmentReport": AssignmentReport.describe(
    "Last reported guest configuration assignment report.",
  ).nullish(),
  "context": z.string().describe(
    "The source which initiated the guest configuration assignment. Ex: Azure Policy",
  ).nullish(),
  "assignmentHash": z.string().describe(
    "Combined hash of the configuration package and parameters.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state, which only appears in the response.",
  ).nullish(),
  "resourceType": z.string().describe("Type of the resource - VMSS / VM")
    .nullish(),
  "vmssVMList": z.array(VMSSVMInfo).describe(
    "The list of VM Compliance data for VMSS",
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

const GuestConfigurationAssignment = z.looseObject({
  "id": z.string().describe(
    "ARM resource id of the guest configuration assignment.",
  ).nullish(),
  "name": z.string().describe("The guest configuration assignment name.")
    .nullish(),
  "location": z.string().describe("Region where the VM is located.").nullish(),
  "type": z.string().describe("The type of the resource.").nullish(),
  "properties": GuestConfigurationAssignmentProperties.describe(
    "Properties of the Guest configuration assignment.",
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "name": z.string().nullish(),
  "location": z.string().nullish(),
  "properties": GuestConfigurationAssignmentPropertiesCreate.nullish(),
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
  "resourceGroupName": z.string().describe("Path parameter resourceGroupName.")
    .optional(),
  "vmName": z.string().describe("Path parameter vmName.").optional(),
  "name": z.string().describe(
    "Name of the guest-configuration-assignment (path parameter guestConfigurationAssignmentName).",
  ).optional(),
  "location": z.string().describe("Region where the VM is located.").nullish(),
  "properties": GuestConfigurationAssignmentPropertiesInput.describe(
    "Properties of the Guest configuration assignment.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.GuestConfiguration/guestConfigurationAssignments. Registered at `@swamp/azure/guestconfiguration/guest-configuration-assignment`. */
export const model = {
  type: "@swamp/azure/guestconfiguration/guest-configuration-assignment",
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
      description: "Methods added: guestConfigurationAssignmentReportsList",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.21.3",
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
        "Microsoft.GuestConfiguration/guestConfigurationAssignments as last read from Azure",
      schema: GuestConfigurationAssignment,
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
        "A guest-configuration-assignment found by list, named from its ARM ID",
      schema: GuestConfigurationAssignment,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the guest-configuration-assignment, or converge it to the definition (PUT is idempotent).",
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
      description: "Get information about a guest configuration assignment",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the guest-configuration-assignment is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Delete a guest configuration assignment",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List guest-configuration-assignment resources; each is stored as an item named from its ARM ID. Operations: list.",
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
    "guestConfigurationAssignmentReportsList": {
      description:
        "List all reports for the guest configuration assignment, latest report first.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["guestConfigurationAssignmentReportsList"],
          "guestConfigurationAssignmentReportsList",
          args,
          false,
        ),
    },
  },
};
