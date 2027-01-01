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

// Auto-generated extension model for @swamp/azure/web-site/site-slot-host-name-binding
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Web/sites/slots/hostNameBindings.
 *
 * A hostname binding object.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/slots/{slot}/hostNameBindings/{hostName}",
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
      "2015-08-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/slots/{slot}/hostNameBindings/{hostName}",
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
      "2015-08-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/slots/{slot}/hostNameBindings/{hostName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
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
      "2015-08-01",
    ],
  },
  "list:listHostNameBindingsSlot": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/slots/{slot}/hostNameBindings",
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
      "2015-08-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Web",
    "resourceType": "sites/slots/hostNameBindings",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/slots/{slot}/hostNameBindings/{hostName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "name": "siteName",
      "slot": "slot",
      "hostName": "name",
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
      "2015-08-01",
    ],
    "fieldVersions": [
      [
        "properties.sslState",
        "2016-08-01",
        null,
      ],
      [
        "properties.thumbprint",
        "2016-08-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const HostNameBindingPropertiesInput = z.object({
  "siteName": z.string().describe(
    "App Service app name. Set at create; cannot change.",
  ).nullish(),
  "domainId": z.string().describe(
    "Fully qualified ARM domain resource URI. Set at create; cannot change.",
  ).nullish(),
  "azureResourceName": z.string().describe(
    "Azure resource name. Set at create; cannot change.",
  ).nullish(),
  "azureResourceType": z.enum(["Website", "TrafficManager"]).describe(
    "Azure resource type. Set at create; cannot change.",
  ).nullish(),
  "customHostNameDnsRecordType": z.enum(["CName", "A"]).describe(
    "Custom DNS record type. Set at create; cannot change.",
  ).nullish(),
  "hostNameType": z.enum(["Verified", "Managed"]).describe(
    "Hostname type. Set at create; cannot change.",
  ).nullish(),
  "sslState": z.enum(["Disabled", "SniEnabled", "IpBasedEnabled"]).describe(
    "SSL type Set at create; cannot change.",
  ).nullish(),
  "thumbprint": z.string().describe(
    "SSL certificate thumbprint Set at create; cannot change.",
  ).nullish(),
});

const HostNameBindingPropertiesCreate: z.ZodType = z.object({
  "siteName": z.string().nullish(),
  "domainId": z.string().nullish(),
  "azureResourceName": z.string().nullish(),
  "azureResourceType": z.string().nullish(),
  "customHostNameDnsRecordType": z.string().nullish(),
  "hostNameType": z.string().nullish(),
  "sslState": z.string().nullish(),
  "thumbprint": z.string().nullish(),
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

const HostNameBindingProperties = z.looseObject({
  "siteName": z.string().describe("App Service app name.").nullish(),
  "domainId": z.string().describe("Fully qualified ARM domain resource URI.")
    .nullish(),
  "azureResourceName": z.string().describe("Azure resource name.").nullish(),
  "azureResourceType": z.string().describe("Azure resource type.").nullish(),
  "customHostNameDnsRecordType": z.string().describe("Custom DNS record type.")
    .nullish(),
  "hostNameType": z.string().describe("Hostname type.").nullish(),
  "sslState": z.string().describe("SSL type").nullish(),
  "thumbprint": z.string().describe("SSL certificate thumbprint").nullish(),
  "virtualIP": z.string().describe(
    "Virtual IP address assigned to the hostname if IP based SSL is enabled.",
  ).nullish(),
});

const HostNameBinding = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Hostname in the hostname binding.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": HostNameBindingProperties.describe(
    "HostNameBinding resource specific properties",
  ).nullish(),
  "kind": z.string().describe("Kind of resource.").nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": HostNameBindingPropertiesCreate.nullish(),
  "kind": z.string().nullish(),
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
  "name": z.string().describe(
    "Name of the site-slot-host-name-binding (path parameter hostName).",
  ).optional(),
  "properties": HostNameBindingPropertiesInput.describe(
    "HostNameBinding resource specific properties",
  ).nullish(),
  "kind": z.string().describe("Kind of resource.").nullish(),
});

/** Swamp extension model for Microsoft.Web/sites/slots/hostNameBindings. Registered at `@swamp/azure/web-site/site-slot-host-name-binding`. */
export const model = {
  type: "@swamp/azure/web-site/site-slot-host-name-binding",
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
        "Microsoft.Web/sites/slots/hostNameBindings as last read from Azure",
      schema: HostNameBinding,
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
        "A site-slot-host-name-binding found by list, named from its ARM ID",
      schema: HostNameBinding,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the site-slot-host-name-binding, or converge it to the definition (PUT is idempotent).",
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
        "Description for Get the named hostname binding for an app (or deployment slot, if specified).",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the site-slot-host-name-binding is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Description for Deletes a hostname binding for an app.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List site-slot-host-name-binding resources; each is stored as an item named from its ARM ID. Operations: listHostNameBindingsSlot.",
      arguments: z.object({
        listOperation: z.enum(["listHostNameBindingsSlot"]).default(
          "listHostNameBindingsSlot",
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
