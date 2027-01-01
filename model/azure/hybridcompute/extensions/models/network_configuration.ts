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

// Auto-generated extension model for @swamp/azure/hybridcompute/network-configuration
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.HybridCompute/networkConfigurations.
 *
 * Returns a NetworkConfiguration for the target resource.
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
      "/{resourceUri}/providers/Microsoft.HybridCompute/networkConfigurations/current",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-05-20-preview",
      "2024-03-31-preview",
      "2023-10-03-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/{resourceUri}/providers/Microsoft.HybridCompute/networkConfigurations/current",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-05-20-preview",
      "2024-03-31-preview",
      "2023-10-03-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/{resourceUri}/providers/Microsoft.HybridCompute/networkConfigurations/current",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-05-20-preview",
      "2024-03-31-preview",
      "2023-10-03-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.HybridCompute",
    "resourceType": "networkConfigurations",
    "instancePath":
      "/{resourceUri}/providers/Microsoft.HybridCompute/networkConfigurations/current",
    "pathParams": {
      "resourceUri": "resourceUri",
    },
    "knownApiVersions": [
      "2024-05-20-preview",
      "2024-03-31-preview",
      "2023-10-03-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const NetworkConfigurationPropertiesInput = z.object({
  "location": z.string().describe(
    "Resource location Set at create; cannot change.",
  ).nullish(),
  "networkConfigurationScopeId": z.string().describe(
    "Associated Network Configuration Scope Id (GUID)",
  ).nullish(),
  "networkConfigurationScopeResourceId": z.string().describe(
    "Associated Network Configuration Scope Resource Id",
  ),
});

const NetworkConfigurationPropertiesCreate: z.ZodType = z.object({
  "location": z.string().nullish(),
  "networkConfigurationScopeId": z.string().nullish(),
  "networkConfigurationScopeResourceId": z.string().nullish(),
});

const NetworkConfigurationPropertiesUpdate: z.ZodType = z.object({
  "networkConfigurationScopeId": z.string().nullish(),
  "networkConfigurationScopeResourceId": z.string().nullish(),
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

const KeyDetails = z.looseObject({
  "publicKey": z.string().describe("Public key").nullish(),
  "notAfter": z.string().describe("Key expiration date").nullish(),
  "renewAfter": z.string().describe("Recommended key renewal date").nullish(),
});

const KeyProperties = z.looseObject({
  "clientPublicKey": KeyDetails.describe("Current public key details")
    .nullish(),
  "candidatePublicKey": KeyDetails.describe("Candidate public key details")
    .nullish(),
});

const NetworkConfigurationProperties = z.looseObject({
  "location": z.string().describe("Resource location").nullish(),
  "tenantId": z.string().describe("Azure resource tenant Id").nullish(),
  "networkConfigurationScopeId": z.string().describe(
    "Associated Network Configuration Scope Id (GUID)",
  ).nullish(),
  "networkConfigurationScopeResourceId": z.string().describe(
    "Associated Network Configuration Scope Resource Id",
  ).nullish(),
  "keyProperties": KeyProperties.describe(
    "Public key information for client authentication",
  ).nullish(),
});

const NetworkConfiguration = z.looseObject({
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
  "properties": NetworkConfigurationProperties.describe(
    "Network configuration properties",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": NetworkConfigurationPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": NetworkConfigurationPropertiesUpdate.nullish(),
});

const REQUIRED: string[] = [];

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
  "resourceUri": z.string().describe(
    "Resource ID this network-configuration applies to (path parameter resourceUri).",
  ).optional(),
  "properties": NetworkConfigurationPropertiesInput.describe(
    "Network configuration properties",
  ).nullish(),
});

/** Swamp extension model for Microsoft.HybridCompute/networkConfigurations. Registered at `@swamp/azure/hybridcompute/network-configuration`. */
export const model = {
  type: "@swamp/azure/hybridcompute/network-configuration",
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
        "Microsoft.HybridCompute/networkConfigurations as last read from Azure",
      schema: NetworkConfiguration,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
    result: {
      description: "Response body of an action",
      schema: z.looseObject({}),
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the network-configuration, or converge it to the definition (PUT is idempotent).",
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
      description: "Returns a NetworkConfiguration for the target resource.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the network-configuration is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update the endpoint to the target resource.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
  },
};
