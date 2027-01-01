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

// Auto-generated extension model for @swamp/azure/web-site/site-silo
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Web/sites/silos.
 *
 * A silo of a Web App resource.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/silos/{siloName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2026-08-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/silos/{siloName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2026-08-01",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/silos/{siloName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2026-08-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/silos/{siloName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-09-01",
      "2026-08-01",
    ],
  },
  "list:listSiteSilos": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/silos",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2026-08-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Web",
    "resourceType": "sites/silos",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/sites/{name}/silos/{siloName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "name": "siteName",
      "siloName": "name",
    },
    "knownApiVersions": [
      "2026-09-01",
      "2026-08-01",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const SiloNetworkingOverrideInput = z.object({
  "vnetIntegrationOverride": z.string().describe(
    "Virtual network subnet resource ID override for the silo.",
  ).nullish(),
});

const SiteSiloPropertiesInput = z.object({
  "siloLocation": z.string().describe(
    "Azure region of the site silo, retained for compatibility. When supplied, it must identify the same region as the required root location.",
  ).nullish(),
  "primarySiteName": z.string().describe("Name of the primary site.").nullish(),
  "primaryLocation": z.string().describe("Region of the primary site."),
  "endpointStatus": z.string().describe("Status of the silo traffic endpoint.")
    .nullish(),
  "trafficMode": z.string().describe(
    "Traffic mode for the site silo's Traffic Manager profile. Known values: Active, Passive, Unknown. Set at create; cannot change.",
  ).nullish(),
  "networkingOverride": SiloNetworkingOverrideInput.describe(
    "Networking overrides for the silo.",
  ).nullish(),
  "followLastKnownGood": z.boolean().describe(
    "Whether the silo should follow the last known good revision.",
  ).nullish(),
});

const SiloNetworkingOverrideCreate: z.ZodType = z.object({
  "vnetIntegrationOverride": z.string().nullish(),
});

const SiteSiloPropertiesCreate: z.ZodType = z.object({
  "siloLocation": z.string().nullish(),
  "primarySiteName": z.string().nullish(),
  "primaryLocation": z.string().nullish(),
  "endpointStatus": z.string().nullish(),
  "trafficMode": z.string().nullish(),
  "networkingOverride": SiloNetworkingOverrideCreate.nullish(),
  "followLastKnownGood": z.boolean().nullish(),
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

const SiloNetworkingOverride = z.looseObject({
  "vnetIntegrationOverride": z.string().describe(
    "Virtual network subnet resource ID override for the silo.",
  ).nullish(),
});

const SiteSiloProperties = z.looseObject({
  "siloLocation": z.string().describe(
    "Azure region of the site silo, retained for compatibility. When supplied, it must identify the same region as the required root location.",
  ).nullish(),
  "primarySiteName": z.string().describe("Name of the primary site.").nullish(),
  "primaryLocation": z.string().describe("Region of the primary site.")
    .nullish(),
  "endpointStatus": z.string().describe("Status of the silo traffic endpoint.")
    .nullish(),
  "trafficMode": z.string().describe(
    "Traffic mode for the site silo's Traffic Manager profile.",
  ).nullish(),
  "networkingOverride": SiloNetworkingOverride.describe(
    "Networking overrides for the silo.",
  ).nullish(),
  "provisioningState": z.string().describe("Provisioning state of the silo.")
    .nullish(),
  "provisioningDetails": z.string().describe(
    "Customer-facing, translated detail describing why the silo is Failed or Degraded. Null when the silo is healthy.",
  ).nullish(),
  "errorCode": z.string().describe(
    "Stable machine-readable error code paired with provisioningDetails. Null when the silo is healthy.",
  ).nullish(),
  "followLastKnownGood": z.boolean().describe(
    "Whether the silo should follow the last known good revision.",
  ).nullish(),
  "revisionNumber": z.number().int().describe(
    "Monotonic revision number currently applied to this silo.",
  ).nullish(),
  "defaultHostName": z.string().describe("Default host name of the silo site.")
    .nullish(),
  "globalHostName": z.string().describe("Global host name for the site group.")
    .nullish(),
  "monitorStatus": z.string().describe(
    "Health monitoring status of the silo endpoint.",
  ).nullish(),
  "createdTime": z.string().describe("Time when the silo was created.")
    .nullish(),
  "lastModifiedTime": z.string().describe(
    "Time when the silo was last modified.",
  ).nullish(),
  "inboundIpAddress": z.string().describe(
    "Inbound IPv4 address used by the silo.",
  ).nullish(),
  "possibleInboundIpAddresses": z.string().describe(
    "All possible inbound IPv4 addresses for the silo.",
  ).nullish(),
  "inboundIpv6Address": z.string().describe(
    "Inbound IPv6 address used by the silo.",
  ).nullish(),
  "possibleInboundIpv6Addresses": z.string().describe(
    "All possible inbound IPv6 addresses for the silo.",
  ).nullish(),
  "outboundIpAddresses": z.string().describe(
    "Outbound IPv4 addresses used by the silo.",
  ).nullish(),
  "possibleOutboundIpAddresses": z.string().describe(
    "All possible outbound IPv4 addresses for the silo stamp.",
  ).nullish(),
  "outboundIpv6Addresses": z.string().describe(
    "Outbound IPv6 addresses used by the silo.",
  ).nullish(),
  "possibleOutboundIpv6Addresses": z.string().describe(
    "All possible outbound IPv6 addresses for the silo stamp.",
  ).nullish(),
});

const SiteSilo = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the SiteSilo").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe("The geo-location where the resource lives")
    .nullish(),
  "properties": SiteSiloProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": SiteSiloPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
});

const REQUIRED: string[] = ["location"];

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
  "siteName": z.string().describe("Path parameter name.").optional(),
  "name": z.string().describe(
    "Name of the site-silo (path parameter siloName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": SiteSiloPropertiesInput.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Web/sites/silos. Registered at `@swamp/azure/web-site/site-silo`. */
export const model = {
  type: "@swamp/azure/web-site/site-silo",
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
      description: "Microsoft.Web/sites/silos as last read from Azure",
      schema: SiteSilo,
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
      description: "A site-silo found by list, named from its ARM ID",
      schema: SiteSilo,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the site-silo, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets a specific silo for a Web App.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the site-silo is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "Updates only the tags of a Web App silo. Silo configuration and provisioning state are not modified.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes a silo for a Web App.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List site-silo resources; each is stored as an item named from its ARM ID. Operations: listSiteSilos.",
      arguments: z.object({
        listOperation: z.enum(["listSiteSilos"]).default("listSiteSilos")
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
