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

// Auto-generated extension model for @swamp/azure/web/container-app
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Web/containerApps.
 *
 * Get the properties of a Container App.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/containerApps/{name}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/containerApps/{name}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/containerApps/{name}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/containerApps",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Web/containerApps",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Web",
    "resourceType": "containerApps",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/containerApps/{name}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "name": "name",
    },
    "knownApiVersions": [
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const SecretInput = z.object({
  "name": z.string().describe("Secret Name.").nullish(),
  "value": z.string().meta({ sensitive: true }).describe("Secret Value.")
    .nullish(),
});

const TrafficWeightInput = z.object({
  "revisionName": z.string().describe("Name of a revision").nullish(),
  "weight": z.number().int().describe("Traffic weight assigned to a revision")
    .nullish(),
  "latestRevision": z.boolean().describe(
    "Indicates that the traffic weight belongs to a latest stable revision",
  ).nullish(),
});

const IngressInput = z.object({
  "external": z.boolean().describe(
    "Bool indicating if app exposes an external http endpoint",
  ).nullish(),
  "targetPort": z.number().int().describe(
    "Target Port in containers for traffic from ingress",
  ).nullish(),
  "transport": z.string().describe(
    "Ingress transport protocol Known values: auto, http, http2.",
  ).nullish(),
  "traffic": z.array(TrafficWeightInput).nullish(),
  "allowInsecure": z.boolean().describe(
    "Bool indicating if HTTP connections to is allowed. If set to false HTTP connections are automatically redirected to HTTPS connections",
  ).nullish(),
});

const RegistryCredentialsInput = z.object({
  "server": z.string().describe("Container Registry Server").nullish(),
  "username": z.string().describe("Container Registry Username").nullish(),
  "passwordSecretRef": z.string().describe(
    "The name of the Secret that contains the registry login password",
  ).nullish(),
});

const ConfigurationInput = z.object({
  "secrets": z.array(SecretInput).describe(
    "Collection of secrets used by a Container app",
  ).nullish(),
  "activeRevisionsMode": z.string().describe(
    "ActiveRevisionsMode controls how active revisions are handled for the Container app:\n<list><item>Multiple: multiple revisions can be active. If no value if provided, this is the default</item><item>Single: Only one revision can be active at a time. Revision weights can not be used in this mode</item></list> Known values: multiple, single.",
  ).nullish(),
  "ingress": IngressInput.describe("Ingress configurations.").nullish(),
  "registries": z.array(RegistryCredentialsInput).describe(
    "Collection of private container registry credentials for containers used by the Container app",
  ).nullish(),
});

const EnvironmentVarInput = z.object({
  "name": z.string().describe("Environment variable name.").nullish(),
  "value": z.string().describe("Non-secret environment variable value.")
    .nullish(),
  "secretRef": z.string().describe(
    "Name of the Container App secret from which to pull the environment variable value.",
  ).nullish(),
});

const ContainerResourcesInput = z.object({
  "cpu": z.number().describe("Required CPU in cores, e.g. 0.5").nullish(),
  "memory": z.string().describe('Required memory, e.g. "250Mb"').nullish(),
});

const ContainerInput = z.object({
  "image": z.string().describe("Container image tag.").nullish(),
  "name": z.string().describe("Custom container name.").nullish(),
  "command": z.array(z.string()).describe("Container start command.").nullish(),
  "args": z.array(z.string()).describe("Container start command arguments.")
    .nullish(),
  "env": z.array(EnvironmentVarInput).describe(
    "Container environment variables.",
  ).nullish(),
  "resources": ContainerResourcesInput.describe(
    "Container resource requirements.",
  ).nullish(),
});

const ScaleRuleAuthInput = z.object({
  "secretRef": z.string().describe(
    "Name of the Container App secret from which to pull the auth params.",
  ).nullish(),
  "triggerParameter": z.string().describe(
    "Trigger Parameter that uses the secret",
  ).nullish(),
});

const QueueScaleRuleInput = z.object({
  "queueName": z.string().describe("Queue name.").nullish(),
  "queueLength": z.number().int().describe("Queue length.").nullish(),
  "auth": z.array(ScaleRuleAuthInput).describe(
    "Authentication secrets for the queue scale rule.",
  ).nullish(),
});

const CustomScaleRuleInput = z.object({
  "type": z.string().describe(
    "Type of the custom scale rule\neg: azure-servicebus, redis etc.",
  ).nullish(),
  "metadata": z.record(z.string(), z.string().nullable()).describe(
    "Metadata properties to describe custom scale rule.",
  ).nullish(),
  "auth": z.array(ScaleRuleAuthInput).describe(
    "Authentication secrets for the custom scale rule.",
  ).nullish(),
});

const HttpScaleRuleInput = z.object({
  "metadata": z.record(z.string(), z.string().nullable()).describe(
    "Metadata properties to describe http scale rule.",
  ).nullish(),
  "auth": z.array(ScaleRuleAuthInput).describe(
    "Authentication secrets for the custom scale rule.",
  ).nullish(),
});

const ScaleRuleInput = z.object({
  "name": z.string().describe("Scale Rule Name").nullish(),
  "azureQueue": QueueScaleRuleInput.describe("Azure Queue based scaling.")
    .nullish(),
  "custom": CustomScaleRuleInput.describe("Custom scale rule.").nullish(),
  "http": HttpScaleRuleInput.describe("HTTP requests based scaling.").nullish(),
});

const ScaleInput = z.object({
  "minReplicas": z.number().int().describe(
    "Optional. Minimum number of container replicas.",
  ).nullish(),
  "maxReplicas": z.number().int().describe(
    "Optional. Maximum number of container replicas. Defaults to 10 if not set.",
  ).nullish(),
  "rules": z.array(ScaleRuleInput).describe("Scaling rules.").nullish(),
});

const DaprMetadataInput = z.object({
  "name": z.string().describe("Metadata property name.").nullish(),
  "value": z.string().describe("Metadata property value.").nullish(),
  "secretRef": z.string().describe(
    "Name of the Container App secret from which to pull the metadata property value.",
  ).nullish(),
});

const DaprComponentInput = z.object({
  "name": z.string().describe("Component name").nullish(),
  "type": z.string().describe("Component type").nullish(),
  "version": z.string().describe("Component version").nullish(),
  "metadata": z.array(DaprMetadataInput).describe("Component metadata")
    .nullish(),
});

const DaprInput = z.object({
  "enabled": z.boolean().describe(
    "Boolean indicating if the Dapr side car is enabled",
  ).nullish(),
  "appId": z.string().describe("Dapr application identifier").nullish(),
  "appPort": z.number().int().describe("Port on which the Dapr side car")
    .nullish(),
  "components": z.array(DaprComponentInput).describe(
    "Collection of Dapr components",
  ).nullish(),
});

const TemplateInput = z.object({
  "revisionSuffix": z.string().describe(
    "User friendly suffix that is appended to the revision name",
  ).nullish(),
  "containers": z.array(ContainerInput).describe(
    "List of container definitions for the Container App.",
  ).nullish(),
  "scale": ScaleInput.describe("Scaling properties for the Container App.")
    .nullish(),
  "dapr": DaprInput.describe("Dapr configuration for the Container App.")
    .nullish(),
});

const SecretCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "value": z.string().nullish(),
});

const TrafficWeightCreate: z.ZodType = z.object({
  "revisionName": z.string().nullish(),
  "weight": z.number().int().nullish(),
  "latestRevision": z.boolean().nullish(),
});

const IngressCreate: z.ZodType = z.object({
  "external": z.boolean().nullish(),
  "targetPort": z.number().int().nullish(),
  "transport": z.string().nullish(),
  "traffic": z.array(TrafficWeightCreate).nullish(),
  "allowInsecure": z.boolean().nullish(),
});

const RegistryCredentialsCreate: z.ZodType = z.object({
  "server": z.string().nullish(),
  "username": z.string().nullish(),
  "passwordSecretRef": z.string().nullish(),
});

const ConfigurationCreate: z.ZodType = z.object({
  "secrets": z.array(SecretCreate).nullish(),
  "activeRevisionsMode": z.string().nullish(),
  "ingress": IngressCreate.nullish(),
  "registries": z.array(RegistryCredentialsCreate).nullish(),
});

const EnvironmentVarCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "value": z.string().nullish(),
  "secretRef": z.string().nullish(),
});

const ContainerResourcesCreate: z.ZodType = z.object({
  "cpu": z.number().nullish(),
  "memory": z.string().nullish(),
});

const ContainerCreate: z.ZodType = z.object({
  "image": z.string().nullish(),
  "name": z.string().nullish(),
  "command": z.array(z.string()).nullish(),
  "args": z.array(z.string()).nullish(),
  "env": z.array(EnvironmentVarCreate).nullish(),
  "resources": ContainerResourcesCreate.nullish(),
});

const ScaleRuleAuthCreate: z.ZodType = z.object({
  "secretRef": z.string().nullish(),
  "triggerParameter": z.string().nullish(),
});

const QueueScaleRuleCreate: z.ZodType = z.object({
  "queueName": z.string().nullish(),
  "queueLength": z.number().int().nullish(),
  "auth": z.array(ScaleRuleAuthCreate).nullish(),
});

const CustomScaleRuleCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "metadata": z.record(z.string(), z.string().nullable()).nullish(),
  "auth": z.array(ScaleRuleAuthCreate).nullish(),
});

const HttpScaleRuleCreate: z.ZodType = z.object({
  "metadata": z.record(z.string(), z.string().nullable()).nullish(),
  "auth": z.array(ScaleRuleAuthCreate).nullish(),
});

const ScaleRuleCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "azureQueue": QueueScaleRuleCreate.nullish(),
  "custom": CustomScaleRuleCreate.nullish(),
  "http": HttpScaleRuleCreate.nullish(),
});

const ScaleCreate: z.ZodType = z.object({
  "minReplicas": z.number().int().nullish(),
  "maxReplicas": z.number().int().nullish(),
  "rules": z.array(ScaleRuleCreate).nullish(),
});

const DaprMetadataCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "value": z.string().nullish(),
  "secretRef": z.string().nullish(),
});

const DaprComponentCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "type": z.string().nullish(),
  "version": z.string().nullish(),
  "metadata": z.array(DaprMetadataCreate).nullish(),
});

const DaprCreate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
  "appId": z.string().nullish(),
  "appPort": z.number().int().nullish(),
  "components": z.array(DaprComponentCreate).nullish(),
});

const TemplateCreate: z.ZodType = z.object({
  "revisionSuffix": z.string().nullish(),
  "containers": z.array(ContainerCreate).nullish(),
  "scale": ScaleCreate.nullish(),
  "dapr": DaprCreate.nullish(),
});

const Secret = z.looseObject({
  "name": z.string().describe("Secret Name.").nullish(),
  "value": z.string().meta({ sensitive: true }).describe("Secret Value.")
    .nullish(),
});

const TrafficWeight = z.looseObject({
  "revisionName": z.string().describe("Name of a revision").nullish(),
  "weight": z.number().int().describe("Traffic weight assigned to a revision")
    .nullish(),
  "latestRevision": z.boolean().describe(
    "Indicates that the traffic weight belongs to a latest stable revision",
  ).nullish(),
});

const Ingress = z.looseObject({
  "fqdn": z.string().describe("Hostname.").nullish(),
  "external": z.boolean().describe(
    "Bool indicating if app exposes an external http endpoint",
  ).nullish(),
  "targetPort": z.number().int().describe(
    "Target Port in containers for traffic from ingress",
  ).nullish(),
  "transport": z.string().describe("Ingress transport protocol").nullish(),
  "traffic": z.array(TrafficWeight).nullish(),
  "allowInsecure": z.boolean().describe(
    "Bool indicating if HTTP connections to is allowed. If set to false HTTP connections are automatically redirected to HTTPS connections",
  ).nullish(),
});

const RegistryCredentials = z.looseObject({
  "server": z.string().describe("Container Registry Server").nullish(),
  "username": z.string().describe("Container Registry Username").nullish(),
  "passwordSecretRef": z.string().describe(
    "The name of the Secret that contains the registry login password",
  ).nullish(),
});

const Configuration = z.looseObject({
  "secrets": z.array(Secret).describe(
    "Collection of secrets used by a Container app",
  ).nullish(),
  "activeRevisionsMode": z.string().describe(
    "ActiveRevisionsMode controls how active revisions are handled for the Container app:\n<list><item>Multiple: multiple revisions can be active. If no value if provided, this is the default</item><item>Single: Only one revision can be active at a time. Revision weights can not be used in this mode</item></list>",
  ).nullish(),
  "ingress": Ingress.describe("Ingress configurations.").nullish(),
  "registries": z.array(RegistryCredentials).describe(
    "Collection of private container registry credentials for containers used by the Container app",
  ).nullish(),
});

const EnvironmentVar = z.looseObject({
  "name": z.string().describe("Environment variable name.").nullish(),
  "value": z.string().describe("Non-secret environment variable value.")
    .nullish(),
  "secretRef": z.string().describe(
    "Name of the Container App secret from which to pull the environment variable value.",
  ).nullish(),
});

const ContainerResources = z.looseObject({
  "cpu": z.number().describe("Required CPU in cores, e.g. 0.5").nullish(),
  "memory": z.string().describe('Required memory, e.g. "250Mb"').nullish(),
});

const Container = z.looseObject({
  "image": z.string().describe("Container image tag.").nullish(),
  "name": z.string().describe("Custom container name.").nullish(),
  "command": z.array(z.string()).describe("Container start command.").nullish(),
  "args": z.array(z.string()).describe("Container start command arguments.")
    .nullish(),
  "env": z.array(EnvironmentVar).describe("Container environment variables.")
    .nullish(),
  "resources": ContainerResources.describe("Container resource requirements.")
    .nullish(),
});

const ScaleRuleAuth = z.looseObject({
  "secretRef": z.string().describe(
    "Name of the Container App secret from which to pull the auth params.",
  ).nullish(),
  "triggerParameter": z.string().describe(
    "Trigger Parameter that uses the secret",
  ).nullish(),
});

const QueueScaleRule = z.looseObject({
  "queueName": z.string().describe("Queue name.").nullish(),
  "queueLength": z.number().int().describe("Queue length.").nullish(),
  "auth": z.array(ScaleRuleAuth).describe(
    "Authentication secrets for the queue scale rule.",
  ).nullish(),
});

const CustomScaleRule = z.looseObject({
  "type": z.string().describe(
    "Type of the custom scale rule\neg: azure-servicebus, redis etc.",
  ).nullish(),
  "metadata": z.record(z.string(), z.string().nullable()).describe(
    "Metadata properties to describe custom scale rule.",
  ).nullish(),
  "auth": z.array(ScaleRuleAuth).describe(
    "Authentication secrets for the custom scale rule.",
  ).nullish(),
});

const HttpScaleRule = z.looseObject({
  "metadata": z.record(z.string(), z.string().nullable()).describe(
    "Metadata properties to describe http scale rule.",
  ).nullish(),
  "auth": z.array(ScaleRuleAuth).describe(
    "Authentication secrets for the custom scale rule.",
  ).nullish(),
});

const ScaleRule = z.looseObject({
  "name": z.string().describe("Scale Rule Name").nullish(),
  "azureQueue": QueueScaleRule.describe("Azure Queue based scaling.").nullish(),
  "custom": CustomScaleRule.describe("Custom scale rule.").nullish(),
  "http": HttpScaleRule.describe("HTTP requests based scaling.").nullish(),
});

const Scale = z.looseObject({
  "minReplicas": z.number().int().describe(
    "Optional. Minimum number of container replicas.",
  ).nullish(),
  "maxReplicas": z.number().int().describe(
    "Optional. Maximum number of container replicas. Defaults to 10 if not set.",
  ).nullish(),
  "rules": z.array(ScaleRule).describe("Scaling rules.").nullish(),
});

const DaprMetadata = z.looseObject({
  "name": z.string().describe("Metadata property name.").nullish(),
  "value": z.string().describe("Metadata property value.").nullish(),
  "secretRef": z.string().describe(
    "Name of the Container App secret from which to pull the metadata property value.",
  ).nullish(),
});

const DaprComponent = z.looseObject({
  "name": z.string().describe("Component name").nullish(),
  "type": z.string().describe("Component type").nullish(),
  "version": z.string().describe("Component version").nullish(),
  "metadata": z.array(DaprMetadata).describe("Component metadata").nullish(),
});

const Dapr = z.looseObject({
  "enabled": z.boolean().describe(
    "Boolean indicating if the Dapr side car is enabled",
  ).nullish(),
  "appId": z.string().describe("Dapr application identifier").nullish(),
  "appPort": z.number().int().describe("Port on which the Dapr side car")
    .nullish(),
  "components": z.array(DaprComponent).describe("Collection of Dapr components")
    .nullish(),
});

const Template = z.looseObject({
  "revisionSuffix": z.string().describe(
    "User friendly suffix that is appended to the revision name",
  ).nullish(),
  "containers": z.array(Container).describe(
    "List of container definitions for the Container App.",
  ).nullish(),
  "scale": Scale.describe("Scaling properties for the Container App.")
    .nullish(),
  "dapr": Dapr.describe("Dapr configuration for the Container App.").nullish(),
});

const ContainerApp = z.looseObject({
  "id": z.string().describe("Resource Id.").nullish(),
  "name": z.string().describe("Resource Name.").nullish(),
  "kind": z.string().describe("Kind of resource.").nullish(),
  "location": z.string().describe("Resource Location.").nullish(),
  "type": z.string().describe("Resource type.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "properties": z.looseObject({
    "provisioningState": z.string().describe(
      "Provisioning state of the Container App.",
    ).nullish(),
    "kubeEnvironmentId": z.string().describe(
      "Resource ID of the Container App's KubeEnvironment.",
    ).nullish(),
    "latestRevisionName": z.string().describe(
      "Name of the latest revision of the Container App.",
    ).nullish(),
    "latestRevisionFqdn": z.string().describe(
      "Fully Qualified Domain Name of the latest revision of the Container App.",
    ).nullish(),
    "configuration": Configuration.describe(
      "Non versioned Container App configuration properties.",
    ).nullish(),
    "template": Template.describe(
      "Container App versioned application definition.",
    ).nullish(),
  }).describe("ContainerApp resource specific properties").nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "kind": z.string().nullish(),
  "location": z.string().nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": z.object({
    "kubeEnvironmentId": z.string().nullish(),
    "configuration": ConfigurationCreate.nullish(),
    "template": TemplateCreate.nullish(),
  }).nullish(),
});

const REQUIRED: string[] = ["location"];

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
  "name": z.string().describe(
    "Name of the container-app (path parameter name).",
  ).optional(),
  "kind": z.string().describe("Kind of resource.").nullish(),
  "location": z.string().describe("Resource Location.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "properties": z.object({
    "kubeEnvironmentId": z.string().describe(
      "Resource ID of the Container App's KubeEnvironment. Set at create; cannot change.",
    ).nullish(),
    "configuration": ConfigurationInput.describe(
      "Non versioned Container App configuration properties.",
    ).nullish(),
    "template": TemplateInput.describe(
      "Container App versioned application definition.",
    ).nullish(),
  }).describe("ContainerApp resource specific properties").nullish(),
});

/** Swamp extension model for Microsoft.Web/containerApps. Registered at `@swamp/azure/web/container-app`. */
export const model = {
  type: "@swamp/azure/web/container-app",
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
      description: "Microsoft.Web/containerApps as last read from Azure",
      schema: ContainerApp,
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
      description: "A container-app found by list, named from its ARM ID",
      schema: ContainerApp,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the container-app, or converge it to the definition (PUT is idempotent).",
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
      description: "Get the properties of a Container App.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the container-app is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Description for Delete a Container App.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List container-app resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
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
