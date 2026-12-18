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

// Auto-generated extension model for @swamp/azure/programmableconnectivity/operator-api-connection
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.ProgrammableConnectivity/operatorApiConnections.
 *
 * Get an Operator API Connection.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ProgrammableConnectivity/operatorApiConnections/{operatorApiConnectionName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-03-30-preview",
      "2024-01-15-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ProgrammableConnectivity/operatorApiConnections/{operatorApiConnectionName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-03-30-preview",
      "2024-01-15-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ProgrammableConnectivity/operatorApiConnections/{operatorApiConnectionName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-03-30-preview",
      "2024-01-15-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ProgrammableConnectivity/operatorApiConnections/{operatorApiConnectionName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2025-03-30-preview",
      "2024-01-15-preview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ProgrammableConnectivity/operatorApiConnections",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-03-30-preview",
      "2024-01-15-preview",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.ProgrammableConnectivity/operatorApiConnections",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-03-30-preview",
      "2024-01-15-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.ProgrammableConnectivity",
    "resourceType": "operatorApiConnections",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ProgrammableConnectivity/operatorApiConnections/{operatorApiConnectionName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "operatorApiConnectionName": "name",
    },
    "knownApiVersions": [
      "2025-03-30-preview",
      "2024-01-15-preview",
    ],
    "fieldVersions": [
      [
        "properties.planTermsAndConditionsAccepted",
        "2025-03-30-preview",
        null,
      ],
      [
        "properties.purposes",
        "2025-03-30-preview",
        null,
      ],
      [
        "properties.purposeReason",
        "2025-03-30-preview",
        null,
      ],
      [
        "properties.dataProcessingList",
        "2025-03-30-preview",
        null,
      ],
      [
        "properties.dataProcessingList[].processingOperation",
        "2025-03-30-preview",
        null,
      ],
      [
        "properties.dataProcessingList[].contexts",
        "2025-03-30-preview",
        null,
      ],
      [
        "properties.dataProcessingList[].duration",
        "2025-03-30-preview",
        null,
      ],
      [
        "properties.dataProcessingList[].frequency",
        "2025-03-30-preview",
        null,
      ],
      [
        "properties.dataProcessingList[].transitRegions",
        "2025-03-30-preview",
        null,
      ],
      [
        "properties.dataProcessingList[].transitRegions[].countryCode",
        "2025-03-30-preview",
        null,
      ],
      [
        "properties.dataProcessingList[].transitRegions[].commercialOrganization",
        "2025-03-30-preview",
        null,
      ],
      [
        "properties.dataProcessingList[].transitRegions[].commercialActivity",
        "2025-03-30-preview",
        null,
      ],
      [
        "properties.dataProcessingList[].transitRegions[].dataPrivacyFrameworkUrl",
        "2025-03-30-preview",
        null,
      ],
      [
        "properties.dataProcessingList[].storageRegions",
        "2025-03-30-preview",
        null,
      ],
      [
        "properties.dataProcessingList[].storageRegions[].countryCode",
        "2025-03-30-preview",
        null,
      ],
      [
        "properties.dataProcessingList[].storageRegions[].commercialOrganization",
        "2025-03-30-preview",
        null,
      ],
      [
        "properties.dataProcessingList[].storageRegions[].commercialActivity",
        "2025-03-30-preview",
        null,
      ],
      [
        "properties.dataProcessingList[].storageRegions[].dataPrivacyFrameworkUrl",
        "2025-03-30-preview",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const DataRegionsInput = z.object({
  "countryCode": z.string().describe(
    "The country code of the country/region the data transits through or is stored in.",
  ),
  "commercialOrganization": z.string().describe(
    "The commercial organization who is managing the data.",
  ).nullish(),
  "commercialActivity": z.boolean().describe(
    "Flag to indicate if commercial activity applies to this data management.",
  ),
  "dataPrivacyFrameworkUrl": z.string().describe(
    "URL of the organization or governmental data privacy framework.",
  ),
});

const DataProcessingInput = z.object({
  "processingOperation": z.string().describe(
    "The operation that is performed on the data received. Known values: Access, Acquire, Adapt, Aggregate, Align, Alter, Analyze, Anonymize, Assess, Collect, Combine, Consult, Copy, Cross border transfer, Delete, Derive, Destruct, Disclose, Disclose by transmission, Display, Disseminate, Download, Erase, Export, Filter, Format, Generate, Infer, Make available, Match, Modify, Monitor, Move, Observe, Obtain, Organize, Profiling, Pseudonymize, Query, Record, Reformat, Remove, Restrict, Retrieve, Screen, Share, Store, Structure, Transfer, Transform, Transmit, Use.",
  ),
  "contexts": z.array(z.string()).describe(
    "The contexts in which the data is processed.",
  ),
  "duration": z.string().describe(
    "The duration or temporal limitation of the data processing. Known values: Endless, Fixed occurrences, Indeterminate, Temporal, Until event, Until time.",
  ),
  "frequency": z.string().describe(
    "The frequency of the data processing. Known values: Continuous, Often, Singular, Sporadic.",
  ),
  "transitRegions": z.array(DataRegionsInput).describe(
    "The countries/regions the data transits through.",
  ),
  "storageRegions": z.array(DataRegionsInput).describe(
    "The countries/regions the data is stored in.",
  ),
});

const OperatorApiConnectionPropertiesInput = z.object({
  "operatorApiPlanId": z.string().describe(
    "Reference to the Operator API Plan Resource ID.",
  ),
  "gatewayId": z.string().describe(
    "Reference to the APC Gateway resource ID. Set at create; cannot change.",
  ),
  "planTermsAndConditionsAccepted": z.boolean().describe(
    "Whether the caller has accepted the Terms and Conditions of the associated Operator API Plan.\nAfter creation, the planTermsAndConditionsLink property is set to the Terms and Conditions that\nhave been accepted.\n\nMust be set to True, as the Terms and Conditions must be accepted.",
  ),
  "purposes": z.array(z.string()).describe(
    "The purpose for which the Application will use the API. Max Items 1 currently as Operators do not support multiple.",
  ),
  "purposeReason": z.string().describe(
    "Explanation of the reason that justifies the purpose: specifically why is the API used for the application's use case.",
  ),
  "dataProcessingList": z.array(DataProcessingInput).describe(
    "List of ways the data returned on this API is processed.",
  ),
});

const DataRegionsCreate: z.ZodType = z.object({
  "countryCode": z.string().nullish(),
  "commercialOrganization": z.string().nullish(),
  "commercialActivity": z.boolean().nullish(),
  "dataPrivacyFrameworkUrl": z.string().nullish(),
});

const DataProcessingCreate: z.ZodType = z.object({
  "processingOperation": z.string().nullish(),
  "contexts": z.array(z.string()).nullish(),
  "duration": z.string().nullish(),
  "frequency": z.string().nullish(),
  "transitRegions": z.array(DataRegionsCreate).nullish(),
  "storageRegions": z.array(DataRegionsCreate).nullish(),
});

const OperatorApiConnectionPropertiesCreate: z.ZodType = z.object({
  "operatorApiPlanId": z.string().nullish(),
  "gatewayId": z.string().nullish(),
  "planTermsAndConditionsAccepted": z.boolean().nullish(),
  "purposes": z.array(z.string()).nullish(),
  "purposeReason": z.string().nullish(),
  "dataProcessingList": z.array(DataProcessingCreate).nullish(),
});

const DataRegionsUpdate: z.ZodType = z.object({
  "countryCode": z.string().nullish(),
  "commercialOrganization": z.string().nullish(),
  "commercialActivity": z.boolean().nullish(),
  "dataPrivacyFrameworkUrl": z.string().nullish(),
});

const DataProcessingUpdate: z.ZodType = z.object({
  "processingOperation": z.string().nullish(),
  "contexts": z.array(z.string()).nullish(),
  "duration": z.string().nullish(),
  "frequency": z.string().nullish(),
  "transitRegions": z.array(DataRegionsUpdate).nullish(),
  "storageRegions": z.array(DataRegionsUpdate).nullish(),
});

const OperatorApiConnectionUpdatePropertiesUpdate: z.ZodType = z.object({
  "operatorApiPlanId": z.string().nullish(),
  "planTermsAndConditionsAccepted": z.boolean().nullish(),
  "purposes": z.array(z.string()).nullish(),
  "purposeReason": z.string().nullish(),
  "dataProcessingList": z.array(DataProcessingUpdate).nullish(),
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

const Status = z.looseObject({
  "state": z.string().describe(
    "Current state of the OperatorApiConnection resource.",
  ).nullish(),
  "reason": z.string().describe(
    "Explanation of the current state of the OperatorApiConnection resource.",
  ).nullish(),
});

const DataRegions = z.looseObject({
  "countryCode": z.string().describe(
    "The country code of the country/region the data transits through or is stored in.",
  ).nullish(),
  "commercialOrganization": z.string().describe(
    "The commercial organization who is managing the data.",
  ).nullish(),
  "commercialActivity": z.boolean().describe(
    "Flag to indicate if commercial activity applies to this data management.",
  ).nullish(),
  "dataPrivacyFrameworkUrl": z.string().describe(
    "URL of the organization or governmental data privacy framework.",
  ).nullish(),
});

const DataProcessing = z.looseObject({
  "processingOperation": z.string().describe(
    "The operation that is performed on the data received.",
  ).nullish(),
  "contexts": z.array(z.string()).describe(
    "The contexts in which the data is processed.",
  ).nullish(),
  "duration": z.string().describe(
    "The duration or temporal limitation of the data processing.",
  ).nullish(),
  "frequency": z.string().describe("The frequency of the data processing.")
    .nullish(),
  "transitRegions": z.array(DataRegions).describe(
    "The countries/regions the data transits through.",
  ).nullish(),
  "storageRegions": z.array(DataRegions).describe(
    "The countries/regions the data is stored in.",
  ).nullish(),
});

const OperatorApiConnectionProperties = z.looseObject({
  "operatorApiPlanId": z.string().describe(
    "Reference to the Operator API Plan Resource ID.",
  ).nullish(),
  "gatewayId": z.string().describe("Reference to the APC Gateway resource ID.")
    .nullish(),
  "operatorName": z.string().describe(
    "Name of the Operator in the linked Operator API Plan belongs to.",
  ).nullish(),
  "camaraApiName": z.string().describe(
    "The Network API for the current operator in the country/region provided in the linked Operator API Plan.",
  ).nullish(),
  "provisioningState": z.string().describe("The status of the last operation.")
    .nullish(),
  "status": Status.describe("The status of the OperatorApiConnection resource.")
    .nullish(),
  "planTermsAndConditionsAccepted": z.boolean().describe(
    "Whether the caller has accepted the Terms and Conditions of the associated Operator API Plan.\nAfter creation, the planTermsAndConditionsLink property is set to the Terms and Conditions that\nhave been accepted.\n\nMust be set to True, as the Terms and Conditions must be accepted.",
  ).nullish(),
  "planTermsAndConditionsLinks": z.array(z.string()).describe(
    "Links to the Terms and Conditions of the Operator API Plan that were accepted on creation.",
  ).nullish(),
  "purposes": z.array(z.string()).describe(
    "The purpose for which the Application will use the API. Max Items 1 currently as Operators do not support multiple.",
  ).nullish(),
  "purposeReason": z.string().describe(
    "Explanation of the reason that justifies the purpose: specifically why is the API used for the application's use case.",
  ).nullish(),
  "dataProcessingList": z.array(DataProcessing).describe(
    "List of ways the data returned on this API is processed.",
  ).nullish(),
});

const OperatorApiConnection = z.looseObject({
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
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe("The geo-location where the resource lives")
    .nullish(),
  "properties": OperatorApiConnectionProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": OperatorApiConnectionPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": OperatorApiConnectionUpdatePropertiesUpdate.nullish(),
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
    "Name of the operator-api-connection (path parameter operatorApiConnectionName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": z.object({
    "operatorApiPlanId": z.string().describe(
      "Reference to the Operator API Plan Resource ID.",
    ).nullish(),
    "gatewayId": z.string().describe(
      "Reference to the APC Gateway resource ID. Set at create; cannot change.",
    ).nullish(),
    "planTermsAndConditionsAccepted": z.boolean().describe(
      "Whether the caller has accepted the Terms and Conditions of the associated Operator API Plan.\nAfter creation, the planTermsAndConditionsLink property is set to the Terms and Conditions that\nhave been accepted.\n\nMust be set to True, as the Terms and Conditions must be accepted.",
    ).nullish(),
    "purposes": z.array(z.string()).describe(
      "The purpose for which the Application will use the API. Max Items 1 currently as Operators do not support multiple.",
    ).nullish(),
    "purposeReason": z.string().describe(
      "Explanation of the reason that justifies the purpose: specifically why is the API used for the application's use case.",
    ).nullish(),
    "dataProcessingList": z.array(DataProcessingInput).describe(
      "List of ways the data returned on this API is processed.",
    ).nullish(),
  }).describe("The resource-specific properties for this resource.").nullish(),
});

/** Swamp extension model for Microsoft.ProgrammableConnectivity/operatorApiConnections. Registered at `@swamp/azure/programmableconnectivity/operator-api-connection`. */
export const model = {
  type: "@swamp/azure/programmableconnectivity/operator-api-connection",
  version: "2026.12.17.1",
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description:
        "Microsoft.ProgrammableConnectivity/operatorApiConnections as last read from Azure",
      schema: OperatorApiConnection,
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
        "A operator-api-connection found by list, named from its ARM ID",
      schema: OperatorApiConnection,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the operator-api-connection, or converge it to the definition (PUT is idempotent).",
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
      description: "Get an Operator API Connection.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the operator-api-connection is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update an Operator API Connection.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete an Operator API Connection.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List operator-api-connection resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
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
