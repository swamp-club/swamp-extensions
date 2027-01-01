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

// Auto-generated extension model for @swamp/azure/apimanagement/service-api-operation-policy
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.ApiManagement/service/apis/operations/policies.
 *
 * Policy Contract details.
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
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}/apis/{apiId}/operations/{operationId}/policies/{policyId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-09-01-preview",
      "2025-03-01-preview",
      "2024-10-01-preview",
      "2024-06-01-preview",
      "2024-05-01",
      "2023-09-01-preview",
      "2023-05-01-preview",
      "2023-03-01-preview",
      "2022-09-01-preview",
      "2022-08-01",
      "2022-04-01-preview",
      "2021-12-01-preview",
      "2021-08-01",
      "2021-04-01-preview",
      "2021-01-01-preview",
      "2020-12-01",
      "2020-06-01-preview",
      "2019-12-01-preview",
      "2019-12-01",
      "2019-01-01",
      "2018-06-01-preview",
      "2018-01-01",
      "2017-03-01",
    ],
    "headers": [
      {
        "arg": "If-Match",
        "wire": "If-Match",
      },
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}/apis/{apiId}/operations/{operationId}/policies/{policyId}",
    "lro": false,
    "query": [
      {
        "arg": "format",
        "wire": "format",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-09-01-preview",
      "2025-03-01-preview",
      "2024-10-01-preview",
      "2024-06-01-preview",
      "2024-05-01",
      "2023-09-01-preview",
      "2023-05-01-preview",
      "2023-03-01-preview",
      "2022-09-01-preview",
      "2022-08-01",
      "2022-04-01-preview",
      "2021-12-01-preview",
      "2021-08-01",
      "2021-04-01-preview",
      "2021-01-01-preview",
      "2020-12-01",
      "2020-06-01-preview",
      "2019-12-01-preview",
      "2019-12-01",
      "2019-01-01",
      "2018-06-01-preview",
      "2018-01-01",
      "2017-03-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}/apis/{apiId}/operations/{operationId}/policies/{policyId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2025-09-01-preview",
      "2025-03-01-preview",
      "2024-10-01-preview",
      "2024-06-01-preview",
      "2024-05-01",
      "2023-09-01-preview",
      "2023-05-01-preview",
      "2023-03-01-preview",
      "2022-09-01-preview",
      "2022-08-01",
      "2022-04-01-preview",
      "2021-12-01-preview",
      "2021-08-01",
      "2021-04-01-preview",
      "2021-01-01-preview",
      "2020-12-01",
      "2020-06-01-preview",
      "2019-12-01-preview",
      "2019-12-01",
      "2019-01-01",
      "2018-06-01-preview",
      "2018-01-01",
      "2017-03-01",
    ],
    "headers": [
      {
        "arg": "If-Match",
        "wire": "If-Match",
      },
    ],
  },
  "list:listByOperation": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}/apis/{apiId}/operations/{operationId}/policies",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-09-01-preview",
      "2025-03-01-preview",
      "2024-10-01-preview",
      "2024-06-01-preview",
      "2024-05-01",
      "2023-09-01-preview",
      "2023-05-01-preview",
      "2023-03-01-preview",
      "2022-09-01-preview",
      "2022-08-01",
      "2022-04-01-preview",
      "2021-12-01-preview",
      "2021-08-01",
      "2021-04-01-preview",
      "2021-01-01-preview",
      "2020-12-01",
      "2020-06-01-preview",
      "2019-12-01-preview",
      "2019-12-01",
      "2019-01-01",
      "2018-06-01-preview",
      "2018-01-01",
      "2017-03-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.ApiManagement",
    "resourceType": "service/apis/operations/policies",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}/apis/{apiId}/operations/{operationId}/policies/{policyId}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "serviceName": "serviceName",
      "apiId": "apiId",
      "operationId": "operationId",
      "policyId": "name",
    },
    "knownApiVersions": [
      "2025-09-01-preview",
      "2025-03-01-preview",
      "2024-10-01-preview",
      "2024-06-01-preview",
      "2024-05-01",
      "2023-09-01-preview",
      "2023-05-01-preview",
      "2023-03-01-preview",
      "2022-09-01-preview",
      "2022-08-01",
      "2022-04-01-preview",
      "2021-12-01-preview",
      "2021-08-01",
      "2021-04-01-preview",
      "2021-01-01-preview",
      "2020-12-01",
      "2020-06-01-preview",
      "2019-12-01-preview",
      "2019-12-01",
      "2019-01-01",
      "2018-06-01-preview",
      "2018-01-01",
      "2017-03-01",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-09-01-preview",
        null,
      ],
      [
        "properties.value",
        "2019-01-01",
        null,
      ],
      [
        "properties.format",
        "2019-01-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const PolicyContractPropertiesInput = z.object({
  "value": z.string().describe(
    "Contents of the Policy as defined by the format.",
  ),
  "format": z.string().describe(
    "Format of the policyContent. Known values: xml, xml-link, rawxml, rawxml-link.",
  ).nullish(),
});

const PolicyContractPropertiesCreate: z.ZodType = z.object({
  "value": z.string().nullish(),
  "format": z.string().nullish(),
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

const PolicyContractProperties = z.looseObject({
  "value": z.string().describe(
    "Contents of the Policy as defined by the format.",
  ).nullish(),
  "format": z.string().describe("Format of the policyContent.").nullish(),
});

const PolicyContract = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The identifier of the Policy.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": PolicyContractProperties.describe("Properties of the Policy.")
    .nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": PolicyContractPropertiesCreate.nullish(),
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
  "serviceName": z.string().describe("Path parameter serviceName.").optional(),
  "apiId": z.string().describe("Path parameter apiId.").optional(),
  "operationId": z.string().describe("Path parameter operationId.").optional(),
  "name": z.string().describe(
    "Name of the service-api-operation-policy (path parameter policyId).",
  ).optional(),
  "properties": PolicyContractPropertiesInput.describe(
    "Properties of the Policy.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.ApiManagement/service/apis/operations/policies. Registered at `@swamp/azure/apimanagement/service-api-operation-policy`. */
export const model = {
  type: "@swamp/azure/apimanagement/service-api-operation-policy",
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
        "Microsoft.ApiManagement/service/apis/operations/policies as last read from Azure",
      schema: PolicyContract,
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
        "A service-api-operation-policy found by list, named from its ARM ID",
      schema: PolicyContract,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the service-api-operation-policy, or converge it to the definition (PUT is idempotent).",
      arguments: z.object({
        "If-Match": z.string().describe(
          "ETag of the Entity. Not required when creating an entity, but required when updating an entity.",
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
      description: "Get the policy configuration at the API Operation level.",
      arguments: z.object({
        "format": z.string().describe(
          "Policy Export Format. Known values: xml, rawxml.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the service-api-operation-policy is gone.",
      arguments: z.object({
        "format": z.string().describe(
          "Policy Export Format. Known values: xml, rawxml.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Deletes the policy configuration at the Api Operation.",
      arguments: z.object({
        "If-Match": z.string().describe(
          "ETag of the Entity. ETag should match the current entity state from the header response of the GET request or it should be * for unconditional update.",
        ),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List service-api-operation-policy resources; each is stored as an item named from its ARM ID. Operations: listByOperation.",
      arguments: z.object({
        listOperation: z.enum(["listByOperation"]).default("listByOperation")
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
