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

// Auto-generated extension model for @swamp/azure/edgeoperator/system-configuration
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.EdgeOperator/systemConfiguration.
 *
 * The active system configuration for ALDO.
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
      "/subscriptions/{subscriptionId}/providers/Microsoft.EdgeOperator/systemConfiguration/default",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.EdgeOperator/systemConfiguration/default",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.EdgeOperator",
    "resourceType": "systemConfiguration",
    "instancePath":
      "/subscriptions/{subscriptionId}/providers/Microsoft.EdgeOperator/systemConfiguration/default",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-06-01-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const SystemConfigurationPropertiesInput = z.object({
  "dnsForwarderIpAddress": z.string().describe(
    "The IP address of the DNS forwarder used by the system. Not yet set until configured.",
  ).nullish(),
  "connectionIntent": z.string().describe(
    "The connection intent for the system. Not yet set until configured. Known values: Connected, Disconnected.",
  ).nullish(),
  "stampId": z.string().describe(
    "The identifier of the stamp hosting the system. Must be a valid GUID. Not yet set until configured.",
  ).nullish(),
  "deviceResourceId": z.string().describe(
    "The resource ID of the device associated with this system configuration. Not yet set until configured.",
  ).nullish(),
});

const SystemConfigurationPropertiesCreate: z.ZodType = z.object({
  "dnsForwarderIpAddress": z.string().nullish(),
  "connectionIntent": z.string().nullish(),
  "stampId": z.string().nullish(),
  "deviceResourceId": z.string().nullish(),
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

const SystemConfigurationProperties = z.looseObject({
  "dnsForwarderIpAddress": z.string().describe(
    "The IP address of the DNS forwarder used by the system. Not yet set until configured.",
  ).nullish(),
  "connectionIntent": z.string().describe(
    "The connection intent for the system. Not yet set until configured.",
  ).nullish(),
  "stampId": z.string().describe(
    "The identifier of the stamp hosting the system. Must be a valid GUID. Not yet set until configured.",
  ).nullish(),
  "deviceResourceId": z.string().describe(
    "The resource ID of the device associated with this system configuration. Not yet set until configured.",
  ).nullish(),
  "automaticUpdatePreparationStatus": z.string().describe(
    "Indicates whether the system is prepared for an automatic update.",
  ).nullish(),
  "externalTimeServers": z.array(z.string()).describe(
    "The external time servers configured for the system.",
  ).nullish(),
  "telemetryOptOutStatus": z.string().describe(
    "Indicates whether the system has opted out of telemetry.",
  ).nullish(),
  "externalDomainSuffix": z.string().describe(
    "The external domain suffix configured for the system.",
  ).nullish(),
  "imageVersion": z.string().describe(
    "The image version currently deployed on the system.",
  ).nullish(),
  "ingressNicPrefixLength": z.number().int().describe(
    "The prefix length of the ingress network interface controller (NIC).",
  ).nullish(),
  "ingressNicIpAddress": z.string().describe(
    "The IP address of the ingress network interface controller (NIC).",
  ).nullish(),
  "ingressNicDefaultGateway": z.string().describe(
    "The default gateway of the ingress network interface controller (NIC).",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the system configuration resource.",
  ).nullish(),
});

const SystemConfiguration = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the SystemConfiguration").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": SystemConfigurationProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": SystemConfigurationPropertiesCreate.nullish(),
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
  "properties": SystemConfigurationPropertiesInput.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.EdgeOperator/systemConfiguration. Registered at `@swamp/azure/edgeoperator/system-configuration`. */
export const model = {
  type: "@swamp/azure/edgeoperator/system-configuration",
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
        "Microsoft.EdgeOperator/systemConfiguration as last read from Azure",
      schema: SystemConfiguration,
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
        "Create the system-configuration, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets the active system configuration for ALDO.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the system-configuration is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
  },
};
