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

// Auto-generated extension model for @swamp/azure/hybridnetwork/publisher-network-function-definition-group-version
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.HybridNetwork/publishers/networkFunctionDefinitionGroups/networkFunctionDefinitionVersions.
 *
 * Gets information about a network function definition version.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HybridNetwork/publishers/{publisherName}/networkFunctionDefinitionGroups/{networkFunctionDefinitionGroupName}/networkFunctionDefinitionVersions/{networkFunctionDefinitionVersionName}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HybridNetwork/publishers/{publisherName}/networkFunctionDefinitionGroups/{networkFunctionDefinitionGroupName}/networkFunctionDefinitionVersions/{networkFunctionDefinitionVersionName}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HybridNetwork/publishers/{publisherName}/networkFunctionDefinitionGroups/{networkFunctionDefinitionGroupName}/networkFunctionDefinitionVersions/{networkFunctionDefinitionVersionName}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HybridNetwork/publishers/{publisherName}/networkFunctionDefinitionGroups/{networkFunctionDefinitionGroupName}/networkFunctionDefinitionVersions/{networkFunctionDefinitionVersionName}",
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
  "list:listByNetworkFunctionDefinitionGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HybridNetwork/publishers/{publisherName}/networkFunctionDefinitionGroups/{networkFunctionDefinitionGroupName}/networkFunctionDefinitionVersions",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HybridNetwork/publishers/{publisherName}/networkFunctionDefinitionGroups/{networkFunctionDefinitionGroupName}/networkFunctionDefinitionVersions/{networkFunctionDefinitionVersionName}/updateState",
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
      "publishers/networkFunctionDefinitionGroups/networkFunctionDefinitionVersions",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HybridNetwork/publishers/{publisherName}/networkFunctionDefinitionGroups/{networkFunctionDefinitionGroupName}/networkFunctionDefinitionVersions/{networkFunctionDefinitionVersionName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "publisherName": "publisherName",
      "networkFunctionDefinitionGroupName":
        "networkFunctionDefinitionGroupName",
      "networkFunctionDefinitionVersionName": "name",
    },
    "knownApiVersions": [
      "2024-04-15",
      "2023-09-01",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const NetworkFunctionDefinitionVersionPropertiesFormatInput = z.looseObject({
  "description": z.string().describe(
    "The network function definition version description.",
  ).nullish(),
  "deployParameters": z.string().describe(
    "The deployment parameters of the network function definition version.",
  ).nullish(),
  "networkFunctionType": z.string().describe(
    "The network function type. Known values: Unknown, VirtualNetworkFunction, ContainerizedNetworkFunction.",
  ),
});

const DependsOnProfileCreate: z.ZodType = z.object({
  "installDependsOn": z.array(z.string()).nullish(),
  "uninstallDependsOn": z.array(z.string()).nullish(),
  "updateDependsOn": z.array(z.string()).nullish(),
});

const ReferencedResourceCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const HelmArtifactProfileCreate: z.ZodType = z.object({
  "helmPackageName": z.string().nullish(),
  "helmPackageVersionRange": z.string().nullish(),
  "registryValuesPaths": z.array(z.string()).nullish(),
  "imagePullSecretsValuesPaths": z.array(z.string()).nullish(),
});

const AzureArcKubernetesArtifactProfileCreate: z.ZodType = z.object({
  "artifactStore": ReferencedResourceCreate.nullish(),
  "helmArtifactProfile": HelmArtifactProfileCreate.nullish(),
});

const HelmInstallOptionsCreate: z.ZodType = z.object({
  "atomic": z.string().nullish(),
  "wait": z.string().nullish(),
  "timeout": z.string().nullish(),
});

const HelmUpgradeOptionsCreate: z.ZodType = z.object({
  "atomic": z.string().nullish(),
  "wait": z.string().nullish(),
  "timeout": z.string().nullish(),
});

const HelmMappingRuleProfileCreate: z.ZodType = z.object({
  "releaseNamespace": z.string().nullish(),
  "releaseName": z.string().nullish(),
  "helmPackageVersion": z.string().nullish(),
  "values": z.string().nullish(),
  "options": z.object({
    "installOptions": HelmInstallOptionsCreate.nullish(),
    "upgradeOptions": HelmUpgradeOptionsCreate.nullish(),
  }).nullish(),
});

const AzureArcKubernetesDeployMappingRuleProfileCreate: z.ZodType = z.object({
  "applicationEnablement": z.string().nullish(),
  "helmMappingRuleProfile": HelmMappingRuleProfileCreate.nullish(),
});

const AzureArcKubernetesHelmApplicationCreate: z.ZodType = z.looseObject({
  "name": z.string().nullish(),
  "dependsOnProfile": DependsOnProfileCreate.nullish(),
  "artifactType": z.literal("HelmPackage"),
  "artifactProfile": AzureArcKubernetesArtifactProfileCreate.nullish(),
  "deployParametersMappingRuleProfile":
    AzureArcKubernetesDeployMappingRuleProfileCreate.nullish(),
});

const AzureArcKubernetesNetworkFunctionApplicationCreate: z.ZodType = z.union([
  AzureArcKubernetesHelmApplicationCreate,
  z.object({
    "name": z.string().nullish(),
    "dependsOnProfile": DependsOnProfileCreate.nullish(),
    "artifactType": z.string().nullish(),
  }),
]);

const AzureArcKubernetesNetworkFunctionTemplateCreate: z.ZodType = z
  .looseObject({
    "nfviType": z.literal("AzureArcKubernetes"),
    "networkFunctionApplications": z.array(
      AzureArcKubernetesNetworkFunctionApplicationCreate,
    ).nullish(),
  });

const ContainerizedNetworkFunctionTemplateCreate: z.ZodType = z.union([
  AzureArcKubernetesNetworkFunctionTemplateCreate,
  z.object({
    "nfviType": z.string().nullish(),
  }),
]);

const ContainerizedNetworkFunctionDefinitionVersionCreate: z.ZodType = z
  .preprocess(
    dropKeys(["provisioningState", "versionState"]),
    z.looseObject({
      "description": z.string().nullish(),
      "deployParameters": z.string().nullish(),
      "networkFunctionType": z.literal("ContainerizedNetworkFunction"),
      "networkFunctionTemplate": ContainerizedNetworkFunctionTemplateCreate
        .nullish(),
    }),
  );

const VhdImageArtifactProfileCreate: z.ZodType = z.object({
  "vhdName": z.string().nullish(),
  "vhdVersion": z.string().nullish(),
});

const AzureCoreVhdImageArtifactProfileCreate: z.ZodType = z.object({
  "artifactStore": ReferencedResourceCreate.nullish(),
  "vhdArtifactProfile": VhdImageArtifactProfileCreate.nullish(),
});

const VhdImageMappingRuleProfileCreate: z.ZodType = z.object({
  "userConfiguration": z.string().nullish(),
});

const AzureCoreVhdImageDeployMappingRuleProfileCreate: z.ZodType = z.object({
  "applicationEnablement": z.string().nullish(),
  "vhdImageMappingRuleProfile": VhdImageMappingRuleProfileCreate.nullish(),
});

const AzureCoreNetworkFunctionVhdApplicationCreate: z.ZodType = z.looseObject({
  "name": z.string().nullish(),
  "dependsOnProfile": DependsOnProfileCreate.nullish(),
  "artifactType": z.literal("VhdImageFile"),
  "artifactProfile": AzureCoreVhdImageArtifactProfileCreate.nullish(),
  "deployParametersMappingRuleProfile":
    AzureCoreVhdImageDeployMappingRuleProfileCreate.nullish(),
});

const ArmTemplateArtifactProfileCreate: z.ZodType = z.object({
  "templateName": z.string().nullish(),
  "templateVersion": z.string().nullish(),
});

const AzureCoreArmTemplateArtifactProfileCreate: z.ZodType = z.object({
  "artifactStore": ReferencedResourceCreate.nullish(),
  "templateArtifactProfile": ArmTemplateArtifactProfileCreate.nullish(),
});

const ArmTemplateMappingRuleProfileCreate: z.ZodType = z.object({
  "templateParameters": z.string().nullish(),
});

const AzureCoreArmTemplateDeployMappingRuleProfileCreate: z.ZodType = z.object({
  "applicationEnablement": z.string().nullish(),
  "templateMappingRuleProfile": ArmTemplateMappingRuleProfileCreate.nullish(),
});

const AzureCoreNetworkFunctionArmTemplateApplicationCreate: z.ZodType = z
  .looseObject({
    "name": z.string().nullish(),
    "dependsOnProfile": DependsOnProfileCreate.nullish(),
    "artifactType": z.literal("ArmTemplate"),
    "artifactProfile": AzureCoreArmTemplateArtifactProfileCreate.nullish(),
    "deployParametersMappingRuleProfile":
      AzureCoreArmTemplateDeployMappingRuleProfileCreate.nullish(),
  });

const AzureCoreNetworkFunctionApplicationCreate: z.ZodType = z.union([
  AzureCoreNetworkFunctionVhdApplicationCreate,
  AzureCoreNetworkFunctionArmTemplateApplicationCreate,
  z.object({
    "name": z.string().nullish(),
    "dependsOnProfile": DependsOnProfileCreate.nullish(),
    "artifactType": z.string().nullish(),
  }),
]);

const AzureCoreNetworkFunctionTemplateCreate: z.ZodType = z.looseObject({
  "nfviType": z.literal("AzureCore"),
  "networkFunctionApplications": z.array(
    AzureCoreNetworkFunctionApplicationCreate,
  ).nullish(),
});

const ImageArtifactProfileCreate: z.ZodType = z.object({
  "imageName": z.string().nullish(),
  "imageVersion": z.string().nullish(),
});

const AzureOperatorNexusImageArtifactProfileCreate: z.ZodType = z.object({
  "artifactStore": ReferencedResourceCreate.nullish(),
  "imageArtifactProfile": ImageArtifactProfileCreate.nullish(),
});

const ImageMappingRuleProfileCreate: z.ZodType = z.object({
  "userConfiguration": z.string().nullish(),
});

const AzureOperatorNexusImageDeployMappingRuleProfileCreate: z.ZodType = z
  .object({
    "applicationEnablement": z.string().nullish(),
    "imageMappingRuleProfile": ImageMappingRuleProfileCreate.nullish(),
  });

const AzureOperatorNexusNetworkFunctionImageApplicationCreate: z.ZodType = z
  .looseObject({
    "name": z.string().nullish(),
    "dependsOnProfile": DependsOnProfileCreate.nullish(),
    "artifactType": z.literal("ImageFile"),
    "artifactProfile": AzureOperatorNexusImageArtifactProfileCreate.nullish(),
    "deployParametersMappingRuleProfile":
      AzureOperatorNexusImageDeployMappingRuleProfileCreate.nullish(),
  });

const AzureOperatorNexusArmTemplateArtifactProfileCreate: z.ZodType = z.object({
  "artifactStore": ReferencedResourceCreate.nullish(),
  "templateArtifactProfile": ArmTemplateArtifactProfileCreate.nullish(),
});

const AzureOperatorNexusArmTemplateDeployMappingRuleProfileCreate: z.ZodType = z
  .object({
    "applicationEnablement": z.string().nullish(),
    "templateMappingRuleProfile": ArmTemplateMappingRuleProfileCreate.nullish(),
  });

const AzureOperatorNexusNetworkFunctionArmTemplateApplicationCreate: z.ZodType =
  z.looseObject({
    "name": z.string().nullish(),
    "dependsOnProfile": DependsOnProfileCreate.nullish(),
    "artifactType": z.literal("ArmTemplate"),
    "artifactProfile": AzureOperatorNexusArmTemplateArtifactProfileCreate
      .nullish(),
    "deployParametersMappingRuleProfile":
      AzureOperatorNexusArmTemplateDeployMappingRuleProfileCreate.nullish(),
  });

const AzureOperatorNexusNetworkFunctionApplicationCreate: z.ZodType = z.union([
  AzureOperatorNexusNetworkFunctionImageApplicationCreate,
  AzureOperatorNexusNetworkFunctionArmTemplateApplicationCreate,
  z.object({
    "name": z.string().nullish(),
    "dependsOnProfile": DependsOnProfileCreate.nullish(),
    "artifactType": z.string().nullish(),
  }),
]);

const AzureOperatorNexusNetworkFunctionTemplateCreate: z.ZodType = z
  .looseObject({
    "nfviType": z.literal("AzureOperatorNexus"),
    "networkFunctionApplications": z.array(
      AzureOperatorNexusNetworkFunctionApplicationCreate,
    ).nullish(),
  });

const VirtualNetworkFunctionTemplateCreate: z.ZodType = z.union([
  AzureCoreNetworkFunctionTemplateCreate,
  AzureOperatorNexusNetworkFunctionTemplateCreate,
  z.object({
    "nfviType": z.string().nullish(),
  }),
]);

const VirtualNetworkFunctionNetworkFunctionDefinitionVersionCreate: z.ZodType =
  z.preprocess(
    dropKeys(["provisioningState", "versionState"]),
    z.looseObject({
      "description": z.string().nullish(),
      "deployParameters": z.string().nullish(),
      "networkFunctionType": z.literal("VirtualNetworkFunction"),
      "networkFunctionTemplate": VirtualNetworkFunctionTemplateCreate.nullish(),
    }),
  );

const NetworkFunctionDefinitionVersionPropertiesFormatCreate: z.ZodType = z
  .union([
    ContainerizedNetworkFunctionDefinitionVersionCreate,
    VirtualNetworkFunctionNetworkFunctionDefinitionVersionCreate,
    z.object({
      "description": z.string().nullish(),
      "deployParameters": z.string().nullish(),
      "networkFunctionType": z.string().nullish(),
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

const NetworkFunctionDefinitionVersionPropertiesFormat = z.looseObject({
  "provisioningState": z.string().describe(
    "The provisioning state of the network function definition version resource.",
  ).nullish(),
  "versionState": z.string().describe(
    "The network function definition version state.",
  ).nullish(),
  "description": z.string().describe(
    "The network function definition version description.",
  ).nullish(),
  "deployParameters": z.string().describe(
    "The deployment parameters of the network function definition version.",
  ).nullish(),
  "networkFunctionType": z.string().describe("The network function type.")
    .nullish(),
});

const NetworkFunctionDefinitionVersion = z.looseObject({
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
  "properties": NetworkFunctionDefinitionVersionPropertiesFormat.describe(
    "Network function definition version properties.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": NetworkFunctionDefinitionVersionPropertiesFormatCreate
    .nullish(),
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
  "networkFunctionDefinitionGroupName": z.string().describe(
    "Path parameter networkFunctionDefinitionGroupName.",
  ).optional(),
  "name": z.string().describe(
    "Name of the publisher-network-function-definition-group-version (path parameter networkFunctionDefinitionVersionName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": NetworkFunctionDefinitionVersionPropertiesFormatInput.describe(
    "Network function definition version properties.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.HybridNetwork/publishers/networkFunctionDefinitionGroups/networkFunctionDefinitionVersions. Registered at `@swamp/azure/hybridnetwork/publisher-network-function-definition-group-version`. */
export const model = {
  type:
    "@swamp/azure/hybridnetwork/publisher-network-function-definition-group-version",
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
        "Microsoft.HybridNetwork/publishers/networkFunctionDefinitionGroups/networkFunctionDefinitionVersions as last read from Azure",
      schema: NetworkFunctionDefinitionVersion,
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
        "A publisher-network-function-definition-group-version found by list, named from its ARM ID",
      schema: NetworkFunctionDefinitionVersion,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the publisher-network-function-definition-group-version, or converge it to the definition (PUT is idempotent).",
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
        "Gets information about a network function definition version.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the publisher-network-function-definition-group-version is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Updates a network function definition version resource.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes the specified network function definition version.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List publisher-network-function-definition-group-version resources; each is stored as an item named from its ARM ID. Operations: listByNetworkFunctionDefinitionGroup.",
      arguments: z.object({
        listOperation: z.enum(["listByNetworkFunctionDefinitionGroup"]).default(
          "listByNetworkFunctionDefinitionGroup",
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
      description: "Update network function definition version state.",
      arguments: z.object({
        "versionState": z.string().describe(
          "The network function definition version state. Only the 'Active' and 'Deprecated' states are allowed for updates. Other states are used for internal state transitioning. Known values: Unknown, Preview, Validating, ValidationFailed, Active, Deprecated. Set at create; cannot change.",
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
