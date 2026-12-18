// Copyright (C) 2026 Elder Swamp Club, Inc.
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

// Auto-generated extension model for @swamp/azure/web/kube-environment
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Web/kubeEnvironments.
 *
 * A Kubernetes cluster specialized for web workloads by Azure App Service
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/kubeEnvironments/{name}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
      "2026-03-15",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-03-01",
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
      "2021-02-01",
      "2021-01-15",
      "2021-01-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/kubeEnvironments/{name}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
      "2026-03-15",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-03-01",
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
      "2021-02-01",
      "2021-01-15",
      "2021-01-01",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/kubeEnvironments/{name}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
      "2026-03-15",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-03-01",
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
      "2021-02-01",
      "2021-01-15",
      "2021-01-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/kubeEnvironments/{name}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
      "2026-03-15",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-03-01",
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
      "2021-02-01",
      "2021-01-15",
      "2021-01-01",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/kubeEnvironments",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
      "2026-03-15",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-03-01",
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
      "2021-02-01",
      "2021-01-15",
      "2021-01-01",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Web/kubeEnvironments",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
      "2026-03-15",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-03-01",
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
      "2021-02-01",
      "2021-01-15",
      "2021-01-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Web",
    "resourceType": "kubeEnvironments",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/kubeEnvironments/{name}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "name": "name",
    },
    "knownApiVersions": [
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
      "2026-03-15",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-03-01",
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
      "2021-02-01",
      "2021-01-15",
      "2021-01-01",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-03-01",
        null,
      ],
      [
        "properties.environmentType",
        "2021-03-01",
        null,
      ],
      [
        "properties.containerAppsConfiguration",
        "2021-03-01",
        null,
      ],
      [
        "properties.containerAppsConfiguration.daprAIInstrumentationKey",
        "2021-03-01",
        null,
      ],
      [
        "properties.containerAppsConfiguration.platformReservedCidr",
        "2021-03-01",
        null,
      ],
      [
        "properties.containerAppsConfiguration.platformReservedDnsIP",
        "2021-03-01",
        null,
      ],
      [
        "properties.containerAppsConfiguration.controlPlaneSubnetResourceId",
        "2021-03-01",
        null,
      ],
      [
        "properties.containerAppsConfiguration.appSubnetResourceId",
        "2021-03-01",
        null,
      ],
      [
        "properties.containerAppsConfiguration.dockerBridgeCidr",
        "2021-03-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const FrontEndConfigurationInput = z.object({
  "kind": z.enum(["NodePort", "LoadBalancer"]).nullish(),
});

const ArcConfigurationInput = z.object({
  "artifactsStorageType": z.enum(["LocalNode", "NetworkFileSystem"]).describe(
    "Set at create; cannot change.",
  ).nullish(),
  "artifactStorageClassName": z.string().describe(
    "Set at create; cannot change.",
  ).nullish(),
  "artifactStorageMountPath": z.string().describe(
    "Set at create; cannot change.",
  ).nullish(),
  "artifactStorageNodeName": z.string().describe(
    "Set at create; cannot change.",
  ).nullish(),
  "artifactStorageAccessMode": z.string().describe(
    "Set at create; cannot change.",
  ).nullish(),
  "frontEndServiceConfiguration": FrontEndConfigurationInput.nullish(),
  "kubeConfig": z.string().meta({ sensitive: true }).nullish(),
});

const LogAnalyticsConfigurationInput = z.object({
  "customerId": z.string().nullish(),
  "sharedKey": z.string().meta({ sensitive: true }).nullish(),
});

const AppLogsConfigurationInput = z.object({
  "destination": z.string().nullish(),
  "logAnalyticsConfiguration": LogAnalyticsConfigurationInput.nullish(),
});

const ContainerAppsConfigurationInput = z.object({
  "daprAIInstrumentationKey": z.string().describe(
    "Azure Monitor instrumentation key used by Dapr to export Service to Service communication telemetry Set at create; cannot change.",
  ).nullish(),
  "platformReservedCidr": z.string().describe(
    "IP range in CIDR notation that can be reserved for environment infrastructure IP addresses. It must not overlap with any other Subnet IP ranges. Set at create; cannot change.",
  ).nullish(),
  "platformReservedDnsIP": z.string().describe(
    "An IP address from the IP range defined by platformReservedCidr that will be reserved for the internal DNS server Set at create; cannot change.",
  ).nullish(),
  "controlPlaneSubnetResourceId": z.string().describe(
    "Resource ID of a subnet for control plane infrastructure components. This subnet must be in the same VNET as the subnet defined in appSubnetResourceId. Must not overlap with the IP range defined in platformReservedCidr, if defined. Set at create; cannot change.",
  ).nullish(),
  "appSubnetResourceId": z.string().describe(
    "Resource ID of a subnet for control plane infrastructure components. This subnet must be in the same VNET as the subnet defined in appSubnetResourceId. Must not overlap with the IP range defined in platformReservedCidr, if defined. Set at create; cannot change.",
  ).nullish(),
  "dockerBridgeCidr": z.string().describe(
    "CIDR notation IP range assigned to the Docker bridge network. It must not overlap with any Subnet IP ranges or the IP range defined in platformReservedCidr, if defined. Set at create; cannot change.",
  ).nullish(),
});

const KubeEnvironmentPropertiesInput = z.object({
  "internalLoadBalancerEnabled": z.boolean().describe(
    "Only visible within Vnet/Subnet Set at create; cannot change.",
  ).nullish(),
  "staticIp": z.string().describe(
    "Static IP of the KubeEnvironment Set at create; cannot change.",
  ).nullish(),
  "environmentType": z.string().describe(
    "Type of Kubernetes Environment. Only supported for Container App Environments with value as Managed Set at create; cannot change.",
  ).nullish(),
  "arcConfiguration": ArcConfigurationInput.describe(
    "Cluster configuration which determines the ARC cluster\ncomponents types. Eg: Choosing between BuildService kind,\nFrontEnd Service ArtifactsStorageType etc.",
  ).nullish(),
  "appLogsConfiguration": AppLogsConfigurationInput.describe(
    'Cluster configuration which enables the log daemon to export\napp logs to a destination. Currently only "log-analytics" is\nsupported',
  ).nullish(),
  "containerAppsConfiguration": ContainerAppsConfigurationInput.describe(
    "Cluster configuration for Container Apps Environments to configure Dapr Instrumentation Key and VNET Configuration",
  ).nullish(),
  "aksResourceID": z.string().describe("Set at create; cannot change.")
    .nullish(),
});

const ExtendedLocationInput = z.object({
  "name": z.string().describe("Name of extended location.").nullish(),
});

const FrontEndConfigurationCreate: z.ZodType = z.object({
  "kind": z.string().nullish(),
});

const ArcConfigurationCreate: z.ZodType = z.object({
  "artifactsStorageType": z.string().nullish(),
  "artifactStorageClassName": z.string().nullish(),
  "artifactStorageMountPath": z.string().nullish(),
  "artifactStorageNodeName": z.string().nullish(),
  "artifactStorageAccessMode": z.string().nullish(),
  "frontEndServiceConfiguration": FrontEndConfigurationCreate.nullish(),
  "kubeConfig": z.string().nullish(),
});

const LogAnalyticsConfigurationCreate: z.ZodType = z.object({
  "customerId": z.string().nullish(),
  "sharedKey": z.string().nullish(),
});

const AppLogsConfigurationCreate: z.ZodType = z.object({
  "destination": z.string().nullish(),
  "logAnalyticsConfiguration": LogAnalyticsConfigurationCreate.nullish(),
});

const ContainerAppsConfigurationCreate: z.ZodType = z.object({
  "daprAIInstrumentationKey": z.string().nullish(),
  "platformReservedCidr": z.string().nullish(),
  "platformReservedDnsIP": z.string().nullish(),
  "controlPlaneSubnetResourceId": z.string().nullish(),
  "appSubnetResourceId": z.string().nullish(),
  "dockerBridgeCidr": z.string().nullish(),
});

const KubeEnvironmentPropertiesCreate: z.ZodType = z.object({
  "internalLoadBalancerEnabled": z.boolean().nullish(),
  "staticIp": z.string().nullish(),
  "environmentType": z.string().nullish(),
  "arcConfiguration": ArcConfigurationCreate.nullish(),
  "appLogsConfiguration": AppLogsConfigurationCreate.nullish(),
  "containerAppsConfiguration": ContainerAppsConfigurationCreate.nullish(),
  "aksResourceID": z.string().nullish(),
});

const ExtendedLocationCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
});

const FrontEndConfigurationUpdate: z.ZodType = z.object({
  "kind": z.string().nullish(),
});

const ArcConfigurationUpdate: z.ZodType = z.object({
  "frontEndServiceConfiguration": FrontEndConfigurationUpdate.nullish(),
  "kubeConfig": z.string().nullish(),
});

const LogAnalyticsConfigurationUpdate: z.ZodType = z.object({
  "customerId": z.string().nullish(),
  "sharedKey": z.string().nullish(),
});

const AppLogsConfigurationUpdate: z.ZodType = z.object({
  "destination": z.string().nullish(),
  "logAnalyticsConfiguration": LogAnalyticsConfigurationUpdate.nullish(),
});

const ContainerAppsConfigurationUpdate: z.ZodType = z.object({});

const KubeEnvironmentPatchResourcePropertiesUpdate: z.ZodType = z.object({
  "arcConfiguration": ArcConfigurationUpdate.nullish(),
  "appLogsConfiguration": AppLogsConfigurationUpdate.nullish(),
  "containerAppsConfiguration": ContainerAppsConfigurationUpdate.nullish(),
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

const FrontEndConfiguration = z.looseObject({
  "kind": z.string().nullish(),
});

const ArcConfiguration = z.looseObject({
  "artifactsStorageType": z.string().nullish(),
  "artifactStorageClassName": z.string().nullish(),
  "artifactStorageMountPath": z.string().nullish(),
  "artifactStorageNodeName": z.string().nullish(),
  "artifactStorageAccessMode": z.string().nullish(),
  "frontEndServiceConfiguration": FrontEndConfiguration.nullish(),
  "kubeConfig": z.string().meta({ sensitive: true }).nullish(),
});

const LogAnalyticsConfiguration = z.looseObject({
  "customerId": z.string().nullish(),
  "sharedKey": z.string().meta({ sensitive: true }).nullish(),
});

const AppLogsConfiguration = z.looseObject({
  "destination": z.string().nullish(),
  "logAnalyticsConfiguration": LogAnalyticsConfiguration.nullish(),
});

const ContainerAppsConfiguration = z.looseObject({
  "daprAIInstrumentationKey": z.string().describe(
    "Azure Monitor instrumentation key used by Dapr to export Service to Service communication telemetry",
  ).nullish(),
  "platformReservedCidr": z.string().describe(
    "IP range in CIDR notation that can be reserved for environment infrastructure IP addresses. It must not overlap with any other Subnet IP ranges.",
  ).nullish(),
  "platformReservedDnsIP": z.string().describe(
    "An IP address from the IP range defined by platformReservedCidr that will be reserved for the internal DNS server",
  ).nullish(),
  "controlPlaneSubnetResourceId": z.string().describe(
    "Resource ID of a subnet for control plane infrastructure components. This subnet must be in the same VNET as the subnet defined in appSubnetResourceId. Must not overlap with the IP range defined in platformReservedCidr, if defined.",
  ).nullish(),
  "appSubnetResourceId": z.string().describe(
    "Resource ID of a subnet for control plane infrastructure components. This subnet must be in the same VNET as the subnet defined in appSubnetResourceId. Must not overlap with the IP range defined in platformReservedCidr, if defined.",
  ).nullish(),
  "dockerBridgeCidr": z.string().describe(
    "CIDR notation IP range assigned to the Docker bridge network. It must not overlap with any Subnet IP ranges or the IP range defined in platformReservedCidr, if defined.",
  ).nullish(),
});

const KubeEnvironmentProperties = z.looseObject({
  "provisioningState": z.string().describe(
    "Provisioning state of the Kubernetes Environment.",
  ).nullish(),
  "deploymentErrors": z.string().describe(
    "Any errors that occurred during deployment or deployment validation",
  ).nullish(),
  "internalLoadBalancerEnabled": z.boolean().describe(
    "Only visible within Vnet/Subnet",
  ).nullish(),
  "defaultDomain": z.string().describe("Default Domain Name for the cluster")
    .nullish(),
  "staticIp": z.string().describe("Static IP of the KubeEnvironment").nullish(),
  "environmentType": z.string().describe(
    "Type of Kubernetes Environment. Only supported for Container App Environments with value as Managed",
  ).nullish(),
  "arcConfiguration": ArcConfiguration.describe(
    "Cluster configuration which determines the ARC cluster\ncomponents types. Eg: Choosing between BuildService kind,\nFrontEnd Service ArtifactsStorageType etc.",
  ).nullish(),
  "appLogsConfiguration": AppLogsConfiguration.describe(
    'Cluster configuration which enables the log daemon to export\napp logs to a destination. Currently only "log-analytics" is\nsupported',
  ).nullish(),
  "containerAppsConfiguration": ContainerAppsConfiguration.describe(
    "Cluster configuration for Container Apps Environments to configure Dapr Instrumentation Key and VNET Configuration",
  ).nullish(),
  "aksResourceID": z.string().nullish(),
});

const ExtendedLocation = z.looseObject({
  "name": z.string().describe("Name of extended location.").nullish(),
  "type": z.string().describe("Type of extended location.").nullish(),
});

const KubeEnvironment = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Name of the Kubernetes Environment.").nullish(),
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
  "properties": KubeEnvironmentProperties.describe(
    "KubeEnvironment resource specific properties",
  ).nullish(),
  "extendedLocation": ExtendedLocation.describe("Extended Location.").nullish(),
  "kind": z.string().describe("Kind of resource.").nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": KubeEnvironmentPropertiesCreate.nullish(),
  "extendedLocation": ExtendedLocationCreate.nullish(),
  "kind": z.string().nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "kind": z.string().nullish(),
  "properties": KubeEnvironmentPatchResourcePropertiesUpdate.nullish(),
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
  "name": z.string().describe(
    "Name of the kube-environment (path parameter name).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": z.object({
    "internalLoadBalancerEnabled": z.boolean().describe(
      "Only visible within Vnet/Subnet Set at create; cannot change.",
    ).nullish(),
    "staticIp": z.string().describe(
      "Static IP of the KubeEnvironment Set at create; cannot change.",
    ).nullish(),
    "environmentType": z.string().describe(
      "Type of Kubernetes Environment. Only supported for Container App Environments with value as Managed Set at create; cannot change.",
    ).nullish(),
    "arcConfiguration": ArcConfigurationInput.describe(
      "Cluster configuration which determines the ARC cluster\ncomponents types. Eg: Choosing between BuildService kind,\nFrontEnd Service ArtifactsStorageType etc.",
    ).nullish(),
    "appLogsConfiguration": AppLogsConfigurationInput.describe(
      'Cluster configuration which enables the log daemon to export\napp logs to a destination. Currently only "log-analytics" is\nsupported',
    ).nullish(),
    "containerAppsConfiguration": ContainerAppsConfigurationInput.describe(
      "Cluster configuration for Container Apps Environments to configure Dapr Instrumentation Key and VNET Configuration",
    ).nullish(),
    "aksResourceID": z.string().describe("Set at create; cannot change.")
      .nullish(),
  }).describe("KubeEnvironment resource specific properties").nullish(),
  "extendedLocation": ExtendedLocationInput.describe("Extended Location.")
    .nullish(),
  "kind": z.string().describe("Kind of resource.").nullish(),
});

/** Swamp extension model for Microsoft.Web/kubeEnvironments. Registered at `@swamp/azure/web/kube-environment`. */
export const model = {
  type: "@swamp/azure/web/kube-environment",
  version: "2026.12.17.1",
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description: "Microsoft.Web/kubeEnvironments as last read from Azure",
      schema: KubeEnvironment,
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
      description: "A kube-environment found by list, named from its ARM ID",
      schema: KubeEnvironment,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the kube-environment, or converge it to the definition (PUT is idempotent).",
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
        "Description for Get the properties of a Kubernetes Environment.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the kube-environment is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "Description for Creates or updates a Kubernetes Environment.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Description for Delete a Kubernetes Environment.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List kube-environment resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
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
