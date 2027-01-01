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

// Auto-generated extension model for @swamp/azure/web/container-app-revision
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Web/containerApps/revisions.
 *
 * Get a revision of a Container App.
 *
 * One definition manages one resource; identity and desired state are global
 * arguments. The API version is chosen at run time from the target cloud.
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";
import {
  listResources,
  type ModelContext,
  type OpDescriptor,
  readState,
  type ResourceDescriptor,
  runAction,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/containerApps/{containerAppName}/revisions/{name}",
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
  "list:listRevisions": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/containerApps/{containerAppName}/revisions",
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
  "activateRevision": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/containerApps/{containerAppName}/revisions/{name}/activate",
    "lro": false,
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
  "deactivateRevision": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/containerApps/{containerAppName}/revisions/{name}/deactivate",
    "lro": false,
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
  "restartRevision": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/containerApps/{containerAppName}/revisions/{name}/restart",
    "lro": false,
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
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Web",
    "resourceType": "containerApps/revisions",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/containerApps/{containerAppName}/revisions/{name}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "containerAppName": "containerAppName",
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

const Revision = z.looseObject({
  "id": z.string().describe("Resource Id.").nullish(),
  "name": z.string().describe("Resource Name.").nullish(),
  "kind": z.string().describe("Kind of resource.").nullish(),
  "location": z.string().describe("Resource Location.").nullish(),
  "type": z.string().describe("Resource type.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "properties": z.looseObject({
    "createdTime": z.string().describe(
      "Timestamp describing when the revision was created\nby controller",
    ).nullish(),
    "fqdn": z.string().describe("Fully qualified domain name of the revision")
      .nullish(),
    "template": Template.describe(
      "Container App Revision Template with all possible settings and the\ndefaults if user did not provide them. The defaults are populated\nas they were at the creation time",
    ).nullish(),
    "active": z.boolean().describe(
      "Boolean describing if the Revision is Active",
    ).nullish(),
    "replicas": z.number().int().describe(
      "Number of pods currently running for this revision",
    ).nullish(),
    "trafficWeight": z.number().int().describe(
      "Traffic weight assigned to this revision",
    ).nullish(),
    "provisioningError": z.string().describe(
      "Optional Field - Platform Error Message",
    ).nullish(),
    "healthState": z.string().describe("Current health State of the revision")
      .nullish(),
    "provisioningState": z.string().describe(
      "Current provisioning State of the revision",
    ).nullish(),
  }).describe("Revision resource specific properties").nullish(),
});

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
  "containerAppName": z.string().describe("Path parameter containerAppName.")
    .optional(),
  "name": z.string().describe(
    "Name of the container-app-revision (path parameter name).",
  ).optional(),
});

/** Swamp extension model for Microsoft.Web/containerApps/revisions. Registered at `@swamp/azure/web/container-app-revision`. */
export const model = {
  type: "@swamp/azure/web/container-app-revision",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, containerAppName, name",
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
        "Microsoft.Web/containerApps/revisions as last read from Azure",
      schema: Revision,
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
        "A container-app-revision found by list, named from its ARM ID",
      schema: Revision,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description: "Get a revision of a Container App.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the container-app-revision is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List container-app-revision resources; each is stored as an item named from its ARM ID. Operations: listRevisions.",
      arguments: z.object({
        listOperation: z.enum(["listRevisions"]).default("listRevisions")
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
    "activateRevision": {
      description: "Activates a revision for a Container App",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["activateRevision"],
          "activateRevision",
          args,
          true,
        ),
    },
    "deactivateRevision": {
      description: "Deactivates a revision for a Container App",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["deactivateRevision"],
          "deactivateRevision",
          args,
          true,
        ),
    },
    "restartRevision": {
      description: "Restarts a revision for a Container App",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["restartRevision"],
          "restartRevision",
          args,
          true,
        ),
    },
  },
};
