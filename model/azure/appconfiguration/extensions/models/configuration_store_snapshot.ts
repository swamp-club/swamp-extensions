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

// Auto-generated extension model for @swamp/azure/appconfiguration/configuration-store-snapshot
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.AppConfiguration/configurationStores/snapshots.
 *
 * Gets the properties of the specified snapshot. NOTE: This operation is intended for use in ARM Template deployments. For all other scenarios involving App Configuration snapshots the data plane API should be used instead.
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
  readState,
  type ResourceDescriptor,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AppConfiguration/configurationStores/{configStoreName}/snapshots/{snapshotName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-08-01-preview",
      "2025-06-01-preview",
      "2025-02-01-preview",
      "2024-06-15-preview",
      "2024-06-01",
      "2024-05-01",
      "2023-09-01-preview",
      "2023-08-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AppConfiguration/configurationStores/{configStoreName}/snapshots/{snapshotName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-08-01-preview",
      "2025-06-01-preview",
      "2025-02-01-preview",
      "2024-06-15-preview",
      "2024-06-01",
      "2024-05-01",
      "2023-09-01-preview",
      "2023-08-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.AppConfiguration",
    "resourceType": "configurationStores/snapshots",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AppConfiguration/configurationStores/{configStoreName}/snapshots/{snapshotName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "configStoreName": "configStoreName",
      "snapshotName": "name",
    },
    "knownApiVersions": [
      "2025-08-01-preview",
      "2025-06-01-preview",
      "2025-02-01-preview",
      "2024-06-15-preview",
      "2024-06-01",
      "2024-05-01",
      "2023-09-01-preview",
      "2023-08-01-preview",
    ],
    "fieldVersions": [
      [
        "properties",
        "2024-05-01",
        null,
      ],
      [
        "properties.filters",
        "2024-05-01",
        null,
      ],
      [
        "properties.filters[].key",
        "2024-05-01",
        null,
      ],
      [
        "properties.filters[].label",
        "2024-05-01",
        null,
      ],
      [
        "properties.compositionType",
        "2024-05-01",
        null,
      ],
      [
        "properties.retentionPeriod",
        "2024-05-01",
        null,
      ],
      [
        "properties.tags",
        "2024-05-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const KeyValueFilterInput = z.object({
  "key": z.string().describe("Filters key-values by their key field."),
  "label": z.string().describe("Filters key-values by their label field.")
    .nullish(),
});

const SnapshotPropertiesInput = z.object({
  "filters": z.array(KeyValueFilterInput).describe(
    "A list of filters used to filter the key-values included in the snapshot.",
  ),
  "compositionType": z.string().describe(
    "The composition type describes how the key-values within the snapshot are composed. The 'key' composition type ensures there are no two key-values containing the same key. The 'key_label' composition type ensures there are no two key-values containing the same key and label. Known values: Key, Key_Label.",
  ).nullish(),
  "retentionPeriod": z.number().int().describe(
    "The amount of time, in seconds, that a snapshot will remain in the archived state before expiring. This property is only writable during the creation of a snapshot. If not specified, the default lifetime of key-value revisions will be used. Set at create; cannot change.",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "The tags of the snapshot. NOTE: These are data plane tags, not ARM tags.",
  ).nullish(),
});

const KeyValueFilterCreate: z.ZodType = z.object({
  "key": z.string().nullish(),
  "label": z.string().nullish(),
});

const SnapshotPropertiesCreate: z.ZodType = z.object({
  "filters": z.array(KeyValueFilterCreate).nullish(),
  "compositionType": z.string().nullish(),
  "retentionPeriod": z.number().int().nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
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

const KeyValueFilter = z.looseObject({
  "key": z.string().describe("Filters key-values by their key field.")
    .nullish(),
  "label": z.string().describe("Filters key-values by their label field.")
    .nullish(),
});

const SnapshotProperties = z.looseObject({
  "provisioningState": z.string().describe(
    "The provisioning state of the snapshot.",
  ).nullish(),
  "status": z.string().describe("The current status of the snapshot.")
    .nullish(),
  "filters": z.array(KeyValueFilter).describe(
    "A list of filters used to filter the key-values included in the snapshot.",
  ).nullish(),
  "compositionType": z.string().describe(
    "The composition type describes how the key-values within the snapshot are composed. The 'key' composition type ensures there are no two key-values containing the same key. The 'key_label' composition type ensures there are no two key-values containing the same key and label.",
  ).nullish(),
  "created": z.string().describe("The time that the snapshot was created.")
    .nullish(),
  "expires": z.string().describe("The time that the snapshot will expire.")
    .nullish(),
  "retentionPeriod": z.number().int().describe(
    "The amount of time, in seconds, that a snapshot will remain in the archived state before expiring. This property is only writable during the creation of a snapshot. If not specified, the default lifetime of key-value revisions will be used.",
  ).nullish(),
  "size": z.number().int().describe("The size in bytes of the snapshot.")
    .nullish(),
  "itemsCount": z.number().int().describe(
    "The amount of key-values in the snapshot.",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "The tags of the snapshot. NOTE: These are data plane tags, not ARM tags.",
  ).nullish(),
  "etag": z.string().describe(
    "A value representing the current state of the snapshot.",
  ).nullish(),
});

const Snapshot = z.looseObject({
  "id": z.string().describe(
    'Fully qualified resource ID for the resource. E.g. "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}"',
  ).nullish(),
  "name": z.string().describe("The name of the resource").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": SnapshotProperties.describe("All snapshot properties.")
    .nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": SnapshotPropertiesCreate.nullish(),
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
  "configStoreName": z.string().describe("Path parameter configStoreName.")
    .optional(),
  "name": z.string().describe(
    "Name of the configuration-store-snapshot (path parameter snapshotName).",
  ).optional(),
  "properties": SnapshotPropertiesInput.describe("All snapshot properties.")
    .nullish(),
});

/** Swamp extension model for Microsoft.AppConfiguration/configurationStores/snapshots. Registered at `@swamp/azure/appconfiguration/configuration-store-snapshot`. */
export const model = {
  type: "@swamp/azure/appconfiguration/configuration-store-snapshot",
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
        "Microsoft.AppConfiguration/configurationStores/snapshots as last read from Azure",
      schema: Snapshot,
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
        "Create the configuration-store-snapshot, or converge it to the definition (PUT is idempotent).",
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
        "Gets the properties of the specified snapshot. NOTE: This operation is intended for use in ARM Template deployments. For all other scenarios involving App Configuration snapshots the data plane API should be used instead.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the configuration-store-snapshot is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
  },
};
