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

// Auto-generated extension model for @swamp/azure/securityinsights/data-connector-definition
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.SecurityInsights/dataConnectorDefinitions.
 *
 * An Azure resource, which encapsulate the entire info requires to display a data connector page in Azure portal,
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}/providers/Microsoft.SecurityInsights/dataConnectorDefinitions/{dataConnectorDefinitionName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-10-01-preview",
      "2025-09-01",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-04-01-preview",
      "2025-03-01",
      "2025-01-01-preview",
      "2024-10-01-preview",
      "2024-09-01",
      "2024-04-01-preview",
      "2024-01-01-preview",
      "2023-12-01-preview",
      "2023-10-01-preview",
      "2023-09-01-preview",
      "2023-08-01-preview",
      "2023-07-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}/providers/Microsoft.SecurityInsights/dataConnectorDefinitions/{dataConnectorDefinitionName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-10-01-preview",
      "2025-09-01",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-04-01-preview",
      "2025-03-01",
      "2025-01-01-preview",
      "2024-10-01-preview",
      "2024-09-01",
      "2024-04-01-preview",
      "2024-01-01-preview",
      "2023-12-01-preview",
      "2023-10-01-preview",
      "2023-09-01-preview",
      "2023-08-01-preview",
      "2023-07-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}/providers/Microsoft.SecurityInsights/dataConnectorDefinitions/{dataConnectorDefinitionName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2025-10-01-preview",
      "2025-09-01",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-04-01-preview",
      "2025-03-01",
      "2025-01-01-preview",
      "2024-10-01-preview",
      "2024-09-01",
      "2024-04-01-preview",
      "2024-01-01-preview",
      "2023-12-01-preview",
      "2023-10-01-preview",
      "2023-09-01-preview",
      "2023-08-01-preview",
      "2023-07-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}/providers/Microsoft.SecurityInsights/dataConnectorDefinitions",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-10-01-preview",
      "2025-09-01",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-04-01-preview",
      "2025-03-01",
      "2025-01-01-preview",
      "2024-10-01-preview",
      "2024-09-01",
      "2024-04-01-preview",
      "2024-01-01-preview",
      "2023-12-01-preview",
      "2023-10-01-preview",
      "2023-09-01-preview",
      "2023-08-01-preview",
      "2023-07-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.SecurityInsights",
    "resourceType": "dataConnectorDefinitions",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}/providers/Microsoft.SecurityInsights/dataConnectorDefinitions/{dataConnectorDefinitionName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "workspaceName": "workspaceName",
      "dataConnectorDefinitionName": "name",
    },
    "knownApiVersions": [
      "2025-10-01-preview",
      "2025-09-01",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-04-01-preview",
      "2025-03-01",
      "2025-01-01-preview",
      "2024-10-01-preview",
      "2024-09-01",
      "2024-04-01-preview",
      "2024-01-01-preview",
      "2023-12-01-preview",
      "2023-10-01-preview",
      "2023-09-01-preview",
      "2023-08-01-preview",
      "2023-07-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-09-01",
        null,
      ],
      [
        "kind",
        "2024-09-01",
        null,
      ],
      [
        "etag",
        "2024-09-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const GraphQueryInput: z.ZodType = z.object({
  "metricName": z.string().describe(
    "Gets or sets the metric name that the query is checking. For example: 'Total data receive'.",
  ),
  "legend": z.string().describe("Gets or sets the legend for the graph."),
  "baseQuery": z.string().describe(
    "Gets or sets the base query for the graph.\nThe base query is wrapped by Sentinel UI infra with a KQL query, that measures the volume over time.",
  ),
});

const ConnectorDataTypeInput: z.ZodType = z.object({
  "name": z.string().describe(
    "Gets or sets the name of the data type to show in the graph.",
  ),
  "lastDataReceivedQuery": z.string().describe(
    "Gets or sets the query to indicate when relevant data was last received in the workspace.",
  ),
});

const ConnectivityCriterionInput: z.ZodType = z.object({
  "type": z.string().describe("Gets or sets the type of connectivity."),
  "value": z.array(z.string()).describe(
    "Gets or sets the queries for checking connectivity.",
  ).nullish(),
});

const ConnectorDefinitionsAvailabilityInput: z.ZodType = z.object({
  "status": z.number().int().describe(
    "The exposure status of the connector to the customers. Available values are 0-4 (0=None, 1=Available, 2=FeatureFlag, 3=Internal).",
  ).nullish(),
  "isPreview": z.boolean().describe(
    "Gets or sets a value indicating whether the connector is preview.",
  ).nullish(),
});

const ResourceProviderRequiredPermissionsInput: z.ZodType = z.object({
  "read": z.boolean().describe(
    "Gets or sets a value indicating whether the permission is read action (GET).",
  ).nullish(),
  "write": z.boolean().describe(
    "Gets or sets a value indicating whether the permission is write action (PUT or PATCH).",
  ).nullish(),
  "delete": z.boolean().describe(
    "Gets or sets a value indicating whether the permission is delete action (DELETE).",
  ).nullish(),
  "action": z.boolean().describe(
    "Gets or sets a value indicating whether the permission is custom actions (POST).",
  ).nullish(),
});

const ConnectorDefinitionsResourceProviderInput: z.ZodType = z.object({
  "provider": z.string().describe("Gets or sets the provider name."),
  "permissionsDisplayText": z.string().describe(
    "Gets or sets the permissions description text.",
  ),
  "providerDisplayName": z.string().describe(
    "Gets or sets the permissions provider display name.",
  ),
  "scope": z.string().describe(
    "The scope on which the user should have permissions, in order to be able to create connections. Known values: Subscription, ResourceGroup, Workspace.",
  ),
  "requiredPermissions": ResourceProviderRequiredPermissionsInput.describe(
    'Required permissions for the connector resource provider that define in ResourceProviders.\nFor more information about the permissions see <see href="https://docs.microsoft.com/en-us/azure/role-based-access-control/role-definitions#actions-format">here</see>.',
  ),
});

const CustomPermissionDetailsInput: z.ZodType = z.object({
  "name": z.string().describe("Gets or sets the custom permissions name."),
  "description": z.string().describe(
    "Gets or sets the custom permissions description.",
  ),
});

const ConnectorDefinitionsPermissionsInput: z.ZodType = z.object({
  "tenant": z.array(z.string()).describe(
    "Gets or sets the required tenant permissions for the connector.",
  ).nullish(),
  "licenses": z.array(z.string()).describe(
    "Gets or sets the required licenses for the user to create connections.",
  ).nullish(),
  "resourceProvider": z.array(ConnectorDefinitionsResourceProviderInput)
    .describe(
      "Gets or sets the resource provider permissions required for the user to create connections.",
    ).nullish(),
  "customs": z.array(CustomPermissionDetailsInput).describe(
    "Gets or sets the customs permissions required for the user to create connections.",
  ).nullish(),
});

const InstructionStepDetailsInput: z.ZodType = z.object({
  "parameters": z.unknown().describe(
    "Gets or sets the instruction type parameters settings.",
  ),
  "type": z.string().describe("Gets or sets the instruction type name."),
});

const InstructionStepInput: z.ZodType = z.object({
  "title": z.string().describe("Gets or sets the instruction step title.")
    .nullish(),
  "description": z.string().describe(
    "Gets or sets the instruction step description.",
  ).nullish(),
  "instructions": z.array(InstructionStepDetailsInput).describe(
    "Gets or sets the instruction step details.",
  ).nullish(),
  "innerSteps": z.array(z.lazy(() => InstructionStepInput)).describe(
    "Gets or sets the inner instruction steps details.\nFor Example: instruction step 1 might contain inner instruction steps: [instruction step 1.1, instruction step 1.2].",
  ).nullish(),
});

const CustomizableConnectorUiConfigInput: z.ZodType = z.object({
  "id": z.string().describe("Gets or sets custom connector id. optional field.")
    .nullish(),
  "title": z.string().describe("Gets or sets the connector blade title."),
  "publisher": z.string().describe(
    "Gets or sets the connector publisher name.",
  ),
  "descriptionMarkdown": z.string().describe(
    "Gets or sets the connector description in markdown format.",
  ),
  "graphQueries": z.array(GraphQueryInput).describe(
    "Gets or sets the graph queries to show the current data volume over time.",
  ),
  "dataTypes": z.array(ConnectorDataTypeInput).describe(
    "Gets or sets the data types to check for last data received.",
  ),
  "connectivityCriteria": z.array(ConnectivityCriterionInput).describe(
    "Gets or sets the way the connector checks whether the connector is connected.",
  ),
  "availability": ConnectorDefinitionsAvailabilityInput.describe(
    "The exposure status of the connector to the customers.",
  ).nullish(),
  "permissions": ConnectorDefinitionsPermissionsInput.describe(
    "The required Permissions for the connector.",
  ),
  "instructionSteps": z.array(InstructionStepInput).describe(
    "Gets or sets the instruction steps to enable the connector.",
  ),
  "logo": z.string().describe(
    "Gets or sets the connector logo to be used when displaying the connector within Azure Sentinel's connector's gallery.\nThe logo value should be in SVG format.",
  ).nullish(),
  "isConnectivityCriteriasMatchSome": z.boolean().describe(
    "Gets or sets a value indicating whether to use 'OR'(SOME) or 'AND' between ConnectivityCriteria items.",
  ).nullish(),
});

const CustomizableConnectionsConfigInput: z.ZodType = z.object({
  "templateSpecName": z.string().describe(
    "Gets or sets the template name. The template includes ARM templates that can be created by the connector, usually it will be the dataConnectors ARM templates.",
  ),
  "templateSpecVersion": z.string().describe(
    "Gets or sets the template version.",
  ),
});

const CustomizableConnectorDefinitionPropertiesInput: z.ZodType = z.object({
  "createdTimeUtc": z.string().describe(
    "Gets or sets the connector definition created date in UTC format.",
  ).nullish(),
  "lastModifiedUtc": z.string().describe(
    "Gets or sets the connector definition last modified date in UTC format.",
  ).nullish(),
  "connectorUiConfig": CustomizableConnectorUiConfigInput.describe(
    "The UiConfig for 'Customizable' connector definition kind.",
  ),
  "connectionsConfig": CustomizableConnectionsConfigInput.describe(
    "The UiConfig for 'Customizable' connector definition kind.",
  ).nullish(),
});

const GraphQueryCreate: z.ZodType = z.object({
  "metricName": z.string().nullish(),
  "legend": z.string().nullish(),
  "baseQuery": z.string().nullish(),
});

const ConnectorDataTypeCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "lastDataReceivedQuery": z.string().nullish(),
});

const ConnectivityCriterionCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "value": z.array(z.string()).nullish(),
});

const ConnectorDefinitionsAvailabilityCreate: z.ZodType = z.object({
  "status": z.number().int().nullish(),
  "isPreview": z.boolean().nullish(),
});

const ResourceProviderRequiredPermissionsCreate: z.ZodType = z.object({
  "read": z.boolean().nullish(),
  "write": z.boolean().nullish(),
  "delete": z.boolean().nullish(),
  "action": z.boolean().nullish(),
});

const ConnectorDefinitionsResourceProviderCreate: z.ZodType = z.object({
  "provider": z.string().nullish(),
  "permissionsDisplayText": z.string().nullish(),
  "providerDisplayName": z.string().nullish(),
  "scope": z.string().nullish(),
  "requiredPermissions": ResourceProviderRequiredPermissionsCreate.nullish(),
});

const CustomPermissionDetailsCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "description": z.string().nullish(),
});

const ConnectorDefinitionsPermissionsCreate: z.ZodType = z.object({
  "tenant": z.array(z.string()).nullish(),
  "licenses": z.array(z.string()).nullish(),
  "resourceProvider": z.array(ConnectorDefinitionsResourceProviderCreate)
    .nullish(),
  "customs": z.array(CustomPermissionDetailsCreate).nullish(),
});

const InstructionStepDetailsCreate: z.ZodType = z.object({
  "parameters": z.unknown().nullish(),
  "type": z.string().nullish(),
});

const InstructionStepCreate: z.ZodType = z.object({
  "title": z.string().nullish(),
  "description": z.string().nullish(),
  "instructions": z.array(InstructionStepDetailsCreate).nullish(),
  "innerSteps": z.array(z.lazy(() => InstructionStepCreate)).nullish(),
});

const CustomizableConnectorUiConfigCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "title": z.string().nullish(),
  "publisher": z.string().nullish(),
  "descriptionMarkdown": z.string().nullish(),
  "graphQueries": z.array(GraphQueryCreate).nullish(),
  "dataTypes": z.array(ConnectorDataTypeCreate).nullish(),
  "connectivityCriteria": z.array(ConnectivityCriterionCreate).nullish(),
  "availability": ConnectorDefinitionsAvailabilityCreate.nullish(),
  "permissions": ConnectorDefinitionsPermissionsCreate.nullish(),
  "instructionSteps": z.array(InstructionStepCreate).nullish(),
  "logo": z.string().nullish(),
  "isConnectivityCriteriasMatchSome": z.boolean().nullish(),
});

const CustomizableConnectionsConfigCreate: z.ZodType = z.object({
  "templateSpecName": z.string().nullish(),
  "templateSpecVersion": z.string().nullish(),
});

const CustomizableConnectorDefinitionPropertiesCreate: z.ZodType = z.object({
  "createdTimeUtc": z.string().nullish(),
  "lastModifiedUtc": z.string().nullish(),
  "connectorUiConfig": CustomizableConnectorUiConfigCreate.nullish(),
  "connectionsConfig": CustomizableConnectionsConfigCreate.nullish(),
});

const SystemData: z.ZodType = z.looseObject({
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

const DataConnectorDefinition: z.ZodType = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The data connector definition name.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "kind": z.string().describe(
    "Metadata used by portal/tooling/etc to render different UX experiences for resources of the same type; e.g. ApiApps are a kind of Microsoft.Web/sites type.  If supported, the resource provider must validate and persist this value.",
  ).nullish(),
  "etag": z.string().describe("Etag of the azure resource").nullish(),
});

const CreateBodySchema: z.ZodType = z.union([
  z.object({
    "kind": z.literal("Customizable"),
    "etag": z.string().nullish(),
    "properties": CustomizableConnectorDefinitionPropertiesCreate.nullish(),
  }),
  z.object({
    "kind": z.string().nullish(),
    "etag": z.string().nullish(),
  }),
]);

const REQUIRED: string[] = ["kind"];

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
  "name": z.string().describe(
    "Name of the data-connector-definition (path parameter dataConnectorDefinitionName).",
  ).optional(),
  "kind": z.union([z.string(), z.literal("Customizable")]).describe(
    "Metadata used by portal/tooling/etc to render different UX experiences for resources of the same type; e.g. ApiApps are a kind of Microsoft.Web/sites type.  If supported, the resource provider must validate and persist this value. Known values: Customizable.",
  ).nullish(),
  "etag": z.string().describe("Etag of the azure resource").nullish(),
  "properties": CustomizableConnectorDefinitionPropertiesInput.describe(
    "Customizable properties.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.SecurityInsights/dataConnectorDefinitions. Registered at `@swamp/azure/securityinsights/data-connector-definition`. */
export const model = {
  type: "@swamp/azure/securityinsights/data-connector-definition",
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
        "Microsoft.SecurityInsights/dataConnectorDefinitions as last read from Azure",
      schema: DataConnectorDefinition,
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
        "A data-connector-definition found by list, named from its ARM ID",
      schema: DataConnectorDefinition,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the data-connector-definition, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets a data connector definition.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the data-connector-definition is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Delete the data connector definition.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List data-connector-definition resources; each is stored as an item named from its ARM ID. Operations: list.",
      arguments: z.object({
        listOperation: z.enum(["list"]).default("list")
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
