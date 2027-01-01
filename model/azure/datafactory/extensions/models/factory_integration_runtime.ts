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

// Auto-generated extension model for @swamp/azure/datafactory/factory-integration-runtime
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.DataFactory/factories/integrationRuntimes.
 *
 * Integration runtime resource type.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataFactory/factories/{factoryName}/integrationRuntimes/{integrationRuntimeName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-06-01",
      "2017-09-01-preview",
    ],
    "headers": [
      {
        "arg": "if-match",
        "wire": "if-match",
      },
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataFactory/factories/{factoryName}/integrationRuntimes/{integrationRuntimeName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-06-01",
      "2017-09-01-preview",
    ],
    "headers": [
      {
        "arg": "if-none-match",
        "wire": "if-none-match",
      },
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataFactory/factories/{factoryName}/integrationRuntimes/{integrationRuntimeName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-06-01",
      "2017-09-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataFactory/factories/{factoryName}/integrationRuntimes/{integrationRuntimeName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2018-06-01",
      "2017-09-01-preview",
    ],
  },
  "list:listByFactory": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataFactory/factories/{factoryName}/integrationRuntimes",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-06-01",
      "2017-09-01-preview",
    ],
  },
  "getStatus": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataFactory/factories/{factoryName}/integrationRuntimes/{integrationRuntimeName}/getStatus",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-06-01",
      "2017-09-01-preview",
    ],
  },
  "listOutboundNetworkDependenciesEndpoints": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataFactory/factories/{factoryName}/integrationRuntimes/{integrationRuntimeName}/outboundNetworkDependenciesEndpoints",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-06-01",
    ],
  },
  "getConnectionInfo": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataFactory/factories/{factoryName}/integrationRuntimes/{integrationRuntimeName}/getConnectionInfo",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-06-01",
      "2017-09-01-preview",
    ],
  },
  "regenerateAuthKey": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataFactory/factories/{factoryName}/integrationRuntimes/{integrationRuntimeName}/regenerateAuthKey",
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
      "2018-06-01",
      "2017-09-01-preview",
    ],
  },
  "listAuthKeys": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataFactory/factories/{factoryName}/integrationRuntimes/{integrationRuntimeName}/listAuthKeys",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-06-01",
      "2017-09-01-preview",
    ],
  },
  "start": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataFactory/factories/{factoryName}/integrationRuntimes/{integrationRuntimeName}/start",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-06-01",
      "2017-09-01-preview",
    ],
  },
  "stop": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataFactory/factories/{factoryName}/integrationRuntimes/{integrationRuntimeName}/stop",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2018-06-01",
      "2017-09-01-preview",
    ],
  },
  "syncCredentials": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataFactory/factories/{factoryName}/integrationRuntimes/{integrationRuntimeName}/syncCredentials",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2018-06-01",
      "2017-09-01-preview",
    ],
  },
  "getMonitoringData": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataFactory/factories/{factoryName}/integrationRuntimes/{integrationRuntimeName}/monitoringData",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-06-01",
      "2017-09-01-preview",
    ],
  },
  "upgrade": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataFactory/factories/{factoryName}/integrationRuntimes/{integrationRuntimeName}/upgrade",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2018-06-01",
      "2017-09-01-preview",
    ],
  },
  "removeLinks": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataFactory/factories/{factoryName}/integrationRuntimes/{integrationRuntimeName}/removeLinks",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "factoryNameArg",
        "wire": "factoryName",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2018-06-01",
    ],
  },
  "createLinkedIntegrationRuntime": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataFactory/factories/{factoryName}/integrationRuntimes/{integrationRuntimeName}/linkedIntegrationRuntime",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "nameArg",
        "wire": "name",
      },
      {
        "arg": "subscriptionIdArg",
        "wire": "subscriptionId",
      },
      {
        "arg": "dataFactoryName",
        "wire": "dataFactoryName",
      },
      {
        "arg": "dataFactoryLocation",
        "wire": "dataFactoryLocation",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-06-01",
    ],
  },
  "refresh": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataFactory/factories/{factoryName}/integrationRuntimes/{integrationRuntimeName}/refreshObjectMetadata",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-06-01",
    ],
  },
  "integrationRuntimeObjectMetadataGet": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataFactory/factories/{factoryName}/integrationRuntimes/{integrationRuntimeName}/getObjectMetadata",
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
      "2018-06-01",
    ],
  },
  "integrationRuntimeNodesGet": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataFactory/factories/{factoryName}/integrationRuntimes/{integrationRuntimeName}/nodes/{nodeName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-06-01",
    ],
    "pathArgs": {
      "nodeName": "nodeName",
    },
  },
  "integrationRuntimeNodesDelete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataFactory/factories/{factoryName}/integrationRuntimes/{integrationRuntimeName}/nodes/{nodeName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2018-06-01",
      "2017-09-01-preview",
    ],
    "pathArgs": {
      "nodeName": "nodeName",
    },
  },
  "integrationRuntimeNodesUpdate": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataFactory/factories/{factoryName}/integrationRuntimes/{integrationRuntimeName}/nodes/{nodeName}",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "concurrentJobsLimit",
        "wire": "concurrentJobsLimit",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-06-01",
      "2017-09-01-preview",
    ],
    "pathArgs": {
      "nodeName": "nodeName",
    },
  },
  "getIpAddress": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataFactory/factories/{factoryName}/integrationRuntimes/{integrationRuntimeName}/nodes/{nodeName}/ipAddress",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-06-01",
      "2017-09-01-preview",
    ],
    "pathArgs": {
      "nodeName": "nodeName",
    },
  },
  "enableInteractiveQuery": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataFactory/factories/{factoryName}/integrationRuntimes/{integrationRuntimeName}/enableInteractiveQuery",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "autoTerminationMinutes",
        "wire": "autoTerminationMinutes",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-06-01",
    ],
  },
  "disableInteractiveQuery": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataFactory/factories/{factoryName}/integrationRuntimes/{integrationRuntimeName}/disableInteractiveQuery",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-06-01",
    ],
  },
  "removeNode": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataFactory/factories/{factoryName}/integrationRuntimes/{integrationRuntimeName}/removeNode",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "nodeName",
        "wire": "nodeName",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2017-09-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.DataFactory",
    "resourceType": "factories/integrationRuntimes",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataFactory/factories/{factoryName}/integrationRuntimes/{integrationRuntimeName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "factoryName": "factoryName",
      "integrationRuntimeName": "name",
    },
    "knownApiVersions": [
      "2018-06-01",
      "2017-09-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2018-06-01",
        null,
      ],
      [
        "properties",
        "2018-06-01",
        null,
      ],
      [
        "properties.type",
        "2018-06-01",
        null,
      ],
      [
        "properties.description",
        "2018-06-01",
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

const IntegrationRuntimeDataFlowPropertiesCustomPropertiesItemCreate:
  z.ZodType = z.object({
    "name": z.string().nullish(),
    "value": z.string().nullish(),
  });

const IntegrationRuntimeDataFlowPropertiesCreate: z.ZodType = z.looseObject({
  "computeType": z.string().nullish(),
  "coreCount": z.number().int().nullish(),
  "timeToLive": z.number().int().nullish(),
  "cleanup": z.boolean().nullish(),
  "customProperties": z.array(
    IntegrationRuntimeDataFlowPropertiesCustomPropertiesItemCreate,
  ).nullish(),
});

const IntegrationRuntimeVNetPropertiesCreate: z.ZodType = z.looseObject({
  "vNetId": z.string().nullish(),
  "subnet": z.string().nullish(),
  "publicIPs": z.array(z.string()).nullish(),
  "subnetId": z.string().nullish(),
});

const CopyComputeScalePropertiesCreate: z.ZodType = z.looseObject({
  "dataIntegrationUnit": z.number().int().nullish(),
  "timeToLive": z.number().int().nullish(),
});

const PipelineExternalComputeScalePropertiesCreate: z.ZodType = z.looseObject({
  "timeToLive": z.number().int().nullish(),
  "numberOfPipelineNodes": z.number().int().nullish(),
  "numberOfExternalNodes": z.number().int().nullish(),
});

const IntegrationRuntimeComputePropertiesCreate: z.ZodType = z.looseObject({
  "location": z.string().nullish(),
  "nodeSize": z.string().nullish(),
  "numberOfNodes": z.number().int().nullish(),
  "maxParallelExecutionsPerNode": z.number().int().nullish(),
  "dataFlowProperties": IntegrationRuntimeDataFlowPropertiesCreate.nullish(),
  "vNetProperties": IntegrationRuntimeVNetPropertiesCreate.nullish(),
  "copyComputeScaleProperties": CopyComputeScalePropertiesCreate.nullish(),
  "pipelineExternalComputeScaleProperties":
    PipelineExternalComputeScalePropertiesCreate.nullish(),
});

const SecureStringCreate: z.ZodType = z.object({
  "type": z.literal("SecureString").nullish(),
  "value": z.string().nullish(),
});

const IntegrationRuntimeSsisCatalogInfoCreate: z.ZodType = z.looseObject({
  "catalogServerEndpoint": z.string().nullish(),
  "catalogAdminUserName": z.string().nullish(),
  "catalogAdminPassword": SecureStringCreate.nullish(),
  "catalogPricingTier": z.string().nullish(),
  "dualStandbyPairName": z.string().nullish(),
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

const SecureStringCreate2: z.ZodType = z.object({
  "type": z.literal("SecureString"),
  "value": z.string().nullish(),
});

const LinkedServiceReferenceCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "referenceName": z.string().nullish(),
  "parameters": z.record(z.string(), z.unknown().nullable()).nullish(),
});

const AzureKeyVaultSecretReferenceCreate: z.ZodType = z.object({
  "type": z.literal("AzureKeyVaultSecret"),
  "store": LinkedServiceReferenceCreate.nullish(),
  "secretName": z.unknown().nullish(),
  "secretVersion": z.unknown().nullish(),
});

const SecretBaseCreate: z.ZodType = z.union([
  SecureStringCreate2,
  AzureKeyVaultSecretReferenceCreate,
  z.object({
    "type": z.string().nullish(),
  }),
]);

const CmdkeySetupTypePropertiesCreate: z.ZodType = z.object({
  "targetName": z.unknown().nullish(),
  "userName": z.unknown().nullish(),
  "password": SecretBaseCreate.nullish(),
});

const CmdkeySetupCreate: z.ZodType = z.object({
  "type": z.literal("CmdkeySetup"),
  "typeProperties": CmdkeySetupTypePropertiesCreate.nullish(),
});

const EnvironmentVariableSetupTypePropertiesCreate: z.ZodType = z.object({
  "variableName": z.string().nullish(),
  "variableValue": z.string().nullish(),
});

const EnvironmentVariableSetupCreate: z.ZodType = z.object({
  "type": z.literal("EnvironmentVariableSetup"),
  "typeProperties": EnvironmentVariableSetupTypePropertiesCreate.nullish(),
});

const LicensedComponentSetupTypePropertiesCreate: z.ZodType = z.object({
  "componentName": z.string().nullish(),
  "licenseKey": SecretBaseCreate.nullish(),
});

const ComponentSetupCreate: z.ZodType = z.object({
  "type": z.literal("ComponentSetup"),
  "typeProperties": LicensedComponentSetupTypePropertiesCreate.nullish(),
});

const AzPowerShellSetupTypePropertiesCreate: z.ZodType = z.object({
  "version": z.string().nullish(),
});

const AzPowerShellSetupCreate: z.ZodType = z.object({
  "type": z.literal("AzPowerShellSetup"),
  "typeProperties": AzPowerShellSetupTypePropertiesCreate.nullish(),
});

const CustomSetupBaseCreate: z.ZodType = z.union([
  CmdkeySetupCreate,
  EnvironmentVariableSetupCreate,
  ComponentSetupCreate,
  AzPowerShellSetupCreate,
  z.object({
    "type": z.string().nullish(),
  }),
]);

const PackageStoreCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "packageStoreLinkedService": EntityReferenceCreate.nullish(),
});

const CredentialReferenceCreate: z.ZodType = z.looseObject({
  "type": z.string().nullish(),
  "referenceName": z.string().nullish(),
});

const IntegrationRuntimeSsisPropertiesCreate: z.ZodType = z.looseObject({
  "catalogInfo": IntegrationRuntimeSsisCatalogInfoCreate.nullish(),
  "licenseType": z.string().nullish(),
  "customSetupScriptProperties":
    IntegrationRuntimeCustomSetupScriptPropertiesCreate.nullish(),
  "dataProxyProperties": IntegrationRuntimeDataProxyPropertiesCreate.nullish(),
  "edition": z.string().nullish(),
  "expressCustomSetupProperties": z.array(CustomSetupBaseCreate).nullish(),
  "packageStores": z.array(PackageStoreCreate).nullish(),
  "credential": CredentialReferenceCreate.nullish(),
});

const IntegrationRuntimeCustomerVirtualNetworkCreate: z.ZodType = z.object({
  "subnetId": z.string().nullish(),
});

const InteractiveQueryPropertiesCreate: z.ZodType = z.object({});

const ManagedIntegrationRuntimeTypePropertiesCreate: z.ZodType = z.object({
  "computeProperties": IntegrationRuntimeComputePropertiesCreate.nullish(),
  "ssisProperties": IntegrationRuntimeSsisPropertiesCreate.nullish(),
  "customerVirtualNetwork": IntegrationRuntimeCustomerVirtualNetworkCreate
    .nullish(),
  "interactiveQuery": InteractiveQueryPropertiesCreate.nullish(),
});

const ManagedVirtualNetworkReferenceCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "referenceName": z.string().nullish(),
});

const ManagedIntegrationRuntimeCreate: z.ZodType = z.preprocess(
  dropKeys(["state"]),
  z.looseObject({
    "type": z.literal("Managed"),
    "description": z.string().nullish(),
    "typeProperties": ManagedIntegrationRuntimeTypePropertiesCreate.nullish(),
    "managedVirtualNetwork": ManagedVirtualNetworkReferenceCreate.nullish(),
  }),
);

const LinkedIntegrationRuntimeKeyAuthorizationCreate: z.ZodType = z.object({
  "authorizationType": z.literal("Key"),
  "key": SecureStringCreate.nullish(),
});

const LinkedIntegrationRuntimeRbacAuthorizationCreate: z.ZodType = z.object({
  "authorizationType": z.literal("RBAC"),
  "resourceId": z.string().nullish(),
  "credential": CredentialReferenceCreate.nullish(),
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
  "selfContainedInteractiveAuthoringEnabled": z.boolean().nullish(),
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

const IntegrationRuntime = z.looseObject({
  "type": z.string().describe("Type of integration runtime.").nullish(),
  "description": z.string().describe("Integration runtime description.")
    .nullish(),
});

const IntegrationRuntimeResource = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The integration runtime name.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": IntegrationRuntime.describe("Integration runtime properties.")
    .nullish(),
  "etag": z.string().describe(
    '"If etag is provided in the response body, it may also be provided as a header per the normal etag convention.  Entity tags are used for comparing two or more entities from the same requested resource. HTTP/1.1 uses entity tags in the etag (section 14.19), If-Match (section 14.24), If-None-Match (section 14.26), and If-Range (section 14.27) header fields.")',
  ).nullish(),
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
  "factoryName": z.string().describe("Path parameter factoryName.").optional(),
  "name": z.string().describe(
    "Name of the factory-integration-runtime (path parameter integrationRuntimeName).",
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

/** Swamp extension model for Microsoft.DataFactory/factories/integrationRuntimes. Registered at `@swamp/azure/datafactory/factory-integration-runtime`. */
export const model = {
  type: "@swamp/azure/datafactory/factory-integration-runtime",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.19.1",
      description: "Methods added: removeNode",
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
        "Microsoft.DataFactory/factories/integrationRuntimes as last read from Azure",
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
        "A factory-integration-runtime found by list, named from its ARM ID",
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
        "Create the factory-integration-runtime, or converge it to the definition (PUT is idempotent).",
      arguments: z.object({
        "if-match": z.string().describe(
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
      description: "Gets an integration runtime.",
      arguments: z.object({
        "if-none-match": z.string().describe(
          "ETag of the integration runtime entity. Should only be specified for get. If the ETag matches the existing entity tag, or if * was provided, then no content will be returned.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the factory-integration-runtime is gone.",
      arguments: z.object({
        "if-none-match": z.string().describe(
          "ETag of the integration runtime entity. Should only be specified for get. If the ETag matches the existing entity tag, or if * was provided, then no content will be returned.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Updates an integration runtime.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes an integration runtime.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List factory-integration-runtime resources; each is stored as an item named from its ARM ID. Operations: listByFactory.",
      arguments: z.object({
        listOperation: z.enum(["listByFactory"]).default("listByFactory")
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
    "getStatus": {
      description:
        "Gets detailed status information for an integration runtime.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getStatus"],
          "getStatus",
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
    "getConnectionInfo": {
      description:
        "Gets the on-premises integration runtime connection information for encrypting the on-premises data source credentials.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getConnectionInfo"],
          "getConnectionInfo",
          args,
          false,
        ),
    },
    "regenerateAuthKey": {
      description:
        "Regenerates the authentication key for an integration runtime.",
      arguments: z.object({
        "keyName": z.string().describe(
          "The name of the authentication key to regenerate. Known values: authKey1, authKey2.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["regenerateAuthKey"],
          "regenerateAuthKey",
          args,
          true,
          "secretResult",
        ),
    },
    "listAuthKeys": {
      description:
        "Retrieves the authentication keys for an integration runtime.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listAuthKeys"],
          "listAuthKeys",
          args,
          false,
          "secretResult",
        ),
    },
    "start": {
      description: "Starts a ManagedReserved type integration runtime.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["start"], "start", args, true),
    },
    "stop": {
      description: "Stops a ManagedReserved type integration runtime.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["stop"], "stop", args, true),
    },
    "syncCredentials": {
      description:
        "Force the integration runtime to synchronize credentials across integration runtime nodes, and this will override the credentials across all worker nodes with those available on the dispatcher node. If you already have the latest credential backup file, you should manually import it (preferred) on any self-hosted integration runtime node than using this API directly.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["syncCredentials"],
          "syncCredentials",
          args,
          true,
        ),
    },
    "getMonitoringData": {
      description:
        "Get the integration runtime monitoring data, which includes the monitor data for all the nodes under this integration runtime.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getMonitoringData"],
          "getMonitoringData",
          args,
          false,
        ),
    },
    "upgrade": {
      description:
        "Upgrade self-hosted integration runtime to latest version if availability.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["upgrade"], "upgrade", args, true),
    },
    "removeLinks": {
      description:
        "Remove all linked integration runtimes under specific data factory in a self-hosted integration runtime.",
      arguments: z.object({
        "factoryNameArg": z.string().describe(
          "The data factory name for linked integration runtime.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["removeLinks"],
          "removeLinks",
          args,
          true,
        ),
    },
    "createLinkedIntegrationRuntime": {
      description:
        "Create a linked integration runtime entry in a shared integration runtime.",
      arguments: z.object({
        "nameArg": z.string().describe(
          "The name of the linked integration runtime.",
        ).nullish(),
        "subscriptionIdArg": z.string().describe(
          "The ID of the subscription that the linked integration runtime belongs to.",
        ).nullish(),
        "dataFactoryName": z.string().describe(
          "The name of the data factory that the linked integration runtime belongs to.",
        ).nullish(),
        "dataFactoryLocation": z.string().describe(
          "The location of the data factory that the linked integration runtime belongs to.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["createLinkedIntegrationRuntime"],
          "createLinkedIntegrationRuntime",
          args,
          true,
        ),
    },
    "refresh": {
      description: "Refresh a SSIS integration runtime object metadata.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["refresh"], "refresh", args, true),
    },
    "integrationRuntimeObjectMetadataGet": {
      description:
        "Get a SSIS integration runtime object metadata by specified path. The return is pageable metadata list.",
      arguments: z.object({
        "metadataPath": z.string().describe("Metadata path.").nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["integrationRuntimeObjectMetadataGet"],
          "integrationRuntimeObjectMetadataGet",
          args,
          true,
        ),
    },
    "integrationRuntimeNodesGet": {
      description: "Gets a self-hosted integration runtime node.",
      arguments: z.object({
        "nodeName": z.string().describe("Path parameter nodeName."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["integrationRuntimeNodesGet"],
          "integrationRuntimeNodesGet",
          args,
          false,
        ),
    },
    "integrationRuntimeNodesDelete": {
      description: "Deletes a self-hosted integration runtime node.",
      arguments: z.object({
        "nodeName": z.string().describe("Path parameter nodeName."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["integrationRuntimeNodesDelete"],
          "integrationRuntimeNodesDelete",
          args,
          true,
        ),
    },
    "integrationRuntimeNodesUpdate": {
      description: "Updates a self-hosted integration runtime node.",
      arguments: z.object({
        "nodeName": z.string().describe("Path parameter nodeName."),
        "concurrentJobsLimit": z.number().int().describe(
          "The number of concurrent jobs permitted to run on the integration runtime node. Values between 1 and maxConcurrentJobs(inclusive) are allowed.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["integrationRuntimeNodesUpdate"],
          "integrationRuntimeNodesUpdate",
          args,
          true,
        ),
    },
    "getIpAddress": {
      description:
        "Get the IP address of self-hosted integration runtime node.",
      arguments: z.object({
        "nodeName": z.string().describe("Path parameter nodeName."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getIpAddress"],
          "getIpAddress",
          args,
          false,
        ),
    },
    "enableInteractiveQuery": {
      description:
        "Enable interactive authoring of Managed Virtual Network integration runtime.",
      arguments: z.object({
        "autoTerminationMinutes": z.number().int().describe(
          "The allowed idle time for interactive authoring.",
        ).nullish(),
      }),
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
    "disableInteractiveQuery": {
      description:
        "Disable interactive authoring of Managed Virtual Network integration runtime.",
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
    "removeNode": {
      description: "Remove a node from integration runtime.",
      arguments: z.object({
        "nodeName": z.string().describe("The name of the node to be removed.")
          .nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["removeNode"],
          "removeNode",
          args,
          true,
        ),
    },
  },
};
