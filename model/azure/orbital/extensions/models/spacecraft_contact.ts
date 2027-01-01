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

// Auto-generated extension model for @swamp/azure/orbital/spacecraft-contact
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Orbital/spacecrafts/contacts.
 *
 * Gets the specified contact in a specified resource group.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Orbital/spacecrafts/{spacecraftName}/contacts/{contactName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2022-11-01",
      "2022-03-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Orbital/spacecrafts/{spacecraftName}/contacts/{contactName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2022-11-01",
      "2022-03-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Orbital/spacecrafts/{spacecraftName}/contacts/{contactName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2022-11-01",
      "2022-03-01",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Orbital/spacecrafts/{spacecraftName}/contacts",
    "lro": false,
    "query": [
      {
        "arg": "$skiptoken",
        "wire": "$skiptoken",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2022-11-01",
      "2022-03-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Orbital",
    "resourceType": "spacecrafts/contacts",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Orbital/spacecrafts/{spacecraftName}/contacts/{contactName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "spacecraftName": "spacecraftName",
      "contactName": "name",
    },
    "knownApiVersions": [
      "2022-11-01",
      "2022-03-01",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const ContactsPropertiesInput = z.object({
  "provisioningState": z.string().describe(
    "The current state of the resource's creation, deletion, or modification.",
  ).nullish(),
  "reservationStartTime": z.string().describe(
    "Reservation start time of a contact (ISO 8601 UTC standard). Set at create; cannot change.",
  ),
  "reservationEndTime": z.string().describe(
    "Reservation end time of a contact (ISO 8601 UTC standard). Set at create; cannot change.",
  ),
  "groundStationName": z.string().describe(
    "Azure Ground Station name. Set at create; cannot change.",
  ),
  "contactProfile": z.object({
    "id": z.string().describe("Resource ID."),
  }).describe("The reference to the contact profile resource."),
});

const ContactsPropertiesCreate: z.ZodType = z.object({
  "provisioningState": z.string().nullish(),
  "reservationStartTime": z.string().nullish(),
  "reservationEndTime": z.string().nullish(),
  "groundStationName": z.string().nullish(),
  "contactProfile": z.object({
    "id": z.string().nullish(),
  }).nullish(),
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

const ContactsProperties = z.looseObject({
  "provisioningState": z.string().describe(
    "The current state of the resource's creation, deletion, or modification.",
  ).nullish(),
  "status": z.string().describe("Status of a contact.").nullish(),
  "reservationStartTime": z.string().describe(
    "Reservation start time of a contact (ISO 8601 UTC standard).",
  ).nullish(),
  "reservationEndTime": z.string().describe(
    "Reservation end time of a contact (ISO 8601 UTC standard).",
  ).nullish(),
  "rxStartTime": z.string().describe(
    "Receive start time of a contact (ISO 8601 UTC standard).",
  ).nullish(),
  "rxEndTime": z.string().describe(
    "Receive end time of a contact (ISO 8601 UTC standard).",
  ).nullish(),
  "txStartTime": z.string().describe(
    "Transmit start time of a contact (ISO 8601 UTC standard).",
  ).nullish(),
  "txEndTime": z.string().describe(
    "Transmit end time of a contact (ISO 8601 UTC standard).",
  ).nullish(),
  "errorMessage": z.string().describe(
    "Any error message while scheduling a contact.",
  ).nullish(),
  "maximumElevationDegrees": z.number().describe(
    "Maximum elevation of the antenna during the contact in decimal degrees.",
  ).nullish(),
  "startAzimuthDegrees": z.number().describe(
    "Azimuth of the antenna at the start of the contact in decimal degrees.",
  ).nullish(),
  "endAzimuthDegrees": z.number().describe(
    "Azimuth of the antenna at the end of the contact in decimal degrees.",
  ).nullish(),
  "groundStationName": z.string().describe("Azure Ground Station name.")
    .nullish(),
  "startElevationDegrees": z.number().describe(
    "Spacecraft elevation above the horizon at contact start.",
  ).nullish(),
  "endElevationDegrees": z.number().describe(
    "Spacecraft elevation above the horizon at contact end.",
  ).nullish(),
  "antennaConfiguration": z.looseObject({
    "destinationIp": z.string().describe(
      "The destination IP a packet can be sent to. This would for example be the TCP endpoint you would send data to.",
    ).nullish(),
    "sourceIps": z.array(z.string()).describe("List of Source IP").nullish(),
  }).describe("The configuration associated with the allocated antenna.")
    .nullish(),
  "contactProfile": z.looseObject({
    "id": z.string().describe("Resource ID.").nullish(),
  }).describe("The reference to the contact profile resource.").nullish(),
});

const Contact = z.looseObject({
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
  "properties": ContactsProperties.describe(
    "Properties of the Contact Resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": ContactsPropertiesCreate.nullish(),
});

const REQUIRED: string[] = ["properties"];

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
  "spacecraftName": z.string().describe("Path parameter spacecraftName.")
    .optional(),
  "name": z.string().describe(
    "Name of the spacecraft-contact (path parameter contactName).",
  ).optional(),
  "properties": ContactsPropertiesInput.describe(
    "Properties of the Contact Resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Orbital/spacecrafts/contacts. Registered at `@swamp/azure/orbital/spacecraft-contact`. */
export const model = {
  type: "@swamp/azure/orbital/spacecraft-contact",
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
        "Microsoft.Orbital/spacecrafts/contacts as last read from Azure",
      schema: Contact,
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
      description: "A spacecraft-contact found by list, named from its ARM ID",
      schema: Contact,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the spacecraft-contact, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets the specified contact in a specified resource group.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the spacecraft-contact is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Deletes a specified contact.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List spacecraft-contact resources; each is stored as an item named from its ARM ID. Operations: list.",
      arguments: z.object({
        listOperation: z.enum(["list"]).default("list")
          .describe("Which list operation to call"),
        "$skiptoken": z.string().describe(
          "An opaque string that the resource provider uses to skip over previously-returned results. This is used when a previous list operation call returned a partial result. If a previous response contains a nextLink element, the value of the nextLink element will include a skiptoken parameter that specifies a starting point to use for subsequent calls.",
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
