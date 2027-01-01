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

// Auto-generated extension model for @swamp/azure/hybridnetwork/publisher-network-service-design-group-version
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.HybridNetwork/publishers/networkServiceDesignGroups/networkServiceDesignVersions.
 *
 * Gets information about a network service design version.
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
  runAction,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HybridNetwork/publishers/{publisherName}/networkServiceDesignGroups/{networkServiceDesignGroupName}/networkServiceDesignVersions/{networkServiceDesignVersionName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-04-15",
      "2023-09-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HybridNetwork/publishers/{publisherName}/networkServiceDesignGroups/{networkServiceDesignGroupName}/networkServiceDesignVersions/{networkServiceDesignVersionName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-04-15",
      "2023-09-01",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HybridNetwork/publishers/{publisherName}/networkServiceDesignGroups/{networkServiceDesignGroupName}/networkServiceDesignVersions/{networkServiceDesignVersionName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-04-15",
      "2023-09-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HybridNetwork/publishers/{publisherName}/networkServiceDesignGroups/{networkServiceDesignGroupName}/networkServiceDesignVersions/{networkServiceDesignVersionName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2024-04-15",
      "2023-09-01",
    ],
  },
  "list:listByNetworkServiceDesignGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HybridNetwork/publishers/{publisherName}/networkServiceDesignGroups/{networkServiceDesignGroupName}/networkServiceDesignVersions",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-04-15",
      "2023-09-01",
    ],
  },
  "updateState": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HybridNetwork/publishers/{publisherName}/networkServiceDesignGroups/{networkServiceDesignGroupName}/networkServiceDesignVersions/{networkServiceDesignVersionName}/updateState",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "versionState",
        "wire": "versionState",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-04-15",
      "2023-09-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.HybridNetwork",
    "resourceType":
      "publishers/networkServiceDesignGroups/networkServiceDesignVersions",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HybridNetwork/publishers/{publisherName}/networkServiceDesignGroups/{networkServiceDesignGroupName}/networkServiceDesignVersions/{networkServiceDesignVersionName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "publisherName": "publisherName",
      "networkServiceDesignGroupName": "networkServiceDesignGroupName",
      "networkServiceDesignVersionName": "name",
    },
    "knownApiVersions": [
      "2024-04-15",
      "2023-09-01",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const ReferencedResourceInput = z.object({
  "id": z.string().describe("Resource ID.").nullish(),
});

const NfviDetailsInput = z.object({
  "name": z.string().describe("The nfvi name.").nullish(),
  "type": z.string().describe("The nfvi type.").nullish(),
});

const DependsOnProfileInput = z.object({
  "installDependsOn": z.array(z.string()).describe(
    "Application installation operation dependency.",
  ).nullish(),
  "uninstallDependsOn": z.array(z.string()).describe(
    "Application deletion operation dependency.",
  ).nullish(),
  "updateDependsOn": z.array(z.string()).describe(
    "Application update operation dependency.",
  ).nullish(),
});

const ResourceElementTemplateInput = z.looseObject({
  "name": z.string().describe("Name of the resource element template.")
    .nullish(),
  "type": z.string().describe(
    "The resource element template type. Known values: Unknown, ArmResourceDefinition, NetworkFunctionDefinition.",
  ),
  "dependsOnProfile": DependsOnProfileInput.describe("The depends on profile.")
    .nullish(),
});

const NetworkServiceDesignVersionPropertiesFormatInput = z.object({
  "description": z.string().describe(
    "The network service design version description.",
  ).nullish(),
  "configurationGroupSchemaReferences": z.record(
    z.string(),
    ReferencedResourceInput.nullable(),
  ).describe("The configuration schemas to used to define the values.")
    .nullish(),
  "nfvisFromSite": z.record(z.string(), NfviDetailsInput.nullable()).describe(
    "The nfvis from the site.",
  ).nullish(),
  "resourceElementTemplates": z.array(ResourceElementTemplateInput).describe(
    "List of resource element template",
  ).nullish(),
});

const ReferencedResourceCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const NfviDetailsCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "type": z.string().nullish(),
});

const DependsOnProfileCreate: z.ZodType = z.object({
  "installDependsOn": z.array(z.string()).nullish(),
  "uninstallDependsOn": z.array(z.string()).nullish(),
  "updateDependsOn": z.array(z.string()).nullish(),
});

const NSDArtifactProfileCreate: z.ZodType = z.object({
  "artifactStoreReference": ReferencedResourceCreate.nullish(),
  "artifactName": z.string().nullish(),
  "artifactVersion": z.string().nullish(),
});

const ArmResourceDefinitionResourceElementTemplateCreate: z.ZodType = z.object({
  "templateType": z.string().nullish(),
  "parameterValues": z.string().nullish(),
  "artifactProfile": NSDArtifactProfileCreate.nullish(),
});

const ArmResourceDefinitionResourceElementTemplateDetailsCreate: z.ZodType = z
  .looseObject({
    "name": z.string().nullish(),
    "type": z.literal("ArmResourceDefinition"),
    "dependsOnProfile": DependsOnProfileCreate.nullish(),
    "configuration": ArmResourceDefinitionResourceElementTemplateCreate
      .nullish(),
  });

const NetworkFunctionDefinitionResourceElementTemplateDetailsCreate: z.ZodType =
  z.looseObject({
    "name": z.string().nullish(),
    "type": z.literal("NetworkFunctionDefinition"),
    "dependsOnProfile": DependsOnProfileCreate.nullish(),
    "configuration": ArmResourceDefinitionResourceElementTemplateCreate
      .nullish(),
  });

const ResourceElementTemplateCreate: z.ZodType = z.union([
  ArmResourceDefinitionResourceElementTemplateDetailsCreate,
  NetworkFunctionDefinitionResourceElementTemplateDetailsCreate,
  z.object({
    "name": z.string().nullish(),
    "type": z.string().nullish(),
    "dependsOnProfile": DependsOnProfileCreate.nullish(),
  }),
]);

const NetworkServiceDesignVersionPropertiesFormatCreate: z.ZodType = z.object({
  "description": z.string().nullish(),
  "configurationGroupSchemaReferences": z.record(
    z.string(),
    ReferencedResourceCreate.nullable(),
  ).nullish(),
  "nfvisFromSite": z.record(z.string(), NfviDetailsCreate.nullable()).nullish(),
  "resourceElementTemplates": z.array(ResourceElementTemplateCreate).nullish(),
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

const ReferencedResource = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
});

const NfviDetails = z.looseObject({
  "name": z.string().describe("The nfvi name.").nullish(),
  "type": z.string().describe("The nfvi type.").nullish(),
});

const DependsOnProfile = z.looseObject({
  "installDependsOn": z.array(z.string()).describe(
    "Application installation operation dependency.",
  ).nullish(),
  "uninstallDependsOn": z.array(z.string()).describe(
    "Application deletion operation dependency.",
  ).nullish(),
  "updateDependsOn": z.array(z.string()).describe(
    "Application update operation dependency.",
  ).nullish(),
});

const ResourceElementTemplate = z.looseObject({
  "name": z.string().describe("Name of the resource element template.")
    .nullish(),
  "type": z.string().describe("The resource element template type.").nullish(),
  "dependsOnProfile": DependsOnProfile.describe("The depends on profile.")
    .nullish(),
});

const NetworkServiceDesignVersionPropertiesFormat = z.looseObject({
  "provisioningState": z.string().describe(
    "The provisioning state of the network service design version resource.",
  ).nullish(),
  "versionState": z.string().describe(
    "The network service design version state.",
  ).nullish(),
  "description": z.string().describe(
    "The network service design version description.",
  ).nullish(),
  "configurationGroupSchemaReferences": z.record(
    z.string(),
    ReferencedResource.nullable(),
  ).describe("The configuration schemas to used to define the values.")
    .nullish(),
  "nfvisFromSite": z.record(z.string(), NfviDetails.nullable()).describe(
    "The nfvis from the site.",
  ).nullish(),
  "resourceElementTemplates": z.array(ResourceElementTemplate).describe(
    "List of resource element template",
  ).nullish(),
});

const NetworkServiceDesignVersion = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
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
  "properties": NetworkServiceDesignVersionPropertiesFormat.describe(
    "network service design version properties.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": NetworkServiceDesignVersionPropertiesFormatCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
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
  "publisherName": z.string().describe("Path parameter publisherName.")
    .optional(),
  "networkServiceDesignGroupName": z.string().describe(
    "Path parameter networkServiceDesignGroupName.",
  ).optional(),
  "name": z.string().describe(
    "Name of the publisher-network-service-design-group-version (path parameter networkServiceDesignVersionName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": NetworkServiceDesignVersionPropertiesFormatInput.describe(
    "network service design version properties.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.HybridNetwork/publishers/networkServiceDesignGroups/networkServiceDesignVersions. Registered at `@swamp/azure/hybridnetwork/publisher-network-service-design-group-version`. */
export const model = {
  type:
    "@swamp/azure/hybridnetwork/publisher-network-service-design-group-version",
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
        "Microsoft.HybridNetwork/publishers/networkServiceDesignGroups/networkServiceDesignVersions as last read from Azure",
      schema: NetworkServiceDesignVersion,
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
        "A publisher-network-service-design-group-version found by list, named from its ARM ID",
      schema: NetworkServiceDesignVersion,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the publisher-network-service-design-group-version, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets information about a network service design version.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the publisher-network-service-design-group-version is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Updates a network service design version resource.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes the specified network service design version.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List publisher-network-service-design-group-version resources; each is stored as an item named from its ARM ID. Operations: listByNetworkServiceDesignGroup.",
      arguments: z.object({
        listOperation: z.enum(["listByNetworkServiceDesignGroup"]).default(
          "listByNetworkServiceDesignGroup",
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
    "updateState": {
      description: "Update network service design version state.",
      arguments: z.object({
        "versionState": z.string().describe(
          "The network service design version state. Known values: Unknown, Preview, Active, Deprecated. Set at create; cannot change.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["updateState"],
          "updateState",
          args,
          true,
        ),
    },
  },
};
