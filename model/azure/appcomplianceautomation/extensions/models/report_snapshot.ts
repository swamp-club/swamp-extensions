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

// Auto-generated extension model for @swamp/azure/appcomplianceautomation/report-snapshot
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.AppComplianceAutomation/reports/snapshots.
 *
 * A class represent a AppComplianceAutomation snapshot resource.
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
  runAction,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "get": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.AppComplianceAutomation/reports/{reportName}/snapshots/{snapshotName}",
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
  "list:list": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.AppComplianceAutomation/reports/{reportName}/snapshots",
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
  "download": {
    "verb": "POST",
    "path":
      "/providers/Microsoft.AppComplianceAutomation/reports/{reportName}/snapshots/{snapshotName}/download",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "reportCreatorTenantId",
        "wire": "reportCreatorTenantId",
      },
      {
        "arg": "downloadType",
        "wire": "downloadType",
      },
      {
        "arg": "offerGuid",
        "wire": "offerGuid",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-06-27",
      "2022-11-16-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.AppComplianceAutomation",
    "resourceType": "reports/snapshots",
    "instancePath":
      "/providers/Microsoft.AppComplianceAutomation/reports/{reportName}/snapshots/{snapshotName}",
    "pathParams": {
      "reportName": "reportName",
      "snapshotName": "name",
    },
    "knownApiVersions": [
      "2024-06-27",
      "2022-11-16-preview",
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

const ResponsibilityResource = z.looseObject({
  "resourceId": z.string().describe("The Id of the resource.").nullish(),
  "accountId": z.string().describe("Account Id. For example - AWS account Id.")
    .nullish(),
  "resourceType": z.string().describe(
    'The type of the resource. e.g. "Microsoft.SignalRService/SignalR"',
  ).nullish(),
  "resourceOrigin": z.string().describe("Resource origin.").nullish(),
  "resourceStatus": z.string().describe("Resource status.").nullish(),
  "resourceStatusChangeDate": z.string().describe(
    "The status change date for the resource.",
  ).nullish(),
  "recommendationIds": z.array(z.string()).describe(
    "List of recommendation id.",
  ).nullish(),
});

const RecommendationSolution = z.looseObject({
  "recommendationSolutionIndex": z.string().describe(
    "The index of the recommendation solution.",
  ).nullish(),
  "recommendationSolutionContent": z.string().describe(
    "The detail steps of the recommendation solution.",
  ).nullish(),
  "isRecommendSolution": z.string().describe(
    "Indicates whether this solution is the recommended.",
  ).nullish(),
});

const Recommendation = z.looseObject({
  "recommendationId": z.string().describe("The Id of the recommendation.")
    .nullish(),
  "recommendationShortName": z.string().describe(
    'The short name of the recommendation. e.g. "Invalid TLS config"',
  ).nullish(),
  "recommendationSolutions": z.array(RecommendationSolution).describe(
    "List of recommendation solutions.",
  ).nullish(),
});

const Responsibility = z.looseObject({
  "responsibilityId": z.string().describe(
    "The id of the customer responsibility.",
  ).nullish(),
  "responsibilityTitle": z.string().describe(
    "The title of the customer responsibility.",
  ).nullish(),
  "responsibilityDescription": z.string().describe(
    "The description of the customer responsibility.",
  ).nullish(),
  "responsibilityType": z.string().describe(
    "The type of customer responsibility.",
  ).nullish(),
  "responsibilitySeverity": z.string().describe(
    "The severity level of this customer responsibility.",
  ).nullish(),
  "responsibilityStatus": z.string().describe(
    "The status of this customer responsibility.",
  ).nullish(),
  "responsibilityEnvironment": z.string().describe(
    "The supported cloud environment of this customer responsibility.",
  ).nullish(),
  "failedResourceCount": z.number().int().describe(
    "The count of all failed resources.",
  ).nullish(),
  "totalResourceCount": z.number().int().describe("The count of all resources.")
    .nullish(),
  "resourceList": z.array(ResponsibilityResource).describe("List of resource.")
    .nullish(),
  "recommendationList": z.array(Recommendation).describe(
    "List of recommendation.",
  ).nullish(),
  "guidance": z.string().describe("The evidence upload guidance description.")
    .nullish(),
  "justification": z.string().describe(
    "The justification given by the user to clarify the reason.",
  ).nullish(),
  "evidenceFiles": z.array(z.string()).describe("List of evidence file url.")
    .nullish(),
});

const Control = z.looseObject({
  "controlId": z.string().describe(
    'The Id of the control. e.g. "Operational_Security_10"',
  ).nullish(),
  "controlName": z.string().describe(
    'The name of the control. e.g. "Unsupported OS and Software."',
  ).nullish(),
  "controlFullName": z.string().describe(
    'The full name of the control. e.g. "Validate that unsupported operating systems and software components are not in use."',
  ).nullish(),
  "controlDescription": z.string().describe("The control's description")
    .nullish(),
  "controlDescriptionHyperLink": z.string().describe(
    "The hyper link to the control's description'.",
  ).nullish(),
  "controlStatus": z.string().describe("Control status.").nullish(),
  "responsibilities": z.array(Responsibility).describe(
    "List of customer responsibility.",
  ).nullish(),
});

const ControlFamily = z.looseObject({
  "controlFamilyName": z.string().describe(
    'The name of the control family. e.g. "Malware Protection - Anti-Virus"',
  ).nullish(),
  "controlFamilyStatus": z.string().describe("The control family status")
    .nullish(),
  "controls": z.array(Control).describe("List of controls.").nullish(),
});

const Category = z.looseObject({
  "categoryName": z.string().describe(
    'The name of the compliance category. e.g. "Operational Security"',
  ).nullish(),
  "categoryStatus": z.string().describe("Category status.").nullish(),
  "controlFamilies": z.array(ControlFamily).describe(
    "List of control families.",
  ).nullish(),
});

const ComplianceResult = z.looseObject({
  "complianceName": z.string().describe(
    'The name of the compliance. e.g. "M365"',
  ).nullish(),
  "categories": z.array(Category).describe("List of categories.").nullish(),
});

const SnapshotProperties = z.looseObject({
  "snapshotName": z.string().describe("Snapshot name.").nullish(),
  "createdAt": z.string().describe("The timestamp of resource creation (UTC).")
    .nullish(),
  "provisioningState": z.string().describe("Azure lifecycle management")
    .nullish(),
  "reportProperties": ReportProperties.describe("The report essential info.")
    .nullish(),
  "reportSystemData": SystemData.describe(
    "Metadata pertaining to creation and last modification of the resource.",
  ).nullish(),
  "complianceResults": z.array(ComplianceResult).describe(
    "List of compliance results.",
  ).nullish(),
});

const SnapshotResource = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Snapshot Name.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": SnapshotProperties.describe("Snapshot's property.").nullish(),
});

const GlobalArgsSchema = z.object({
  accessToken: z.string().meta({ sensitive: true }).describe(
    "ARM bearer token; overrides AZURE_ACCESS_TOKEN. Wire with a vault.get(...) expression.",
  ).optional(),
  endpoint: z.string().describe(
    "ARM endpoint; selects the cloud and so the API version. Defaults to AZURE_ARM_ENDPOINT, AZURE_RESOURCE_MANAGER_ENDPOINT, then https://management.azure.com.",
  ).optional(),
  "reportName": z.string().describe("Path parameter reportName.").optional(),
  "name": z.string().describe(
    "Name of the report-snapshot (path parameter snapshotName).",
  ).optional(),
});

/** Swamp extension model for Microsoft.AppComplianceAutomation/reports/snapshots. Registered at `@swamp/azure/appcomplianceautomation/report-snapshot`. */
export const model = {
  type: "@swamp/azure/appcomplianceautomation/report-snapshot",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description: "Added: reportName, name",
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
        "Microsoft.AppComplianceAutomation/reports/snapshots as last read from Azure",
      schema: SnapshotResource,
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
      description: "A report-snapshot found by list, named from its ARM ID",
      schema: SnapshotResource,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
    secretResult: {
      description:
        "Response body of an action that can return secrets; stored in a vault",
      schema: z.looseObject({}),
      sensitiveOutput: true,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description:
        "Get the AppComplianceAutomation snapshot and its properties.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the report-snapshot is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List report-snapshot resources; each is stored as an item named from its ARM ID. Operations: list.",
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
    "download": {
      description:
        "Download compliance needs from snapshot, like: Compliance Report, Resource List.",
      arguments: z.object({
        "reportCreatorTenantId": z.string().describe("Tenant id.").nullish(),
        "downloadType": z.string().describe(
          "Indicates the download type. Known values: ComplianceReport, CompliancePdfReport, ComplianceDetailedPdfReport, ResourceList.",
        ).nullish(),
        "offerGuid": z.string().describe(
          "The offerGuid which mapping to the reports.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["download"],
          "download",
          args,
          true,
          "secretResult",
        ),
    },
  },
};
