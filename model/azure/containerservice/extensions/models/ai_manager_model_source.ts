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

// Auto-generated extension model for @swamp/azure/containerservice/ai-manager-model-source
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.ContainerService/aiManagers/modelSources.
 *
 * A model source registered with an AI Manager. Describes an external model registry (e.g. Hugging Face) and the credentials the platform uses to pull artifacts from it.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerService/aiManagers/{aiManagerName}/modelSources/{modelSourceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-02-preview",
      "2026-08-02-preview",
      "2026-05-02-preview",
    ],
    "headers": [
      {
        "arg": "If-Match",
        "wire": "If-Match",
      },
      {
        "arg": "If-None-Match",
        "wire": "If-None-Match",
      },
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerService/aiManagers/{aiManagerName}/modelSources/{modelSourceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-02-preview",
      "2026-08-02-preview",
      "2026-05-02-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerService/aiManagers/{aiManagerName}/modelSources/{modelSourceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-09-02-preview",
      "2026-08-02-preview",
      "2026-05-02-preview",
    ],
    "headers": [
      {
        "arg": "If-Match",
        "wire": "If-Match",
      },
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerService/aiManagers/{aiManagerName}/modelSources",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-02-preview",
      "2026-08-02-preview",
      "2026-05-02-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.ContainerService",
    "resourceType": "aiManagers/modelSources",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerService/aiManagers/{aiManagerName}/modelSources/{modelSourceName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "aiManagerName": "aiManagerName",
      "modelSourceName": "name",
    },
    "knownApiVersions": [
      "2026-09-02-preview",
      "2026-08-02-preview",
      "2026-05-02-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2026-09-02-preview",
        null,
      ],
      [
        "properties.credential.managedIdentity",
        "2026-09-02-preview",
        null,
      ],
      [
        "properties.credential.managedIdentity.resourceId",
        "2026-09-02-preview",
        null,
      ],
      [
        "properties.microsoftFoundry",
        "2026-09-02-preview",
        null,
      ],
      [
        "properties.microsoftFoundry.projectResourceId",
        "2026-09-02-preview",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const InlineCredentialInput = z.object({
  "value": z.string().meta({ sensitive: true }).describe(
    "The access token, password, or other secret value.",
  ),
});

const ManagedIdentityCredentialInput = z.object({
  "resourceId": z.string().describe(
    "The Azure resource id of the user-assigned managed identity to authenticate with. Only user-assigned identities are supported.",
  ),
});

const CredentialValueInput = z.object({
  "inline": InlineCredentialInput.describe(
    "An inline credential containing a secret value supplied in the request payload.",
  ).nullish(),
  "managedIdentity": ManagedIdentityCredentialInput.describe(
    "  A user-assigned managed identity the platform authenticates as. Required for `MicrosoftFoundry` sources and\n  the user must grant the `Foundry User` role (role definition id 53ca6127-db72-4b80-b1b0-d745d6d5456d) on the Foundry project.\n  See https://aka.ms/aks/aim-modelsource for more details.\n  The platform federates this identity to an in-cluster puller ServiceAccount (Workload Identity) at deployment time.",
  ).nullish(),
});

const MicrosoftFoundrySourceInput = z.object({
  "projectResourceId": z.string().describe(
    "The ARM resource id of the Foundry project. The scope on which the referenced managed identity must hold the `Foundry User` role. The account and endpoint host are derived from this id. Set at create; cannot change.",
  ),
});

const ModelSourcePropertiesInput = z.object({
  "sourceType": z.string().describe(
    "Model source type. Constrains the legal authentication kinds. Immutable after creation. Known values: HuggingFace, MicrosoftFoundry. Set at create; cannot change.",
  ),
  "description": z.string().describe(
    "An optional, free-form description of the source.",
  ).nullish(),
  "credential": CredentialValueInput.describe(
    "Credential the platform uses to authenticate to the source. Optional for public sources (e.g. ungated Hugging Face models).",
  ).nullish(),
  "microsoftFoundry": MicrosoftFoundrySourceInput.describe(
    "Microsoft Foundry project reference. Required when `sourceType` is `MicrosoftFoundry`; must be omitted otherwise. Immutable after creation. Set at create; cannot change.",
  ).nullish(),
});

const InlineCredentialCreate: z.ZodType = z.object({
  "value": z.string().nullish(),
});

const ManagedIdentityCredentialCreate: z.ZodType = z.object({
  "resourceId": z.string().nullish(),
});

const CredentialValueCreate: z.ZodType = z.object({
  "inline": InlineCredentialCreate.nullish(),
  "managedIdentity": ManagedIdentityCredentialCreate.nullish(),
});

const MicrosoftFoundrySourceCreate: z.ZodType = z.object({
  "projectResourceId": z.string().nullish(),
});

const ModelSourcePropertiesCreate: z.ZodType = z.object({
  "sourceType": z.string().nullish(),
  "description": z.string().nullish(),
  "credential": CredentialValueCreate.nullish(),
  "microsoftFoundry": MicrosoftFoundrySourceCreate.nullish(),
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

const InlineCredential = z.looseObject({
  "value": z.string().meta({ sensitive: true }).describe(
    "The access token, password, or other secret value.",
  ).nullish(),
});

const ManagedIdentityCredential = z.looseObject({
  "resourceId": z.string().describe(
    "The Azure resource id of the user-assigned managed identity to authenticate with. Only user-assigned identities are supported.",
  ).nullish(),
});

const CredentialValue = z.looseObject({
  "inline": InlineCredential.describe(
    "An inline credential containing a secret value supplied in the request payload.",
  ).nullish(),
  "managedIdentity": ManagedIdentityCredential.describe(
    "  A user-assigned managed identity the platform authenticates as. Required for `MicrosoftFoundry` sources and\n  the user must grant the `Foundry User` role (role definition id 53ca6127-db72-4b80-b1b0-d745d6d5456d) on the Foundry project.\n  See https://aka.ms/aks/aim-modelsource for more details.\n  The platform federates this identity to an in-cluster puller ServiceAccount (Workload Identity) at deployment time.",
  ).nullish(),
});

const MicrosoftFoundrySource = z.looseObject({
  "projectResourceId": z.string().describe(
    "The ARM resource id of the Foundry project. The scope on which the referenced managed identity must hold the `Foundry User` role. The account and endpoint host are derived from this id.",
  ).nullish(),
});

const ModelSourceProperties = z.looseObject({
  "provisioningState": z.string().describe("The status of the last operation.")
    .nullish(),
  "sourceType": z.string().describe(
    "Model source type. Constrains the legal authentication kinds. Immutable after creation.",
  ).nullish(),
  "description": z.string().describe(
    "An optional, free-form description of the source.",
  ).nullish(),
  "credential": CredentialValue.describe(
    "Credential the platform uses to authenticate to the source. Optional for public sources (e.g. ungated Hugging Face models).",
  ).nullish(),
  "microsoftFoundry": MicrosoftFoundrySource.describe(
    "Microsoft Foundry project reference. Required when `sourceType` is `MicrosoftFoundry`; must be omitted otherwise. Immutable after creation.",
  ).nullish(),
});

const ModelSource = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the model source resource.")
    .nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": ModelSourceProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
  "eTag": z.string().describe(
    "If eTag is provided in the response body, it may also be provided as a header per the normal etag convention.  Entity tags are used for comparing two or more entities from the same requested resource. HTTP/1.1 uses entity tags in the etag (section 14.19), If-Match (section 14.24), If-None-Match (section 14.26), and If-Range (section 14.27) header fields.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": ModelSourcePropertiesCreate.nullish(),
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
  "aiManagerName": z.string().describe("Path parameter aiManagerName.")
    .optional(),
  "name": z.string().describe(
    "Name of the ai-manager-model-source (path parameter modelSourceName).",
  ).optional(),
  "properties": ModelSourcePropertiesInput.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.ContainerService/aiManagers/modelSources. Registered at `@swamp/azure/containerservice/ai-manager-model-source`. */
export const model = {
  type: "@swamp/azure/containerservice/ai-manager-model-source",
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
        "Microsoft.ContainerService/aiManagers/modelSources as last read from Azure",
      schema: ModelSource,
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
        "A ai-manager-model-source found by list, named from its ARM ID",
      schema: ModelSource,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the ai-manager-model-source, or converge it to the definition (PUT is idempotent).",
      arguments: z.object({
        "If-Match": z.string().describe(
          "The request should only proceed if an entity matches this string.",
        ).optional(),
        "If-None-Match": z.string().describe(
          "The request should only proceed if no entity matches this string.",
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
      description: "Get a ModelSource",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the ai-manager-model-source is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Delete a ModelSource",
      arguments: z.object({
        "If-Match": z.string().describe(
          "The request should only proceed if an entity matches this string.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List ai-manager-model-source resources; each is stored as an item named from its ARM ID. Operations: list.",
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
