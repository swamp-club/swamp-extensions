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

// Auto-generated extension model for @swamp/azure/kubernetesconfiguration/source-control-configuration
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.KubernetesConfiguration/sourceControlConfigurations.
 *
 * Gets details of the Source Control Configuration.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{clusterRp}/{clusterResourceName}/{clusterName}/providers/Microsoft.KubernetesConfiguration/sourceControlConfigurations/{sourceControlConfigurationName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-05-01",
      "2022-11-01",
      "2022-07-01",
      "2022-03-01",
      "2022-01-01-preview",
      "2021-11-01-preview",
      "2021-05-01-preview",
      "2021-03-01",
      "2020-10-01-preview",
      "2020-07-01-preview",
      "2019-11-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{clusterRp}/{clusterResourceName}/{clusterName}/providers/Microsoft.KubernetesConfiguration/sourceControlConfigurations/{sourceControlConfigurationName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-05-01",
      "2022-11-01",
      "2022-07-01",
      "2022-03-01",
      "2022-01-01-preview",
      "2021-11-01-preview",
      "2021-05-01-preview",
      "2021-03-01",
      "2020-10-01-preview",
      "2020-07-01-preview",
      "2019-11-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{clusterRp}/{clusterResourceName}/{clusterName}/providers/Microsoft.KubernetesConfiguration/sourceControlConfigurations/{sourceControlConfigurationName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2023-05-01",
      "2022-11-01",
      "2022-07-01",
      "2022-03-01",
      "2022-01-01-preview",
      "2021-11-01-preview",
      "2021-05-01-preview",
      "2021-03-01",
      "2020-10-01-preview",
      "2020-07-01-preview",
      "2019-11-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{clusterRp}/{clusterResourceName}/{clusterName}/providers/Microsoft.KubernetesConfiguration/sourceControlConfigurations",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-05-01",
      "2022-11-01",
      "2022-07-01",
      "2022-03-01",
      "2022-01-01-preview",
      "2021-11-01-preview",
      "2021-05-01-preview",
      "2021-03-01",
      "2020-10-01-preview",
      "2020-07-01-preview",
      "2019-11-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.KubernetesConfiguration",
    "resourceType": "sourceControlConfigurations",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{clusterRp}/{clusterResourceName}/{clusterName}/providers/Microsoft.KubernetesConfiguration/sourceControlConfigurations/{sourceControlConfigurationName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "clusterRp": "clusterRp",
      "clusterResourceName": "clusterResourceName",
      "clusterName": "clusterName",
      "sourceControlConfigurationName": "name",
    },
    "knownApiVersions": [
      "2023-05-01",
      "2022-11-01",
      "2022-07-01",
      "2022-03-01",
      "2022-01-01-preview",
      "2021-11-01-preview",
      "2021-05-01-preview",
      "2021-03-01",
      "2020-10-01-preview",
      "2020-07-01-preview",
      "2019-11-01-preview",
    ],
    "fieldVersions": [
      [
        "properties",
        "2021-03-01",
        null,
      ],
      [
        "properties.repositoryUrl",
        "2021-03-01",
        null,
      ],
      [
        "properties.operatorNamespace",
        "2021-03-01",
        null,
      ],
      [
        "properties.operatorInstanceName",
        "2021-03-01",
        null,
      ],
      [
        "properties.operatorType",
        "2021-03-01",
        null,
      ],
      [
        "properties.operatorParams",
        "2021-03-01",
        null,
      ],
      [
        "properties.configurationProtectedSettings",
        "2021-03-01",
        null,
      ],
      [
        "properties.operatorScope",
        "2021-03-01",
        null,
      ],
      [
        "properties.sshKnownHostsContents",
        "2021-03-01",
        null,
      ],
      [
        "properties.enableHelmOperator",
        "2021-03-01",
        null,
      ],
      [
        "properties.helmOperatorProperties",
        "2021-03-01",
        null,
      ],
      [
        "properties.helmOperatorProperties.chartVersion",
        "2021-03-01",
        null,
      ],
      [
        "properties.helmOperatorProperties.chartValues",
        "2021-03-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const HelmOperatorPropertiesInput = z.object({
  "chartVersion": z.string().describe("Version of the operator Helm chart.")
    .nullish(),
  "chartValues": z.string().describe(
    "Values override for the operator Helm chart.",
  ).nullish(),
});

const HelmOperatorPropertiesCreate: z.ZodType = z.object({
  "chartVersion": z.string().nullish(),
  "chartValues": z.string().nullish(),
});

const HelmOperatorProperties = z.looseObject({
  "chartVersion": z.string().describe("Version of the operator Helm chart.")
    .nullish(),
  "chartValues": z.string().describe(
    "Values override for the operator Helm chart.",
  ).nullish(),
});

const ComplianceStatus = z.looseObject({
  "complianceState": z.string().describe(
    "The compliance state of the configuration.",
  ).nullish(),
  "lastConfigApplied": z.string().describe(
    "Datetime the configuration was last applied.",
  ).nullish(),
  "message": z.string().describe(
    "Message from when the configuration was applied.",
  ).nullish(),
  "messageLevel": z.string().describe("Level of the message.").nullish(),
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

const SourceControlConfiguration = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the resource").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "properties": z.looseObject({
    "repositoryUrl": z.string().describe("Url of the SourceControl Repository.")
      .nullish(),
    "operatorNamespace": z.string().describe(
      "The namespace to which this operator is installed to. Maximum of 253 lower case alphanumeric characters, hyphen and period only.",
    ).nullish(),
    "operatorInstanceName": z.string().describe(
      "Instance name of the operator - identifying the specific configuration.",
    ).nullish(),
    "operatorType": z.string().describe("Type of the operator").nullish(),
    "operatorParams": z.string().describe(
      "Any Parameters for the Operator instance in string format.",
    ).nullish(),
    "configurationProtectedSettings": z.record(
      z.string(),
      z.string().nullable(),
    ).describe(
      "Name-value pairs of protected configuration settings for the configuration",
    ).nullish(),
    "operatorScope": z.string().describe(
      "Scope at which the operator will be installed.",
    ).nullish(),
    "repositoryPublicKey": z.string().describe(
      "Public Key associated with this SourceControl configuration (either generated within the cluster or provided by the user).",
    ).nullish(),
    "sshKnownHostsContents": z.string().describe(
      "Base64-encoded known_hosts contents containing public SSH keys required to access private Git instances",
    ).nullish(),
    "enableHelmOperator": z.boolean().describe(
      "Option to enable Helm Operator for this git configuration.",
    ).nullish(),
    "helmOperatorProperties": HelmOperatorProperties.describe(
      "Properties for Helm operator.",
    ).nullish(),
    "provisioningState": z.string().describe(
      "The provisioning state of the resource provider.",
    ).nullish(),
    "complianceStatus": ComplianceStatus.describe(
      "Compliance Status of the Configuration",
    ).nullish(),
  }).describe("Properties to create a Source Control Configuration resource")
    .nullish(),
  "systemData": SystemData.describe(
    "Top level metadata https://github.com/Azure/azure-resource-manager-rpc/blob/master/v1.0/common-api-contracts.md#system-metadata-for-all-azure-resources",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": z.object({
    "repositoryUrl": z.string().nullish(),
    "operatorNamespace": z.string().nullish(),
    "operatorInstanceName": z.string().nullish(),
    "operatorType": z.string().nullish(),
    "operatorParams": z.string().nullish(),
    "configurationProtectedSettings": z.record(
      z.string(),
      z.string().nullable(),
    ).nullish(),
    "operatorScope": z.string().nullish(),
    "sshKnownHostsContents": z.string().nullish(),
    "enableHelmOperator": z.boolean().nullish(),
    "helmOperatorProperties": HelmOperatorPropertiesCreate.nullish(),
  }).nullish(),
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
  "clusterRp": z.string().describe("Path parameter clusterRp.").optional(),
  "clusterResourceName": z.string().describe(
    "Path parameter clusterResourceName.",
  ).optional(),
  "clusterName": z.string().describe("Path parameter clusterName.").optional(),
  "name": z.string().describe(
    "Name of the source-control-configuration (path parameter sourceControlConfigurationName).",
  ).optional(),
  "properties": z.object({
    "repositoryUrl": z.string().describe("Url of the SourceControl Repository.")
      .nullish(),
    "operatorNamespace": z.string().describe(
      "The namespace to which this operator is installed to. Maximum of 253 lower case alphanumeric characters, hyphen and period only.",
    ).nullish(),
    "operatorInstanceName": z.string().describe(
      "Instance name of the operator - identifying the specific configuration.",
    ).nullish(),
    "operatorType": z.string().describe(
      "Type of the operator Known values: Flux.",
    ).nullish(),
    "operatorParams": z.string().describe(
      "Any Parameters for the Operator instance in string format.",
    ).nullish(),
    "configurationProtectedSettings": z.record(
      z.string(),
      z.string().nullable(),
    ).describe(
      "Name-value pairs of protected configuration settings for the configuration",
    ).nullish(),
    "operatorScope": z.string().describe(
      "Scope at which the operator will be installed. Known values: cluster, namespace.",
    ).nullish(),
    "sshKnownHostsContents": z.string().describe(
      "Base64-encoded known_hosts contents containing public SSH keys required to access private Git instances",
    ).nullish(),
    "enableHelmOperator": z.boolean().describe(
      "Option to enable Helm Operator for this git configuration.",
    ).nullish(),
    "helmOperatorProperties": HelmOperatorPropertiesInput.describe(
      "Properties for Helm operator.",
    ).nullish(),
  }).describe("Properties to create a Source Control Configuration resource")
    .nullish(),
});

/** Swamp extension model for Microsoft.KubernetesConfiguration/sourceControlConfigurations. Registered at `@swamp/azure/kubernetesconfiguration/source-control-configuration`. */
export const model = {
  type: "@swamp/azure/kubernetesconfiguration/source-control-configuration",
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
        "Microsoft.KubernetesConfiguration/sourceControlConfigurations as last read from Azure",
      schema: SourceControlConfiguration,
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
        "A source-control-configuration found by list, named from its ARM ID",
      schema: SourceControlConfiguration,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the source-control-configuration, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets details of the Source Control Configuration.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the source-control-configuration is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description:
        "This will delete the YAML file used to set up the Source control configuration, thus stopping future sync from the source repo.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List source-control-configuration resources; each is stored as an item named from its ARM ID. Operations: list.",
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
