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

// Auto-generated extension model for @swamp/azure/connectedvmwarevsphere/vcenter
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.ConnectedVMwarevSphere/vcenters.
 *
 * Implements vCenter GET method.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ConnectedVMwarevSphere/vcenters/{vcenterName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-12-01",
      "2023-10-01",
      "2023-03-01-preview",
      "2022-07-15-preview",
      "2022-01-10-preview",
      "2020-10-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ConnectedVMwarevSphere/vcenters/{vcenterName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-12-01",
      "2023-10-01",
      "2023-03-01-preview",
      "2022-07-15-preview",
      "2022-01-10-preview",
      "2020-10-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ConnectedVMwarevSphere/vcenters/{vcenterName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-12-01",
      "2023-10-01",
      "2023-03-01-preview",
      "2022-07-15-preview",
      "2022-01-10-preview",
      "2020-10-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ConnectedVMwarevSphere/vcenters/{vcenterName}",
    "lro": true,
    "query": [
      {
        "arg": "force",
        "wire": "force",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2023-12-01",
      "2023-10-01",
      "2023-03-01-preview",
      "2022-07-15-preview",
      "2022-01-10-preview",
      "2020-10-01-preview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ConnectedVMwarevSphere/vcenters",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-12-01",
      "2023-10-01",
      "2023-03-01-preview",
      "2022-07-15-preview",
      "2022-01-10-preview",
      "2020-10-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.ConnectedVMwarevSphere/vcenters",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-12-01",
      "2023-10-01",
      "2023-03-01-preview",
      "2022-07-15-preview",
      "2022-01-10-preview",
      "2020-10-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.ConnectedVMwarevSphere",
    "resourceType": "vcenters",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ConnectedVMwarevSphere/vcenters/{vcenterName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "vcenterName": "name",
    },
    "knownApiVersions": [
      "2023-12-01",
      "2023-10-01",
      "2023-03-01-preview",
      "2022-07-15-preview",
      "2022-01-10-preview",
      "2020-10-01-preview",
    ],
    "fieldVersions": [
      [
        "properties",
        "2023-10-01",
        null,
      ],
      [
        "properties.fqdn",
        "2023-10-01",
        null,
      ],
      [
        "properties.port",
        "2023-10-01",
        null,
      ],
      [
        "properties.credentials",
        "2023-10-01",
        null,
      ],
      [
        "properties.credentials.username",
        "2023-10-01",
        null,
      ],
      [
        "properties.credentials.password",
        "2023-10-01",
        null,
      ],
      [
        "location",
        "2023-10-01",
        null,
      ],
      [
        "extendedLocation",
        "2023-10-01",
        null,
      ],
      [
        "extendedLocation.type",
        "2023-10-01",
        null,
      ],
      [
        "extendedLocation.name",
        "2023-10-01",
        null,
      ],
      [
        "tags",
        "2023-10-01",
        null,
      ],
      [
        "kind",
        "2023-10-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const VICredentialInput = z.object({
  "username": z.string().describe(
    "Gets or sets username to connect with the vCenter.",
  ).nullish(),
  "password": z.string().meta({ sensitive: true }).describe(
    "Gets or sets the password to connect with the vCenter.",
  ).nullish(),
});

const VCenterPropertiesInput = z.object({
  "fqdn": z.string().describe(
    "Gets or sets the FQDN/IPAddress of the vCenter.",
  ),
  "port": z.number().int().describe("Gets or sets the port of the vCenter.")
    .nullish(),
  "credentials": VICredentialInput.describe(
    "Username / Password Credentials to connect to vcenter.",
  ).nullish(),
});

const ExtendedLocationInput = z.object({
  "type": z.string().describe("The extended location type.").nullish(),
  "name": z.string().describe("The extended location name.").nullish(),
});

const VICredentialCreate: z.ZodType = z.object({
  "username": z.string().nullish(),
  "password": z.string().nullish(),
});

const VCenterPropertiesCreate: z.ZodType = z.object({
  "fqdn": z.string().nullish(),
  "port": z.number().int().nullish(),
  "credentials": VICredentialCreate.nullish(),
});

const ExtendedLocationCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "name": z.string().nullish(),
});

const VICredential = z.looseObject({
  "username": z.string().describe(
    "Gets or sets username to connect with the vCenter.",
  ).nullish(),
  "password": z.string().meta({ sensitive: true }).describe(
    "Gets or sets the password to connect with the vCenter.",
  ).nullish(),
});

const ResourceStatus = z.looseObject({
  "type": z.string().describe("The type of the condition.").nullish(),
  "status": z.string().describe("Status of the condition.").nullish(),
  "reason": z.string().describe("The reason for the condition's status.")
    .nullish(),
  "message": z.string().describe(
    "A human readable message indicating details about the status.",
  ).nullish(),
  "severity": z.string().describe(
    "Severity with which to treat failures of this type of condition.",
  ).nullish(),
  "lastUpdatedAt": z.string().describe(
    "The last update time for this condition.",
  ).nullish(),
});

const VCenterProperties = z.looseObject({
  "uuid": z.string().describe(
    "Gets or sets a unique identifier for this resource.",
  ).nullish(),
  "fqdn": z.string().describe("Gets or sets the FQDN/IPAddress of the vCenter.")
    .nullish(),
  "port": z.number().int().describe("Gets or sets the port of the vCenter.")
    .nullish(),
  "version": z.string().describe("Gets or sets the version of the vCenter.")
    .nullish(),
  "instanceUuid": z.string().describe(
    "Gets or sets the instance UUID of the vCenter.",
  ).nullish(),
  "connectionStatus": z.string().describe(
    "Gets or sets the connection status to the vCenter.",
  ).nullish(),
  "customResourceName": z.string().describe(
    "Gets the name of the corresponding resource in Kubernetes.",
  ).nullish(),
  "credentials": VICredential.describe(
    "Username / Password Credentials to connect to vcenter.",
  ).nullish(),
  "statuses": z.array(ResourceStatus).describe(
    "The resource status information.",
  ).nullish(),
  "provisioningState": z.string().describe("Gets the provisioning state.")
    .nullish(),
});

const ExtendedLocation = z.looseObject({
  "type": z.string().describe("The extended location type.").nullish(),
  "name": z.string().describe("The extended location name.").nullish(),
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

const VCenter = z.looseObject({
  "properties": VCenterProperties.describe("Resource properties.").nullish(),
  "location": z.string().describe("Gets or sets the location.").nullish(),
  "extendedLocation": ExtendedLocation.describe(
    "Gets or sets the extended location.",
  ).nullish(),
  "systemData": SystemData.describe("The system data.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "Gets or sets the Resource tags.",
  ).nullish(),
  "name": z.string().describe("Gets or sets the name.").nullish(),
  "id": z.string().describe("Gets or sets the Id.").nullish(),
  "type": z.string().describe("Gets or sets the type of the resource.")
    .nullish(),
  "kind": z.string().describe(
    "Metadata used by portal/tooling/etc to render different UX experiences for resources of the same type; e.g. ApiApps are a kind of Microsoft.Web/sites type.  If supported, the resource provider must validate and persist this value.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": VCenterPropertiesCreate.nullish(),
  "location": z.string().nullish(),
  "extendedLocation": ExtendedLocationCreate.nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "kind": z.string().nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
});

const REQUIRED: string[] = ["properties", "location"];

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
    "Name of the vcenter (path parameter vcenterName).",
  ).optional(),
  "properties": VCenterPropertiesInput.describe("Resource properties.")
    .nullish(),
  "location": z.string().describe(
    "Gets or sets the location. Set at create; cannot change.",
  ).nullish(),
  "extendedLocation": ExtendedLocationInput.describe(
    "Gets or sets the extended location.",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "Gets or sets the Resource tags.",
  ).nullish(),
  "kind": z.string().describe(
    "Metadata used by portal/tooling/etc to render different UX experiences for resources of the same type; e.g. ApiApps are a kind of Microsoft.Web/sites type.  If supported, the resource provider must validate and persist this value.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.ConnectedVMwarevSphere/vcenters. Registered at `@swamp/azure/connectedvmwarevsphere/vcenter`. */
export const model = {
  type: "@swamp/azure/connectedvmwarevsphere/vcenter",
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
        "Microsoft.ConnectedVMwarevSphere/vcenters as last read from Azure",
      schema: VCenter,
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
      description: "A vcenter found by list, named from its ARM ID",
      schema: VCenter,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the vcenter, or converge it to the definition (PUT is idempotent).",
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
      description: "Implements vCenter GET method.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the vcenter is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "API to update certain properties of the vCenter resource.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Implements vCenter DELETE method.",
      arguments: z.object({
        "force": z.boolean().describe("Whether force delete was specified.")
          .optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List vcenter resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, list.",
      arguments: z.object({
        listOperation: z.enum(["listByResourceGroup", "list"]).default(
          "listByResourceGroup",
        )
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
