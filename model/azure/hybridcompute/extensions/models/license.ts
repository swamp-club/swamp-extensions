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

// Auto-generated extension model for @swamp/azure/hybridcompute/license
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.HybridCompute/licenses.
 *
 * Describes a license in a hybrid machine.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HybridCompute/licenses/{licenseName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2026-07-15",
      "2026-06-16-preview",
      "2026-06-04-preview",
      "2026-02-12-preview",
      "2025-09-16-preview",
      "2025-08-21-preview",
      "2025-06-01",
      "2025-02-19-preview",
      "2025-01-13",
      "2024-11-10-preview",
      "2024-09-10-preview",
      "2024-07-31-preview",
      "2024-07-10",
      "2024-05-20-preview",
      "2024-03-31-preview",
      "2023-10-03-preview",
      "2023-06-20-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HybridCompute/licenses/{licenseName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2026-07-15",
      "2026-06-16-preview",
      "2026-06-04-preview",
      "2026-02-12-preview",
      "2025-09-16-preview",
      "2025-08-21-preview",
      "2025-06-01",
      "2025-02-19-preview",
      "2025-01-13",
      "2024-11-10-preview",
      "2024-09-10-preview",
      "2024-07-31-preview",
      "2024-07-10",
      "2024-05-20-preview",
      "2024-03-31-preview",
      "2023-10-03-preview",
      "2023-06-20-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HybridCompute/licenses/{licenseName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2026-07-15",
      "2026-06-16-preview",
      "2026-06-04-preview",
      "2026-02-12-preview",
      "2025-09-16-preview",
      "2025-08-21-preview",
      "2025-06-01",
      "2025-02-19-preview",
      "2025-01-13",
      "2024-11-10-preview",
      "2024-09-10-preview",
      "2024-07-31-preview",
      "2024-07-10",
      "2024-05-20-preview",
      "2024-03-31-preview",
      "2023-10-03-preview",
      "2023-06-20-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HybridCompute/licenses/{licenseName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-09-01",
      "2026-07-15",
      "2026-06-16-preview",
      "2026-06-04-preview",
      "2026-02-12-preview",
      "2025-09-16-preview",
      "2025-08-21-preview",
      "2025-06-01",
      "2025-02-19-preview",
      "2025-01-13",
      "2024-11-10-preview",
      "2024-09-10-preview",
      "2024-07-31-preview",
      "2024-07-10",
      "2024-05-20-preview",
      "2024-03-31-preview",
      "2023-10-03-preview",
      "2023-06-20-preview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HybridCompute/licenses",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2026-07-15",
      "2026-06-16-preview",
      "2026-06-04-preview",
      "2026-02-12-preview",
      "2025-09-16-preview",
      "2025-08-21-preview",
      "2025-06-01",
      "2025-02-19-preview",
      "2025-01-13",
      "2024-11-10-preview",
      "2024-09-10-preview",
      "2024-07-31-preview",
      "2024-07-10",
      "2024-05-20-preview",
      "2024-03-31-preview",
      "2023-10-03-preview",
      "2023-06-20-preview",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.HybridCompute/licenses",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2026-07-15",
      "2026-06-16-preview",
      "2026-06-04-preview",
      "2026-02-12-preview",
      "2025-09-16-preview",
      "2025-08-21-preview",
      "2025-06-01",
      "2025-02-19-preview",
      "2025-01-13",
      "2024-11-10-preview",
      "2024-09-10-preview",
      "2024-07-31-preview",
      "2024-07-10",
      "2024-05-20-preview",
      "2024-03-31-preview",
      "2023-10-03-preview",
      "2023-06-20-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.HybridCompute",
    "resourceType": "licenses",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HybridCompute/licenses/{licenseName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "licenseName": "name",
    },
    "knownApiVersions": [
      "2026-09-01",
      "2026-07-15",
      "2026-06-16-preview",
      "2026-06-04-preview",
      "2026-02-12-preview",
      "2025-09-16-preview",
      "2025-08-21-preview",
      "2025-06-01",
      "2025-02-19-preview",
      "2025-01-13",
      "2024-11-10-preview",
      "2024-09-10-preview",
      "2024-07-31-preview",
      "2024-07-10",
      "2024-05-20-preview",
      "2024-03-31-preview",
      "2023-10-03-preview",
      "2023-06-20-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2026-07-15",
        null,
      ],
      [
        "tags",
        "2024-07-10",
        null,
      ],
      [
        "location",
        "2024-07-10",
        null,
      ],
      [
        "properties",
        "2024-07-10",
        null,
      ],
      [
        "properties.tenantId",
        "2024-07-10",
        null,
      ],
      [
        "properties.licenseType",
        "2024-07-10",
        null,
      ],
      [
        "properties.licenseDetails",
        "2024-07-10",
        null,
      ],
      [
        "properties.licenseDetails.state",
        "2024-07-10",
        null,
      ],
      [
        "properties.licenseDetails.target",
        "2024-07-10",
        null,
      ],
      [
        "properties.licenseDetails.edition",
        "2024-07-10",
        null,
      ],
      [
        "properties.licenseDetails.type",
        "2024-07-10",
        null,
      ],
      [
        "properties.licenseDetails.processors",
        "2024-07-10",
        null,
      ],
      [
        "properties.licenseDetails.volumeLicenseDetails",
        "2024-07-10",
        null,
      ],
      [
        "properties.licenseDetails.volumeLicenseDetails[].programYear",
        "2024-07-10",
        null,
      ],
      [
        "properties.licenseDetails.volumeLicenseDetails[].invoiceId",
        "2024-07-10",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const VolumeLicenseDetailsInput = z.object({
  "programYear": z.string().describe(
    "Describes the program year the volume license is for. Known values: Year 1, Year 2, Year 3.",
  ).nullish(),
  "invoiceId": z.string().describe("The invoice id for the volume license.")
    .nullish(),
});

const LicenseDetailsInput = z.object({
  "state": z.string().describe(
    "Describes the state of the license. Known values: Activated, Deactivated.",
  ).nullish(),
  "target": z.string().describe(
    "Describes the license target server. Known values: Windows Server 2012, Windows Server 2012 R2, Windows Server 2016.",
  ).nullish(),
  "edition": z.string().describe(
    "Describes the edition of the license. The values are either Standard or Datacenter. Known values: Standard, Datacenter.",
  ).nullish(),
  "type": z.string().describe(
    "Describes the license core type (pCore or vCore). Known values: pCore, vCore.",
  ).nullish(),
  "processors": z.number().int().describe("Describes the number of processors.")
    .nullish(),
  "volumeLicenseDetails": z.array(VolumeLicenseDetailsInput).describe(
    "A list of volume license details.",
  ).nullish(),
});

const LicensePropertiesInput = z.object({
  "tenantId": z.string().describe("Describes the tenant id.").nullish(),
  "licenseType": z.string().describe(
    "The type of the license resource. Known values: ESU.",
  ).nullish(),
  "licenseDetails": LicenseDetailsInput.describe(
    "Describes the properties of a License.",
  ).nullish(),
});

const VolumeLicenseDetailsCreate: z.ZodType = z.object({
  "programYear": z.string().nullish(),
  "invoiceId": z.string().nullish(),
});

const LicenseDetailsCreate: z.ZodType = z.object({
  "state": z.string().nullish(),
  "target": z.string().nullish(),
  "edition": z.string().nullish(),
  "type": z.string().nullish(),
  "processors": z.number().int().nullish(),
  "volumeLicenseDetails": z.array(VolumeLicenseDetailsCreate).nullish(),
});

const LicensePropertiesCreate: z.ZodType = z.object({
  "tenantId": z.string().nullish(),
  "licenseType": z.string().nullish(),
  "licenseDetails": LicenseDetailsCreate.nullish(),
});

const LicenseUpdatePropertiesLicenseDetailsUpdate: z.ZodType = z.object({
  "state": z.string().nullish(),
  "target": z.string().nullish(),
  "edition": z.string().nullish(),
  "type": z.string().nullish(),
  "processors": z.number().int().nullish(),
});

const LicenseUpdatePropertiesUpdate: z.ZodType = z.object({
  "licenseType": z.string().nullish(),
  "licenseDetails": LicenseUpdatePropertiesLicenseDetailsUpdate.nullish(),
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

const VolumeLicenseDetails = z.looseObject({
  "programYear": z.string().describe(
    "Describes the program year the volume license is for.",
  ).nullish(),
  "invoiceId": z.string().describe("The invoice id for the volume license.")
    .nullish(),
});

const LicenseDetails = z.looseObject({
  "state": z.string().describe("Describes the state of the license.").nullish(),
  "target": z.string().describe("Describes the license target server.")
    .nullish(),
  "edition": z.string().describe(
    "Describes the edition of the license. The values are either Standard or Datacenter.",
  ).nullish(),
  "type": z.string().describe(
    "Describes the license core type (pCore or vCore).",
  ).nullish(),
  "processors": z.number().int().describe("Describes the number of processors.")
    .nullish(),
  "assignedLicenses": z.number().int().describe(
    "Describes the number of assigned licenses.",
  ).nullish(),
  "immutableId": z.string().describe("Describes the immutable id.").nullish(),
  "volumeLicenseDetails": z.array(VolumeLicenseDetails).describe(
    "A list of volume license details.",
  ).nullish(),
});

const LicenseProperties = z.looseObject({
  "provisioningState": z.string().describe(
    "The provisioning state, which only appears in the response.",
  ).nullish(),
  "tenantId": z.string().describe("Describes the tenant id.").nullish(),
  "licenseType": z.string().describe("The type of the license resource.")
    .nullish(),
  "licenseDetails": LicenseDetails.describe(
    "Describes the properties of a License.",
  ).nullish(),
});

const License = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the license.").nullish(),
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
  "properties": LicenseProperties.describe("Hybrid Compute License properties")
    .nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": LicensePropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": LicenseUpdatePropertiesUpdate.nullish(),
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
    "Name of the license (path parameter licenseName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": z.object({
    "tenantId": z.string().describe("Describes the tenant id.").nullish(),
    "licenseType": z.string().describe(
      "The type of the license resource. Known values: ESU.",
    ).nullish(),
    "licenseDetails": z.object({
      "state": z.string().describe(
        "Describes the state of the license. Known values: Activated, Deactivated.",
      ).nullish(),
      "target": z.string().describe(
        "Describes the license target server. Known values: Windows Server 2012, Windows Server 2012 R2, Windows Server 2016.",
      ).nullish(),
      "edition": z.string().describe(
        "Describes the edition of the license. The values are either Standard or Datacenter. Known values: Standard, Datacenter.",
      ).nullish(),
      "type": z.string().describe(
        "Describes the license core type (pCore or vCore). Known values: pCore, vCore.",
      ).nullish(),
      "processors": z.number().int().describe(
        "Describes the number of processors.",
      ).nullish(),
      "volumeLicenseDetails": z.array(VolumeLicenseDetailsInput).describe(
        "A list of volume license details.",
      ).nullish(),
    }).describe("Describes the properties of a License.").nullish(),
  }).describe("Hybrid Compute License properties").nullish(),
});

/** Swamp extension model for Microsoft.HybridCompute/licenses. Registered at `@swamp/azure/hybridcompute/license`. */
export const model = {
  type: "@swamp/azure/hybridcompute/license",
  version: "2026.12.17.1",
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description: "Microsoft.HybridCompute/licenses as last read from Azure",
      schema: License,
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
      description: "A license found by list, named from its ARM ID",
      schema: License,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the license, or converge it to the definition (PUT is idempotent).",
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
      description: "Retrieves information about the view of a license.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the license is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "The operation to update a license.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "The operation to delete a license.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List license resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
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
  },
};
