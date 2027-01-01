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

// Auto-generated extension model for @swamp/azure/web-site/site-slot-instance-extension
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Web/sites/slots/instances/extensions.
 *
 * MSDeploy ARM response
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
  runAction,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/slots/{slot}/instances/{instanceId}/extensions/MSDeploy",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
      "2026-03-15",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-03-01",
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
      "2021-02-01",
      "2021-01-15",
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
      "2020-09-01",
      "2020-06-01",
      "2019-08-01",
      "2018-11-01",
      "2018-02-01",
      "2016-08-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/slots/{slot}/instances/{instanceId}/extensions/MSDeploy",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
      "2026-03-15",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-03-01",
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
      "2021-02-01",
      "2021-01-15",
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
      "2020-09-01",
      "2020-06-01",
      "2019-08-01",
      "2018-11-01",
      "2018-02-01",
      "2016-08-01",
    ],
  },
  "getInstanceMSDeployLogSlot": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/slots/{slot}/instances/{instanceId}/extensions/MSDeploy/log",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
      "2026-03-15",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-03-01",
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
      "2021-02-01",
      "2021-01-15",
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
      "2020-09-01",
      "2020-06-01",
      "2019-08-01",
      "2018-11-01",
      "2018-02-01",
      "2016-08-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Web",
    "resourceType": "sites/slots/instances/extensions",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/slots/{slot}/instances/{instanceId}/extensions/MSDeploy",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "name": "siteName",
      "slot": "slot",
      "instanceId": "instanceId",
    },
    "knownApiVersions": [
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
      "2026-03-15",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-03-01",
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
      "2021-02-01",
      "2021-01-15",
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
      "2020-09-01",
      "2020-06-01",
      "2019-08-01",
      "2018-11-01",
      "2018-02-01",
      "2016-08-01",
    ],
    "fieldVersions": [
      [
        "properties.addOnPackages",
        "2025-03-01",
        null,
      ],
      [
        "properties.addOnPackages[].packageUri",
        "2025-03-01",
        null,
      ],
      [
        "properties.addOnPackages[].connectionString",
        "2025-03-01",
        null,
      ],
      [
        "properties.addOnPackages[].dbType",
        "2025-03-01",
        null,
      ],
      [
        "properties.addOnPackages[].setParametersXmlFileUri",
        "2025-03-01",
        null,
      ],
      [
        "properties.addOnPackages[].setParameters",
        "2025-03-01",
        null,
      ],
      [
        "properties.addOnPackages[].skipAppData",
        "2025-03-01",
        null,
      ],
      [
        "properties.addOnPackages[].appOffline",
        "2025-03-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const MSDeployCoreInput = z.object({
  "packageUri": z.string().describe("Package URI").nullish(),
  "connectionString": z.string().meta({ sensitive: true }).describe(
    "SQL Connection String",
  ).nullish(),
  "dbType": z.string().describe("Database Type").nullish(),
  "setParametersXmlFileUri": z.string().describe(
    "URI of MSDeploy Parameters file. Must not be set if SetParameters is used.",
  ).nullish(),
  "setParameters": z.record(z.string(), z.string().nullable()).describe(
    "MSDeploy Parameters. Must not be set if SetParametersXmlFileUri is used.",
  ).nullish(),
  "skipAppData": z.boolean().describe(
    "Controls whether the MSDeploy operation skips the App_Data directory.\nIf set to <code>true</code>, the existing App_Data directory on the destination\nwill not be deleted, and any App_Data directory in the source will be ignored.\nSetting is <code>false</code> by default.",
  ).nullish(),
  "appOffline": z.boolean().describe(
    "Sets the AppOffline rule while the MSDeploy operation executes.\nSetting is <code>false</code> by default.",
  ).nullish(),
});

const MSDeployPropertiesInput = z.object({
  "packageUri": z.string().describe("Package URI").nullish(),
  "connectionString": z.string().meta({ sensitive: true }).describe(
    "SQL Connection String",
  ).nullish(),
  "dbType": z.string().describe("Database Type").nullish(),
  "setParametersXmlFileUri": z.string().describe(
    "URI of MSDeploy Parameters file. Must not be set if SetParameters is used.",
  ).nullish(),
  "setParameters": z.record(z.string(), z.string().nullable()).describe(
    "MSDeploy Parameters. Must not be set if SetParametersXmlFileUri is used.",
  ).nullish(),
  "skipAppData": z.boolean().describe(
    "Controls whether the MSDeploy operation skips the App_Data directory.\nIf set to <code>true</code>, the existing App_Data directory on the destination\nwill not be deleted, and any App_Data directory in the source will be ignored.\nSetting is <code>false</code> by default.",
  ).nullish(),
  "appOffline": z.boolean().describe(
    "Sets the AppOffline rule while the MSDeploy operation executes.\nSetting is <code>false</code> by default.",
  ).nullish(),
  "addOnPackages": z.array(MSDeployCoreInput).describe(
    "List of Add-On packages. Add-On packages implicitly enable the Do Not Delete MSDeploy rule.",
  ).nullish(),
});

const MSDeployCoreCreate: z.ZodType = z.object({
  "packageUri": z.string().nullish(),
  "connectionString": z.string().nullish(),
  "dbType": z.string().nullish(),
  "setParametersXmlFileUri": z.string().nullish(),
  "setParameters": z.record(z.string(), z.string().nullable()).nullish(),
  "skipAppData": z.boolean().nullish(),
  "appOffline": z.boolean().nullish(),
});

const MSDeployPropertiesCreate: z.ZodType = z.object({
  "packageUri": z.string().nullish(),
  "connectionString": z.string().nullish(),
  "dbType": z.string().nullish(),
  "setParametersXmlFileUri": z.string().nullish(),
  "setParameters": z.record(z.string(), z.string().nullable()).nullish(),
  "skipAppData": z.boolean().nullish(),
  "appOffline": z.boolean().nullish(),
  "addOnPackages": z.array(MSDeployCoreCreate).nullish(),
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

const MSDeployStatusProperties = z.looseObject({
  "deployer": z.string().describe("Username of deployer").nullish(),
  "provisioningState": z.string().describe("Provisioning state").nullish(),
  "startTime": z.string().describe("Start time of deploy operation").nullish(),
  "endTime": z.string().describe("End time of deploy operation").nullish(),
  "complete": z.boolean().describe(
    "Whether the deployment operation has completed",
  ).nullish(),
});

const MSDeployStatus = z.looseObject({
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
  "properties": MSDeployStatusProperties.describe(
    "MSDeployStatus resource specific properties",
  ).nullish(),
  "kind": z.string().describe("Kind of resource.").nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "kind": z.string().nullish(),
  "properties": MSDeployPropertiesCreate.nullish(),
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
  "siteName": z.string().describe("Path parameter name.").optional(),
  "slot": z.string().describe("Path parameter slot.").optional(),
  "instanceId": z.string().describe("Path parameter instanceId.").optional(),
  "kind": z.string().describe("Kind of resource.").nullish(),
  "properties": MSDeployPropertiesInput.describe("Core resource properties")
    .nullish(),
});

/** Swamp extension model for Microsoft.Web/sites/slots/instances/extensions. Registered at `@swamp/azure/web-site/site-slot-instance-extension`. */
export const model = {
  type: "@swamp/azure/web-site/site-slot-instance-extension",
  version: "2027.01.01.1",
  upgrades: [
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
        "Microsoft.Web/sites/slots/instances/extensions as last read from Azure",
      schema: MSDeployStatus,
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
        "Create the site-slot-instance-extension, or converge it to the definition (PUT is idempotent).",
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
        "Description for Get the status of the last MSDeploy operation.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the site-slot-instance-extension is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    "getInstanceMSDeployLogSlot": {
      description:
        "Description for Get the MSDeploy Log for the last MSDeploy operation.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getInstanceMSDeployLogSlot"],
          "getInstanceMSDeployLogSlot",
          args,
          false,
        ),
    },
  },
};
