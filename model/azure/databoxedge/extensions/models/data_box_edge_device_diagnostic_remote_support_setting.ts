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

// Auto-generated extension model for @swamp/azure/databoxedge/data-box-edge-device-diagnostic-remote-support-setting
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.DataBoxEdge/dataBoxEdgeDevices/diagnosticRemoteSupportSettings.
 *
 * The remote support settings of a device.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataBoxEdge/dataBoxEdgeDevices/{deviceName}/diagnosticRemoteSupportSettings/default",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-12-01",
      "2023-07-01",
      "2023-01-01-preview",
      "2022-12-01-preview",
      "2022-04-01-preview",
      "2022-03-01",
      "2021-06-01-preview",
      "2021-06-01",
      "2021-02-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataBoxEdge/dataBoxEdgeDevices/{deviceName}/diagnosticRemoteSupportSettings/default",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-12-01",
      "2023-07-01",
      "2023-01-01-preview",
      "2022-12-01-preview",
      "2022-04-01-preview",
      "2022-03-01",
      "2021-06-01-preview",
      "2021-06-01",
      "2021-02-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.DataBoxEdge",
    "resourceType": "dataBoxEdgeDevices/diagnosticRemoteSupportSettings",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataBoxEdge/dataBoxEdgeDevices/{deviceName}/diagnosticRemoteSupportSettings/default",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "deviceName": "deviceName",
    },
    "knownApiVersions": [
      "2023-12-01",
      "2023-07-01",
      "2023-01-01-preview",
      "2022-12-01-preview",
      "2022-04-01-preview",
      "2022-03-01",
      "2021-06-01-preview",
      "2021-06-01",
      "2021-02-01",
    ],
    "fieldVersions": [
      [
        "name",
        "2023-12-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const RemoteSupportSettingsInput = z.object({
  "remoteApplicationType": z.string().describe(
    "Remote application type Known values: Powershell, WAC, LocalUI, AllApplications.",
  ).nullish(),
  "accessLevel": z.string().describe(
    "Access level allowed for this remote application type Known values: None, ReadOnly, ReadWrite, FullAccess.",
  ).nullish(),
  "expirationTimeStampInUTC": z.string().describe("Expiration time stamp")
    .nullish(),
});

const DiagnosticRemoteSupportSettingsPropertiesInput = z.object({
  "remoteSupportSettingsList": z.array(RemoteSupportSettingsInput).describe(
    "Remote support settings list according to the RemoteApplicationType",
  ).nullish(),
});

const RemoteSupportSettingsCreate: z.ZodType = z.object({
  "remoteApplicationType": z.string().nullish(),
  "accessLevel": z.string().nullish(),
  "expirationTimeStampInUTC": z.string().nullish(),
});

const DiagnosticRemoteSupportSettingsPropertiesCreate: z.ZodType = z.object({
  "remoteSupportSettingsList": z.array(RemoteSupportSettingsCreate).nullish(),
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

const RemoteSupportSettings = z.looseObject({
  "remoteApplicationType": z.string().describe("Remote application type")
    .nullish(),
  "accessLevel": z.string().describe(
    "Access level allowed for this remote application type",
  ).nullish(),
  "expirationTimeStampInUTC": z.string().describe("Expiration time stamp")
    .nullish(),
});

const DiagnosticRemoteSupportSettingsProperties = z.looseObject({
  "remoteSupportSettingsList": z.array(RemoteSupportSettings).describe(
    "Remote support settings list according to the RemoteApplicationType",
  ).nullish(),
});

const DiagnosticRemoteSupportSettings = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": DiagnosticRemoteSupportSettingsProperties.describe(
    "Properties of the remote support  settings.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": DiagnosticRemoteSupportSettingsPropertiesCreate.nullish(),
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
  "deviceName": z.string().describe("Path parameter deviceName.").optional(),
  "properties": DiagnosticRemoteSupportSettingsPropertiesInput.describe(
    "Properties of the remote support  settings.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.DataBoxEdge/dataBoxEdgeDevices/diagnosticRemoteSupportSettings. Registered at `@swamp/azure/databoxedge/data-box-edge-device-diagnostic-remote-support-setting`. */
export const model = {
  type:
    "@swamp/azure/databoxedge/data-box-edge-device-diagnostic-remote-support-setting",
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
        "Microsoft.DataBoxEdge/dataBoxEdgeDevices/diagnosticRemoteSupportSettings as last read from Azure",
      schema: DiagnosticRemoteSupportSettings,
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
        "Create the data-box-edge-device-diagnostic-remote-support-setting, or converge it to the definition (PUT is idempotent).",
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
        "Gets the diagnostic remote support settings of the specified Data Box Edge/Data Box Gateway device.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the data-box-edge-device-diagnostic-remote-support-setting is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
  },
};
