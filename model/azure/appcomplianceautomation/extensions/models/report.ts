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

// Auto-generated extension model for @swamp/azure/appcomplianceautomation/report
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.AppComplianceAutomation/reports.
 *
 * A class represent an AppComplianceAutomation report resource.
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
    "path": "/providers/Microsoft.AppComplianceAutomation/reports/{reportName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-06-27",
      "2022-11-16-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path": "/providers/Microsoft.AppComplianceAutomation/reports/{reportName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-06-27",
      "2022-11-16-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path": "/providers/Microsoft.AppComplianceAutomation/reports/{reportName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-06-27",
      "2022-11-16-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path": "/providers/Microsoft.AppComplianceAutomation/reports/{reportName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2024-06-27",
      "2022-11-16-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path": "/providers/Microsoft.AppComplianceAutomation/reports",
    "lro": false,
    "query": [
      {
        "arg": "$skipToken",
        "wire": "$skipToken",
      },
      {
        "arg": "$top",
        "wire": "$top",
      },
      {
        "arg": "$select",
        "wire": "$select",
      },
      {
        "arg": "$filter",
        "wire": "$filter",
      },
      {
        "arg": "$orderby",
        "wire": "$orderby",
      },
      {
        "arg": "offerGuid",
        "wire": "offerGuid",
      },
      {
        "arg": "reportCreatorTenantId",
        "wire": "reportCreatorTenantId",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-06-27",
      "2022-11-16-preview",
    ],
  },
  "syncCertRecord": {
    "verb": "POST",
    "path":
      "/providers/Microsoft.AppComplianceAutomation/reports/{reportName}/syncCertRecord",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "certRecord",
        "wire": "certRecord",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-06-27",
    ],
  },
  "checkNameAvailability": {
    "verb": "POST",
    "path":
      "/providers/Microsoft.AppComplianceAutomation/reports/{reportName}/checkNameAvailability",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "nameArg",
        "wire": "name",
      },
      {
        "arg": "type",
        "wire": "type",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-06-27",
    ],
  },
  "fix": {
    "verb": "POST",
    "path":
      "/providers/Microsoft.AppComplianceAutomation/reports/{reportName}/fix",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-06-27",
    ],
  },
  "getScopingQuestions": {
    "verb": "POST",
    "path":
      "/providers/Microsoft.AppComplianceAutomation/reports/{reportName}/getScopingQuestions",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-06-27",
    ],
  },
  "verify": {
    "verb": "POST",
    "path":
      "/providers/Microsoft.AppComplianceAutomation/reports/{reportName}/verify",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-06-27",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.AppComplianceAutomation",
    "resourceType": "reports",
    "instancePath":
      "/providers/Microsoft.AppComplianceAutomation/reports/{reportName}",
    "pathParams": {
      "reportName": "name",
    },
    "knownApiVersions": [
      "2024-06-27",
      "2022-11-16-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2024-06-27",
        null,
      ],
      [
        "properties",
        "2024-06-27",
        null,
      ],
      [
        "properties.triggerTime",
        "2024-06-27",
        null,
      ],
      [
        "properties.timeZone",
        "2024-06-27",
        null,
      ],
      [
        "properties.resources",
        "2024-06-27",
        null,
      ],
      [
        "properties.resources[].resourceId",
        "2024-06-27",
        null,
      ],
      [
        "properties.resources[].resourceType",
        "2024-06-27",
        null,
      ],
      [
        "properties.resources[].resourceKind",
        "2024-06-27",
        null,
      ],
      [
        "properties.resources[].resourceOrigin",
        "2024-06-27",
        null,
      ],
      [
        "properties.resources[].accountId",
        "2024-06-27",
        null,
      ],
      [
        "properties.offerGuid",
        "2024-06-27",
        null,
      ],
      [
        "properties.storageInfo",
        "2024-06-27",
        null,
      ],
      [
        "properties.storageInfo.subscriptionId",
        "2024-06-27",
        null,
      ],
      [
        "properties.storageInfo.resourceGroup",
        "2024-06-27",
        null,
      ],
      [
        "properties.storageInfo.accountName",
        "2024-06-27",
        null,
      ],
      [
        "properties.storageInfo.location",
        "2024-06-27",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const ResourceMetadataInput = z.object({
  "resourceId": z.string().describe(
    'Resource Id - e.g. "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/rg1/providers/Microsoft.Compute/virtualMachines/vm1".',
  ),
  "resourceType": z.string().describe(
    'Resource type. e.g. "Microsoft.Compute/virtualMachines"',
  ).nullish(),
  "resourceKind": z.string().describe("Resource kind.").nullish(),
  "resourceOrigin": z.string().describe(
    "Resource Origin. Known values: Azure, AWS, GCP.",
  ).nullish(),
  "accountId": z.string().describe(
    "Account Id. For example - the AWS account id.",
  ).nullish(),
});

const StorageInfoInput = z.object({
  "subscriptionId": z.string().describe(
    "The subscription id which 'bring your own storage' account belongs to",
  ).nullish(),
  "resourceGroup": z.string().describe(
    "The resourceGroup which 'bring your own storage' account belongs to",
  ).nullish(),
  "accountName": z.string().describe("'bring your own storage' account name")
    .nullish(),
  "location": z.string().describe(
    "The region of 'bring your own storage' account",
  ).nullish(),
});

const ResourceMetadataCreate: z.ZodType = z.object({
  "resourceId": z.string().nullish(),
  "resourceType": z.string().nullish(),
  "resourceKind": z.string().nullish(),
  "resourceOrigin": z.string().nullish(),
  "accountId": z.string().nullish(),
});

const StorageInfoCreate: z.ZodType = z.object({
  "subscriptionId": z.string().nullish(),
  "resourceGroup": z.string().nullish(),
  "accountName": z.string().nullish(),
  "location": z.string().nullish(),
});

const ReportPropertiesCreate: z.ZodType = z.object({
  "triggerTime": z.string().nullish(),
  "timeZone": z.string().nullish(),
  "resources": z.array(ResourceMetadataCreate).nullish(),
  "offerGuid": z.string().nullish(),
  "storageInfo": StorageInfoCreate.nullish(),
});

const ResourceMetadataUpdate: z.ZodType = z.object({
  "resourceId": z.string().nullish(),
  "resourceType": z.string().nullish(),
  "resourceKind": z.string().nullish(),
  "resourceOrigin": z.string().nullish(),
  "accountId": z.string().nullish(),
});

const StorageInfoUpdate: z.ZodType = z.object({
  "subscriptionId": z.string().nullish(),
  "resourceGroup": z.string().nullish(),
  "accountName": z.string().nullish(),
  "location": z.string().nullish(),
});

const ReportPatchPropertiesUpdate: z.ZodType = z.object({
  "triggerTime": z.string().nullish(),
  "timeZone": z.string().nullish(),
  "resources": z.array(ResourceMetadataUpdate).nullish(),
  "offerGuid": z.string().nullish(),
  "storageInfo": StorageInfoUpdate.nullish(),
});

const ControlSyncRecordInput = z.object({
  "controlId": z.string().describe(
    'The Id of the control. e.g. "Operational_Security_10"',
  ).nullish(),
  "controlStatus": z.string().describe(
    "Control status synchronized from app compliance.",
  ).nullish(),
});

const CertSyncRecordInput = z.object({
  "offerGuid": z.string().describe(
    "The offerGuid which mapping to the reports.",
  ).nullish(),
  "certificationStatus": z.string().describe(
    "Indicates the status of certification process.",
  ).nullish(),
  "ingestionStatus": z.string().describe(
    "Indicates the status of compliance process.",
  ).nullish(),
  "controls": z.array(ControlSyncRecordInput).describe(
    "The control records list to be synchronized.",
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

const ResourceMetadata = z.looseObject({
  "resourceId": z.string().describe(
    'Resource Id - e.g. "/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/rg1/providers/Microsoft.Compute/virtualMachines/vm1".',
  ).nullish(),
  "resourceType": z.string().describe(
    'Resource type. e.g. "Microsoft.Compute/virtualMachines"',
  ).nullish(),
  "resourceKind": z.string().describe("Resource kind.").nullish(),
  "resourceOrigin": z.string().describe("Resource Origin.").nullish(),
  "accountId": z.string().describe(
    "Account Id. For example - the AWS account id.",
  ).nullish(),
});

const OverviewStatus = z.looseObject({
  "passedCount": z.number().int().describe("The count of all passed control.")
    .nullish(),
  "failedCount": z.number().int().describe("The count of all failed control.")
    .nullish(),
  "manualCount": z.number().int().describe("The count of all manual control.")
    .nullish(),
  "notApplicableCount": z.number().int().describe(
    "The count of all not applicable control.",
  ).nullish(),
  "pendingCount": z.number().int().describe(
    "The count of all pending for approval control.",
  ).nullish(),
});

const ReportComplianceStatus = z.looseObject({
  "m365": OverviewStatus.describe("The Microsoft 365 certification name.")
    .nullish(),
});

const StorageInfo = z.looseObject({
  "subscriptionId": z.string().describe(
    "The subscription id which 'bring your own storage' account belongs to",
  ).nullish(),
  "resourceGroup": z.string().describe(
    "The resourceGroup which 'bring your own storage' account belongs to",
  ).nullish(),
  "accountName": z.string().describe("'bring your own storage' account name")
    .nullish(),
  "location": z.string().describe(
    "The region of 'bring your own storage' account",
  ).nullish(),
});

const ControlSyncRecord = z.looseObject({
  "controlId": z.string().describe(
    'The Id of the control. e.g. "Operational_Security_10"',
  ).nullish(),
  "controlStatus": z.string().describe(
    "Control status synchronized from app compliance.",
  ).nullish(),
});

const CertSyncRecord = z.looseObject({
  "offerGuid": z.string().describe(
    "The offerGuid which mapping to the reports.",
  ).nullish(),
  "certificationStatus": z.string().describe(
    "Indicates the status of certification process.",
  ).nullish(),
  "ingestionStatus": z.string().describe(
    "Indicates the status of compliance process.",
  ).nullish(),
  "controls": z.array(ControlSyncRecord).describe(
    "The control records list to be synchronized.",
  ).nullish(),
});

const ReportProperties = z.looseObject({
  "triggerTime": z.string().describe("Report collection trigger time.")
    .nullish(),
  "timeZone": z.string().describe(
    'Report collection trigger time\'s time zone, the available list can be obtained by executing "Get-TimeZone -ListAvailable" in PowerShell.\nAn example of valid timezone id is "Pacific Standard Time".',
  ).nullish(),
  "resources": z.array(ResourceMetadata).describe("List of resource data.")
    .nullish(),
  "status": z.string().describe("Report status.").nullish(),
  "errors": z.array(z.string()).describe("List of report error codes.")
    .nullish(),
  "tenantId": z.string().describe("Report's tenant id.").nullish(),
  "offerGuid": z.string().describe(
    'A list of comma-separated offerGuids indicates a series of offerGuids that map to the report. For example, "00000000-0000-0000-0000-000000000001,00000000-0000-0000-0000-000000000002" and "00000000-0000-0000-0000-000000000003".',
  ).nullish(),
  "nextTriggerTime": z.string().describe("Report next collection trigger time.")
    .nullish(),
  "lastTriggerTime": z.string().describe("Report last collection trigger time.")
    .nullish(),
  "subscriptions": z.array(z.string()).describe("List of subscription Ids.")
    .nullish(),
  "complianceStatus": ReportComplianceStatus.describe(
    "Report compliance status.",
  ).nullish(),
  "storageInfo": StorageInfo.describe(
    "The information of 'bring your own storage' binding to the report",
  ).nullish(),
  "certRecords": z.array(CertSyncRecord).describe(
    "List of synchronized certification records.",
  ).nullish(),
  "provisioningState": z.string().describe("Azure lifecycle management")
    .nullish(),
});

const ReportResource = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Report Name.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": ReportProperties.describe("Report property.").nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": ReportPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": ReportPatchPropertiesUpdate.nullish(),
});

const REQUIRED: string[] = ["properties"];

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
  "name": z.string().describe("Name of the report (path parameter reportName).")
    .optional(),
  "properties": z.object({
    "triggerTime": z.string().describe("Report collection trigger time.")
      .nullish(),
    "timeZone": z.string().describe(
      'Report collection trigger time\'s time zone, the available list can be obtained by executing "Get-TimeZone -ListAvailable" in PowerShell.\nAn example of valid timezone id is "Pacific Standard Time".',
    ).nullish(),
    "resources": z.array(ResourceMetadataInput).describe(
      "List of resource data.",
    ).nullish(),
    "offerGuid": z.string().describe(
      'A list of comma-separated offerGuids indicates a series of offerGuids that map to the report. For example, "00000000-0000-0000-0000-000000000001,00000000-0000-0000-0000-000000000002" and "00000000-0000-0000-0000-000000000003".',
    ).nullish(),
    "storageInfo": StorageInfoInput.describe(
      "The information of 'bring your own storage' binding to the report",
    ).nullish(),
  }).describe("Report property.").nullish(),
});

/** Swamp extension model for Microsoft.AppComplianceAutomation/reports. Registered at `@swamp/azure/appcomplianceautomation/report`. */
export const model = {
  type: "@swamp/azure/appcomplianceautomation/report",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description: "Added: name, properties",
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
        "Microsoft.AppComplianceAutomation/reports as last read from Azure",
      schema: ReportResource,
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
      description: "A report found by list, named from its ARM ID",
      schema: ReportResource,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the report, or converge it to the definition (PUT is idempotent).",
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
      description: "Get the AppComplianceAutomation report and its properties.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the report is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update an exiting AppComplianceAutomation report.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete an AppComplianceAutomation report.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List report resources; each is stored as an item named from its ARM ID. Operations: list.",
      arguments: z.object({
        listOperation: z.enum(["list"]).default("list")
          .describe("Which list operation to call"),
        "$skipToken": z.string().describe("Skip over when retrieving results.")
          .optional(),
        "$top": z.number().int().describe(
          "Number of elements to return when retrieving results.",
        ).optional(),
        "$select": z.string().describe(
          "OData Select statement. Limits the properties on each entry to just those requested, e.g. ?$select=reportName,id.",
        ).optional(),
        "$filter": z.string().describe("The filter to apply on the operation.")
          .optional(),
        "$orderby": z.string().describe("OData order by query option.")
          .optional(),
        "offerGuid": z.string().describe(
          "The offerGuid which mapping to the reports.",
        ).optional(),
        "reportCreatorTenantId": z.string().describe(
          "The tenant id of the report creator.",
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
    "syncCertRecord": {
      description: "Synchronize attestation record from app compliance.",
      arguments: z.object({
        "certRecord": CertSyncRecordInput.describe(
          "certification record to be synchronized.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["syncCertRecord"],
          "syncCertRecord",
          args,
          true,
        ),
    },
    "checkNameAvailability": {
      description:
        "Checks the report's nested resource name availability, e.g: Webhooks, Evidences, Snapshots.",
      arguments: z.object({
        "nameArg": z.string().describe(
          "The name of the resource for which availability needs to be checked.",
        ).nullish(),
        "type": z.string().describe("The resource type.").nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["checkNameAvailability"],
          "checkNameAvailability",
          args,
          true,
        ),
    },
    "fix": {
      description:
        "Fix the AppComplianceAutomation report error. e.g: App Compliance Automation Tool service unregistered, automation removed.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["fix"], "fix", args, true),
    },
    "getScopingQuestions": {
      description:
        "Fix the AppComplianceAutomation report error. e.g: App Compliance Automation Tool service unregistered, automation removed.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getScopingQuestions"],
          "getScopingQuestions",
          args,
          false,
        ),
    },
    "verify": {
      description: "Verify the AppComplianceAutomation report health status.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["verify"], "verify", args, true),
    },
  },
};
