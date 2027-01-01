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

// Auto-generated extension model for @swamp/azure/healthcareapis/workspace-iotconnector-fhirdestination
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.HealthcareApis/workspaces/iotconnectors/fhirdestinations.
 *
 * IoT Connector FHIR destination definition.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HealthcareApis/workspaces/{workspaceName}/iotconnectors/{iotConnectorName}/fhirdestinations/{fhirDestinationName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-04-01-preview",
      "2025-03-01-preview",
      "2024-03-31",
      "2024-03-01",
      "2023-12-01",
      "2023-11-01",
      "2023-09-06",
      "2023-02-28",
      "2022-12-01",
      "2022-10-01-preview",
      "2022-06-01",
      "2022-05-15",
      "2022-01-31-preview",
      "2021-11-01",
      "2021-06-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HealthcareApis/workspaces/{workspaceName}/iotconnectors/{iotConnectorName}/fhirdestinations/{fhirDestinationName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-04-01-preview",
      "2025-03-01-preview",
      "2024-03-31",
      "2024-03-01",
      "2023-12-01",
      "2023-11-01",
      "2023-09-06",
      "2023-02-28",
      "2022-12-01",
      "2022-10-01-preview",
      "2022-06-01",
      "2022-05-15",
      "2022-01-31-preview",
      "2021-11-01",
      "2021-06-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HealthcareApis/workspaces/{workspaceName}/iotconnectors/{iotConnectorName}/fhirdestinations/{fhirDestinationName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2025-04-01-preview",
      "2025-03-01-preview",
      "2024-03-31",
      "2024-03-01",
      "2023-12-01",
      "2023-11-01",
      "2023-09-06",
      "2023-02-28",
      "2022-12-01",
      "2022-10-01-preview",
      "2022-06-01",
      "2022-05-15",
      "2022-01-31-preview",
      "2021-11-01",
      "2021-06-01-preview",
    ],
  },
  "list:listByIotConnector": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HealthcareApis/workspaces/{workspaceName}/iotconnectors/{iotConnectorName}/fhirdestinations",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-04-01-preview",
      "2025-03-01-preview",
      "2024-03-31",
      "2024-03-01",
      "2023-12-01",
      "2023-11-01",
      "2023-09-06",
      "2023-02-28",
      "2022-12-01",
      "2022-10-01-preview",
      "2022-06-01",
      "2022-05-15",
      "2022-01-31-preview",
      "2021-11-01",
      "2021-06-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.HealthcareApis",
    "resourceType": "workspaces/iotconnectors/fhirdestinations",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HealthcareApis/workspaces/{workspaceName}/iotconnectors/{iotConnectorName}/fhirdestinations/{fhirDestinationName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "workspaceName": "workspaceName",
      "iotConnectorName": "iotConnectorName",
      "fhirDestinationName": "name",
    },
    "knownApiVersions": [
      "2025-04-01-preview",
      "2025-03-01-preview",
      "2024-03-31",
      "2024-03-01",
      "2023-12-01",
      "2023-11-01",
      "2023-09-06",
      "2023-02-28",
      "2022-12-01",
      "2022-10-01-preview",
      "2022-06-01",
      "2022-05-15",
      "2022-01-31-preview",
      "2021-11-01",
      "2021-06-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-04-01-preview",
        null,
      ],
      [
        "properties",
        "2021-11-01",
        null,
      ],
      [
        "properties.resourceIdentityResolutionType",
        "2021-11-01",
        null,
      ],
      [
        "properties.fhirServiceResourceId",
        "2021-11-01",
        null,
      ],
      [
        "properties.fhirMapping",
        "2021-11-01",
        null,
      ],
      [
        "properties.fhirMapping.content",
        "2021-11-01",
        null,
      ],
      [
        "etag",
        "2021-11-01",
        null,
      ],
      [
        "location",
        "2021-11-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const IotMappingPropertiesInput = z.object({
  "content": z.unknown().describe("The mapping.").nullish(),
});

const IotFhirDestinationPropertiesInput = z.object({
  "resourceIdentityResolutionType": z.string().describe(
    "Determines how resource identity is resolved on the destination. Known values: Create, Lookup.",
  ),
  "fhirServiceResourceId": z.string().describe(
    "Fully qualified resource id of the FHIR service to connect to.",
  ),
  "fhirMapping": IotMappingPropertiesInput.describe("FHIR Mappings"),
});

const IotMappingPropertiesCreate: z.ZodType = z.object({
  "content": z.unknown().nullish(),
});

const IotFhirDestinationPropertiesCreate: z.ZodType = z.object({
  "resourceIdentityResolutionType": z.string().nullish(),
  "fhirServiceResourceId": z.string().nullish(),
  "fhirMapping": IotMappingPropertiesCreate.nullish(),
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

const IotMappingProperties = z.looseObject({
  "content": z.unknown().describe("The mapping.").nullish(),
});

const IotFhirDestinationProperties = z.looseObject({
  "provisioningState": z.string().describe("The provisioning state.").nullish(),
  "resourceIdentityResolutionType": z.string().describe(
    "Determines how resource identity is resolved on the destination.",
  ).nullish(),
  "fhirServiceResourceId": z.string().describe(
    "Fully qualified resource id of the FHIR service to connect to.",
  ).nullish(),
  "fhirMapping": IotMappingProperties.describe("FHIR Mappings").nullish(),
});

const IotFhirDestination = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe(
    "The name of IoT Connector FHIR destination resource.",
  ).nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": IotFhirDestinationProperties.describe(
    "IoT FHIR Destination settings.",
  ).nullish(),
  "etag": z.string().describe(
    "An etag associated with the resource, used for optimistic concurrency when editing it.",
  ).nullish(),
  "location": z.string().describe("The resource location.").nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": IotFhirDestinationPropertiesCreate.nullish(),
  "etag": z.string().nullish(),
  "location": z.string().nullish(),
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
  "subscriptionId": z.string().describe(
    "Subscription ID; defaults to AZURE_SUBSCRIPTION_ID.",
  ).optional(),
  "resourceGroupName": z.string().describe("Path parameter resourceGroupName.")
    .optional(),
  "workspaceName": z.string().describe("Path parameter workspaceName.")
    .optional(),
  "iotConnectorName": z.string().describe("Path parameter iotConnectorName.")
    .optional(),
  "name": z.string().describe(
    "Name of the workspace-iotconnector-fhirdestination (path parameter fhirDestinationName).",
  ).optional(),
  "properties": IotFhirDestinationPropertiesInput.describe(
    "IoT FHIR Destination settings.",
  ).nullish(),
  "etag": z.string().describe(
    "An etag associated with the resource, used for optimistic concurrency when editing it.",
  ).nullish(),
  "location": z.string().describe(
    "The resource location. Set at create; cannot change.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.HealthcareApis/workspaces/iotconnectors/fhirdestinations. Registered at `@swamp/azure/healthcareapis/workspace-iotconnector-fhirdestination`. */
export const model = {
  type: "@swamp/azure/healthcareapis/workspace-iotconnector-fhirdestination",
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
        "Microsoft.HealthcareApis/workspaces/iotconnectors/fhirdestinations as last read from Azure",
      schema: IotFhirDestination,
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
        "A workspace-iotconnector-fhirdestination found by list, named from its ARM ID",
      schema: IotFhirDestination,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the workspace-iotconnector-fhirdestination, or converge it to the definition (PUT is idempotent).",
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
      description:
        "Gets the properties of the specified Iot Connector FHIR destination.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the workspace-iotconnector-fhirdestination is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Deletes an IoT Connector FHIR destination.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List workspace-iotconnector-fhirdestination resources; each is stored as an item named from its ARM ID. Operations: listByIotConnector.",
      arguments: z.object({
        listOperation: z.enum(["listByIotConnector"]).default(
          "listByIotConnector",
        )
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
