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

// Auto-generated extension model for @swamp/azure/synapse/workspace-integration-runtime
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Synapse/workspaces/integrationRuntimes.
 *
 * Get an integration runtime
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
  dropKeys,
  listResources,
  type ModelContext,
  type OpDescriptor,
  patchResource,
  readState,
  type ResourceDescriptor,
  runAction,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Synapse/workspaces/{workspaceName}/integrationRuntimes/{integrationRuntimeName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-06-01-preview",
      "2021-06-01",
      "2021-05-01",
      "2021-04-01-preview",
      "2021-03-01",
      "2020-12-01",
      "2019-06-01-preview",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Synapse/workspaces/{workspaceName}/integrationRuntimes/{integrationRuntimeName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-06-01-preview",
      "2021-06-01",
      "2021-05-01",
      "2021-04-01-preview",
      "2021-03-01",
      "2020-12-01",
      "2019-06-01-preview",
    ],
    "headers": [
      {
        "arg": "If-None-Match",
        "wire": "If-None-Match",
      },
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Synapse/workspaces/{workspaceName}/integrationRuntimes/{integrationRuntimeName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-06-01-preview",
      "2021-06-01",
      "2021-05-01",
      "2021-04-01-preview",
      "2021-03-01",
      "2020-12-01",
      "2019-06-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Synapse/workspaces/{workspaceName}/integrationRuntimes/{integrationRuntimeName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2021-06-01-preview",
      "2021-06-01",
      "2021-05-01",
      "2021-04-01-preview",
      "2021-03-01",
      "2020-12-01",
      "2019-06-01-preview",
    ],
  },
  "list:listByWorkspace": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Synapse/workspaces/{workspaceName}/integrationRuntimes",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-06-01-preview",
      "2021-06-01",
      "2021-05-01",
      "2021-04-01-preview",
      "2021-03-01",
      "2020-12-01",
      "2019-06-01-preview",
    ],
  },
  "disableInteractiveQuery": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Synapse/workspaces/{workspaceName}/integrationRuntimes/{integrationRuntimeName}/disableInteractiveQuery",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2021-06-01-preview",
      "2021-06-01",
      "2021-05-01",
      "2021-04-01-preview",
      "2021-03-01",
      "2020-12-01",
      "2019-06-01-preview",
    ],
  },
  "enableInteractiveQuery": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Synapse/workspaces/{workspaceName}/integrationRuntimes/{integrationRuntimeName}/enableInteractiveQuery",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2021-06-01-preview",
      "2021-06-01",
      "2021-05-01",
      "2021-04-01-preview",
      "2021-03-01",
      "2020-12-01",
      "2019-06-01-preview",
    ],
  },
  "integrationRuntimeConnectionInfosGet": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Synapse/workspaces/{workspaceName}/integrationRuntimes/{integrationRuntimeName}/getConnectionInfo",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-06-01-preview",
      "2021-06-01",
      "2021-05-01",
      "2021-04-01-preview",
      "2021-03-01",
      "2020-12-01",
      "2019-06-01-preview",
    ],
  },
  "integrationRuntimeObjectMetadataList": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Synapse/workspaces/{workspaceName}/integrationRuntimes/{integrationRuntimeName}/getObjectMetadata",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "metadataPath",
        "wire": "metadataPath",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-06-01-preview",
      "2021-06-01",
      "2021-05-01",
      "2021-04-01-preview",
      "2021-03-01",
      "2020-12-01",
      "2019-06-01-preview",
    ],
  },
  "integrationRuntimeStatusGet": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Synapse/workspaces/{workspaceName}/integrationRuntimes/{integrationRuntimeName}/getStatus",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-06-01-preview",
      "2021-06-01",
      "2021-05-01",
      "2021-04-01-preview",
      "2021-03-01",
      "2020-12-01",
      "2019-06-01-preview",
    ],
  },
  "integrationRuntimeAuthKeysList": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Synapse/workspaces/{workspaceName}/integrationRuntimes/{integrationRuntimeName}/listAuthKeys",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-06-01-preview",
      "2021-06-01",
      "2021-05-01",
      "2021-04-01-preview",
      "2021-03-01",
      "2020-12-01",
      "2019-06-01-preview",
    ],
  },
  "integrationRuntimeMonitoringDataList": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Synapse/workspaces/{workspaceName}/integrationRuntimes/{integrationRuntimeName}/monitoringData",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-06-01-preview",
      "2021-06-01",
      "2021-05-01",
      "2021-04-01-preview",
      "2021-03-01",
      "2020-12-01",
      "2019-06-01-preview",
    ],
  },
  "listOutboundNetworkDependenciesEndpoints": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Synapse/workspaces/{workspaceName}/integrationRuntimes/{integrationRuntimeName}/outboundNetworkDependenciesEndpoints",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-06-01-preview",
      "2021-06-01",
      "2021-05-01",
      "2021-03-01",
      "2020-12-01",
    ],
  },
  "refresh": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Synapse/workspaces/{workspaceName}/integrationRuntimes/{integrationRuntimeName}/refreshObjectMetadata",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-06-01-preview",
      "2021-06-01",
      "2021-05-01",
      "2021-04-01-preview",
      "2021-03-01",
      "2020-12-01",
      "2019-06-01-preview",
    ],
  },
  "regenerate": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Synapse/workspaces/{workspaceName}/integrationRuntimes/{integrationRuntimeName}/regenerateAuthKey",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "keyName",
        "wire": "keyName",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-06-01-preview",
      "2021-06-01",
      "2021-05-01",
      "2021-04-01-preview",
      "2021-03-01",
      "2020-12-01",
      "2019-06-01-preview",
    ],
  },
  "start": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Synapse/workspaces/{workspaceName}/integrationRuntimes/{integrationRuntimeName}/start",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-06-01-preview",
      "2021-06-01",
      "2021-05-01",
      "2021-04-01-preview",
      "2021-03-01",
      "2020-12-01",
      "2019-06-01-preview",
    ],
  },
  "stop": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Synapse/workspaces/{workspaceName}/integrationRuntimes/{integrationRuntimeName}/stop",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2021-06-01-preview",
      "2021-06-01",
      "2021-05-01",
      "2021-04-01-preview",
      "2021-03-01",
      "2020-12-01",
      "2019-06-01-preview",
    ],
  },
  "integrationRuntimeCredentialsSync": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Synapse/workspaces/{workspaceName}/integrationRuntimes/{integrationRuntimeName}/syncCredentials",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2021-06-01-preview",
      "2021-06-01",
      "2021-05-01",
      "2021-04-01-preview",
      "2021-03-01",
      "2020-12-01",
      "2019-06-01-preview",
    ],
  },
  "upgrade": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Synapse/workspaces/{workspaceName}/integrationRuntimes/{integrationRuntimeName}/upgrade",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2021-06-01-preview",
      "2021-06-01",
      "2021-05-01",
      "2021-04-01-preview",
      "2021-03-01",
      "2020-12-01",
      "2019-06-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Synapse",
    "resourceType": "workspaces/integrationRuntimes",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Synapse/workspaces/{workspaceName}/integrationRuntimes/{integrationRuntimeName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "workspaceName": "workspaceName",
      "integrationRuntimeName": "name",
    },
    "knownApiVersions": [
      "2021-06-01-preview",
      "2021-06-01",
      "2021-05-01",
      "2021-04-01-preview",
      "2021-03-01",
      "2020-12-01",
      "2019-06-01-preview",
    ],
    "fieldVersions": [
      [
        "properties",
        "2020-12-01",
        null,
      ],
      [
        "properties.type",
        "2020-12-01",
        null,
      ],
      [
        "properties.description",
        "2020-12-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const IntegrationRuntimeInput = z.looseObject({
  "type": z.string().describe(
    "Type of integration runtime. Known values: Managed, SelfHosted.",
  ),
  "description": z.string().describe("Integration runtime description.")
    .nullish(),
});

const IntegrationRuntimeDataFlowPropertiesCreate: z.ZodType = z.looseObject({
  "computeType": z.string().nullish(),
  "coreCount": z.number().int().nullish(),
  "timeToLive": z.number().int().nullish(),
});

const IntegrationRuntimeVNetPropertiesCreate: z.ZodType = z.looseObject({
  "vNetId": z.string().nullish(),
  "subnet": z.string().nullish(),
  "publicIPs": z.array(z.string()).nullish(),
  "subnetId": z.string().nullish(),
});

const IntegrationRuntimeComputePropertiesCreate: z.ZodType = z.looseObject({
  "location": z.string().nullish(),
  "nodeSize": z.string().nullish(),
  "numberOfNodes": z.number().int().nullish(),
  "maxParallelExecutionsPerNode": z.number().int().nullish(),
  "dataFlowProperties": IntegrationRuntimeDataFlowPropertiesCreate.nullish(),
  "vNetProperties": IntegrationRuntimeVNetPropertiesCreate.nullish(),
});

const SecureStringCreate: z.ZodType = z.looseObject({
  "type": z.string().nullish(),
  "value": z.string().nullish(),
});

const IntegrationRuntimeSsisCatalogInfoCreate: z.ZodType = z.looseObject({
  "catalogServerEndpoint": z.string().nullish(),
  "catalogAdminUserName": z.string().nullish(),
  "catalogAdminPassword": SecureStringCreate.nullish(),
  "catalogPricingTier": z.string().nullish(),
});

const IntegrationRuntimeCustomSetupScriptPropertiesCreate: z.ZodType = z.object(
  {
    "blobContainerUri": z.string().nullish(),
    "sasToken": SecureStringCreate.nullish(),
  },
);

const EntityReferenceCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "referenceName": z.string().nullish(),
});

const IntegrationRuntimeDataProxyPropertiesCreate: z.ZodType = z.object({
  "connectVia": EntityReferenceCreate.nullish(),
  "stagingLinkedService": EntityReferenceCreate.nullish(),
  "path": z.string().nullish(),
});

const SecureStringCreate2: z.ZodType = z.looseObject({
  "type": z.literal("SecureString"),
  "value": z.string().nullish(),
});

const SecretBaseCreate: z.ZodType = z.union([
  SecureStringCreate2,
  z.object({
    "type": z.string().nullish(),
  }),
]);

const CmdkeySetupTypePropertiesCreate: z.ZodType = z.object({
  "targetName": z.unknown().nullish(),
  "userName": z.unknown().nullish(),
  "password": SecretBaseCreate.nullish(),
});

const CmdkeySetupCreate: z.ZodType = z.looseObject({
  "type": z.literal("CmdkeySetup"),
  "typeProperties": CmdkeySetupTypePropertiesCreate.nullish(),
});

const EnvironmentVariableSetupTypePropertiesCreate: z.ZodType = z.object({
  "variableName": z.string().nullish(),
  "variableValue": z.string().nullish(),
});

const EnvironmentVariableSetupCreate: z.ZodType = z.looseObject({
  "type": z.literal("EnvironmentVariableSetup"),
  "typeProperties": EnvironmentVariableSetupTypePropertiesCreate.nullish(),
});

const LicensedComponentSetupTypePropertiesCreate: z.ZodType = z.object({
  "componentName": z.string().nullish(),
  "licenseKey": SecretBaseCreate.nullish(),
});

const ComponentSetupCreate: z.ZodType = z.looseObject({
  "type": z.literal("ComponentSetup"),
  "typeProperties": LicensedComponentSetupTypePropertiesCreate.nullish(),
});

const CustomSetupBaseCreate: z.ZodType = z.union([
  CmdkeySetupCreate,
  EnvironmentVariableSetupCreate,
  ComponentSetupCreate,
  z.object({
    "type": z.string().nullish(),
  }),
]);

const IntegrationRuntimeSsisPropertiesCreate: z.ZodType = z.looseObject({
  "catalogInfo": IntegrationRuntimeSsisCatalogInfoCreate.nullish(),
  "licenseType": z.string().nullish(),
  "customSetupScriptProperties":
    IntegrationRuntimeCustomSetupScriptPropertiesCreate.nullish(),
  "dataProxyProperties": IntegrationRuntimeDataProxyPropertiesCreate.nullish(),
  "edition": z.string().nullish(),
  "expressCustomSetupProperties": z.array(CustomSetupBaseCreate).nullish(),
});

const IntegrationRuntimeCustomerVirtualNetworkCreate: z.ZodType = z.object({
  "subnetId": z.string().nullish(),
});

const ManagedIntegrationRuntimeTypePropertiesCreate: z.ZodType = z.object({
  "computeProperties": IntegrationRuntimeComputePropertiesCreate.nullish(),
  "ssisProperties": IntegrationRuntimeSsisPropertiesCreate.nullish(),
  "customerVirtualNetwork": IntegrationRuntimeCustomerVirtualNetworkCreate
    .nullish(),
});

const ManagedIntegrationRuntimeManagedVirtualNetworkReferenceCreate: z.ZodType =
  z.object({
    "referenceName": z.string().nullish(),
    "type": z.string().nullish(),
    "id": z.string().nullish(),
  });

const ManagedIntegrationRuntimeCreate: z.ZodType = z.preprocess(
  dropKeys(["provisioningState"]),
  z.looseObject({
    "type": z.literal("Managed"),
    "description": z.string().nullish(),
    "typeProperties": ManagedIntegrationRuntimeTypePropertiesCreate.nullish(),
    "managedVirtualNetwork":
      ManagedIntegrationRuntimeManagedVirtualNetworkReferenceCreate.nullish(),
  }),
);

const LinkedIntegrationRuntimeKeyAuthorizationCreate: z.ZodType = z.looseObject(
  {
    "authorizationType": z.literal("Key"),
    "key": SecureStringCreate.nullish(),
  },
);

const LinkedIntegrationRuntimeRbacAuthorizationCreate: z.ZodType = z
  .looseObject({
    "authorizationType": z.literal("RBAC"),
    "resourceId": z.string().nullish(),
  });

const LinkedIntegrationRuntimeTypeCreate: z.ZodType = z.union([
  LinkedIntegrationRuntimeKeyAuthorizationCreate,
  LinkedIntegrationRuntimeRbacAuthorizationCreate,
  z.object({
    "authorizationType": z.string().nullish(),
  }),
]);

const SelfHostedIntegrationRuntimeTypePropertiesCreate: z.ZodType = z.object({
  "linkedInfo": LinkedIntegrationRuntimeTypeCreate.nullish(),
});

const SelfHostedIntegrationRuntimeCreate: z.ZodType = z.looseObject({
  "type": z.literal("SelfHosted"),
  "description": z.string().nullish(),
  "typeProperties": SelfHostedIntegrationRuntimeTypePropertiesCreate.nullish(),
});

const IntegrationRuntimeCreate: z.ZodType = z.union([
  ManagedIntegrationRuntimeCreate,
  SelfHostedIntegrationRuntimeCreate,
  z.looseObject({
    "type": z.string().nullish(),
    "description": z.string().nullish(),
  }),
]);

const IntegrationRuntime = z.looseObject({
  "type": z.string().describe("Type of integration runtime.").nullish(),
  "description": z.string().describe("Integration runtime description.")
    .nullish(),
});

const IntegrationRuntimeResource = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the resource").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "etag": z.string().describe("Resource Etag.").nullish(),
  "properties": IntegrationRuntime.describe("Integration runtime properties.")
    .nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": IntegrationRuntimeCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "autoUpdate": z.string().nullish(),
  "updateDelayOffset": z.string().nullish(),
});

const REQUIRED: string[] = ["properties"];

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
    "Name of the workspace-integration-runtime (path parameter integrationRuntimeName).",
  ).optional(),
  "properties": IntegrationRuntimeInput.describe(
    "Integration runtime properties.",
  ).nullish(),
  "autoUpdate": z.string().describe(
    "Enables or disables the auto-update feature of the self-hosted integration runtime. See https://go.microsoft.com/fwlink/?linkid=854189. Known values: On, Off.",
  ).nullish(),
  "updateDelayOffset": z.string().describe(
    "The time offset (in hours) in the day, e.g., PT03H is 3 hours. The integration runtime auto update will happen on that time.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Synapse/workspaces/integrationRuntimes. Registered at `@swamp/azure/synapse/workspace-integration-runtime`. */
export const model = {
  type: "@swamp/azure/synapse/workspace-integration-runtime",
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
        "Microsoft.Synapse/workspaces/integrationRuntimes as last read from Azure",
      schema: IntegrationRuntimeResource,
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
        "A workspace-integration-runtime found by list, named from its ARM ID",
      schema: IntegrationRuntimeResource,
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
    create: {
      description:
        "Create the workspace-integration-runtime, or converge it to the definition (PUT is idempotent).",
      arguments: z.object({
        "If-Match": z.string().describe(
          "ETag of the integration runtime entity. Should only be specified for update, for which it should match existing entity or can be * for unconditional update.",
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
      description: "Get an integration runtime",
      arguments: z.object({
        "If-None-Match": z.string().describe(
          "ETag of the integration runtime entity. Should only be specified for get. If the ETag matches the existing entity tag, or if * was provided, then no content will be returned.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the workspace-integration-runtime is gone.",
      arguments: z.object({
        "If-None-Match": z.string().describe(
          "ETag of the integration runtime entity. Should only be specified for get. If the ETag matches the existing entity tag, or if * was provided, then no content will be returned.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update an integration runtime",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete an integration runtime",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List workspace-integration-runtime resources; each is stored as an item named from its ARM ID. Operations: listByWorkspace.",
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
    "disableInteractiveQuery": {
      description: "Disable interactive query in integration runtime",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["disableInteractiveQuery"],
          "disableInteractiveQuery",
          args,
          true,
        ),
    },
    "enableInteractiveQuery": {
      description: "Enable interactive query in integration runtime",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["enableInteractiveQuery"],
          "enableInteractiveQuery",
          args,
          true,
        ),
    },
    "integrationRuntimeConnectionInfosGet": {
      description: "Get connection info for an integration runtime",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["integrationRuntimeConnectionInfosGet"],
          "integrationRuntimeConnectionInfosGet",
          args,
          false,
        ),
    },
    "integrationRuntimeObjectMetadataList": {
      description: "Get object metadata from an integration runtime",
      arguments: z.object({
        "metadataPath": z.string().describe("Metadata path.").nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["integrationRuntimeObjectMetadataList"],
          "integrationRuntimeObjectMetadataList",
          args,
          false,
        ),
    },
    "integrationRuntimeStatusGet": {
      description: "Get the integration runtime status",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["integrationRuntimeStatusGet"],
          "integrationRuntimeStatusGet",
          args,
          false,
        ),
    },
    "integrationRuntimeAuthKeysList": {
      description: "List authentication keys in an integration runtime",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["integrationRuntimeAuthKeysList"],
          "integrationRuntimeAuthKeysList",
          args,
          false,
        ),
    },
    "integrationRuntimeMonitoringDataList": {
      description: "Get monitoring data for an integration runtime",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["integrationRuntimeMonitoringDataList"],
          "integrationRuntimeMonitoringDataList",
          args,
          false,
        ),
    },
    "listOutboundNetworkDependenciesEndpoints": {
      description:
        "Gets the list of outbound network dependencies for a given Azure-SSIS integration runtime.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listOutboundNetworkDependenciesEndpoints"],
          "listOutboundNetworkDependenciesEndpoints",
          args,
          false,
        ),
    },
    "refresh": {
      description: "Refresh the object metadata in an integration runtime",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["refresh"], "refresh", args, true),
    },
    "regenerate": {
      description:
        "Regenerate the authentication key for an integration runtime",
      arguments: z.object({
        "keyName": z.string().describe(
          "The name of the authentication key to regenerate. Known values: authKey1, authKey2.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["regenerate"],
          "regenerate",
          args,
          true,
          "secretResult",
        ),
    },
    "start": {
      description: "Start an integration runtime",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["start"], "start", args, true),
    },
    "stop": {
      description: "Stop an integration runtime",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["stop"], "stop", args, true),
    },
    "integrationRuntimeCredentialsSync": {
      description:
        "Force the integration runtime to synchronize credentials across integration runtime nodes, and this will override the credentials across all worker nodes with those available on the dispatcher node. If you already have the latest credential backup file, you should manually import it (preferred) on any self-hosted integration runtime node than using this API directly.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["integrationRuntimeCredentialsSync"],
          "integrationRuntimeCredentialsSync",
          args,
          true,
        ),
    },
    "upgrade": {
      description: "Upgrade an integration runtime",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["upgrade"], "upgrade", args, true),
    },
  },
};
