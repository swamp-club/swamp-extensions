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

// Auto-generated extension model for @swamp/azure/paloaltonetworks-cloudngfw/firewall-custom-capture-configuration
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for PaloAltoNetworks.Cloudngfw/firewalls/customCaptureConfigurations.
 *
 * Custom Capture Configuration on a firewall (singleton). Sync child resource — caller polls GET to track pcapStatus until terminal (Success / Failed).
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/PaloAltoNetworks.Cloudngfw/firewalls/{firewallName}/customCaptureConfigurations/default",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-27-preview",
      "2026-09-25-preview",
      "2026-08-27-preview",
      "2026-07-29-preview",
      "2026-06-01",
      "2026-05-11-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/PaloAltoNetworks.Cloudngfw/firewalls/{firewallName}/customCaptureConfigurations/default",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-27-preview",
      "2026-09-25-preview",
      "2026-08-27-preview",
      "2026-07-29-preview",
      "2026-06-01",
      "2026-05-11-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/PaloAltoNetworks.Cloudngfw/firewalls/{firewallName}/customCaptureConfigurations/default",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-11-27-preview",
      "2026-09-25-preview",
      "2026-08-27-preview",
      "2026-07-29-preview",
      "2026-06-01",
      "2026-05-11-preview",
    ],
  },
  "list:listByFirewall": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/PaloAltoNetworks.Cloudngfw/firewalls/{firewallName}/customCaptureConfigurations",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-27-preview",
      "2026-09-25-preview",
      "2026-08-27-preview",
      "2026-07-29-preview",
      "2026-06-01",
      "2026-05-11-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "PaloAltoNetworks.Cloudngfw",
    "resourceType": "firewalls/customCaptureConfigurations",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/PaloAltoNetworks.Cloudngfw/firewalls/{firewallName}/customCaptureConfigurations/default",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "firewallName": "firewallName",
    },
    "knownApiVersions": [
      "2026-11-27-preview",
      "2026-09-25-preview",
      "2026-08-27-preview",
      "2026-07-29-preview",
      "2026-06-01",
      "2026-05-11-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const CustomCaptureConfigurationsFilterInput = z.object({
  "protocol": z.string().describe(
    "Network protocol — TCP or UDP. Known values: TCP, UDP.",
  ),
  "sourceIpAddress": z.string().describe(
    "Source IPv4 address in dotted format (e.g., 10.0.0.5).",
  ),
  "sourcePort": z.number().int().describe(
    "Source port number (1-65535). Optional — omit to match any source port.",
  ).nullish(),
  "destinationIpAddress": z.string().describe(
    "Destination IPv4 address in dotted format (e.g., 52.39.204.87).",
  ),
  "destinationPort": z.number().int().describe(
    "Destination port number (1-65535). Required.",
  ),
});

const CustomCaptureConfigurationsPropertiesInput = z.object({
  "pcapFilter": z.array(CustomCaptureConfigurationsFilterInput).describe(
    "List of filters to match packets against (1-4 entries). Required on PUT (input). May be omitted in GET responses while pcapStatus is InProgress because the backend has not finalized echo-back yet; echoed in terminal Success responses.",
  ).nullish(),
  "pcapStages": z.array(z.string()).describe(
    "List of firewall stages where packets should be captured (1-4 entries). Required on PUT (input). May be omitted in GET responses while pcapStatus is InProgress because the backend has not finalized echo-back yet; echoed in terminal Success responses.",
  ).nullish(),
  "durationInSec": z.number().int().describe(
    "Capture duration in seconds (1-180). Required on PUT (input). May be omitted in GET responses while pcapStatus is InProgress because the backend has not finalized echo-back yet; echoed in terminal Success responses.",
  ).nullish(),
  "storageAccountResourceId": z.string().describe(
    "ARM resource ID of the customer's storage account where the capture file will be written. Required on PUT (input). May be omitted in GET responses while pcapStatus is InProgress because the backend has not finalized echo-back yet; echoed in terminal Success responses.",
  ).nullish(),
});

const CustomCaptureConfigurationsFilterCreate: z.ZodType = z.object({
  "protocol": z.string().nullish(),
  "sourceIpAddress": z.string().nullish(),
  "sourcePort": z.number().int().nullish(),
  "destinationIpAddress": z.string().nullish(),
  "destinationPort": z.number().int().nullish(),
});

const CustomCaptureConfigurationsPropertiesCreate: z.ZodType = z.object({
  "pcapFilter": z.array(CustomCaptureConfigurationsFilterCreate).nullish(),
  "pcapStages": z.array(z.string()).nullish(),
  "durationInSec": z.number().int().nullish(),
  "storageAccountResourceId": z.string().nullish(),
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

const CustomCaptureConfigurationsFilter = z.looseObject({
  "protocol": z.string().describe("Network protocol — TCP or UDP.").nullish(),
  "sourceIpAddress": z.string().describe(
    "Source IPv4 address in dotted format (e.g., 10.0.0.5).",
  ).nullish(),
  "sourcePort": z.number().int().describe(
    "Source port number (1-65535). Optional — omit to match any source port.",
  ).nullish(),
  "destinationIpAddress": z.string().describe(
    "Destination IPv4 address in dotted format (e.g., 52.39.204.87).",
  ).nullish(),
  "destinationPort": z.number().int().describe(
    "Destination port number (1-65535). Required.",
  ).nullish(),
});

const CustomCaptureConfigurationsProperties = z.looseObject({
  "pcapFilter": z.array(CustomCaptureConfigurationsFilter).describe(
    "List of filters to match packets against (1-4 entries). Required on PUT (input). May be omitted in GET responses while pcapStatus is InProgress because the backend has not finalized echo-back yet; echoed in terminal Success responses.",
  ).nullish(),
  "pcapStages": z.array(z.string()).describe(
    "List of firewall stages where packets should be captured (1-4 entries). Required on PUT (input). May be omitted in GET responses while pcapStatus is InProgress because the backend has not finalized echo-back yet; echoed in terminal Success responses.",
  ).nullish(),
  "durationInSec": z.number().int().describe(
    "Capture duration in seconds (1-180). Required on PUT (input). May be omitted in GET responses while pcapStatus is InProgress because the backend has not finalized echo-back yet; echoed in terminal Success responses.",
  ).nullish(),
  "storageAccountResourceId": z.string().describe(
    "ARM resource ID of the customer's storage account where the capture file will be written. Required on PUT (input). May be omitted in GET responses while pcapStatus is InProgress because the backend has not finalized echo-back yet; echoed in terminal Success responses.",
  ).nullish(),
  "pcapStatus": z.string().describe(
    "Current capture status. Read-only. Clients should poll GET until this is Success or Failed.",
  ).nullish(),
  "pcapDetailReason": z.string().describe(
    "Detailed reason for the current status, populated by PAN. Typically set when pcapStatus is Failed. Read-only.",
  ).nullish(),
  "nextCheckInSeconds": z.number().int().describe(
    "Polling-cadence hint in seconds. Set on non-terminal responses (pcapStatus = InProgress) so clients know how long to wait before the next GET. Omitted on terminal responses (Success / Failed). Read-only.",
  ).nullish(),
  "message": z.string().describe(
    "Human-readable status message for display in client UIs (Portal blade, CLI output, etc.). English only. Read-only.",
  ).nullish(),
});

const CustomCaptureConfigurationsFirewallResource = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe(
    "The name of the CustomCaptureConfigurationsFirewallResource",
  ).nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": CustomCaptureConfigurationsProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": CustomCaptureConfigurationsPropertiesCreate.nullish(),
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
  "firewallName": z.string().describe("Path parameter firewallName.")
    .optional(),
  "properties": CustomCaptureConfigurationsPropertiesInput.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

/** Swamp extension model for PaloAltoNetworks.Cloudngfw/firewalls/customCaptureConfigurations. Registered at `@swamp/azure/paloaltonetworks-cloudngfw/firewall-custom-capture-configuration`. */
export const model = {
  type:
    "@swamp/azure/paloaltonetworks-cloudngfw/firewall-custom-capture-configuration",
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
        "PaloAltoNetworks.Cloudngfw/firewalls/customCaptureConfigurations as last read from Azure",
      schema: CustomCaptureConfigurationsFirewallResource,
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
        "A firewall-custom-capture-configuration found by list, named from its ARM ID",
      schema: CustomCaptureConfigurationsFirewallResource,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the firewall-custom-capture-configuration, or converge it to the definition (PUT is idempotent).",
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
        "Get the current Custom Capture Configuration for a firewall. Always returns 200 OK + body. Caller reads properties.pcapStatus to know whether to keep polling. Body field properties.nextCheckInSeconds advises when to poll next (omitted on terminal states).",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the firewall-custom-capture-configuration is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description:
        "Delete the Custom Capture Configuration on a firewall. SYNC — clears any in-progress or terminal capture state. Returns 200 on success or 204 when no configuration exists.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List firewall-custom-capture-configuration resources; each is stored as an item named from its ARM ID. Operations: listByFirewall.",
      arguments: z.object({
        listOperation: z.enum(["listByFirewall"]).default("listByFirewall")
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
