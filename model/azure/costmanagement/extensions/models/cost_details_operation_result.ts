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

// Auto-generated extension model for @swamp/azure/costmanagement/cost-details-operation-result
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.CostManagement/costDetailsOperationResults.
 *
 * Get the result of the specified operation. This link is provided in the CostDetails creation request response Location header.
 *
 * One definition manages one resource; identity and desired state are global
 * arguments. The API version is chosen at run time from the target cloud.
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";
import {
  type ModelContext,
  type OpDescriptor,
  readState,
  type ResourceDescriptor,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "get": {
    "verb": "GET",
    "path":
      "/{scope}/providers/Microsoft.CostManagement/costDetailsOperationResults/{operationId}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-01",
      "2025-03-01",
      "2024-10-01-preview",
      "2024-08-01",
      "2023-11-01",
      "2023-09-01",
      "2023-08-01",
      "2023-07-01-preview",
      "2023-04-01-preview",
      "2023-03-01",
      "2022-10-01",
      "2022-05-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.CostManagement",
    "resourceType": "costDetailsOperationResults",
    "instancePath":
      "/{scope}/providers/Microsoft.CostManagement/costDetailsOperationResults/{operationId}",
    "pathParams": {
      "scope": "scope",
      "operationId": "name",
    },
    "knownApiVersions": [
      "2026-06-01",
      "2025-03-01",
      "2024-10-01-preview",
      "2024-08-01",
      "2023-11-01",
      "2023-09-01",
      "2023-08-01",
      "2023-07-01-preview",
      "2023-04-01-preview",
      "2023-03-01",
      "2022-10-01",
      "2022-05-01",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const CostDetailsTimePeriod = z.looseObject({
  "start": z.string().describe(
    "The start date to pull data from. example format 2020-03-15",
  ).nullish(),
  "end": z.string().describe(
    "The end date to pull data to. example format 2020-03-15",
  ).nullish(),
});

const GenerateCostDetailsReportRequestDefinition = z.looseObject({
  "metric": z.string().describe(
    "The type of the detailed report. By default ActualCost is provided",
  ).nullish(),
  "timePeriod": CostDetailsTimePeriod.describe(
    "The specific date range of cost details requested for the report. This parameter cannot be used alongside either the invoiceId or billingPeriod parameters. If a timePeriod, invoiceId or billingPeriod parameter is not provided in the request body the API will return the current month's cost. API only allows data to be pulled for 1 month or less and no older than 13 months. If no timePeriod or billingPeriod or invoiceId is provided the API defaults to the open month time period",
  ).nullish(),
  "billingPeriod": z.string().describe(
    "This parameter can be used only by Enterprise Agreement customers. Use the YearMonth(e.g. 202008) format. This parameter cannot be used alongside either the invoiceId or timePeriod parameters. If a timePeriod, invoiceId or billingPeriod parameter is not provided in the request body the API will return the current month's cost.",
  ).nullish(),
  "invoiceId": z.string().describe(
    "This parameter can only be used by Microsoft Customer Agreement customers. Additionally, it can only be used at the Billing Profile or Customer scope. This parameter cannot be used alongside either the billingPeriod or timePeriod parameters. If a timePeriod, invoiceId or billingPeriod parameter is not provided in the request body the API will return the current month's cost.",
  ).nullish(),
});

const RequestContext = z.looseObject({
  "requestScope": z.string().describe("The request scope of the request.")
    .nullish(),
  "requestBody": GenerateCostDetailsReportRequestDefinition.describe(
    "The request payload body provided in Cost Details call",
  ).nullish(),
});

const BlobInfo = z.looseObject({
  "blobLink": z.string().describe("Link to the blob to download file.")
    .nullish(),
  "byteCount": z.number().int().describe("Bytes in the blob.").nullish(),
});

const ReportManifest = z.looseObject({
  "manifestVersion": z.string().describe("The Manifest version.").nullish(),
  "dataFormat": z.string().describe("The data format of the report").nullish(),
  "byteCount": z.number().int().describe(
    "The total number of bytes in all blobs.",
  ).nullish(),
  "blobCount": z.number().int().describe("The total number of blobs.")
    .nullish(),
  "compressData": z.boolean().describe("Is the data in compressed format.")
    .nullish(),
  "requestContext": RequestContext.describe(
    "The context of the Cost Details request.",
  ).nullish(),
  "blobs": z.array(BlobInfo).describe(
    "List of blob information generated by this operation.",
  ).nullish(),
});

const ErrorDetails = z.looseObject({
  "code": z.string().describe("Error code.").nullish(),
  "message": z.string().describe(
    "Error message indicating why the operation failed.",
  ).nullish(),
});

const CostDetailsOperationResults = z.looseObject({
  "id": z.string().describe("The id of the long running operation.").nullish(),
  "name": z.string().describe("The name of the long running operation.")
    .nullish(),
  "type": z.string().describe("The type of the long running operation.")
    .nullish(),
  "status": z.string().describe("The status of the cost details operation")
    .nullish(),
  "manifest": ReportManifest.describe(
    "The manifest of the report generated by the operation.",
  ).nullish(),
  "validTill": z.string().describe(
    "The time at which report URL becomes invalid/expires in UTC e.g. 2020-12-08T05:55:59.4394737Z.",
  ).nullish(),
  "error": ErrorDetails.describe("The details of the error.").nullish(),
});

const GlobalArgsSchema = z.object({
  accessToken: z.string().meta({ sensitive: true }).describe(
    "ARM bearer token; overrides AZURE_ACCESS_TOKEN. Wire with a vault.get(...) expression.",
  ).optional(),
  endpoint: z.string().describe(
    "ARM endpoint; selects the cloud and so the API version. Defaults to AZURE_ARM_ENDPOINT, AZURE_RESOURCE_MANAGER_ENDPOINT, then https://management.azure.com.",
  ).optional(),
  "scope": z.string().describe(
    "Resource ID this cost-details-operation-result applies to (path parameter scope).",
  ).optional(),
  "name": z.string().describe(
    "Name of the cost-details-operation-result (path parameter operationId).",
  ).optional(),
});

/** Swamp extension model for Microsoft.CostManagement/costDetailsOperationResults. Registered at `@swamp/azure/costmanagement/cost-details-operation-result`. */
export const model = {
  type: "@swamp/azure/costmanagement/cost-details-operation-result",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description: "Added: scope, name",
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
        "Microsoft.CostManagement/costDetailsOperationResults as last read from Azure",
      schema: CostDetailsOperationResults,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
    result: {
      description: "Response body of an action",
      schema: z.looseObject({}),
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description:
        "Get the result of the specified operation. This link is provided in the CostDetails creation request response Location header.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the cost-details-operation-result is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
  },
};
