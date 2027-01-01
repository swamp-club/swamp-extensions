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

// Auto-generated extension model for @swamp/azure/quota/quota-request
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Quota/quotaRequests.
 *
 * List of quota requests with details.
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
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "get": {
    "verb": "GET",
    "path": "/{scope}/providers/Microsoft.Quota/quotaRequests/{id}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-12-01-preview",
      "2026-09-01-preview",
      "2025-09-01",
      "2025-07-15",
      "2025-03-15-preview",
      "2025-03-01",
      "2024-12-18-preview",
      "2024-10-15-preview",
      "2023-06-01-preview",
      "2023-02-01",
      "2021-03-15-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path": "/{scope}/providers/Microsoft.Quota/quotaRequests",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
      {
        "arg": "$top",
        "wire": "$top",
      },
      {
        "arg": "$skiptoken",
        "wire": "$skiptoken",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-12-01-preview",
      "2026-09-01-preview",
      "2025-09-01",
      "2025-07-15",
      "2025-03-15-preview",
      "2025-03-01",
      "2024-12-18-preview",
      "2024-10-15-preview",
      "2023-06-01-preview",
      "2023-02-01",
      "2021-03-15-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Quota",
    "resourceType": "quotaRequests",
    "instancePath": "/{scope}/providers/Microsoft.Quota/quotaRequests/{id}",
    "pathParams": {
      "scope": "scope",
      "id": "name",
    },
    "knownApiVersions": [
      "2026-12-01-preview",
      "2026-09-01-preview",
      "2025-09-01",
      "2025-07-15",
      "2025-03-15-preview",
      "2025-03-01",
      "2024-12-18-preview",
      "2024-10-15-preview",
      "2023-06-01-preview",
      "2023-02-01",
      "2021-03-15-preview",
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

const ServiceErrorDetail = z.looseObject({
  "code": z.string().describe("Error code.").nullish(),
  "message": z.string().describe("Error message.").nullish(),
});

const ResourceName = z.looseObject({
  "value": z.string().describe("Resource name.").nullish(),
  "localizedValue": z.string().describe("Resource display name.").nullish(),
});

const LimitJsonObject = z.looseObject({
  "limitObjectType": z.string().describe("The limit object type.").nullish(),
});

const SubRequest = z.looseObject({
  "name": ResourceName.describe("Resource name.").nullish(),
  "resourceType": z.string().describe(
    "Resource type for which the quota properties were requested.",
  ).nullish(),
  "unit": z.string().describe(
    "Quota limit units, such as Count and Bytes. When requesting quota, use the **unit** value returned in the GET response in the request body of your PUT operation.",
  ).nullish(),
  "provisioningState": z.string().describe("The quota request status.")
    .nullish(),
  "message": z.string().describe("User-friendly status message.").nullish(),
  "subRequestId": z.string().describe("Quota request ID.").nullish(),
  "limit": LimitJsonObject.describe("Resource quota limit properties.")
    .nullish(),
  "comment": z.string().describe(
    "Reason submitted with the quota request. Don't include personal or confidential information.",
  ).nullish(),
});

const QuotaRequestProperties = z.looseObject({
  "provisioningState": z.string().describe("The quota request status.")
    .nullish(),
  "message": z.string().describe("User-friendly status message.").nullish(),
  "error": ServiceErrorDetail.describe("Error details of the quota request.")
    .nullish(),
  "requestSubmitTime": z.string().describe(
    "The quota request submission time. The date conforms to the following format specified by the ISO 8601 standard: yyyy-MM-ddTHH:mm:ssZ",
  ).nullish(),
  "value": z.array(SubRequest).describe("Quota request details.").nullish(),
});

const QuotaRequestDetails = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Quota request ID.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": QuotaRequestProperties.describe("Quota request details.")
    .nullish(),
});

const GlobalArgsSchema = z.object({
  accessToken: z.string().meta({ sensitive: true }).describe(
    "ARM bearer token; overrides AZURE_ACCESS_TOKEN. Wire with a vault.get(...) expression.",
  ).optional(),
  endpoint: z.string().describe(
    "ARM endpoint; selects the cloud and so the API version. Defaults to AZURE_ARM_ENDPOINT, AZURE_RESOURCE_MANAGER_ENDPOINT, then https://management.azure.com.",
  ).optional(),
  "scope": z.string().describe(
    "Resource ID this quota-request applies to (path parameter scope).",
  ).optional(),
  "name": z.string().describe("Name of the quota-request (path parameter id).")
    .optional(),
});

/** Swamp extension model for Microsoft.Quota/quotaRequests. Registered at `@swamp/azure/quota/quota-request`. */
export const model = {
  type: "@swamp/azure/quota/quota-request",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description: "Added: scope, name",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.18.2",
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
      description: "Microsoft.Quota/quotaRequests as last read from Azure",
      schema: QuotaRequestDetails,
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
      description: "A quota-request found by list, named from its ARM ID",
      schema: QuotaRequestDetails,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description:
        "Get the quota request details and status by quota request ID for the resources of the resource provider at a specific location. The quota request ID **id** is returned in the response of the PUT operation.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the quota-request is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List quota-request resources; each is stored as an item named from its ARM ID. Operations: list.",
      arguments: z.object({
        listOperation: z.enum(["list"]).default("list")
          .describe("Which list operation to call"),
        "$filter": z.string().describe(
          "| Field                    | Supported operators\n|---------------------|------------------------\n\n|requestSubmitTime | ge, le, eq, gt, lt\n|provisioningState eq {QuotaRequestState}\n|resourceName eq {resourceName}",
        ).optional(),
        "$top": z.number().int().describe("Number of records to return.")
          .optional(),
        "$skiptoken": z.string().describe(
          "The **Skiptoken** parameter is used only if a previous operation returned a partial result. If a previous response contains a **nextLink** element, its value includes a **skiptoken** parameter that specifies a starting point to use for subsequent calls.",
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
  },
};
