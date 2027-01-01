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

// Auto-generated extension model for @swamp/azure/containerservice/deployment-safeguard
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.ContainerService/deploymentSafeguards.
 *
 * Deployment Safeguards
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
      "/{resourceUri}/providers/Microsoft.ContainerService/deploymentSafeguards/default",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-07-01",
      "2025-05-02-preview",
      "2025-04-02-preview",
      "2025-04-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/{resourceUri}/providers/Microsoft.ContainerService/deploymentSafeguards/default",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-07-01",
      "2025-05-02-preview",
      "2025-04-02-preview",
      "2025-04-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/{resourceUri}/providers/Microsoft.ContainerService/deploymentSafeguards/default",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2025-07-01",
      "2025-05-02-preview",
      "2025-04-02-preview",
      "2025-04-01",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/{resourceUri}/providers/Microsoft.ContainerService/deploymentSafeguards",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-07-01",
      "2025-05-02-preview",
      "2025-04-02-preview",
      "2025-04-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.ContainerService",
    "resourceType": "deploymentSafeguards",
    "instancePath":
      "/{resourceUri}/providers/Microsoft.ContainerService/deploymentSafeguards/default",
    "pathParams": {
      "resourceUri": "resourceUri",
    },
    "knownApiVersions": [
      "2025-07-01",
      "2025-05-02-preview",
      "2025-04-02-preview",
      "2025-04-01",
    ],
    "fieldVersions": [
      [
        "properties.podSecurityStandardsLevel",
        "2025-07-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const DeploymentSafeguardsPropertiesInput = z.object({
  "level": z.string().describe(
    "The deployment safeguards level. Possible values are Warn and Enforce Known values: Warn, Enforce.",
  ),
  "excludedNamespaces": z.array(z.string()).describe(
    "User defined list of namespaces to exclude from Deployment Safeguards. Deployments in these namespaces will not be checked against any safeguards",
  ).nullish(),
  "podSecurityStandardsLevel": z.string().describe(
    "The pod security standards level Known values: Privileged, Baseline, Restricted.",
  ).nullish(),
});

const DeploymentSafeguardsPropertiesCreate: z.ZodType = z.object({
  "level": z.string().nullish(),
  "excludedNamespaces": z.array(z.string()).nullish(),
  "podSecurityStandardsLevel": z.string().nullish(),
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

const DeploymentSafeguardsProperties = z.looseObject({
  "provisioningState": z.union([
    z.string(),
    z.string(),
    z.literal("Creating"),
    z.literal("Updating"),
    z.literal("Deleting"),
  ]).describe("Provisioning State").nullish(),
  "level": z.string().describe(
    "The deployment safeguards level. Possible values are Warn and Enforce",
  ).nullish(),
  "excludedNamespaces": z.array(z.string()).describe(
    "User defined list of namespaces to exclude from Deployment Safeguards. Deployments in these namespaces will not be checked against any safeguards",
  ).nullish(),
  "systemExcludedNamespaces": z.array(z.string()).describe(
    "System defined list of namespaces excluded from Deployment Safeguards. These are determined by the underlying provider (such as AKS), and cannot be changed. Deployments in these namespaces will not be checked",
  ).nullish(),
  "podSecurityStandardsLevel": z.string().describe(
    "The pod security standards level",
  ).nullish(),
});

const DeploymentSafeguard = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Required default name").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": DeploymentSafeguardsProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
  "eTag": z.string().describe(
    "If eTag is provided in the response body, it may also be provided as a header per the normal etag convention.  Entity tags are used for comparing two or more entities from the same requested resource. HTTP/1.1 uses entity tags in the etag (section 14.19), If-Match (section 14.24), If-None-Match (section 14.26), and If-Range (section 14.27) header fields.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": DeploymentSafeguardsPropertiesCreate.nullish(),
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
  "resourceUri": z.string().describe(
    "Resource ID this deployment-safeguard applies to (path parameter resourceUri).",
  ).optional(),
  "properties": DeploymentSafeguardsPropertiesInput.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.ContainerService/deploymentSafeguards. Registered at `@swamp/azure/containerservice/deployment-safeguard`. */
export const model = {
  type: "@swamp/azure/containerservice/deployment-safeguard",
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
        "Microsoft.ContainerService/deploymentSafeguards as last read from Azure",
      schema: DeploymentSafeguard,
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
        "A deployment-safeguard found by list, named from its ARM ID",
      schema: DeploymentSafeguard,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the deployment-safeguard, or converge it to the definition (PUT is idempotent).",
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
      description: "Fetch a deployment safeguard by name",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the deployment-safeguard is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Delete DeploymentSafeguards",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List deployment-safeguard resources; each is stored as an item named from its ARM ID. Operations: list.",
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
