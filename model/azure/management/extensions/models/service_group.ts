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

// Auto-generated extension model for @swamp/azure/management/service-group
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Management/serviceGroups.
 *
 * The serviceGroup details.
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
    "path": "/providers/Microsoft.Management/serviceGroups/{serviceGroupName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-08-01",
      "2024-02-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path": "/providers/Microsoft.Management/serviceGroups/{serviceGroupName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-08-01",
      "2024-02-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path": "/providers/Microsoft.Management/serviceGroups/{serviceGroupName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-08-01",
      "2024-02-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path": "/providers/Microsoft.Management/serviceGroups/{serviceGroupName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-08-01",
      "2024-02-01-preview",
    ],
  },
  "listAncestors": {
    "verb": "POST",
    "path":
      "/providers/Microsoft.Management/serviceGroups/{serviceGroupName}/listAncestors",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-02-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Management",
    "resourceType": "serviceGroups",
    "instancePath":
      "/providers/Microsoft.Management/serviceGroups/{serviceGroupName}",
    "pathParams": {
      "serviceGroupName": "name",
    },
    "knownApiVersions": [
      "2026-08-01",
      "2024-02-01-preview",
    ],
    "fieldVersions": [
      [
        "properties.attributes",
        "2026-08-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const ServiceGroupAttributesInput = z.object({
  "criticality": z.number().int().describe(
    "The criticality designation of the service group. Valid values range from 0 through 4.",
  ).nullish(),
});

const ParentServiceGroupPropertiesInput = z.object({
  "resourceId": z.string().describe(
    "The fully qualified ID of the parent serviceGroup.  For example, '/providers/Microsoft.Management/serviceGroups/TestServiceGroup'",
  ).nullish(),
});

const ServiceGroupPropertiesInput = z.object({
  "displayName": z.string().describe(
    "The display name of the serviceGroup. For example, ServiceGroupTest1",
  ).nullish(),
  "attributes": ServiceGroupAttributesInput.describe(
    "The attributes of the serviceGroup.",
  ).nullish(),
  "parent": ParentServiceGroupPropertiesInput.describe(
    "The details of the parent serviceGroup.",
  ).nullish(),
});

const ServiceGroupAttributesCreate: z.ZodType = z.object({
  "criticality": z.number().int().nullish(),
});

const ParentServiceGroupPropertiesCreate: z.ZodType = z.object({
  "resourceId": z.string().nullish(),
});

const ServiceGroupPropertiesCreate: z.ZodType = z.object({
  "displayName": z.string().nullish(),
  "attributes": ServiceGroupAttributesCreate.nullish(),
  "parent": ParentServiceGroupPropertiesCreate.nullish(),
});

const ServiceGroupAttributesUpdate: z.ZodType = z.object({
  "criticality": z.number().int().nullish(),
});

const ParentServiceGroupPropertiesUpdate: z.ZodType = z.object({
  "resourceId": z.string().nullish(),
});

const ServiceGroupPropertiesUpdate: z.ZodType = z.object({
  "displayName": z.string().nullish(),
  "attributes": ServiceGroupAttributesUpdate.nullish(),
  "parent": ParentServiceGroupPropertiesUpdate.nullish(),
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

const ServiceGroupAttributes = z.looseObject({
  "criticality": z.number().int().describe(
    "The criticality designation of the service group. Valid values range from 0 through 4.",
  ).nullish(),
});

const ParentServiceGroupProperties = z.looseObject({
  "resourceId": z.string().describe(
    "The fully qualified ID of the parent serviceGroup.  For example, '/providers/Microsoft.Management/serviceGroups/TestServiceGroup'",
  ).nullish(),
});

const ServiceGroupProperties = z.looseObject({
  "provisioningState": z.string().describe(
    "The provisioning state of the serviceGroup. For example, Running",
  ).nullish(),
  "displayName": z.string().describe(
    "The display name of the serviceGroup. For example, ServiceGroupTest1",
  ).nullish(),
  "attributes": ServiceGroupAttributes.describe(
    "The attributes of the serviceGroup.",
  ).nullish(),
  "parent": ParentServiceGroupProperties.describe(
    "The details of the parent serviceGroup.",
  ).nullish(),
});

const ServiceGroup = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("ServiceGroup Name.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": ServiceGroupProperties.describe(
    "ServiceGroup creation request body parameters.",
  ).nullish(),
  "kind": z.string().describe("The kind of the serviceGroup.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "The serviceGroup tags.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": ServiceGroupPropertiesCreate.nullish(),
  "kind": z.string().nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": ServiceGroupPropertiesUpdate.nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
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
  "name": z.string().describe(
    "Name of the service-group (path parameter serviceGroupName).",
  ).optional(),
  "properties": ServiceGroupPropertiesInput.describe(
    "ServiceGroup creation request body parameters.",
  ).nullish(),
  "kind": z.string().describe(
    "The kind of the serviceGroup. Set at create; cannot change.",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "The serviceGroup tags.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Management/serviceGroups. Registered at `@swamp/azure/management/service-group`. */
export const model = {
  type: "@swamp/azure/management/service-group",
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
      description: "Microsoft.Management/serviceGroups as last read from Azure",
      schema: ServiceGroup,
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
        "Create the service-group, or converge it to the definition (PUT is idempotent).",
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
      description: "Get the details of the serviceGroup",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the service-group is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update a serviceGroup",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete a ServiceGroup",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    "listAncestors": {
      description: "Get the details of the serviceGroup's ancestors",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listAncestors"],
          "listAncestors",
          args,
          false,
        ),
    },
  },
};
