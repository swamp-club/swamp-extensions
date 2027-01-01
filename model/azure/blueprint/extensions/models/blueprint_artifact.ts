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

// Auto-generated extension model for @swamp/azure/blueprint/blueprint-artifact
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Blueprint/blueprints/artifacts.
 *
 * Get a blueprint artifact.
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
      "/{resourceScope}/providers/Microsoft.Blueprint/blueprints/{blueprintName}/artifacts/{artifactName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-11-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/{resourceScope}/providers/Microsoft.Blueprint/blueprints/{blueprintName}/artifacts/{artifactName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-11-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/{resourceScope}/providers/Microsoft.Blueprint/blueprints/{blueprintName}/artifacts/{artifactName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-11-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/{resourceScope}/providers/Microsoft.Blueprint/blueprints/{blueprintName}/artifacts",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-11-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Blueprint",
    "resourceType": "blueprints/artifacts",
    "instancePath":
      "/{resourceScope}/providers/Microsoft.Blueprint/blueprints/{blueprintName}/artifacts/{artifactName}",
    "pathParams": {
      "resourceScope": "resourceScope",
      "blueprintName": "blueprintName",
      "artifactName": "name",
    },
    "knownApiVersions": [
      "2018-11-01-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const KeyVaultReferenceInput = z.object({
  "id": z.string().describe("Azure resource ID of the Key Vault."),
});

const SecretValueReferenceInput = z.object({
  "keyVault": KeyVaultReferenceInput.describe(
    "Specifies the reference to a given Azure Key Vault.",
  ),
  "secretName": z.string().describe("Name of the secret."),
  "secretVersion": z.string().describe(
    "The version of the secret to use. If left blank, the latest version of the secret is used.",
  ).nullish(),
});

const ParameterValueInput = z.object({
  "value": z.unknown().describe(
    "Parameter value. Any valid JSON value is allowed including objects, arrays, strings, numbers and booleans.",
  ).nullish(),
  "reference": SecretValueReferenceInput.describe(
    "Parameter value as reference type.",
  ).nullish(),
});

const KeyVaultReferenceCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const SecretValueReferenceCreate: z.ZodType = z.object({
  "keyVault": KeyVaultReferenceCreate.nullish(),
  "secretName": z.string().nullish(),
  "secretVersion": z.string().nullish(),
});

const ParameterValueCreate: z.ZodType = z.object({
  "value": z.unknown().nullish(),
  "reference": SecretValueReferenceCreate.nullish(),
});

const TemplateArtifactPropertiesCreate: z.ZodType = z.object({
  "displayName": z.string().nullish(),
  "description": z.string().nullish(),
  "dependsOn": z.array(z.string()).nullish(),
  "template": z.unknown().nullish(),
  "resourceGroup": z.string().nullish(),
  "parameters": z.record(z.string(), ParameterValueCreate.nullable()).nullish(),
});

const RoleAssignmentArtifactPropertiesCreate: z.ZodType = z.object({
  "displayName": z.string().nullish(),
  "description": z.string().nullish(),
  "dependsOn": z.array(z.string()).nullish(),
  "roleDefinitionId": z.string().nullish(),
  "principalIds": z.unknown().nullish(),
  "resourceGroup": z.string().nullish(),
});

const PolicyAssignmentArtifactPropertiesCreate: z.ZodType = z.object({
  "displayName": z.string().nullish(),
  "description": z.string().nullish(),
  "dependsOn": z.array(z.string()).nullish(),
  "policyDefinitionId": z.string().nullish(),
  "parameters": z.record(z.string(), ParameterValueCreate.nullable()).nullish(),
  "resourceGroup": z.string().nullish(),
});

const Artifact = z.looseObject({
  "id": z.string().describe("String Id used to locate any resource on Azure.")
    .nullish(),
  "type": z.string().describe("Type of this resource.").nullish(),
  "name": z.string().describe("Name of this resource.").nullish(),
  "kind": z.string().describe("Specifies the kind of blueprint artifact.")
    .nullish(),
});

const CreateBodySchema: z.ZodType = z.union([
  z.object({
    "kind": z.literal("template"),
    "properties": TemplateArtifactPropertiesCreate.nullish(),
  }),
  z.object({
    "kind": z.literal("roleAssignment"),
    "properties": RoleAssignmentArtifactPropertiesCreate.nullish(),
  }),
  z.object({
    "kind": z.literal("policyAssignment"),
    "properties": PolicyAssignmentArtifactPropertiesCreate.nullish(),
  }),
  z.object({
    "kind": z.string().nullish(),
  }),
]);

const REQUIRED: string[] = ["kind"];

/** The PUT body: the Create-visible fields of the global arguments. */
const CREATE_BODY: BodySpec = { schema: CreateBodySchema };

const GlobalArgsSchema = z.object({
  accessToken: z.string().meta({ sensitive: true }).describe(
    "ARM bearer token; overrides AZURE_ACCESS_TOKEN. Wire with a vault.get(...) expression.",
  ).optional(),
  endpoint: z.string().describe(
    "ARM endpoint; selects the cloud and so the API version. Defaults to AZURE_ARM_ENDPOINT, AZURE_RESOURCE_MANAGER_ENDPOINT, then https://management.azure.com.",
  ).optional(),
  "resourceScope": z.string().describe(
    "Resource ID this blueprint-artifact applies to (path parameter resourceScope).",
  ).optional(),
  "blueprintName": z.string().describe("Path parameter blueprintName.")
    .optional(),
  "name": z.string().describe(
    "Name of the blueprint-artifact (path parameter artifactName).",
  ).optional(),
  "kind": z.string().describe(
    "Specifies the kind of blueprint artifact. Known values: template, roleAssignment, policyAssignment.",
  ).nullish(),
  "properties": z.object({
    "displayName": z.string().describe(
      "One-liner string explain this resource.",
    ).nullish(),
    "description": z.string().describe("Multi-line explain this resource.")
      .nullish(),
    "dependsOn": z.array(z.string()).describe(
      "Artifacts which need to be deployed before the specified artifact.",
    ).nullish(),
    "template": z.unknown().describe(
      "The Resource Manager template blueprint artifact body.",
    ).nullish(),
    "resourceGroup": z.string().describe(
      "If applicable, the name of the resource group placeholder to which the Resource Manager template blueprint artifact will be deployed.",
    ).nullish(),
    "parameters": z.record(z.string(), ParameterValueInput.nullable()).describe(
      "Resource Manager template blueprint artifact parameter values.",
    ).nullish(),
    "roleDefinitionId": z.string().describe(
      "Azure resource ID of the RoleDefinition.",
    ).nullish(),
    "principalIds": z.unknown().describe(
      "Array of user or group identities in Azure Active Directory. The roleDefinition will apply to each identity.",
    ).nullish(),
    "policyDefinitionId": z.string().describe(
      "Azure resource ID of the policy definition.",
    ).nullish(),
  }).describe("Properties for a Resource Manager template blueprint artifact.")
    .nullish(),
});

/** Swamp extension model for Microsoft.Blueprint/blueprints/artifacts. Registered at `@swamp/azure/blueprint/blueprint-artifact`. */
export const model = {
  type: "@swamp/azure/blueprint/blueprint-artifact",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: resourceScope, blueprintName, name, kind, properties",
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
        "Microsoft.Blueprint/blueprints/artifacts as last read from Azure",
      schema: Artifact,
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
      description: "A blueprint-artifact found by list, named from its ARM ID",
      schema: Artifact,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the blueprint-artifact, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a blueprint artifact.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the blueprint-artifact is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Delete a blueprint artifact.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List blueprint-artifact resources; each is stored as an item named from its ARM ID. Operations: list.",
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
