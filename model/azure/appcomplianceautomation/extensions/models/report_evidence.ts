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

// Auto-generated extension model for @swamp/azure/appcomplianceautomation/report-evidence
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.AppComplianceAutomation/reports/evidences.
 *
 * A class represent an AppComplianceAutomation evidence resource.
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
      "/providers/Microsoft.AppComplianceAutomation/reports/{reportName}/evidences/{evidenceName}",
    "lro": false,
    "query": [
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
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.AppComplianceAutomation/reports/{reportName}/evidences/{evidenceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-06-27",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/providers/Microsoft.AppComplianceAutomation/reports/{reportName}/evidences/{evidenceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2024-06-27",
    ],
  },
  "list:listByReport": {
    "verb": "GET",
    "path":
      "/providers/Microsoft.AppComplianceAutomation/reports/{reportName}/evidences",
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
    ],
  },
  "download": {
    "verb": "POST",
    "path":
      "/providers/Microsoft.AppComplianceAutomation/reports/{reportName}/evidences/{evidenceName}/download",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "reportCreatorTenantId",
        "wire": "reportCreatorTenantId",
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
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.AppComplianceAutomation",
    "resourceType": "reports/evidences",
    "instancePath":
      "/providers/Microsoft.AppComplianceAutomation/reports/{reportName}/evidences/{evidenceName}",
    "pathParams": {
      "reportName": "reportName",
      "evidenceName": "name",
    },
    "knownApiVersions": [
      "2024-06-27",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const EvidencePropertiesInput = z.object({
  "evidenceType": z.string().describe(
    "Evidence type. Known values: File, AutoCollectedEvidence, Data.",
  ).nullish(),
  "filePath": z.string().describe("The path of the file in storage."),
  "extraData": z.string().describe("Extra data considered as evidence.")
    .nullish(),
  "controlId": z.string().describe("Control id.").nullish(),
  "responsibilityId": z.string().describe("Responsibility id.").nullish(),
});

const EvidencePropertiesCreate: z.ZodType = z.object({
  "evidenceType": z.string().nullish(),
  "filePath": z.string().nullish(),
  "extraData": z.string().nullish(),
  "controlId": z.string().nullish(),
  "responsibilityId": z.string().nullish(),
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

const EvidenceProperties = z.looseObject({
  "evidenceType": z.string().describe("Evidence type.").nullish(),
  "filePath": z.string().describe("The path of the file in storage.").nullish(),
  "extraData": z.string().describe("Extra data considered as evidence.")
    .nullish(),
  "controlId": z.string().describe("Control id.").nullish(),
  "responsibilityId": z.string().describe("Responsibility id.").nullish(),
  "provisioningState": z.string().describe("Azure lifecycle management")
    .nullish(),
});

const EvidenceResource = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The evidence name.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": EvidenceProperties.describe("Evidence property.").nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": EvidencePropertiesCreate.nullish(),
});

const REQUIRED: string[] = ["properties"];

/** The PUT body: the Create-visible fields of the global arguments. */
const CREATE_BODY: BodySpec = { schema: CreateBodySchema };

const GlobalArgsSchema = z.object({
  accessToken: z.string().meta({ sensitive: true }).describe(
    "ARM bearer token; overrides AZURE_ACCESS_TOKEN. Wire with a vault.get(...) expression.",
  ).optional(),
  endpoint: z.string().describe(
    "ARM endpoint; selects the cloud and so the API version. Defaults to AZURE_ARM_ENDPOINT, AZURE_RESOURCE_MANAGER_ENDPOINT, then https://management.azure.com.",
  ).optional(),
  "reportName": z.string().describe("Path parameter reportName.").optional(),
  "name": z.string().describe(
    "Name of the report-evidence (path parameter evidenceName).",
  ).optional(),
  "properties": EvidencePropertiesInput.describe("Evidence property.")
    .nullish(),
});

/** Swamp extension model for Microsoft.AppComplianceAutomation/reports/evidences. Registered at `@swamp/azure/appcomplianceautomation/report-evidence`. */
export const model = {
  type: "@swamp/azure/appcomplianceautomation/report-evidence",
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
        "Microsoft.AppComplianceAutomation/reports/evidences as last read from Azure",
      schema: EvidenceResource,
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
      description: "A report-evidence found by list, named from its ARM ID",
      schema: EvidenceResource,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the report-evidence, or converge it to the definition (PUT is idempotent).",
      arguments: z.object({
        "offerGuid": z.string().describe(
          "The offerGuid which mapping to the reports.",
        ).optional(),
        "reportCreatorTenantId": z.string().describe(
          "The tenant id of the report creator.",
        ).optional(),
      }),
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
      description: "Get the evidence metadata",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the report-evidence is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Delete an existent evidence from a specified report",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List report-evidence resources; each is stored as an item named from its ARM ID. Operations: listByReport.",
      arguments: z.object({
        listOperation: z.enum(["listByReport"]).default("listByReport")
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
      description: "Download evidence file.",
      arguments: z.object({
        "reportCreatorTenantId": z.string().describe("Tenant id.").nullish(),
        "offerGuid": z.string().describe(
          "The offerGuid which mapping to the reports.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["download"], "download", args, true),
    },
  },
};
