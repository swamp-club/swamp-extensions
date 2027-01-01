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

// Auto-generated extension model for @swamp/azure/healthcareapis/workspace-analyticsconnector
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.HealthcareApis/workspaces/analyticsconnectors.
 *
 * Gets the properties of the specified Analytics Connector.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HealthcareApis/workspaces/{workspaceName}/analyticsconnectors/{analyticsConnectorName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2022-10-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HealthcareApis/workspaces/{workspaceName}/analyticsconnectors/{analyticsConnectorName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2022-10-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HealthcareApis/workspaces/{workspaceName}/analyticsconnectors/{analyticsConnectorName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2022-10-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HealthcareApis/workspaces/{workspaceName}/analyticsconnectors/{analyticsConnectorName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2022-10-01-preview",
    ],
  },
  "list:listByWorkspace": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HealthcareApis/workspaces/{workspaceName}/analyticsconnectors",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2022-10-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.HealthcareApis",
    "resourceType": "workspaces/analyticsconnectors",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HealthcareApis/workspaces/{workspaceName}/analyticsconnectors/{analyticsConnectorName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "workspaceName": "workspaceName",
      "analyticsConnectorName": "name",
    },
    "knownApiVersions": [
      "2022-10-01-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const UserAssignedIdentityInput = z.object({});

const AnalyticsConnectorDataSourceInput = z.looseObject({
  "type": z.string().describe(
    "Type of data source. Known values: fhirservice.",
  ),
});

const AnalyticsConnectorMappingInput = z.looseObject({
  "type": z.string().describe(
    "Type of data mapping. Known values: fhirToParquet.",
  ),
});

const AnalyticsConnectorDataDestinationInput = z.looseObject({
  "type": z.string().describe(
    "Type of data destination. Known values: datalake.",
  ),
  "name": z.string().describe("Name of data destination.").nullish(),
});

const AnalyticsConnectorPropertiesInput = z.object({
  "dataSourceConfiguration": AnalyticsConnectorDataSourceInput.describe(
    "Data source for Analytics Connector.",
  ),
  "dataMappingConfiguration": AnalyticsConnectorMappingInput.describe(
    "Data mapping configuration for Analytics Connector.",
  ),
  "dataDestinationConfiguration": AnalyticsConnectorDataDestinationInput
    .describe("Data destination configuration for Analytics Connector."),
});

const UserAssignedIdentityCreate: z.ZodType = z.object({});

const AnalyticsConnectorFhirServiceDataSourceCreate: z.ZodType = z.looseObject({
  "type": z.literal("fhirservice"),
  "url": z.string().nullish(),
  "kind": z.string().nullish(),
});

const AnalyticsConnectorDataSourceCreate: z.ZodType = z.union([
  AnalyticsConnectorFhirServiceDataSourceCreate,
  z.looseObject({
    "type": z.string().nullish(),
  }),
]);

const AnalyticsConnectorFhirToParquetMappingCreate: z.ZodType = z.looseObject({
  "type": z.literal("fhirToParquet"),
  "filterConfigurationReference": z.string().nullish(),
  "extensionSchemaReference": z.string().nullish(),
});

const AnalyticsConnectorMappingCreate: z.ZodType = z.union([
  AnalyticsConnectorFhirToParquetMappingCreate,
  z.looseObject({
    "type": z.string().nullish(),
  }),
]);

const AnalyticsConnectorDataLakeDataDestinationCreate: z.ZodType = z
  .looseObject({
    "type": z.literal("datalake"),
    "name": z.string().nullish(),
    "dataLakeName": z.string().nullish(),
  });

const AnalyticsConnectorDataDestinationCreate: z.ZodType = z.union([
  AnalyticsConnectorDataLakeDataDestinationCreate,
  z.looseObject({
    "type": z.string().nullish(),
    "name": z.string().nullish(),
  }),
]);

const AnalyticsConnectorPropertiesCreate: z.ZodType = z.object({
  "dataSourceConfiguration": AnalyticsConnectorDataSourceCreate.nullish(),
  "dataMappingConfiguration": AnalyticsConnectorMappingCreate.nullish(),
  "dataDestinationConfiguration": AnalyticsConnectorDataDestinationCreate
    .nullish(),
});

const UserAssignedIdentityUpdate: z.ZodType = z.object({});

const UserAssignedIdentity = z.looseObject({
  "principalId": z.string().describe(
    "The principal ID of the assigned identity.",
  ).nullish(),
  "clientId": z.string().describe("The client ID of the assigned identity.")
    .nullish(),
});

const AnalyticsConnectorDataSource = z.looseObject({
  "type": z.string().describe("Type of data source.").nullish(),
});

const AnalyticsConnectorMapping = z.looseObject({
  "type": z.string().describe("Type of data mapping.").nullish(),
});

const AnalyticsConnectorDataDestination = z.looseObject({
  "type": z.string().describe("Type of data destination.").nullish(),
  "name": z.string().describe("Name of data destination.").nullish(),
});

const AnalyticsConnectorProperties = z.looseObject({
  "provisioningState": z.string().describe("The provisioning state.").nullish(),
  "dataSourceConfiguration": AnalyticsConnectorDataSource.describe(
    "Data source for Analytics Connector.",
  ).nullish(),
  "dataMappingConfiguration": AnalyticsConnectorMapping.describe(
    "Data mapping configuration for Analytics Connector.",
  ).nullish(),
  "dataDestinationConfiguration": AnalyticsConnectorDataDestination.describe(
    "Data destination configuration for Analytics Connector.",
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

const AnalyticsConnector = z.looseObject({
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "id": z.string().describe("The resource identifier.").nullish(),
  "name": z.string().describe("The resource name.").nullish(),
  "type": z.string().describe("The resource type.").nullish(),
  "etag": z.string().describe(
    "An etag associated with the resource, used for optimistic concurrency when editing it.",
  ).nullish(),
  "location": z.string().describe("The resource location.").nullish(),
  "identity": z.looseObject({
    "type": z.string().describe(
      "Type of identity being specified, currently SystemAssigned and None are allowed.",
    ).nullish(),
    "principalId": z.string().describe(
      "The service principal ID of the system assigned identity. This property will only be provided for a system assigned identity.",
    ).nullish(),
    "tenantId": z.string().describe(
      "The tenant ID of the system assigned identity. This property will only be provided for a system assigned identity.",
    ).nullish(),
    "userAssignedIdentities": z.record(
      z.string(),
      UserAssignedIdentity.nullable(),
    ).describe(
      "The set of user assigned identities associated with the resource. The userAssignedIdentities dictionary keys will be ARM resource ids in the form: '/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedIdentity/userAssignedIdentities/{identityName}. The dictionary values can be empty objects ({}) in requests.",
    ).nullish(),
  }).describe(
    "Setting indicating whether the service has a managed identity associated with it.",
  ).nullish(),
  "properties": AnalyticsConnectorProperties.describe(
    "Analytics Connector configuration.",
  ).nullish(),
  "systemData": SystemData.describe(
    "Metadata pertaining to creation and last modification of the resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "etag": z.string().nullish(),
  "location": z.string().nullish(),
  "identity": z.object({
    "type": z.string().nullish(),
    "userAssignedIdentities": z.record(
      z.string(),
      UserAssignedIdentityCreate.nullable(),
    ).nullish(),
  }).nullish(),
  "properties": AnalyticsConnectorPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "identity": z.object({
    "type": z.string().nullish(),
    "userAssignedIdentities": z.record(
      z.string(),
      UserAssignedIdentityUpdate.nullable(),
    ).nullish(),
  }).nullish(),
});

const REQUIRED: string[] = [];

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
  "workspaceName": z.string().describe("Path parameter workspaceName.")
    .optional(),
  "name": z.string().describe(
    "Name of the workspace-analyticsconnector (path parameter analyticsConnectorName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "etag": z.string().describe(
    "An etag associated with the resource, used for optimistic concurrency when editing it.",
  ).nullish(),
  "location": z.string().describe(
    "The resource location. Set at create; cannot change.",
  ).nullish(),
  "identity": z.object({
    "type": z.string().describe(
      "Type of identity being specified, currently SystemAssigned and None are allowed. Known values: None, SystemAssigned, UserAssigned, SystemAssigned,UserAssigned.",
    ),
    "userAssignedIdentities": z.record(
      z.string(),
      UserAssignedIdentityInput.nullable(),
    ).describe(
      "The set of user assigned identities associated with the resource. The userAssignedIdentities dictionary keys will be ARM resource ids in the form: '/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedIdentity/userAssignedIdentities/{identityName}. The dictionary values can be empty objects ({}) in requests.",
    ).nullish(),
  }).describe(
    "Setting indicating whether the service has a managed identity associated with it.",
  ).nullish(),
  "properties": AnalyticsConnectorPropertiesInput.describe(
    "Analytics Connector configuration.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.HealthcareApis/workspaces/analyticsconnectors. Registered at `@swamp/azure/healthcareapis/workspace-analyticsconnector`. */
export const model = {
  type: "@swamp/azure/healthcareapis/workspace-analyticsconnector",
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
        "Microsoft.HealthcareApis/workspaces/analyticsconnectors as last read from Azure",
      schema: AnalyticsConnector,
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
        "A workspace-analyticsconnector found by list, named from its ARM ID",
      schema: AnalyticsConnector,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the workspace-analyticsconnector, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets the properties of the specified Analytics Connector.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the workspace-analyticsconnector is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Patch Analytics Connector Service details.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes a Analytics Connector.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List workspace-analyticsconnector resources; each is stored as an item named from its ARM ID. Operations: listByWorkspace.",
      arguments: z.object({
        listOperation: z.enum(["listByWorkspace"]).default("listByWorkspace")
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
