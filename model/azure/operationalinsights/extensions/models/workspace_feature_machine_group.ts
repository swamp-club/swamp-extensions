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

// Auto-generated extension model for @swamp/azure/operationalinsights/workspace-feature-machine-group
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.OperationalInsights/workspaces/features/machineGroups.
 *
 * Returns the specified machine group as it existed during the specified time interval.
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
  dropKeys,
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}/features/serviceMap/machineGroups/{machineGroupName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2015-11-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}/features/serviceMap/machineGroups/{machineGroupName}",
    "lro": false,
    "query": [
      {
        "arg": "startTime",
        "wire": "startTime",
      },
      {
        "arg": "endTime",
        "wire": "endTime",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2015-11-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}/features/serviceMap/machineGroups/{machineGroupName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2015-11-01-preview",
    ],
  },
  "list:listByWorkspace": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}/features/serviceMap/machineGroups",
    "lro": false,
    "query": [
      {
        "arg": "startTime",
        "wire": "startTime",
      },
      {
        "arg": "endTime",
        "wire": "endTime",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2015-11-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.OperationalInsights",
    "resourceType": "workspaces/features/machineGroups",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}/features/serviceMap/machineGroups/{machineGroupName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "workspaceName": "workspaceName",
      "machineGroupName": "name",
    },
    "knownApiVersions": [
      "2015-11-01-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const MachineReferenceWithHintsInput = z.looseObject({
  "id": z.string().describe("Resource URI."),
  "kind": z.string().describe(
    "Specifies the sub-class of the reference. Known values: ref:machine, ref:machinewithhints, ref:process, ref:port, ref:onmachine, ref:clientgroup.",
  ),
  "properties": z.object({}).describe(
    "Machine reference with name and os hints.",
  ).nullish(),
});

const MachineReferenceWithHintsCreate: z.ZodType = z.preprocess(
  dropKeys(["type", "name"]),
  z.looseObject({
    "id": z.string().nullish(),
    "kind": z.string().nullish(),
    "properties": z.object({}).nullish(),
  }),
);

const MachineReferenceWithHints = z.looseObject({
  "id": z.string().describe("Resource URI.").nullish(),
  "type": z.string().describe("Resource type qualifier.").nullish(),
  "name": z.string().describe("Resource name.").nullish(),
  "kind": z.string().describe("Specifies the sub-class of the reference.")
    .nullish(),
  "properties": z.looseObject({
    "displayNameHint": z.string().describe("Last known display name.")
      .nullish(),
    "osFamilyHint": z.string().describe("Last known operating system family.")
      .nullish(),
  }).describe("Machine reference with name and os hints.").nullish(),
});

const MachineGroup = z.looseObject({
  "id": z.string().describe("Resource identifier.").nullish(),
  "type": z.string().describe("Resource type.").nullish(),
  "name": z.string().describe("Resource name.").nullish(),
  "etag": z.string().describe("Resource ETAG.").nullish(),
  "kind": z.string().describe("Additional resource type qualifier.").nullish(),
  "properties": z.looseObject({
    "groupType": z.string().describe("Type of the machine group").nullish(),
    "displayName": z.string().describe("User defined name for the group")
      .nullish(),
    "count": z.number().int().describe(
      "Count of machines in this group. The value of count may be bigger than the number of machines in case of the group has been truncated due to exceeding the max number of machines a group can handle.",
    ).nullish(),
    "machines": z.array(MachineReferenceWithHints).describe(
      "References of the machines in this group. The hints within each reference do not represent the current value of the corresponding fields. They are a snapshot created during the last time the machine group was updated.",
    ).nullish(),
  }).describe("Resource properties.").nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "etag": z.string().nullish(),
  "kind": z.string().nullish(),
  "properties": z.object({
    "groupType": z.string().nullish(),
    "displayName": z.string().nullish(),
    "count": z.number().int().nullish(),
    "machines": z.array(MachineReferenceWithHintsCreate).nullish(),
  }).nullish(),
});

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
  "subscriptionId": z.string().describe(
    "Subscription ID; defaults to AZURE_SUBSCRIPTION_ID.",
  ).optional(),
  "resourceGroupName": z.string().describe("Path parameter resourceGroupName.")
    .optional(),
  "workspaceName": z.string().describe("Path parameter workspaceName.")
    .optional(),
  "name": z.string().describe(
    "Name of the workspace-feature-machine-group (path parameter machineGroupName).",
  ).optional(),
  "etag": z.string().describe("Resource ETAG.").nullish(),
  "kind": z.string().describe(
    "Additional resource type qualifier. Known values: machine, process, port, clientGroup, machineGroup.",
  ).nullish(),
  "properties": z.object({
    "groupType": z.string().describe(
      "Type of the machine group Known values: unknown, azure-cs, azure-sf, azure-vmss, user-static.",
    ).nullish(),
    "displayName": z.string().describe("User defined name for the group"),
    "count": z.number().int().describe(
      "Count of machines in this group. The value of count may be bigger than the number of machines in case of the group has been truncated due to exceeding the max number of machines a group can handle.",
    ).nullish(),
    "machines": z.array(MachineReferenceWithHintsInput).describe(
      "References of the machines in this group. The hints within each reference do not represent the current value of the corresponding fields. They are a snapshot created during the last time the machine group was updated.",
    ).nullish(),
  }).describe("Resource properties.").nullish(),
});

/** Swamp extension model for Microsoft.OperationalInsights/workspaces/features/machineGroups. Registered at `@swamp/azure/operationalinsights/workspace-feature-machine-group`. */
export const model = {
  type: "@swamp/azure/operationalinsights/workspace-feature-machine-group",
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
        "Microsoft.OperationalInsights/workspaces/features/machineGroups as last read from Azure",
      schema: MachineGroup,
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
        "A workspace-feature-machine-group found by list, named from its ARM ID",
      schema: MachineGroup,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the workspace-feature-machine-group, or converge it to the definition (PUT is idempotent).",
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
        "Returns the specified machine group as it existed during the specified time interval.",
      arguments: z.object({
        "startTime": z.string().describe(
          "UTC date and time specifying the start time of an interval. When not specified the service uses DateTime.UtcNow - 10m",
        ).optional(),
        "endTime": z.string().describe(
          "UTC date and time specifying the end time of an interval. When not specified the service uses DateTime.UtcNow",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the workspace-feature-machine-group is gone.",
      arguments: z.object({
        "startTime": z.string().describe(
          "UTC date and time specifying the start time of an interval. When not specified the service uses DateTime.UtcNow - 10m",
        ).optional(),
        "endTime": z.string().describe(
          "UTC date and time specifying the end time of an interval. When not specified the service uses DateTime.UtcNow",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Deletes the specified Machine Group.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List workspace-feature-machine-group resources; each is stored as an item named from its ARM ID. Operations: listByWorkspace.",
      arguments: z.object({
        listOperation: z.enum(["listByWorkspace"]).default("listByWorkspace")
          .describe("Which list operation to call"),
        "startTime": z.string().describe(
          "UTC date and time specifying the start time of an interval. When not specified the service uses DateTime.UtcNow - 10m",
        ).optional(),
        "endTime": z.string().describe(
          "UTC date and time specifying the end time of an interval. When not specified the service uses DateTime.UtcNow",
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
