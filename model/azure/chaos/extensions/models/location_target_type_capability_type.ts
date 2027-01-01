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

// Auto-generated extension model for @swamp/azure/chaos/location-target-type-capability-type
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Chaos/locations/targetTypes/capabilityTypes.
 *
 * Model that represents a Capability Type resource.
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
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Chaos/locations/{location}/targetTypes/{targetTypeName}/capabilityTypes/{capabilityTypeName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
      "2026-08-01-preview",
      "2026-05-01-preview",
      "2025-01-01",
      "2024-11-01-preview",
      "2024-03-22-preview",
      "2024-01-01",
      "2023-11-01",
      "2023-10-27-preview",
      "2023-09-01-preview",
      "2023-04-15-preview",
      "2023-04-01-preview",
      "2022-10-01-preview",
      "2022-07-01-preview",
      "2021-09-15-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Chaos/locations/{location}/targetTypes/{targetTypeName}/capabilityTypes",
    "lro": false,
    "query": [
      {
        "arg": "continuationToken",
        "wire": "continuationToken",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
      "2026-08-01-preview",
      "2026-05-01-preview",
      "2025-01-01",
      "2024-11-01-preview",
      "2024-03-22-preview",
      "2024-01-01",
      "2023-11-01",
      "2023-10-27-preview",
      "2023-09-01-preview",
      "2023-04-15-preview",
      "2023-04-01-preview",
      "2022-10-01-preview",
      "2022-07-01-preview",
      "2021-09-15-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Chaos",
    "resourceType": "locations/targetTypes/capabilityTypes",
    "instancePath":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Chaos/locations/{location}/targetTypes/{targetTypeName}/capabilityTypes/{capabilityTypeName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "location": "location",
      "targetTypeName": "targetTypeName",
      "capabilityTypeName": "name",
    },
    "knownApiVersions": [
      "2026-11-01",
      "2026-08-01-preview",
      "2026-05-01-preview",
      "2025-01-01",
      "2024-11-01-preview",
      "2024-03-22-preview",
      "2024-01-01",
      "2023-11-01",
      "2023-10-27-preview",
      "2023-09-01-preview",
      "2023-04-15-preview",
      "2023-04-01-preview",
      "2022-10-01-preview",
      "2022-07-01-preview",
      "2021-09-15-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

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

const CapabilityTypePropertiesRuntimeProperties = z.looseObject({
  "kind": z.string().describe(
    "String of the kind of the resource's action type (continuous or discrete).",
  ).nullish(),
});

const CapabilityTypeProperties = z.looseObject({
  "publisher": z.string().describe(
    "String of the Publisher that this Capability Type extends.",
  ).nullish(),
  "targetType": z.string().describe(
    "String of the Target Type that this Capability Type extends.",
  ).nullish(),
  "displayName": z.string().describe("Localized string of the display name.")
    .nullish(),
  "description": z.string().describe("Localized string of the description.")
    .nullish(),
  "parametersSchema": z.string().describe(
    "URL to retrieve JSON schema of the Capability Type parameters.",
  ).nullish(),
  "urn": z.string().describe("String of the URN for this Capability Type.")
    .nullish(),
  "kind": z.string().describe("String of the kind of this Capability Type.")
    .nullish(),
  "azureRbacActions": z.array(z.string()).describe(
    "Control plane actions necessary to execute capability type.",
  ).nullish(),
  "azureRbacDataActions": z.array(z.string()).describe(
    "Data plane actions necessary to execute capability type.",
  ).nullish(),
  "requiredAzureRoleDefinitionIds": z.array(z.string()).describe(
    "Required Azure Role Definition Ids to execute capability type.",
  ).nullish(),
  "runtimeProperties": CapabilityTypePropertiesRuntimeProperties.describe(
    "Runtime properties of this Capability Type.",
  ).nullish(),
});

const CapabilityType = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe(
    "String that represents a Capability Type resource name.",
  ).nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": CapabilityTypeProperties.describe(
    "The properties of the capability type resource.",
  ).nullish(),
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
  "location": z.string().describe("Path parameter location.").optional(),
  "targetTypeName": z.string().describe("Path parameter targetTypeName.")
    .optional(),
  "name": z.string().describe(
    "Name of the location-target-type-capability-type (path parameter capabilityTypeName).",
  ).optional(),
});

/** Swamp extension model for Microsoft.Chaos/locations/targetTypes/capabilityTypes. Registered at `@swamp/azure/chaos/location-target-type-capability-type`. */
export const model = {
  type: "@swamp/azure/chaos/location-target-type-capability-type",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description: "Added: subscriptionId, location, targetTypeName, name",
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
        "Microsoft.Chaos/locations/targetTypes/capabilityTypes as last read from Azure",
      schema: CapabilityType,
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
        "A location-target-type-capability-type found by list, named from its ARM ID",
      schema: CapabilityType,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description:
        "Get a Capability Type resource for given Target Type and location.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the location-target-type-capability-type is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List location-target-type-capability-type resources; each is stored as an item named from its ARM ID. Operations: list.",
      arguments: z.object({
        listOperation: z.enum(["list"]).default("list")
          .describe("Which list operation to call"),
        "continuationToken": z.string().describe(
          "String that sets the continuation token.",
        ).optional(),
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
