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

// Auto-generated extension model for @swamp/azure/portal/console
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Portal/consoles.
 *
 * Gets the console for the user.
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
  readState,
  type ResourceDescriptor,
  runAction,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path": "/providers/Microsoft.Portal/consoles/{consoleName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-10-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path": "/providers/Microsoft.Portal/consoles/{consoleName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-10-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path": "/providers/Microsoft.Portal/consoles/{consoleName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2018-10-01",
    ],
  },
  "keepAlive": {
    "verb": "POST",
    "path": "/providers/Microsoft.Portal/consoles/{consoleName}/keepAlive",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2018-10-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Portal",
    "resourceType": "consoles",
    "instancePath": "/providers/Microsoft.Portal/consoles/{consoleName}",
    "pathParams": {
      "consoleName": "name",
    },
    "knownApiVersions": [
      "2018-10-01",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const ConsoleCreatePropertiesInput = z.object({
  "osType": z.string().describe(
    "The operating system type of the cloud shell. Known values: Linux, Windows.",
  ),
  "provisioningState": z.string().describe(
    "Provisioning state of the console. Known values: NotSpecified, Accepted, Pending, Updating, Creating, Repairing, Failed, Canceled, Succeeded.",
  ).nullish(),
  "uri": z.string().describe("Uri of the console.").nullish(),
});

const ConsoleCreatePropertiesCreate: z.ZodType = z.object({
  "osType": z.string().nullish(),
  "provisioningState": z.string().nullish(),
  "uri": z.string().nullish(),
});

const ConsoleProperties = z.looseObject({
  "osType": z.string().describe("The operating system type of the cloud shell.")
    .nullish(),
  "provisioningState": z.string().describe("Provisioning state of the console.")
    .nullish(),
  "uri": z.string().describe("Uri of the console.").nullish(),
});

const CloudShellConsole = z.looseObject({
  "properties": ConsoleProperties.describe("Cloud shell console properties.")
    .nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": ConsoleCreatePropertiesCreate.nullish(),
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
  "name": z.string().describe(
    "Name of the console (path parameter consoleName).",
  ).optional(),
  "properties": ConsoleCreatePropertiesInput.describe(
    "Cloud shell properties for creating a console.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Portal/consoles. Registered at `@swamp/azure/portal/console`. */
export const model = {
  type: "@swamp/azure/portal/console",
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
      description: "Microsoft.Portal/consoles as last read from Azure",
      schema: CloudShellConsole,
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
        "Create the console, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets the console for the user.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the console is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Deletes the console",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    "keepAlive": {
      description: "Keep console alive",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["keepAlive"], "keepAlive", args, true),
    },
  },
};
